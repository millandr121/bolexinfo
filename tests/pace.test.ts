import assert from "node:assert/strict";
import { test } from "node:test";
import { CEILING_MS, FLOOR_MS, dwellFor } from "../lib/pace";
import { getTimeline } from "../lib/timeline";

/*
 * The deck held every year for the same length of time once, and the
 * fix is the kind that quietly comes undone: someone tidies the dwell
 * into a constant and nothing looks broken, it just reads badly again.
 * So the property is asserted rather than the numbers.
 */

test("a short slide holds less than a long one", () => {
  assert.ok(dwellFor(20) < dwellFor(600), "pace should follow the text");
});

test("the dwell stays between its floor and its ceiling", () => {
  for (const n of [0, 1, 40, 300, 5_000, 1_000_000]) {
    const d = dwellFor(n);
    assert.ok(d >= FLOOR_MS, `${n} characters dwelt ${d}ms, under the floor`);
    assert.ok(d <= CEILING_MS, `${n} characters dwelt ${d}ms, over the ceiling`);
  }
  /* A negative length is nonsense rather than an error; it should not
     produce a dwell shorter than the floor. */
  assert.equal(dwellFor(-50), FLOOR_MS);
});

/**
 * Against the real chronology rather than invented numbers.
 *
 * The entries this was written for are the extremes the timeline
 * actually has: the one-line projector years against 1923, which runs
 * to eleven lines. If those two ever dwell the same the pacing has
 * stopped doing anything, whatever the unit tests above say.
 */
test("the chronology's shortest and longest entries are paced apart", () => {
  const lengths = getTimeline()
    .eras.flatMap((era) => era.entries)
    .map((entry) => `${entry.year} ${entry.event}`.length)
    .sort((a, b) => a - b);

  const shortest = lengths[0]!;
  const longest = lengths[lengths.length - 1]!;
  assert.ok(longest > shortest * 2, "the chronology should still have both kinds of entry");
  assert.ok(
    dwellFor(longest) > dwellFor(shortest) * 1.5,
    `shortest entry dwells ${dwellFor(shortest)}ms and longest ${dwellFor(longest)}ms, ` +
      "which is not enough of a difference to notice",
  );
});
