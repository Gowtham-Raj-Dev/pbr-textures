"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Search, Sparkles, Upload, X } from "lucide-react";
import { MaterialCard } from "@/components/MaterialCard";
import { MaterialViewport3D } from "@/components/MaterialViewport3D";
import { CustomSelect } from "@/components/CustomSelect";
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
        <section className="border-b border-[color:var(--border)] bg-white pb-10 pt-6 sm:pb-16 sm:pt-12">
          <div className="wrap">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow text-[11px] sm:text-[12.5px]">CC0 1.0 · {MATERIALS.length.toLocaleString()} Materials · .GLB &amp; Image Texturer</p>
              <h1 className="mt-4 text-[32px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[color:var(--fg)] sm:mt-5 sm:text-[56px]">
                Seamless 3D PBR textures &amp; model studio
              </h1>
              <p className="mx-auto mt-3.5 max-w-2xl text-[15px] leading-relaxed text-[color:var(--muted)] sm:mt-4 sm:text-[17.5px]">
                Preview {MATERIALS.length.toLocaleString()}+ tileable materials, convert any photo into PBR maps, or texture your own <strong>.GLB / .OBJ</strong> 3D models right in your browser.
              </p>

              <div className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <a href="#catalog" className="btn btn-primary h-11 px-6 text-[14px] sm:h-12 sm:px-7 sm:text-[14.5px]">
                  Browse {MATERIALS.length.toLocaleString()} Materials <ArrowRight className="h-4 w-4" />
                </a>
                <a href={asset("/model-texturer/")} className="btn btn-secondary h-11 px-5 text-[14px] sm:h-12 sm:px-6 sm:text-[14.5px]">
                  <Upload className="h-4 w-4" /> 3D Model Texturer
                </a>
                <a href={asset("/generator/")} className="btn btn-secondary h-11 px-5 text-[14px] sm:h-12 sm:px-6 sm:text-[14.5px]">
                  <Sparkles className="h-4 w-4" /> Image to PBR
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-[color:var(--subtle)] sm:mt-6 sm:gap-x-6 sm:text-[11.5px]">
                <span>1,080+ CC0 Materials</span>
                <span className="hidden sm:inline">·</span>
                <span>9 Card Shapes</span>
                <span className="hidden sm:inline">·</span>
                <span>18 .GLBs</span>
                <span className="hidden sm:inline">·</span>
                <span>PNG · WebP · JPG</span>
              </div>
            </div>

            {/* Wide, spacious, single-line controls 3D Studio Panel */}
            <div className="panel mx-auto mt-8 max-w-5xl p-2.5 sm:mt-10 sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-2 px-1">
                <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                  {heroMaterials.map((m) => (
                    <button
                      key={m.slug}
                      type="button"
                      onClick={() => setHeroMat(m)}
                      className={`shrink-0 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-all sm:px-3.5 sm:text-[12.5px] ${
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
                  className="hidden shrink-0 items-center gap-1.5 rounded-full border border-[color:var(--border-strong)] bg-white px-4 py-1.5 text-[12.5px] font-semibold text-[color:var(--fg)] hover:bg-[color:var(--card-alt)] sm:inline-flex"
                >
                  Open Pack <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <MaterialViewport3D
                pbr={heroPbr}
                defaultMetalness={heroMat.metalness}
                defaultNormalStrength={1.2}
                heightClass="h-[270px] sm:h-[420px]"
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

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
            <div className="relative col-span-2 sm:w-64">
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
                className="field h-[44px] pl-10 pr-9 sm:h-[46px]"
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

            <CustomSelect
              prefix="Shape:"
              ariaLabel="Preview card shape"
              value={cardShape}
              options={CARD_SHAPES.map((s) => ({ value: s.id, label: s.label }))}
              onChange={(v) => setCardShape(v as "mix" | CardShape)}
              className="sm:w-48"
            />

            <CustomSelect
              ariaLabel="Filter by surface type"
              value={surface}
              options={[
                { value: "all", label: "All surfaces" },
                { value: "nonmetal", label: "Non-metal" },
                { value: "metallic", label: "Metallic" },
              ]}
              onChange={(v) => {
                setSurface(v as "all" | "metallic" | "nonmetal");
                setVisibleCount(PAGE_SIZE);
              }}
              className="sm:w-40"
            />
          </div>
        </div>

        {/* Quick Shape Switcher Pills (horizontal scroll on mobile, wrap on desktop) */}
        <div className="mt-4 flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
          <span className="label mr-1 shrink-0">Card format:</span>
          {CARD_SHAPES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCardShape(s.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                cardShape === s.id
                  ? "bg-[color:var(--fg)] text-white"
                  : "bg-[color:var(--card-alt)] text-[color:var(--muted)] hover:text-[color:var(--fg)]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Category Pills (horizontal scroll on mobile, wrap on desktop) */}
        {!initialCategory && (
          <div
            className="mt-3 flex flex-nowrap gap-2 overflow-x-auto pb-1.5 sm:mt-4 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="navigation"
            aria-label="Material categories"
          >
            <button
              type="button"
              onClick={() => selectCategory("all")}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-all sm:px-4 sm:py-2 sm:text-[13px] ${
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
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-all sm:px-4 sm:py-2 sm:text-[13px] ${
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

        {/* Material Grid (2-col on mobile for crisp density) */}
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
            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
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
