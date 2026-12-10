import { CATEGORIES, FEATURED_MATERIALS, MATERIALS } from "@/lib/pbr/catalog";
import { LANDINGS } from "@/lib/landings";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${SITE.name} (${SITE.domain}) — Full AI Reference`,
    ``,
    `> ${SITE.description}`,
    ``,
    `## Tools`,
    `- ${SITE.url}/ — ${MATERIALS.length}+ Seamless CC0 PBR Materials Explorer (9 preview shapes: Square, 3D Cube, Rounded Slab, Hex, Cylinder, Torus, Diamond, Arch, Sphere)`,
    `- ${SITE.url}/model-texturer/ — Upload .GLB, .GLTF, or .OBJ 3D models, apply custom images or library PBR textures, and export textured .GLB + PBR ZIP`,
    `- ${SITE.url}/generator/ — Client-side Image-to-PBR Texture Generator (Albedo, Normal, Roughness, Height, AO, Metallic)`,
    `- ${SITE.url}/studio/ — Universal 3D PBR Inspector for all ${MATERIALS.length} materials (?m=<slug>)`,
    `- ${SITE.url}/packs/ — Curated PBR Starter Collections`,
    `- ${SITE.url}/developers/ — JSON API (/catalog.json) & Engine Integration Docs`,
    ``,
    `## Categories (${CATEGORIES.length})`,
    ...CATEGORIES.map((c) => `- ${c.name}: ${SITE.url}/category/${c.slug}/ — ${c.description}`),
    ``,
    `## Engine & Workflow Guides`,
    ...LANDINGS.map((l) => `- ${l.title}: ${SITE.url}/${l.slug}/`),
    ``,
    `## Featured Material Pages (${FEATURED_MATERIALS.length} of ${MATERIALS.length} total)`,
    ...FEATURED_MATERIALS.map((m) => `- ${m.name} (${m.category}): ${SITE.url}/material/${m.slug}/`),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
