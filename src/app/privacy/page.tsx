import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "Privacy Policy for Free PBR Textures by CodeLove. Images processed in the Image-to-PBR generator never leave your device.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <SimplePage eyebrow="Legal" title="Privacy Policy" intro="Last updated: 30 December 2026">
      <h2>Your images and files</h2>
      <p>
        We do not run an image upload server. When you use the Image-to-PBR Texture Generator, your image is read and converted locally inside your browser using HTML5 Canvas and JavaScript. Your files never leave your device.
      </p>

      <h2>Analytics and cookies</h2>
      <p>
        We use lightweight analytics (admin.codelove.in and optionally Google Analytics) to understand page visits, rough country/timezone region, and device type so we can improve popular material categories. These counts never include your name, email or images.
      </p>

      <h2>Advertising</h2>
      <p>
        This site may display third-party advertisements (such as Google AdSense or banner/native ad partners). Ad partners may use cookies or local storage to serve relevant ads and measure performance. You can manage Google ad personalization at{" "}
        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
          adssettings.google.com
        </a>
        .
      </p>

      <h2>Contact messages</h2>
      <p>If you send a message from the contact page, we store your name, email address and message in Google Firebase so we can read it and reply. We use it only for that. To have a message deleted, email us.</p>

      <h2>Children</h2>
      <p>This website is intended for general audiences and does not knowingly collect personal information from children under 13.</p>

      <h2>Contact</h2>
      <p>
        Privacy questions: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </SimplePage>
  );
}
