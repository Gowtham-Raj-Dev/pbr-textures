import type { GeneratedPbrSet, MaterialSpec } from "./types";

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : v | 0;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hash2(ix: number, iy: number, period: number, seed: number): number {
  const px = ((ix % period) + period) % period;
  const py = ((iy % period) + period) % period;
  let n = Math.imul(px, 374761393) + Math.imul(py, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

/** Periodic 2D value noise in [0, 1] with exact tile period. */
function periodicNoise(u: number, v: number, period: number, seed: number): number {
  const x = u * period;
  const y = v * period;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);

  const n00 = hash2(ix, iy, period, seed);
  const n10 = hash2(ix + 1, iy, period, seed);
  const n01 = hash2(ix, iy + 1, period, seed);
  const n11 = hash2(ix + 1, iy + 1, period, seed);

  return lerp(lerp(n00, n10, sx), lerp(n01, n11, sx), sy);
}

/** Seamless multi-octave fBM noise in [0, 1]. */
function fbm(u: number, v: number, basePeriod: number, octaves: number, seed: number): number {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let freq = basePeriod;
  for (let o = 0; o < octaves; o++) {
    sum += amp * periodicNoise(u, v, freq, seed + o * 31);
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return sum / norm;
}

/** Seamless Worley / Voronoi distance + cell id. */
function worley(u: number, v: number, cells: number, seed: number): { f1: number; f2: number; edge: number; cellId: number } {
  const x = u * cells;
  const y = v * cells;
  const ix = Math.floor(x);
  const iy = Math.floor(y);

  let f1 = 999;
  let f2 = 999;
  let bestId = 0;

  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const cx = ix + dx;
      const cy = iy + dy;
      const jx = hash2(cx, cy, cells, seed);
      const jy = hash2(cx, cy, cells, seed + 77);
      const px = cx + 0.12 + jx * 0.76;
      const py = cy + 0.12 + jy * 0.76;
      const ddx = px - x;
      const ddy = py - y;
      const d = Math.hypot(ddx, ddy);
      if (d < f1) {
        f2 = f1;
        f1 = d;
        bestId = hash2(cx, cy, cells, seed + 193);
      } else if (d < f2) {
        f2 = d;
      }
    }
  }
  return { f1, f2, edge: clamp01(f2 - f1), cellId: bestId };
}

function mixRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  const k = clamp01(t);
  return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
}

