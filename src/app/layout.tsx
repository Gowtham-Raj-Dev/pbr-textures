import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter_Tight, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import AdSenseScript from "@/components/AdSenseScript";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ADSENSE_CLIENT } from "@/lib/adsense";
import { asset } from "@/lib/asset";
import { siteJsonLd } from "@/lib/seo";
import { GA_ID, OG_IMAGE, SITE } from "@/lib/site";
import { ADMAVEN_SCRIPT } from "@/lib/admaven";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const body = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-space-mono", display: "swap" });

export const viewport: Viewport = { themeColor: "#07070b", colorScheme: "dark" };

const TITLE = "Free PBR Textures – 1,080+ Seamless CC0 Materials | CodeLove";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: "%s | Free PBR Textures" },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.creator, url: SITE.creatorUrl }],
  creator: SITE.creator,
  publisher: SITE.brand,
  category: "design",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: [
      { url: asset("/favicon.ico?v=2"), sizes: "16x16 32x32 48x48" },
      { url: asset("/icon.svg?v=2"), type: "image/svg+xml" },
      { url: asset("/icons/icon-192.png?v=2"), sizes: "192x192", type: "image/png" },
    ],
    shortcut: asset("/favicon.ico?v=2"),
    apple: [{ url: asset("/apple-icon.png?v=2"), sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "free pbr textures",
    "cc0 3d textures",
    "seamless textures",
    "image to normal map",
    "blender textures free",
    "unity materials free",
    "threejs textures",
    "pbr material generator",
    "albedo normal roughness maps",
    "codelove",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE.name,
    title: TITLE,
    description: SITE.description,
    images: [{ url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SITE.description,
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <link rel="sitemap" type="application/xml" href={`${SITE.url}/sitemap.xml`} />
        {ADSENSE_CLIENT ? <meta name="google-adsense-account" content={ADSENSE_CLIENT} /> : null}
        {/* AdMaven Pop + Floater: switch on or off in src/lib/admaven.ts */}
        {ADMAVEN_SCRIPT ? <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: ADMAVEN_SCRIPT }} /> : null}
      </head>
      <body className="flex min-h-screen flex-col">
        {GA_ID ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}');`}
            </Script>
          </>
        ) : null}
        <Script src="https://admin.codelove.in/t.js" strategy="afterInteractive" />
        {ADSENSE_CLIENT ? <AdSenseScript client={ADSENSE_CLIENT} /> : null}
        <JsonLd data={siteJsonLd()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[color:var(--fg)] focus:px-4 focus:py-2 focus:text-[color:var(--bg)]"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="w-full flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
