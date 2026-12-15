import { ArrowUpRight, Download, Sparkles, Upload } from "lucide-react";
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
      className={`relative isolate flex flex-col justify-between overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] p-6 sm:p-8 ${
        compact ? "" : "md:flex-row md:items-center md:gap-10"
      } ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50% 90% at 0% 0%, rgb(52 211 153 / 0.12), transparent 70%), radial-gradient(40% 80% at 100% 100%, rgb(163 230 53 / 0.08), transparent 70%)",
        }}
      />
      <div className="max-w-2xl">
        <p className="eyebrow">Free 3D model library · 3,000+ .GLBs</p>
        <h3 className="mt-3 text-[22px] font-semibold leading-[1.2] text-[color:var(--fg)] sm:text-[26px]">{title}</h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[color:var(--muted)]">
          Browse thousands of rigged characters, vehicles, buildings, furniture, weapons &amp; props on{" "}
          <strong className="font-medium text-[color:var(--fg)]">models.codelove.in</strong>. Download any <code>.glb</code> file, come back here, and wrap it in any photo or 1,080+ PBR texture!
        </p>

        <ol className="mt-4 flex flex-wrap items-center gap-2">
          <li className="chip">
            <Download className="h-3.5 w-3.5 text-[color:var(--accent)]" /> 1. Download .GLB
          </li>
          <li className="chip">
            <Upload className="h-3.5 w-3.5 text-[color:var(--accent)]" /> 2. Upload to Texturer
          </li>
          <li className="chip">
            <Sparkles className="h-3.5 w-3.5 text-[color:var(--accent)]" /> 3. Export Textured .GLB
          </li>
        </ol>
      </div>

      <div className={`mt-6 flex shrink-0 flex-wrap gap-2.5 ${compact ? "" : "md:mt-0 md:flex-col md:items-stretch"}`}>
        <a href={targetUrl} target="_blank" rel="noopener" className="btn btn-primary h-11 px-5 text-[14px]">
          Go to models.codelove.in <ArrowUpRight className="h-4 w-4" />
        </a>
        {!compact && (
          <a href={asset("/model-texturer/")} className="btn btn-secondary h-11 px-5 text-[14px]">
            Open 3D Model Texturer
          </a>
        )}
      </div>
    </div>
  );
}
