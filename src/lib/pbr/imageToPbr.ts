import { buildAoCanvasFromHeight, buildNormalCanvasFromHeight } from "./procedural";
import type { GeneratedPbrSet } from "./types";

export interface ImageToPbrOptions {
  size: number;
  seamless: boolean;
  normalStrength: number;
  invertHeight: boolean;
  roughnessBase: number;
  roughnessContrast: number;
  aoIntensity: number;
  metalness: number;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : v | 0;
}

/**
 * Convert any user-uploaded image into a complete PBR texture pack (Albedo, Normal,
 * Roughness, Height, AO, Metallic) 100% client-side in the browser.
 */
export function convertImageToPbr(source: CanvasImageSource, srcW: number, srcH: number, opts: ImageToPbrOptions): GeneratedPbrSet {
  const size = opts.size;
  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const ctx = albedoCanvas.getContext("2d")!;

  // Center-crop source to a square so UV ratios stay 1:1
  const minSide = Math.min(srcW, srcH);
  const sx = (srcW - minSide) * 0.5;
  const sy = (srcH - minSide) * 0.5;
  ctx.drawImage(source, sx, sy, minSide, minSide, 0, 0, size, size);

  const img = ctx.getImageData(0, 0, size, size);
  const data = img.data;

  // Optional 4-way mirror/crossfade seamless tiling (offsets by half and diamond-blends center seam)
  if (opts.seamless) {
    const orig = new Uint8ClampedArray(data);
    const half = size >> 1;
    for (let y = 0; y < size; y++) {
      const wy = 1 - Math.abs((y / size) * 2 - 1);
      for (let x = 0; x < size; x++) {
        const wx = 1 - Math.abs((x / size) * 2 - 1);
        const w = Math.pow(wx * wy, 0.7);
        const ox = (x + half) % size;
        const oy = (y + half) % size;
        const idx = (y * size + x) * 4;
        const oIdx = (oy * size + ox) * 4;
        data[idx] = clampByte(orig[idx] * w + orig[oIdx] * (1 - w));
        data[idx + 1] = clampByte(orig[idx + 1] * w + orig[oIdx + 1] * (1 - w));
        data[idx + 2] = clampByte(orig[idx + 2] * w + orig[oIdx + 2] * (1 - w));
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  const heightBuf = new Float32Array(size * size);
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext("2d")!;
  const roughImg = roughCtx.createImageData(size, size);

  const heightCanvas = document.createElement("canvas");
  heightCanvas.width = size;
  heightCanvas.height = size;
  const heightCtx = heightCanvas.getContext("2d")!;
  const heightImg = heightCtx.createImageData(size, size);

  const metalCanvas = document.createElement("canvas");
  metalCanvas.width = size;
  metalCanvas.height = size;
  const metalCtx = metalCanvas.getContext("2d")!;
  metalCtx.fillStyle = `rgb(${clampByte(opts.metalness * 255)}, ${clampByte(opts.metalness * 255)}, ${clampByte(opts.metalness * 255)})`;
  metalCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < size * size; i++) {
    const idx = i * 4;
    const lum = (0.2126 * data[idx] + 0.7152 * data[idx + 1] + 0.0722 * data[idx + 2]) / 255;
    const h = opts.invertHeight ? 1 - lum : lum;
    heightBuf[i] = h;

    const hb = clampByte(h * 255);
    heightImg.data[idx] = hb;
    heightImg.data[idx + 1] = hb;
    heightImg.data[idx + 2] = hb;
    heightImg.data[idx + 3] = 255;

    const rough = clamp01(opts.roughnessBase + (0.5 - h) * opts.roughnessContrast);
    const rb = clampByte(rough * 255);
    roughImg.data[idx] = rb;
    roughImg.data[idx + 1] = rb;
    roughImg.data[idx + 2] = rb;
    roughImg.data[idx + 3] = 255;
  }

  heightCtx.putImageData(heightImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);

  return {
    size,
    albedo: albedoCanvas,
    normal: buildNormalCanvasFromHeight(heightBuf, size, opts.normalStrength),
    roughness: roughCanvas,
    height: heightCanvas,
    ao: buildAoCanvasFromHeight(heightBuf, size, opts.aoIntensity),
    metallic: metalCanvas,
  };
}
