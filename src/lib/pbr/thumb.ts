import { generateProceduralPbr } from "./procedural";
import type { CardShape, GeneratedPbrSet, MaterialSpec } from "./types";

const thumbCache = new Map<string, string>();

/** Small LRU of 128px PBR sets so a swatch + sphere thumb of the same material are generated once. */
const pbrCache = new Map<string, GeneratedPbrSet>();
const PBR_CACHE_MAX = 24;

export function getThumbPbr(mat: MaterialSpec): GeneratedPbrSet {
  const hit = pbrCache.get(mat.slug);
  if (hit) {
    pbrCache.delete(mat.slug);
    pbrCache.set(mat.slug, hit);
    return hit;
  }
  const pbr = generateProceduralPbr(mat, 128);
  pbrCache.set(mat.slug, pbr);
  if (pbrCache.size > PBR_CACHE_MAX) pbrCache.delete(pbrCache.keys().next().value as string);
  return pbr;
}

const swatchCache = new Map<string, string>();

/** Flat seamless albedo swatch (JPEG data URL) for tiled CSS backgrounds. */
export function getMaterialSwatch(mat: MaterialSpec): string {
  const hit = swatchCache.get(mat.slug);
  if (hit) return hit;
  const url = getThumbPbr(mat).albedo.toDataURL("image/jpeg", 0.86);
  swatchCache.set(mat.slug, url);
  return url;
}

const MIX_CYCLE: readonly CardShape[] = [
  "cube",
  "square",
  "hex",
  "cylinder",
  "rounded-slab",
  "torus",
  "diamond",
  "arch",
  "sphere",
];

/** Pick a deterministic varied shape per material when the grid is in "mix" mode. */
export function getDefaultCardShape(mat: MaterialSpec): CardShape {
  const byCategory: Record<MaterialSpec["category"], readonly CardShape[]> = {
    wood: ["cube", "rounded-slab", "square", "cylinder"],
    stone: ["cube", "rounded-slab", "hex", "arch"],
    metal: ["cylinder", "torus", "cube", "sphere"],
    concrete: ["cube", "square", "rounded-slab", "arch"],
    fabric: ["square", "arch", "rounded-slab", "cylinder"],
    terrain: ["cube", "rounded-slab", "hex", "sphere"],
    tiles: ["hex", "square", "diamond", "rounded-slab"],
    scifi: ["hex", "cube", "torus", "diamond"],
    glass: ["diamond", "cube", "sphere", "hex"],
    plaster: ["arch", "square", "rounded-slab", "cube"],
    plastic: ["cylinder", "torus", "rounded-slab", "cube"],
    paper: ["square", "rounded-slab", "arch", "diamond"],
  };
  const list = byCategory[mat.category] ?? MIX_CYCLE;
  return list[Math.abs(mat.seed) % list.length];
}

function shadePixel(
  albedoData: Uint8ClampedArray,
  normalData: Uint8ClampedArray,
  roughData: Uint8ClampedArray,
  metalData: Uint8ClampedArray,
  mapSize: number,
  u: number,
  v: number,
  bx: number,
  by: number,
  bz: number,
  faceBoost = 1.0
): [number, number, number] {
  const wu = ((u % 1) + 1) % 1;
  const wv = ((v % 1) + 1) % 1;
  const tx = Math.min(mapSize - 1, Math.max(0, Math.floor(wu * mapSize)));
  const ty = Math.min(mapSize - 1, Math.max(0, Math.floor(wv * mapSize)));
  const tIdx = (ty * mapSize + tx) * 4;

  const ar = albedoData[tIdx] / 255;
  const ag = albedoData[tIdx + 1] / 255;
  const ab = albedoData[tIdx + 2] / 255;

  const nmx = (normalData[tIdx] / 255) * 2 - 1;
  const nmy = (normalData[tIdx + 1] / 255) * 2 - 1;
  const nx = bx + nmx * 0.4;
  const ny = by + nmy * 0.4;
  const nz = bz;
  const nLen = Math.hypot(nx, ny, nz) || 1;
  const Nx = nx / nLen;
  const Ny = ny / nLen;
  const Nz = nz / nLen;

  // Light vector
  const Lx = -0.42;
  const Ly = -0.5;
  const Lz = 0.76;
  const lLen = Math.hypot(Lx, Ly, Lz);
  const lx = Lx / lLen;
  const ly = Ly / lLen;
  const lz = Lz / lLen;

  const hx = lx;
  const hy = ly;
  const hz = lz + 1;
  const hLen = Math.hypot(hx, hy, hz);
  const Hx = hx / hLen;
  const Hy = hy / hLen;
  const Hz = hz / hLen;

  const rough = Math.max(0.08, roughData[tIdx] / 255);
  const metal = metalData[tIdx] / 255;

  const ndotl = Math.max(0, Nx * lx + Ny * ly + Nz * lz);
  const ambient = 0.34 + Math.pow(1 - Math.max(0, Nz), 2.5) * 0.18;

  const shininess = Math.pow(1 - rough, 2) * 120 + 6;
  const ndoth = Math.max(0, Nx * Hx + Ny * Hy + Nz * Hz);
  const specPow = Math.pow(ndoth, shininess) * (1.15 - rough * 0.85);

  const diffScale = (1 - metal * 0.6) * (ambient + ndotl * 0.85) * faceBoost;
  const specR = (metal ? ar : 1) * specPow * (0.42 + metal * 0.72);
  const specG = (metal ? ag : 1) * specPow * (0.42 + metal * 0.72);
  const specB = (metal ? ab : 1) * specPow * (0.42 + metal * 0.72);

  return [
    Math.min(1, ar * diffScale + specR),
    Math.min(1, ag * diffScale + specG),
    Math.min(1, ab * diffScale + specB),
  ];
}

