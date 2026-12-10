#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUB = path.join(ROOT, "public");

// Sharp isometric 3D PBR material cube mark (readable even at 16x16)
const cubeFaces = `
  <!-- Top lit face -->
  <polygon points="32,12 52,23 32,34 12,23" fill="#ffffff" />
  <!-- Left shaded face -->
  <polygon points="12,23 32,34 32,54 12,43" fill="#d4d4d8" />
  <!-- Right deep face -->
  <polygon points="32,34 52,23 52,43 32,54" fill="#71717a" />
  <!-- Crisp wireframe edges + PBR grid lines on top face -->
  <path d="M32 12 L52 23 L52 43 L32 54 L12 43 L12 23 Z M12 23 L32 34 L52 23 M32 34 L32 54" fill="none" stroke="#09090b" stroke-width="2.2" stroke-linejoin="round" />
  <path d="M22 17.5 L42 28.5 M42 17.5 L22 28.5" stroke="#09090b" stroke-width="1.3" stroke-opacity="0.35" />
`;

const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#09090b" />
  ${cubeFaces}
</svg>`;

const maskableSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#09090b" />
  <g transform="translate(8 8) scale(0.75)">${cubeFaces}</g>
</svg>`;

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#e4e4e7" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect width="1200" height="630" fill="url(#grid)" opacity="0.65"/>
  <g transform="translate(76 78)">
    <rect width="72" height="72" rx="16" fill="#09090b"/>
    <g transform="translate(4 4)">${cubeFaces}</g>
    <text x="96" y="48" font-family="Segoe UI, Arial, sans-serif" font-size="36" font-weight="800" fill="#09090b">PBR Textures</text>
  </g>
  <text x="1124" y="124" text-anchor="end" font-family="Consolas, monospace" font-size="22" font-weight="700" fill="#71717a">pbr-textures.codelove.in</text>
  <text x="76" y="270" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="800" fill="#09090b" letter-spacing="-1.5">1,080+ Seamless PBR Textures</text>
  <text x="76" y="344" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="800" fill="#52525b" letter-spacing="-1.5">&amp; 3D Model Texturer</text>
  <text x="76" y="410" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="500" fill="#52525b">CC0 1.0 Public Domain · Albedo · Normal · Roughness · Height · AO · .GLB Export</text>
  <g transform="translate(76 474)">
    <rect width="260" height="64" rx="32" fill="#09090b"/>
    <text x="130" y="40" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">Free in Browser</text>
    <rect x="284" width="300" height="64" rx="32" fill="#f4f4f5" stroke="#d4d4d8"/>
    <text x="434" y="40" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#09090b">512 / 1K / 2K ZIP</text>
    <rect x="608" width="280" height="64" rx="32" fill="#f4f4f5" stroke="#d4d4d8"/>
    <text x="748" y="40" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#09090b">.GLB / .OBJ Upload</text>
  </g>
</svg>`;

function ico(pngs) {
  const head = Buffer.alloc(6 + pngs.length * 16);
  head.writeUInt16LE(0, 0);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(pngs.length, 4);
  let offset = head.length;
  pngs.forEach(({ size, buf }, i) => {
    const o = 6 + i * 16;
    head.writeUInt8(size >= 256 ? 0 : size, o);
    head.writeUInt8(size >= 256 ? 0 : size, o + 1);
    head.writeUInt8(0, o + 2);
    head.writeUInt8(0, o + 3);
    head.writeUInt16LE(1, o + 4);
    head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(buf.length, o + 8);
    head.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([head, ...pngs.map((p) => p.buf)]);
}

const png = (svg, size) => sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

fs.mkdirSync(path.join(PUB, "icons"), { recursive: true });
fs.writeFileSync(path.join(PUB, "icon.svg"), iconSvg);
fs.writeFileSync(path.join(PUB, "favicon.ico"), ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(iconSvg, size) })))));
fs.writeFileSync(path.join(PUB, "apple-icon.png"), await png(maskableSvg, 180));
fs.writeFileSync(path.join(PUB, "icons", "icon-192.png"), await png(iconSvg, 192));
fs.writeFileSync(path.join(PUB, "icons", "icon-512.png"), await png(iconSvg, 512));
fs.writeFileSync(path.join(PUB, "icons", "icon-maskable-512.png"), await png(maskableSvg, 512));
fs.writeFileSync(path.join(PUB, "og-image.png"), await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9 }).toBuffer());
console.log("Generated favicon.ico, icon.svg, apple-icon.png, icons/*, og-image.png");
