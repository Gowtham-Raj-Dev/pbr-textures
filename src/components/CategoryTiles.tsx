"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { asset } from "@/lib/asset";
import { CATEGORIES, MATERIALS } from "@/lib/pbr/catalog";
import { generateProceduralPbr } from "@/lib/pbr/procedural";
import { getMaterialSphereThumb } from "@/lib/pbr/thumb";
import type { MaterialCategorySlug, MaterialSpec } from "@/lib/pbr/types";

/** Hand-picked cover material per category (falls back to the first one). */
const COVER: Partial<Record<MaterialCategorySlug, string>> = {
  wood: "white-oak-parquet",
  stone: "red-clay-brick-wall",
  metal: "hammered-aged-copper",
  scifi: "cyber-pcb-circuit",
  glass: "glacier-blue-ice",
  terrain: "desert-sand-ripples",
  tiles: "emerald-subway-tiles",
  fabric: "quilted-stitched-leather",
  plastic: "safety-orange-grip",
};

type Tile = { slug: MaterialCategorySlug; name: string; shortName: string; description: string; count: number; cover: MaterialSpec };

const TILES: Tile[] = CATEGORIES.map((c) => {
  const items = MATERIALS.filter((m) => m.category === c.slug);
  const cover = items.find((m) => m.slug === COVER[c.slug]) ?? items[0];
  return { slug: c.slug, name: c.name, shortName: c.shortName, description: c.description, count: items.length, cover };
}).filter((t) => t.count > 0 && t.cover);

type Art = { swatch: string; sphere: string };

/** Big visual category cards: tiled albedo swatch + lit sphere of the cover material. */
export function CategoryTiles() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [art, setArt] = useState<Record<string, Art>>({});

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let cancelled = false;
    let timer = 0;

    const renderAll = () => {
      let i = 0;
      const step = () => {
        if (cancelled || i >= TILES.length) return;
        const t = TILES[i++];
        const pbr = generateProceduralPbr(t.cover, 128);
        const swatch = pbr.albedo.toDataURL("image/jpeg", 0.85);
        const sphere = getMaterialSphereThumb(t.cover, 192);
        setArt((prev) => ({ ...prev, [t.slug]: { swatch, sphere } }));
        timer = window.setTimeout(step, 16);
      };
      step();
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          renderAll();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {TILES.map((t, i) => {
        const a = art[t.slug];
        const big = i === 0;
        const base = `rgb(${t.cover.baseColor.join(" ")})`;
        return (
          <a
            key={t.slug}
            href={asset(`/category/${t.slug}/`)}
            className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] transition duration-300 hover:border-[color:var(--border-strong)] ${
              big ? "col-span-2 lg:row-span-2" : ""
            }`}
          >
            <div className={`relative overflow-hidden ${big ? "h-48 sm:h-64 lg:flex-1" : "h-32 sm:h-44"}`}>
              {/* Tiled albedo swatch (seamless) */}
              <div
                aria-hidden
                className="absolute inset-0 opacity-55 transition duration-500 group-hover:scale-[1.04] group-hover:opacity-70"
                style={
                  a
                    ? { backgroundImage: `url(${a.swatch})`, backgroundSize: big ? "160px 160px" : "112px 112px" }
                    : { background: `linear-gradient(135deg, ${base}, rgb(${t.cover.secondaryColor.join(" ")}))` }
                }
              />
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_0%,rgb(13_13_19/0.55)_60%,rgb(13_13_19/0.92)_100%)]" />
              {a ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={a.sphere}
                  alt=""
                  width={192}
                  height={192}
                  loading="lazy"
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_18px_30px_rgba(0,0,0,0.6)] transition duration-500 group-hover:scale-[1.05] ${
                    big ? "h-36 w-36 sm:h-48 sm:w-48 lg:h-56 lg:w-56" : "h-20 w-20 sm:h-28 sm:w-28"
                  }`}
                />
              ) : null}
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0d0d13] to-transparent" />
            </div>
            <div className="relative flex items-end justify-between gap-3 px-3.5 pb-4 pt-1 sm:px-5 sm:pb-5">
              <div className="min-w-0">
                <h3 className={`truncate font-medium tracking-tight text-[color:var(--fg)] ${big ? "text-[18px] sm:text-[22px]" : "text-[14px] sm:text-[16px]"}`}>
                  <span className={big ? "" : "sm:hidden"}>{big ? t.name : t.shortName}</span>
                  {big ? null : <span className="hidden sm:inline">{t.name}</span>}
                </h3>
                <p className={`mt-0.5 hidden text-[12.5px] leading-snug text-[color:var(--muted)] sm:[display:-webkit-box] sm:[-webkit-box-orient:vertical] sm:overflow-hidden ${big ? "max-w-md sm:[-webkit-line-clamp:2]" : "sm:[-webkit-line-clamp:1]"}`}>{t.description}</p>
              </div>
              <span className="shrink-0 text-[12px] text-[color:var(--subtle)] transition-colors group-hover:text-[color:var(--fg)]">
                {t.count} →
              </span>
            </div>
          </a>
        );
      })}

      {/* Fills the last cell: make your own material from a photo */}
      <a
        href={asset("/generator/")}
        className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-[color:var(--accent-line)] bg-[color:var(--accent-soft)] p-4 transition hover:border-[color:var(--accent)] sm:p-5"
      >
        <span className="tile-icon">
          <Sparkles className="h-5 w-5" />
        </span>
        <div className="mt-6">
          <h3 className="text-[16px] font-medium text-[color:var(--fg)]">Your own photo</h3>
          <p className="mt-1 text-[12.5px] leading-relaxed text-[color:var(--muted)]">Turn any picture into a seamless PBR set in your browser.</p>
          <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-[color:var(--accent)]">
            Image to PBR <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </a>
    </div>
  );
}
