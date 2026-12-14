// Builds web-ready brand assets from the company's original logo artwork
// (assets/brand/logo-original.jpg: white line art on the brand green).
// Run: node scripts/brand-assets.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "assets/brand/logo-original.jpg";
const OUT = "public/brand";
await mkdir(OUT, { recursive: true });

// Sample the brand green from an empty area of the logo.
const { data } = await sharp(SRC).extract({ left: 200, top: 200, width: 100, height: 100 }).raw().toBuffer({ resolveWithObject: true });
let r = 0, g = 0, b = 0;
for (let i = 0; i < data.length; i += 3) { r += data[i]; g += data[i + 1]; b += data[i + 2]; }
const n = data.length / 3;
const hex = "#" + [r, g, b].map((v) => Math.round(v / n).toString(16).padStart(2, "0")).join("");
console.log("brand green:", hex);

// Turn a region of white-on-green art into white-on-transparent PNG.
async function whiteArt(region, file, { mask } = {}) {
  let alpha = sharp(SRC).extract(region).greyscale();
  // Map background luminance (~75) to 0 and white (~255) to full opacity.
  alpha = await alpha.linear(255 / 150, -95 * (255 / 150)).raw().toBuffer({ resolveWithObject: true });
  const { data: a, info } = alpha;
  if (mask) {
    for (const m of mask) {
      for (let y = m.top; y < m.top + m.height && y < info.height; y++)
        for (let x = m.left; x < m.left + m.width && x < info.width; x++) a[y * info.width + x] = 0;
    }
  }
  const img = await sharp({ create: { width: info.width, height: info.height, channels: 3, background: "#ffffff" } })
    .joinChannel(a, { raw: { width: info.width, height: info.height, channels: 1 } })
    .png()
    .toBuffer();
  await sharp(img).trim({ threshold: 1 }).png({ compressionLevel: 9 }).toFile(`${OUT}/${file}`);
  const meta = await sharp(`${OUT}/${file}`).metadata();
  console.log(file, meta.width, "x", meta.height);
}

// Full lockup (art + wordmark + tagline)
await whiteArt({ left: 120, top: 540, width: 1800, height: 900 }, "logo-lockup-white.png");
// Tree mark (mask the start of the "Affordable" wordmark that overlaps the crop)
await whiteArt({ left: 300, top: 560, width: 500, height: 470 }, "mark-tree-white.png", {
  mask: [
    { left: 466, top: 328, width: 64, height: 200 },
    { left: 446, top: 338, width: 90, height: 200 },
    { left: 380, top: 345, width: 150, height: 200 },
  ],
});
// Excavator mark
await whiteArt({ left: 1335, top: 590, width: 400, height: 440 }, "mark-excavator-white.png");

// App icons: tree mark on brand green
async function icon(size, file) {
  const mark = await sharp(`${OUT}/mark-tree-white.png`).resize({ width: Math.round(size * 0.72), height: Math.round(size * 0.72), fit: "inside" }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: hex } })
    .composite([{ input: mark, gravity: "center" }])
    .png()
    .toFile(file);
}
await icon(512, "src/app/icon.png");
await icon(180, "src/app/apple-icon.png");
