import type { Metadata } from "next";
import { OG_IMAGE, SITE } from "@/lib/site";
import type { MaterialSpec } from "@/lib/pbr/types";

const ORG_ID = `${SITE.brandUrl}/#organization`;
const PERSON_ID = `${SITE.creatorUrl}/#person`;
const WEBSITE_ID = `${SITE.url}/#website`;

export function absoluteUrl(path: string): string {
  if (path === "/" || path === "") return `${SITE.url}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${clean.endsWith("/") ? clean : `${clean}/`}`;
}

export function pageMeta({
  title,
  description,
  path,
  absoluteTitle,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      url: absoluteUrl(path),
      siteName: SITE.name,
      title,
      description,
      images: [{ url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": PERSON_ID, name: SITE.creator, url: SITE.creatorUrl },
      { "@type": "Organization", "@id": ORG_ID, name: SITE.brand, url: SITE.brandUrl, founder: { "@id": PERSON_ID } },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE.url}/`,
        name: SITE.name,
        alternateName: ["Free PBR Textures", "CodeLove Textures", SITE.domain],
        description: SITE.description,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
        creator: { "@id": PERSON_ID },
      },
    ],
  };
}

export function materialJsonLd(material: MaterialSpec) {
  const url = absoluteUrl(`/material/${material.slug}/`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#material`,
        name: `${material.name} — Seamless CC0 PBR Texture`,
        url,
        description: material.description,
        license: "https://creativecommons.org/publicdomain/zero/1.0/",
        isAccessibleForFree: true,
        keywords: material.tags.join(", "),
        creator: { "@id": PERSON_ID },
        publisher: { "@id": ORG_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE.name, item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: material.category, item: absoluteUrl(`/category/${material.category}/`) },
          { "@type": "ListItem", position: 3, name: material.name, item: url },
        ],
      },
    ],
  };
}

export function faqJsonLd(faqs: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function toolJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name,
        url,
        description,
        applicationCategory: "DesignApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript and WebGL.",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
        creator: { "@id": PERSON_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE.name, item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}
