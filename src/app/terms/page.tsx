import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Terms of Use",
  description: "Terms of Use for Free PBR Textures by CodeLove.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <SimplePage eyebrow="Legal" title="Terms of Use" intro="Last updated: 10 December 2026">
      <h2>Using the service</h2>
      <p>
        Free PBR Textures provides procedural CC0 3D texture downloads and a browser-based Image-to-PBR tool free of charge. You may use the generated textures in personal, educational, and commercial projects.
      </p>

      <h2>No warranty</h2>
      <p>
        All tools and generated files are provided &ldquo;as is&rdquo; without warranties of any kind. Always verify texture maps inside your target 3D engine before final production deployment.
      </p>

      <h2>Permitted use</h2>
      <p>
        Do not attempt to scrape, disrupt, or overload automated infrastructure, and do not redistribute bulk clones of the website itself as a competing mirror.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </SimplePage>
  );
}
