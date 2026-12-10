import type { CategoryInfo, MaterialCategorySlug, MaterialSpec, PatternKind } from "./types";
import { asset } from "@/lib/asset";

export const CATEGORIES: readonly CategoryInfo[] = [
  {
    slug: "wood",
    name: "Wood & Timber",
    shortName: "Wood",
    description: "Seamless oak planks, parquet flooring, walnut, cherry, cedar, teak decking, and bamboo slats.",
    seoTitle: "Free Seamless Wood PBR Textures (CC0)",
    seoDescription: "Download 20+ free seamless CC0 wood PBR textures — oak parquet, walnut, cherry, cedar, teak, and charred timber.",
  },
  {
    slug: "stone",
    name: "Stone & Brick",
    shortName: "Stone",
    description: "Clay masonry bricks, cobblestones, veined marble, slate shingles, travertine, granite, and limestone.",
    seoTitle: "Free Seamless Stone & Brick PBR Textures (CC0)",
    seoDescription: "Download 20+ free CC0 stone and brick PBR texture packs with Normal, Roughness, Height & AO maps.",
  },
  {
    slug: "metal",
    name: "Metal & Alloys",
    shortName: "Metal",
    description: "Brushed steel, hammered copper, rusted iron, diamond tread plate, brass, titanium, and anodized alloys.",
    seoTitle: "Free Seamless Metal PBR Textures (CC0)",
    seoDescription: "Download 20+ free seamless CC0 metal PBR materials with accurate metallic and roughness masks.",
  },
  {
    slug: "concrete",
    name: "Concrete & Asphalt",
    shortName: "Concrete",
    description: "Architectural concrete, brutalist slabs, wet road asphalt, sidewalks, and speckled terrazzo floors.",
    seoTitle: "Free Seamless Concrete & Asphalt PBR Textures (CC0)",
    seoDescription: "Free CC0 concrete, terrazzo and asphalt PBR textures for Blender, Unity & Unreal Engine.",
  },
  {
    slug: "fabric",
    name: "Fabric & Leather",
    shortName: "Fabric",
    description: "Woven linen, indigo denim twill, quilted stitched leather, velvet, wool, canvas, and carbon fiber.",
    seoTitle: "Free Seamless Fabric & Leather PBR Textures (CC0)",
    seoDescription: "Free CC0 fabric, leather and carbon fiber PBR textures with micro-weave Normal & Roughness maps.",
  },
  {
    slug: "terrain",
    name: "Terrain & Nature",
    shortName: "Terrain",
    description: "Desert sand ripples, lush forest moss, volcanic basalt, dark soil, alpine snow, gravel, and mud.",
    seoTitle: "Free Seamless Terrain & Nature PBR Textures (CC0)",
    seoDescription: "Download free seamless CC0 terrain PBR textures for game landscapes and 3D environments.",
  },
  {
    slug: "tiles",
    name: "Tiles & Ceramics",
    shortName: "Tiles",
    description: "Glazed subway tiles, hexagonal ceramic mosaics, Moroccan patterns, terrazzo tiles, and checkerboard marble.",
    seoTitle: "Free Seamless Tile & Ceramic PBR Textures (CC0)",
    seoDescription: "Free seamless CC0 ceramic tile PBR materials for interiors, bathrooms, kitchens and architectural renders.",
  },
  {
    slug: "scifi",
    name: "Sci-Fi & Tech",
    shortName: "Sci-Fi",
    description: "PCB circuit boards, hexagonal armor plating, titanium hull grids, neon vents, and acoustic studio foam.",
    seoTitle: "Free Seamless Sci-Fi & Tech PBR Textures (CC0)",
    seoDescription: "Free CC0 sci-fi PBR textures: cyber circuit boards, hex armor panels, acoustic foam and spacecraft hulls.",
  },
  {
    slug: "glass",
    name: "Glass & Crystal",
    shortName: "Glass",
    description: "Frosted architectural glass, glacier ice crystals, stained mosaic shards, obsidian, and translucent resin.",
    seoTitle: "Free Seamless Glass & Ice Crystal PBR Textures (CC0)",
    seoDescription: "Free CC0 frosted glass, crystal, glacier ice and obsidian PBR texture packs with smooth normal relief.",
  },
  {
    slug: "plaster",
    name: "Plaster & Stucco",
    shortName: "Plaster",
    description: "Venetian lime plaster, Mediterranean stucco, clay adobe walls, chalkboards, and textured drywall.",
    seoTitle: "Free Seamless Plaster & Stucco PBR Textures (CC0)",
    seoDescription: "Free CC0 architectural plaster, stucco, limewash and clay wall PBR textures in 1K & 2K.",
  },
  {
    slug: "plastic",
    name: "Plastic & Rubber",
    shortName: "Plastic",
    description: "Molded ABS polymer, perforated gym rubber, diamond grip silicone, yoga foam, and industrial vinyl.",
    seoTitle: "Free Seamless Plastic & Rubber PBR Textures (CC0)",
    seoDescription: "Free CC0 plastic, molded rubber, silicone and foam PBR textures for product design and props.",
  },
  {
    slug: "paper",
    name: "Paper & Cork",
    shortName: "Paper",
    description: "Corrugated shipping cardboard, natural cork boards, handmade cotton paper, parchment, and kraft fibers.",
    seoTitle: "Free Seamless Paper, Cardboard & Cork PBR Textures (CC0)",
    seoDescription: "Free CC0 corrugated cardboard, natural cork, parchment and textured paper PBR materials.",
  },
];

type Blueprint = [
  slug: string,
  name: string,
  category: MaterialCategorySlug,
  pattern: PatternKind,
  base: [number, number, number],
  sec: [number, number, number],
  rMin: number,
  rMax: number,
  metal: number,
  normal: number,
  ior: number,
  size: string,
  summary: string,
  accent?: [number, number, number]
];

