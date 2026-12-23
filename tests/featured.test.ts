import assert from "node:assert/strict";
import { test } from "node:test";
import fs from "node:fs";
import path from "node:path";
import { FEATURED_LINKS } from "../lib/featured";
import { getCameraRecords, getProjectorRecords } from "../lib/museum";

test("every rotating card points at a page that exists", () => {
  for (const link of FEATURED_LINKS) {
    const segment = link.href.replace(/^\//, "");
    const page = path.join(process.cwd(), "app", segment, "page.tsx");
    assert.ok(fs.existsSync(page), `${link.href} has no page at app/${segment}/page.tsx`);
    assert.ok(link.label.trim().length > 0, `${link.href} needs a label`);
    assert.ok(link.blurb.trim().length > 0, `${link.href} needs a blurb`);
  }

  const hrefs = FEATURED_LINKS.map((l) => l.href);
  assert.equal(new Set(hrefs).size, hrefs.length, `the rotation repeats itself: ${hrefs.join(", ")}`);
});

test("the front page links every one of them", { skip: !fs.existsSync("out/index.html") }, () => {
  const html = fs.readFileSync("out/index.html", "utf8");
  for (const link of FEATURED_LINKS) assert.ok(html.includes(link.blurb), `${link.label} is missing`);
});

test("the front page leads with the lookup, not with statistics", { skip: !fs.existsSync("out/index.html") }, () => {
  const html = fs.readFileSync("out/index.html", "utf8");
  assert.match(html, /Everything Bolex\s*(?:<br\/?>)?\s*ever made, in one place/);
  assert.match(html, /id="serial-input"/, "the serial lookup must be on the front page");
  assert.match(html, /id="identify"/, "the hero button needs something to jump to");
  assert.ok(
    !html.includes("Models catalogued"),
    "the statistics row was replaced by the three quick links",
  );
});

/*
 * The hero gives its counts in words, because a sentence reads better
 * there than a row of figures. Words cannot be derived from the data the
 * way a rendered count can, so this reads the words back out of the
 * built page and turns them into numbers, rather than carrying a copy of
 * the numbers here. A test holding its own copy of the answer goes stale
 * in exactly the same way the page does, which is how this one came to
 * be asserting fifty-five after the page had moved on.
 */
const NUMBER_WORDS: Record<string, number> = {
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
  sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20,
  thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80,
  ninety: 90, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
  eight: 8, nine: 9,
};

/** "Fifty-six" or "eighteen" to a number. Tens and units only, which is
 *  all the catalogue will plausibly need. */
function spelled(word: string): number {
  return word
    .toLowerCase()
    .split("-")
    .reduce((total, part) => total + (NUMBER_WORDS[part] ?? Number.NaN), 0);
}

/*
 * Read from the source, not from out/.
 *
 * Every other built-page test here skips when there is no build, and CI
 * runs the tests before the build, so a guard would have meant this one
 * never ran where it matters. The sentence lives in app/page.tsx and the
 * words are what go stale, so reading the source checks the same thing
 * and checks it on every push. This test failed in CI exactly once, for
 * exactly this reason, which is how it came to be written this way.
 */
test("the hero's spelled-out counts still match the catalogue", () => {
  const html = fs.readFileSync("app/page.tsx", "utf8");
  const sentence = /([A-Za-z-]+) cameras, ([a-z-]+) projectors/.exec(html);
  assert.ok(sentence, "the hero sentence giving the counts in words has moved or changed shape");

  assert.equal(
    spelled(sentence[1]!),
    getCameraRecords().length,
    `the front page says "${sentence[1]} cameras" but there are ${getCameraRecords().length}`,
  );
  assert.equal(
    spelled(sentence[2]!),
    getProjectorRecords().length,
    `the front page says "${sentence[2]} projectors" but there are ${getProjectorRecords().length}`,
  );
});
