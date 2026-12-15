"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getMaterialHref } from "@/lib/pbr/catalog";
import { getDefaultCardShape, getMaterialThumb } from "@/lib/pbr/thumb";
import type { CardShape, MaterialSpec } from "@/lib/pbr/types";

const SHAPE_CSS: Record<CardShape, string> = {
  square: "rounded-xl",
  "rounded-slab": "rounded-3xl",
  cube: "rounded-xl",
  hex: "rounded-xl",
  cylinder: "rounded-xl",
  torus: "rounded-full",
  diamond: "rotate-45 rounded-xl scale-75",
  arch: "rounded-t-full rounded-b-xl",
  sphere: "rounded-full",
};

export function MaterialCard({
  material,
  shapeMode = "mix",
}: {
  material: MaterialSpec;
  shapeMode?: "mix" | CardShape;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const activeShape: CardShape = shapeMode === "mix" ? getDefaultCardShape(material) : shapeMode;
  const [thumb, setThumb] = useState<string | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    let cancelled = false;
    let rafId = 0;

    const renderThumb = () => {
      rafId = requestAnimationFrame(() => {
        if (!cancelled) {
          setThumb(getMaterialThumb(material, activeShape, 144));
        }
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      renderThumb();
      return () => {
        cancelled = true;
        cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          renderThumb();
        }
      },
      { rootMargin: "320px" }
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [material, activeShape]);

  const tint = `rgb(${material.baseColor.join(" ")} / 0.22)`;

  return (
    <a
      ref={cardRef}
      href={getMaterialHref(material)}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] transition duration-300 hover:-translate-y-0.5 hover:border-[color:var(--border-strong)] hover:shadow-[0_24px_60px_-28px_rgb(52_211_153/0.45)]"
    >
      <div
        className="relative flex aspect-[5/4] w-full shrink-0 items-center justify-center overflow-hidden"
        style={{ background: `radial-gradient(ellipse at 50% 45%, ${tint} 0%, #101017 55%, #0d0d13 80%)` }}
      >
        <span aria-hidden className="absolute bottom-[12%] left-1/2 h-4 w-1/2 -translate-x-1/2 rounded-[100%] bg-black/60 blur-md" />
        {thumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumb}
            alt={`${material.name} ${activeShape} PBR texture preview`}
            width={144}
            height={144}
            className="relative h-[72%] w-auto object-contain transition-transform duration-500 group-hover:scale-[1.05]"
          />
        ) : (
          <div
            className={`relative h-20 w-20 border border-white/10 sm:h-24 sm:w-24 ${SHAPE_CSS[activeShape]}`}
            style={{
              background: `linear-gradient(135deg, rgb(${material.baseColor.join(",")}), rgb(${material.secondaryColor.join(",")}))`,
            }}
          />
        )}
        <span className="absolute left-2.5 top-2.5 rounded-full border border-[color:var(--border)] bg-black/40 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[color:var(--muted)] backdrop-blur sm:left-3 sm:top-3 sm:text-[10px]">
          {material.category}
        </span>
        {material.metalness >= 0.5 && (
          <span className="absolute bottom-2.5 left-2.5 rounded-full border border-[color:var(--accent-line)] bg-[color:var(--accent-soft)] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[#a7f3d0] sm:bottom-3 sm:left-3 sm:text-[10px]">
            Metal
          </span>
        )}
        <span className="absolute right-2.5 top-2.5 hidden h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-[color:var(--fg)] text-[color:var(--bg)] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:inline-flex">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-0.5 border-t border-[color:var(--border)] px-3 py-3 sm:px-4 sm:py-3.5">
        <h3 className="truncate font-sans text-[14px] font-medium tracking-normal text-[color:var(--fg)]">{material.name}</h3>
        <p className="hidden truncate text-[12.5px] text-[color:var(--muted)] sm:block">{material.summary}</p>
        <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-[color:var(--subtle)]">
          <span className="truncate">PNG · WebP · JPG</span>
          <span className="shrink-0 rounded-full border border-[color:var(--border)] px-2 py-px capitalize">{activeShape.replace("-", " ")}</span>
        </div>
      </div>
    </a>
  );
}
