/**
 * Carries the out-of-focus wall on the right of a photograph further right.
 *
 * The father-and-son frame is nearly square and a desktop window is not.
 * Shown full width it loses the faces; shown whole it stops half way across.
 * So the blurred wall behind the boy is continued to the edge. Everything
 * inside the original frame, and everybody in it, is left as printed.
 */
import sharp from "sharp";

/** @param {string} src @param {string} out @param {{width:number, people:string}} o */
export async function widen(src, out, o) {
  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><polygon fill="#fff" points="${o.people}"/></svg>`);
  const person = await sharp(svg).extractChannel(3).blur(1.6).raw().toBuffer();
  const W = o.width;

  /* The wall's colour at the edge, row by row, skipping anyone in the way. */
  const near = new Float32Array(h * 3);
  const ok = new Uint8Array(h);
  for (let y = 0; y < h; y++) {
    let n = 0;
    /* Not beside a sleeve either: its colour bleeds into the print. */
    let clear = true;
    for (let x = w - 75; x < w && clear; x++) clear = person[y * w + x] <= 2;
    for (let x = w - 30; clear && x < w - 3; x++) {
      for (let c = 0; c < 3; c++) near[y * 3 + c] += data[(y * w + x) * 3 + c];
      n++;
    }
    if (n > 7) { ok[y] = 1; for (let c = 0; c < 3; c++) near[y * 3 + c] /= n; }
  }
  /* Where somebody stands against the edge, run the wall's colour straight
     from the clear row above them to the clear row below. */
  for (let y = 0; y < h; y++) {
    if (ok[y]) continue;
    let up = y - 1, down = y + 1;
    while (up >= 0 && !ok[up]) up--;
    while (down < h && !ok[down]) down++;
    if (up < 0) up = down;
    if (down >= h) down = up;
    const t = down === up ? 0 : (y - up) / (down - up);
    for (let c = 0; c < 3; c++) near[y * 3 + c] = near[up * 3 + c] * (1 - t) + near[down * 3 + c] * t;
  }
  const soften = (sigma) => {
    const r = Math.ceil(sigma * 2.6), t = new Float32Array(h * 3);
    for (let y = 0; y < h; y++) {
      let sum = 0;
      for (let k = -r; k <= r; k++) {
        const q = Math.min(h - 1, Math.max(0, y + k));
        const g = Math.exp(-(k * k) / (2 * sigma * sigma));
        sum += g;
        for (let c = 0; c < 3; c++) t[y * 3 + c] += near[q * 3 + c] * g;
      }
      for (let c = 0; c < 3; c++) t[y * 3 + c] /= sum;
    }
    return t;
  };
  const levels = [soften(40), soften(90), soften(210)];

  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
  const px = Buffer.alloc(W * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < W; x++) {
    const d = x - (w - 70);
    const i = (y * W + x) * 3;
    const f = Math.min(1.999, Math.max(0, d / 260));
    const a = levels[Math.floor(f)], b = levels[Math.floor(f) + 1], m = f % 1;
    const drift = 5 * Math.sin(x / 310 + y / 520) + 4 * Math.sin(x / 170 - y / 260);
    const grain = rnd() * 17;
    for (let c = 0; c < 3; c++) {
      const wall = a[y * 3 + c] * (1 - m) + b[y * 3 + c] * m + (d > 0 ? drift * Math.min(1, d / 200) : 0) + grain;
      let v = wall;
      if (x < w) {
        const own = data[(y * w + x) * 3 + c];
        const keep = Math.max(d <= 0 ? 1 : 1 - Math.min(1, d / 66), person[y * w + x] / 255);
        v = own * keep + wall * (1 - keep);
      }
      px[i + c] = Math.max(0, Math.min(255, v));
    }
  }
  await sharp(px, { raw: { width: W, height: h, channels: 3 } }).webp({ quality: 80 }).toFile(out);
}
