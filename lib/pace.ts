/**
 * How long a slide holds the screen when the chronology plays itself.
 *
 * Pure, and in its own file, so the pace can be tested without mounting
 * the player. components/TimelineCinema.tsx is the only caller.
 *
 * ## Why it is a function of the text
 *
 * The deck used to hold every year for the same length of time, which
 * is wrong in both directions at once. "1931 — Bolex Model D 9.5mm/16mm
 * projector" is six words and sits there after you have finished it.
 * The 1923 entry runs to eleven lines and is whipped away mid-sentence.
 * So the dwell is read off the length of the entry's own text: a floor
 * for the shortest, a ceiling so nothing stalls, and reading speed in
 * between.
 *
 * The numbers were set against reading the slide aloud, which is slower
 * than reading it silently and about right for something that is
 * playing itself to you. They were then taken down a little, because
 * watching it end to end the whole thing dragged.
 */

/** The least any slide holds, however few words are on it. */
export const FLOOR_MS = 1700;

/** Roughly 90 characters a second, which is an unhurried reading pace. */
export const PER_CHARACTER_MS = 11;

/**
 * The most any slide holds.
 *
 * A reader who wants longer than this has already stopped the playback,
 * which is a scroll away and leaves them exactly where the film had
 * reached.
 */
export const CEILING_MS = 8000;

/**
 * The dwell for a slide carrying `characters` of text.
 *
 * Counted on the rendered text of the whole panel, so the year, the
 * entry and the credit line all count towards it — which is right,
 * because they are all things on the screen to be read.
 */
export function dwellFor(characters: number): number {
  const wanted = FLOOR_MS + Math.max(0, characters) * PER_CHARACTER_MS;
  return Math.min(CEILING_MS, wanted);
}
