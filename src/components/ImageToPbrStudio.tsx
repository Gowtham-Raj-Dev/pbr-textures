"use client";

import { useEffect, useRef, useState } from "react";
import { Download, FileArchive, ImagePlus, Loader2, ShieldCheck } from "lucide-react";
import { MaterialViewport3D } from "@/components/MaterialViewport3D";
import { convertImageToPbr } from "@/lib/pbr/imageToPbr";
import { downloadPbrZip, downloadSingleMap } from "@/lib/pbr/exporter";
import { MATERIALS } from "@/lib/pbr/catalog";
import { generateProceduralPbr } from "@/lib/pbr/procedural";
import type { ExportImageFormat, GeneratedPbrSet, MapType } from "@/lib/pbr/types";

export function ImageToPbrStudio() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [sourceCanvas, setSourceCanvas] = useState<HTMLCanvasElement | null>(null);
  const [sourceName, setSourceName] = useState("sample-brick-surface");

  const [seamless, setSeamless] = useState(true);
  const [normalStrength, setNormalStrength] = useState(2.8);
  const [invertHeight, setInvertHeight] = useState(false);
  const [roughnessBase, setRoughnessBase] = useState(0.58);
  const [roughnessContrast, setRoughnessContrast] = useState(0.45);
  const [aoIntensity, setAoIntensity] = useState(0.75);
  const [metalness, setMetalness] = useState(0);
  const [exportSize, setExportSize] = useState<512 | 1024 | 2048>(1024);
  const [format, setFormat] = useState<ExportImageFormat>("png");

  const [pbr, setPbr] = useState<GeneratedPbrSet | null>(null);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const sample = MATERIALS.find((m) => m.slug === "red-clay-brick-wall") ?? MATERIALS[0];
    const generated = generateProceduralPbr(sample, 512);
    setSourceCanvas(generated.albedo);
    setSourceName(sample.slug);
  }, []);

  useEffect(() => {
    if (!sourceCanvas) return;
    const id = requestAnimationFrame(() => {
      const next = convertImageToPbr(sourceCanvas, sourceCanvas.width, sourceCanvas.height, {
        size: 512,
        seamless,
        normalStrength,
        invertHeight,
        roughnessBase,
        roughnessContrast,
        aoIntensity,
        metalness,
      });
      setPbr(next);
    });
    return () => cancelAnimationFrame(id);
  }, [sourceCanvas, seamless, normalStrength, invertHeight, roughnessBase, roughnessContrast, aoIntensity, metalness]);

  const loadFile = (file: File) => {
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
      setSourceCanvas(c);
      setSourceName(file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9-]+/g, "-") || "custom-material");
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const loadPresetSample = (slug: string) => {
    const m = MATERIALS.find((item) => item.slug === slug);
    if (!m) return;
    const g = generateProceduralPbr(m, 512);
    setSourceCanvas(g.albedo);
    setSourceName(m.slug);
    setMetalness(m.metalness);
  };

  const handleExportZip = async () => {
    if (!sourceCanvas) return;
    setBusy(true);
    try {
      await new Promise((r) => setTimeout(r, 25));
      const hiRes =
        exportSize === 512 && pbr
          ? pbr
          : convertImageToPbr(sourceCanvas, sourceCanvas.width, sourceCanvas.height, {
              size: exportSize,
              seamless,
              normalStrength,
              invertHeight,
              roughnessBase,
              roughnessContrast,
              aoIntensity,
              metalness,
            });
      await downloadPbrZip(hiRes, {
        slug: sourceName,
        name: sourceName,
        metalness,
        format,
      });
    } finally {
      setBusy(false);
    }
  };

  const handleExportSingle = async (map: MapType) => {
    if (!sourceCanvas) return;
    setBusy(true);
    try {
      const hiRes =
        exportSize === 512 && pbr
          ? pbr
          : convertImageToPbr(sourceCanvas, sourceCanvas.width, sourceCanvas.height, {
              size: exportSize,
              seamless,
              normalStrength,
              invertHeight,
              roughnessBase,
              roughnessContrast,
              aoIntensity,
              metalness,
            });
      await downloadSingleMap(hiRes[map], sourceName, map, exportSize, format);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <div className="panel p-3 sm:p-4">
          <MaterialViewport3D pbr={pbr} defaultMetalness={metalness} defaultNormalStrength={1.1} />
        </div>

        {/* Quick individual downloads */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="label mr-1">Download single map:</span>
          {(["albedo", "normal", "roughness", "height", "ao"] as MapType[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handleExportSingle(m)}
              disabled={busy}
              className="btn btn-outline h-9 px-3.5 font-mono text-[11.5px] capitalize"
            >
              <Download className="h-3 w-3" /> {m}
            </button>
          ))}
        </div>
      </div>

      {/* Controls panel */}
      <aside className="panel p-6 sm:p-7">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const f = e.dataTransfer.files?.[0];
            if (f) loadFile(f);
          }}
          onClick={() => fileRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") fileRef.current?.click();
          }}
          className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
            dragging
              ? "border-[color:var(--fg)] bg-[color:var(--card-alt)]"
              : "border-[color:var(--border-strong)] bg-[color:var(--bg-alt)] hover:border-[color:var(--fg)]"
          }`}
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--card)] shadow-[var(--shadow-sm)]">
            <ImagePlus className="h-6 w-6 text-[color:var(--fg)]" />
          </span>
          <p className="mt-3 text-[14.5px] font-bold text-[color:var(--fg)]">Drop any photo or click to browse</p>
          <p className="mt-0.5 font-mono text-[11px] text-[color:var(--subtle)]">JPG, PNG, WebP · 100% private in browser</p>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) loadFile(f);
            }}
          />
        </div>

        {/* Sample quick-test buttons */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-[12px]">
          <span className="font-mono text-[color:var(--subtle)]">Samples:</span>
          {[
            ["red-clay-brick-wall", "Brick"],
            ["walnut-floor-planks", "Wood"],
            ["european-cobblestone", "Stone"],
          ].map(([slug, label]) => (
            <button
              key={slug}
              type="button"
              onClick={() => loadPresetSample(slug)}
              className="rounded-full border border-[color:var(--border)] bg-[color:var(--card-alt)] px-3 py-1 font-semibold text-[color:var(--muted)] hover:border-[color:var(--fg)] hover:text-[color:var(--fg)]"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4 border-t border-[color:var(--border)] pt-5 text-[13.5px]">
          <label className="flex items-center justify-between gap-3">
            <span className="font-semibold text-[color:var(--fg)]">Make Seamless Tileable</span>
            <input
              type="checkbox"
              checked={seamless}
              onChange={(e) => setSeamless(e.target.checked)}
              className="h-4 w-4 accent-[color:var(--accent)]"
            />
          </label>

          <label className="flex items-center justify-between gap-3">
            <span className="font-semibold text-[color:var(--fg)]">Invert Height / Normal Depth</span>
            <input
              type="checkbox"
              checked={invertHeight}
              onChange={(e) => setInvertHeight(e.target.checked)}
              className="h-4 w-4 accent-[color:var(--accent)]"
            />
          </label>

          <div>
            <div className="flex justify-between font-mono text-[11px]">
              <span>Normal Strength</span>
              <span>{normalStrength.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={6}
              step={0.1}
              value={normalStrength}
              onChange={(e) => setNormalStrength(Number(e.target.value))}
              className="mt-1.5 w-full accent-[color:var(--accent)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span>Roughness Base</span>
                <span>{roughnessBase.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={0.95}
                step={0.05}
                value={roughnessBase}
                onChange={(e) => setRoughnessBase(Number(e.target.value))}
                className="mt-1.5 w-full accent-[color:var(--accent)]"
              />
            </div>
            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span>Contrast</span>
                <span>{roughnessContrast.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={roughnessContrast}
                onChange={(e) => setRoughnessContrast(Number(e.target.value))}
                className="mt-1.5 w-full accent-[color:var(--accent)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span>AO Intensity</span>
                <span>{aoIntensity.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1.5}
                step={0.05}
                value={aoIntensity}
                onChange={(e) => setAoIntensity(Number(e.target.value))}
                className="mt-1.5 w-full accent-[color:var(--accent)]"
              />
            </div>
            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span>Metalness</span>
                <span>{metalness.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={metalness}
                onChange={(e) => setMetalness(Number(e.target.value))}
                className="mt-1.5 w-full accent-[color:var(--accent)]"
              />
            </div>
          </div>
        </div>

        {/* Export Resolution + ZIP */}
        <div className="mt-5 border-t border-[color:var(--border)] pt-5">
          <span className="label block">Output Resolution</span>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {([512, 1024, 2048] as const).map((res) => (
              <button
                key={res}
                type="button"
                onClick={() => setExportSize(res)}
                className={`rounded-full border py-2 font-mono text-[12px] font-semibold transition-colors ${
                  exportSize === res
                    ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-[color:var(--bg)]"
                    : "border-[color:var(--border-strong)] bg-[color:var(--card)] text-[color:var(--fg)] hover:bg-[color:var(--card-alt)]"
                }`}
              >
                {res}px
              </button>
            ))}
          </div>

          <span className="label mt-4 block">Image Format</span>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(["png", "webp", "jpg"] as ExportImageFormat[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFormat(f)}
                className={`rounded-full border py-1.5 font-mono text-[12px] font-semibold uppercase transition-colors ${
                  format === f
                    ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-[color:var(--bg)]"
                    : "border-[color:var(--border-strong)] bg-[color:var(--card)] text-[color:var(--fg)] hover:bg-[color:var(--card-alt)]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportZip}
            disabled={busy || !sourceCanvas}
            className="btn btn-primary mt-4 h-12 w-full px-5 text-[14.5px]"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileArchive className="h-4 w-4" />}
            {busy ? "Generating PBR ZIP…" : `Export ${exportSize}px ${format.toUpperCase()} (ZIP)`}
          </button>

          <p className="mt-3.5 flex items-center gap-2 text-[12px] text-[color:var(--muted)]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[color:var(--fg)]" />
            <span>Zero server uploads. Runs locally in your browser.</span>
          </p>
        </div>
      </aside>
    </div>
  );
}
