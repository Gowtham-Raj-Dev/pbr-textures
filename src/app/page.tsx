import { ArrowRight, ExternalLink, Layers, Lock, MousePointerClick, ShieldCheck, Sparkles, Upload, Zap } from "lucide-react";
import { MaterialExplorer } from "@/components/MaterialExplorer";
import { ModelsCodeloveBanner } from "@/components/ModelsCodeloveBanner";
import { asset } from "@/lib/asset";
import { LANDINGS } from "@/lib/landings";
import { SAMPLE_GLB_MODELS } from "@/lib/pbr/gltfLoader";

const FAQS = [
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

export default function HomePage() {
  return (
    <>
      <MaterialExplorer />

      {/* Real 3D Models Showcase (Click any .GLB to texture it) */}
      <section className="wrap py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[color:var(--border)] pb-5">
          <div>
            <span className="eyebrow">Real .GLB 3D Models · Click to Add Textures</span>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.08] text-[color:var(--fg)] sm:text-[40px]">
              Texture Real 3D Models in Browser
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a href={asset("/model-texturer/")} className="btn btn-primary h-10 px-5 text-[13px]">
              All 18 Models &amp; Upload <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a href="https://models.codelove.in" target="_blank" rel="noopener" className="btn btn-secondary h-10 px-4 text-[13px]">
              More on models.codelove.in <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5 lg:grid-cols-4">
          {SAMPLE_GLB_MODELS.slice(0, 8).map((m) => (
            <a key={m.id} href={asset(`/model-texturer/?model=${m.id}`)} className="card card-lift group flex h-full flex-col overflow-hidden">
              <div className="relative flex h-32 w-full shrink-0 items-center justify-center overflow-hidden bg-[radial-gradient(circle,#ffffff_0%,#ebebf0_100%)] p-3 sm:h-44 sm:p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(m.thumb)}
                  alt={`${m.label} 3D model`}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-2 top-2 rounded-full border border-[color:var(--border)] bg-white px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-[color:var(--muted)] sm:left-3 sm:top-3 sm:px-2.5 sm:text-[10px]">
                  {m.category}
                </span>
                <span className="absolute right-2 top-2 rounded-full bg-[color:var(--fg)] px-2 py-0.5 font-mono text-[9px] font-semibold text-white sm:right-3 sm:top-3 sm:px-2.5 sm:text-[10px]">
                  {(m.tris / 1000).toFixed(1)}k
                </span>
              </div>
              <div className="flex flex-1 items-center justify-between gap-2 border-t border-[color:var(--border)] p-3 sm:p-4">
                <div className="min-w-0">
                  <h3 className="truncate text-[14px] font-bold text-[color:var(--fg)] sm:text-[15.5px]">{m.label}</h3>
                  <p className="mt-0.5 hidden font-mono text-[11px] text-[color:var(--subtle)] sm:block">Click to texture .GLB</p>
                </div>
                <ArrowRight className="hidden h-4 w-4 shrink-0 text-[color:var(--subtle)] transition-transform group-hover:translate-x-1 group-hover:text-[color:var(--fg)] sm:block" />
              </div>
            </a>
          ))}
        </div>

        <ModelsCodeloveBanner className="mt-8" />
      </section>

      {/* Three steps bento tiles — audiotranslator style in crisp B&W */}
      <section className="wrap py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-4 text-[30px] font-extrabold leading-[1.1] text-[color:var(--fg)] sm:text-[44px]">
            Three steps. No sign-up.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
          {STEPS.map((s, i) => (
            <div key={s.t} className="relative">
              <div className="tile h-full bg-[color:var(--card-alt)] p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-[color:var(--fg)] shadow-[var(--shadow-sm)]">
                    Step {i + 1}
                  </span>
                  <span className="tile-icon h-14 w-14 bg-white shadow-[var(--shadow-md)]">
                    <s.icon className="h-6 w-6" />
                  </span>
                </div>
                <h3 className="mt-8 text-[22px] font-bold text-[color:var(--fg)]">{s.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[color:var(--muted)]">{s.d}</p>
              </div>
              {i < STEPS.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute -right-[26px] top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[color:var(--border)] bg-white text-[color:var(--fg)] shadow-[var(--shadow-md)] md:flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      {/* Bento Feature Showcase with dark spotlight card */}
      <section className="wrap py-6 sm:py-10">
        <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          <div className="tile bg-[color:var(--card-alt)] p-8 sm:p-10">
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> Image-to-PBR Studio
            </span>
            <h2 className="mt-5 text-[32px] font-extrabold leading-[1.08] text-[color:var(--fg)] sm:text-[42px]">
              Turn any photo into a seamless 3D material.
            </h2>
            <p className="mt-3.5 max-w-lg text-[15.5px] leading-relaxed text-[color:var(--muted)]">
              Drop a camera photo of brick, wood, fabric, or stone. Your browser blends seamless edges, computes a Sobel Normal map, Roughness, and AO locally — nothing is ever uploaded.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={asset("/generator/")}
                className="btn btn-primary h-12 px-6 text-[14.5px]"
              >
                <Sparkles className="h-4 w-4" /> Open Generator
              </a>
              <a
                href={asset("/model-texturer/")}
                className="btn btn-secondary h-12 px-5 text-[14px]"
              >
                Model Texturer <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Layers, title: "6 Complete Maps", desc: "Albedo, Normal (+Y), Roughness, Height, AO, and Metallic in every ZIP." },
              { icon: Zap, title: "512 / 1K / 2K Export", desc: "Lightweight 512px for WebGL or crisp 2048px PNGs for Blender & UE5." },
              { icon: ShieldCheck, title: "100% CC0 Public Domain", desc: "Zero copyright risks. Safe for commercial games and client work." },
              { icon: Lock, title: "Zero Uploads", desc: "Procedural synthesis and photo conversion run 100% inside your browser." },
            ].map((item) => (
              <div key={item.title} className="tile p-6">
                <span className="tile-icon">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-[17px] font-bold text-[color:var(--fg)]">{item.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[color:var(--muted)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engine Guides */}
      <section className="wrap py-14 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Engine Workflows</p>
          <h2 className="mt-4 text-[30px] font-extrabold leading-[1.1] text-[color:var(--fg)] sm:text-[42px]">
            Ready for your 3D pipeline
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LANDINGS.map((l) => (
            <a key={l.slug} href={asset(`/${l.slug}/`)} className="card card-lift group p-6">
              <span className="inline-block rounded-full bg-[color:var(--card-alt)] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[color:var(--muted)]">
                {l.eyebrow}
              </span>
              <h3 className="mt-4 text-[19px] font-bold text-[color:var(--fg)]">{l.menu}</h3>
              <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-[color:var(--muted)]">{l.description}</p>
            </a>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="wrap pb-10 pt-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Frequently Asked</p>
          <h2 className="mt-4 text-[30px] font-extrabold leading-[1.1] text-[color:var(--fg)] sm:text-[42px]">
            PBR Texture Questions
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {FAQS.map((f) => (
            <div key={f.q} className="card p-6">
              <h3 className="text-[17px] font-bold text-[color:var(--fg)]">{f.q}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[color:var(--muted)]">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
