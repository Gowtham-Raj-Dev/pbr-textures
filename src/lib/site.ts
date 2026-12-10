const IS_PROD = process.env.NODE_ENV === "production";

export const SITE = {
  name: "PBR Textures",
  shortName: "PBR Textures",
  domain: "pbr-textures.codelove.in",
  tagline: "1,000+ free seamless CC0 PBR textures & 3D model texturer",
  description:
    "1,000+ free seamless CC0 3D PBR textures (Albedo, Normal, Roughness, Height, AO), Image-to-PBR generator, and live .GLB/.OBJ 3D model texturing studio in your browser.",
  url: IS_PROD ? "https://pbr-textures.codelove.in" : "http://localhost:3000",
  creator: "Gowtham",
  creatorUrl: "https://gowtham.codelove.in",
  brand: "CodeLove",
  brandUrl: "https://codelove.in",
  email: "gowtham@codelove.in",
} as const;

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "PBR Textures by CodeLove: 1,080+ seamless CC0 3D materials, Image-to-PBR & 3D model texturer",
} as const;

/** Optional Google Analytics 4 measurement ID (paste G-XXXXXXXXXX to enable). */
export const GA_ID: string = "G-QEG53Y4JEE";

/** Sister 3D site in the CodeLove network. */
export const SISTER = { name: "Free 3D Models", url: "https://models.codelove.in" } as const;

export const NAV_LINKS = [
  { label: "Materials", href: "/" },
  { label: "Model Texturer", href: "/model-texturer/" },
  { label: "Packs", href: "/packs/" },
  { label: "Developers", href: "/developers/" },
] as const;

/** Every CodeLove site for the shared footer network grid. */
export const NETWORK_LINKS: readonly { label: string; href: string; title?: string }[] = [
  { label: "CodeLove", href: "https://codelove.in", title: "CodeLove — Main Hub" },
  { label: "Gowtham", href: "https://gowtham.codelove.in", title: "Gowtham — Developer portfolio" },
  { label: "Free 3D Models", href: "https://models.codelove.in", title: "Free 3D model library" },
  { label: "Free 3D Games", href: "https://games.codelove.in", title: "Free 3D games in browser" },
  { label: "Audio to Text", href: "https://audiototext.codelove.in", title: "Free audio and video to text with timestamps" },
  { label: "Audio Translator", href: "https://audiotranslator.codelove.in", title: "Translate any audio or video to English" },
  { label: "Noise Remover", href: "https://noiseremover.codelove.in", title: "Free AI noise remover for voice, audio and video" },
  { label: "Video Cut", href: "https://videocut.codelove.in", title: "Free video cutter & YouTube Shorts cutter" },
  { label: "Video to GIF", href: "https://videotogif.codelove.in", title: "Convert video to GIF" },
  { label: "Video to Images", href: "https://videotoimages.codelove.in", title: "Extract frames, compress & convert videos" },
  { label: "Free AI Video Maker", href: "https://videomaker.codelove.in", title: "Free AI video maker" },
  { label: "Satisfying Video Maker", href: "https://satisfying-video-maker.codelove.in", title: "Browser physics simulation & ASMR video studio" },
  { label: "Toolkit – Free Online Tools", href: "https://toolkit.codelove.in", title: "Free online file, image & developer converters" },
  { label: "Webly – Website Tools", href: "https://webly.codelove.in", title: "Free website tools: analytics, SEO audit & site checks" },
  { label: "VOLTARC Arcade", href: "https://voltarc.codelove.in", title: "Play 3,000+ instant HTML5 & 3D browser games" },
  { label: "CodeLove Apps", href: "https://apps.codelove.in", title: "Free Android games and tools (APK)" },
];
