"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MaterialViewport3D } from "@/components/MaterialViewport3D";
import { MATERIALS, getMaterialHref } from "@/lib/pbr/catalog";
import { generateProceduralPbr } from "@/lib/pbr/procedural";
import { getMaterialSphereThumb } from "@/lib/pbr/thumb";
import type { GeneratedPbrSet, MaterialSpec } from "@/lib/pbr/types";

const HERO_PRESETS = [
  "white-oak-parquet",
  "hammered-aged-copper",
  "cyber-pcb-circuit",
  "red-clay-brick-wall",
  "glacier-blue-ice",
  "european-cobblestone",
];

/** Live 3D material viewer for the home hero, with a sphere-thumbnail material picker. */
export function HeroStudio() {
  const presets = useMemo(
    () => HERO_PRESETS.map((slug) => MATERIALS.find((m) => m.slug === slug)).filter(Boolean) as MaterialSpec[],
    []
  );
  const [mat, setMat] = useState<MaterialSpec>(presets[0] ?? MATERIALS[0]);
  const [pbr, setPbr] = useState<GeneratedPbrSet | null>(null);
  const [thumbs, setThumbs] = useState<Record<string, string>>({});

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

  useEffect(() => {
    // Picker thumbnails after the first paint so the 3D viewer starts first.
    const t = window.setTimeout(() => {
      const next: Record<string, string> = {};
      for (const m of presets) next[m.slug] = getMaterialSphereThumb(m, 96);
      setThumbs(next);
    }, 350);
    return () => window.clearTimeout(t);
  }, [presets]);

  return (
    <div className="relative min-w-0">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-6 -inset-y-8 -z-10 blur-3xl"
        style={{
          background:
            "radial-gradient(40% 50% at 30% 40%, rgb(52 211 153 / 0.22), transparent 70%), radial-gradient(35% 45% at 75% 70%, rgb(163 230 53 / 0.14), transparent 70%)",
        }}
      />
      <div className="rounded-[20px] border border-[color:var(--border)] bg-[color:var(--card)]/60 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-2">
        <MaterialViewport3D
          pbr={pbr}
          defaultMetalness={mat.metalness}
          defaultNormalStrength={1.2}
          heightClass="h-[260px] sm:h-[340px]"
          exportSlug={mat.slug}
          compact
        />
      </div>

      <div className="mt-4 flex flex-col items-center gap-2.5">
        <div className="glass flex max-w-full gap-1 overflow-x-auto rounded-2xl p-1.5 no-scrollbar" role="group" aria-label="Pick a material to preview">
          {presets.map((m) => {
            const on = m.slug === mat.slug;
            return (
              <button
                key={m.slug}
                type="button"
                onClick={() => setMat(m)}
                aria-pressed={on}
                aria-label={`Preview ${m.name}`}
                title={m.name}
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border transition ${
                  on ? "border-[color:var(--accent-line)] bg-white/[0.08]" : "border-transparent hover:bg-white/[0.05]"
                }`}
              >
                {thumbs[m.slug] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumbs[m.slug]} alt="" width={40} height={40} className="h-10 w-10" />
                ) : (
                  <span
                    className="h-8 w-8 rounded-full"
                    style={{ background: `radial-gradient(circle at 35% 30%, rgb(${m.secondaryColor.join(",")}), rgb(${m.baseColor.join(",")}))` }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <p className="flex flex-wrap items-center justify-center gap-x-1.5 text-[13px]">
          <span className="font-medium text-[color:var(--fg)]">{mat.name}</span>
          <span className="capitalize text-[color:var(--subtle)]">· {mat.category}</span>
          <a href={getMaterialHref(mat)} className="ml-1 inline-flex items-center gap-1 text-[color:var(--accent)] hover:text-[color:var(--fg)]">
            Open pack <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </p>
      </div>
    </div>
  );
}
