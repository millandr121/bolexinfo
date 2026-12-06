import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";

/*
 * public/_headers, which is the one file here that changes how the site
 * behaves without changing anything you can see.
 *
 * Two different things are locked in below, and the second is the reason
 * this file exists at all.
 *
 * The caching rules are an optimisation and a wrong one costs speed. The
 * rules on /original/* are not: the preserved 2013 pages still contain
 * live calls to AddThis, an eBay affiliate widget and Michael's own Google
 * Analytics, and the Content-Security-Policy is the only thing stopping a
 * reader's address and referring page being handed to three companies for
 * no benefit. The pages cannot be edited to remove those calls, because
 * editing them would alter the record.
 *
 * So the policy lives in a header, and a header is easy to lose. Caching
 * was added to that same block on 6 December 2026, and an edit like that
 * is exactly how a CSP goes missing: nothing breaks, nothing looks wrong,
 * and the leak is invisible from the outside.
 */

function headers(): string {
  return fs.readFileSync("public/_headers", "utf8");
}

/** The rules under one path pattern, up to the next pattern at column 0. */
function block(path: string): string {
  const text = headers();
  const start = text.indexOf(`\n${path}\n`);
  assert.notEqual(start, -1, `_headers has no block for ${path}`);
  const rest = text.slice(start + path.length + 2);
  const next = rest.search(/\n\/\S*\n/);
  return next === -1 ? rest : rest.slice(0, next);
}

test("the preserved original site keeps its privacy rules", () => {
  const original = block("/original/*");

  assert.match(
    original,
    /X-Robots-Tag:\s*noindex/,
    "the 2013 pages must stay out of search results, or they compete with the restoration",
  );

  const csp = /Content-Security-Policy:(.*)/.exec(original)?.[1] ?? "";
  assert.ok(csp, "the preserved pages must carry a Content-Security-Policy");
  for (const directive of [
    "default-src 'self'",
    "script-src 'none'",
    /* The one that actually does the work: an <img> beacon is not a
       script and loads even inside the sandbox. */
    "img-src 'self' data:",
    "connect-src 'none'",
    "frame-src 'none'",
    "form-action 'none'",
  ]) {
    assert.ok(
      csp.includes(directive),
      `the policy on /original/* has lost "${directive}", which is what keeps the dead AddThis, eBay and Analytics calls from reaching anybody`,
    );
  }
});

/*
 * The hashed assets, which are the whole point of the caching change.
 *
 * A filename like main-app-e318ac43286a8847.js contains a digest of its own
 * bytes, so that URL can never serve anything different. Ten of them load
 * on every page. Before this they were served with max-age=14400 and
 * must-revalidate, so every repeat reader re-checked ten files every four
 * hours for files that cannot change.
 */
test("content-hashed assets are cached for a year and never revalidated", () => {
  const next = block("/_next/static/*");
  const cc = /Cache-Control:(.*)/.exec(next)?.[1] ?? "";
  assert.ok(cc, "/_next/static/* must set a Cache-Control");
  assert.match(cc, /max-age=31536000/, "hashed assets should be cached for a year");
  assert.match(cc, /immutable/, "hashed assets should not be revalidated at all");
  assert.doesNotMatch(
    cc,
    /must-revalidate|no-cache|max-age=0/,
    `"${cc.trim()}" asks for a round trip on a file that cannot have changed`,
  );
});

test("the heavy, unchanging material is cached for a useful length of time", () => {
  /* Photographs are not content-hashed, so a week rather than a year: a
     recropped plate should reach people in days. The scans are documents
     printed in 1959 and 1971 and are 26 MB, so a month. */
  const WEEK = 604800;
  for (const [path, atLeast] of [
    ["/images/*", WEEK],
    ["/sourced/*", WEEK],
    ["/archival/*", WEEK],
    ["/manuals/*", WEEK * 4],
    ["/original/*", WEEK * 4],
  ] as const) {
    const cc = /Cache-Control:(.*)/.exec(block(path))?.[1] ?? "";
    const age = Number(/max-age=(\d+)/.exec(cc)?.[1]);
    assert.ok(
      Number.isFinite(age) && age >= atLeast,
      `${path} is cached for ${cc.trim() || "nothing"}, which is less than it is worth`,
    );
  }
});

/*
 * And the HTML is deliberately NOT given a long life here. Pages are
 * rebuilt and redeployed often, and a reader holding yesterday's copy of a
 * page is a worse outcome than a slightly slower first byte. Edge caching
 * for HTML, if it is ever wanted, belongs in a Cache Rule where it can be
 * purged on deploy, not in a header that browsers obey for hours.
 */
test("no rule gives the pages themselves a long cache", () => {
  const text = headers();
  for (const pattern of ["/*", "/", "/cameras/*", "/index.html"]) {
    const start = text.indexOf(`\n${pattern}\n`);
    assert.equal(
      start,
      -1,
      `_headers now has a block for ${pattern}; if that sets a long Cache-Control, readers will hold stale pages after a deploy`,
    );
  }
});
