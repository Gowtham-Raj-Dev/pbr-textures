"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { MaterialViewport3D } from "@/components/MaterialViewport3D";
import { asset } from "@/lib/asset";
import { MATERIALS, getMaterialHref } from "@/lib/pbr/catalog";
import { generateProceduralPbr } from "@/lib/pbr/procedural";
import type { GeneratedPbrSet, MaterialSpec } from "@/lib/pbr/types";

/** Swatch tiles around the viewer, in grid order. `tall` spans two rows on desktop. */
const SWATCHES: { slug: string; label: string; tall?: boolean }[] = [
  { slug: "white-oak-parquet", label: "Wood", tall: true },
  { slug: "red-clay-brick-wall", label: "Brick" },
  { slug: "diamond-tread-plate", label: "Metal" },
  { slug: "carrara-veined-marble", label: "Marble" },
  { slug: "indigo-denim-twill", label: "Fabric" },
  { slug: "cyber-pcb-circuit", label: "Sci-Fi" },
];

/** Home hero bento: live 3D viewer tile + real seamless swatch tiles + Image-to-PBR tile. */
export function HeroBento() {
  const tiles = useMemo(
    () =>
      SWATCHES.map((s) => ({ ...s, mat: MATERIALS.find((m) => m.slug === s.slug) })).filter(
        (s): s is (typeof SWATCHES)[number] & { mat: MaterialSpec } => Boolean(s.mat)
      ),
    []
  );
  const [mat, setMat] = useState<MaterialSpec>(tiles[0]?.mat ?? MATERIALS[0]);
  const [pbr, setPbr] = useState<GeneratedPbrSet | null>(null);

  // Viewer maps for the active material.
  useEffect(() => {
    let active = true;
    const id = requestAnimationFrame(() => {
      const generated = generateProceduralPbr(mat, 256);
      if (active) setPbr(generated);
    });
    return () => {
      active = false;
      cancelAnimationFrame(id);
    };
  }, [mat]);

  return (
    <div className="grid auto-rows-[148px] grid-cols-2 gap-3 sm:auto-rows-[168px] sm:gap-4 lg:auto-rows-[184px] lg:grid-cols-4">
      {/* Live 3D viewer */}
      <div className="relative col-span-2 row-span-2 overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[#101016]">
        <MaterialViewport3D
          bare
          pbr={pbr}
          defaultMetalness={mat.metalness}
          defaultNormalStrength={1.2}
          heightClass="h-full"
          exportSlug={mat.slug}
        />
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span className="glass inline-flex min-w-0 items-center gap-2 rounded-full px-3 py-1.5 text-[12px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
            <span className="shrink-0 text-[color:var(--subtle)]">Live 3D</span>
            <span className="truncate font-medium text-[color:var(--fg)]">{mat.name}</span>
          </span>
          <a
            href={getMaterialHref(mat)}
            className="pointer-events-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-[color:var(--fg)] px-3 py-1.5 text-[12px] font-medium text-[color:var(--bg)] transition hover:bg-white"
          >
            Open pack <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <span className="pointer-events-none absolute bottom-4 left-4 hidden font-mono text-[11px] text-[color:var(--subtle)] sm:block">
          Drag to orbit · scroll to zoom
        </span>
      </div>

      {/* Seamless swatches */}
      {tiles.map((t) => {
        const on = t.mat.slug === mat.slug;
        return (
          <div
            key={t.slug}
            className={`group relative overflow-hidden rounded-2xl border transition ${
              t.tall ? "lg:row-span-2" : ""
            } ${on ? "border-[color:var(--accent)]" : "border-[color:var(--border)] hover:border-[color:var(--border-strong)]"}`}
          >
            <div
              aria-hidden
              className="absolute inset-0 transition duration-500 group-hover:scale-[1.05]"
              style={{
                // Pre-rendered seamless albedo (public/art/swatch-<slug>.webp) so tiles fill in instantly.
                backgroundColor: `rgb(${t.mat.baseColor.join(" ")})`,
                backgroundImage: `url(${asset(`/art/swatch-${t.slug}.webp`)})`,
                backgroundSize: "128px 128px",
              }}
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 via-35% to-transparent" />
            <button
              type="button"
              onClick={() => setMat(t.mat)}
              aria-pressed={on}
              aria-label={`Preview ${t.mat.name} in 3D`}
              className="absolute inset-0 z-10"
            />
            <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <p className={`font-mono text-[10px] uppercase tracking-[0.12em] [text-shadow:0_1px_2px_rgb(0_0_0/0.8)] ${on ? "text-[color:var(--accent)]" : "text-white/80"}`}>
                  {on ? "In viewer" : t.label}
                </p>
                <p className="truncate text-[13.5px] font-medium text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.7)] sm:text-[14.5px]">{t.mat.name}</p>
              </div>
            </div>
            <a
              href={getMaterialHref(t.mat)}
              className="absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11.5px] font-medium text-white backdrop-blur transition hover:bg-black/80 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
            >
              Open <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        );
      })}

      {/* Image to PBR call to action */}
      <a
        href={asset("/generator/")}
        className="group relative col-span-2 flex flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-[color:var(--accent-line)] bg-[color:var(--accent-soft)] p-4 transition hover:border-[color:var(--accent)] sm:p-5 lg:col-span-1"
      >
        <span className="tile-icon">
          <Sparkles className="h-5 w-5" />
        </span>
        <div>
          <p className="text-[15px] font-medium text-[color:var(--fg)]">Image to PBR</p>
          <p className="mt-0.5 text-[12.5px] leading-snug text-[color:var(--muted)]">Drop a photo, get all 6 maps.</p>
        </div>
      </a>
    </div>
  );
}
