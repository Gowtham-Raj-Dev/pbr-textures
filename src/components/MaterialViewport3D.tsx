"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { Download, Eye, Layers, Pause, Play, RotateCcw, Upload } from "lucide-react";
import { CustomSelect, type SelectOption } from "@/components/CustomSelect";
import { SAMPLE_GLB_MODELS, loadGlbFromUrl, parseGlbArrayBuffer, parseObjText } from "@/lib/pbr/gltfLoader";
import type { GeneratedPbrSet, LightingPreset, MapType, PreviewShape } from "@/lib/pbr/types";

interface MaterialViewport3DProps {
  pbr: GeneratedPbrSet | null;
  defaultMetalness?: number;
  defaultNormalStrength?: number;
  heightClass?: string;
  allowModelUpload?: boolean;
  exportSlug?: string;
  compact?: boolean;
  /** Canvas only, with a small floating toolbar (home hero bento tile). */
  bare?: boolean;
}

const SHAPES: { id: PreviewShape; label: string }[] = [
  { id: "sphere", label: "Sphere" },
  { id: "cube", label: "Cube" },
  { id: "torusKnot", label: "Knot" },
  { id: "torus", label: "Torus" },
  { id: "cylinder", label: "Cylinder" },
  { id: "cone", label: "Cone" },
  { id: "capsule", label: "Capsule" },
  { id: "octahedron", label: "Crystal" },
  { id: "icosahedron", label: "Poly" },
  { id: "dodecahedron", label: "Gem" },
  { id: "vase", label: "Vase" },
  { id: "cloth", label: "Cloth" },
];

const LIGHTS: { id: LightingPreset; label: string; bg: string; keyColor: number; keyInt: number; fillColor: number; isDark?: boolean }[] = [
  { id: "studio", label: "Soft", bg: "#101016", keyColor: 0xffffff, keyInt: 2.2, fillColor: 0xe4e4e7 },
  { id: "sunset", label: "Warm", bg: "#15110d", keyColor: 0xffd7b0, keyInt: 2.4, fillColor: 0xe4e4e7 },
  { id: "cool", label: "Cool", bg: "#0d1218", keyColor: 0xe4f0ff, keyInt: 2.3, fillColor: 0xd4d4d8 },
  { id: "dramatic", label: "Dark", bg: "#060608", keyColor: 0xffffff, keyInt: 2.9, fillColor: 0xa1a1aa, isDark: true },
];

const MAP_TABS: { id: "3d" | MapType; label: string }[] = [
  { id: "3d", label: "3D View" },
  { id: "albedo", label: "Albedo" },
  { id: "normal", label: "Normal" },
  { id: "roughness", label: "Roughness" },
  { id: "height", label: "Height" },
  { id: "ao", label: "AO" },
  { id: "metallic", label: "Metallic" },
];

function ensureBoxUvs(geo: THREE.BufferGeometry) {
  if (geo.attributes.uv) {
    if (!geo.attributes.uv2) {
      geo.setAttribute("uv2", new THREE.BufferAttribute(geo.attributes.uv.array, 2));
    }
    return;
  }
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  if (!bb || !pos) return;
  const size = new THREE.Vector3();
  bb.getSize(size);
  const maxS = Math.max(size.x, size.y, size.z, 0.001);
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = (pos.getX(i) - bb.min.x) / maxS;
    const y = (pos.getY(i) - bb.min.y) / maxS;
    const z = (pos.getZ(i) - bb.min.z) / maxS;
    const nx = norm ? Math.abs(norm.getX(i)) : 0;
    const ny = norm ? Math.abs(norm.getY(i)) : 1;
    const nz = norm ? Math.abs(norm.getZ(i)) : 0;
    if (ny >= nx && ny >= nz) {
      uv[i * 2] = x;
      uv[i * 2 + 1] = z;
    } else if (nx >= nz) {
      uv[i * 2] = z;
      uv[i * 2 + 1] = y;
    } else {
      uv[i * 2] = x;
      uv[i * 2 + 1] = y;
    }
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  geo.setAttribute("uv2", new THREE.BufferAttribute(uv, 2));
}

