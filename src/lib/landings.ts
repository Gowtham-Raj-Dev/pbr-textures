import type { MaterialCategorySlug } from "./pbr/types";

export interface LandingSpec {
  slug: string;
  menu: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  showGenerator?: boolean;
  highlightCategories: MaterialCategorySlug[];
  steps: { title: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

export const LANDINGS: readonly LandingSpec[] = [
  {
    slug: "free-blender-textures",
    menu: "Blender Textures",
    eyebrow: "Blender 4.x · Principled BSDF",
    title: "Free Seamless CC0 PBR Textures for Blender",
    metaTitle: "Free Seamless CC0 PBR Textures for Blender (Cycles & Eevee)",
    description:
      "Download free seamless CC0 PBR texture packs for Blender Cycles & Eevee. Includes Albedo, OpenGL Normal, Roughness, Height & AO maps in 1K and 2K.",
    intro:
      "Every material on this site exports OpenGL (+Y) Normal maps and linear Roughness/Height maps that drop straight into Blender's Principled BSDF shader — or load in one click using Node Wrangler (Ctrl + Shift + T).",
    highlightCategories: ["wood", "stone", "metal", "concrete"],
    steps: [
      { title: "Download the 1K or 2K PBR ZIP", detail: "Pick any material and click Download ZIP. You get Albedo, Normal, Roughness, Height, AO, and Metallic PNG maps." },
      { title: "Press Ctrl + Shift + T in Shader Editor", detail: "Enable Blender's built-in Node Wrangler add-on, select the Principled BSDF node, and choose all extracted PNG maps." },
      { title: "Adjust UV scale in Mapping node", detail: "Because every texture tiles seamlessly on both X and Y axes, scale the UV Mapping node cleanly without visible seams." },
    ],
    faqs: [
      { q: "Are these Normal maps OpenGL or DirectX?", a: "All textures use OpenGL (+Y) tangent-space normal maps, which Blender uses natively with zero channel flipping." },
      { q: "Can I use them in commercial Blender renders?", a: "Yes. Every material is released under CC0 1.0 Public Domain with no attribution required." },
    ],
  },
  {
    slug: "free-unity-materials",
    menu: "Unity Materials",
    eyebrow: "Unity URP / HDRP",
    title: "Free Seamless PBR Materials for Unity",
    metaTitle: "Free Seamless PBR Materials & Textures for Unity (URP & HDRP)",
    description:
      "Download free seamless CC0 PBR texture packs ready for Unity Standard, URP Lit, and HDRP shaders. Albedo, Normal, Roughness, AO, and Height maps.",
    intro:
      "Drop crisp 1K or 2K seamless texture packs directly into Unity's Assets folder. Compatible with Unity Standard, Universal Render Pipeline (URP Lit), and High Definition Render Pipeline (HDRP).",
    highlightCategories: ["terrain", "scifi", "concrete", "stone"],
    steps: [
      { title: "Import the ZIP folder into Unity Assets", detail: "Unzip the pack into Assets/Materials/ and let Unity import all PNG maps." },
      { title: "Mark Normal map as Normal Map", detail: "In the Inspector for *_normal.png, change Texture Type from Default to Normal map and hit Apply." },
      { title: "Assign maps to URP Lit Material", detail: "Plug Albedo into Base Map, Normal into Normal Map, AO into Occlusion, and Height into Height Map." },
    ],
    faqs: [
      { q: "Does Unity URP use Roughness or Smoothness?", a: "Unity uses Smoothness (the inverse of Roughness). Either invert the roughness PNG or adjust the Smoothness slider in the Lit shader." },
      { q: "Are these textures safe for Asset Store or commercial games?", a: "Yes, CC0 1.0 Public Domain allows unlimited commercial use in indie and studio games." },
    ],
  },
  {
    slug: "free-unreal-textures",
    menu: "Unreal Engine",
    eyebrow: "Unreal Engine 5 · Lumen & Nanite",
    title: "Free Seamless PBR Textures for Unreal Engine 5",
    metaTitle: "Free Seamless PBR Textures for Unreal Engine 5 (CC0)",
    description:
      "Free seamless CC0 PBR texture maps for Unreal Engine 5. Preview live in 3D, export 2K PNGs for Base Color, Normal, Roughness, Metallic and AO.",
    intro:
      "Build photorealistic Unreal Engine 5 environments faster with seamless 2048×2048 PBR texture packs. Works cleanly with Master Materials, Nanite displacement, and Lumen reflections.",
    highlightCategories: ["stone", "terrain", "metal", "scifi"],
    steps: [
      { title: "Drag PNG maps into Content Browser", detail: "Import Albedo, Normal, Roughness, Height, AO, and Metallic into your UE5 Material folder." },
      { title: "Uncheck sRGB on data maps", detail: "Keep sRGB enabled on Albedo, and turn sRGB off for Roughness, Metallic, Height, and AO." },
      { title: "Flip Green Channel if needed", detail: "Unreal uses DirectX (-Y) normals by default; tick 'Flip Green Channel' on the imported Normal Texture asset." },
    ],
    faqs: [
      { q: "Can I use Height maps for Nanite Tessellation?", a: "Yes! Plug the 16-bit-ready smooth Height PNG into your Material's Displacement / World Position Offset." },
      { q: "Are there any download limits?", a: "No accounts, no credits, and no daily limits — download as many packs as your project needs." },
    ],
  },
  {
    slug: "free-threejs-textures",
    menu: "Three.js PBR",
    eyebrow: "WebGL · Three.js & React Three Fiber",
    title: "Free Lightweight PBR Textures for Three.js & WebGL",
    metaTitle: "Free Seamless PBR Textures for Three.js & React Three Fiber",
    description:
      "Export optimized 512px or 1024px seamless PBR texture packs for Three.js MeshStandardMaterial and React Three Fiber. Tested live in WebGL.",
    intro:
      "Because our live 3D viewer itself runs on Three.js MeshStandardMaterial, you see the exact WebGL shading, roughness response, and normal depth before downloading 512px or 1K maps for your app.",
    highlightCategories: ["scifi", "fabric", "metal", "tiles"],
    steps: [
      { title: "Choose 512px or 1024px for fast web loads", detail: "Keep web bundles small by exporting 512×512 or 1024×1024 PNGs right from the material page." },
      { title: "Set RepeatWrapping on TextureLoader", detail: "Set wrapS = wrapT = THREE.RepeatWrapping and repeat.set(2, 2) to tile seamlessly." },
      { title: "Keep data maps in Linear color space", detail: "Set colorSpace = THREE.SRGBColorSpace only on albedo; leave normalMap, roughnessMap, and aoMap linear." },
    ],
    faqs: [
      { q: "Do I need a separate uv2 attribute for aoMap?", a: "Modern Three.js r151+ supports `aoMap` on uv0 automatically, or you can copy uv to uv2 for older versions." },
      { q: "Can I ship these textures inside an open-source GitHub repo?", a: "Yes, CC0 1.0 requires no license file restrictions or attribution." },
    ],
  },
  {
    slug: "image-to-normal-map",
    menu: "Image to Normal Map",
    eyebrow: "Browser Tool · Zero Uploads",
    title: "Free Online Image to Normal Map & PBR Generator",
    metaTitle: "Free Online Image to Normal Map, Roughness & AO Generator",
    description:
      "Convert any photo or PNG into a tangent-space Normal map, Roughness map, Height map, and AO map right in your browser. Instant 3D preview and ZIP download.",
    intro:
      "Drop any photo, floor tile picture, wood scan, or graphic below. Your browser calculates a Sobel tangent-space Normal map, cavity Ambient Occlusion, Height, and Roughness maps with live 3D WebGL preview — nothing is ever uploaded.",
    showGenerator: true,
    highlightCategories: ["wood", "stone", "fabric"],
    steps: [
      { title: "Drop any JPG, PNG, or WebP photo", detail: "Images stay 100% private on your device and are processed in milliseconds via HTML5 Canvas." },
      { title: "Tune Normal strength & Seamless edge blend", detail: "Adjust the Normal intensity slider, invert height direction if needed, and toggle Seamless tiling." },
      { title: "Inspect in 3D and export ZIP", detail: "Rotate the live Three.js sphere or cube, then export a complete 512px, 1K, or 2K PBR ZIP pack." },
    ],
    faqs: [
      { q: "Are my images uploaded to a server?", a: "Never. Everything runs locally inside your browser using JavaScript and Canvas." },
      { q: "What resolution can I export?", a: "You can export 512×512, 1024×1024 (1K), or 2048×2048 (2K) PNG texture packs." },
    ],
  },
  {
    slug: "seamless-texture-generator",
    menu: "Seamless Generator",
    eyebrow: "Tileable Texture Maker",
    title: "Free Seamless Texture & PBR Map Generator",
    metaTitle: "Free Seamless Tileable Texture & PBR Material Generator Online",
    description:
      "Make any photo tile seamlessly without visible borders and generate matching Normal, Roughness, Height, and AO maps in your browser.",
    intro:
      "Turn ordinary camera textures into clean, repeating 3D materials. Enable Seamless Edge Blend in our browser studio to eliminate hard border seams and test tiling up to 6×6 live on a 3D mesh.",
    showGenerator: true,
    highlightCategories: ["terrain", "concrete", "tiles"],
    steps: [
      { title: "Upload your raw surface photo", detail: "Choose any top-down photo of stone, wood, fabric, ground, or plaster." },
      { title: "Enable Seamless Edge Blend", detail: "Our toroidal diamond-crossfade blends opposite edges cleanly so tiles repeat without seams." },
      { title: "Test 4×4 or 6×6 UV Tiling live", detail: "Use the UV Tiling slider in the 3D viewport to verify repetition before downloading the 1K/2K ZIP." },
    ],
    faqs: [
      { q: "How does Seamless Edge Blend work?", a: "It offsets the image by half its width and height and smoothly crossfades the center seam using a diamond weight mask." },
      { q: "Does it export all PBR maps together?", a: "Yes — one click downloads Albedo, Normal, Roughness, Height, AO, and Metallic inside a single ZIP." },
    ],
  },
];

export function getLandingBySlug(slug: string): LandingSpec | undefined {
  return LANDINGS.find((l) => l.slug === slug);
}
