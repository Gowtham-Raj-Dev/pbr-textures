"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getMaterialHref } from "@/lib/pbr/catalog";
import { getDefaultCardShape, getMaterialThumb } from "@/lib/pbr/thumb";
import type { CardShape, MaterialSpec } from "@/lib/pbr/types";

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

  const shapeCss: Record<CardShape, string> = {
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

  return (
    <a ref={cardRef} href={getMaterialHref(material)} className="card card-lift group flex h-full flex-col overflow-hidden">
      <div className="relative flex h-32 w-full shrink-0 items-center justify-center overflow-hidden bg-[color:var(--bg-alt)] p-3 sm:h-44 sm:p-4">
        {thumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumb}
            alt={`${material.name} ${activeShape} PBR texture preview`}
            width={144}
            height={144}
            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className={`h-24 w-24 border border-black/10 shadow-inner sm:h-28 sm:w-28 ${shapeCss[activeShape]}`}
            style={{
              background: `linear-gradient(135deg, rgb(${material.baseColor.join(",")}), rgb(${material.secondaryColor.join(",")}))`,
            }}
          />
        )}
        <span className="absolute left-2.5 top-2.5 rounded-full border border-[color:var(--border)] bg-white px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[color:var(--muted)] sm:left-3.5 sm:top-3.5 sm:px-2.5 sm:text-[10px]">
          {material.category}
        </span>
        {material.metalness >= 0.5 && (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-[color:var(--fg)] px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-white sm:right-3.5 sm:top-3.5 sm:px-2.5 sm:text-[10px]">
            Metal
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between border-t border-[color:var(--border)] p-3 sm:p-4">
        <div>
          <div className="flex items-start justify-between gap-1.5">
            <h3 className="line-clamp-2 text-[14px] font-bold leading-snug text-[color:var(--fg)] sm:text-[16px]">{material.name}</h3>
            <span className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--card-alt)] text-[color:var(--fg)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[color:var(--fg)] group-hover:text-white sm:inline-flex">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
          <p className="mt-1 hidden line-clamp-2 text-[13px] leading-relaxed text-[color:var(--muted)] sm:block">
            {material.summary}
          </p>
        </div>

        <div className="mt-2.5 flex items-center justify-between border-t border-[color:var(--border)] pt-2 font-mono text-[10px] text-[color:var(--subtle)] sm:mt-3.5 sm:pt-2.5 sm:text-[10.5px]">
          <span>PNG · WebP · JPG</span>
          <span className="capitalize">{activeShape.replace("-", " ")}</span>
        </div>
      </div>
    </a>
  );
}
