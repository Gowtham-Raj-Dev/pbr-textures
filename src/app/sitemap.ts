import type { MetadataRoute } from "next";
import { LANDINGS } from "@/lib/landings";
import { CATEGORIES, MATERIALS } from "@/lib/pbr/catalog";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "/",
    "/studio/",
    "/model-texturer/",
    "/generator/",
    "/packs/",
    "/developers/",
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/",
    "/license/",
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "/" || path === "/model-texturer/" || path === "/generator/" ? 1.0 : 0.7,
  }));

  const landingRoutes = LANDINGS.map((l) => ({
    url: `${SITE.url}/${l.slug}/`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const categoryRoutes = CATEGORIES.map((c) => ({
    url: `${SITE.url}/category/${c.slug}/`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const materialRoutes = MATERIALS.map((m) => ({
    url: `${SITE.url}/material/${m.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...landingRoutes, ...categoryRoutes, ...materialRoutes];
}