const BLUEPRINTS: readonly Blueprint[] = [
  // ================= WOOD (20) =================
  ["white-oak-parquet", "White Oak Parquet", "wood", "wood-parquet", [188, 146, 98], [138, 98, 58], 0.34, 0.62, 0, 2.2, 1.5, "2.0 m × 2.0 m", "Classic parquet oak blocks with fine wood grain and satin finish."],
  ["walnut-floor-planks", "Walnut Floor Planks", "wood", "wood-plank", [94, 62, 42], [56, 35, 22], 0.32, 0.58, 0, 2.4, 1.5, "2.0 m × 2.0 m", "Rich dark American walnut planks with tight tongue-and-groove joints."],
  ["weathered-barn-wood", "Weathered Barn Wood", "wood", "wood-plank", [132, 122, 110], [78, 69, 60], 0.68, 0.94, 0, 3.4, 1.5, "2.0 m × 2.0 m", "Sun-bleached rustic exterior timber planks with deep splits."],
  ["charred-shou-sugi-ban", "Charred Shou Sugi Ban", "wood", "wood-plank", [44, 42, 40], [20, 19, 18], 0.55, 0.9, 0, 3.1, 1.5, "2.0 m × 2.0 m", "Japanese scorched cedar cladding with matte carbonized grain."],
  ["natural-bamboo-slats", "Natural Bamboo Slats", "wood", "wood-parquet", [204, 170, 102], [152, 118, 60], 0.36, 0.66, 0, 2.3, 1.5, "1.5 m × 1.5 m", "Golden architectural bamboo paneling with crisp slat bevels."],
  ["scandinavian-ash-floor", "Scandinavian Ash Floor", "wood", "wood-plank", [222, 206, 178], [186, 168, 140], 0.35, 0.62, 0, 2.0, 1.5, "2.0 m × 2.0 m", "Pale Nordic ash wood flooring with soft natural grain."],
  ["smoked-oak-herringbone", "Smoked Oak Parquet", "wood", "wood-parquet", [102, 82, 66], [62, 48, 38], 0.36, 0.65, 0, 2.3, 1.5, "2.0 m × 2.0 m", "Fumed dark brown oak parquet with subtle bevel highlights."],
  ["red-cherry-cabinetry", "Red Cherry Veneer", "wood", "wood-plank", [156, 82, 54], [104, 48, 30], 0.25, 0.48, 0, 1.9, 1.52, "1.5 m × 1.5 m", "Warm polished cherry hardwood planks for fine furniture."],
  ["teak-marine-decking", "Teak Marine Decking", "wood", "wood-plank", [162, 118, 72], [44, 40, 36], 0.45, 0.72, 0, 2.6, 1.5, "2.0 m × 2.0 m", "Weather-resistant yacht teak planking with dark caulked seams."],
  ["golden-maple-gym-floor", "Golden Maple Court", "wood", "wood-parquet", [214, 178, 122], [174, 134, 82], 0.18, 0.36, 0, 1.6, 1.54, "2.0 m × 2.0 m", "Glossy lacquered maple hardwood flooring for halls and courts."],
  ["dark-wenge-slats", "Dark Wenge Timber", "wood", "wood-plank", [58, 44, 38], [30, 22, 18], 0.4, 0.68, 0, 2.5, 1.5, "2.0 m × 2.0 m", "Exotic espresso-toned tropical hardwood with linear grain."],
  ["pine-crate-planks", "Raw Pine Crate Wood", "wood", "wood-plank", [212, 182, 134], [164, 132, 88], 0.62, 0.88, 0, 2.8, 1.5, "1.8 m × 1.8 m", "Unfinished softwood pine boards suited for crates and pallets."],
  ["driftwood-coastal-planks", "Coastal Driftwood", "wood", "wood-plank", [168, 162, 152], [116, 110, 102], 0.72, 0.95, 0, 3.2, 1.5, "2.0 m × 2.0 m", "Salt-washed pale grey timber weathered by ocean air."],
  ["mahogany-library-panel", "Mahogany Library Wood", "wood", "wood-parquet", [116, 52, 38], [72, 30, 20], 0.22, 0.44, 0, 2.0, 1.53, "1.6 m × 1.6 m", "Deep reddish-brown satin mahogany paneling."],
  ["natural-cork-wall", "Natural Cork Wall", "wood", "cork", [176, 132, 88], [116, 78, 44], 0.72, 0.94, 0, 3.1, 1.48, "1.0 m × 1.0 m", "Porous acoustic cork granules with warm amber variation."],
  ["smoked-cork-tiles", "Smoked Cork Tiles", "wood", "cork", [98, 72, 52], [58, 42, 30], 0.68, 0.92, 0, 3.0, 1.48, "1.0 m × 1.0 m", "Roasted dark acoustic cork insulation tiles."],
  ["cedar-sauna-slats", "Aromatic Cedar Slats", "wood", "wood-plank", [184, 114, 72], [134, 76, 44], 0.48, 0.76, 0, 2.4, 1.5, "1.8 m × 1.8 m", "Warm red cedar slats for saunas and outdoor pergolas."],
  ["ebony-architectural-wood", "Ebony Stained Wood", "wood", "wood-parquet", [38, 36, 38], [18, 18, 20], 0.3, 0.56, 0, 2.2, 1.52, "1.5 m × 1.5 m", "Jet-black satin-stained wood parquet for modern interiors."],
  ["birch-plywood-sheet", "Baltic Birch Plywood", "wood", "wood-plank", [226, 208, 174], [192, 170, 134], 0.45, 0.7, 0, 1.8, 1.5, "2.0 m × 2.0 m", "Smooth pale birch veneer boards for studio furniture."],
  ["olivewood-parquet", "Olivewood Parquet", "wood", "wood-parquet", [168, 132, 82], [108, 78, 44], 0.32, 0.58, 0, 2.3, 1.5, "1.8 m × 1.8 m", "Rich golden-brown Mediterranean olivewood blocks."],

  // ================= STONE & BRICK (20) =================
  ["red-clay-brick-wall", "Red Clay Brick Wall", "stone", "brick", [162, 74, 52], [198, 190, 178], 0.72, 0.96, 0, 3.8, 1.5, "2.4 m × 2.4 m", "Running-bond red clay bricks with lime mortar joints.", [122, 54, 40]],
  ["whitewashed-loft-brick", "Whitewashed Loft Brick", "stone", "brick", [224, 220, 214], [188, 182, 174], 0.68, 0.92, 0, 3.4, 1.5, "2.4 m × 2.4 m", "Painted industrial loft brickwork with soft plaster wear.", [194, 178, 166]],
  ["european-cobblestone", "European Cobblestone", "stone", "cobble", [124, 126, 128], [62, 58, 54], 0.45, 0.88, 0, 4.2, 1.54, "2.0 m × 2.0 m", "Worn rounded granite street cobbles with dark soil seams.", [152, 146, 138]],
  ["carrara-veined-marble", "Carrara Veined Marble", "stone", "marble", [238, 238, 236], [132, 136, 142], 0.12, 0.3, 0, 1.0, 1.49, "2.0 m × 2.0 m", "Polished Italian white marble slab with soft mineral veins."],
  ["dark-slate-shingles", "Dark Slate Shingles", "stone", "slate", [72, 78, 86], [44, 48, 54], 0.5, 0.82, 0, 3.3, 1.54, "2.0 m × 2.0 m", "Cleaved charcoal slate stone roof and facade tiles."],
  ["nero-marquina-marble", "Nero Marquina Marble", "stone", "marble", [26, 28, 30], [218, 216, 210], 0.1, 0.28, 0, 1.0, 1.5, "2.0 m × 2.0 m", "Deep black luxury marble cut by crisp white calcite veins."],
  ["emerald-jade-marble", "Emerald Verde Marble", "stone", "marble", [34, 72, 56], [148, 178, 156], 0.12, 0.32, 0, 1.1, 1.52, "2.0 m × 2.0 m", "Rich forest green serpentine marble with pale streaks."],
  ["sandstone-ashlar-brick", "Sandstone Masonry", "stone", "brick", [204, 176, 136], [164, 142, 112], 0.72, 0.95, 0, 3.6, 1.52, "2.4 m × 2.4 m", "Warm cut sandstone wall blocks with recessed mortar.", [174, 144, 106]],
  ["charcoal-london-brick", "Charcoal Brick Wall", "stone", "brick", [58, 56, 58], [118, 116, 114], 0.72, 0.94, 0, 3.7, 1.5, "2.4 m × 2.4 m", "Dark smoked kiln bricks with grey cement mortar.", [38, 36, 38]],
  ["tan-roman-brick", "Tan Roman Brick", "stone", "brick", [186, 144, 108], [208, 198, 182], 0.7, 0.94, 0, 3.5, 1.5, "2.4 m × 2.4 m", "Warm buff architectural bricks with pale mortar lines.", [148, 112, 82]],
  ["medieval-castle-stone", "Castle Flagstone", "stone", "cobble", [112, 108, 102], [48, 44, 40], 0.62, 0.94, 0, 4.4, 1.54, "2.5 m × 2.5 m", "Heavy weathered fortress masonry with deep crevices.", [84, 80, 74]],
  ["river-pebble-bed", "River Pebble Bed", "stone", "cobble", [138, 128, 118], [76, 68, 60], 0.3, 0.74, 0, 3.8, 1.52, "1.5 m × 1.5 m", "Smooth water-polished stream stones in damp gravel.", [166, 152, 134]],
  ["travertine-limestone", "Travertine Stone", "stone", "slate", [214, 196, 168], [176, 156, 128], 0.52, 0.82, 0, 2.7, 1.52, "2.0 m × 2.0 m", "Warm porous cream travertine stone slabs."],
  ["rosa-portogallo-marble", "Rose Quartz Marble", "stone", "marble", [222, 188, 182], [146, 112, 110], 0.14, 0.34, 0, 1.0, 1.5, "2.0 m × 2.0 m", "Soft blush-pink marble with subtle smoky mineral veins."],
  ["blue-quartzite-slate", "Blue Quartzite Slate", "stone", "slate", [88, 104, 122], [52, 64, 78], 0.45, 0.78, 0, 3.1, 1.54, "2.0 m × 2.0 m", "Cool blue-grey architectural slate stone cladding."],
  ["terracotta-brick-arch", "Aged Terracotta Brick", "stone", "brick", [156, 86, 64], [142, 134, 122], 0.76, 0.98, 0, 3.9, 1.5, "2.4 m × 2.4 m", "Weathered antique clay bricks with rough surface pitting.", [114, 62, 46]],
  ["calacatta-gold-marble", "Calacatta Gold Marble", "stone", "marble", [244, 240, 234], [184, 152, 92], 0.1, 0.28, 0, 0.9, 1.5, "2.0 m × 2.0 m", "Crisp ivory marble with warm gold mineral veining."],
  ["mossy-garden-cobble", "Mossy Garden Cobble", "stone", "cobble", [114, 118, 112], [68, 86, 48], 0.56, 0.92, 0, 4.0, 1.52, "2.0 m × 2.0 m", "Shaded courtyard cobbles with moss growing in joints.", [92, 106, 78]],
  ["granite-curbstone", "Grey Granite Slab", "stone", "asphalt", [148, 150, 154], [96, 98, 102], 0.4, 0.72, 0, 2.4, 1.54, "1.5 m × 1.5 m", "Speckled salt-and-pepper honed architectural granite."],
  ["pink-granite-block", "Rose Granite Block", "stone", "asphalt", [176, 134, 126], [108, 78, 76], 0.42, 0.74, 0, 2.5, 1.54, "1.5 m × 1.5 m", "Coarse crystalline pink feldspar granite."],

  // ================= METAL & ALLOYS (20) =================
  ["brushed-stainless-steel", "Brushed Stainless Steel", "metal", "brushed-metal", [208, 212, 216], [164, 170, 176], 0.22, 0.42, 0.96, 1.6, 2.5, "1.0 m × 1.0 m", "Fine directional machined stainless steel sheet."],
  ["hammered-aged-copper", "Hammered Aged Copper", "metal", "hammered-metal", [212, 128, 92], [112, 134, 118], 0.24, 0.56, 0.94, 2.8, 2.4, "1.0 m × 1.0 m", "Hand-forged copper with dimpled hammer marks and patina."],
  ["corroded-rusted-iron", "Corroded Rusted Iron", "metal", "rusted-metal", [148, 72, 42], [74, 76, 80], 0.42, 0.92, 0.45, 3.4, 2.0, "1.5 m × 1.5 m", "Weathered iron plate eaten by flaking orange rust.", [188, 102, 54]],
  ["diamond-tread-plate", "Diamond Tread Plate", "metal", "diamond-plate", [188, 194, 200], [132, 138, 146], 0.26, 0.5, 0.95, 3.6, 2.4, "1.0 m × 1.0 m", "Raised anti-slip aluminum checker tread plate."],
  ["anodized-brushed-gold", "Anodized Brushed Gold", "metal", "brushed-metal", [232, 188, 96], [186, 142, 62], 0.2, 0.38, 0.98, 1.4, 2.5, "1.0 m × 1.0 m", "Warm satin champagne gold alloy with fine streaks."],
  ["gunmetal-brushed-titanium", "Brushed Gunmetal", "metal", "brushed-metal", [92, 96, 104], [58, 62, 68], 0.24, 0.46, 0.95, 1.7, 2.4, "1.0 m × 1.0 m", "Dark tactical titanium-steel brushed metal finish."],
  ["antique-forged-bronze", "Forged Antique Bronze", "metal", "hammered-metal", [162, 124, 74], [92, 72, 44], 0.28, 0.58, 0.92, 2.7, 2.3, "1.0 m × 1.0 m", "Artisanal dark bronze sheet with hammered texture."],
  ["corten-weathering-steel", "Corten Weathering Steel", "metal", "rusted-metal", [168, 84, 46], [96, 52, 34], 0.56, 0.9, 0.35, 3.0, 1.9, "2.0 m × 2.0 m", "Architectural oxidized corten steel facade cladding.", [196, 104, 58]],
  ["rose-gold-satin", "Brushed Rose Gold", "metal", "brushed-metal", [228, 168, 152], [184, 124, 108], 0.18, 0.36, 0.98, 1.4, 2.5, "1.0 m × 1.0 m", "Warm satin rose-gold hardware metal."],
  ["oxidized-verdigris-copper", "Verdigris Copper Patina", "metal", "rusted-metal", [88, 158, 138], [156, 98, 68], 0.48, 0.86, 0.55, 2.9, 2.1, "1.5 m × 1.5 m", "Turquoise copper carbonate patina over bare copper.", [116, 188, 162]],
  ["black-diamond-plate", "Black Steel Tread Plate", "metal", "diamond-plate", [52, 54, 58], [26, 28, 32], 0.32, 0.58, 0.9, 3.6, 2.3, "1.0 m × 1.0 m", "Powder-coated dark industrial steel checker floor."],
  ["cast-iron-skillet", "Cast Iron Rough", "metal", "concrete", [48, 50, 54], [30, 32, 34], 0.48, 0.78, 0.86, 2.9, 2.2, "0.8 m × 0.8 m", "Sand-cast matte dark iron with micro-pitted grain."],
  ["brushed-chrome-mirror", "Satin Chrome Alloy", "metal", "brushed-metal", [232, 236, 240], [202, 206, 212], 0.1, 0.24, 0.99, 1.1, 2.6, "1.0 m × 1.0 m", "Ultra-clean reflective brushed chromium finish."],
  ["hammered-silver-foil", "Hammered Sterling Silver", "metal", "hammered-metal", [226, 228, 232], [176, 180, 188], 0.16, 0.38, 0.98, 2.4, 2.5, "0.8 m × 0.8 m", "Hand-planished reflective silver sheet."],
  ["galvanized-zinc-sheet", "Galvanized Zinc", "metal", "frosted-crystal", [182, 188, 194], [134, 140, 148], 0.26, 0.54, 0.94, 1.9, 2.4, "1.5 m × 1.5 m", "Crystalline spangle pattern on zinc-coated steel."],
  ["cobalt-anodized-alu", "Anodized Cobalt Metal", "metal", "brushed-metal", [48, 86, 152], [32, 58, 108], 0.22, 0.42, 0.92, 1.5, 2.3, "1.0 m × 1.0 m", "Deep blue anodized aluminum casing finish."],
  ["emerald-anodized-alu", "Anodized Emerald Metal", "metal", "brushed-metal", [42, 118, 88], [26, 82, 58], 0.22, 0.42, 0.92, 1.5, 2.3, "1.0 m × 1.0 m", "Satin forest-green anodized aluminum shell."],
  ["crimson-anodized-alu", "Anodized Crimson Metal", "metal", "brushed-metal", [162, 42, 48], [112, 24, 28], 0.22, 0.42, 0.92, 1.5, 2.3, "1.0 m × 1.0 m", "Rich red anodized metal for electronics and trims."],
  ["corrugated-tin-roof", "Corrugated Galvanized Tin", "metal", "corrugated", [168, 174, 180], [112, 118, 124], 0.34, 0.62, 0.9, 3.8, 2.3, "2.0 m × 2.0 m", "Wavy corrugated sheet metal siding and roofing."],
  ["rusted-corrugated-iron", "Rusted Corrugated Iron", "metal", "corrugated", [148, 78, 48], [76, 52, 42], 0.58, 0.92, 0.5, 3.9, 2.0, "2.0 m × 2.0 m", "Aged oxidized corrugated warehouse roofing."],

  // ================= CONCRETE & ASPHALT (18) =================
  ["raw-architectural-concrete", "Raw Architectural Concrete", "concrete", "concrete", [164, 166, 164], [126, 128, 126], 0.68, 0.92, 0, 2.2, 1.5, "2.5 m × 2.5 m", "Poured brutalist concrete with subtle air pockets."],
  ["venetian-terrazzo-floor", "Venetian Terrazzo Floor", "concrete", "terrazzo", [228, 224, 216], [186, 128, 98], 0.16, 0.38, 0, 1.2, 1.52, "1.5 m × 1.5 m", "Polished cream cement speckled with marble aggregate chips.", [84, 96, 108]],
  ["city-road-asphalt", "City Road Asphalt", "concrete", "asphalt", [58, 60, 64], [36, 38, 42], 0.64, 0.95, 0, 3.5, 1.5, "2.0 m × 2.0 m", "Coarse dark tarmac aggregate for urban street scenes."],
  ["dark-charcoal-concrete", "Dark Charcoal Concrete", "concrete", "concrete", [74, 76, 80], [48, 50, 54], 0.65, 0.9, 0, 2.4, 1.5, "2.5 m × 2.5 m", "Moody dark poured concrete for modern galleries."],
  ["polished-microcement", "Polished Microcement", "concrete", "concrete", [198, 196, 192], [172, 170, 166], 0.24, 0.46, 0, 1.1, 1.5, "2.5 m × 2.5 m", "Smooth troweled seamless microcement floor."],
  ["charcoal-terrazzo", "Charcoal Terrazzo", "concrete", "terrazzo", [54, 56, 60], [214, 212, 206], 0.18, 0.4, 0, 1.2, 1.52, "1.5 m × 1.5 m", "Black cement terrazzo inlaid with white and ochre chips.", [188, 146, 88]],
  ["pastel-sage-terrazzo", "Sage Green Terrazzo", "concrete", "terrazzo", [212, 222, 212], [68, 102, 82], 0.18, 0.4, 0, 1.2, 1.52, "1.5 m × 1.5 m", "Soft mint cement terrazzo speckled with dark green chips.", [238, 232, 220]],
  ["wet-night-asphalt", "Wet Street Asphalt", "concrete", "asphalt", [42, 44, 48], [22, 24, 28], 0.12, 0.48, 0, 3.2, 1.48, "2.0 m × 2.0 m", "Rain-slicked reflective road tarmac with fine aggregate."],
  ["sidewalk-concrete-slab", "Sidewalk Concrete", "concrete", "concrete", [186, 184, 178], [148, 146, 140], 0.74, 0.96, 0, 2.6, 1.5, "2.5 m × 2.5 m", "Broom-finished exterior concrete pavement."],
  ["exposed-aggregate-concrete", "Exposed Aggregate", "concrete", "asphalt", [162, 154, 142], [108, 100, 90], 0.66, 0.94, 0, 3.6, 1.52, "2.0 m × 2.0 m", "Washed concrete exposing dense river pebbles."],
  ["industrial-warehouse-floor", "Warehouse Sealed Slab", "concrete", "concrete", [122, 124, 126], [88, 90, 94], 0.28, 0.56, 0, 1.8, 1.5, "3.0 m × 3.0 m", "Epoxy-sealed worn concrete factory flooring."],
  ["warm-sand-concrete", "Warm Sand Concrete", "concrete", "concrete", [198, 184, 162], [162, 148, 126], 0.68, 0.92, 0, 2.3, 1.5, "2.5 m × 2.5 m", "Desert-toned architectural concrete facade."],
  ["blue-grey-terrazzo", "Nordic Blue Terrazzo", "concrete", "terrazzo", [214, 220, 226], [74, 96, 122], 0.18, 0.4, 0, 1.2, 1.52, "1.5 m × 1.5 m", "Cool light grey terrazzo with slate blue stone chips.", [146, 152, 158]],
  ["cracked-tarmac-runway", "Aged Runway Tarmac", "concrete", "asphalt", [84, 86, 88], [52, 54, 56], 0.72, 0.96, 0, 3.6, 1.5, "3.0 m × 3.0 m", "Sun-faded asphalt runway surface with coarse grit."],
  ["precast-concrete-blocks", "Precast Concrete Blocks", "concrete", "brick", [158, 160, 162], [102, 104, 106], 0.66, 0.9, 0, 3.2, 1.5, "2.4 m × 2.4 m", "Interlocking grey concrete masonry cinder blocks.", [132, 134, 136]],
  ["terracotta-terrazzo", "Terracotta Terrazzo", "concrete", "terrazzo", [218, 198, 186], [168, 86, 58], 0.2, 0.42, 0, 1.3, 1.52, "1.5 m × 1.5 m", "Warm blush concrete speckled with clay and cream chips.", [242, 236, 228]],
  ["board-formed-concrete", "Board-Formed Concrete", "concrete", "wood-plank", [154, 156, 154], [116, 118, 116], 0.66, 0.92, 0, 2.8, 1.5, "2.4 m × 2.4 m", "Architectural concrete cast against timber planks."],
  ["mortar-cement-bed", "Raw Cement Screed", "concrete", "concrete", [138, 140, 138], [104, 106, 104], 0.76, 0.97, 0, 2.8, 1.5, "2.0 m × 2.0 m", "Coarse unfinished screed mortar surface."],

  // ================= FABRIC & LEATHER (18) =================
  ["natural-woven-linen", "Natural Woven Linen", "fabric", "weave", [212, 202, 184], [176, 164, 146], 0.78, 0.96, 0, 2.5, 1.46, "0.5 m × 0.5 m", "Crisp criss-cross organic flax linen upholstery weave."],
  ["indigo-denim-twill", "Indigo Denim Twill", "fabric", "weave", [52, 74, 114], [176, 186, 202], 0.76, 0.95, 0, 2.4, 1.46, "0.4 m × 0.4 m", "Classic diagonal indigo-dyed cotton denim weave."],
  ["quilted-cognac-leather", "Quilted Cognac Leather", "fabric", "quilted-leather", [138, 74, 42], [84, 42, 22], 0.34, 0.68, 0, 3.6, 1.48, "0.8 m × 0.8 m", "Diamond-tufted cognac leather with padded cushions."],
  ["glossy-carbon-fiber", "Glossy Carbon Fiber", "fabric", "carbon-fiber", [46, 48, 52], [20, 22, 26], 0.16, 0.42, 0.25, 2.1, 1.55, "0.3 m × 0.3 m", "2×2 twill aerospace carbon fiber weave under clear-coat."],
  ["olive-canvas-burlap", "Olive Canvas Burlap", "fabric", "weave", [108, 114, 84], [78, 82, 58], 0.8, 0.98, 0, 2.8, 1.46, "0.5 m × 0.5 m", "Heavy military-grade woven olive cotton duck canvas."],
  ["quilted-black-leather", "Quilted Black Leather", "fabric", "quilted-leather", [38, 38, 42], [16, 16, 18], 0.3, 0.62, 0, 3.6, 1.48, "0.8 m × 0.8 m", "Luxury tufted black automotive interior leather."],
  ["charcoal-wool-suiting", "Charcoal Wool Fabric", "fabric", "weave", [64, 66, 70], [42, 44, 48], 0.82, 0.98, 0, 2.6, 1.46, "0.4 m × 0.4 m", "Soft matte tailored charcoal merino wool cloth."],
  ["crimson-velvet-tuft", "Crimson Quilted Velvet", "fabric", "quilted-leather", [122, 26, 36], [68, 12, 18], 0.56, 0.88, 0, 3.4, 1.46, "0.8 m × 0.8 m", "Deep theatrical red tufted velvet upholstery."],
  ["cream-boucle-fabric", "Cream Boucle Cloth", "fabric", "weave", [234, 228, 218], [202, 194, 182], 0.84, 0.99, 0, 2.9, 1.46, "0.5 m × 0.5 m", "Cozy textured off-white boucle sofa weave."],
  ["jute-hessian-sack", "Jute Hessian Burlap", "fabric", "weave", [168, 138, 96], [116, 92, 58], 0.84, 0.99, 0, 3.2, 1.46, "0.6 m × 0.6 m", "Coarse natural golden jute burlap sacking."],
  ["matte-carbon-weave", "Matte Forged Carbon", "fabric", "carbon-fiber", [36, 38, 42], [18, 18, 20], 0.42, 0.68, 0.2, 2.2, 1.54, "0.3 m × 0.3 m", "Satin-matte motorsport carbon composite weave."],
  ["navy-cotton-canvas", "Navy Sailcloth Canvas", "fabric", "weave", [36, 52, 82], [22, 34, 56], 0.78, 0.96, 0, 2.5, 1.46, "0.5 m × 0.5 m", "Tight marine-grade dark navy woven cotton."],
  ["tan-suede-leather", "Warm Tan Suede", "fabric", "concrete", [176, 128, 86], [144, 100, 62], 0.82, 0.98, 0, 1.9, 1.46, "0.6 m × 0.6 m", "Velvety brushed calfskin suede leather."],
  ["white-quilted-fabric", "Ivory Quilted Fabric", "fabric", "quilted-leather", [236, 232, 226], [198, 192, 184], 0.58, 0.86, 0, 3.3, 1.46, "0.8 m × 0.8 m", "Padded ivory stitched mattress and headboard fabric."],
  ["terracotta-linen", "Terracotta Linen", "fabric", "weave", [178, 92, 68], [138, 68, 48], 0.78, 0.96, 0, 2.5, 1.46, "0.5 m × 0.5 m", "Earthy rust-orange washed Belgian linen."],
  ["emerald-tweed-cloth", "Emerald Tweed Weave", "fabric", "weave", [42, 88, 68], [26, 58, 44], 0.8, 0.97, 0, 2.7, 1.46, "0.4 m × 0.4 m", "Classic textured British forest-green wool tweed."],
  ["kevlar-aramid-weave", "Yellow Kevlar Weave", "fabric", "carbon-fiber", [198, 166, 62], [128, 104, 34], 0.36, 0.62, 0.05, 2.3, 1.5, "0.3 m × 0.3 m", "High-strength golden aramid fiber protective weave."],
  ["dark-brown-leather", "Full-Grain Dark Leather", "fabric", "cork", [74, 48, 34], [48, 30, 20], 0.36, 0.64, 0, 2.2, 1.48, "0.7 m × 0.7 m", "Supple pebbled dark brown hide leather."],

  // ================= TERRAIN & NATURE (18) =================
  ["desert-sand-ripples", "Desert Sand Ripples", "terrain", "sand-ripples", [214, 182, 132], [176, 142, 94], 0.72, 0.94, 0, 2.9, 1.5, "3.0 m × 3.0 m", "Wind-swept golden Sahara sand dunes with ripple crests."],
  ["forest-moss-ground", "Forest Moss Ground", "terrain", "moss-soil", [78, 116, 52], [64, 48, 36], 0.78, 0.98, 0, 3.4, 1.48, "2.0 m × 2.0 m", "Velvety emerald moss patches over dark woodland soil.", [108, 146, 68]],
  ["volcanic-basalt-rock", "Volcanic Basalt Rock", "terrain", "basalt", [68, 70, 74], [38, 40, 44], 0.62, 0.92, 0, 4.0, 1.55, "3.0 m × 3.0 m", "Fractured dark igneous volcanic cliff rock."],
  ["alpine-powder-snow", "Alpine Powder Snow", "terrain", "snow", [238, 244, 250], [204, 218, 234], 0.45, 0.78, 0, 1.8, 1.31, "3.0 m × 3.0 m", "Fresh wind-drifted mountain snow with crystalline sparkle."],
  ["red-martian-sand", "Red Martian Sand", "terrain", "sand-ripples", [176, 88, 56], [128, 58, 36], 0.74, 0.95, 0, 3.0, 1.5, "3.0 m × 3.0 m", "Rust-red iron-rich planetary dune ripples."],
  ["white-beach-sand", "Tropical Beach Sand", "terrain", "sand-ripples", [232, 222, 202], [202, 188, 164], 0.7, 0.92, 0, 2.5, 1.5, "2.5 m × 2.5 m", "Fine coral-white coastal sand ripples."],
  ["wet-muddy-soil", "Wet Woodland Mud", "terrain", "moss-soil", [68, 52, 40], [38, 28, 22], 0.24, 0.78, 0, 3.2, 1.45, "2.0 m × 2.0 m", "Damp dark earth mud with glossy moisture pockets.", [88, 68, 52]],
  ["dry-cracked-clay", "Dry Cracked Desert", "terrain", "basalt", [186, 152, 114], [118, 92, 64], 0.76, 0.96, 0, 3.8, 1.5, "3.0 m × 3.0 m", "Sun-baked polygonal cracked lakebed clay."],
  ["autumn-leaf-loam", "Autumn Forest Floor", "terrain", "moss-soil", [138, 78, 44], [62, 46, 36], 0.74, 0.96, 0, 3.3, 1.48, "2.0 m × 2.0 m", "Warm russet soil blended with fallen autumn tone.", [172, 108, 52]],
  ["limestone-cliff-face", "Limestone Cliff Rock", "terrain", "basalt", [198, 192, 180], [144, 138, 128], 0.66, 0.94, 0, 3.9, 1.54, "3.0 m × 3.0 m", "Stratified pale grey cliff stone fractures."],
  ["red-canyon-rock", "Red Canyon Sandstone", "terrain", "basalt", [178, 98, 68], [118, 58, 38], 0.68, 0.94, 0, 3.8, 1.52, "3.0 m × 3.0 m", "Eroded desert canyon rock formations."],
  ["arctic-wind-snow", "Arctic Wind-Packed Snow", "terrain", "sand-ripples", [228, 236, 246], [188, 204, 224], 0.42, 0.74, 0, 2.4, 1.31, "3.0 m × 3.0 m", "Sculpted glacial snow drifts and sastrugi."],
  ["black-volcanic-sand", "Black Volcanic Sand", "terrain", "sand-ripples", [44, 46, 50], [24, 26, 28], 0.62, 0.9, 0, 2.8, 1.52, "2.5 m × 2.5 m", "Icelandic dark basaltic coastal beach sand."],
  ["lush-clover-meadow", "Lush Meadow Ground", "terrain", "moss-soil", [68, 124, 46], [52, 88, 36], 0.76, 0.96, 0, 3.1, 1.48, "2.0 m × 2.0 m", "Dense bright green spring grass and clover ground.", [94, 152, 62]],
  ["coarse-driveway-gravel", "Driveway Crushed Gravel", "terrain", "asphalt", [148, 146, 142], [94, 92, 88], 0.7, 0.95, 0, 3.8, 1.52, "2.0 m × 2.0 m", "Angular crushed stone gravel for paths and tracks."],
  ["volcanic-magma-crust", "Cooled Lava Crust", "terrain", "basalt", [46, 42, 42], [184, 62, 24], 0.45, 0.88, 0, 4.2, 1.55, "2.5 m × 2.5 m", "Dark basaltic lava crust with warm ember fissures."],
  ["peat-bog-earth", "Rich Garden Soil", "terrain", "cork", [68, 50, 38], [40, 28, 20], 0.78, 0.98, 0, 3.5, 1.48, "1.5 m × 1.5 m", "Dark organic potting soil and compost."],
  ["moon-regolith-dust", "Lunar Regolith Dust", "terrain", "concrete", [132, 134, 138], [94, 96, 100], 0.84, 0.99, 0, 3.0, 1.5, "3.0 m × 3.0 m", "Fine cratered grey lunar surface dust."],

  // ================= TILES & CERAMICS (18) =================
  ["hexagonal-ceramic-mosaic", "Hexagonal Ceramic Mosaic", "tiles", "hex-tile", [232, 234, 236], [168, 172, 176], 0.2, 0.72, 0, 3.1, 1.52, "1.0 m × 1.0 m", "Matte-satin porcelain hexagon tiles with crisp grout.", [206, 214, 222]],
  ["emerald-subway-tiles", "Emerald Subway Tiles", "tiles", "subway-tile", [28, 96, 78], [224, 226, 224], 0.1, 0.65, 0, 3.0, 1.54, "1.2 m × 1.2 m", "Glazed emerald ceramic subway tiles with white grout.", [42, 122, 98]],
  ["classic-checkerboard-marble", "Checkerboard Marble Tile", "tiles", "checker-tile", [236, 236, 234], [34, 36, 38], 0.14, 0.42, 0, 2.0, 1.5, "1.6 m × 1.6 m", "Alternating black and white veined floor marble tiles.", [152, 152, 150]],
  ["terracotta-hex-pavers", "Terracotta Hex Pavers", "tiles", "hex-tile", [184, 98, 66], [192, 182, 164], 0.56, 0.88, 0, 3.2, 1.5, "1.2 m × 1.2 m", "Earthy unglazed clay hexagon patio pavers.", [154, 78, 52]],
  ["glossy-white-subway", "White Subway Tile", "tiles", "subway-tile", [242, 242, 240], [182, 184, 186], 0.1, 0.62, 0, 2.9, 1.52, "1.2 m × 1.2 m", "Classic glossy white ceramic kitchen backsplash tiles.", [226, 228, 230]],
  ["matte-black-hex-tile", "Matte Black Hex Tile", "tiles", "hex-tile", [36, 38, 42], [72, 74, 78], 0.4, 0.82, 0, 3.1, 1.52, "1.0 m × 1.0 m", "Modern architectural charcoal-black honeycomb tiles.", [48, 50, 56]],
  ["cobalt-zellige-tile", "Cobalt Ceramic Tile", "tiles", "subway-tile", [32, 74, 138], [224, 222, 216], 0.12, 0.64, 0, 3.2, 1.54, "1.2 m × 1.2 m", "Handcrafted glossy deep blue Moroccan zellige tiles.", [52, 102, 174]],
  ["blush-pink-subway", "Blush Ceramic Subway", "tiles", "subway-tile", [224, 184, 182], [228, 224, 220], 0.14, 0.66, 0, 2.9, 1.52, "1.2 m × 1.2 m", "Soft pastel rose glazed wall tiles.", [204, 158, 156]],
  ["sage-hex-bathroom", "Sage Porcelain Hex", "tiles", "hex-tile", [156, 178, 162], [218, 220, 216], 0.22, 0.72, 0, 3.0, 1.52, "1.0 m × 1.0 m", "Calming sage green satin bathroom mosaic tiles.", [132, 154, 138]],
  ["black-subway-gloss", "Obsidian Subway Tile", "tiles", "subway-tile", [28, 30, 34], [96, 98, 102], 0.1, 0.6, 0, 3.0, 1.54, "1.2 m × 1.2 m", "Glossy jet-black glazed rectangular wall tiles.", [44, 46, 52]],
  ["cream-limestone-checker", "Sand & Slate Checker", "tiles", "checker-tile", [222, 206, 182], [78, 84, 92], 0.34, 0.64, 0, 2.4, 1.52, "1.6 m × 1.6 m", "Honed limestone and dark slate checkerboard floor.", [148, 142, 132]],
  ["emerald-marble-checker", "Emerald & Ivory Checker", "tiles", "checker-tile", [238, 236, 230], [34, 82, 62], 0.14, 0.4, 0, 2.0, 1.5, "1.6 m × 1.6 m", "Grand hall white and green marble floor grid.", [142, 162, 148]],
  ["pool-aqua-mosaic", "Pool Aqua Mosaic", "tiles", "hex-tile", [64, 174, 198], [222, 236, 240], 0.1, 0.56, 0, 2.9, 1.52, "0.8 m × 0.8 m", "Swimming pool glossy turquoise ceramic mosaic.", [42, 142, 168]],
  ["warm-beige-porcelain", "Warm Travertine Tile", "tiles", "subway-tile", [216, 202, 182], [178, 168, 154], 0.38, 0.74, 0, 2.7, 1.52, "1.5 m × 1.5 m", "Satin stone-look porcelain wall tiling.", [194, 178, 156]],
  ["navy-hex-mosaic", "Deep Navy Hex Mosaic", "tiles", "hex-tile", [32, 48, 84], [198, 204, 212], 0.16, 0.68, 0, 3.1, 1.52, "1.0 m × 1.0 m", "Rich navy porcelain hexagons with light grey grout.", [46, 68, 114]],
  ["gold-accent-mosaic", "Gold & Onyx Hex Tile", "tiles", "hex-tile", [32, 32, 36], [198, 162, 74], 0.18, 0.56, 0.45, 3.0, 1.8, "1.0 m × 1.0 m", "Luxury matte black tiles with metallic brass grout.", [52, 52, 58]],
  ["ochre-ceramic-subway", "Mustard Glazed Tile", "tiles", "subway-tile", [198, 146, 52], [224, 218, 208], 0.14, 0.64, 0, 3.0, 1.54, "1.2 m × 1.2 m", "Mid-century warm ochre glazed ceramic bricks.", [172, 122, 38]],
  ["monochrome-square-tile", "Monochrome Grid Tile", "tiles", "checker-tile", [244, 244, 246], [24, 24, 28], 0.18, 0.48, 0, 2.2, 1.52, "1.2 m × 1.2 m", "Crisp minimalist black and white graphic floor tile.", [132, 132, 136]],

  // ================= SCI-FI & TECH (18) =================
  ["cyber-pcb-circuit", "Cyber PCB Circuit", "scifi", "circuit", [18, 64, 52], [224, 178, 72], 0.22, 0.65, 0.72, 2.9, 1.6, "0.4 m × 0.4 m", "Emerald printed circuit board with raised gold copper traces.", [32, 108, 86]],
  ["hex-titan-armor", "Hex Titan Armor", "scifi", "hex-armor", [68, 74, 84], [26, 30, 36], 0.28, 0.62, 0.84, 3.6, 2.2, "1.0 m × 1.0 m", "Tactical gunmetal hexagonal composite armor plating.", [56, 132, 235]],
  ["studio-acoustic-foam", "Studio Acoustic Foam", "scifi", "acoustic-foam", [44, 46, 50], [26, 28, 30], 0.82, 0.99, 0, 4.2, 1.4, "1.0 m × 1.0 m", "Charcoal wedge soundproofing foam for recording booths."],
  ["cobalt-cyber-hull", "Cobalt Cyber Hull", "scifi", "hex-armor", [36, 62, 108], [18, 26, 44], 0.22, 0.5, 0.88, 3.2, 2.3, "1.0 m × 1.0 m", "Anodized deep blue spacecraft armor paneling.", [96, 165, 250]],
  ["crimson-motherboard-pcb", "Crimson Tech PCB", "scifi", "circuit", [98, 22, 28], [218, 198, 128], 0.22, 0.62, 0.74, 2.9, 1.6, "0.4 m × 0.4 m", "High-performance red solder-mask circuit board.", [138, 34, 42]],
  ["obsidian-stealth-pcb", "Matte Black PCB", "scifi", "circuit", [24, 24, 28], [198, 198, 206], 0.24, 0.66, 0.75, 2.8, 1.6, "0.4 m × 0.4 m", "Sleek matte black circuit board with silver solder traces.", [38, 38, 44]],
  ["white-orbital-armor", "Orbital White Armor", "scifi", "hex-armor", [228, 232, 238], [72, 78, 88], 0.24, 0.52, 0.35, 3.4, 1.65, "1.0 m × 1.0 m", "Clean ceramic-composite space station hull tiles.", [148, 162, 184]],
  ["stealth-carbon-hex", "Stealth Carbon Hex", "scifi", "hex-armor", [32, 34, 38], [14, 16, 18], 0.34, 0.68, 0.55, 3.6, 1.9, "1.0 m × 1.0 m", "Low-reflectance black hexagonal stealth plating.", [64, 68, 76]],
  ["gold-quantum-circuit", "Quantum Gold Circuit", "scifi", "circuit", [22, 36, 68], [238, 192, 82], 0.18, 0.54, 0.8, 3.0, 1.7, "0.4 m × 0.4 m", "Deep sapphire quantum processor board with gold traces.", [36, 58, 108]],
  ["industrial-mecha-grid", "Mecha Tread Grate", "scifi", "diamond-plate", [86, 92, 100], [42, 46, 52], 0.28, 0.54, 0.92, 3.8, 2.3, "1.0 m × 1.0 m", "Heavy futuristic hangar floor metal decking."],
  ["burgundy-studio-foam", "Burgundy Acoustic Foam", "scifi", "acoustic-foam", [112, 34, 46], [62, 16, 24], 0.82, 0.99, 0, 4.2, 1.4, "1.0 m × 1.0 m", "Studio acoustic wedge panels in deep wine red."],
  ["navy-studio-foam", "Navy Acoustic Foam", "scifi", "acoustic-foam", [34, 52, 86], [18, 28, 48], 0.82, 0.99, 0, 4.2, 1.4, "1.0 m × 1.0 m", "Sound-absorbing navy blue polyurethane foam wedges."],
  ["emerald-cyber-hex", "Bio-Tech Hex Panel", "scifi", "hex-armor", [36, 78, 66], [18, 32, 28], 0.26, 0.56, 0.78, 3.4, 2.1, "1.0 m × 1.0 m", "Biotech laboratory green metallic hex armor.", [74, 222, 128]],
  ["scifi-corrugated-bulkhead", "Starship Bulkhead", "scifi", "corrugated", [112, 118, 128], [58, 62, 70], 0.3, 0.58, 0.88, 3.8, 2.3, "1.5 m × 1.5 m", "Ribbed metallic corridor wall paneling."],
  ["neon-amber-hex-hull", "Amber Reactor Armor", "scifi", "hex-armor", [48, 46, 50], [20, 20, 22], 0.28, 0.58, 0.82, 3.5, 2.2, "1.0 m × 1.0 m", "Industrial dark plating with warm amber seam accents.", [245, 158, 11]],
  ["cyber-rubber-floor", "Sci-Fi Studded Floor", "scifi", "dotted-rubber", [42, 46, 52], [22, 24, 28], 0.42, 0.74, 0.2, 3.4, 1.55, "1.0 m × 1.0 m", "Anti-slip modular spaceship walkway matting."],
  ["silver-server-mesh", "Server Rack Vent", "scifi", "dotted-rubber", [168, 174, 182], [28, 30, 34], 0.24, 0.48, 0.92, 3.2, 2.3, "0.6 m × 0.6 m", "Perforated aluminum data-center chassis panel."],
  ["copper-coil-circuit", "Copper Coil Array", "scifi", "circuit", [42, 32, 28], [214, 126, 86], 0.2, 0.58, 0.82, 3.0, 1.9, "0.4 m × 0.4 m", "Dark substrate embedded with dense copper traces.", [64, 48, 42]],

  // ================= GLASS & CRYSTAL (16) =================
  ["frosted-privacy-glass", "Frosted Privacy Glass", "glass", "frosted-crystal", [228, 236, 242], [192, 206, 218], 0.14, 0.44, 0, 1.8, 1.52, "1.0 m × 1.0 m", "Acid-etched frosted architectural glass with crystal facets."],
  ["glacier-blue-ice", "Glacier Blue Ice", "glass", "frosted-crystal", [176, 222, 244], [108, 172, 214], 0.08, 0.34, 0, 2.6, 1.31, "2.0 m × 2.0 m", "Dense glacial ice surface with fractured crystal ridges."],
  ["volcanic-black-obsidian", "Black Obsidian Glass", "glass", "frosted-crystal", [24, 24, 28], [58, 62, 72], 0.06, 0.24, 0.12, 2.2, 1.54, "1.0 m × 1.0 m", "Sharp glossy volcanic glass with conchoidal fractures."],
  ["emerald-crystal-facet", "Emerald Crystal Shards", "glass", "frosted-crystal", [52, 168, 122], [24, 98, 68], 0.08, 0.3, 0.05, 2.8, 1.58, "1.0 m × 1.0 m", "Faceted translucent green mineral crystal surface."],
  ["amber-honey-resin", "Amber Epoxy Resin", "glass", "marble", [218, 146, 52], [156, 82, 24], 0.06, 0.22, 0, 1.1, 1.54, "1.0 m × 1.0 m", "Glossy poured golden amber resin with internal swirls."],
  ["fluted-ribbed-glass", "Fluted Reeded Glass", "glass", "corrugated", [218, 232, 238], [174, 196, 206], 0.08, 0.26, 0, 3.0, 1.52, "1.0 m × 1.0 m", "Vertical fluted architectural glass partition ribs."],
  ["cracked-frozen-lake", "Cracked Lake Ice", "glass", "basalt", [198, 224, 238], [134, 172, 198], 0.1, 0.38, 0, 2.8, 1.31, "2.5 m × 2.5 m", "Thick frozen lake ice fractured by stress lines."],
  ["amethyst-crystal-wall", "Amethyst Quartz Crystal", "glass", "frosted-crystal", [148, 98, 188], [86, 48, 128], 0.08, 0.32, 0.04, 2.7, 1.55, "1.0 m × 1.0 m", "Violet crystalline quartz facets with glossy sheen."],
  ["sea-glass-pebbles", "Tumbled Sea Glass", "glass", "cobble", [144, 204, 198], [88, 152, 148], 0.26, 0.56, 0, 2.8, 1.52, "0.8 m × 0.8 m", "Wave-frosted teal and aqua beach glass fragments.", [188, 228, 222]],
  ["smoked-grey-acrylic", "Smoked Grey Acrylic", "glass", "concrete", [68, 72, 78], [48, 52, 58], 0.08, 0.24, 0.05, 0.9, 1.49, "1.0 m × 1.0 m", "Sleek glossy dark smoked PMMA acrylic panel."],
  ["ruby-crystal-prism", "Ruby Crystal Prism", "glass", "frosted-crystal", [188, 42, 62], [112, 18, 32], 0.08, 0.28, 0.05, 2.7, 1.76, "1.0 m × 1.0 m", "Deep crimson faceted gemstone crystal surface."],
  ["rippled-water-caustics", "Rippled Pool Surface", "glass", "sand-ripples", [122, 198, 228], [68, 148, 188], 0.04, 0.18, 0, 2.2, 1.33, "2.0 m × 2.0 m", "Gentle wind-rippled clear swimming pool water."],
  ["white-frosted-ice", "Frost Window Pane", "glass", "snow", [232, 242, 250], [188, 212, 232], 0.2, 0.52, 0, 2.0, 1.31, "1.0 m × 1.0 m", "Winter ice crystals forming across chilled glass."],
  ["pearl-iridescent-acrylic", "Pearl Acrylic Sheet", "glass", "marble", [242, 238, 244], [204, 198, 214], 0.1, 0.28, 0.08, 1.0, 1.52, "1.2 m × 1.2 m", "Lustrous pearlescent white resin swirl."],
  ["cobalt-stained-glass", "Cobalt Stained Glass", "glass", "frosted-crystal", [38, 86, 178], [22, 52, 118], 0.1, 0.34, 0.04, 2.5, 1.52, "1.0 m × 1.0 m", "Textured deep blue cathedral stained glass."],
  ["ochre-stained-glass", "Amber Cathedral Glass", "glass", "frosted-crystal", [214, 152, 54], [148, 96, 26], 0.1, 0.34, 0.04, 2.5, 1.52, "1.0 m × 1.0 m", "Rippled golden cathedral window glass."],

  // ================= PLASTER & STUCCO (18) =================
  ["cracked-plaster-stucco", "Warm Sand Stucco", "plaster", "concrete", [214, 198, 174], [176, 158, 134], 0.74, 0.96, 0, 2.6, 1.5, "2.0 m × 2.0 m", "Sun-baked Mediterranean lime stucco wall."],
  ["venetian-white-plaster", "Venetian Satin Plaster", "plaster", "marble", [242, 240, 236], [218, 214, 208], 0.24, 0.48, 0, 1.2, 1.5, "2.0 m × 2.0 m", "Burnished smooth Italian lime plaster wall."],
  ["terracotta-adobe-clay", "Adobe Clay Wall", "plaster", "concrete", [188, 118, 86], [146, 86, 60], 0.76, 0.97, 0, 2.9, 1.5, "2.0 m × 2.0 m", "Hand-troweled earthen terracotta adobe plaster."],
  ["matte-black-chalkboard", "Slate Chalkboard Wall", "plaster", "concrete", [38, 42, 44], [26, 28, 30], 0.72, 0.94, 0, 1.5, 1.5, "2.0 m × 2.0 m", "Dusty matte slate-black painted chalkboard surface."],
  ["sage-limewash-wall", "Sage Limewash Plaster", "plaster", "concrete", [164, 178, 162], [134, 148, 132], 0.7, 0.94, 0, 2.1, 1.5, "2.0 m × 2.0 m", "Organic mineral-pigmented sage green limewash."],
  ["ochre-tuscan-stucco", "Tuscan Ochre Stucco", "plaster", "concrete", [208, 162, 94], [168, 124, 66], 0.74, 0.96, 0, 2.7, 1.5, "2.0 m × 2.0 m", "Rich golden-ochre rustic Italian facade plaster."],
  ["blush-clay-plaster", "Blush Clay Plaster", "plaster", "concrete", [216, 178, 168], [182, 144, 134], 0.72, 0.94, 0, 2.2, 1.5, "2.0 m × 2.0 m", "Soft rose mineral interior clay wall finish."],
  ["popcorn-ceiling-texture", "Popcorn Acoustic Plaster", "plaster", "asphalt", [238, 238, 236], [204, 204, 202], 0.8, 0.98, 0, 3.4, 1.48, "1.2 m × 1.2 m", "Stippled white acoustic ceiling plaster finish."],
  ["greek-white-lime", "Cycladic Whitewash", "plaster", "concrete", [246, 246, 244], [224, 224, 220], 0.68, 0.92, 0, 2.5, 1.5, "2.0 m × 2.0 m", "Thick sun-bleached Aegean island white lime plaster."],
  ["slate-blue-limewash", "Slate Blue Limewash", "plaster", "concrete", [108, 126, 146], [82, 98, 116], 0.7, 0.94, 0, 2.1, 1.5, "2.0 m × 2.0 m", "Chalky matte coastal blue mineral wall paint."],
  ["raw-gypsum-drywall", "Unpainted Gypsum", "plaster", "concrete", [222, 220, 214], [198, 196, 190], 0.78, 0.96, 0, 1.6, 1.48, "2.0 m × 2.0 m", "Smooth matte interior drywall board texture."],
  ["warm-taupe-tadelakt", "Taupe Tadelakt Plaster", "plaster", "marble", [162, 148, 134], [134, 120, 108], 0.28, 0.54, 0, 1.3, 1.5, "2.0 m × 2.0 m", "Waterproof Moroccan polished soapstone-lime plaster."],
  ["olive-earth-stucco", "Olive Mineral Stucco", "plaster", "concrete", [128, 126, 98], [98, 96, 72], 0.74, 0.95, 0, 2.4, 1.5, "2.0 m × 2.0 m", "Muted olive matte exterior facade render."],
  ["charcoal-venetian-plaster", "Charcoal Tadelakt", "plaster", "marble", [58, 60, 64], [38, 40, 44], 0.26, 0.5, 0, 1.3, 1.5, "2.0 m × 2.0 m", "Deep honed dark grey Venetian interior plaster."],
  ["terracotta-trowel-rough", "Rough Trowel Render", "plaster", "sand-ripples", [198, 126, 92], [156, 94, 64], 0.78, 0.98, 0, 3.0, 1.5, "2.0 m × 2.0 m", "Sweeping circular trowel arcs in earthen render."],
  ["ivory-swirl-stucco", "Ivory Swirl Stucco", "plaster", "sand-ripples", [234, 226, 212], [204, 194, 178], 0.72, 0.94, 0, 2.7, 1.5, "2.0 m × 2.0 m", "Textured sweeping plaster coat on exterior walls."],
  ["dusty-lavender-plaster", "Muted Plum Plaster", "plaster", "concrete", [148, 126, 138], [116, 96, 108], 0.72, 0.94, 0, 2.1, 1.5, "2.0 m × 2.0 m", "Soft powdery mineral plaster in muted plum-grey."],
  ["rustic-wattle-mud", "Straw Mud Plaster", "plaster", "cork", [166, 138, 104], [122, 98, 68], 0.8, 0.99, 0, 3.2, 1.48, "2.0 m × 2.0 m", "Traditional organic cob clay wall render."],

  // ================= PLASTIC & RUBBER (16) =================
  ["matte-black-abs", "Matte Black ABS Plastic", "plastic", "concrete", [34, 36, 38], [24, 26, 28], 0.42, 0.64, 0, 1.2, 1.49, "0.6 m × 0.6 m", "Micro-textured injection-molded electronics polymer."],
  ["dotted-gym-rubber", "Studded Gym Rubber", "plastic", "dotted-rubber", [42, 44, 48], [24, 26, 28], 0.56, 0.84, 0, 3.5, 1.52, "0.8 m × 0.8 m", "Heavy-duty black studded anti-slip rubber flooring."],
  ["blue-yoga-foam", "Blue Closed-Cell Foam", "plastic", "cork", [52, 108, 168], [38, 84, 136], 0.66, 0.9, 0, 2.4, 1.44, "0.6 m × 0.6 m", "Cushioned high-density exercise mat EVA foam."],
  ["white-gloss-polymer", "Glossy White Polymer", "plastic", "concrete", [244, 244, 246], [232, 232, 236], 0.1, 0.24, 0, 0.7, 1.49, "0.6 m × 0.6 m", "Clean glossy appliance ABS plastic casing."],
  ["safety-orange-grip", "Orange Grip Silicone", "plastic", "dotted-rubber", [224, 96, 34], [176, 68, 18], 0.48, 0.78, 0, 3.2, 1.48, "0.4 m × 0.4 m", "Tactile studded power-tool rubber overmold."],
  ["diamond-rubber-mat", "Diamond Grip Rubber", "plastic", "diamond-plate", [46, 48, 52], [26, 28, 30], 0.58, 0.86, 0, 3.6, 1.52, "0.8 m × 0.8 m", "Ribbed industrial non-slip rubber stair tread."],
  ["teal-silicone-soft", "Soft-Touch Teal Silicone", "plastic", "concrete", [48, 148, 146], [36, 122, 120], 0.54, 0.76, 0, 1.0, 1.46, "0.5 m × 0.5 m", "Velvety matte silicone phone-case polymer."],
  ["corrugated-polycarbonate", "Ribbed Polycarbonate", "plastic", "corrugated", [212, 224, 232], [174, 188, 198], 0.14, 0.34, 0, 3.2, 1.58, "1.2 m × 1.2 m", "Twin-wall ribbed translucent polycarbonate roofing."],
  ["recycled-speckled-rubber", "Speckled Gym Mat", "plastic", "terrazzo", [38, 40, 42], [68, 138, 198], 0.64, 0.9, 0, 2.2, 1.5, "1.0 m × 1.0 m", "Crumb-rubber fitness tile with colored EPDM flecks.", [214, 214, 214]],
  ["lego-yellow-abs", "Glossy Yellow ABS", "plastic", "concrete", [238, 184, 34], [218, 162, 24], 0.12, 0.28, 0, 0.8, 1.49, "0.5 m × 0.5 m", "Bright injection-molded glossy toy polymer."],
  ["crimson-gloss-acrylic", "Glossy Red Polymer", "plastic", "concrete", [198, 36, 44], [168, 24, 32], 0.12, 0.28, 0, 0.8, 1.49, "0.5 m × 0.5 m", "High-gloss automotive tail-light red polymer."],
  ["perforated-speaker-grille", "Perforated Matte Plastic", "plastic", "dotted-rubber", [36, 38, 42], [14, 14, 16], 0.48, 0.78, 0.1, 3.4, 1.49, "0.4 m × 0.4 m", "Precision-drilled matte black speaker bezel mesh."],
  ["mint-eva-foam", "Mint EVA Craft Foam", "plastic", "cork", [158, 214, 192], [128, 188, 164], 0.7, 0.92, 0, 2.2, 1.42, "0.5 m × 0.5 m", "Soft pastel closed-cell craft and cosplay foam."],
  ["olive-tactical-polymer", "Tactical Olive Polymer", "plastic", "concrete", [88, 96, 72], [68, 74, 54], 0.48, 0.72, 0, 1.6, 1.49, "0.6 m × 0.6 m", "Glass-filled matte olive nylon composite."],
  ["black-vinyl-record", "Grooved Black Vinyl", "plastic", "brushed-metal", [24, 24, 26], [14, 14, 16], 0.14, 0.38, 0.04, 2.2, 1.52, "0.4 m × 0.4 m", "Micro-grooved glossy black PVC vinyl surface."],
  ["cream-bakelite-resin", "Vintage Cream Bakelite", "plastic", "marble", [228, 212, 178], [198, 178, 142], 0.18, 0.36, 0, 0.9, 1.54, "0.5 m × 0.5 m", "Retro warm mottled thermoset phenolic resin."],

  // ================= PAPER & CORK (16) =================
  ["corrugated-kraft-cardboard", "Corrugated Cardboard", "paper", "corrugated", [176, 142, 102], [134, 104, 68], 0.76, 0.96, 0, 3.4, 1.44, "0.8 m × 0.8 m", "Fluted brown shipping box kraft cardboard."],
  ["handmade-cotton-paper", "Handmade Cotton Paper", "paper", "concrete", [242, 236, 224], [218, 210, 196], 0.8, 0.98, 0, 2.0, 1.44, "0.6 m × 0.6 m", "Soft deckle-style natural rag paper grain."],
  ["aged-antique-parchment", "Antique Parchment", "paper", "marble", [218, 194, 148], [176, 146, 98], 0.74, 0.95, 0, 1.8, 1.45, "0.8 m × 0.8 m", "Mottled historic vellum manuscript scroll surface."],
  ["brown-kraft-wrapping", "Brown Kraft Paper", "paper", "concrete", [168, 134, 94], [136, 106, 72], 0.78, 0.96, 0, 1.9, 1.44, "0.8 m × 0.8 m", "Unbleached recycled brown kraft packaging paper."],
  ["cold-press-watercolor", "Watercolor Paper", "paper", "cork", [246, 244, 238], [222, 218, 210], 0.82, 0.98, 0, 2.5, 1.44, "0.5 m × 0.5 m", "Textured cold-press 300gsm artist watercolor sheet."],
  ["black-cardstock-linen", "Black Linen Cardstock", "paper", "weave", [34, 34, 38], [22, 22, 26], 0.74, 0.94, 0, 2.2, 1.45, "0.5 m × 0.5 m", "Embossed matte black stationery cardstock."],
  ["white-fluted-box", "White Corrugated Board", "paper", "corrugated", [238, 238, 236], [198, 198, 194], 0.72, 0.94, 0, 3.2, 1.44, "0.8 m × 0.8 m", "Bleached white fluted packaging cardboard."],
  ["pressed-chipboard", "Grey Recycled Chipboard", "paper", "terrazzo", [148, 146, 142], [108, 106, 102], 0.8, 0.98, 0, 2.1, 1.44, "0.8 m × 0.8 m", "Dense grey recycled bookbinding pulp board.", [182, 178, 172]],
  ["woven-tatami-straw", "Woven Tatami Mat", "paper", "weave", [188, 174, 122], [148, 134, 86], 0.72, 0.94, 0, 2.9, 1.46, "1.0 m × 1.0 m", "Traditional Japanese woven rush grass tatami fiber."],
  ["gold-foil-paper", "Brushed Gold Foil Paper", "paper", "brushed-metal", [218, 182, 94], [174, 138, 58], 0.24, 0.46, 0.86, 1.4, 2.2, "0.6 m × 0.6 m", "Metallic stamped gold gift-wrap foil sheet."],
  ["charcoal-origami-paper", "Charcoal Washi Paper", "paper", "concrete", [54, 56, 58], [36, 38, 40], 0.8, 0.98, 0, 2.0, 1.44, "0.5 m × 0.5 m", "Long-fiber matte black Japanese washi paper."],
  ["blueprint-cyan-paper", "Cyanotype Blueprint", "paper", "concrete", [36, 82, 142], [24, 60, 112], 0.78, 0.96, 0, 1.7, 1.44, "0.8 m × 0.8 m", "Classic Prussian-blue architectural blueprint sheet."],
  ["honeycomb-egg-carton", "Molded Pulp Carton", "paper", "cork", [198, 192, 182], [164, 158, 148], 0.84, 0.99, 0, 2.8, 1.44, "0.6 m × 0.6 m", "Rough pressed recycled egg-carton paper pulp."],
  ["sage-pastel-paper", "Sage Pastel Cardstock", "paper", "concrete", [182, 196, 178], [156, 170, 152], 0.8, 0.97, 0, 1.8, 1.44, "0.6 m × 0.6 m", "Soft matte sage fine-art drawing paper."],
  ["terracotta-origami", "Terracotta Craft Paper", "paper", "weave", [188, 102, 74], [154, 78, 54], 0.76, 0.95, 0, 2.2, 1.44, "0.5 m × 0.5 m", "Fine-grained rust-orange textured stationery."],
  ["fine-grain-cork-sheet", "Fine Cork Gasket Sheet", "paper", "cork", [158, 122, 84], [108, 78, 48], 0.74, 0.95, 0, 2.8, 1.46, "0.8 m × 0.8 m", "Compressed fine-particle industrial cork sheeting."],
];

