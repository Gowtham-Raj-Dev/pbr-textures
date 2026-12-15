"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { MaterialCard } from "@/components/MaterialCard";
import { CustomSelect } from "@/components/CustomSelect";
import { AdSlot } from "@/components/AdSlot";
import { ADSENSE_SLOTS } from "@/lib/adsense";
import { CATEGORIES, MATERIALS } from "@/lib/pbr/catalog";
import type { CardShape, MaterialCategorySlug, MaterialSpec } from "@/lib/pbr/types";

const CARD_SHAPES: { id: "mix" | CardShape; label: string }[] = [
  { id: "mix", label: "Mixed shapes" },
  { id: "square", label: "Square tile" },
  { id: "cube", label: "3D cube" },
  { id: "rounded-slab", label: "Rounded slab" },
  { id: "hex", label: "Hexagon" },
  { id: "cylinder", label: "Cylinder" },
  { id: "torus", label: "Torus" },
  { id: "diamond", label: "Diamond" },
  { id: "arch", label: "Arch" },
  { id: "sphere", label: "Sphere" },
];

const PAGE_SIZE = 24;

/** Default "All" order: one material from each category in turn, so the first rows show variety. */
const MIXED = (() => {
  const buckets = CATEGORIES.map((c) => MATERIALS.filter((m) => m.category === c.slug));
  const out: MaterialSpec[] = [];
  for (let i = 0; out.length < MATERIALS.length; i++) {
    let added = false;
    for (const b of buckets) {
      if (i < b.length) {
        out.push(b[i]);
        added = true;
      }
    }
    if (!added) break;
  }
  // Anything without a known category keeps its place at the end.
  const seen = new Set(out);
  for (const m of MATERIALS) if (!seen.has(m)) out.push(m);
  return out;
})();

/** Searchable, filterable material library (home page #catalog). */
export function MaterialExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<MaterialCategorySlug | "all">("all");
  const [surface, setSurface] = useState<"all" | "metallic" | "nonmetal">("all");
  const [cardShape, setCardShape] = useState<"mix" | CardShape>("mix");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (category === "all" ? MIXED : MATERIALS).filter((m) => {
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
  const activeCat = CATEGORIES.find((c) => c.slug === category);

  const selectCategory = (next: MaterialCategorySlug | "all") => {
    setCategory(next);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section id="catalog" className="wrap section scroll-mt-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="eyebrow">Material library</p>
          <h2 className="text-[30px] font-semibold leading-[1.1] sm:text-[40px]">
            {category === "all" ? `All ${MATERIALS.length.toLocaleString()} seamless materials` : activeCat?.name ?? "Materials"}
          </h2>
          <p className="text-[15.5px] leading-relaxed text-[color:var(--muted)]">
            {activeCat
              ? activeCat.description
              : "Search by name or tag, filter metal and non-metal surfaces, and switch the preview shape. Every card opens a free download page."}
          </p>
        </div>
        <p className="font-mono text-[12px] text-[color:var(--subtle)]">
          {filtered.length.toLocaleString()} {filtered.length === 1 ? "material" : "materials"}
        </p>
      </div>

      {/* Toolbar: search + shape + surface */}
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)]/70 p-2 sm:flex sm:items-center">
        <div className="relative col-span-2 sm:flex-1">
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
              className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[color:var(--subtle)] hover:text-[color:var(--fg)]"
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
          className="sm:w-52"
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
          className="sm:w-44"
        />
      </div>

      {/* One row of category pills (scrolls sideways on small screens) */}
      <div className="no-scrollbar -mx-4 mt-3 flex flex-nowrap gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Material categories">
        <button type="button" onClick={() => selectCategory("all")} aria-pressed={category === "all"} className="pill">
          All <span className="pill-count">{MATERIALS.length.toLocaleString()}</span>
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.slug} type="button" onClick={() => selectCategory(c.slug)} aria-pressed={category === c.slug} className="pill">
            {c.shortName}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-[color:var(--border-strong)] p-12 text-center">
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
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {shown.map((m) => (
              <MaterialCard key={m.slug} material={m} shapeMode={cardShape} />
            ))}
          </div>

          {remaining > 0 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button type="button" onClick={() => setVisibleCount((c) => c + PAGE_SIZE)} className="btn btn-primary h-11 px-6 text-[14px]">
                <ChevronDown className="h-4 w-4" />
                Load {Math.min(PAGE_SIZE, remaining)} more ({remaining.toLocaleString()} left)
              </button>
              <button type="button" onClick={() => setVisibleCount((c) => c + 96)} className="btn btn-secondary h-11 px-5 text-[14px]">
                +96 at once
              </button>
            </div>
          )}
        </>
      )}

      <AdSlot slot={ADSENSE_SLOTS.inFeed} format="auto" />
    </section>
  );
}
