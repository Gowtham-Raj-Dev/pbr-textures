import type { Metadata } from "next";
import ContactPanel from "@/components/ContactPanel";
import { SimplePage } from "@/components/SimplePage";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Contact Gowtham and CodeLove regarding Free PBR Textures, material requests, or partnership inquiries.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <SimplePage
      eyebrow="Contact"
      title="Get in touch"
      intro="Have a material request, bug report, or feedback on the 3D viewer or Image-to-PBR studio?"
    >
      <div style={{ color: "var(--fg)" }}>
        <ContactPanel
          site="pbr-textures.codelove.in"
          email={SITE.email}
          accent="var(--accent)"
          accentInk="#07070b"
          bugHint="Which material or tool? Add your 3D program or browser, and what happened."
        />
      </div>

      <h2>Maker &amp; Network</h2>
      <p>
        Created by{" "}
        <a href={SITE.creatorUrl} target="_blank" rel="noopener noreferrer">
          {SITE.creator}
        </a>{" "}
        as part of the{" "}
        <a href={SITE.brandUrl} target="_blank" rel="noopener noreferrer">
          {SITE.brand}
        </a>{" "}
        network of free web tools and 3D assets.
      </p>
    </SimplePage>
  );
}
