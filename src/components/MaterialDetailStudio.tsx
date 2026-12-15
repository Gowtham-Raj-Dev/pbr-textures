"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Download, FileArchive, Loader2, ShieldCheck } from "lucide-react";
import { MaterialViewport3D } from "@/components/MaterialViewport3D";
import { MaterialCard } from "@/components/MaterialCard";
import { ModelsCodeloveBanner } from "@/components/ModelsCodeloveBanner";
import { AdSlot } from "@/components/AdSlot";
import { ADSENSE_SLOTS } from "@/lib/adsense";
import { asset } from "@/lib/asset";
import { downloadPbrZip, downloadSingleMap } from "@/lib/pbr/exporter";
import { generateProceduralPbr } from "@/lib/pbr/procedural";
import type { ExportImageFormat, GeneratedPbrSet, MapType, MaterialSpec } from "@/lib/pbr/types";

const RESOLUTIONS = [512, 1024, 2048] as const;
const FORMATS: { id: ExportImageFormat; label: string }[] = [
  { id: "png", label: "PNG" },
  { id: "webp", label: "WebP" },
  { id: "jpg", label: "JPG" },
];

const MAP_DOWNLOADS: { id: MapType; label: string; space: string }[] = [
  { id: "albedo", label: "Albedo (Base Color)", space: "sRGB" },
  { id: "normal", label: "Normal (OpenGL +Y)", space: "Linear" },
  { id: "roughness", label: "Roughness", space: "Linear" },
  { id: "height", label: "Height / Bump", space: "Linear" },
  { id: "ao", label: "Ambient Occlusion", space: "Linear" },
  { id: "metallic", label: "Metallic Mask", space: "Linear" },
];

