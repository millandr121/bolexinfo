/**
 * Trims the blank paper from round a photograph. Nothing else.
 *
 * Paillard photographed its cameras on white and Michael scanned them that
 * way, so a camera arrives in a white box. This finds the white that is
 * connected to the edge of the scan and makes it transparent, so the object
 * can stand on the page and in front of type. The photograph keeps its own
 * colour and tone: no filter, no recolouring, no screen.
 */
import sharp from "sharp";

const lum = (d, i) => 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2];

/**
 * @param {string | Buffer} src
 * @param {{scale?:number, max?:number, white?:number, reach?:number, window?:number, green?:boolean, keep?:number, force?:boolean}} o
 * @returns {Promise<{image: import("sharp").Sharp, cut: boolean}>}
 */
export async function cutout(src, o = {}) {
  const meta = await sharp(src).metadata();
  const W = Math.min(Math.round(meta.width * (o.scale ?? 1)), o.max ?? 1600);
  const { data, info } = await sharp(src)
    .flatten({ background: "#fff" })
    .toColourspace("srgb")
    .resize({ width: W, kernel: "lanczos3" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const H = info.height;
  const N = W * H;
  const T = o.white ?? 232;

  let edge = 0;
  let n = 0;
  for (let x = 0; x < W; x += 3) for (const y of [2, H - 3]) (edge += lum(data, (y * W + x) * 3) > T ? 1 : 0), n++;
  for (let y = 0; y < H; y += 3) for (const x of [2, W - 3]) (edge += lum(data, (y * W + x) * 3) > T ? 1 : 0), n++;
  if (!o.green && !o.force && edge / n < 0.72) {
    return { image: sharp(data, { raw: { width: W, height: H, channels: 3 } }), cut: false };
  }

  const blank = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
    blank[i] = o.green
      ? g > r * 1.22 && g > b * 1.12 ? 1 : 0
      : lum(data, i * 3) > T && Math.max(r, g, b) - Math.min(r, g, b) < 34 ? 1 : 0;
  }

  /* Paper is wide and chrome is narrow. A blank pixel only counts as paper
     if a whole square of blank fits round it, so the white cannot creep in
     along a winding lever or a lens ring. */
  const R = Math.max(2, Math.round(W * (o.reach ?? 0.011)));
  const near = (src, r) => {
    const sum = new Int32Array((W + 1) * (H + 1));
    for (let y = 0; y < H; y++) {
      let row = 0;
      for (let x = 0; x < W; x++) {
        row += src[y * W + x];
        sum[(y + 1) * (W + 1) + x + 1] = sum[y * (W + 1) + x + 1] + row;
      }
    }
    return (x, y) => {
      const x0 = Math.max(0, x - r), y0 = Math.max(0, y - r), x1 = Math.min(W, x + r + 1), y1 = Math.min(H, y + r + 1);
      const got = sum[y1 * (W + 1) + x1] - sum[y0 * (W + 1) + x1] - sum[y1 * (W + 1) + x0] + sum[y0 * (W + 1) + x0];
      return got / ((x1 - x0) * (y1 - y0));
    };
  };
  const full = near(blank, R);
  const core = new Uint8Array(N);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) core[y * W + x] = full(x, y) > 0.985 ? 1 : 0;

  const regionsOf = (field) => {
    const label = new Int32Array(N);
    const regions = [null];
    const stack = new Int32Array(N);
    for (let s = 0; s < N; s++) {
      if (label[s]) continue;
      const id = regions.length;
      const kind = field[s];
      let top = 0, size = 0, touches = false;
      stack[top++] = s;
      label[s] = id;
      const visit = (q) => {
        if (!label[q] && field[q] === kind) (label[q] = id), (stack[top++] = q);
      };
      while (top) {
        const p = stack[--top];
        size++;
        const x = p % W, y = (p / W) | 0;
        if (x === 0 || y === 0 || x === W - 1 || y === H - 1) touches = true;
        if (x > 0) visit(p - 1);
        if (x < W - 1) visit(p + 1);
        if (y > 0) visit(p - W);
        if (y < H - 1) visit(p + W);
      }
      regions.push({ kind, size, touches });
    }
    return { label, regions };
  };

  /* The paper itself, and any wide window of it seen through the object:
     the loop of a carrying strap, the spokes of a reel. */
  const c = regionsOf(core);
  const paper = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    const r = c.regions[c.label[i]];
    paper[i] = r.kind && (r.touches || r.size > N * (o.window ?? 0.0025)) ? 1 : 0;
  }
  const reach = near(paper, R + 1);
  const ink = new Uint8Array(N);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    ink[i] = blank[i] && reach(x, y) > 0 ? 0 : 1;
  }
  /* Stray print from the page round it is not part of the photograph. */
  const k = regionsOf(ink);
  const mask = Buffer.alloc(N);
  for (let i = 0; i < N; i++) {
    const r = k.regions[k.label[i]];
    mask[i] = r.kind && r.size > N * (o.keep ?? 0.0015) ? 255 : 0;
  }
  const alpha = await sharp(mask, { raw: { width: W, height: H, channels: 1 } })
    .blur(1.1)
    .linear(1.9, -150)
    .extractChannel(0)
    .raw()
    .toBuffer();
  const image = sharp(data, { raw: { width: W, height: H, channels: 3 } }).joinChannel(alpha, {
    raw: { width: W, height: H, channels: 1 },
  });
  const png = await image.png().toBuffer();
  return { image: sharp(png).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 }), cut: true };
}