function sdRoundedBox(px: number, py: number, bx: number, by: number, r: number): number {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdHex(px: number, py: number, r: number): number {
  const kx = -0.8660254;
  const ky = 0.5;
  const kz = 0.57735027;
  let ax = Math.abs(px);
  let ay = Math.abs(py);
  const dot = 2 * Math.min(kx * ax + ky * ay, 0);
  ax -= dot * kx;
  ay -= dot * ky;
  ax -= Math.min(Math.max(ax, -kz * r), kz * r);
  ay -= r;
  return Math.hypot(ax, ay) * Math.sign(ay);
}

/**
 * Generates a shaded 2.5D/3D thumbnail in one of 9 distinct geometric shapes
 * (square swatch, isometric 3D cube, hexagon, cylinder, torus, diamond, arch, rounded slab, or sphere).
 */
export function getMaterialThumb(mat: MaterialSpec, shape: CardShape, size = 144): string {
  const key = `${mat.slug}:${shape}:${size}`;
  const cached = thumbCache.get(key);
  if (cached) return cached;

  const pbr = getThumbPbr(mat);
  const mapSize = pbr.size;
  const albedoData = pbr.albedo.getContext("2d")!.getImageData(0, 0, mapSize, mapSize).data;
  const normalData = pbr.normal.getContext("2d")!.getImageData(0, 0, mapSize, mapSize).data;
  const roughData = pbr.roughness.getContext("2d")!.getImageData(0, 0, mapSize, mapSize).data;
  const metalData = pbr.metallic.getContext("2d")!.getImageData(0, 0, mapSize, mapSize).data;

  const outCanvas = document.createElement("canvas");
  outCanvas.width = size;
  outCanvas.height = size;
  const outCtx = outCanvas.getContext("2d")!;
  const outImg = outCtx.createImageData(size, size);
  const out = outImg.data;

  const half = size * 0.5;
  const scale = size * 0.44;
  const pxScale = 1 / scale;

  for (let py = 0; py < size; py++) {
    const y = (py + 0.5 - half) / scale;
    for (let px = 0; px < size; px++) {
      const x = (px + 0.5 - half) / scale;
      const oIdx = (py * size + px) * 4;

      let hit = false;
      let alpha = 1;
      let u = 0;
      let v = 0;
      let bx = 0;
      let by = 0;
      let bz = 1;
      let faceBoost = 1.0;

      if (shape === "sphere") {
        const r2 = x * x + y * y;
        if (r2 <= 1) {
          hit = true;
          const z = Math.sqrt(1 - r2);
          alpha = Math.min(1, (1 - Math.sqrt(r2)) / pxScale);
          u = (Math.atan2(x, z) / (Math.PI * 2) + 0.5) * 2;
          v = (Math.asin(Math.max(-1, Math.min(1, y))) / Math.PI + 0.5) * 2;
          bx = x;
          by = y;
          bz = z;
        }
      } else if (shape === "square") {
        const d = sdRoundedBox(x, y, 0.94, 0.94, 0.06);
        if (d <= 0) {
          hit = true;
          alpha = Math.min(1, -d / pxScale);
          u = (x + 0.94) / 1.88 * 1.5;
          v = (y + 0.94) / 1.88 * 1.5;
          bx = x * 0.14;
          by = y * 0.14;
          bz = 1;
        }
      } else if (shape === "rounded-slab") {
        const d = sdRoundedBox(x, y, 0.88, 0.88, 0.24);
        if (d <= 0) {
          hit = true;
          alpha = Math.min(1, -d / pxScale);
          const bevel = Math.max(0, 1 + d * 4.5);
          u = (x + 0.88) / 1.76 * 1.5;
          v = (y + 0.88) / 1.76 * 1.5;
          bx = x * 0.45 * bevel;
          by = y * 0.45 * bevel;
          bz = 0.88;
        }
      } else if (shape === "hex") {
        const d = sdHex(x, y, 0.84);
        if (d <= 0) {
          hit = true;
          alpha = Math.min(1, -d / pxScale);
          const bevel = Math.max(0, 1 + d * 5.0);
          u = (x + 0.9) / 1.8 * 1.5;
          v = (y + 0.9) / 1.8 * 1.5;
          bx = x * 0.52 * bevel;
          by = y * 0.52 * bevel;
          bz = 0.86;
        }
      } else if (shape === "diamond") {
        const rx = (x + y) * 0.7071;
        const ry = (y - x) * 0.7071;
        const d = sdRoundedBox(rx, ry, 0.74, 0.74, 0.12);
        if (d <= 0) {
          hit = true;
          alpha = Math.min(1, -d / pxScale);
          const bevel = Math.max(0, 1 + d * 4.8);
          u = (rx + 0.74) / 1.48 * 1.5;
          v = (ry + 0.74) / 1.48 * 1.5;
          bx = x * 0.5 * bevel;
          by = y * 0.5 * bevel;
          bz = 0.86;
        }
      } else if (shape === "arch") {
        const topCircle = Math.hypot(x, y + 0.24) - 0.68;
        const bottomBox = sdRoundedBox(x, y - 0.28, 0.68, 0.62, 0.08);
        const d = y < -0.24 ? topCircle : Math.min(topCircle, bottomBox);
        if (d <= 0) {
          hit = true;
          alpha = Math.min(1, -d / pxScale);
          const bevel = Math.max(0, 1 + d * 4.5);
          u = (x + 0.7) / 1.4 * 1.4;
          v = (y + 0.92) / 1.84 * 1.8;
          bx = x * 0.4 * bevel;
          by = y * 0.35 * bevel;
          bz = 0.9;
        }
      } else if (shape === "cylinder") {
        const w = 0.68;
        const hTop = -0.62;
        const hBot = 0.74;
        const capRy = 0.22;
        const dTop = Math.hypot(x / w, (y - hTop) / capRy) - 1;
        const inBody = Math.abs(x) <= w && y >= hTop && y <= hBot;
        const dBot = Math.hypot(x / w, (y - hBot) / capRy) - 1;

        if (dTop <= 0) {
          hit = true;
          alpha = Math.min(1, -dTop * 8);
          u = (x / w + 1) * 0.75;
          v = ((y - hTop) / capRy + 1) * 0.75;
          bx = 0;
          by = -0.62;
          bz = 0.78;
          faceBoost = 1.12;
        } else if (inBody || dBot <= 0) {
          hit = true;
          const edgeX = Math.min(1, (w - Math.abs(x)) / (pxScale * 1.5));
          const edgeBot = dBot <= 0 ? Math.min(1, -dBot * 8) : 1;
          alpha = Math.min(edgeX, edgeBot);
          const nx = Math.max(-0.98, Math.min(0.98, x / w));
          const nz = Math.sqrt(1 - nx * nx);
          u = (Math.asin(nx) / Math.PI + 0.5) * 1.6;
          v = (y - hTop) / (hBot - hTop) * 1.4;
          bx = nx;
          by = 0.08;
          bz = nz;
        }
      } else if (shape === "torus") {
        const R = 0.62;
        const r = 0.34;
        const distCenter = Math.hypot(x, y);
        const tubeDist = Math.abs(distCenter - R);
        if (tubeDist <= r && distCenter > 0.001) {
          hit = true;
          alpha = Math.min(1, (r - tubeDist) / pxScale);
          const z = Math.sqrt(Math.max(0, r * r - tubeDist * tubeDist));
          const cx = (x / distCenter) * R;
          const cy = (y / distCenter) * R;
          bx = (x - cx) / r;
          by = (y - cy) / r;
          bz = z / r;
          u = (Math.atan2(y, x) / (Math.PI * 2) + 0.5) * 4;
          v = (Math.atan2(tubeDist, z) / Math.PI + 0.5) * 2;
        }
      } else if (shape === "cube") {
        // True Isometric 3D Cube (Top, Left, Right faces)
        const s = 0.96;
        const kx = 0.8660254;
        const ky = 0.5;
        // Check if inside hexagon outline of isometric cube
        if (Math.abs(x) <= s * kx && Math.abs(y) + Math.abs(x) * (ky / kx) <= s) {
          // Top face: y < |x| * (ky / kx) - s * 0 (wait: center at (0,0), top corner (0,-s))
          // Exact isometric projection from center (0,0):
          // Top face satisfies: y <= 0 and y >= -s + |x|*(ky/kx) AND y <= -|x|*(ky/kx) ... wait:
          // Actually for an isometric cube centered at (0,0) with radius s:
          // Top face lies above the V-ridge y = |x| * (ky/kx) - 0? No: ridge goes from (0,0) up-left (-kx*s, -ky*s) and up-right (kx*s, -ky*s)!
          // Let's check: top vertex (0, -s), left-top (-kx*s, -ky*s), center (0,0), right-top (kx*s, -ky*s).
          const ridgeY = -Math.abs(x) * (ky / kx);
          if (y <= ridgeY) {
            // Top face!
            hit = true;
            const a = (x / kx - y / ky) / (2 * s) + 0.5;
            const b = (-x / kx - y / ky) / (2 * s) + 0.5;
            u = a * 1.4;
            v = b * 1.4;
            bx = -0.1;
            by = -0.78;
            bz = 0.62;
            faceBoost = 1.15;
          } else if (x < 0) {
            // Left face!
            hit = true;
            u = (x / (kx * s) + 1) * 1.3;
            v = ((y - ridgeY) / s) * 1.3;
            bx = -0.68;
            by = 0.25;
            bz = 0.68;
            faceBoost = 0.94;
          } else {
            // Right face!
            hit = true;
            u = (x / (kx * s)) * 1.3;
            v = ((y - ridgeY) / s) * 1.3;
            bx = 0.68;
            by = 0.25;
            bz = 0.68;
            faceBoost = 0.72;
          }
          const dEdge = Math.min(s * kx - Math.abs(x), s - (Math.abs(y) + Math.abs(x) * (ky / kx)));
          alpha = Math.min(1, dEdge / pxScale);
        }
      }

      if (!hit) {
        // Subtle soft ground shadow under shapes
        const sdx = x * 0.92;
        const sdy = (y - 0.9) * 3.4;
        const sr2 = sdx * sdx + sdy * sdy;
        if (sr2 < 1 && y > 0.55) {
          out[oIdx] = 9;
          out[oIdx + 1] = 9;
          out[oIdx + 2] = 11;
          out[oIdx + 3] = (Math.pow(1 - sr2, 2) * 30) | 0;
        }
        continue;
      }

      const [r, g, b] = shadePixel(albedoData, normalData, roughData, metalData, mapSize, u, v, bx, by, bz, faceBoost);
      out[oIdx] = (Math.pow(r, 0.94) * 255) | 0;
      out[oIdx + 1] = (Math.pow(g, 0.94) * 255) | 0;
      out[oIdx + 2] = (Math.pow(b, 0.94) * 255) | 0;
      out[oIdx + 3] = Math.max(0, Math.min(255, (alpha * 255) | 0));
    }
  }

  outCtx.putImageData(outImg, 0, 0);
  const url = outCanvas.toDataURL("image/png");
  thumbCache.set(key, url);
  return url;
}

export function getMaterialSphereThumb(mat: MaterialSpec, size = 144): string {
  return getMaterialThumb(mat, "sphere", size);
}
