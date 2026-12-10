import { CATEGORIES, MATERIALS, getMaterialHref } from "@/lib/pbr/catalog";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const payload = {
    name: SITE.name,
    domain: SITE.domain,
    license: "CC0-1.0",
    totalMaterials: MATERIALS.length,
    categories: CATEGORIES.map((c) => ({
      slug: c.slug,
      name: c.name,
      url: `${SITE.url}/category/${c.slug}/`,
    })),
    materials: MATERIALS.map((m) => ({
      slug: m.slug,
      name: m.name,
      category: m.category,
      metalness: m.metalness,
      roughnessRange: [m.roughnessMin, m.roughnessMax],
      ior: m.ior,
      physicalSize: m.physicalSize,
      url: `${SITE.url}${getMaterialHref(m)}`,
    })),
  };

  return new Response(JSON.stringify(payload), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
