import assert from "node:assert/strict";
import { test } from "node:test";
import { distinctionFor } from "../lib/distinction";
import { getCameraRecords } from "../lib/museum";

/*
 * The line under a model's name used to read "17 specifications", and
 * "added since" where there were none. Both described the archive
 * rather than the camera. This is the replacement and these are the
 * ways it could quietly go wrong again.
 */

test("a summary that says something becomes the line", () => {
  assert.equal(
    distinctionFor({ name: "150 Super", summary: "The first Bolex Super 8 model. Unconventional design." }),
    "The first Bolex Super 8 model",
  );
});

test("a summary that only says the name again gives no line", () => {
  for (const name of ["Auto Cine A", "Auto Cine B"]) {
    assert.equal(
      distinctionFor({ name, summary: `Bolex ${name} camera for 16mm film` }),
      undefined,
      `${name} should stay silent rather than repeat its own heading`,
    );
  }
  assert.equal(distinctionFor({ name: "H-16", summary: "" }), undefined);
  assert.equal(distinctionFor({ name: "H-16" }), undefined);
});

test("a long sentence is cut at a word and marked", () => {
  const line = distinctionFor({
    name: "Test",
    summary:
      "A very long opening sentence indeed, one that runs past any reasonable " +
      "length for a single glance down a list of sixty-seven cameras.",
  });
  assert.ok(line);
  assert.ok(line.length <= 95, `${line.length} characters is not a glance`);
  assert.ok(line.endsWith("…"), "a cut sentence should say it was cut");
  assert.doesNotMatch(line, /\s…$/, "no space before the ellipsis");
});

/**
 * Against the real catalogue, not invented strings.
 *
 * The point of the change is that most cameras now say something
 * useful. If a data edit ever leaves most of them silent, the list is
 * back to being a column of bare names and nobody would see a failing
 * test unless it is this one.
 */
test("most of the catalogue has something to say for itself", () => {
  const models = getCameraRecords();
  const speaking = models.filter((m) => distinctionFor(m) !== undefined);
  assert.ok(models.length > 20, "expected a catalogue to check");
  assert.ok(
    speaking.length >= models.length * 0.9,
    `only ${speaking.length} of ${models.length} cameras have a distinguishing line`,
  );
});

test("no line is a bare count", () => {
  for (const m of getCameraRecords()) {
    const line = distinctionFor(m);
    if (!line) continue;
    assert.doesNotMatch(
      line,
      /^\d+ (specification|photograph)/i,
      `${m.name} is back to counting rows`,
    );
  }
});