function buildShapeGeometry(shape: PreviewShape): THREE.BufferGeometry {
  let geo: THREE.BufferGeometry;
  switch (shape) {
    case "cube":
      geo = new THREE.BoxGeometry(1.48, 1.48, 1.48, 4, 4, 4);
      break;
    case "torusKnot":
      geo = new THREE.TorusKnotGeometry(0.68, 0.25, 160, 32);
      break;
    case "torus":
      geo = new THREE.TorusGeometry(0.76, 0.32, 48, 96);
      break;
    case "cylinder":
      geo = new THREE.CylinderGeometry(0.84, 0.84, 1.65, 64, 1);
      break;
    case "cone":
      geo = new THREE.ConeGeometry(0.95, 1.75, 64, 1);
      break;
    case "capsule":
      geo = new THREE.CapsuleGeometry(0.62, 0.85, 24, 48);
      break;
    case "octahedron":
      geo = new THREE.OctahedronGeometry(1.1, 0);
      break;
    case "icosahedron":
      geo = new THREE.IcosahedronGeometry(1.08, 0);
      break;
    case "dodecahedron":
      geo = new THREE.DodecahedronGeometry(1.06, 0);
      break;
    case "vase": {
      const pts = [
        new THREE.Vector2(0.01, -0.95),
        new THREE.Vector2(0.55, -0.95),
        new THREE.Vector2(0.78, -0.45),
        new THREE.Vector2(0.82, 0.05),
        new THREE.Vector2(0.46, 0.55),
        new THREE.Vector2(0.54, 0.92),
        new THREE.Vector2(0.48, 0.95),
      ];
      geo = new THREE.LatheGeometry(pts, 64);
      geo.computeVertexNormals();
      break;
    }
    case "cloth": {
      geo = new THREE.PlaneGeometry(2.15, 2.15, 40, 40);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = Math.sin(x * 3.1) * 0.16 + Math.cos(y * 2.7) * 0.14;
        pos.setZ(i, z);
      }
      geo.computeVertexNormals();
      break;
    }
    case "sphere":
    default:
      geo = new THREE.SphereGeometry(1.05, 72, 72);
      break;
  }
  ensureBoxUvs(geo);
  return geo;
}

