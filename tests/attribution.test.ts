import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { getCameraRecords, getProjectorRecords } from "../lib/museum";

/*
 * Who said what, and the one way this site could quietly lie.
 *
 * Nearly every object page is Michael Tisdale's own research and says so.
 * A handful of models he never covered were added since, and those say
 * that instead. The case that caught the page out is the third one: a page
 * that is his, whose specifications and photographs are his, but whose
 * description was written here out of somebody else's sources because he
 * left it blank.
 *
 * The Auto Cine A and B are both like that, and the first version of them
 * shipped under a line reading "Specifications, serial ranges and
 * photographs by Michael Tisdale" and nothing else, which put a contested
 * claim about who built those cameras into the mouth of a man who never
 * made it. Nothing on the page looked wrong. That is why this is a test
 * rather than a note.
 */

function records() {
  return [...getCameraRecords(), ...getProjectorRecords()];
}

test("a listed source is usable: it has a title, and a link where there is one", () => {
  let found = 0;
  for (const model of records()) {
    for (const source of model.sources ?? []) {
      found++;
      assert.ok(source.title.trim(), `${model.slug} has a source with no title`);
      if (source.url !== undefined) {
        assert.match(
          source.url,
          /^https?:\/\//,
          `${model.slug}: "${source.title}" has a url that is not one`,
        );
      }
    }
  }
  assert.ok(found > 0, "expected some sourced entries to check");
});

/*
 * The claim this is really about. A page of Michael's that carries writing
 * from elsewhere has to name where it came from, on the page, next to his
 * credit rather than instead of it.
 */
test(
  "a recovered page with outside sources credits both",
  { skip: !fs.existsSync("out/cameras/autocine-a.html") },
  () => {
    for (const slug of ["autocine-a", "autocine-b"]) {
      const file = path.join("out", "cameras", `${slug}.html`);
      const html = fs.readFileSync(file, "utf8");

      assert.match(html, /Michael Tisdale/, `${slug} should still credit Michael`);

      const model = getCameraRecords().find((m) => m.slug === slug);
      assert.ok(model, `${slug} should be in the catalogue`);
      assert.ok(
        model.recovered,
        `${slug} is meant to be one of Michael's own pages; if that changed, this test is testing the wrong thing`,
      );
      assert.ok(
        (model.sources ?? []).length > 0,
        `${slug} has a written description, so it needs its sources`,
      );

      for (const source of model.sources ?? []) {
        if (!source.url) continue;
        assert.ok(
          html.includes(source.url),
          `${slug} does not link ${source.url}, so its description is credited to Michael alone`,
        );
      }
    }
  },
);
