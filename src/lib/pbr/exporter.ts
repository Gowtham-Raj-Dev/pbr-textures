import { strToU8, zipSync } from "fflate";
import type { ExportImageFormat, GeneratedPbrSet, MapType } from "./types";

const MIME: Record<ExportImageFormat, string> = {
  png: "image/png",
  webp: "image/webp",
  jpg: "image/jpeg",
};

function canvasToUint8Array(canvas: HTMLCanvasElement, format: ExportImageFormat = "png"): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          reject(new Error("Canvas export failed"));
          return;
        }
        const buf = await blob.arrayBuffer();
        resolve(new Uint8Array(buf));
      },
      MIME[format],
      format === "png" ? undefined : 0.93
    );
  });
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export async function downloadSingleMap(
  canvas: HTMLCanvasElement,
  slug: string,
  map: MapType,
  size: number,
  format: ExportImageFormat = "png"
) {
  const bytes = await canvasToUint8Array(canvas, format);
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: MIME[format] });
  triggerDownload(blob, `${slug}_${map}_${size}px.${format}`);
}

export async function downloadPbrZip(
  set: GeneratedPbrSet,
  meta: {
    slug: string;
    name: string;
    metalness: number;
    ior?: number;
    physicalSize?: string;
    sourceUrl?: string;
    format?: ExportImageFormat;
  }
) {
  const ext = meta.format ?? "png";
  const [albedo, normal, roughness, height, ao, metallic] = await Promise.all([
    canvasToUint8Array(set.albedo, ext),
    canvasToUint8Array(set.normal, ext),
    canvasToUint8Array(set.roughness, ext),
    canvasToUint8Array(set.height, ext),
    canvasToUint8Array(set.ao, ext),
    canvasToUint8Array(set.metallic, ext),
  ]);

  const readme = `Material: ${meta.name}
Resolution: ${set.size}x${set.size} px (Seamless PBR)
Format: ${ext.toUpperCase()}
License: CC0 1.0 Universal (Public Domain — free for personal and commercial use)
Source: ${meta.sourceUrl ?? "https://textures.codelove.in"}

Included Maps:
- ${meta.slug}_albedo.${ext}     (Base Color / Diffuse, sRGB)
- ${meta.slug}_normal.${ext}     (Tangent-Space Normal, OpenGL +Y, Linear)
- ${meta.slug}_roughness.${ext}  (Roughness, Linear)
- ${meta.slug}_height.${ext}     (Height / Displacement / Bump, Linear)
- ${meta.slug}_ao.${ext}         (Ambient Occlusion, Linear)
- ${meta.slug}_metallic.${ext}   (Metallic Mask, Linear)
`;

  const jsonInfo = JSON.stringify(
    {
      name: meta.name,
      slug: meta.slug,
      resolution: set.size,
      format: ext,
      seamless: true,
      license: "CC0-1.0",
      pbr: {
        metalnessDefault: meta.metalness,
        ior: meta.ior ?? 1.5,
        physicalSize: meta.physicalSize ?? "1.0 m x 1.0 m",
        normalFormat: "OpenGL",
      },
      maps: {
        albedo: `${meta.slug}_albedo.${ext}`,
        normal: `${meta.slug}_normal.${ext}`,
        roughness: `${meta.slug}_roughness.${ext}`,
        height: `${meta.slug}_height.${ext}`,
        ao: `${meta.slug}_ao.${ext}`,
        metallic: `${meta.slug}_metallic.${ext}`,
      },
    },
    null,
    2
  );

  const zipped = zipSync(
    {
      [`${meta.slug}_albedo.${ext}`]: albedo,
      [`${meta.slug}_normal.${ext}`]: normal,
      [`${meta.slug}_roughness.${ext}`]: roughness,
      [`${meta.slug}_height.${ext}`]: height,
      [`${meta.slug}_ao.${ext}`]: ao,
      [`${meta.slug}_metallic.${ext}`]: metallic,
      "material.json": strToU8(jsonInfo),
      "LICENSE-CC0.txt": strToU8(readme),
    },
    { level: 6 }
  );

  const blob = new Blob([zipped.buffer as ArrayBuffer], { type: "application/zip" });
  triggerDownload(blob, `${meta.slug}-pbr-${set.size}px-${ext}.zip`);
}
