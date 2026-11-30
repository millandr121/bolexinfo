import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

/**
 * No script may work out where it lives from a file URL's `pathname`.
 *
 * `new URL(import.meta.url).pathname` is correct on Linux and wrong on
 * Windows, where it yields "/C:/Users/Some%20Name/project/scripts":
 * a leading slash, so `path.resolve` builds "C:\C:\Users\...", and
 * percent-encoded spaces that match no folder on disk.
 *
 * It cost a real evening. Seven scripts had it, every one of them
 * passed here and in CI, and the first person to run them on a desktop
 * with a space in their user name got "corpus file missing" followed by
 * a write to a path that cannot exist. `fileURLToPath` is the correct
 * conversion and this test is here because nothing else would notice
 * the day somebody writes the short version again.
 */
test("scripts find their own directory in a way that works on Windows", () => {
  const dir = "scripts";
  const offenders: string[] = [];
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith(".ts")) continue;
    const source = fs.readFileSync(path.join(dir, name), "utf8");
    /* Only the real mistake: taking .pathname off a URL built from
       import.meta.url. Mentioning either in a comment is fine. */
    if (/new URL\(\s*import\.meta\.url\s*\)\s*\.pathname/.test(source)) {
      offenders.push(name);
    }
  }
  assert.deepEqual(
    offenders,
    [],
    `use fileURLToPath(import.meta.url) instead of .pathname in: ${offenders.join(", ")}`,
  );
});
