export type MaterialCategorySlug =
  | "wood"
  | "stone"
  | "metal"
  | "concrete"
  | "fabric"
  | "terrain"
  | "tiles"
  | "scifi"
  | "glass"
  | "plaster"
  | "plastic"
  | "paper";

export type PatternKind =
  | "wood-plank"
  | "wood-parquet"
  | "brick"
  | "cobble"
  | "marble"
  | "slate"
  | "brushed-metal"
  | "hammered-metal"
  | "rusted-metal"
  | "diamond-plate"
  | "concrete"
  | "terrazzo"
  | "asphalt"
  | "weave"
  | "quilted-leather"
  | "carbon-fiber"
  | "sand-ripples"
  | "moss-soil"
  | "basalt"
  | "snow"
  | "hex-tile"
  | "subway-tile"
  | "checker-tile"
  | "circuit"
  | "hex-armor"
  | "acoustic-foam"
  | "corrugated"
  | "frosted-crystal"
  | "dotted-rubber"
  | "cork";

export interface MaterialSpec {
  slug: string;
  name: string;
  category: MaterialCategorySlug;
  pattern: PatternKind;
  seed: number;
  summary: string;
  description: string;
  tags: string[];
  baseColor: [number, number, number];
  secondaryColor: [number, number, number];
  accentColor?: [number, number, number];
  metalness: number;
  roughnessMin: number;
  roughnessMax: number;
  normalStrength: number;
  ior: number;
  scaleRepeat?: number;
  physicalSize: string;
  featured?: boolean;
}

export interface CategoryInfo {
  slug: MaterialCategorySlug;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export type MapType = "albedo" | "normal" | "roughness" | "height" | "ao" | "metallic";

export interface GeneratedPbrSet {
  size: number;
  albedo: HTMLCanvasElement;
  normal: HTMLCanvasElement;
  roughness: HTMLCanvasElement;
  height: HTMLCanvasElement;
  ao: HTMLCanvasElement;
  metallic: HTMLCanvasElement;
}

export type PreviewShape =
  | "sphere"
  | "cube"
  | "torusKnot"
  | "torus"
  | "cylinder"
  | "cone"
  | "octahedron"
  | "icosahedron"
  | "dodecahedron"
  | "capsule"
  | "vase"
  | "cloth";

export type LightingPreset = "studio" | "sunset" | "cool" | "dramatic";

export type CardShape =
  | "square"
  | "cube"
  | "rounded-slab"
  | "hex"
  | "cylinder"
  | "torus"
  | "diamond"
  | "arch"
  | "sphere";

export type ExportImageFormat = "png" | "webp" | "jpg";
