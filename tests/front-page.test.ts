import assert from "node:assert/strict";
import { test } from "node:test";
import fs from "node:fs";

test("the front page keeps its three doors", { skip: !fs.existsSync("out/index.html") }, () => {
  const html = fs.readFileSync("out/index.html", "utf8");
  for (const href of ["/technicians", "/manuals", "facebook.com/groups"]) {
    assert.ok(html.includes(href), `${href} is missing from the front page`);
  }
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
