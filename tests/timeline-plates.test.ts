import assert from "node:assert/strict";
import { test } from "node:test";
import fs from "node:fs";
import path from "node:path";
import { SCENES, openingPlate, closingPlate, interludes, plateForYear } from "../lib/scenes";
import { getTimeline } from "../lib/timeline";
import type { Plate } from "../lib/scenes";

function entries() {
  return getTimeline().eras.flatMap((e) => e.entries);
}

function deck(): Plate[] {
  const out: Plate[] = [openingPlate(), ...interludes()];
  for (const e of entries()) {
    const placed = plateForYear(e.year);
    if (placed) out.push(placed.plate);
  }
  const closing = closingPlate();
  if (closing) out.push(closing);
  return out;
}

/**
 * Every slide points at a file that exists.
 *
 * The placements are made by file name in lib/scenes.ts, so a renamed
 * or deleted photograph is a broken full-screen image on the busiest
 * page on the site, and nothing else would notice.
 */
test("every scene's file is on disk", () => {
  for (const s of SCENES) {
    const onDisk = path.join(process.cwd(), "media", s.src.replace(/^\//, ""));
    assert.ok(fs.existsSync(onDisk), `${s.src} has no file at media/${s.src.replace(/^\//, "")}`);
  }
});

/**
 * No photograph appears twice, and none is shipped unused.
 *
 * The closing band is the one deliberate repeat: the Sainte-Croix
 * works carries the 1875 entry and then closes the page, which is the
 * joke — the same building at either end of the century.
 */
test("the deck uses each scene once, and uses all of them", () => {
  const srcs = deck()
    .map((p) => p.src)
    /* The works is the one deliberate repeat; see above. */
    .filter((src) => src !== closingPlate()?.src);
  assert.equal(new Set(srcs).size, srcs.length, `a photograph is shown twice: ${srcs.join(", ")}`);

  const shown = new Set(deck().map((p) => p.src));
  for (const s of SCENES) {
    assert.ok(shown.has(s.src), `${s.src} is in the data and on no slide`);
  }
});

/**
 * The earliest chapter is illustrated from its own period or not at all.
 *
 * This rule used to say the chapter should be bare, because nothing in
 * this archive was older than the 1930s and a picture up there would
 * have been standing in for a connection it did not have. That premise
 * stopped being true: a third of those entries are about Bell & Howell,
 * Kodak and Pathé rather than Bolex, and the trade's own pre-1931
 * advertising is both contemporary and in the public domain.
 *
 * So the test is no longer a count. Every photograph in the chapter has
 * to carry a date, and that date has to be within a few years of the
 * entry it sits on — which is what stops the rule the old one was
 * really enforcing from coming back. One placement is deliberately far
 * out of period and is named here: the Sainte-Croix works the 1875
 * entry opens, photographed in 1996, captioned as such on the slide.
 */
test("the earliest chapter is illustrated from its own period", () => {
  const first = getTimeline().eras[0];
  assert.ok(first, "the chronology should have a first era");

  /**
   * Entries whose picture is knowingly from another time.
   *
   * Both are entries about a company rather than a machine, and
   * neither founding was photographed by anyone whose photograph we
   * may use. 1875 carries the Sainte-Croix works in 1996; 1910 carries
   * Victor Animatograph's own advertising in 1930. Each slide prints
   * the photograph's real date beside the year, which is what keeps
   * this honest rather than decorative. Adding to this set is a
   * decision, not a convenience: the next bare year does not get in
   * just because it is bare.
   */
  const ANACHRONISMS = new Set(["1875", "1910"]);

  for (const entry of first.entries) {
    const placed = plateForYear(entry.year);
    if (!placed) continue;
    assert.ok(
      placed.plate.when,
      `${entry.year}: a picture in the earliest chapter must carry its own date`,
    );
    if (ANACHRONISMS.has(entry.year)) continue;
    const shot = Number(/\d{4}/.exec(placed.plate.when ?? "")?.[0]);
    assert.ok(
      Number.isFinite(shot),
      `${entry.year}: "${placed.plate.when}" has no year in it`,
    );
    assert.ok(
      Math.abs(shot - Number(entry.year)) <= 4,
      `${entry.year} is carrying a picture from ${shot}, which is not its period`,
    );
  }
});

/** Enough of the chronology carries a picture to be worth the machinery. */
test("a good share of the dated entries are illustrated", () => {
  const all = entries();
  const withPicture = all.filter((e) => plateForYear(e.year)).length;
  assert.ok(
    withPicture >= 18,
    `only ${withPicture} of ${all.length} entries have a photograph`,
  );
});

/** Every slide says what it is, who to credit and where the original is. */
test("every plate carries a title, a credit and a link", () => {
  const all = deck();
  assert.ok(all.length >= 25, `${all.length} plates is fewer than expected`);
  for (const p of all) {
    assert.ok(p.title.trim(), `${p.src} has no title`);
    assert.ok(p.credit.trim(), `${p.src} has no credit`);
    assert.ok(p.href.trim(), `${p.src} has nowhere to go`);
    assert.ok(p.alt.trim().length > 20, `${p.src} needs a real alt text`);
  }
});