/** Build a tangent-space normal map directly from a periodic float height buffer. */
export function buildNormalCanvasFromHeight(heightMap: Float32Array, size: number, strength: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  const out = img.data;

  const at = (x: number, y: number) => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return heightMap[wy * size + wx];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // 3x3 Sobel kernel for clean anti-aliased slopes
      const tl = at(x - 1, y - 1);
      const t = at(x, y - 1);
      const tr = at(x + 1, y - 1);
      const l = at(x - 1, y);
      const r = at(x + 1, y);
      const bl = at(x - 1, y + 1);
      const b = at(x, y + 1);
      const br = at(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const nx = -dx;
      const ny = -dy;
      const nz = 1;
      const invLen = 1 / Math.hypot(nx, ny, nz);

      const idx = (y * size + x) * 4;
      out[idx] = clampByte((nx * invLen * 0.5 + 0.5) * 255);
      out[idx + 1] = clampByte((ny * invLen * 0.5 + 0.5) * 255);
      out[idx + 2] = clampByte((nz * invLen * 0.5 + 0.5) * 255);
      out[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

/** Derive approximate cavity Ambient Occlusion from periodic heightfield. */
export function buildAoCanvasFromHeight(heightMap: Float32Array, size: number, intensity = 0.72): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  const out = img.data;

  const at = (x: number, y: number) => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return heightMap[wy * size + wx];
  };

  const offsets = [
    [-2, 0],
    [2, 0],
    [0, -2],
    [0, 2],
    [-4, -4],
    [4, -4],
    [-4, 4],
    [4, 4],
  ];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const h = at(x, y);
      let occ = 0;
      for (let i = 0; i < offsets.length; i++) {
        const diff = at(x + offsets[i][0], y + offsets[i][1]) - h;
        if (diff > 0) occ += diff;
      }
      const ao = clamp01(1 - (occ / offsets.length) * intensity * 3.8);
      const val = clampByte(ao * 255);
      const idx = (y * size + x) * 4;
      out[idx] = val;
      out[idx + 1] = val;
      out[idx + 2] = val;
      out[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function makeGrayCanvas(buf: Float32Array, size: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  const out = img.data;
  for (let i = 0; i < buf.length; i++) {
    const b = clampByte(buf[i] * 255);
    const idx = i * 4;
    out[idx] = b;
    out[idx + 1] = b;
    out[idx + 2] = b;
    out[idx + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

interface PixelEval {
  rgb: [number, number, number];
  height: number;
  roughness: number;
  metalness: number;
}

function evaluateMaterialPixel(mat: MaterialSpec, u: number, v: number): PixelEval {
  const c1 = mat.baseColor;
  const c2 = mat.secondaryColor;
  const c3 = mat.accentColor ?? c2;
  const s = mat.seed;

  let t = 0.5;
  let height = 0.5;
  let roughT = 0.5;
  let metal = mat.metalness;
  let rgb: [number, number, number] = c1;

  switch (mat.pattern) {
    case "wood-plank": {
      const planks = 6;
      const row = Math.floor(v * planks);
      const rowV = (v * planks) % 1;
      const offset = hash2(row, 3, planks, s) * 0.7;
      const colU = (u * 2 + offset) % 1;
      const plankRand = hash2(row, Math.floor((u * 2 + offset) % 2), planks, s + 9);

      const seamV = smoothstep(0, 0.035, rowV) * smoothstep(1, 0.965, rowV);
      const seamU = smoothstep(0, 0.018, colU) * smoothstep(1, 0.982, colU);
      const seam = seamV * seamU;

      const warp = fbm(u + plankRand, v, 4, 3, s) * 0.14;
      const grain = Math.sin((v * 48 + warp * 28 + plankRand * 12) * Math.PI) * 0.5 + 0.5;
      const fine = fbm(u * 1, (v * 8) % 1, 8, 3, s + 17);
      const tone = clamp01(grain * 0.58 + fine * 0.42 + (plankRand - 0.5) * 0.2);

      rgb = mixRgb(c2, c1, tone);
      if (seam < 0.98) {
        rgb = mixRgb([c2[0] * 0.42, c2[1] * 0.42, c2[2] * 0.42], rgb, seam);
      }
      height = seam * (0.45 + tone * 0.55);
      roughT = clamp01(1 - tone * 0.45 + (1 - seam) * 0.4);
      break;
    }

    case "wood-parquet": {
      const grid = 4;
      const gx = Math.floor(u * grid);
      const gy = Math.floor(v * grid);
      const lu = (u * grid) % 1;
      const lv = (v * grid) % 1;
      const flip = (gx + gy) % 2 === 0;
      const au = flip ? lu : lv;
      const av = flip ? lv : lu;
      const slat = Math.floor(av * 4);
      const sv = (av * 4) % 1;

      const tileRand = hash2(gx * 4 + (flip ? 0 : slat), gy * 4 + (flip ? slat : 0), grid * 4, s);
      const bevel = smoothstep(0, 0.03, lu) * smoothstep(1, 0.97, lu) * smoothstep(0, 0.03, lv) * smoothstep(1, 0.97, lv);
      const slatGap = smoothstep(0, 0.04, sv) * smoothstep(1, 0.96, sv);
      const edge = bevel * (0.25 + 0.75 * slatGap);

      const grain = Math.sin((av * 36 + fbm(au, av, 4, 2, s + slat) * 14 + tileRand * 8) * Math.PI) * 0.5 + 0.5;
      const tone = clamp01(grain * 0.65 + tileRand * 0.35);
      rgb = mixRgb(c2, c1, tone);
      rgb = mixRgb([c2[0] * 0.48, c2[1] * 0.48, c2[2] * 0.48], rgb, edge);
      height = edge * (0.55 + tone * 0.45);
      roughT = clamp01(0.35 + (1 - tone) * 0.45 + (1 - edge) * 0.35);
      break;
    }

    case "brick": {
      const rows = 8;
      const cols = 4;
      const y = v * rows;
      const row = Math.floor(y);
      const fy = y - row;
      const x = (u * cols + (row % 2 === 1 ? 0.5 : 0)) % cols;
      const col = Math.floor(x);
      const fx = x - col;

      const mX = smoothstep(0.035, 0.09, fx) * smoothstep(0.965, 0.91, fx);
      const mY = smoothstep(0.06, 0.14, fy) * smoothstep(0.94, 0.86, fy);
      const brickMask = mX * mY;

      const bId = hash2(col, row, rows * cols, s);
      const pore = fbm(u, v, 12, 4, s + 13);
      const brickColor = mixRgb(c3, c1, clamp01(bId * 0.7 + pore * 0.4));
      const mortarColor = mixRgb(c2, [c2[0] * 0.85, c2[1] * 0.85, c2[2] * 0.85], pore);

      rgb = mixRgb(mortarColor, brickColor, brickMask);
      height = lerp(0.18 + pore * 0.18, 0.72 + pore * 0.28, brickMask);
      roughT = lerp(0.92, 0.48 + pore * 0.35, brickMask);
      break;
    }

    case "cobble": {
      const w = worley(u, v, 7, s);
      const stoneMask = smoothstep(0.045, 0.16, w.edge);
      const n = fbm(u, v, 10, 4, s + 21);
      const stoneCol = mixRgb(c3, c1, clamp01(w.cellId * 0.65 + n * 0.35));
      rgb = mixRgb(c2, stoneCol, stoneMask);
      const dome = Math.sqrt(clamp01(1 - Math.min(1, w.f1 * 1.45) ** 2));
      height = lerp(0.12, 0.45 + dome * 0.42 + n * 0.13, stoneMask);
      roughT = lerp(0.95, 0.32 + n * 0.45, stoneMask);
      break;
    }

    case "marble": {
      const n = fbm(u, v, 4, 5, s);
      const warp = Math.sin((u * 3 + v * 2 + n * 3.8) * Math.PI * 2);
      const vein = Math.pow(clamp01(1 - Math.abs(warp)), 6.5);
      const subVein = Math.pow(clamp01(1 - Math.abs(Math.sin((u * 5 - v * 3 + n * 4.5) * Math.PI * 2))), 10) * 0.5;
      const vMask = clamp01(vein + subVein);
      rgb = mixRgb(c1, c2, vMask * 0.82 + n * 0.12);
      height = 0.78 - vMask * 0.18 + n * 0.12;
      roughT = clamp01(0.15 + vMask * 0.55 + n * 0.2);
      break;
    }

    case "slate": {
      const rows = 5;
      const y = v * rows;
      const row = Math.floor(y);
      const fy = y - row;
      const x = (u * 3 + (row % 2) * 0.5) % 3;
      const col = Math.floor(x);
      const fx = x - col;
      const edge = smoothstep(0.015, 0.045, fx) * smoothstep(0.985, 0.955, fx) * smoothstep(0.025, 0.06, fy) * smoothstep(0.975, 0.94, fy);
      const cid = hash2(col, row, 15, s);
      const n = fbm(u, v, 8, 5, s + 5);
      const cleave = Math.abs(n - 0.5) * 2;
      rgb = mixRgb(c2, c1, clamp01(cid * 0.45 + n * 0.55));
      rgb = mixRgb([c2[0] * 0.55, c2[1] * 0.55, c2[2] * 0.55], rgb, edge);
      height = edge * (0.45 + cleave * 0.35 + (1 - fy) * 0.2);
      roughT = clamp01(0.35 + n * 0.55);
      break;
    }

    case "brushed-metal": {
      const streak = fbm((u * 2) % 1, (v * 32) % 1, 8, 3, s);
      const micro = periodicNoise(u, v, 64, s + 44);
      const tone = clamp01(streak * 0.75 + micro * 0.25);
      rgb = mixRgb(c2, c1, tone);
      height = 0.4 + tone * 0.45;
      roughT = clamp01(0.25 + (1 - tone) * 0.6);
      break;
    }

    case "hammered-metal": {
      const w = worley(u, v, 9, s);
      const n = fbm(u, v, 8, 3, s + 11);
      const dimple = clamp01(w.f1 * 1.65);
      const patina = smoothstep(0.65, 0.95, 1 - dimple) * smoothstep(0.45, 0.8, n);
      rgb = mixRgb(c1, c2, patina * 0.65);
      rgb = mixRgb(rgb, [c1[0] * 1.08, c1[1] * 1.06, c1[2] * 1.04], dimple * 0.35);
      height = 0.25 + dimple * 0.65 + n * 0.1;
      roughT = clamp01(0.2 + patina * 0.7 + (1 - dimple) * 0.25);
      metal = lerp(mat.metalness, 0.35, patina);
      break;
    }

    case "rusted-metal": {
      const n = fbm(u, v, 5, 5, s);
      const pits = fbm(u, v, 16, 3, s + 33);
      const rustMask = smoothstep(0.36, 0.62, n + (pits - 0.5) * 0.25);
      const rustCol = mixRgb(c1, c3, pits);
      rgb = mixRgb(c2, rustCol, rustMask);
      height = lerp(0.72, 0.28 + pits * 0.35, rustMask);
      roughT = lerp(0.18, 0.94, rustMask);
      metal = lerp(0.92, 0.08, rustMask);
      break;
    }

    case "diamond-plate": {
      const cells = 10;
      const gx = Math.floor(u * cells);
      const gy = Math.floor(v * cells);
      const fx = ((u * cells) % 1) - 0.5;
      const fy = ((v * cells) % 1) - 0.5;
      const rot = ((gx + gy) % 2 === 0 ? 1 : -1) * Math.PI * 0.25;
      const rx = fx * Math.cos(rot) - fy * Math.sin(rot);
      const ry = fx * Math.sin(rot) + fy * Math.cos(rot);
      const lug = smoothstep(0.34, 0.24, Math.abs(rx)) * smoothstep(0.11, 0.04, Math.abs(ry));
      const wear = fbm(u, v, 8, 3, s);
      rgb = mixRgb(c2, c1, clamp01(0.3 + lug * 0.65 + wear * 0.15));
      height = 0.28 + lug * 0.66 + wear * 0.06;
      roughT = clamp01(0.55 - lug * 0.32 + wear * 0.25);
      break;
    }

    case "concrete": {
      const n = fbm(u, v, 5, 5, s);
      const pore = fbm(u, v, 24, 3, s + 52);
      const pit = smoothstep(0.74, 0.88, pore);
      rgb = mixRgb(c2, c1, clamp01(n * 0.8 + pore * 0.2));
      rgb = mixRgb(rgb, [c2[0] * 0.72, c2[1] * 0.72, c2[2] * 0.72], pit * 0.6);
      height = 0.62 + n * 0.24 - pit * 0.42;
      roughT = clamp01(0.45 + n * 0.35 + pit * 0.2);
      break;
    }

    case "terrazzo": {
      const baseN = fbm(u, v, 6, 3, s);
      const w1 = worley(u, v, 10, s + 1);
      const w2 = worley(u + 0.37, v + 0.61, 14, s + 99);
      const chip1 = smoothstep(0.22, 0.16, w1.f1);
      const chip2 = smoothstep(0.19, 0.13, w2.f1);
      rgb = mixRgb(c1, [c1[0] * 0.94, c1[1] * 0.94, c1[2] * 0.94], baseN * 0.5);
      if (chip1 > 0.01) {
        const col = w1.cellId > 0.5 ? c2 : c3;
        rgb = mixRgb(rgb, col, chip1);
      }
      if (chip2 > 0.01) {
        const col = w2.cellId > 0.45 ? c3 : c2;
        rgb = mixRgb(rgb, col, chip2);
      }
      height = 0.65 + Math.max(chip1, chip2) * 0.18 + baseN * 0.08;
      roughT = clamp01(0.45 - Math.max(chip1, chip2) * 0.3 + baseN * 0.2);
      break;
    }

    case "asphalt": {
      const coarse = fbm(u, v, 16, 4, s);
      const grit = periodicNoise(u, v, 64, s + 29);
      const stone = smoothstep(0.66, 0.84, grit);
      rgb = mixRgb(c2, c1, clamp01(coarse * 0.65 + stone * 0.45));
      height = 0.3 + coarse * 0.4 + stone * 0.3;
      roughT = clamp01(0.55 + (1 - stone) * 0.35);
      break;
    }

    case "weave": {
      const threads = 28;
      const gx = Math.floor(u * threads);
      const gy = Math.floor(v * threads);
      const fx = ((u * threads) % 1) - 0.5;
      const fy = ((v * threads) % 1) - 0.5;
      const over = (gx + gy) % 2 === 0;
      const warpH = Math.cos(fx * Math.PI) * 0.5 + 0.5;
      const weftH = Math.cos(fy * Math.PI) * 0.5 + 0.5;
      const h = over ? warpH * 0.8 + weftH * 0.2 : weftH * 0.8 + warpH * 0.2;
      const n = fbm(u, v, 6, 3, s);
      rgb = mixRgb(c2, c1, clamp01(h * 0.72 + n * 0.28));
      height = h * 0.85 + n * 0.15;
      roughT = clamp01(0.5 + (1 - h) * 0.45);
      break;
    }

    case "quilted-leather": {
      const cells = 5;
      const rx = ((u + v) * cells) % 1;
      const ry = ((u - v + 4) * cells) % 1;
      const dx = Math.abs(rx - 0.5) * 2;
      const dy = Math.abs(ry - 0.5) * 2;
      const seam = smoothstep(0.84, 0.98, Math.max(dx, dy));
      const cushion = Math.sqrt(clamp01(1 - (dx * dx * 0.5 + dy * dy * 0.5)));
      const grain = fbm(u, v, 20, 3, s);
      rgb = mixRgb(c1, c2, seam * 0.85 + (1 - cushion) * 0.25);
      rgb = mixRgb(rgb, [c1[0] * 1.08, c1[1] * 1.08, c1[2] * 1.08], grain * 0.12);
      height = (1 - seam) * (0.35 + cushion * 0.58) + grain * 0.07;
      roughT = clamp01(0.2 + seam * 0.65 + grain * 0.2);
      break;
    }

    case "carbon-fiber": {
      const cells = 24;
      const gx = Math.floor(u * cells);
      const gy = Math.floor(v * cells);
      const fx = (u * cells) % 1;
      const fy = (v * cells) % 1;
      const twill = ((gx + gy) % 4) < 2;
      const strand = twill ? Math.sin(fx * Math.PI) : Math.sin(fy * Math.PI);
      const tone = twill ? 0.85 : 0.35;
      rgb = mixRgb(c2, c1, clamp01(strand * tone));
      height = 0.35 + strand * 0.55;
      roughT = clamp01(0.25 + (1 - strand) * 0.45 + (twill ? 0 : 0.2));
      break;
    }

    case "sand-ripples": {
      const n = fbm(u, v, 4, 4, s);
      const wave = Math.sin((v * 14 + n * 2.4 + Math.sin(u * Math.PI * 2) * 0.3) * Math.PI * 2) * 0.5 + 0.5;
      const sparkle = periodicNoise(u, v, 64, s + 61);
      t = clamp01(wave * 0.72 + n * 0.28);
      rgb = mixRgb(c2, c1, t);
      height = t * 0.85 + sparkle * 0.15;
      roughT = clamp01(0.55 + (1 - t) * 0.35 - sparkle * 0.15);
      break;
    }

    case "moss-soil": {
      const n = fbm(u, v, 5, 5, s);
      const clump = fbm(u, v, 14, 4, s + 22);
      const mossMask = smoothstep(0.42, 0.64, n);
      const mossCol = mixRgb(c1, c3, clump);
      const soilCol = mixRgb(c2, [c2[0] * 0.65, c2[1] * 0.65, c2[2] * 0.65], clump);
      rgb = mixRgb(soilCol, mossCol, mossMask);
      height = lerp(0.25 + clump * 0.25, 0.55 + clump * 0.45, mossMask);
      roughT = clamp01(0.55 + clump * 0.4);
      break;
    }

    case "basalt": {
      const w = worley(u, v, 6, s);
      const n = fbm(u, v, 10, 5, s + 41);
      const crack = smoothstep(0.02, 0.14, w.edge);
      const ridge = clamp01(crack * (0.45 + n * 0.55));
      rgb = mixRgb(c2, c1, ridge);
      height = ridge * 0.85 + n * 0.15;
      roughT = clamp01(0.4 + (1 - ridge) * 0.5);
      break;
    }

    case "snow": {
      const drift = fbm(u, v, 3, 4, s);
      const sparkle = periodicNoise(u, v, 64, s + 88);
      t = clamp01(drift * 0.85 + sparkle * 0.15);
      rgb = mixRgb(c2, c1, t);
      height = 0.3 + drift * 0.65 + sparkle * 0.05;
      roughT = clamp01(0.4 + (1 - sparkle) * 0.45);
      break;
    }

    case "hex-tile": {
      // Periodic hexagonal grid
      const scale = 6;
      const px = u * scale;
      const py = v * scale * 1.1547005;
      const r = [1, 1.7320508];
      const h = [0.5, 0.8660254];
      const ax = ((px % r[0]) + r[0]) % r[0] - h[0];
      const ay = ((py % r[1]) + r[1]) % r[1] - h[1];
      const bx = (((px - h[0]) % r[0]) + r[0]) % r[0] - h[0];
      const by = (((py - h[1]) % r[1]) + r[1]) % r[1] - h[1];
      const da = ax * ax + ay * ay;
      const db = bx * bx + by * by;
      const gx = da < db ? ax : bx;
      const gy = da < db ? ay : by;
      const hexDist = Math.max(Math.abs(gx), Math.abs(gx) * 0.5 + Math.abs(gy) * 0.8660254);
      const tileMask = smoothstep(0.47, 0.42, hexDist);
      const cid = hash2(Math.round(px - gx), Math.round(py - gy), 24, s);
      const n = fbm(u, v, 8, 3, s);
      const tileCol = mixRgb(c1, c3, cid * 0.65 + n * 0.25);
      rgb = mixRgb(c2, tileCol, tileMask);
      height = lerp(0.22, 0.78 + n * 0.1, tileMask);
      roughT = lerp(0.92, 0.18 + cid * 0.22, tileMask);
      break;
    }

    case "subway-tile": {
      const rows = 8;
      const cols = 4;
      const y = v * rows;
      const row = Math.floor(y);
      const fy = y - row;
      const x = (u * cols + (row % 2) * 0.5) % cols;
      const col = Math.floor(x);
      const fx = x - col;
      const bevel = smoothstep(0.025, 0.08, fx) * smoothstep(0.975, 0.92, fx) * smoothstep(0.05, 0.14, fy) * smoothstep(0.95, 0.86, fy);
      const cid = hash2(col, row, 32, s);
      const wave = fbm(u, v, 10, 3, s);
      const tileCol = mixRgb(c1, c3, cid * 0.6 + wave * 0.4);
      rgb = mixRgb(c2, tileCol, bevel);
      height = lerp(0.2, 0.82 + wave * 0.12, bevel);
      roughT = lerp(0.92, 0.12 + wave * 0.18, bevel);
      break;
    }

    case "checker-tile": {
      const cells = 4;
      const gx = Math.floor(u * cells);
      const gy = Math.floor(v * cells);
      const fx = (u * cells) % 1;
      const fy = (v * cells) % 1;
      const bevel = smoothstep(0.015, 0.04, fx) * smoothstep(0.985, 0.96, fx) * smoothstep(0.015, 0.04, fy) * smoothstep(0.985, 0.96, fy);
      const white = (gx + gy) % 2 === 0;
      const n = fbm(u, v, 5, 4, s);
      const vein = Math.pow(clamp01(1 - Math.abs(Math.sin((u * 4 + v * 3 + n * 3) * Math.PI * 2))), 7);
      const base = white ? mixRgb(c1, c3, vein * 0.55) : mixRgb(c2, c3, vein * 0.35);
      rgb = mixRgb([90, 90, 90], base, bevel);
      height = lerp(0.25, 0.82 + n * 0.1, bevel);
      roughT = lerp(0.85, 0.16 + vein * 0.35, bevel);
      break;
    }

    case "circuit": {
      const grid = 12;
      const gx = Math.floor(u * grid);
      const gy = Math.floor(v * grid);
      const fx = ((u * grid) % 1) - 0.5;
      const fy = ((v * grid) % 1) - 0.5;
      const cid = hash2(gx, gy, grid, s);
      const traceH = cid > 0.45 ? smoothstep(0.11, 0.06, Math.abs(fy)) : 0;
      const traceV = cid < 0.62 ? smoothstep(0.11, 0.06, Math.abs(fx)) : 0;
      const pad = cid > 0.72 ? smoothstep(0.24, 0.18, Math.hypot(fx, fy)) : 0;
      const goldMask = clamp01(Math.max(traceH, traceV, pad));
      const n = fbm(u, v, 8, 3, s);
      const boardCol = mixRgb(c1, c3, n * 0.45);
      rgb = mixRgb(boardCol, c2, goldMask);
      height = lerp(0.32 + n * 0.12, 0.88, goldMask);
      roughT = lerp(0.75, 0.18, goldMask);
      metal = lerp(0.08, 0.96, goldMask);
      break;
    }

    case "hex-armor": {
      const scale = 6;
      const px = u * scale;
      const py = v * scale * 1.1547005;
      const r = [1, 1.7320508];
      const h = [0.5, 0.8660254];
      const ax = ((px % r[0]) + r[0]) % r[0] - h[0];
      const ay = ((py % r[1]) + r[1]) % r[1] - h[1];
      const bx = (((px - h[0]) % r[0]) + r[0]) % r[0] - h[0];
      const by = (((py - h[1]) % r[1]) + r[1]) % r[1] - h[1];
      const da = ax * ax + ay * ay;
      const db = bx * bx + by * by;
      const gx = da < db ? ax : bx;
      const gy = da < db ? ay : by;
      const hexDist = Math.max(Math.abs(gx), Math.abs(gx) * 0.5 + Math.abs(gy) * 0.8660254);
      const plate = smoothstep(0.46, 0.39, hexDist);
      const glow = smoothstep(0.48, 0.45, hexDist) * (1 - plate);
      const micro = fbm(u, v, 16, 3, s);
      rgb = mixRgb(c2, c1, plate);
      if (glow > 0.05) {
        rgb = mixRgb(rgb, c3, glow * 0.45);
      }
      rgb = mixRgb(rgb, [rgb[0] * 0.88, rgb[1] * 0.88, rgb[2] * 0.88], micro * 0.25);
      height = lerp(0.18, 0.82 + micro * 0.1, plate);
      roughT = lerp(0.85, 0.25 + micro * 0.4, plate);
      metal = lerp(0.25, mat.metalness, plate);
      break;
    }

    case "acoustic-foam": {
      const wedges = 6;
      const gx = Math.floor(u * wedges);
      const gy = Math.floor(v * wedges);
      const flip = (gx + gy) % 2 === 0;
      const local = flip ? (u * wedges * 3) % 1 : (v * wedges * 3) % 1;
      const ridge = 1 - Math.abs(local * 2 - 1);
      const cell = periodicNoise(u, v, 64, s);
      rgb = mixRgb(c2, c1, clamp01(ridge * 0.7 + cell * 0.3));
      height = 0.15 + ridge * 0.78 + cell * 0.07;
      roughT = clamp01(0.65 + cell * 0.35);
      break;
    }

    case "corrugated": {
      const flutes = 18;
      const wave = Math.sin(u * flutes * Math.PI * 2) * 0.5 + 0.5;
      const fiber = fbm(u, v, 10, 4, s);
      const micro = periodicNoise(u, v, 48, s + 17);
      rgb = mixRgb(c2, c1, clamp01(wave * 0.68 + fiber * 0.22 + micro * 0.1));
      height = 0.2 + wave * 0.7 + fiber * 0.1;
      roughT = clamp01(0.45 + (1 - wave) * 0.35 + fiber * 0.2);
      break;
    }

    case "frosted-crystal": {
      const w = worley(u, v, 10, s);
      const n = fbm(u, v, 12, 4, s + 31);
      const facet = clamp01(w.edge * 1.45);
      const glint = smoothstep(0.72, 0.96, w.cellId);
      rgb = mixRgb(c2, c1, clamp01(facet * 0.65 + n * 0.35 + glint * 0.25));
      height = 0.35 + facet * 0.45 + n * 0.2;
      roughT = clamp01(0.18 + (1 - facet) * 0.45 + n * 0.25);
      break;
    }

    case "dotted-rubber": {
      const grid = 14;
      const fx = ((u * grid) % 1) - 0.5;
      const fy = ((v * grid) % 1) - 0.5;
      const d = Math.hypot(fx, fy);
      const stud = smoothstep(0.32, 0.22, d);
      const grain = periodicNoise(u, v, 56, s);
      rgb = mixRgb(c2, c1, clamp01(0.25 + stud * 0.68 + grain * 0.08));
      height = 0.22 + stud * 0.72 + grain * 0.06;
      roughT = clamp01(0.55 - stud * 0.22 + grain * 0.35);
      break;
    }

    case "cork": {
      const w1 = worley(u, v, 14, s);
      const w2 = worley(u + 0.23, v + 0.41, 22, s + 73);
      const n = fbm(u, v, 12, 4, s + 19);
      const pit = smoothstep(0.18, 0.05, w2.edge);
      const tone = clamp01(w1.cellId * 0.55 + n * 0.45);
      rgb = mixRgb(c2, c1, tone);
      rgb = mixRgb(rgb, [c2[0] * 0.58, c2[1] * 0.58, c2[2] * 0.58], pit * 0.7);
      height = 0.55 + tone * 0.3 - pit * 0.48;
      roughT = clamp01(0.6 + pit * 0.35 + (1 - tone) * 0.15);
      break;
    }
  }

  const roughness = lerp(mat.roughnessMin, mat.roughnessMax, clamp01(roughT));
  return { rgb, height: clamp01(height), roughness: clamp01(roughness), metalness: clamp01(metal) };
}

/** Generate a full seamless PBR map set in-memory at the requested square resolution. */
export function generateProceduralPbr(mat: MaterialSpec, size = 512): GeneratedPbrSet {
  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const albedoCtx = albedoCanvas.getContext("2d")!;
  const albedoImg = albedoCtx.createImageData(size, size);
  const albedoData = albedoImg.data;

  const heightBuf = new Float32Array(size * size);
  const roughBuf = new Float32Array(size * size);
  const metalBuf = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const res = evaluateMaterialPixel(mat, u, v);
      const p = y * size + x;
      heightBuf[p] = res.height;
      roughBuf[p] = res.roughness;
      metalBuf[p] = res.metalness;

      const idx = p * 4;
      albedoData[idx] = clampByte(res.rgb[0]);
      albedoData[idx + 1] = clampByte(res.rgb[1]);
      albedoData[idx + 2] = clampByte(res.rgb[2]);
      albedoData[idx + 3] = 255;
    }
  }

  albedoCtx.putImageData(albedoImg, 0, 0);

  return {
    size,
    albedo: albedoCanvas,
    normal: buildNormalCanvasFromHeight(heightBuf, size, mat.normalStrength),
    roughness: makeGrayCanvas(roughBuf, size),
    height: makeGrayCanvas(heightBuf, size),
    ao: buildAoCanvasFromHeight(heightBuf, size),
    metallic: makeGrayCanvas(metalBuf, size),
  };
}
