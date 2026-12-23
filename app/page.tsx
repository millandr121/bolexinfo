import Link from "next/link";
import { Chapter } from "@/components/Chapter";
import { Specimen } from "@/components/Specimen";
import { PlateCard } from "@/components/PlateCard";
import { CHAPTER_PLATES } from "@/lib/plates";
import { OriginalFrame } from "@/components/OriginalFrame";
import { SerialLookup } from "@/app/serials/SerialLookup";
import { getSerialDataset } from "@/lib/content";
import { serialModels } from "@/lib/serial-models";
import { FEATURED_LINKS } from "@/lib/featured";
import { FACEBOOK_GROUP_URL } from "@/lib/community";

const COLLECTION = [
  { href: "/cameras", name: "Cameras", line: "From the Auto Cine to the last Super 8.", src: "/plates/chapter/h8.webp", ink: "red" },
  { href: "/projectors", name: "Projectors", line: "Silent, sound, and every gauge between.", src: "/plates/chapter/duo.webp", ink: "green" },
  { href: "/lenses", name: "Lenses", line: "Switar, Yvar, Pan Cinor and the rest.", src: "/plates/chapter/lenses.webp", ink: "lake" },
  { href: "/accessories", name: "Accessories", line: "Grips, meters, titlers, housings.", src: "/plates/chapter/accessories.webp", ink: "orange" },
  { href: "/ephemera", name: "Ephemera", line: "The paper that sold them.", src: "/plates/chapter/ephemera.webp", ink: "navy" },
] as const;

const COVERS = [
  { src: "catalogue-1946-cover", alt: "Bolex catalogue, 1946" },
  { src: "reporter-1971-orange", alt: "Bolex Reporter, 1971, an orange cover crossed by strips of film" },
  { src: "ballerina-1955", alt: "Brochure for the H16 with filter slot, a ballerina on pointe" },
  { src: "reporter-buying-guide", alt: "Bolex Reporter, 16mm product buying guide, magenta" },
  { src: "stereo-manual-1952", alt: "Bolex Stereo instruction manual, 1952, red" },
  { src: "reporter-1970-canyon", alt: "Bolex Reporter, 1970, a river in a blue canyon" },
  { src: "two-new-16mm", alt: "Brochure for two new 16mm models, orange" },
  { src: "reporter-eyes-cover", alt: "Bolex Reporter, 1968, two eyes on black" },
] as const;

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
         * The front page leads with the lookup because that is what people
         * arrive holding: a camera with a number stamped inside the film
         * chamber and no idea what it is. The Rex 4 sits behind the search
         * slip and runs off the page, so what shows past it is the half with
         * the lens on.
         */}
        <section className="home">
          <Chapter
            as="p"
            word="Bolex"
            plate="rex4"
            verse={["Wind the spring until it holds.", "Turn the lens to the window.", "Everything after that", "is light."]}
          >
            <p className="fig">A resource for Bolex collectors and enthusiasts</p>
            <h1 className="home-title">Everything Bolex ever made, in one place</h1>
            {/* A test keeps these counts honest if the catalogue grows. */}
            <p>
              Sixty-seven cameras, twenty-seven projectors, the lenses and accessories that went
              with them, and the paper that sold them, verified and kept.
            </p>
          </Chapter>

          {/* Typing grows the slip downward, so the answer arrives without
              covering anything. */}
          <div id="identify" className="search-slip">
            {dataset.ranges.length > 0 ? (
              <SerialLookup rows={dataset.ranges} models={models} />
            ) : (
              <p>The serial tables have not been extracted yet.</p>
            )}
            <p className="mt-4 text-sm">
              Lenses and accessories were never serial-numbered.{" "}
              <Link href="/serials" className="text-[var(--accent)] underline underline-offset-4">
                The complete table →
              </Link>
            </p>
          </div>
        </section>

        <section aria-labelledby="collection">
          <h2 id="collection" className="part">
            The collection
          </h2>
          <ul className="spreads">
            {COLLECTION.map((c) => (
              <li key={c.href}>
                <PlateCard href={c.href} name={c.name} src={c.src} ink={c.ink}>
                  <p className="mt-1.5 text-lg leading-snug text-[var(--fg-soft)]">{c.line}</p>
                </PlateCard>
              </li>
            ))}
          </ul>
        </section>

        <Specimen
          title="H-16 Rex 4"
          subtitle="The spring-wound Bolex"
          note="Sainte-Croix, Switzerland"
          no="No 1"
          motto="Wound by hand."
          lines={["A hundred feet of film", "Three lenses on a turret", "Twelve to sixty-four frames a second"]}
          src="/plates/chapter/cameras.webp"
          alt={CHAPTER_PLATES.cameras.alt}
          panel="#a9cdbd"
          figures={[
            { src: "/plates/lenses/switar-10mm-f-1-6-rx.webp", caption: "the Switar, 10mm" },
            { src: "/plates/accessories/matte-box.webp", caption: "the matte box, fitted" },
          ]}
        >
          <Link href="/cameras/h16rex4" className="specimen-link">
            Read its page
          </Link>
        </Specimen>

        <Chapter
          as="h2"
          word="Look up"
          plate="father"
          verse={["He is told to keep still.", "He does not keep still.", "It is the best thing", "on the whole roll."]}
        />

        {/* Whole covers, uncropped, in frames. */}
        <section className="covers" aria-label="Catalogues and covers">
          <ul>
            {COVERS.map((c) => (
              <li key={c.src}>
                <Link href="/ephemera">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/sourced/scenes/${c.src}.webp`} alt={c.alt} loading="lazy" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="clockwork">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/plates/chapter/mechanism.webp" alt={CHAPTER_PLATES.mechanism.alt} loading="lazy" />
            <figcaption className="fig">{CHAPTER_PLATES.mechanism.caption}</figcaption>
          </figure>
          <div>
            <h2>Take the side off and it is a clock.</h2>
            <p>
              Paillard was making watch movements and music boxes at Sainte-Croix long before it
              made a camera. It shows.
            </p>
            <p>
              <Link href="/timeline">Read how Bolex came to be</Link>
            </p>
          </div>
        </section>

        <section aria-label="Start here" className="pt-6">
          <ul className="contents">
            <li>
              <a href={FACEBOOK_GROUP_URL} target="_blank" rel="noreferrer">
                <h3>Ask the group ↗</h3>
                <p>
                  Advice, answers, manuals, and buying and selling. The Bolex group on Facebook,
                  busy most days.
                </p>
              </a>
            </li>
            <li>
              <Link href="/technicians">
                <h3>Find a technician</h3>
                <p>
                  Who services, repairs and converts these cameras, and how current each listing is.
                </p>
              </Link>
            </li>
            <li>
              <Link href="/manuals">
                <h3>Manuals</h3>
                <p>The factory service books, every part drawn and numbered.</p>
              </Link>
            </li>
            {/* All the rotating entries are in the HTML and CSS shows one,
                from the attribute set before paint. */}
            {FEATURED_LINKS.map((link, i) => (
              <li key={link.href} className="featured-slot" data-slot={i}>
                <Link href={link.href}>
                  <h3>{link.label}</h3>
                  <p>{link.blurb}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <Chapter
          as="p"
          word="Summer"
          plate="lake"
          verse={["Somebody runs out of the water.", "Four seconds, perhaps five.", "You have had it", "ever since."]}
        />
      </div>
    </>
  );
}
