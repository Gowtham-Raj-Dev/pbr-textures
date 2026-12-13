import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "3D PBR Material Studio & GLB Texturer Online — Free CC0 Preview",
  description:
    "Preview seamless CC0 PBR materials on 3D meshes and your own .GLB models in real time, tweak roughness/normal maps, and export textures in your browser.",
  alternates: { canonical: "/studio/" },
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