const clampC = (v: number) => Math.max(10, Math.min(246, Math.round(v)));
const tintRgb = (rgb: [number, number, number], mul: number, desat = 0): [number, number, number] => {
  const avg = (rgb[0] + rgb[1] + rgb[2]) / 3;
  return [
    clampC((rgb[0] * (1 - desat) + avg * desat) * mul),
    clampC((rgb[1] * (1 - desat) + avg * desat) * mul),
    clampC((rgb[2] * (1 - desat) + avg * desat) * mul),
  ];
};

interface FinishRecipe {
  suffix: string;
  label: string;
  seedOffset: number;
  colorMul: number;
  desat: number;
  rShift: number;
  rCompress: number;
  nShift: number;
  summaryNote: string;
}

const FINISH_RECIPES: readonly FinishRecipe[] = [
  { suffix: "", label: "", seedOffset: 0, colorMul: 1, desat: 0, rShift: 0, rCompress: 1, nShift: 0, summaryNote: "" },
  { suffix: "matte-raw", label: "Matte Raw", seedOffset: 1009, colorMul: 1.05, desat: 0.14, rShift: 0.2, rCompress: 0.85, nShift: 0.5, summaryNote: "Unsealed matte raw finish with higher tactile micro-relief." },
  { suffix: "polished-satin", label: "Polished Satin", seedOffset: 2017, colorMul: 0.94, desat: 0, rShift: -0.24, rCompress: 0.65, nShift: -0.35, summaryNote: "Honed satin-gloss variant with crisp specular highlights." },
  { suffix: "weathered-aged", label: "Weathered Aged", seedOffset: 3023, colorMul: 0.86, desat: 0.34, rShift: 0.24, rCompress: 0.9, nShift: 0.75, summaryNote: "Sun-faded aged surface with worn patina and deeper crevices." },
  { suffix: "dark-charcoal", label: "Smoked Deep", seedOffset: 4049, colorMul: 0.62, desat: 0.2, rShift: 0.06, rCompress: 0.95, nShift: 0.2, summaryNote: "Deep charcoal-smoked studio tone for moody architectural scenes." },
];

