import * as THREE from "three";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { asset } from "@/lib/asset";

export type ModelCategoryName =
  | "Characters"
  | "Animals"
  | "Vehicles"
  | "Buildings"
  | "Furniture"
  | "Food"
  | "Nature"
  | "Trees"
  | "Space"
  | "Weapons"
  | "Skeletons"
  | "Ghosts"
  | "Bikes"
  | "Gaming"
  | "Hair"
  | "Props";

export interface ModelCategoryInfo {
  name: ModelCategoryName;
  slug: string;
  blurb: string;
  externalUrl: string;
}

export const MODEL_CATEGORIES: readonly ModelCategoryInfo[] = [
  { name: "Bikes", slug: "bikes", blurb: "Motorcycles, cyberpunk bikes, and urban cycles", externalUrl: "https://models.codelove.in/models/category/bikes/" },
  { name: "Space", slug: "space", blurb: "Spacecraft, astronauts, rovers, and orbital gear", externalUrl: "https://models.codelove.in/models/category/space/" },
  { name: "Vehicles", slug: "vehicles", blurb: "Airships, cars, trucks, trains, and watercraft", externalUrl: "https://models.codelove.in/models/category/vehicles/" },
  { name: "Weapons", slug: "weapons", blurb: "Tactical rifles, SMGs, blasters, and blades", externalUrl: "https://models.codelove.in/models/category/weapons/" },
  { name: "Characters", slug: "characters", blurb: "Rigged humans, stylized heroes, and professions", externalUrl: "https://models.codelove.in/models/category/characters/" },
  { name: "Animals", slug: "animals", blurb: "Wildlife, pets, birds, and creatures", externalUrl: "https://models.codelove.in/models/category/animals/" },
  { name: "Buildings", slug: "buildings", blurb: "Sci-fi domes, houses, castles, and city blocks", externalUrl: "https://models.codelove.in/models/category/buildings/" },
  { name: "Furniture", slug: "furniture", blurb: "Armchairs, sofas, tables, and interior decor", externalUrl: "https://models.codelove.in/models/category/furniture/" },
  { name: "Gaming", slug: "gaming", blurb: "Arcade cabinets, arenas, and game props", externalUrl: "https://models.codelove.in/models/category/gaming/" },
  { name: "Skeletons", slug: "skeletons", blurb: "Undead skeleton warriors, mages, and knights", externalUrl: "https://models.codelove.in/models/category/skeletons/" },
  { name: "Ghosts", slug: "ghosts", blurb: "Spooky spirits and haunting fantasy entities", externalUrl: "https://models.codelove.in/models/category/ghosts/" },
  { name: "Nature", slug: "nature", blurb: "Floating islands, rocks, plants, and terrain", externalUrl: "https://models.codelove.in/models/category/nature/" },
  { name: "Trees", slug: "trees", blurb: "Birches, oaks, pines, and stylized foliage", externalUrl: "https://models.codelove.in/models/category/trees/" },
  { name: "Food", slug: "food", blurb: "Cakes, meals, drinks, and kitchen props", externalUrl: "https://models.codelove.in/models/category/food/" },
  { name: "Hair", slug: "hair", blurb: "Anime, bob, and avatar 3D hairstyles", externalUrl: "https://models.codelove.in/models/category/hair/" },
  { name: "Props", slug: "props", blurb: "Altars, crates, barrels, and environment details", externalUrl: "https://models.codelove.in/models/category/props/" },
];

export interface SampleGlbModel {
  id: string;
  label: string;
  category: ModelCategoryName;
  file: string;
  thumb: string;
  tris: number;
  suggestedPbr: string;
}

