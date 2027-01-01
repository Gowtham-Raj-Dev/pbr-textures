import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  Lock,
  MousePointerClick,
  Plus,
  ShieldCheck,
  Sparkles,
  Upload,
  Zap,
} from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { CategoryTiles } from "@/components/CategoryTiles";
import { HeroBento } from "@/components/HeroBento";
import { MaterialExplorer } from "@/components/MaterialExplorer";
import { ModelsCodeloveBanner } from "@/components/ModelsCodeloveBanner";
import { SectionHeader } from "@/components/SectionHeader";
import { ADSENSE_SLOTS } from "@/lib/adsense";
import { asset } from "@/lib/asset";
import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { LANDINGS } from "@/lib/landings";
import { CATEGORIES, MATERIALS } from "@/lib/pbr/catalog";
import { SAMPLE_GLB_MODELS } from "@/lib/pbr/gltfLoader";

const FAQS = [
  {
    q: "Where can I download free PBR textures without an account?",
    a: "Here. PBR Textures by CodeLove has 1,080+ seamless PBR materials in 12 categories. Each one downloads as a ZIP with six maps in 512 px, 1K or 2K, under CC0 and without an account.",
  },
  {
    q: "Are all PBR textures really free for commercial projects?",
    a: "Yes. Every material on Free PBR Textures is generated under CC0 1.0 Universal (Public Domain). You can use them in commercial games, Blender scenes, architecture renders, YouTube videos, and Three.js apps with zero attribution required.",
  },
  {
    q: "Which texture maps are included in each download?",
    a: "Each ZIP pack contains 6 seamless PNG maps: Albedo (Base Color), OpenGL Normal (+Y), Roughness, Height / Displacement, Ambient Occlusion (AO), and Metallic Mask, plus a material.json metadata file.",
  },
  {
    q: "How does the Image-to-PBR generator handle privacy?",
    a: "Nothing is uploaded to any server. When you drop a photo into our Image-to-PBR tool, your browser generates the seamless texture, Normal map, Roughness map, and AO map locally on your own device.",
  },
  {
    q: "Which 3D apps and game engines are supported?",
    a: "All PNG maps work natively in Blender (Principled BSDF), Three.js / React Three Fiber, Godot, Cinema 4D, Maya, Unity URP/HDRP, and Unreal Engine 5.",
  },
];

const STEPS = [
  {
    icon: Upload,
    t: "Pick, drop image, or upload .GLB",
    d: "Browse 1,080+ procedural materials, drop a photo, or upload a .GLB/.OBJ 3D model.",
  },
  {
    icon: MousePointerClick,
    t: "Preview live on 12 3D meshes",
    d: "Switch between Cube, Sphere, Knot, Vase, Cloth, or your own 3D mesh under 4 lighting rigs.",
  },
  {
    icon: Zap,
    t: "Export PBR ZIP or Textured .GLB",
    d: "Download PNG, WebP, or JPG maps (512 / 1K / 2K) or a textured .GLB model ready for Blender & Unity.",
  },
];

const WHY = [
  { icon: Layers, title: "6 Complete Maps", desc: "Albedo, Normal (+Y), Roughness, Height, AO, and Metallic in every ZIP." },
  { icon: Zap, title: "512 / 1K / 2K Export", desc: "Lightweight 512px for WebGL or crisp 2048px PNGs for Blender & UE5." },
  { icon: ShieldCheck, title: "100% CC0 Public Domain", desc: "Zero copyright risks. Safe for commercial games and client work." },
  { icon: Lock, title: "Zero Uploads", desc: "Procedural synthesis and photo conversion run 100% inside your browser." },
];

