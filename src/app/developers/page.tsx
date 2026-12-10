import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";
import { asset } from "@/lib/asset";
import { pageMeta } from "@/lib/seo";
import { MATERIALS } from "@/lib/pbr/catalog";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Developers & AI Endpoints",
  description: "JSON catalog, llms.txt, Three.js MeshStandardMaterial integration, and Blender/Unity PBR map specs.",
  path: "/developers/",
});

export default function DevelopersPage() {
  return (
    <SimplePage
      eyebrow="Developers & AI"
      title="Open PBR Specs & Machine-Readable Catalog"
      intro={`Integrate our ${MATERIALS.length.toLocaleString()}+ seamless CC0 materials into Three.js, React Three Fiber, Unity, Unreal Engine, Blender, or AI workflows.`}
    >
      <h2>Machine-Readable Endpoints</h2>
      <p>
        Use our static JSON index and LLM documentation files directly in scripts, plugins, or AI assistants:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] text-[color:var(--muted)]">
        <li>
          <a href={asset("/catalog.json")}>/catalog.json</a> — Complete JSON index of all {MATERIALS.length.toLocaleString()} materials, categories, and PBR specs.
        </li>
        <li>
          <a href={asset("/llms.txt")}>/llms.txt</a> — Concise AI assistant overview and tool directory.
        </li>
        <li>
          <a href={asset("/llms-full.txt")}>/llms-full.txt</a> — Extended AI reference listing categories, tools, and featured URLs.
        </li>
        <li>
          <a href={asset("/sitemap.xml")}>/sitemap.xml</a> — Full XML sitemap for search engines.
        </li>
      </ul>

      <h2>Map Naming &amp; Color Space Standard</h2>
      <p>
        Every ZIP archive exported from {SITE.domain} follows a consistent naming convention:
        <code>_albedo</code> (sRGB), <code>_normal</code> (OpenGL +Y, Linear), <code>_roughness</code> (Linear), <code>_height</code> (Linear), <code>_ao</code> (Linear), and <code>_metallic</code> (Linear), accompanied by <code>material.json</code> and <code>LICENSE-CC0.txt</code>.
      </p>

      <h2>Blender Node Wrangler</h2>
      <p>
        Enable Node Wrangler in Blender Preferences, click your Principled BSDF node, press <code>Ctrl + Shift + T</code>, and select all extracted PNG maps to wire the material automatically.
      </p>
    </SimplePage>
  );
}