export const SAMPLE_GLB_MODELS: readonly SampleGlbModel[] = [
  { id: "motorbike", label: "Cyberpunk Motorbike", category: "Bikes", file: "/models/motorbike.glb", thumb: "/models/motorbike.webp", tris: 18450, suggestedPbr: "glossy-carbon-fiber" },
  { id: "apollo-soyuz", label: "Apollo Soyuz Spacecraft", category: "Space", file: "/models/apollo-soyuz.glb", thumb: "/models/apollo-soyuz.webp", tris: 32996, suggestedPbr: "hex-titan-armor" },
  { id: "astronaut", label: "Space Astronaut", category: "Space", file: "/models/astronaut.glb", thumb: "/models/astronaut.webp", tris: 6381, suggestedPbr: "white-orbital-armor" },
  { id: "airship", label: "Aero Airship", category: "Vehicles", file: "/models/airship.glb", thumb: "/models/airship.webp", tris: 6592, suggestedPbr: "hammered-aged-copper" },
  { id: "smg-p90", label: "Compact SMG P90", category: "Weapons", file: "/models/smg-p90.glb", thumb: "/models/smg-p90.webp", tris: 954, suggestedPbr: "gunmetal-brushed-titanium" },
  { id: "assault-rifle", label: "Tactical Assault Rifle", category: "Weapons", file: "/models/assault-rifle.glb", thumb: "/models/assault-rifle.webp", tris: 1254, suggestedPbr: "brushed-stainless-steel" },
  { id: "arm-chair", label: "Lounge Arm Chair", category: "Furniture", file: "/models/arm-chair.glb", thumb: "/models/arm-chair.webp", tris: 2452, suggestedPbr: "quilted-cognac-leather" },
  { id: "scifi-dome", label: "Sci-Fi Habitat Dome", category: "Buildings", file: "/models/scifi-dome.glb", thumb: "/models/scifi-dome.webp", tris: 2960, suggestedPbr: "cobalt-cyber-hull" },
  { id: "ghost-spirit", label: "Haunted Spirit", category: "Ghosts", file: "/models/ghost-spirit.glb", thumb: "/models/ghost-spirit.webp", tris: 15977, suggestedPbr: "glacier-blue-ice" },
  { id: "deer", label: "Forest Deer", category: "Animals", file: "/models/deer.glb", thumb: "/models/deer.webp", tris: 3356, suggestedPbr: "tan-suede-leather" },
  { id: "character-protagonist", label: "Stylized Character", category: "Characters", file: "/models/character-protagonist.glb", thumb: "/models/character-protagonist.webp", tris: 1604, suggestedPbr: "indigo-denim-twill" },
  { id: "skeleton", label: "Skeleton Warrior", category: "Skeletons", file: "/models/skeleton.glb", thumb: "/models/skeleton.webp", tris: 580, suggestedPbr: "carrara-veined-marble" },
  { id: "arcade-cabinet", label: "Basketball Arcade", category: "Gaming", file: "/models/arcade-cabinet.glb", thumb: "/models/arcade-cabinet.webp", tris: 526, suggestedPbr: "cyber-pcb-circuit" },
  { id: "floating-island", label: "Floating Island", category: "Nature", file: "/models/floating-island.glb", thumb: "/models/floating-island.webp", tris: 526, suggestedPbr: "forest-moss-ground" },
  { id: "fantasy-tree", label: "Stylized Forest Tree", category: "Trees", file: "/models/fantasy-tree.glb", thumb: "/models/fantasy-tree.webp", tris: 1850, suggestedPbr: "scandinavian-ash-floor" },
  { id: "cake", label: "Layered Cake", category: "Food", file: "/models/cake.glb", thumb: "/models/cake.webp", tris: 750, suggestedPbr: "cream-boucle-fabric" },
  { id: "hairstyle", label: "Anime Hairstyle", category: "Hair", file: "/models/hairstyle.glb", thumb: "/models/hairstyle.webp", tris: 3983, suggestedPbr: "dark-wenge-slats" },
  { id: "stone-altar", label: "Ancient Stone Altar", category: "Props", file: "/models/stone-altar.glb", thumb: "/models/stone-altar.webp", tris: 964, suggestedPbr: "european-cobblestone" },
];

let draco: DRACOLoader | null = null;
let ktx2: KTX2Loader | null = null;

function getConfiguredGltfLoader(renderer?: THREE.WebGLRenderer): GLTFLoader {
  const loader = new GLTFLoader();
  draco ??= new DRACOLoader().setDecoderPath(asset("/decoders/draco/"));
  loader.setDRACOLoader(draco);

  if (typeof window !== "undefined") {
    ktx2 ??= new KTX2Loader().setTranscoderPath(asset("/decoders/basis/"));
    if (renderer) {
      ktx2.detectSupport(renderer);
    }
    loader.setKTX2Loader(ktx2);
  }
  loader.setMeshoptDecoder(MeshoptDecoder);
  return loader;
}

export async function parseGlbArrayBuffer(buf: ArrayBuffer, renderer?: THREE.WebGLRenderer): Promise<GLTF> {
  await MeshoptDecoder.ready;
  const loader = getConfiguredGltfLoader(renderer);
  return loader.parseAsync(buf, "");
}

export async function loadGlbFromUrl(url: string, renderer?: THREE.WebGLRenderer): Promise<GLTF> {
  const res = await fetch(asset(url));
  if (!res.ok) {
    throw new Error(`Failed to fetch model (${res.status})`);
  }
  const buf = await res.arrayBuffer();
  return parseGlbArrayBuffer(buf, renderer);
}

export function parseObjText(text: string): THREE.Group {
  return new OBJLoader().parse(text);
}
