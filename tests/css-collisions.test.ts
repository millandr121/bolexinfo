import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";

/**
 * One class, one meaning.
 *
 * `.plate` was the small framed thumbnail on every equipment page, a
 * 56-pixel square with a multiply blend. The timeline rebuild then
 * declared `.plate` again, five hundred lines further down, as a
 * full-bleed slide: `width: 100vw` and a negative margin pulling it to
 * the window's left edge.
 *
 * Nothing failed. Every test passed, the build was clean, and the
 * timeline looked right. What broke was every equipment page: each
 * thumbnail became a hundred viewport widths wide, which squeezed the
 * model name and its specifications into a column forty-two pixels
 * across, one letter per line. It shipped, and it sat there for two
 * days until Andrew noticed the Cameras page was in pieces.
 *
 * A screenshot of the timeline could not have caught it and neither
 * could a unit test of either feature. What catches it is this: a bare
 * class selector declared twice in the stylesheet, far apart, is almost
 * always two different people meaning two different things.
 */

const SHARED = [
  /* Equipment thumbnails. The one that actually collided. */
  "plate",
  /* Timeline slides and entries, which own whole screens. */
  "cinema-plate",
  "entry",
  /* Document scans, framed rather than blended. */
  "document",
  /* The decade rail. */
  "decades",
];

/**
 * A block that only sets custom properties is not a second meaning.
 *
 * `.cinema-plate { --t: var(--lit, 1); }` sits with the other motion
 * rules rather than with the layout, on purpose, and setting a variable
 * cannot move anything on its own. What this test is looking for is a
 * second block that lays the element out.
 */
function laysOut(body: string): boolean {
  return body
    .split(";")
    .map((line) => line.trim())
    .filter(Boolean)
    .some((line) => !line.startsWith("--"));
}

test("no shared class is laid out twice in the stylesheet", () => {
  const css = fs.readFileSync("app/globals.css", "utf8");
  for (const name of SHARED) {
    /* A declaration, not a use: the class on its own, followed by the
       opening brace. `.plate img {` and `.plate[data-kind]` are uses of
       it and are fine. */
    const declaration = new RegExp(`^\\.${name}\\s*\\{([^}]*)\\}`, "gm");
    const blocks = [...css.matchAll(declaration)].filter((m) => laysOut(m[1] ?? ""));
    assert.equal(
      blocks.length,
      1,
      `.${name} is laid out ${blocks.length} times; two meanings for one class is how the equipment pages broke`,
    );
  }
});
