import type { Metadata } from "next";
import { ArrowRight, Layers } from "lucide-react";
import { MaterialCard } from "@/components/MaterialCard";
import { ModelsCodeloveBanner } from "@/components/ModelsCodeloveBanner";
import { asset } from "@/lib/asset";
import { MATERIALS } from "@/lib/pbr/catalog";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Curated PBR Texture Bundles & Packs (CC0)",
  description: "Explore curated PBR material collections for ArchViz Interiors, Game Environments, Sci-Fi Worlds, and Industrial Metals.",
  path: "/packs/",
});

const PACKS = [
  {
    name: "ArchViz Interior Essentials",
    desc: "Oak parquet, Carrara marble, Venetian plaster, woven linen, and ceramic subway tiles for architectural visualization.",
    slugs: ["white-oak-parquet", "carrara-veined-marble", "venetian-white-plaster", "emerald-subway-tiles"],
  },
  {
    name: "Industrial & Metalwork Pack",
    desc: "Brushed stainless steel, hammered copper, corroded rust iron, and diamond tread plate for props and machinery.",
    slugs: ["brushed-stainless-steel", "hammered-aged-copper", "corroded-rusted-iron", "diamond-tread-plate"],
  },
  {
    name: "Sci-Fi & Cyberpunk Hulls",
    desc: "PCB circuits, tactical hex armor, orbital ceramic panels, and acoustic studio foam for futuristic scenes.",
    slugs: ["cyber-pcb-circuit", "hex-titan-armor", "cobalt-cyber-hull", "studio-acoustic-foam"],
  },
  {
    name: "Outdoor Terrain & Masonry",
    desc: "Desert sand ripples, forest moss, volcanic basalt, and European street cobbles for outdoor game worlds.",
    slugs: ["desert-sand-ripples", "forest-moss-ground", "volcanic-basalt-rock", "european-cobblestone"],
  },
];

export default function PacksPage() {
  return (
    <div className="wrap py-10 sm:py-14">
      <div className="max-w-3xl space-y-3">
        <p className="eyebrow">Curated Collections · CC0 1.0</p>
        <h1 className="text-[36px] font-semibold leading-[1.06] text-[color:var(--fg)] sm:text-[52px]">
          PBR Material Starter Packs
        </h1>
        <p className="max-w-2xl text-[16px] leading-relaxed text-[color:var(--muted)] sm:text-[17px]">
          Handpicked sets from our 1,080+ material catalog so you can start building interiors, terrains, and sci-fi levels faster.
        </p>
      </div>

      <div className="mt-12 space-y-6 sm:space-y-8">
        {PACKS.map((pack) => {
          const items = pack.slugs
            .map((s) => MATERIALS.find((m) => m.slug === s))
            .filter(Boolean) as (typeof MATERIALS)[number][];
          return (
            <section key={pack.name} className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)]/60 p-4 sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-4 px-1 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[color:var(--accent)]">
                    <Layers className="h-3.5 w-3.5" /> 4-Material Collection
                  </span>
                  <h2 className="mt-2 text-[24px] font-semibold text-[color:var(--fg)] sm:text-[28px]">{pack.name}</h2>
                  <p className="mt-1 max-w-2xl text-[14.5px] text-[color:var(--muted)]">{pack.desc}</p>
                </div>
                <a href={asset("/")} className="btn btn-ghost">
                  Explore all 1,080+ <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {items.map((m) => (
                  <MaterialCard key={m.slug} material={m} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <ModelsCodeloveBanner className="mt-12" />
    </div>
  );
}
