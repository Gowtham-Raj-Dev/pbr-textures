"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Search, Sparkles, Upload, X } from "lucide-react";
import { MaterialCard } from "@/components/MaterialCard";
import { MaterialViewport3D } from "@/components/MaterialViewport3D";
import { AdSlot } from "@/components/AdSlot";
import { ADSENSE_SLOTS } from "@/lib/adsense";
import { asset } from "@/lib/asset";
import { CATEGORIES, MATERIALS, getMaterialHref } from "@/lib/pbr/catalog";
import { generateProceduralPbr } from "@/lib/pbr/procedural";
import type { CardShape, GeneratedPbrSet, MaterialCategorySlug, MaterialSpec } from "@/lib/pbr/types";

const HERO_PRESETS = [
  "white-oak-parquet",
  "hammered-aged-copper",
  "cyber-pcb-circuit",
  "red-clay-brick-wall",
  "glacier-blue-ice",
];

const CARD_SHAPES: { id: "mix" | CardShape; label: string }[] = [
  { id: "mix", label: "Mixed Shapes" },
  { id: "square", label: "Square Tile" },
  { id: "cube", label: "3D Cube" },
  { id: "rounded-slab", label: "Rounded Slab" },
  { id: "hex", label: "Hexagon" },
  { id: "cylinder", label: "Cylinder" },
  { id: "torus", label: "Torus" },
  { id: "diamond", label: "Diamond" },
  { id: "arch", label: "Arch" },
  { id: "sphere", label: "Sphere" },
];

const PAGE_SIZE = 24;