const catCounts = new Map<MaterialCategorySlug, number>();

export const MATERIALS: readonly MaterialSpec[] = FINISH_RECIPES.flatMap((recipe, rIdx) =>
  BLUEPRINTS.map((b, i) => {
    const [slug, name, category, pattern, baseColor, secondaryColor, roughnessMin, roughnessMax, metalness, normalStrength, ior, physicalSize, summary, accentColor] = b;
    const isBase = rIdx === 0;
    let featured = false;
    if (isBase) {
      const c = catCounts.get(category) ?? 0;
      if (c < 10) {
        featured = true;
        catCounts.set(category, c + 1);
      }
    }
    const rMin = Math.max(0.05, Math.min(0.92, roughnessMin * recipe.rCompress + recipe.rShift));
    const rMax = Math.max(rMin + 0.08, Math.min(0.99, roughnessMax * recipe.rCompress + recipe.rShift));
    const fullName = recipe.label ? `${name} — ${recipe.label}` : name;
    const fullSlug = recipe.suffix ? `${slug}-${recipe.suffix}` : slug;
    const fullSummary = recipe.summaryNote ? `${summary} ${recipe.summaryNote}` : summary;

    return {
      slug: fullSlug,
      name: fullName,
      category,
      pattern,
      seed: 100 + i * 7 + recipe.seedOffset,
      summary: fullSummary,
      description: `${fullSummary} Seamlessly tiled ${physicalSize} procedural PBR texture pack with Albedo, OpenGL Normal, Roughness, Height, Ambient Occlusion, and Metallic maps ready for Blender, Unity, Unreal Engine 5, and Three.js.`,
      tags: [
        category,
        ...fullName.toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter((w) => w.length > 2),
        "seamless",
        "cc0",
      ],
      baseColor: isBase ? baseColor : tintRgb(baseColor, recipe.colorMul, recipe.desat),
      secondaryColor: isBase ? secondaryColor : tintRgb(secondaryColor, recipe.colorMul, recipe.desat),
      ...(accentColor
        ? { accentColor: isBase ? accentColor : tintRgb(accentColor, recipe.colorMul, recipe.desat) }
        : {}),
      metalness,
      roughnessMin: Number(rMin.toFixed(2)),
      roughnessMax: Number(rMax.toFixed(2)),
      normalStrength: Number(Math.max(0.5, normalStrength + recipe.nShift).toFixed(2)),
      ior,
      physicalSize,
      featured,
    };
  })
);

export const FEATURED_MATERIALS: readonly MaterialSpec[] = MATERIALS.filter((m) => m.featured);

export function getMaterialHref(m: MaterialSpec): string {
  return asset(`/material/${m.slug}/`);
}

export function getMaterialBySlug(slug: string): MaterialSpec | undefined {
  return MATERIALS.find((m) => m.slug === slug);
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getMaterialsByCategory(category: MaterialCategorySlug): MaterialSpec[] {
  return MATERIALS.filter((m) => m.category === category);
}
