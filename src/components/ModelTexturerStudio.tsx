"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import {
  ArrowUpRight,
  Box,
  Download,
  ExternalLink,
  FileArchive,
  Globe,
  ImagePlus,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import { ModelsCodeloveBanner } from "@/components/ModelsCodeloveBanner";
import { asset } from "@/lib/asset";
import {
  MODEL_CATEGORIES,
  SAMPLE_GLB_MODELS,
  loadGlbFromUrl,
  parseGlbArrayBuffer,
  parseObjText,
  type ModelCategoryName,
} from "@/lib/pbr/gltfLoader";
import { MATERIALS } from "@/lib/pbr/catalog";
import { generateProceduralPbr } from "@/lib/pbr/procedural";
import { convertImageToPbr } from "@/lib/pbr/imageToPbr";
import { downloadPbrZip } from "@/lib/pbr/exporter";
import type { ExportImageFormat, GeneratedPbrSet, LightingPreset } from "@/lib/pbr/types";

const LIGHTS: { id: LightingPreset; label: string; bg: string; keyColor: number; keyInt: number }[] = [
  { id: "studio", label: "Soft", bg: "#101016", keyColor: 0xffffff, keyInt: 2.2 },
  { id: "sunset", label: "Warm", bg: "#15110d", keyColor: 0xffd7b0, keyInt: 2.4 },
  { id: "cool", label: "Cool", bg: "#0d1218", keyColor: 0xe4f0ff, keyInt: 2.3 },
  { id: "dramatic", label: "Dark", bg: "#060608", keyColor: 0xffffff, keyInt: 2.9 },
];

