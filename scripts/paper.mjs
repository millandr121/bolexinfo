/** Draws the three small textures the stylesheet uses. Run by hand. */
import sharp from "sharp";
let seed = 7;
const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const raw = (px, w, h) => sharp(px, { raw: { width: w, height: h, channels: 4 } });

// Paper: faint speckle, light and dark.
{
  const n = 300, px = Buffer.alloc(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    const v = r() - 0.5;
    px.set(v > 0 ? [255, 255, 250] : [120, 90, 50], i * 4);
    px[i * 4 + 3] = Math.abs(v) * 34;
  }
  await raw(px, n, n).webp({ quality: 40, alphaQuality: 40 }).toFile("public/paper.webp");
}
// Grain, for the inside of the big letters.
{
  const n = 260, px = Buffer.alloc(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    const v = r();
    px.set(v > 0.5 ? [247, 240, 222] : [20, 14, 10], i * 4);
    px[i * 4 + 3] = v > 0.9 ? 120 : v < 0.3 ? 46 : 0;
  }
  await raw(px, n, n).webp({ lossless: true }).toFile("public/grain.webp");
}
// Halftone fade: solid at the foot, dots shrinking to nothing at the head.
{
  const c = 9, w = c * 8, h = 720, S = 3, px = Buffer.alloc(w * h * S * S * 4);
  for (let y = 0; y < h * S; y++) for (let x = 0; x < w * S; x++) {
    const X = x / S, Y = y / S, d = Math.min(1, Math.max(0, (Y / h) * 1.35));
    const s = (Math.cos((Math.PI * X) / (c / 2) / 1) * Math.cos((Math.PI * Y) / (c / 2)) + 1) / 2;
    px[(y * w * S + x) * 4 + 3] = s > 1 - d ? 255 : 0;
  }
  await raw(px, w * S, h * S).resize(w * 2, h * 2).webp({ quality: 60, alphaQuality: 90 }).toFile("public/dots.webp");
}
