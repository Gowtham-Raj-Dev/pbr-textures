import { Suspense } from "react";
import type { Metadata } from "next";
import { ModelTexturerStudio } from "@/components/ModelTexturerStudio";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";
import { ADSENSE_SLOTS } from "@/lib/adsense";
import { pageMeta, toolJsonLd } from "@/lib/seo";

const TITLE = "3D Models & PBR Texturer — Click a .GLB Model, Apply Textures & Export";
const DESCRIPTION =
  "Pick from 18 high-detail 3D .GLB models across all 16 categories or upload your own .GLB/.OBJ from models.codelove.in, apply custom images or 1,080+ PBR textures, and export textured .GLB.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/model-texturer/",
});

export default function ModelTexturerPage() {
  return (
    <div className="wrap py-10 sm:py-14">
      <JsonLd data={toolJsonLd({ name: TITLE, description: DESCRIPTION, path: "/model-texturer/" })} />

      <div className="mx-auto mb-10 max-w-3xl text-center">
        <span className="eyebrow">18 Ready .GLBs · 16 Categories · Upload &amp; Export .GLB</span>
        <h1 className="mt-4 text-[34px] font-extrabold leading-[1.06] text-[color:var(--fg)] sm:text-[50px]">
          3D Models &amp; PBR Texturer
        </h1>
        <p className="mx-auto mt-3.5 max-w-2xl text-[16px] leading-relaxed text-[color:var(--muted)]">
          Click any 3D model below (or download thousands more from{" "}
          <a href="https://models.codelove.in" target="_blank" rel="noopener" className="font-semibold text-[color:var(--fg)] underline">
            models.codelove.in
          </a>{" "}
          and upload the <code>.glb</code>), wrap it in any photo or 1,080+ PBR materials, and download your textured 3D model.
        </p>
      </div>

      <Suspense fallback={<div className="py-16 text-center font-mono text-sm">Loading 3D Models Studio…</div>}>
        <ModelTexturerStudio />
      </Suspense>

      <AdSlot slot={ADSENSE_SLOTS.inFeed} format="horizontal" />
    </div>
  );
}
