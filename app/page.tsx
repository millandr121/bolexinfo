import Link from "next/link";
import { CHAPTER_PLATES } from "@/lib/plates";
import { DoorWheel, type Door } from "@/components/DoorWheel";
import { LookupCta } from "@/components/LookupCta";
import { OriginalFrame } from "@/components/OriginalFrame";
import { SerialLookup } from "@/app/serials/SerialLookup";
import { getSerialDataset } from "@/lib/content";
import { serialModels } from "@/lib/serial-models";
import { FEATURED_LINKS } from "@/lib/featured";
import { FACEBOOK_GROUP_URL } from "@/lib/community";

/* The two that never change, then the three that used to take turns in the
   last card. A wheel has room for all of them. */
const DOORS: readonly Door[] = [
  {
    href: FACEBOOK_GROUP_URL,
    label: "Ask the group",
    blurb:
      "Advice, answers, manuals, and buying and selling. The Bolex group on Facebook, busy most days.",
    external: true,
  },
  {
    href: "/technicians",
    label: "Find a technician",
    blurb: "Who services, repairs and converts these cameras, and how current each listing is.",
  },
  ...FEATURED_LINKS,
];

export default function HomePage() {
  const dataset = getSerialDataset();
  const models = serialModels();

  return (
    <>
      {/*
       * Both editions are served on the front page and CSS shows one of them,
       * from the attribute the inline script sets before paint. A desktop
       * visitor with no stored choice opens on the preserved site; a phone
       * visitor opens on this one, which is the only one of the two that was
       * built to be read on a phone. Whatever anyone toggles to is remembered
       * and wins from then on.
       *
       * The frame is lazily loaded, so the visitors who are shown this edition
       * never fetch the other one.
       */}
      <div className="original-edition">
        <OriginalFrame lazy />
      </div>

      <div className="modern-edition">
        {/*
         * One picture, one search, five small links, and the footer.
         *
         * The front page leads with the lookup because that is what people
         * arrive holding: a camera with a number stamped inside the film
         * chamber and no idea what it is. Everything else is a menu away, so
         * the rest of the screen is left to the photograph.
         */}
        <section className="home">
          <div className="home-info">
            <div>
              <p className="fig">A resource for Bolex collectors and enthusiasts</p>
              <h1>
                Everything Bolex
                <br />
                ever made, in one place
              </h1>
            </div>
            <div className="slip-place">
            {/* On the side the boy is looking towards. */}
          <div id="identify" className="search-slip">
            {dataset.ranges.length > 0 ? (
              <SerialLookup rows={dataset.ranges} models={models} />
            ) : (
              <p>
                The serial tables have not been extracted yet. The lookup activates as soon as they
                are.
              </p>
            )}
            {/* Why the filter offers two kinds and not three: the recovered
                lens and accessory pages carry no serial tables at all. */}
            <p className="slip-note">
              Lenses and accessories were never serial-numbered.{" "}
              <Link href="/serials">The complete table →</Link>
            </p>
          </div>
            </div>
          </div>

          <figure className="home-photo">
            <picture>
              <source media="(min-width: 75rem)" srcSet="/plates/chapter/father-wide.webp" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/plates/chapter/father.webp"
                alt={CHAPTER_PLATES.father.alt}
                fetchPriority="high"
              />
            </picture>
            <figcaption className="fig">{CHAPTER_PLATES.father.caption}</figcaption>
          </figure>
            <div className="home-counts">
              {/* A test keeps these counts honest if the catalogue grows. */}
              <p>
                Sixty-seven cameras, twenty-seven projectors, the lenses and accessories that went
                with them, and the paper that sold them, verified and kept.
              </p>
              <p className="home-links">
                <LookupCta>Identify my Bolex</LookupCta>
                <Link href="/cameras">Browse the cameras</Link>
              </p>
            </div>
        </section>

        <DoorWheel doors={DOORS} />
      </div>
    </>
  );
}
