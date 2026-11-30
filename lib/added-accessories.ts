/**
 * The accessories that did not come off one of Michael's pages, shaped like
 * the ones that did.
 *
 * There are three: the Bolex Stereo, the underwater housing for the
 * electric H-16, and the Pellegrini-Piek variable shutter. Each was written
 * up from Paillard's own paper or a dealer's booklet, and each has an entry
 * that cites it.
 *
 * They used to be handed to the accessories index with the type "Added by
 * this archive", which is not a kind of accessory. Two things followed from
 * that, and the second was the real cost:
 *
 *  1. They sat under a heading of their own, sorted by who wrote them up
 *     rather than by what they are, so somebody looking for an underwater
 *     housing found one of the two and not the other.
 *  2. They were missing from the browse shelf altogether. That index is
 *     built by walking ACCESSORY_TYPES, and a type not on the list has no
 *     shelf to sit on, so three objects with perfectly good pages could not
 *     be reached from any other object's page.
 *
 * So the mapping lives here, in one place, and both the index and the shelf
 * read it. Each takes the type its nearest relative already carries: the
 * Stereo beside the Stereo Kit under lens accessories, both housings under
 * Miscellaneous with the 1955 one.
 */
import { getAddedRecords } from "./museum";
import type { AccessoryItem } from "./accessory-types";

const TYPES: Record<string, string> = {
  stereo: "Filters & Lens Accessories",
  "underwater-housing-electric": "Miscellaneous",
  "pellegrini-piek-variable-shutter": "Miscellaneous",
};

export function getAddedAccessoryItems(): AccessoryItem[] {
  return getAddedRecords("accessories").map((m) => ({
    slug: m.slug,
    name: m.name,
    type: TYPES[m.slug] ?? "Miscellaneous",
    /* Its own decade where it has a year, so it falls into the chronology
       rather than into a bucket off the end of it. */
    decade: m.introduced ? Math.floor(m.introduced / 10) * 10 : null,
    year: m.introduced ?? null,
    description: m.summary ?? "",
    images: m.images.map((i) => ({
      src: i.src,
      alt: i.alt ?? m.name,
      ...(i.credit ? { credit: i.credit } : {}),
    })),
    sources: [],
    from: { page: "", heading: null, originalPath: "" },
  }));
}
