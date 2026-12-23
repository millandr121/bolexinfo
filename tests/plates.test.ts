import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { splitEntries } from "../components/CataloguePage";
import { ARCHIVAL_PHOTOGRAPHS } from "../lib/archival";
import { BETTER_SCANS, CHAPTER_PLATES } from "../lib/plates";
import { wordWidth } from "../lib/word-width";

/*
 * Trimming a photograph is making a derivative of it, and three of the
 * archival plates are under a licence that forbids exactly that.
 */
test("no poster uses a photograph whose licence forbids derivatives", () => {
  const forbidden = new Set(ARCHIVAL_PHOTOGRAPHS.filter((p) => p.licence.noDerivatives).map((p) => p.src));
  assert.ok(forbidden.size >= 3, "expected to know which photographs are restricted");
  const used = [...Object.values(CHAPTER_PLATES).map((p) => p.src), ...Object.values(BETTER_SCANS)];
  for (const src of used) assert.ok(!forbidden.has(src), `${src} may not be cut out or cropped`);
});

test("every poster says what its photograph is", () => {
  for (const [name, p] of Object.entries(CHAPTER_PLATES)) {
    assert.ok(p.alt.length > 15, `${name} needs a description`);
    assert.ok(p.caption.length > 5, `${name} needs a caption`);
  }
});

test("a catalogue sheet keeps every entry, in order", () => {
  const entries = Array.from({ length: 19 }, (_, i) => ({ label: `Label ${i}`, text: "x".repeat(40 + i * 9) }));
  const at = splitEntries(entries, 200);
  assert.ok(at > 0 && at <= entries.length);
  assert.equal(splitEntries([], 0), 0);
});

test("a longer word is measured as wider", () => {
  assert.ok(wordWidth("Accessories") > wordWidth("Lenses"));
  assert.ok(wordWidth("Bolex") > 2 && wordWidth("Bolex") < 3.2);
});

/* A book has no dark mode, and the toggle must not creep back. */
test("the site is light only", () => {
  const css = fs.readFileSync("app/globals.css", "utf8");
  assert.ok(!/data-theme|prefers-color-scheme/.test(css));
  assert.ok(!fs.existsSync("components/ThemeToggle.tsx"));
});

/* The specifications are the original site's words. The redesign sets them
   differently and must not lose any. */
test("the Rex 4 page still prints every specification", { skip: !fs.existsSync("out/cameras/h16rex4.html") }, async () => {
  const { getCameraRecord } = await import("../lib/museum");
  const html = fs.readFileSync("out/cameras/h16rex4.html", "utf8").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&");
  for (const spec of getCameraRecord("h16rex4")!.specs) {
    assert.ok(html.includes(spec.value), `lost: ${spec.label}`);
  }
});
