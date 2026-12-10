import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";
import { pageMeta } from "@/lib/seo";
import { MATERIALS } from "@/lib/pbr/catalog";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About Free PBR Textures",
  description: "About CodeLove's free CC0 seamless 3D PBR texture library and browser-based Image-to-PBR generator.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <SimplePage
      eyebrow="About"
      title="Free 3D materials built to run right in your browser"
      intro="No accounts, no paywalls, no credit limits — just clean, tileable PBR maps you can inspect in 3D and download instantly."
    >
      <h2>Why we built this</h2>
      <p>
        Finding clean, properly tiled PBR textures without sign-up walls or unclear licenses shouldn&apos;t slow down a 3D scene or indie game prototype. Free PBR Textures by{" "}
        <a href={SITE.brandUrl} target="_blank" rel="noopener noreferrer">
          CodeLove
        </a>{" "}
        pairs {MATERIALS.length} deterministic procedural materials with an instant Three.js WebGL previewer and a client-side Image-to-PBR converter.
      </p>

      <h2>How it works</h2>
      <p>
        Every material map (Albedo, OpenGL Normal, Roughness, Height, Ambient Occlusion, and Metallic) is synthesized directly in your browser using periodic noise and toroidal math so edges repeat cleanly without visible seams.
      </p>

      <h2>Companion 3D tools</h2>
      <p>
        Need rigged 3D characters, props, or vehicles to apply these textures to? Visit our sister site{" "}
        <a href="https://models.codelove.in" target="_blank" rel="noopener noreferrer">
          models.codelove.in
        </a>{" "}
        for free browser-ready 3D models.
      </p>
    </SimplePage>
  );
}
