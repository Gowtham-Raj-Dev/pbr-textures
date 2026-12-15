import type { Metadata } from "next";
import { ImageToPbrStudio } from "@/components/ImageToPbrStudio";
import { ModelsCodeloveBanner } from "@/components/ModelsCodeloveBanner";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";
import { ADSENSE_SLOTS } from "@/lib/adsense";
import { pageMeta, toolJsonLd } from "@/lib/seo";

const TITLE = "Image to PBR Texture Generator — Free Normal, Roughness & AO Maker";
const DESCRIPTION =
  "Convert any photo or PNG into a seamless 3D PBR material pack (Albedo, Normal, Roughness, Height, AO) right in your browser. Zero uploads, instant 3D preview & 2K ZIP export.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/generator/",
});

export default function GeneratorPage() {
  return (
    <div className="wrap py-10 sm:py-14">
      <JsonLd data={toolJsonLd({ name: TITLE, description: DESCRIPTION, path: "/generator/" })} />

      <div className="mb-10 max-w-3xl space-y-3">
        <p className="eyebrow">100% Client-Side · Zero Server Uploads</p>
        <h1 className="text-[36px] font-semibold leading-[1.06] text-[color:var(--fg)] sm:text-[52px]">
          Image to PBR <span className="text-gradient">Texture Studio</span>
        </h1>
        <p className="max-w-2xl text-[16px] leading-relaxed text-[color:var(--muted)] sm:text-[17px]">
          Drop any texture photo to make it tile seamlessly, compute a Sobel tangent-space Normal map, Roughness, Height, and Ambient Occlusion maps, inspect in real-time Three.js 3D, and export a 512px, 1K, or 2K ZIP.
        </p>
      </div>

      <ImageToPbrStudio />

      <ModelsCodeloveBanner className="mt-10" />

      <AdSlot slot={ADSENSE_SLOTS.inFeed} format="horizontal" />
    </div>
  );
}
