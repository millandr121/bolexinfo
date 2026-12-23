/**
 * Prepares every picture the pages stand on, into public/plates.
 *
 * Derived, like everything else staged into public: regenerated on each
 * build from the committed photographs and git-ignored. All it does is trim
 * blank paper from round an object and save it at a sensible size. The
 * photographs are not filtered, tinted or screened; see scripts/cutout.mjs.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import { cutout } from "./cutout.mjs";
import { widen } from "./widen.mjs";
import { BETTER_SCANS, CHAPTER_PLATES, FOREGROUND, type ChapterName, type ChapterPlate } from "../lib/plates";
import { getAccessoryItems } from "../lib/accessory-items";
import { getLensItems } from "../lib/lens-items";
import { getAddedRecords, getCameraRecords, getProjectorRecords } from "../lib/museum";
import { thumbnailFor } from "../lib/thumbnails";

type Options = NonNullable<Parameters<typeof cutout>[1]>;
type Job = { src: string; out: string; o: Options; whole?: boolean };
const jobs: Job[] = [];

/** Scans whose paper came out grey rather than white. */
const GREY_PAPER: Record<string, Options> = {
  h16ebm: { white: 218, force: true },
  h16el: { white: 218, force: true },
  h16sbm: { white: 218, force: true },
};
const pub = (p: string) => path.join("public", p);

function object(section: string, slug: string, src: string | undefined) {
  if (!src || !fs.existsSync(pub(src))) return;
  const better = BETTER_SCANS[`${section}/${slug}`];
  jobs.push(
    better
      ? { src: pub(better), out: pub(`plates/${section}/${slug}.webp`), o: { max: 1300, white: 240, keep: 0.006, force: true } }
      : { src: pub(src), out: pub(`plates/${section}/${slug}.webp`), o: { scale: 2, max: 1100, white: 238, reach: 0.014, ...GREY_PAPER[slug] } },
  );
}

for (const m of getCameraRecords()) object("cameras", m.slug, thumbnailFor("cameras", m.slug, m.images));
for (const m of getProjectorRecords()) object("projectors", m.slug, thumbnailFor("projectors", m.slug, m.images));
for (const i of getLensItems()) object("lenses", i.slug, i.images[0]?.src);
for (const i of getAccessoryItems()) object("accessories", i.slug, i.images[0]?.src);
for (const m of getAddedRecords("accessories")) object("accessories", m.slug, m.images[0]?.src);

for (const [name, p] of Object.entries(CHAPTER_PLATES) as [ChapterName, ChapterPlate][]) {
  if (!fs.existsSync(pub(p.src))) throw new Error(`plate "${name}" has no photograph at ${p.src}`);
  jobs.push({
    src: pub(p.src),
    out: pub(`plates/chapter/${name}.webp`),
    o: { max: 1800, white: 240, keep: 0.006, force: true, ...p.cut },
    whole: p.kind === "scene" || p.diagram,
  });
}

async function run(j: Job) {
  fs.mkdirSync(path.dirname(j.out), { recursive: true });
  if (j.whole) {
    await sharp(j.src).resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 80 }).toFile(j.out);
    return;
  }
  const { image } = await cutout(j.src, j.o);
  await image.webp({ quality: 82, alphaQuality: 85 }).toFile(j.out);
}

/** The people in a photograph, on their own, so type can pass behind them. */
async function foreground(name: string, points: string) {
  const base = await sharp(pub(CHAPTER_PLATES[name as keyof typeof CHAPTER_PLATES].src)).ensureAlpha().toBuffer();
  const { width, height } = await sharp(base).metadata();
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><filter id="f"><feGaussianBlur stdDeviation="2.2"/></filter><polygon filter="url(#f)" points="${points}"/></svg>`,
  );
  await sharp(base)
    .composite([{ input: svg, blend: "dest-in" }])
    .webp({ quality: 82, alphaQuality: 90 })
    .toFile(pub(`plates/chapter/${name}-front.webp`));
}

const deps = ["scripts/cutout.mjs", "scripts/build-plates.ts", "lib/plates.ts"].map((f) => fs.statSync(f).mtimeMs);
const fresh = (j: Job) =>
  fs.existsSync(j.out) && fs.statSync(j.out).mtimeMs > Math.max(fs.statSync(j.src).mtimeMs, ...deps);

async function main() {
  const todo = jobs.filter((j) => !fresh(j));
  const queue = [...todo];
  await Promise.all(
    Array.from({ length: Math.max(2, Math.min(4, os.cpus().length)) }, async () => {
      for (let j = queue.shift(); j; j = queue.shift()) await run(j);
    }),
  );
  for (const [name, points] of Object.entries(FOREGROUND)) await foreground(name, points);
  await widen(pub(CHAPTER_PLATES.father.src), pub("plates/chapter/father-wide.webp"), {
    width: 3300,
    people: FOREGROUND.father!,
  });
  const bytes = jobs.reduce((n, j) => n + fs.statSync(j.out).size, 0);
  console.log(`Prepared ${todo.length} of ${jobs.length} plates → public/plates (${(bytes / 1e6).toFixed(1)} MB)`);
}
void main();