export function MaterialDetailStudio({
  material,
  related,
}: {
  material: MaterialSpec;
  related: MaterialSpec[];
}) {
  const [previewPbr, setPreviewPbr] = useState<GeneratedPbrSet | null>(null);
  const [exportSize, setExportSize] = useState<512 | 1024 | 2048>(1024);
  const [format, setFormat] = useState<ExportImageFormat>("png");
  const [busy, setBusy] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    const id = requestAnimationFrame(() => {
      const maps = generateProceduralPbr(material, 512);
      if (active) setPreviewPbr(maps);
    });
    return () => {
      active = false;
      cancelAnimationFrame(id);
    };
  }, [material]);

  const handleDownloadZip = async () => {
    setBusy("zip");
    try {
      await new Promise((r) => setTimeout(r, 25));
      const pbr = exportSize === 512 && previewPbr ? previewPbr : generateProceduralPbr(material, exportSize);
      await downloadPbrZip(pbr, {
        slug: material.slug,
        name: material.name,
        metalness: material.metalness,
        ior: material.ior,
        physicalSize: material.physicalSize,
        format,
      });
    } finally {
      setBusy(null);
    }
  };

  const handleDownloadMap = async (map: MapType) => {
    setBusy(map);
    try {
      await new Promise((r) => setTimeout(r, 20));
      const pbr = exportSize === 512 && previewPbr ? previewPbr : generateProceduralPbr(material, exportSize);
      await downloadSingleMap(pbr[map], material.slug, map, exportSize, format);
    } finally {
      setBusy(null);
    }
  };

  const threeSnippet = `const loader = new THREE.TextureLoader();
const load = (file, srgb = false) => {
  const t = loader.load(file);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const mat = new THREE.MeshStandardMaterial({
  map: load("${material.slug}_albedo.${format}", true),
  normalMap: load("${material.slug}_normal.${format}"),
  roughnessMap: load("${material.slug}_roughness.${format}"),
  aoMap: load("${material.slug}_ao.${format}"),
  metalnessMap: load("${material.slug}_metallic.${format}"),
  metalness: 1.0,
  roughness: 1.0,
});`;

  const copySnippet = async () => {
    await navigator.clipboard.writeText(threeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="wrap py-10 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[11.5px] text-[color:var(--subtle)]">
        <a href={asset("/")} className="hover:text-[color:var(--fg)]">Materials</a>
        <span>/</span>
        <a href={asset(`/category/${material.category}/`)} className="capitalize hover:text-[color:var(--fg)]">
          {material.category}
        </a>
        <span>/</span>
        <span className="text-[color:var(--fg)]">{material.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <div className="panel p-3 sm:p-4">
            <MaterialViewport3D
              pbr={previewPbr}
              defaultMetalness={material.metalness}
              defaultNormalStrength={1.25}
            />
          </div>

          <div className="card mt-6 p-6">
            <h2 className="text-[22px] font-bold text-[color:var(--fg)]">About this material</h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[color:var(--muted)]">{material.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {material.tags.map((t) => (
                <span key={t} className="chip font-mono text-[11px]">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Download & Specs Sidebar */}
        <aside className="space-y-5">
          <div className="panel p-6 sm:p-7">
            <span className="eyebrow">{material.category} · Seamless PBR</span>
            <h1 className="mt-3 text-[32px] font-semibold leading-[1.08] text-[color:var(--fg)] sm:text-[38px]">{material.name}</h1>
            <p className="mt-2.5 text-[14.5px] text-[color:var(--muted)]">{material.summary}</p>

            {/* Resolution picker */}
            <div className="mt-6">
              <span className="label block">Export Resolution</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {RESOLUTIONS.map((res) => (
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
                    {res === 512 ? "512 px" : res === 1024 ? "1K (1024)" : "2K (2048)"}
                  </button>
                ))}
              </div>
            </div>

            {/* Image Format picker */}
            <div className="mt-4">
              <span className="label block">Image Format</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {FORMATS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFormat(f.id)}
                    className={`rounded-full border py-1.5 font-mono text-[12px] font-semibold transition-colors ${
                      format === f.id
                        ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-[color:var(--bg)]"
                        : "border-[color:var(--border-strong)] bg-[color:var(--card)] text-[color:var(--fg)] hover:bg-[color:var(--card-alt)]"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={busy !== null}
              className="btn btn-primary mt-5 h-12 w-full px-5 text-[14.5px]"
            >
              {busy === "zip" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileArchive className="h-4 w-4" />}
              {busy === "zip"
                ? `Rendering ${exportSize}px ${format.toUpperCase()}…`
                : `Download ZIP (${exportSize}px · ${format.toUpperCase()})`}
            </button>

            <div className="mt-3.5 flex items-center gap-2 text-[12.5px] text-[color:var(--muted)]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[color:var(--accent)]" />
              <span>CC0 1.0 Public Domain · Free for commercial use</span>
            </div>

            {/* Individual maps */}
            <div className="mt-6 border-t border-[color:var(--border)] pt-5">
              <span className="label block">Individual {format.toUpperCase()} Maps</span>
              <ul className="mt-3 divide-y divide-[color:var(--border)]">
                {MAP_DOWNLOADS.map((item) => (
                  <li key={item.id} className="flex items-center justify-between py-2.5 text-[13px]">
                    <div>
                      <span className="font-semibold text-[color:var(--fg)]">{item.label}</span>
                      <span className="ml-2 font-mono text-[10.5px] text-[color:var(--subtle)]">{item.space}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDownloadMap(item.id)}
                      disabled={busy !== null}
                      className="btn btn-outline h-8 px-3 font-mono text-[11px] uppercase"
                    >
                      {busy === item.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Download className="h-3 w-3" />}
                      {format}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Specs */}
            <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[color:var(--border)] pt-4 font-mono text-[11.5px]">
              <div>
                <dt className="text-[color:var(--subtle)]">Roughness</dt>
                <dd className="mt-0.5 font-semibold text-[color:var(--fg)]">
                  {material.roughnessMin.toFixed(2)} – {material.roughnessMax.toFixed(2)}
                </dd>
              </div>
              <div>
                <dt className="text-[color:var(--subtle)]">Metalness</dt>
                <dd className="mt-0.5 font-semibold text-[color:var(--fg)]">{material.metalness.toFixed(2)}</dd>
              </div>
              <div>
                <dt className="text-[color:var(--subtle)]">Physical Scale</dt>
                <dd className="mt-0.5 font-semibold text-[color:var(--fg)]">{material.physicalSize}</dd>
              </div>
              <div>
                <dt className="text-[color:var(--subtle)]">IOR / Format</dt>
                <dd className="mt-0.5 font-semibold text-[color:var(--fg)]">{material.ior} · OpenGL</dd>
              </div>
            </dl>
          </div>

          <AdSlot slot={ADSENSE_SLOTS.detailSidebar} format="rectangle" />
        </aside>
      </div>

      {/* Developer snippet */}
      <section className="card mt-10 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow">Quick Integration</p>
            <h2 className="mt-3 text-[24px] font-bold text-[color:var(--fg)]">Use in Three.js, Blender, or Unity</h2>
          </div>
          <button type="button" onClick={copySnippet} className="btn btn-secondary h-10 px-4 text-[13px]">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied snippet" : "Copy Three.js code"}
          </button>
        </div>
        <pre className="mt-4 overflow-x-auto rounded-2xl border border-[color:var(--border)] bg-[#050507] p-5 font-mono text-[12px] leading-relaxed text-white/90">
          <code>{threeSnippet}</code>
        </pre>
      </section>

      {/* Related Materials */}
      {related.length > 0 && (
        <section className="section">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">More in {material.category}</p>
              <h2 className="mt-3 text-[28px] font-semibold text-[color:var(--fg)] sm:text-[34px]">Related Seamless Materials</h2>
            </div>
            <a href={asset(`/category/${material.category}/`)} className="btn btn-outline h-9 px-4 text-[13px]">
              View all →
            </a>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {related.map((m) => (
              <MaterialCard key={m.slug} material={m} />
            ))}
          </div>
        </section>
      )}

      <ModelsCodeloveBanner className="mt-12" />
    </div>
  );
}