export function MaterialExplorer({ initialCategory }: { initialCategory?: MaterialCategorySlug }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<MaterialCategorySlug | "all">(initialCategory ?? "all");
  const [surface, setSurface] = useState<"all" | "metallic" | "nonmetal">("all");
  const [cardShape, setCardShape] = useState<"mix" | CardShape>("mix");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const heroMaterials = useMemo(
    () => HERO_PRESETS.map((slug) => MATERIALS.find((m) => m.slug === slug)).filter(Boolean) as MaterialSpec[],
    []
  );
  const [heroMat, setHeroMat] = useState<MaterialSpec>(heroMaterials[0] ?? MATERIALS[0]);
  const [heroPbr, setHeroPbr] = useState<GeneratedPbrSet | null>(null);

  useEffect(() => {
    let active = true;
    const id = requestAnimationFrame(() => {
      const generated = generateProceduralPbr(heroMat, 256);
      if (active) setHeroPbr(generated);
    });
    return () => {
      active = false;
      cancelAnimationFrame(id);
    };
  }, [heroMat]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MATERIALS.filter((m) => {
      if (category !== "all" && m.category !== category) return false;
      if (surface === "metallic" && m.metalness < 0.5) return false;
      if (surface === "nonmetal" && m.metalness >= 0.5) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, category, surface]);

  const shown = filtered.slice(0, visibleCount);
  const remaining = Math.max(0, filtered.length - shown.length);

  const selectCategory = (next: MaterialCategorySlug | "all") => {
    setCategory(next);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div>
      {/* Clean, spacious centered Hero + Full-width Studio Showcase (Zero clutter) */}
      {!initialCategory && (
        <section className="border-b border-[color:var(--border)] bg-white pb-14 pt-8 sm:pb-16 sm:pt-12">
          <div className="wrap">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">CC0 1.0 · {MATERIALS.length.toLocaleString()} Materials · .GLB &amp; Image Texturer</p>
              <h1 className="mt-5 text-[38px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[color:var(--fg)] sm:text-[56px]">
                Seamless 3D PBR textures &amp; model studio
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-[color:var(--muted)] sm:text-[17.5px]">
                Preview {MATERIALS.length.toLocaleString()}+ tileable materials, convert any photo into PBR maps, or texture your own <strong>.GLB / .OBJ</strong> 3D models right in your browser.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a href="#catalog" className="btn btn-primary h-12 px-7 text-[14.5px]">
                  Browse {MATERIALS.length.toLocaleString()} Materials <ArrowRight className="h-4 w-4" />
                </a>
                <a href={asset("/model-texturer/")} className="btn btn-secondary h-12 px-6 text-[14.5px]">
                  <Upload className="h-4 w-4" /> 3D Model Texturer
                </a>
                <a href={asset("/generator/")} className="btn btn-secondary h-12 px-6 text-[14.5px]">
                  <Sparkles className="h-4 w-4" /> Image to PBR
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11.5px] text-[color:var(--subtle)]">
                <span>1,080+ CC0 Materials</span>
                <span>·</span>
                <span>9 Card Shapes</span>
                <span>·</span>
                <span>12 Meshes &amp; 8 .GLBs</span>
                <span>·</span>
                <span>512 / 1K / 2K PNG, WebP, JPG</span>
              </div>
            </div>

            {/* Wide, spacious, single-line controls 3D Studio Panel */}
            <div className="panel mx-auto mt-10 max-w-5xl p-3.5 sm:p-5">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {heroMaterials.map((m) => (
                    <button
                      key={m.slug}
                      type="button"
                      onClick={() => setHeroMat(m)}
                      className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all ${
                        heroMat.slug === m.slug
                          ? "bg-[color:var(--fg)] text-white"
                          : "bg-[color:var(--card-alt)] text-[color:var(--muted)] hover:text-[color:var(--fg)]"
                      }`}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
                <a
                  href={getMaterialHref(heroMat)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[color:var(--border-strong)] bg-white px-4 py-1.5 text-[12.5px] font-semibold text-[color:var(--fg)] hover:bg-[color:var(--card-alt)]"
                >
                  Open Pack <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <MaterialViewport3D
                pbr={heroPbr}
                defaultMetalness={heroMat.metalness}
                defaultNormalStrength={1.2}
                heightClass="h-[340px] sm:h-[420px]"
                exportSlug={heroMat.slug}
                compact
              />
            </div>
          </div>
        </section>
      )}

      {/* Optional banner ad slot */}
      <div className="wrap">
        <AdSlot slot={ADSENSE_SLOTS.topBanner} format="horizontal" />
      </div>

      {/* Filter & Catalog */}
      <section id="catalog" className="wrap py-10 sm:py-14">
        <div className="flex flex-col gap-5 border-b border-[color:var(--border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="eyebrow">Material Library · {filtered.length.toLocaleString()} Designs</span>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.08] text-[color:var(--fg)] sm:text-[40px]">
              {category === "all"
                ? `All ${MATERIALS.length.toLocaleString()} Seamless Materials`
                : CATEGORIES.find((c) => c.slug === category)?.name ?? "Materials"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--subtle)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search wood, brick, glass, aged…"
                aria-label="Search PBR materials"
                className="field pl-10 pr-9"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[color:var(--subtle)] hover:text-[color:var(--fg)]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <select
              value={cardShape}
              onChange={(e) => setCardShape(e.target.value as "mix" | CardShape)}
              aria-label="Preview card shape"
              className="h-[46px] rounded-full border border-[color:var(--border-strong)] bg-white px-4 text-[13.5px] font-semibold text-[color:var(--fg)]"
            >
              {CARD_SHAPES.map((s) => (
                <option key={s.id} value={s.id}>
                  Shape: {s.label}
                </option>
              ))}
            </select>

            <select
              value={surface}
              onChange={(e) => {
                setSurface(e.target.value as "all" | "metallic" | "nonmetal");
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by surface type"
              className="h-[46px] rounded-full border border-[color:var(--border-strong)] bg-white px-4 text-[13.5px] font-semibold text-[color:var(--fg)]"
            >
              <option value="all">All surfaces</option>
              <option value="nonmetal">Non-metal</option>
              <option value="metallic">Metallic</option>
            </select>
          </div>
        </div>

        {/* Quick Shape Switcher Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="label mr-1">Card format:</span>
          {CARD_SHAPES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCardShape(s.id)}
              className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                cardShape === s.id
                  ? "bg-[color:var(--fg)] text-white"
                  : "bg-[color:var(--card-alt)] text-[color:var(--muted)] hover:text-[color:var(--fg)]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Category Pills */}
        {!initialCategory && (
          <div className="mt-4 flex flex-wrap gap-2" role="navigation" aria-label="Material categories">
            <button
              type="button"
              onClick={() => selectCategory("all")}
              className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-all ${
                category === "all"
                  ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-white"
                  : "border-[color:var(--border)] bg-[color:var(--card-alt)] text-[color:var(--muted)] hover:border-[color:var(--fg)] hover:text-[color:var(--fg)]"
              }`}
            >
              All ({MATERIALS.length.toLocaleString()})
            </button>
            {CATEGORIES.map((c) => {
              const count = MATERIALS.filter((m) => m.category === c.slug).length;
              const active = category === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => selectCategory(c.slug)}
                  className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-all ${
                    active
                      ? "border-[color:var(--fg)] bg-[color:var(--fg)] text-white"
                      : "border-[color:var(--border)] bg-[color:var(--card-alt)] text-[color:var(--muted)] hover:border-[color:var(--fg)] hover:text-[color:var(--fg)]"
                  }`}
                >
                  {c.shortName} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Material Grid */}
        {shown.length === 0 ? (
          <div className="mt-10 rounded-[28px] border border-dashed border-[color:var(--border-strong)] p-12 text-center">
            <p className="text-[15.5px] text-[color:var(--muted)]">No materials matched &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("all");
                setSurface("all");
              }}
              className="btn btn-secondary mt-4 h-10 px-5 text-[13px]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {shown.map((m) => (
                <MaterialCard key={m.slug} material={m} shapeMode={cardShape} />
              ))}
            </div>

            {remaining > 0 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="btn btn-primary h-12 px-7 text-[14px]"
                >
                  <ChevronDown className="h-4 w-4" />
                  Load {Math.min(PAGE_SIZE, remaining)} more ({remaining} left)
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + 96)}
                  className="btn btn-secondary h-12 px-6 text-[14px]"
                >
                  +96 at once
                </button>
              </div>
            )}
          </>
        )}

        <AdSlot slot={ADSENSE_SLOTS.inFeed} format="auto" />
      </section>
    </div>
  );
}
