import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { getCameraRecords, getProjectorRecords } from "../lib/museum";

/*
 * Who said what, and the one way this site could quietly lie.
 *
 * Nearly every object page is Michael Tisdale's own research and says so.
 * Some models are not his, and those credit the documents they were
 * written from instead. The case that caught the page out is a third: a page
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

/*
 * The house language, held.
 *
 * Several places used to label an entry by who added it rather than by what
 * it is: "Added by this archive" as an accessory category, "Added since" at
 * the head of a credit, paragraphs explaining that items had been lifted
 * out of Michael's pages word for word. All of it made this project the
 * subject of pages that are supposed to be about cameras, and the category
 * version did real damage: three accessories sat in a bucket of their own
 * instead of beside the objects they belong with, and were missing from the
 * browse shelf entirely because the shelf is built from the type list.
 *
 * Checked against the built pages rather than the source, because the words
 * could come back through a data file as easily as through a component.
 */
test(
  "no page labels an entry by who added it",
  { skip: !fs.existsSync("out/accessories.html") },
  () => {
    const BANNED = [
      "Added by this archive",
      "Added since.",
      "never covered this model",
      "lifted out of them, word for word",
    ];
    const pages = [
      "out/accessories.html",
      "out/lenses.html",
      "out/ephemera.html",
      "out/links.html",
      "out/cameras/16pro.html",
      "out/accessories/stereo.html",
    ].filter((f) => fs.existsSync(f));
    assert.ok(pages.length >= 4, "expected the built pages to check against");

    for (const file of pages) {
      const html = fs.readFileSync(file, "utf8");
      for (const phrase of BANNED) {
        assert.ok(
          !html.includes(phrase),
          `${file} says "${phrase}", which describes this project rather than the thing on the page`,
        );
      }
    }
  },
);

/*
 * And the shelf reaches everything, which is the other half of the same
 * change. A lens page and an accessory page each render their own component
 * rather than ObjectPage, and both used to dead-end: no way out but the
 * breadcrumb, on the two sections with the most items in them.
 */
test(
  "every kind of object page can be browsed out of",
  { skip: !fs.existsSync("out/cameras/h16.html") },
  () => {
    const pages = [
      "out/cameras/h16.html",
      "out/projectors/185.html",
      "out/lenses/lyset.html",
      "out/accessories/stereo.html",
    ];
    for (const file of pages) {
      assert.ok(fs.existsSync(file), `${file} should have been exported`);
      assert.match(
        fs.readFileSync(file, "utf8"),
        /Browse more equipment/,
        `${file} has no way out of it but the breadcrumb`,
      );
    }
  },
);

/*
 * The 16 Pro photographs are offline pending permission. Cesar Ballesteros
 * Dominguez was credited for them but never asked, and a credit is not a
 * permission: it is the weaker half of the argument this site makes about
 * Michael Tisdale's own pages.
 *
 * Taking them down meant touching four places — the images array, the
 * thumbnail, the staged media directory, the build output. This test is the
 * one that notices if any of them comes back. Restoring the photographs is a
 * decision for whoever gets an answer from him, and it includes deleting
 * this test. See research/pending-media/16pro/PROVENANCE.md.
 */
test(
  "nothing serves the 16 Pro photographs while permission is pending",
  { skip: !fs.existsSync("out/cameras/16pro.html") },
  () => {
    const page = fs.readFileSync("out/cameras/16pro.html", "utf8");
    assert.ok(
      !page.includes("/sourced/cameras/16pro"),
      "the 16 Pro page is serving photographs that are on hold pending permission",
    );
    assert.ok(
      !page.includes("Ballesteros"),
      "the 16 Pro page still credits a photographer whose photographs are on hold",
    );

    const index = fs.readFileSync("out/cameras.html", "utf8");
    assert.ok(
      !index.includes("/sourced/cameras/16pro"),
      "the cameras index is still thumbnailing a 16 Pro photograph that is on hold",
    );

    assert.ok(
      !fs.existsSync("public/sourced/cameras/16pro"),
      "the 16 Pro photographs are staged for deployment again",
    );
  },
);
