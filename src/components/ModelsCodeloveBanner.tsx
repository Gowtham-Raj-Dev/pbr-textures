import { ArrowUpRight, Box, Download, Sparkles } from "lucide-react";
import { asset } from "@/lib/asset";

interface ModelsCodeloveBannerProps {
  categoryName?: string;
  categoryUrl?: string;
  compact?: boolean;
  className?: string;
}

export function ModelsCodeloveBanner({
  categoryName,
  categoryUrl,
  compact = false,
  className = "",
}: ModelsCodeloveBannerProps) {
  const targetUrl = categoryUrl || "https://models.codelove.in/models/";
  const title = categoryName
    ? `More ${categoryName} 3D Models on models.codelove.in`
    : "Need More 3D Models? Visit models.codelove.in";

  return (
    <div
      className={`card flex flex-col justify-between bg-[color:var(--bg-alt)] p-6 sm:p-7 ${
        compact ? "" : "md:flex-row md:items-center md:gap-8"
      } ${className}`}
    >
      <div className="max-w-2xl">
        <span className="eyebrow">
          <Box className="h-3.5 w-3.5" /> Free 3D Model Library · 3,000+ .GLBs
        </span>
        <h3 className="mt-3.5 text-[22px] font-extrabold leading-[1.15] text-[color:var(--fg)] sm:text-[26px]">
          {title}
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-[color:var(--muted)] sm:text-[15px]">
          Browse thousands of rigged characters, vehicles, buildings, furniture, weapons &amp; props on{" "}
          <strong className="text-[color:var(--fg)]">models.codelove.in</strong>. Download any <code>.glb</code> file, come back here, and wrap it in any photo or 1,080+ PBR texture!
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[color:var(--subtle)]">
          <span className="chip py-1 text-[11px]">
            <Download className="h-3 w-3" /> 1. Download .GLB
          </span>
          <span className="chip py-1 text-[11px]">
            <Sparkles className="h-3 w-3" /> 2. Upload to Texturer
          </span>
          <span className="chip py-1 text-[11px]">
            3. Export Textured .GLB
          </span>
        </div>
      </div>

      <div className={`mt-5 flex shrink-0 flex-wrap gap-2.5 ${compact ? "" : "md:mt-0 md:flex-col md:items-end"}`}>
        <a
          href={targetUrl}
          target="_blank"
          rel="noopener"
          className="btn btn-primary h-11 px-5 text-[13.5px]"
        >
          Go to models.codelove.in <ArrowUpRight className="h-4 w-4" />
        </a>
        {!compact && (
          <a
            href={asset("/model-texturer/")}
            className="btn btn-secondary h-10 px-4 text-[13px]"
          >
            Open 3D Model Texturer
          </a>
        )}
      </div>
    </div>
  );
}
