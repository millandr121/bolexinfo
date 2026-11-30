/**
 * The one line under a model's name in a list.
 *
 * It used to be a count: "17 specifications", or "added since" where
 * there were none. Both were about the archive rather than the camera.
 * Knowing that a page holds seventeen rows tells a reader nothing they
 * wanted; "added since" told them about this project's own history
 * with Michael's site, which the comparison view already shows them
 * properly and which is nobody's reason for being on the Cameras page.
 *
 * So the line says what makes the model itself different: the first
 * sentence of its own summary. "The first Bolex Super 8 model."
 * "Improved on the 150 Super." "Introduced in 1969 as a lower-priced
 * option to the 155/160 series." That is the thing somebody scanning
 * sixty-seven cameras is actually looking for.
 */

/** Longer than this and it stops being a glance. */
const LIMIT = 92;

/**
 * Whether a sentence only says the name again.
 *
 * Two of the sixty-seven cameras have summaries that read "Bolex Auto
 * Cine A camera for 16mm film", which is the heading, the format
 * column and nothing else. Those get no line at all. Silence is
 * honest; a restatement is the same noise the count was.
 */
function restatesTheName(sentence: string, name: string): boolean {
  const strip = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (strip(sentence).startsWith(`bolex${strip(name)}`)) return true;
  return /^(the )?bolex .{0,45}\b(camera|projector)\b/i.test(sentence);
}

/**
 * The first sentence of `summary`, where it says something.
 *
 * Returns undefined rather than an empty string so a caller has to
 * decide what an absent line looks like instead of rendering a blank
 * one and leaving a gap in the grid.
 */
export function distinctionFor(
  model: { name: string; summary?: string | null },
): string | undefined {
  const summary = (model.summary ?? "").trim();
  if (!summary) return undefined;

  /* Split on a full stop followed by a space, so "16mm." inside a
     measurement does not end the sentence early. */
  const first = summary.split(/(?<=\.)\s+/)[0]?.trim() ?? "";
  if (!first || restatesTheName(first, model.name)) return undefined;

  const sentence = first.replace(/\.$/, "");
  if (sentence.length <= LIMIT) return sentence;

  /* Too long: cut at the last word boundary that fits rather than
     mid-word, and mark it so nobody reads a truncation as the whole
     thought. */
  const cut = sentence.slice(0, LIMIT);
  const space = cut.lastIndexOf(" ");
  return `${(space > 40 ? cut.slice(0, space) : cut).replace(/[,;:]$/, "")}…`;
}
