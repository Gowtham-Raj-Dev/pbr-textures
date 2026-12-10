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
      <div className="relative flex h-44 w-full shrink-0 items-center justify-center overflow-hidden bg-[color:var(--bg-alt)] p-4">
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
            className={`h-28 w-28 border border-black/10 shadow-inner ${shapeCss[activeShape]}`}
            style={{
              background: `linear-gradient(135deg, rgb(${material.baseColor.join(",")}), rgb(${material.secondaryColor.join(",")}))`,
            }}
          />
        )}
        <span className="absolute left-3.5 top-3.5 rounded-full border border-[color:var(--border)] bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[color:var(--muted)]">
          {material.category}
        </span>
        {material.metalness >= 0.5 && (
          <span className="absolute right-3.5 top-3.5 rounded-full bg-[color:var(--fg)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
            Metal
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between border-t border-[color:var(--border)] p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[16px] font-bold leading-snug text-[color:var(--fg)]">{material.name}</h3>
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--card-alt)] text-[color:var(--fg)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[color:var(--fg)] group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[color:var(--muted)]">
            {material.summary}
          </p>
        </div>

        <div className="mt-3.5 flex items-center justify-between border-t border-[color:var(--border)] pt-2.5 font-mono text-[10.5px] text-[color:var(--subtle)]">
          <span>PNG · WebP · JPG</span>
          <span className="capitalize">{activeShape.replace("-", " ")}</span>
        </div>
      </div>
    </a>
  );
}
