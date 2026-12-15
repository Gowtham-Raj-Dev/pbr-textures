import type { MetadataRoute } from "next";
import { asset } from "@/lib/asset";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.shortName,
    description: SITE.description,
    start_url: asset("/"),
    display: "standalone",
    background_color: "#07070b",
    theme_color: "#07070b",
    icons: [
      { src: asset("/icons/icon-192.png?v=2"), sizes: "192x192", type: "image/png" },
      { src: asset("/icons/icon-512.png?v=2"), sizes: "512x512", type: "image/png" },
      { src: asset("/icons/icon-maskable-512.png?v=2"), sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
