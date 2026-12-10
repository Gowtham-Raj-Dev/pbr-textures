import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "CC0 1.0 Public Domain License",
  description: "All procedural PBR textures on this site are released under CC0 1.0 Universal Public Domain — free for personal and commercial 3D projects.",
  path: "/license/",
});

export default function LicensePage() {
  return (
    <SimplePage
      eyebrow="License"
      title="CC0 1.0 Public Domain"
      intro="Every material in our library can be copied, modified, distributed, and used in commercial projects without asking permission or giving attribution."
    >
      <h2>What you can do</h2>
      <p>
        Use any material pack in commercial video games, architectural visualizations, films, Blender/Unity/Unreal templates, SaaS 3D viewers, NFTs, print designs, and educational courses.
      </p>

      <h2>What is included</h2>
      <p>
        Every downloaded ZIP includes a copy of <code>LICENSE-CC0.txt</code> so your studio or clients have clean documentation confirming the asset&apos;s public-domain status.
      </p>

      <h2>Image-to-PBR exports</h2>
      <p>
        When you convert your own photo in the Image-to-PBR Generator, you retain full responsibility for ensuring you have rights to the original input image.
      </p>
    </SimplePage>
  );
}