export function MaterialViewport3D({
  pbr,
  defaultMetalness = 0,
  defaultNormalStrength = 1.2,
  heightClass = "h-[360px] sm:h-[430px]",
  allowModelUpload = true,
  exportSlug = "textured-model",
  compact = false,
  bare = false,
}: MaterialViewport3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const mapPreviewRef = useRef<HTMLCanvasElement>(null);
  const modelInputRef = useRef<HTMLInputElement>(null);

  const [shape, setShape] = useState<PreviewShape>("sphere");
  const [customModelName, setCustomModelName] = useState<string | null>(null);
  const [modelErr, setModelErr] = useState<string | null>(null);
  const [lighting, setLighting] = useState<LightingPreset>("studio");
  const [tiling, setTiling] = useState(2);
  const [normalScale, setNormalScale] = useState(defaultNormalStrength);
  const [roughMult, setRoughMult] = useState(1);
  const [autoRotate, setAutoRotate] = useState(true);
  const [viewMode, setViewMode] = useState<"3d" | MapType>("3d");

  const sceneRefs = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    rootGroup: THREE.Group;
    builtinMesh: THREE.Mesh;
    material: THREE.MeshStandardMaterial;
    keyLight: THREE.DirectionalLight;
    fillLight: THREE.DirectionalLight;
    textures: THREE.CanvasTexture[];
  } | null>(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#101016");

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.85;

    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0.4, 3.3);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 1.4;
    controls.maxDistance = 8;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.1;

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(3.5, 4.5, 3.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe4e4e7, 0.75);
    fillLight.position.set(-4, -1.5, -2.5);
    scene.add(fillLight);

    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.6,
      metalness: defaultMetalness,
      envMapIntensity: 1.0,
    });

    const rootGroup = new THREE.Group();
    const geo = buildShapeGeometry("sphere");
    const builtinMesh = new THREE.Mesh(geo, material);
    rootGroup.add(builtinMesh);
    scene.add(rootGroup);

    sceneRefs.current = {
      renderer,
      scene,
      camera,
      controls,
      rootGroup,
      builtinMesh,
      material,
      keyLight,
      fillLight,
      textures: [],
    };

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      builtinMesh.geometry.dispose();
      material.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRefs.current = null;
    };
  }, [defaultMetalness]);

  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs || !pbr) return;

    refs.textures.forEach((t) => t.dispose());
    refs.textures = [];

    const makeTex = (canvas: HTMLCanvasElement, isColor = false) => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(tiling, tiling);
      tex.anisotropy = 8;
      if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      refs.textures.push(tex);
      return tex;
    };

    const m = refs.material;
    m.map = makeTex(pbr.albedo, true);
    m.normalMap = makeTex(pbr.normal, false);
    m.roughnessMap = makeTex(pbr.roughness, false);
    m.aoMap = makeTex(pbr.ao, false);
    m.metalnessMap = makeTex(pbr.metallic, false);
    m.bumpMap = makeTex(pbr.height, false);
    m.bumpScale = 0.02;
    m.metalness = 1.0;
    m.roughness = roughMult;
    m.normalScale.set(normalScale, normalScale);
    m.needsUpdate = true;
  }, [pbr]); // eslint-disable-line react-hooks/exhaustive-deps

  const clearCustomModelToBuiltin = (nextShape: PreviewShape) => {
    const refs = sceneRefs.current;
    if (!refs) return;
    while (refs.rootGroup.children.length > 0) {
      const ch = refs.rootGroup.children[0];
      refs.rootGroup.remove(ch);
      if (ch !== refs.builtinMesh) {
        ch.traverse((o) => {
          if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).geometry.dispose();
        });
      }
    }
    refs.builtinMesh.geometry.dispose();
    refs.builtinMesh.geometry = buildShapeGeometry(nextShape);
    refs.material.side = nextShape === "cloth" || nextShape === "vase" ? THREE.DoubleSide : THREE.FrontSide;
    refs.rootGroup.add(refs.builtinMesh);
    setCustomModelName(null);
    setShape(nextShape);
  };

  useEffect(() => {
    if (customModelName) return;
    const refs = sceneRefs.current;
    if (!refs) return;
    refs.builtinMesh.geometry.dispose();
    refs.builtinMesh.geometry = buildShapeGeometry(shape);
    refs.material.side = shape === "cloth" || shape === "vase" ? THREE.DoubleSide : THREE.FrontSide;
  }, [shape, customModelName]);

  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const cfg = LIGHTS.find((l) => l.id === lighting) ?? LIGHTS[0];
    refs.scene.background = new THREE.Color(cfg.bg);
    refs.keyLight.color.setHex(cfg.keyColor);
    refs.keyLight.intensity = cfg.keyInt;
    refs.fillLight.color.setHex(cfg.fillColor);
  }, [lighting]);

  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    refs.textures.forEach((t) => {
      t.repeat.set(tiling, tiling);
      t.needsUpdate = true;
    });
    refs.material.normalScale.set(normalScale, normalScale);
    refs.material.roughness = roughMult;
    refs.controls.autoRotate = autoRotate;
  }, [tiling, normalScale, roughMult, autoRotate]);

  useEffect(() => {
    if (viewMode === "3d" || !pbr || !mapPreviewRef.current) return;
    const src = pbr[viewMode];
    const target = mapPreviewRef.current;
    target.width = src.width;
    target.height = src.height;
    const ctx = target.getContext("2d");
    if (ctx) {
      ctx.drawImage(src, 0, 0);
    }
  }, [viewMode, pbr]);

  const applyLoadedObject = (root: THREE.Object3D, label: string) => {
    const refs = sceneRefs.current;
    if (!refs) return;
    while (refs.rootGroup.children.length > 0) {
      const ch = refs.rootGroup.children[0];
      refs.rootGroup.remove(ch);
      if (ch !== refs.builtinMesh) {
        ch.traverse((o) => {
          if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).geometry.dispose();
        });
      }
    }
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        ensureBoxUvs(mesh.geometry);
        mesh.material = refs.material;
      }
    });
    const box = new THREE.Box3().setFromObject(root);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const scale = 2.0 / Math.max(size.x, size.y, size.z, 0.001);
    root.scale.multiplyScalar(scale);
    root.position.sub(center.multiplyScalar(scale));

    refs.material.side = THREE.DoubleSide;
    refs.rootGroup.add(root);
    setCustomModelName(label);
    setModelErr(null);
    setViewMode("3d");
  };

  const handleSampleGlb = async (url: string, label: string) => {
    const refs = sceneRefs.current;
    if (!refs) return;
    setModelErr(null);
    try {
      const gltf = await loadGlbFromUrl(url, refs.renderer);
      applyLoadedObject(gltf.scene, label);
    } catch (err) {
      setModelErr(err instanceof Error ? err.message : "Could not load 3D model.");
    }
  };

  const handleModelUpload = async (file: File) => {
    const refs = sceneRefs.current;
    if (!refs) return;
    setModelErr(null);
    const ext = file.name.split(".").pop()?.toLowerCase();
    try {
      let root: THREE.Object3D | null = null;
      if (ext === "glb" || ext === "gltf") {
        const buf = await file.arrayBuffer();
        const gltf = await parseGlbArrayBuffer(buf, refs.renderer);
        root = gltf.scene;
      } else if (ext === "obj") {
        const text = await file.text();
        root = parseObjText(text);
      } else {
        setModelErr("Unsupported file. Upload .glb, .gltf, or .obj.");
        return;
      }
      if (root) applyLoadedObject(root, file.name);
    } catch (err) {
      setModelErr(err instanceof Error ? err.message : "Failed to parse 3D model file.");
    }
  };

  const handleExportGlb = () => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const exporter = new GLTFExporter();
    exporter.parse(
      refs.rootGroup,
      (res) => {
        const blob = new Blob([res as ArrayBuffer], { type: "model/gltf-binary" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${exportSlug}.glb`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      },
      () => {},
      { binary: true }
    );
  };

  const resetCamera = () => {
    const refs = sceneRefs.current;
    if (!refs) return;
    refs.camera.position.set(0, 0.4, 3.3);
    refs.controls.target.set(0, 0, 0);
    refs.controls.update();
  };

  const visibleTabs = compact ? MAP_TABS.slice(0, 4) : MAP_TABS;
  const meshOptions: SelectOption[] = [
    ...SHAPES.map((s) => ({ value: `shape:${s.id}`, label: s.label, group: "Geometric Shapes (12)" })),
    ...SAMPLE_GLB_MODELS.map((m) => ({ value: `glb:${m.label}`, label: `${m.label} (.GLB)`, group: "3D .GLB Models (18)" })),
  ];
  const lightOptions: SelectOption[] = LIGHTS.map((l) => ({ value: l.id, label: `${l.label} Studio` }));

  if (bare) {
    const miniBtn =
      "inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/45 text-[color:var(--fg)] backdrop-blur transition hover:bg-black/70";
    return (
      <div className={`relative w-full ${heightClass}`}>
        <div ref={hostRef} className="h-full w-full" />
        {!pbr && (
          <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-[color:var(--muted)]">
            Generating seamless PBR maps…
          </div>
        )}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
          <CustomSelect
            size="sm"
            placement="top"
            prefix="Mesh:"
            ariaLabel="Select 3D mesh"
            value={`shape:${shape}`}
            options={SHAPES.map((s) => ({ value: `shape:${s.id}`, label: s.label }))}
            onChange={(v) => clearCustomModelToBuiltin(v.slice(6) as PreviewShape)}
            className="w-[150px] [&>button]:bg-black/45 [&>button]:backdrop-blur"
          />
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={miniBtn}
            aria-label={autoRotate ? "Pause rotation" : "Resume rotation"}
            title={autoRotate ? "Pause rotation" : "Resume rotation"}
          >
            {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button type="button" onClick={resetCamera} className={miniBtn} aria-label="Reset 3D camera" title="Reset 3D camera">
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-alt)]">
      {/* Top inspector bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-2xl border-b border-[color:var(--border)] bg-[color:var(--card)] px-3 py-2.5 text-xs text-[color:var(--fg)] sm:px-4">
        <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Viewport mode">
          {visibleTabs.map((tab) => {
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setViewMode(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                  active ? "bg-[color:var(--fg)] font-semibold text-[color:var(--bg)]" : "text-[color:var(--muted)] hover:bg-[color:var(--card-alt)] hover:text-[color:var(--fg)]"
                }`}
              >
                {tab.id === "3d" ? <Eye className="h-3 w-3" /> : compact ? null : <Layers className="h-3 w-3 opacity-70" />}
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {allowModelUpload && (
            <>
              <button
                type="button"
                onClick={() => modelInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--accent-line)] bg-[color:var(--accent-soft)] px-3 py-1 font-mono text-[11px] text-[#a7f3d0] hover:border-[color:var(--accent)]"
              >
                <Upload className="h-3 w-3" />
                {customModelName ? "Swap .GLB" : "Upload .GLB/.OBJ"}
              </button>
              <button
                type="button"
                onClick={handleExportGlb}
                className="inline-flex items-center gap-1 rounded-full border border-[color:var(--border-strong)] bg-[color:var(--card)] px-3 py-1 font-mono text-[11px] text-[color:var(--fg)] hover:bg-[color:var(--card-alt)]"
                title="Export active 3D mesh with PBR textures as .GLB"
              >
                <Download className="h-3 w-3" /> .GLB
              </button>
              <input
                ref={modelInputRef}
                type="file"
                accept=".glb,.gltf,.obj"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleModelUpload(f);
                }}
              />
            </>
          )}
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full border border-[color:var(--border-strong)] bg-[color:var(--card)] px-3 py-1 font-mono text-[11px] text-[color:var(--fg)] hover:bg-[color:var(--card-alt)]"
            title={autoRotate ? "Pause rotation" : "Resume rotation"}
          >
            {autoRotate ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span className={compact ? "sr-only" : ""}>{autoRotate ? "Spin" : "Paused"}</span>
          </button>
          <button
            type="button"
            onClick={resetCamera}
            className="inline-flex items-center gap-1 rounded-full border border-[color:var(--border-strong)] bg-[color:var(--card)] px-3 py-1 font-mono text-[11px] text-[color:var(--fg)] hover:bg-[color:var(--card-alt)]"
            title="Reset 3D camera"
          >
            <RotateCcw className="h-3 w-3" /> <span className={compact ? "sr-only" : ""}>Reset</span>
          </button>
        </div>
      </div>

      {/* Viewport canvas */}
      <div className={`relative w-full ${heightClass}`}>
        <div ref={hostRef} className={`h-full w-full ${viewMode === "3d" ? "block" : "hidden"}`} />

        {!pbr && (
          <div className="absolute inset-0 flex items-center justify-center bg-[color:var(--bg-alt)]/90 font-mono text-xs text-[color:var(--muted)]">
            Generating seamless PBR maps…
          </div>
        )}

        {viewMode !== "3d" && pbr && (
          <div className="absolute inset-0 flex items-center justify-center bg-[color:var(--bg-alt)] p-4">
            <canvas
              ref={mapPreviewRef}
              className="max-h-full max-w-full rounded-2xl border border-[color:var(--border)] object-contain shadow-md"
            />
            <span className="absolute bottom-3 left-3 rounded-full border border-[color:var(--border)] bg-[color:var(--bg)]/80 px-3 py-1 font-mono text-[11px] text-[color:var(--fg)]">
              {viewMode.toUpperCase()} MAP · {pbr.size}×{pbr.size}px · SEAMLESS
            </span>
          </div>
        )}

        {viewMode === "3d" && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-[color:var(--border)] bg-[color:var(--bg)]/80 px-3 py-1 font-mono text-[10.5px] text-[color:var(--muted)]">
            {customModelName ? `Model: ${customModelName} · Drag to orbit` : compact ? "Drag to orbit · Scroll to zoom" : `Drag to orbit · Scroll to zoom · ${SHAPES.length} meshes & ${SAMPLE_GLB_MODELS.length} .GLBs`}
          </span>
        )}
        {modelErr && (
          <span className="absolute bottom-3 right-3 rounded-full bg-red-600 px-3 py-1 font-mono text-[11px] text-white">
            {modelErr}
          </span>
        )}
      </div>

      {/* Bottom studio controls */}
      {compact ? (
        <div className="grid grid-cols-2 items-center gap-x-3 gap-y-3 rounded-b-2xl border-t border-[color:var(--border)] bg-[color:var(--card)] px-3 py-3.5 text-xs text-[color:var(--fg)] sm:gap-x-4 sm:px-4">
          <CustomSelect
            size="sm"
            placement="top"
            prefix="Mesh:"
            ariaLabel="Select 3D mesh or GLB model"
            value={customModelName ? `glb:${customModelName}` : `shape:${shape}`}
            options={meshOptions}
            onChange={(v) => {
              if (v.startsWith("glb:")) {
                const label = v.slice(4);
                const found = SAMPLE_GLB_MODELS.find((m) => m.label === label);
                if (found) handleSampleGlb(found.file, found.label);
              } else {
                clearCustomModelToBuiltin(v.slice(6) as PreviewShape);
              }
            }}
          />

          <CustomSelect
            size="sm"
            placement="top"
            prefix="Light:"
            ariaLabel="Select studio lighting"
            value={lighting}
            options={lightOptions}
            onChange={(v) => setLighting(v as LightingPreset)}
          />

          <div>
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[color:var(--subtle)]">
              <span>Tiling</span>
              <span className="font-semibold text-[color:var(--fg)]">{tiling}×{tiling}</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              step={1}
              value={tiling}
              onChange={(e) => setTiling(Number(e.target.value))}
              className="mt-1.5 w-full accent-[color:var(--accent)]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[color:var(--subtle)]">
              <span>Normal Depth</span>
              <span className="font-semibold text-[color:var(--fg)]">{normalScale.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={3}
              step={0.1}
              value={normalScale}
              onChange={(e) => setNormalScale(Number(e.target.value))}
              className="mt-1.5 w-full accent-[color:var(--accent)]"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-b-2xl border-t border-[color:var(--border)] bg-[color:var(--card)] px-4 py-3.5 text-xs text-[color:var(--fg)]">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[color:var(--subtle)]">
              3D Shape ({SHAPES.length}) {customModelName ? `— Active model: ${customModelName}` : ""}
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {SHAPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => clearCustomModelToBuiltin(s.id)}
                  className={`rounded-full px-2.5 py-1 text-[11px] transition-colors ${
                    !customModelName && shape === s.id
                      ? "bg-[color:var(--fg)] font-semibold text-[color:var(--bg)]"
                      : "bg-[color:var(--card-alt)] text-[color:var(--muted)] hover:text-[color:var(--fg)]"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {allowModelUpload && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[color:var(--subtle)]">
                3D .GLB Models (from models.codelove.in)
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {SAMPLE_GLB_MODELS.slice(0, 6).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSampleGlb(m.file, m.label)}
                    className={`rounded-full px-2.5 py-1 text-[11px] transition-colors ${
                      customModelName === m.label
                        ? "bg-[color:var(--fg)] font-semibold text-[color:var(--bg)]"
                        : "bg-[color:var(--card-alt)] text-[color:var(--muted)] hover:text-[color:var(--fg)]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-4 pt-1 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[color:var(--subtle)]">Lighting</span>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {LIGHTS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLighting(l.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] transition-colors ${
                      lighting === l.id ? "bg-[color:var(--fg)] font-semibold text-[color:var(--bg)]" : "bg-[color:var(--card-alt)] text-[color:var(--muted)] hover:text-[color:var(--fg)]"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[color:var(--subtle)]">
                <span>UV Tiling</span>
                <span className="font-semibold text-[color:var(--fg)]">{tiling}×{tiling}</span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                step={1}
                value={tiling}
                onChange={(e) => setTiling(Number(e.target.value))}
                className="mt-2 w-full accent-[color:var(--accent)]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[color:var(--subtle)]">
                <span>Normal</span>
                <span className="font-semibold text-[color:var(--fg)]">{normalScale.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={3}
                step={0.1}
                value={normalScale}
                onChange={(e) => setNormalScale(Number(e.target.value))}
                className="mt-2 w-full accent-[color:var(--accent)]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[color:var(--subtle)]">
                <span>Roughness</span>
                <span className="font-semibold text-[color:var(--fg)]">{roughMult.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.2}
                max={1.6}
                step={0.05}
                value={roughMult}
                onChange={(e) => setRoughMult(Number(e.target.value))}
                className="mt-2 w-full accent-[color:var(--accent)]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
