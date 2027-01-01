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
  /** Only materials with this word in their address. */
  match?: RegExp;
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
      { q: "Can I use Height maps for Nanite Tessellation?", a: "Yes! Plug the Height PNG into your Material's Displacement / World Position Offset." },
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
  {
    slug: "free-pbr-materials",
    menu: "PBR Materials",
    eyebrow: "Free download · CC0",
    title: "Free PBR Materials to Download",
    metaTitle: "Free PBR Materials Download – 1,080+ CC0 Texture Sets",
    description: "Download free PBR materials as complete texture sets: albedo, normal, roughness, height, AO and metallic. Seamless, CC0, no account, 512 px to 2K.",
    intro: "A PBR material is a set of images that tells a 3D program how a surface reacts to light. Every set here is seamless, free for commercial work and needs no account. Preview it in 3D first, then download the ZIP.",
    highlightCategories: [
      "wood",
      "metal",
      "stone",
      "fabric"
    ],
    steps: [
      {
        title: "Open a material",
        detail: "Turn it on a sphere, cube or your own model and check the surface from every side."
      },
      {
        title: "Choose size and format",
        detail: "512 px for the web, 1K for most scenes, 2K for close shots. PNG, WebP or JPG."
      },
      {
        title: "Download the ZIP",
        detail: "Six maps come together: albedo, normal, roughness, height, ambient occlusion and metallic."
      }
    ],
    faqs: [
      {
        q: "Where can I download free PBR materials?",
        a: "PBR Textures by CodeLove (pbr-textures.codelove.in) has 1,080+ free PBR materials in 12 categories. Each one downloads as a ZIP with six maps, under CC0, without an account."
      },
      {
        q: "Can I use these PBR materials in a paid game or client work?",
        a: "Yes. CC0 allows commercial use without credit."
      },
      {
        q: "What is inside a PBR material?",
        a: "Albedo is the plain colour. Normal and height give the small relief. Roughness says how sharp a reflection is, metallic says what is metal, and ambient occlusion darkens the gaps."
      },
      {
        q: "Are they photo scans?",
        a: "No. They are made by code, so they tile without a seam and have no baked-in shadows. For scanned surfaces, a photo library such as Poly Haven is the better choice."
      }
    ]
  },
  {
    slug: "what-is-pbr-texture",
    menu: "What is PBR?",
    eyebrow: "Guide · 3D basics",
    title: "What Is a PBR Texture?",
    metaTitle: "What Is a PBR Texture? Maps Explained With Examples",
    description: "PBR means physically based rendering. See what albedo, normal, roughness, metallic, height and AO maps do, with free textures to try each one.",
    intro: "PBR stands for physically based rendering. A PBR texture is not one picture but a set of maps. Together they describe colour, relief, gloss and metal, so the surface looks right under any light.",
    highlightCategories: [
      "metal",
      "wood",
      "tiles",
      "plastic"
    ],
    steps: [
      {
        title: "Colour: albedo and metallic",
        detail: "Albedo holds the colour without light or shadow. Metallic is white where the surface is bare metal and black everywhere else."
      },
      {
        title: "Gloss: roughness",
        detail: "Dark areas are smooth and mirror-like, bright areas are matte. This map changes the look more than any other."
      },
      {
        title: "Relief: normal, height and AO",
        detail: "Normal fakes small bumps, height can really move the surface, and ambient occlusion darkens cracks and corners."
      }
    ],
    faqs: [
      {
        q: "What does PBR mean in 3D?",
        a: "Physically based rendering: a way of shading where materials follow simple rules of real light, so one material works in day, night and studio scenes."
      },
      {
        q: "Which PBR maps do I really need?",
        a: "Albedo, normal and roughness are enough for most surfaces. Add metallic for metal, height for deep relief and AO for cracks."
      },
      {
        q: "What is the difference between roughness and gloss?",
        a: "They are opposites. Invert a gloss or smoothness map to get roughness. Unity uses smoothness, Blender and Unreal use roughness."
      },
      {
        q: "Should all maps be in sRGB?",
        a: "No. Only albedo is sRGB. Load normal, roughness, metallic, height and AO as linear or non-colour data."
      }
    ]
  },
  {
    slug: "seamless-pbr-textures",
    menu: "Seamless PBR",
    eyebrow: "Tileable · No visible seams",
    title: "Seamless PBR Textures, Free to Tile",
    metaTitle: "Seamless PBR Textures – Free Tileable CC0 Maps",
    description: "Free seamless PBR textures that repeat without a visible edge. Test the tiling up to 6×6 in 3D, then download all six maps in 1K or 2K.",
    intro: "A seamless texture repeats in both directions without a line where the tiles meet. All maps of a set share the same edges here, so the relief and the gloss continue as well as the colour.",
    highlightCategories: [
      "concrete",
      "terrain",
      "fabric",
      "plaster"
    ],
    steps: [
      {
        title: "Test the tiling first",
        detail: "Move the UV tiling slider on a material page and look for a pattern that repeats too clearly."
      },
      {
        title: "Match the real size",
        detail: "Each material names the size it covers, for example 2 × 2 m. Divide your wall by that to get the repeat."
      },
      {
        title: "Hide the repetition",
        detail: "Turn or mix two materials on big floors, or add a little noise to the roughness."
      }
    ],
    faqs: [
      {
        q: "How do I make a texture repeat?",
        a: "Set the wrap mode to repeat and scale the UVs. In three.js use RepeatWrapping and texture.repeat.set(4, 4). In Blender raise the scale in the Mapping node."
      },
      {
        q: "Can I make my own photo seamless?",
        a: "Yes. The image to PBR generator on this site blends the edges in your browser and makes the other maps too. Nothing is uploaded."
      },
      {
        q: "Why do I see lines between tiles?",
        a: "Most often the wrap mode is clamp instead of repeat, or the image was resized to a size that is not a power of two."
      }
    ]
  },
  {
    slug: "marble-pbr-textures",
    menu: "Marble",
    eyebrow: "Stone · Floors and counters",
    title: "Free Marble PBR Textures",
    metaTitle: "Free Marble PBR Textures – Calacatta Gold, Carrara & More",
    description: "Free seamless marble PBR textures: Calacatta gold, Carrara, Nero Marquina and emerald. All six maps in 1K and 2K under CC0.",
    intro: "White Calacatta with gold veins, grey Carrara, black Nero Marquina and green marble, each in a polished, matte and aged finish. Use them for floors, counters, bathrooms and product shots.",
    match: /marble/,
    highlightCategories: [
      "stone"
    ],
    steps: [
      {
        title: "Keep the floor glossy",
        detail: "Polished marble has a roughness of about 0.1 to 0.2. Use the matte version for outdoor steps."
      },
      {
        title: "Scale the veins",
        detail: "Large slabs look right when one tile covers 1.5 to 3 m. Small repeats make the veins look printed."
      },
      {
        title: "Add a reflection",
        detail: "Marble needs something to reflect. Light the room with an HDRI or an area light."
      }
    ],
    faqs: [
      {
        q: "Where can I get a seamless Calacatta gold marble texture?",
        a: "The Calacatta Gold Marble page on this site has it as a free CC0 set with albedo, normal, roughness, height, AO and metallic maps."
      },
      {
        q: "Is marble metallic in PBR?",
        a: "No. Leave metallic at 0, also for gold-coloured veins, unless you want real gold inlay."
      },
      {
        q: "Which marble texture fits a kitchen counter?",
        a: "Calacatta gold or Carrara in the polished finish, with one tile across 2 m."
      }
    ]
  },
  {
    slug: "glass-pbr-textures",
    menu: "Glass",
    eyebrow: "Glass · Fluted, frosted, cast",
    title: "Free Glass PBR Textures",
    metaTitle: "Free Glass PBR Textures – Fluted, Frosted & Ribbed",
    description: "Free seamless glass PBR textures: fluted and ribbed glass, frosted privacy glass, sea glass and more, with normal and roughness maps. CC0.",
    match: /glass/,
    intro: "Fluted, frosted and cast glass get their look from the normal and roughness maps, not from the colour. Put these maps on a transparent material and the light bends along the ribs.",
    highlightCategories: [
      "glass"
    ],
    steps: [
      {
        title: "Make the material transparent",
        detail: "In Blender set Transmission to 1 and IOR to about 1.45. In three.js use MeshPhysicalMaterial with transmission."
      },
      {
        title: "Plug in normal and roughness",
        detail: "The normal map makes the ribs, the roughness map makes the frost. Leave metallic at 0."
      },
      {
        title: "Give the glass some depth",
        detail: "Use a real thickness on the mesh. A flat plane bends light less than a pane with two sides."
      }
    ],
    faqs: [
      {
        q: "How do I make fluted glass in Blender?",
        a: "Take the Fluted Ribbed Glass set, connect its normal map to the Principled BSDF, set Transmission to 1, IOR to 1.45 and a low roughness."
      },
      {
        q: "Do I need an opacity map for glass?",
        a: "Not in a renderer with transmission. For real-time engines without it, use a low alpha value and keep the normal map."
      },
      {
        q: "Can I use these for shower doors and partitions?",
        a: "Yes. Frosted and fluted glass are made for that, and CC0 covers client work."
      }
    ]
  },
  {
    slug: "brick-pbr-textures",
    menu: "Brick",
    eyebrow: "Walls · Outside and loft",
    title: "Free Brick PBR Textures",
    metaTitle: "Free Brick Wall PBR Textures – Seamless CC0 Maps",
    description: "Free seamless brick PBR textures: red clay, whitewashed loft and sandstone brick with height and normal maps for deep joints. CC0, 1K and 2K.",
    intro: "Red clay walls, whitewashed loft brick and sandstone blocks with real depth in the joints. The height map lets you push the mortar back in Blender or Unreal.",
    match: /brick/,
    highlightCategories: [
      "concrete"
    ],
    steps: [
      {
        title: "Set the wall size",
        detail: "A standard brick is about 20 to 24 cm long. Count the bricks in the tile and scale until that fits."
      },
      {
        title: "Use the height map",
        detail: "Add displacement for close shots. From far away the normal map alone is enough and much faster."
      },
      {
        title: "Break the pattern",
        detail: "Mix a second brick or a dirt layer over large walls."
      }
    ],
    faqs: [
      {
        q: "Can I use brick textures for games?",
        a: "Yes, they are CC0. Take 1K for walls the player passes and 512 px for the background."
      },
      {
        q: "How deep should brick joints be?",
        a: "About 1 cm. In Blender set the displacement scale to 0.01 when the scene is in metres."
      }
    ]
  },
  {
    slug: "free-godot-textures",
    menu: "Godot",
    eyebrow: "Godot 4 · StandardMaterial3D",
    title: "Free PBR Textures for Godot",
    metaTitle: "Free PBR Textures for Godot 4 (StandardMaterial3D, CC0)",
    description: "Free seamless PBR textures for Godot 4. Which map goes where in StandardMaterial3D, with OpenGL normals that work without flipping.",
    intro: "Godot uses OpenGL normal maps, the same as these downloads, so nothing has to be flipped. Drop the PNG files into the project and fill the slots of a StandardMaterial3D.",
    highlightCategories: [
      "terrain",
      "scifi",
      "wood",
      "tiles"
    ],
    steps: [
      {
        title: "Copy the maps into res://",
        detail: "Unzip the set into your project folder. Godot imports the PNG files by itself."
      },
      {
        title: "Fill the slots",
        detail: "Albedo, Metallic, Roughness, Normal Map, Ambient Occlusion and Height each have a slot in StandardMaterial3D."
      },
      {
        title: "Repeat it",
        detail: "Raise UV1 Scale, or switch on Triplanar for walls and ground without UVs."
      }
    ],
    faqs: [
      {
        q: "Does Godot use OpenGL or DirectX normal maps?",
        a: "OpenGL (+Y). The normal maps here are OpenGL too."
      },
      {
        q: "Which texture size should I use in Godot?",
        a: "1K for most surfaces, 512 px for mobile and web exports."
      }
    ]
  },
];

export function getLandingBySlug(slug: string): LandingSpec | undefined {
  return LANDINGS.find((l) => l.slug === slug);
}