/** Generates clean world-space box UVs so seamless PBR maps wrap any 3D mesh cleanly without stretching. */
function applyBoxUvs(geo: THREE.BufferGeometry, forceOverwrite: boolean) {
  if (!forceOverwrite && geo.attributes.uv) {
    if (!geo.attributes.uv2) {
      geo.setAttribute("uv2", new THREE.BufferAttribute(geo.attributes.uv.array, 2));
    }
    return;
  }
  geo.computeBoundingBox();
  if (!geo.attributes.normal) geo.computeVertexNormals();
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

function normalizeAndCenterModel(root: THREE.Object3D) {
  const box = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const maxAxis = Math.max(size.x, size.y, size.z, 0.001);
  const scale = 2.1 / maxAxis;
  root.scale.multiplyScalar(scale);
  root.position.sub(center.multiplyScalar(scale));
}

export function ModelTexturerStudio() {
  const searchParams = useSearchParams();
  const studioRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const modelInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const initialModelId = searchParams.get("model") ?? "motorbike";
  const initialModel = SAMPLE_GLB_MODELS.find((m) => m.id === initialModelId) ?? SAMPLE_GLB_MODELS[0];

  const [activeModelId, setActiveModelId] = useState<string | null>(initialModel.id);
  const [modelName, setModelName] = useState(initialModel.label);
  const [modelError, setModelError] = useState<string | null>(null);
  const [loadingModel, setLoadingModel] = useState(false);

  const [textureMode, setTextureMode] = useState<"library" | "image">("library");
  const [applyPbr, setApplyPbr] = useState(true);
  const [boxUvs, setBoxUvs] = useState(true);

  const [libSearch, setLibSearch] = useState("");
  const [selectedSlug, setSelectedSlug] = useState(initialModel.suggestedPbr);

  const [customImageCanvas, setCustomImageCanvas] = useState<HTMLCanvasElement | null>(null);
  const [customImageName, setCustomImageName] = useState("custom-surface");
  const [seamless, setSeamless] = useState(true);
  const [imgNormalStrength, setImgNormalStrength] = useState(2.8);

  const [tiling, setTiling] = useState(2);
  const [normalScale, setNormalScale] = useState(1.3);
  const [roughMult, setRoughMult] = useState(1.0);
  const [metalOverride, setMetalOverride] = useState<number | null>(null);
  const [lighting, setLighting] = useState<LightingPreset>("studio");
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);

  const [modelCatFilter, setModelCatFilter] = useState<ModelCategoryName | "All">("All");
  const [showEmbedBrowser, setShowEmbedBrowser] = useState(false);

  const [exportSize, setExportSize] = useState<512 | 1024 | 2048>(1024);
  const [format, setFormat] = useState<ExportImageFormat>("png");
  const [busy, setBusy] = useState<string | null>(null);
  const [pbr, setPbr] = useState<GeneratedPbrSet | null>(null);

  const sceneRefs = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    modelGroup: THREE.Group;
    sharedMaterial: THREE.MeshStandardMaterial;
    originalMaterials: Map<THREE.Mesh, THREE.Material | THREE.Material[]>;
    originalUvs: Map<THREE.BufferGeometry, { uv?: THREE.BufferAttribute; uv2?: THREE.BufferAttribute }>;
    keyLight: THREE.DirectionalLight;
    textures: THREE.CanvasTexture[];
  } | null>(null);

  const selectedMaterial = useMemo(
    () => MATERIALS.find((m) => m.slug === selectedSlug) ?? MATERIALS[0],
    [selectedSlug]
  );

  const quickResults = useMemo(() => {
    const q = libSearch.trim().toLowerCase();
    if (!q) return MATERIALS.slice(0, 14);
    return MATERIALS.filter(
      (m) => m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)
    ).slice(0, 18);
  }, [libSearch]);

  const filteredGalleryModels = useMemo(() => {
    if (modelCatFilter === "All") return SAMPLE_GLB_MODELS;
    return SAMPLE_GLB_MODELS.filter((m) => m.category === modelCatFilter);
  }, [modelCatFilter]);

  const activeCategoryInfo = useMemo(
    () => MODEL_CATEGORIES.find((c) => c.name === modelCatFilter),
    [modelCatFilter]
  );

  const setLoadedRoot = (root: THREE.Object3D, label: string) => {
    const refs = sceneRefs.current;
    if (!refs) return;
    while (refs.modelGroup.children.length > 0) {
      const child = refs.modelGroup.children[0];
      refs.modelGroup.remove(child);
      child.traverse((o) => {
        if ((o as THREE.Mesh).isMesh) {
          (o as THREE.Mesh).geometry.dispose();
        }
      });
    }
    refs.originalMaterials.clear();
    refs.originalUvs.clear();

    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        refs.originalMaterials.set(mesh, mesh.material);
        refs.originalUvs.set(mesh.geometry, {
          uv: mesh.geometry.attributes.uv ? (mesh.geometry.attributes.uv.clone() as THREE.BufferAttribute) : undefined,
          uv2: mesh.geometry.attributes.uv2 ? (mesh.geometry.attributes.uv2.clone() as THREE.BufferAttribute) : undefined,
        });
        applyBoxUvs(mesh.geometry, boxUvs);
        if (applyPbr) {
          mesh.material = refs.sharedMaterial;
        }
      }
    });

    normalizeAndCenterModel(root);
    refs.modelGroup.add(root);
    refs.camera.position.set(0.9, 0.7, 3.1);
    refs.controls.target.set(0, 0, 0);
    refs.controls.update();
    setModelName(label);
    setModelError(null);
  };

  // Initialize Three.js WebGL scene and load initial high-detail .GLB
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
    scene.environmentIntensity = 0.9;

    const camera = new THREE.PerspectiveCamera(42, container.clientWidth / container.clientHeight, 0.05, 100);
    camera.position.set(0.9, 0.7, 3.1);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 1.1;
    controls.maxDistance = 10;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.0;

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(3.5, 4.5, 3.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe4e4e7, 0.85);
    fillLight.position.set(-4, -1.5, -2.5);
    scene.add(fillLight);

    const sharedMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.7,
      metalness: 0.5,
      side: THREE.DoubleSide,
    });

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    sceneRefs.current = {
      renderer,
      scene,
      camera,
      controls,
      modelGroup,
      sharedMaterial,
      originalMaterials: new Map(),
      originalUvs: new Map(),
      keyLight,
      textures: [],
    };

    // Load initial .GLB model from public/models/
    setLoadingModel(true);
    loadGlbFromUrl(initialModel.file, renderer)
      .then((gltf) => {
        if (sceneRefs.current) {
          setLoadedRoot(gltf.scene, initialModel.label);
        }
      })
      .catch((err) => {
        setModelError(err instanceof Error ? err.message : "Could not load model.");
      })
      .finally(() => setLoadingModel(false));

    const ro = new ResizeObserver(() => {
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
      sharedMaterial.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRefs.current = null;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Generate PBR maps when library selection or uploaded image changes
  useEffect(() => {
    let active = true;
    const id = requestAnimationFrame(() => {
      if (textureMode === "image" && customImageCanvas) {
        const next = convertImageToPbr(customImageCanvas, customImageCanvas.width, customImageCanvas.height, {
          size: 512,
          seamless,
          normalStrength: imgNormalStrength,
          invertHeight: false,
          roughnessBase: 0.55,
          roughnessContrast: 0.45,
          aoIntensity: 0.75,
          metalness: metalOverride ?? 0,
        });
        if (active) setPbr(next);
      } else {
        const next = generateProceduralPbr(selectedMaterial, 512);
        if (active) setPbr(next);
      }
    });
    return () => {
      active = false;
      cancelAnimationFrame(id);
    };
  }, [textureMode, customImageCanvas, seamless, imgNormalStrength, metalOverride, selectedMaterial]);

  // Apply PBR textures to sharedMaterial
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

    const m = refs.sharedMaterial;
    m.map = makeTex(pbr.albedo, true);
    m.normalMap = makeTex(pbr.normal, false);
    m.roughnessMap = makeTex(pbr.roughness, false);
    m.aoMap = makeTex(pbr.ao, false);
    m.metalnessMap = makeTex(pbr.metallic, false);
    m.metalness = metalOverride !== null ? metalOverride : 1.0;
    m.roughness = roughMult;
    m.normalScale.set(normalScale, normalScale);
    m.wireframe = wireframe;
    m.needsUpdate = true;
  }, [pbr]); // eslint-disable-line react-hooks/exhaustive-deps

  // Toggle between Original Model Material vs Applied PBR Texture & Box UVs
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    refs.modelGroup.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        if (applyPbr) {
          mesh.material = refs.sharedMaterial;
          if (boxUvs) {
            applyBoxUvs(mesh.geometry, true);
          } else {
            const saved = refs.originalUvs.get(mesh.geometry);
            if (saved?.uv) {
              mesh.geometry.setAttribute("uv", saved.uv.clone());
              mesh.geometry.setAttribute("uv2", (saved.uv2 ?? saved.uv).clone());
            }
          }
        } else {
          const origMat = refs.originalMaterials.get(mesh);
          if (origMat) mesh.material = origMat;
          const saved = refs.originalUvs.get(mesh.geometry);
          if (saved?.uv) {
            mesh.geometry.setAttribute("uv", saved.uv.clone());
          }
        }
      }
    });
  }, [applyPbr, boxUvs]);

  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    refs.textures.forEach((t) => {
      t.repeat.set(tiling, tiling);
      t.needsUpdate = true;
    });
    refs.sharedMaterial.normalScale.set(normalScale, normalScale);
    refs.sharedMaterial.roughness = roughMult;
    refs.sharedMaterial.metalness = metalOverride !== null ? metalOverride : 1.0;
    refs.sharedMaterial.wireframe = wireframe;
    refs.controls.autoRotate = autoRotate;
  }, [tiling, normalScale, roughMult, metalOverride, wireframe, autoRotate]);

  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const cfg = LIGHTS.find((l) => l.id === lighting) ?? LIGHTS[0];
    refs.scene.background = new THREE.Color(cfg.bg);
    refs.keyLight.color.setHex(cfg.keyColor);
    refs.keyLight.intensity = cfg.keyInt;
  }, [lighting]);

  const handleModelFile = async (file: File) => {
    const refs = sceneRefs.current;
    const ext = file.name.split(".").pop()?.toLowerCase();
    setModelError(null);
    setLoadingModel(true);
    try {
      if (ext === "glb" || ext === "gltf") {
        const buf = await file.arrayBuffer();
        const gltf = await parseGlbArrayBuffer(buf, refs?.renderer);
        setActiveModelId(null);
        setLoadedRoot(gltf.scene, file.name);
      } else if (ext === "obj") {
        const text = await file.text();
        const obj = parseObjText(text);
        setActiveModelId(null);
        setLoadedRoot(obj, file.name);
      } else {
        setModelError("Please upload a .glb, .gltf, or .obj 3D model file.");
      }
    } catch (err) {
      setModelError(err instanceof Error ? err.message : "Could not parse this 3D file.");
    } finally {
      setLoadingModel(false);
    }
  };

  const handleSelectGalleryModel = async (model: (typeof SAMPLE_GLB_MODELS)[number], applySuggested = false) => {
    const refs = sceneRefs.current;
    setModelError(null);
    setLoadingModel(true);
    setActiveModelId(model.id);
    if (applySuggested) {
      setSelectedSlug(model.suggestedPbr);
      setTextureMode("library");
      setApplyPbr(true);
    }
    try {
      const gltf = await loadGlbFromUrl(model.file, refs?.renderer);
      setLoadedRoot(gltf.scene, model.label);
      studioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      setModelError(err instanceof Error ? err.message : "Failed to load 3D model.");
    } finally {
      setLoadingModel(false);
    }
  };

  const handleImageFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const maxDim = Math.min(2048, Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas");
      c.width = maxDim;
      c.height = maxDim;
      const ctx = c.getContext("2d")!;
      const minSide = Math.min(img.naturalWidth, img.naturalHeight);
      const sx = (img.naturalWidth - minSide) * 0.5;
      const sy = (img.naturalHeight - minSide) * 0.5;
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, maxDim, maxDim);
      setCustomImageCanvas(c);
      setCustomImageName(file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9-]+/g, "-") || "custom-pbr");
      setTextureMode("image");
      setApplyPbr(true);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const exportTexturedGlb = async () => {
    const refs = sceneRefs.current;
    if (!refs) return;
    setBusy("glb");
    try {
      const exporter = new GLTFExporter();
      const buffer = await new Promise<ArrayBuffer>((resolve, reject) => {
        exporter.parse(
          refs.modelGroup,
          (res) => resolve(res as ArrayBuffer),
          (err) => reject(err),
          { binary: true }
        );
      });
      const blob = new Blob([buffer], { type: "model/gltf-binary" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const slug = textureMode === "image" ? customImageName : selectedMaterial.slug;
      a.download = `${activeModelId ?? "custom"}-${slug}.glb`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } finally {
      setBusy(null);
    }
  };

  const exportTexturesZip = async () => {
    setBusy("zip");
    try {
      await new Promise((r) => setTimeout(r, 25));
      if (textureMode === "image" && customImageCanvas) {
        const hi = convertImageToPbr(customImageCanvas, customImageCanvas.width, customImageCanvas.height, {
          size: exportSize,
          seamless,
          normalStrength: imgNormalStrength,
          invertHeight: false,
          roughnessBase: 0.55,
          roughnessContrast: 0.45,
          aoIntensity: 0.75,
          metalness: metalOverride ?? 0,
        });
        await downloadPbrZip(hi, {
          slug: customImageName,
          name: customImageName,
          metalness: metalOverride ?? 0,
          format,
        });
      } else {
        const hi = generateProceduralPbr(selectedMaterial, exportSize);
        await downloadPbrZip(hi, {
          slug: selectedMaterial.slug,
          name: selectedMaterial.name,
          metalness: selectedMaterial.metalness,
          ior: selectedMaterial.ior,
          physicalSize: selectedMaterial.physicalSize,
          format,
        });
      }
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-14">
      {/* 1. Interactive 3D Model + PBR Texturer Studio */}
      <div ref={studioRef} className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <div className="panel p-3 sm:p-4">
            <div className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-alt)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--border)] bg-[color:var(--card)] px-4 py-2.5 text-xs text-[color:var(--fg)]">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold">
                  <Box className="h-3.5 w-3.5" /> {modelName}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setApplyPbr((v) => !v)}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${
                      applyPbr ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-[color:var(--bg)]" : "border-[color:var(--border-strong)] bg-[color:var(--card)] text-[color:var(--fg)]"
                    }`}
                  >
                    {applyPbr ? "PBR Texture On" : "Original Look"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setWireframe((w) => !w)}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] ${
                      wireframe ? "border-[color:var(--fg)] bg-[color:var(--fg)] font-semibold text-[color:var(--bg)]" : "border-[color:var(--border-strong)] bg-[color:var(--card)] text-[color:var(--fg)] hover:bg-[color:var(--card-alt)]"
                    }`}
                  >
                    Wireframe
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoRotate((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-full border border-[color:var(--border-strong)] bg-[color:var(--card)] px-3 py-1 font-mono text-[11px] text-[color:var(--fg)] hover:bg-[color:var(--card-alt)]"
                  >
                    {autoRotate ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    {autoRotate ? "Spin" : "Paused"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const refs = sceneRefs.current;
                      if (!refs) return;
                      refs.camera.position.set(0.9, 0.7, 3.1);
                      refs.controls.target.set(0, 0, 0);
                      refs.controls.update();
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-[color:var(--border-strong)] bg-[color:var(--card)] px-3 py-1 font-mono text-[11px] text-[color:var(--fg)] hover:bg-[color:var(--card-alt)]"
                  >
                    <RotateCcw className="h-3 w-3" /> Reset
                  </button>
                </div>
              </div>

              <div className="relative h-[400px] w-full sm:h-[470px]">
                <div ref={hostRef} className="h-full w-full" />
                {loadingModel && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[color:var(--bg)]/80 font-mono text-xs font-semibold text-[color:var(--fg)] backdrop-blur-sm">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading 3D .GLB model…
                  </div>
                )}
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-[color:var(--border)] bg-[color:var(--bg)]/80 px-3 py-1 font-mono text-[10.5px] text-[color:var(--muted)]">
                  Drag to orbit · Scroll to zoom · Click any 3D model below to swap
                </span>
              </div>

              <div className="grid gap-4 border-t border-[color:var(--border)] bg-[color:var(--card)] px-4 py-3.5 text-xs text-[color:var(--fg)] sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[color:var(--subtle)]">Lighting</span>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {LIGHTS.map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => setLighting(l.id)}
                        className={`rounded-full px-2.5 py-1 text-[11px] ${
                          lighting === l.id ? "bg-[color:var(--fg)] font-semibold text-[color:var(--bg)]" : "bg-[color:var(--card-alt)] text-[color:var(--muted)] hover:text-[color:var(--fg)]"
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[color:var(--subtle)]">
                    <span>UV Tiling</span>
                    <span className="font-semibold text-[color:var(--fg)]">{tiling}×{tiling}</span>
                  </div>
                  <input type="range" min={1} max={8} step={1} value={tiling} onChange={(e) => setTiling(Number(e.target.value))} className="mt-2 w-full accent-[color:var(--accent)]" />
                </div>

                <div>
                  <div className="flex justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[color:var(--subtle)]">
                    <span>Normal</span>
                    <span className="font-semibold text-[color:var(--fg)]">{normalScale.toFixed(1)}</span>
                  </div>
                  <input type="range" min={0} max={3.5} step={0.1} value={normalScale} onChange={(e) => setNormalScale(Number(e.target.value))} className="mt-2 w-full accent-[color:var(--accent)]" />
                </div>

                <div>
                  <div className="flex justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[color:var(--subtle)]">
                    <span>Roughness</span>
                    <span className="font-semibold text-[color:var(--fg)]">{roughMult.toFixed(2)}</span>
                  </div>
                  <input type="range" min={0.2} max={1.6} step={0.05} value={roughMult} onChange={(e) => setRoughMult(Number(e.target.value))} className="mt-2 w-full accent-[color:var(--accent)]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Upload Model + Apply Image/Texture + Export */}
        <aside className="space-y-5">
          <div className="panel p-6">
            <span className="eyebrow">Step 1 · 3D Model (.GLB / .OBJ)</span>
            <div
              onClick={() => modelInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") modelInputRef.current?.click();
              }}
              className="mt-3.5 flex items-center gap-3.5 rounded-2xl border-2 border-dashed border-[color:var(--border-strong)] bg-[color:var(--bg-alt)] p-4 transition-colors hover:border-[color:var(--fg)]"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[color:var(--card)] shadow-[var(--shadow-sm)]">
                <Upload className="h-5 w-5 text-[color:var(--fg)]" />
              </span>
              <div>
                <p className="text-[14px] font-bold text-[color:var(--fg)]">Upload your own .GLB / .OBJ</p>
                <p className="text-[12px] text-[color:var(--muted)]">Supports Draco, Meshopt &amp; KTX2 models</p>
              </div>
              <input
                ref={modelInputRef}
                type="file"
                accept=".glb,.gltf,.obj"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleModelFile(f);
                }}
              />
            </div>
            {modelError && <p className="mt-2 text-[12.5px] font-semibold text-red-600">{modelError}</p>}

            <div className="mt-5 border-t border-[color:var(--border)] pt-5">
              <div className="flex items-center justify-between gap-2">
                <span className="eyebrow">Step 2 · Image or PBR Texture</span>
              </div>

              <label className="mt-3 flex items-center justify-between rounded-xl bg-[color:var(--bg-alt)] px-3.5 py-2 text-[12.5px]">
                <span className="font-semibold text-[color:var(--fg)]">Auto Box-UVs (Clean Seamless Wrap)</span>
                <input type="checkbox" checked={boxUvs} onChange={(e) => setBoxUvs(e.target.checked)} className="h-4 w-4 accent-[color:var(--accent)]" />
              </label>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTextureMode("library")}
                  className={`rounded-full border py-2 text-[12.5px] font-semibold ${
                    textureMode === "library"
                      ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-[color:var(--bg)]"
                      : "border-[color:var(--border-strong)] bg-[color:var(--card)] text-[color:var(--fg)]"
                  }`}
                >
                  1,080+ Library
                </button>
                <button
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full border py-2 text-[12.5px] font-semibold ${
                    textureMode === "image"
                      ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-[color:var(--bg)]"
                      : "border-[color:var(--border-strong)] bg-[color:var(--card)] text-[color:var(--fg)]"
                  }`}
                >
                  <ImagePlus className="h-3.5 w-3.5" /> Upload Image
                </button>
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleImageFile(f);
                  }}
                />
              </div>

              {textureMode === "image" && customImageCanvas ? (
                <div className="mt-3.5 space-y-3 rounded-[18px] border border-[color:var(--border)] bg-[color:var(--bg-alt)] p-4 text-[13px]">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[color:var(--fg)]">{customImageName}</span>
                    <button type="button" onClick={() => imageInputRef.current?.click()} className="text-[12px] font-semibold underline">
                      Change image
                    </button>
                  </div>
                  <label className="flex items-center justify-between">
                    <span>Seamless Edge Blend</span>
                    <input type="checkbox" checked={seamless} onChange={(e) => setSeamless(e.target.checked)} className="h-4 w-4 accent-[color:var(--accent)]" />
                  </label>
                  <div>
                    <div className="flex justify-between font-mono text-[11px]">
                      <span>Normal Depth</span>
                      <span>{imgNormalStrength.toFixed(1)}</span>
                    </div>
                    <input type="range" min={0.5} max={6} step={0.1} value={imgNormalStrength} onChange={(e) => setImgNormalStrength(Number(e.target.value))} className="mt-1 w-full accent-[color:var(--accent)]" />
                  </div>
                </div>
              ) : (
                <div className="mt-3.5">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--subtle)]" />
                    <input
                      type="search"
                      value={libSearch}
                      onChange={(e) => setLibSearch(e.target.value)}
                      placeholder="Search 1,080+ textures…"
                      className="field h-10 pl-9 text-[13px]"
                    />
                  </div>
                  <div className="mt-2.5 max-h-40 space-y-1 overflow-y-auto pr-1">
                    {quickResults.map((m) => (
                      <button
                        key={m.slug}
                        type="button"
                        onClick={() => {
                          setTextureMode("library");
                          setSelectedSlug(m.slug);
                          setApplyPbr(true);
                          setMetalOverride(null);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[12.5px] transition-colors ${
                          selectedSlug === m.slug && textureMode === "library"
                            ? "bg-[color:var(--fg)] font-semibold text-[color:var(--bg)]"
                            : "bg-[color:var(--bg-alt)] text-[color:var(--fg)] hover:bg-[color:var(--accent-tint)]"
                        }`}
                      >
                        <span className="truncate pr-2">{m.name}</span>
                        <span className="shrink-0 font-mono text-[10px] uppercase opacity-70">{m.category}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 border-t border-[color:var(--border)] pt-5">
              <span className="eyebrow">Step 3 · Export .GLB &amp; Maps</span>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {([512, 1024, 2048] as const).map((res) => (
                  <button
                    key={res}
                    type="button"
                    onClick={() => setExportSize(res)}
                    className={`rounded-full border py-1.5 font-mono text-[11.5px] font-semibold ${
                      exportSize === res ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-[color:var(--bg)]" : "border-[color:var(--border-strong)] bg-[color:var(--card)] text-[color:var(--fg)]"
                    }`}
                  >
                    {res}px
                  </button>
                ))}
              </div>

              <div className="mt-2 grid grid-cols-3 gap-2">
                {(["png", "webp", "jpg"] as ExportImageFormat[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFormat(f)}
                    className={`rounded-full border py-1.5 font-mono text-[11.5px] font-semibold uppercase ${
                      format === f ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-[color:var(--bg)]" : "border-[color:var(--border-strong)] bg-[color:var(--card)] text-[color:var(--fg)]"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid gap-2.5">
                <button type="button" onClick={exportTexturedGlb} disabled={busy !== null} className="btn btn-primary h-11 w-full px-4 text-[13.5px]">
                  {busy === "glb" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                  {busy === "glb" ? "Packing .GLB…" : "Download Textured 3D Model (.GLB)"}
                </button>
                <button type="button" onClick={exportTexturesZip} disabled={busy !== null} className="btn btn-secondary h-11 w-full px-4 text-[13.5px]">
                  {busy === "zip" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileArchive className="h-4 w-4" />}
                  {busy === "zip" ? "Generating ZIP…" : `Download PBR Maps ZIP (${exportSize}px)`}
                </button>
              </div>

              <p className="mt-3 flex items-center gap-2 text-[11.5px] text-[color:var(--muted)]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[color:var(--fg)]" />
                <span>Runs 100% locally in browser — zero uploads.</span>
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* 2. Real 3D Models Gallery + 16 Categories from models.codelove.in */}
      <section className="border-t border-[color:var(--border)] pt-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">18 Ready-to-Texture .GLBs · 16 Categories</span>
            <h2 className="mt-3 text-[28px] font-semibold text-[color:var(--fg)] sm:text-[38px]">
              Click any 3D model to add PBR textures
            </h2>
            <p className="mt-1.5 max-w-2xl text-[15px] text-[color:var(--muted)]">
              Want more? Browse 3,000+ free models across all 16 categories on{" "}
              <a href="https://models.codelove.in" target="_blank" rel="noopener" className="font-semibold text-[color:var(--fg)] underline">
                models.codelove.in
              </a>
              , download any <code>.glb</code>, and drop it into Step 1 above.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowEmbedBrowser((v) => !v)}
              className="btn btn-secondary h-10 px-4 text-[13px]"
            >
              <Globe className="h-4 w-4" />
              {showEmbedBrowser ? "Hide models.codelove.in" : "Browse models.codelove.in Here"}
            </button>
            <a
              href="https://models.codelove.in/models/"
              target="_blank"
              rel="noopener"
              className="btn btn-primary h-10 px-4 text-[13px]"
            >
              Get More 3D Models <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Toggleable embedded models.codelove.in browser */}
        {showEmbedBrowser && (
          <div className="panel mt-6 overflow-hidden p-3">
            <div className="mb-2 flex items-center justify-between px-2 text-xs text-[color:var(--muted)]">
              <span>Live preview: models.codelove.in — Download any .GLB and upload it into Step 1</span>
              <a
                href={activeCategoryInfo ? activeCategoryInfo.externalUrl : "https://models.codelove.in/models/"}
                target="_blank"
                rel="noopener"
                className="font-semibold text-[color:var(--fg)] underline"
              >
                Open full tab →
              </a>
            </div>
            <iframe
              src={activeCategoryInfo ? activeCategoryInfo.externalUrl : "https://models.codelove.in/models/"}
              title="models.codelove.in 3D Model Library"
              className="h-[520px] w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)]"
            />
          </div>
        )}

        {/* All 16 Real Categories from models.codelove.in (scrolls cleanly on mobile) */}
        <div className="mt-6 flex flex-nowrap gap-2 overflow-x-auto pb-1.5 sm:mt-7 sm:flex-wrap sm:overflow-visible sm:pb-0">
          <button
            type="button"
            onClick={() => setModelCatFilter("All")}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
              modelCatFilter === "All"
                ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-[color:var(--bg)]"
                : "border-[color:var(--border)] bg-[color:var(--card-alt)] text-[color:var(--muted)] hover:border-[color:var(--fg)] hover:text-[color:var(--fg)]"
            }`}
          >
            All ({SAMPLE_GLB_MODELS.length})
          </button>
          {MODEL_CATEGORIES.map((c) => {
            const active = modelCatFilter === c.name;
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => setModelCatFilter(c.name)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  active
                    ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-[color:var(--bg)]"
                    : "border-[color:var(--border)] bg-[color:var(--card-alt)] text-[color:var(--muted)] hover:border-[color:var(--fg)] hover:text-[color:var(--fg)]"
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>

        {/* Active category redirect strip */}
        {activeCategoryInfo && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-alt)] px-5 py-3.5">
            <div>
              <strong className="text-[14.5px] text-[color:var(--fg)]">{activeCategoryInfo.name} on models.codelove.in</strong>
              <p className="text-[13px] text-[color:var(--muted)]">{activeCategoryInfo.blurb}</p>
            </div>
            <a
              href={activeCategoryInfo.externalUrl}
              target="_blank"
              rel="noopener"
              className="btn btn-primary h-9 px-4 text-[12.5px]"
            >
              Download {activeCategoryInfo.name} .GLBs <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {/* High-detail .GLB Model Cards with real WebP 3D renders (2-col on mobile, 4-col on desktop) */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {filteredGalleryModels.map((m) => {
            const isActive = activeModelId === m.id;
            return (
              <div
                key={m.id}
                className={`card card-lift flex h-full flex-col overflow-hidden ${
                  isActive ? "ring-2 ring-[color:var(--fg)]" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectGalleryModel(m, true)}
                  className="relative flex h-32 w-full shrink-0 items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_100%,#14251c_0%,#0d0d13_72%)] p-3 text-left sm:h-44 sm:p-4"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(m.thumb)}
                    alt={`${m.label} 3D model`}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain drop-shadow-sm transition-transform duration-300 hover:scale-105"
                  />
                  <span className="absolute left-2 top-2 rounded-full border border-[color:var(--border)] bg-[color:var(--card)] px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-[color:var(--muted)] sm:left-3 sm:top-3 sm:px-2.5 sm:text-[10px]">
                    {m.category}
                  </span>
                  <span className="absolute right-2 top-2 rounded-full bg-[color:var(--fg)] px-2 py-0.5 font-mono text-[9px] font-semibold text-[color:var(--bg)] sm:right-3 sm:top-3 sm:px-2.5 sm:text-[10px]">
                    {(m.tris / 1000).toFixed(1)}k
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between border-t border-[color:var(--border)] p-3 sm:p-4">
                  <div>
                    <h3 className="truncate text-[14px] font-bold text-[color:var(--fg)] sm:text-[15.5px]">{m.label}</h3>
                    <p className="mt-0.5 hidden font-mono text-[11px] text-[color:var(--subtle)] sm:block">
                      Click to texture .GLB
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectGalleryModel(m, true)}
                    className={`btn mt-2.5 h-8 w-full px-2.5 text-[11.5px] sm:mt-3 sm:h-9 sm:px-3 sm:text-[12.5px] ${
                      isActive ? "btn-primary" : "btn-secondary"
                    }`}
                  >
                    <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    {isActive ? "Loaded" : "Texture"}
                  </button>
                </div>
              </div>
            );
          })}

          {(() => {
            const remLg = (4 - (filteredGalleryModels.length % 4)) % 4 || 4;
            const spanCls =
              remLg === 4
                ? "col-span-2 md:col-span-3 lg:col-span-4"
                : remLg === 3
                ? "col-span-2 md:col-span-2 lg:col-span-3"
                : remLg === 2
                ? "col-span-2 md:col-span-1 lg:col-span-2"
                : "col-span-2 sm:col-span-1";
            return (
              <ModelsCodeloveBanner
                categoryName={activeCategoryInfo?.name}
                categoryUrl={activeCategoryInfo?.externalUrl}
                compact={remLg === 1}
                className={spanCls}
              />
            );
          })()}
        </div>

        {/* All 16 Category Cards redirecting to models.codelove.in */}
        <div className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[color:var(--border)] pb-4">
            <div>
              <span className="eyebrow">Explore Full 3D Library</span>
              <h2 className="mt-3 text-[26px] font-semibold text-[color:var(--fg)] sm:text-[32px]">
                All 16 Categories on models.codelove.in
              </h2>
            </div>
            <a href="https://models.codelove.in" target="_blank" rel="noopener" className="btn btn-outline h-9 px-4 text-[13px]">
              Open models.codelove.in <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {MODEL_CATEGORIES.map((c) => (
              <a
                key={c.slug}
                href={c.externalUrl}
                target="_blank"
                rel="noopener"
                className="card card-lift group flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[16px] font-bold text-[color:var(--fg)]">{c.name}</span>
                    <ArrowUpRight className="h-4 w-4 text-[color:var(--subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[color:var(--fg)]" />
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[color:var(--muted)]">{c.blurb}</p>
                </div>
                <span className="mt-3 inline-block font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[color:var(--subtle)]">
                  Download .GLB →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