// Self canonical for the home page (every other page sets its own).
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const total = MATERIALS.length.toLocaleString();
  const stats = [
    { value: total, label: "Free PBR materials" },
    { value: String(CATEGORIES.length), label: "Material categories" },
    { value: "6", label: "Maps in every pack" },
    { value: "12", label: "3D preview meshes" },
    { value: String(SAMPLE_GLB_MODELS.length), label: "Ready .GLB models" },
  ];

  return (
    <>
      <JsonLd data={faqJsonLd(FAQS)} />
      {/* Hero */}
      <section className="relative">
        <div className="grid-fade pointer-events-none absolute inset-0 -z-10" />
        {/* Wide two-part header row */}
        <div className="wrap grid items-end gap-6 pt-8 sm:pt-12 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:pt-16">
          <div className="min-w-0 space-y-5 sm:space-y-6">
            <a
              href="#catalog"
              className="glass inline-flex max-w-full items-center gap-2 rounded-full py-1 pl-1 pr-3 text-[12px] text-[color:var(--muted)] transition-colors hover:text-[color:var(--fg)]"
            >
              <span className="shrink-0 rounded-full bg-[color:var(--accent-tint)] px-2 py-0.5 font-semibold text-[#a7f3d0]">CC0 · free</span>
              <span className="truncate">
                {total} materials · {CATEGORIES.length} categories · .GLB texturer
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </a>
            <h1 className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[4.75rem]">
              Free PBR textures <span className="text-gradient">for every 3D surface.</span>
            </h1>
          </div>

          <div className="min-w-0 space-y-6 lg:pb-2">
            <p className="text-[16px] leading-relaxed text-[color:var(--muted)] sm:text-[17px]">
              {total} seamless PBR materials, free under CC0. Preview them in 3D, convert any photo into PBR maps, or texture your own{" "}
              <strong className="font-medium text-[color:var(--fg)]">.GLB / .OBJ</strong> 3D models right in your browser.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#catalog" className="btn btn-primary h-11 px-6 text-[14.5px]">
                Browse {total} materials <ArrowRight className="h-4 w-4" />
              </a>
              <a href={asset("/model-texturer/")} className="btn btn-secondary h-11 px-6 text-[14.5px]">
                <Upload className="h-4 w-4" /> 3D Model Texturer
              </a>
            </div>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-2 text-[14px] text-[color:var(--muted)] sm:flex sm:flex-wrap">
              {["CC0 1.0 license", "6 PBR maps", "PNG · WebP · JPG", "No sign-up"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-[color:var(--accent)]" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bento mosaic: live viewer + real swatches */}
        <div className="wrap pt-10 sm:pt-12">
          <HeroBento />
        </div>
        {/* Stats strip */}
        <div className="wrap pt-3 sm:pt-4">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--border)] sm:grid-cols-5">
            {stats.map((s, i) => (
              <div key={s.label} className={`bg-[#07070b]/90 px-5 py-4 sm:py-5 ${i === 0 ? "col-span-2 sm:col-span-1" : ""}`}>
                <dt className="text-[12px] text-[color:var(--subtle)]">{s.label}</dt>
                <dd className="mt-1 font-display text-[26px] font-semibold tabular-nums tracking-tight sm:text-[30px]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Categories */}
      <section className="wrap section">
        <SectionHeader
          eyebrow="Categories"
          title="Every surface, one click away."
          description="Wood, stone, metal, fabric, sci-fi panels and more. Each category opens its full set of seamless CC0 materials."
          action={
            <a href="#catalog" className="btn btn-ghost">
              All materials <ArrowRight className="h-4 w-4" />
            </a>
          }
        />
        <CategoryTiles />
      </section>

      {/* Why */}
      <section className="wrap section">
        <SectionHeader
          eyebrow="Why these textures"
          title="Built for games, ArchViz and the web."
          description="Every material ships as a complete, seamless PBR set that drops straight into Blender, Unity, Unreal and Three.js."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((item) => (
            <div key={item.title} className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)]/60 p-6">
              <span className="tile-icon">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-sans text-[16px] font-medium tracking-normal text-[color:var(--fg)]">{item.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[color:var(--muted)]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="wrap">
        <AdSlot slot={ADSENSE_SLOTS.topBanner} format="horizontal" />
      </div>

      {/* Library */}
      <MaterialExplorer />

      {/* How it works */}
      <section className="wrap section">
        <SectionHeader eyebrow="How it works" title="Three steps. No sign-up." />
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)]/60 p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="tile-icon">
                  <s.icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-[12px] text-[color:var(--subtle)]">Step {i + 1}</span>
              </div>
              <h3 className="mt-6 text-[19px] font-semibold text-[color:var(--fg)]">{s.t}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[color:var(--muted)]">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Real 3D models (click any .GLB to texture it) */}
      <section className="wrap section">
        <SectionHeader
          eyebrow="Real .GLB 3D models · Click to add textures"
          title="Texture Real 3D Models in Browser"
          description="Pick a ready model, wrap it in any material or photo, and export a textured .GLB."
          action={
            <a href={asset("/model-texturer/")} className="btn btn-ghost">
              All {SAMPLE_GLB_MODELS.length} models &amp; upload <ArrowRight className="h-4 w-4" />
            </a>
          }
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {SAMPLE_GLB_MODELS.slice(0, 8).map((m) => (
            <a
              key={m.id}
              href={asset(`/model-texturer/?model=${m.id}`)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] transition duration-300 hover:-translate-y-0.5 hover:border-[color:var(--border-strong)]"
            >
              <div className="relative flex h-36 items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_100%,#14251c_0%,#0d0d13_72%)] px-4 pb-3 pt-9 sm:h-48 sm:pt-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(m.thumb)}
                  alt={`${m.label} 3D model`}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full border border-[color:var(--border)] bg-black/40 px-2 py-0.5 font-mono text-[9.5px] uppercase text-[color:var(--muted)] sm:left-3 sm:top-3 sm:text-[10px]">
                  {m.category}
                </span>
                <span className="absolute right-2.5 top-2.5 rounded-full border border-[color:var(--border)] bg-black/40 px-2 py-0.5 font-mono text-[9.5px] text-[color:var(--muted)] sm:right-3 sm:top-3 sm:text-[10px]">
                  {(m.tris / 1000).toFixed(1)}k tris
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-[color:var(--border)] px-3.5 py-3 sm:px-4">
                <div className="min-w-0">
                  <h3 className="truncate font-sans text-[14px] font-medium tracking-normal text-[color:var(--fg)]">{m.label}</h3>
                  <p className="mt-0.5 hidden text-[12px] text-[color:var(--subtle)] sm:block">Click to texture .GLB</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[color:var(--subtle)] transition group-hover:translate-x-0.5 group-hover:text-[color:var(--fg)]" />
              </div>
            </a>
          ))}
        </div>

        <ModelsCodeloveBanner className="mt-6" />
      </section>

      {/* Image-to-PBR spotlight */}
      <section className="wrap section">
        <div className="relative isolate overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)]/70 p-7 sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(45% 80% at 100% 0%, rgb(163 230 53 / 0.14), transparent 70%), radial-gradient(40% 70% at 0% 100%, rgb(52 211 153 / 0.12), transparent 70%)",
            }}
          />
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="eyebrow">
                <Sparkles className="h-3.5 w-3.5" /> Image-to-PBR Studio
              </p>
              <h2 className="mt-4 text-[30px] font-semibold leading-[1.1] sm:text-[40px]">
                Turn any photo into a <span className="text-gradient">seamless 3D material.</span>
              </h2>
              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[color:var(--muted)]">
                Drop a camera photo of brick, wood, fabric, or stone. Your browser blends seamless edges, computes a Sobel Normal map, Roughness, and AO locally — nothing is ever uploaded.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={asset("/generator/")} className="btn btn-primary h-11 px-6 text-[14.5px]">
                  <Sparkles className="h-4 w-4" /> Open Generator
                </a>
                <a href={asset("/model-texturer/")} className="btn btn-secondary h-11 px-6 text-[14.5px]">
                  Model Texturer <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {["Albedo", "Normal (+Y)", "Roughness", "Height", "AO", "Metallic"].map((map) => (
                <li key={map} className="rounded-xl border border-[color:var(--border)] bg-black/25 px-4 py-3.5">
                  <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[color:var(--subtle)]">Map</span>
                  <span className="mt-1 block text-[14px] font-medium text-[color:var(--fg)]">{map}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Engine guides */}
      <section className="wrap section">
        <SectionHeader
          eyebrow="Engine workflows"
          title="Ready for your 3D pipeline"
          description="Step-by-step guides for the tools you already use."
        />
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {LANDINGS.map((l) => (
            <a
              key={l.slug}
              href={asset(`/${l.slug}/`)}
              className="group rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)]/60 p-6 transition hover:border-[color:var(--border-strong)]"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[color:var(--accent)]">{l.eyebrow}</span>
              <h3 className="mt-3 flex items-center justify-between gap-2 font-sans text-[17px] font-medium tracking-normal text-[color:var(--fg)]">
                {l.menu}
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[color:var(--subtle)] transition group-hover:text-[color:var(--fg)]" />
              </h3>
              <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-[color:var(--muted)]">{l.description}</p>
            </a>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="wrap section">
        <SectionHeader eyebrow="Frequently asked" title="Questions about free PBR textures" />
        <div className="divide-y divide-[color:var(--border)] rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)]/60">
          {FAQS.map((f, i) => (
            <details key={f.q} className="group px-5 py-4 sm:px-6" open={i === 0}>
              <summary className="flex list-none items-center justify-between gap-4 text-[16px] font-medium text-[color:var(--fg)] [&::-webkit-details-marker]:hidden">
                <h3 className="font-sans text-[16px] font-medium tracking-normal">{f.q}</h3>
                <Plus className="h-4 w-4 shrink-0 text-[color:var(--subtle)] transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-[color:var(--muted)]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
