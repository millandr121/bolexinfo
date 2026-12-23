import { Chapter } from "@/components/Chapter";
import type { Metadata } from "next";
import Link from "next/link";
import { AccessoryBrowser } from "@/components/AccessoryBrowser";
import { getAccessoryItems } from "@/lib/accessory-items";
import { getAddedAccessoryItems } from "@/lib/added-accessories";
import { getRecoveredSection } from "@/lib/recovered";

export const metadata: Metadata = {
  title: "Accessories",
  description:
    "Every Bolex accessory the archive holds, one object at a time: motors, viewfinders, filters, cases, tripods, grips and editing equipment, by type or by year.",
};

export default function AccessoriesPage() {
  const items = getAccessoryItems();
  /* Shaped and categorised in lib/added-accessories, so the browse shelf
     reads the same mapping rather than a second copy of it. */
  const added = getAddedAccessoryItems();
  const pages = getRecoveredSection("accessories");
  const dated = items.filter((i) => i.year).length;

  return (
    <div className="pb-8">
      <Chapter
        word="Accessories"
        plate="accessories"
        verse={["Reels and their cans,", "filters, grips, a second eye:", "everything that travelled", "in the case beside it."]}
      >
        <p className="mt-4 max-w-2xl text-[var(--fg-soft)] leading-relaxed">
          Most were made by Paillard in Switzerland, joined over the years by the American Bolex
          Company&rsquo;s own line and by aftermarket makers. {items.length + added.length} objects,
          each with its own page.
        </p>
        {/*
         * Saying how the dating works, once, at the top. People arrive here
         * holding something and wanting to know what year it is from, and
         * the honest answer for most of these is the decade. Better to say
         * that plainly than to let a reader assume every date is firm.
         */}
        <p className="mt-4 max-w-2xl font-[family-name:var(--font-mono)] text-xs leading-relaxed text-[var(--fg-soft)]">
          {dated} of them carry a year the original writing actually states. The rest show the
          decade of the page they were documented on, which is all that is known. A decade is
          never shown as though it were a year.
        </p>
      </Chapter>

      <AccessoryBrowser items={[...added, ...items]} />

      {/*
       * Michael's own pages, kept and linked rather than replaced. They carry
       * things an item list cannot: the order he put objects in, and what he
       * wrote about a group as a whole.
       *
       * What used to be here was a paragraph explaining that everything above
       * had been lifted out of them word for word. True, and the reader's
       * least pressing concern: it described this project's method where a
       * heading and the links do the actual work.
       */}
      <section className="mt-16 border-t border-[var(--line)] pt-6" aria-labelledby="original">
        <h2
          id="original"
          className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-[var(--accent)]"
        >
          Accessories by type and decade
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-[family-name:var(--font-mono)] text-[0.7rem]">
          {pages.map((page) => (
            <li key={page.slug}>
              <Link
                href={`/accessories/${page.slug}`}
                className="text-[var(--fg-soft)] underline underline-offset-4 hover:text-[var(--accent)]"
              >
                {page.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
