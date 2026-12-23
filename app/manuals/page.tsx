import { Chapter } from "@/components/Chapter";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  MANUALS,
  MISSING_NUMBERS,
  SERVICE_MANUALS,
  manualHref,
  manualSize,
  serviceManualHref,
} from "@/lib/manuals";

export const metadata: Metadata = {
  title: "Manuals",
  description:
    "The Paillard and Bolex factory service manuals for the H8 and H16, and the fifteen surviving Bolex Technical Bulletins. Hosted here as PDFs.",
};

export default function ManualsPage() {
  const sorted = [...MANUALS].sort((a, b) => a.order - b.order);
  const pages = sorted.reduce((n, m) => n + m.pages, 0);

  return (
    <div className="pb-8 narrow">
      <Chapter
        word="Manuals"
        plate="manuals"
        verse={["Turn to the drawing.", "Find the number.", "Follow the line to the part."]}
      >
        <p className="mt-4 leading-relaxed text-[var(--fg-soft)]">
          Two kinds of document, and the difference matters. The factory service manuals were
          written for the bench: every part drawn in the order it comes off the camera, numbered so
          it could be ordered, and a troubleshooting table that answers a complaint with a
          procedure. The technical bulletins were written for the shop counter, and are charts and
          descriptions rather than repairs.
        </p>
      </Chapter>

      {/*
       * Service manuals first. Somebody arriving at this page from a search
       * for a part number or a stuck claw wants the binder, not a 1960 sheet
       * about anamorphic projection, and until now the page offered them only
       * the sheet.
       */}
      <Reveal delay={0.05}>
        <section className="mt-12" aria-labelledby="service">
          <h2
            id="service"
            className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-[var(--accent)]"
          >
            Service manuals
          </h2>
          <ul className="mt-6 border-t border-[var(--line)]">
            {SERVICE_MANUALS.map((manual) => (
              <li
                key={manual.id}
                id={manual.id}
                className="scroll-mt-28 border-b border-[var(--line)] py-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-[560]">
                    <a
                      href={serviceManualHref(manual)}
                      className="transition-colors hover:text-[var(--accent)]"
                    >
                      Spare parts and service instructions
                    </a>
                  </h3>
                  <p className="font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.14em] text-[var(--fg-soft)]">
                    {manual.year}
                  </p>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed">{manual.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--fg-soft)]">
                  Covers {manual.covers}
                  {manual.from ? `, from ${manual.from}.` : "."}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[var(--fg-soft)]">
                  {manual.contents.map((line) => (
                    <li key={line} className="pl-4 -indent-4">
                      <span aria-hidden="true">· </span>
                      {line}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 font-[family-name:var(--font-mono)] text-[0.7rem] text-[var(--fg-soft)]">
                  <a
                    href={serviceManualHref(manual)}
                    className="text-[var(--accent)] underline underline-offset-4"
                  >
                    PDF
                  </a>{" "}
                  · {manual.pages} pages · {manualSize(manual)} · searchable ·{" "}
                  <a
                    href={manual.source}
                    target="_blank"
                    rel="noreferrer nofollow"
                    className="underline underline-offset-4"
                  >
                    scan on archive.org
                  </a>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-[var(--fg-soft)]">
            Both binders carry a line on their introduction page saying they are lent to the
            service department and must not be handed to third parties. That was a fair thing for
            a manufacturer to ask of its dealers at the time. The cameras have outlived the service
            network it was protecting, and the people who need these now are the third parties it
            was keeping them from.
          </p>
        </section>
      </Reveal>

      <Reveal delay={0.1}>
        <section className="mt-16" aria-labelledby="bulletins">
          <h2
            id="bulletins"
            className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-[var(--accent)]"
          >
            Technical bulletins
          </h2>
          <p className="mt-6 leading-relaxed text-[var(--fg-soft)]">
            Paillard Incorporated, of 100 Sixth Avenue, New York, sent these to its dealers between
            1959 and 1962. They are what the person behind the counter was expected to know, which
            in practice means depth of field charts for lenses nobody prints charts for any more,
            what the Unimotor&rsquo;s friction clutch is for, and how to mount an anamorphic lens
            on a Bell &amp; Howell projector.
          </p>
          <p className="mt-4 leading-relaxed text-[var(--fg-soft)]">
            Fifteen survive, {pages} pages in all. The series runs to at least number 36, so most
            of it is gone: numbers {MISSING_NUMBERS} are not among them. If you hold any of the
            missing ones, or a later one,{" "}
            <Link href="/suggest" className="text-[var(--accent)] underline underline-offset-4">
              the suggest page
            </Link>{" "}
            is where to say so.
          </p>
        </section>
      </Reveal>

      <Reveal delay={0.15}>
        <ul className="mt-12 border-t border-[var(--line)]">
          {sorted.map((manual) => (
            <li
              key={manual.id}
              id={manual.id}
              className="scroll-mt-28 border-b border-[var(--line)] py-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-[560]">
                  <a
                    href={manualHref(manual)}
                    className="transition-colors hover:text-[var(--accent)]"
                  >
                    {manual.number}
                  </a>
                </h3>
                <p className="font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.14em] text-[var(--fg-soft)]">
                  {manual.year ?? "Undated"}
                </p>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed">{manual.subject}</p>
              <p className="mt-2 font-[family-name:var(--font-mono)] text-[0.7rem] text-[var(--fg-soft)]">
                <a
                  href={manualHref(manual)}
                  className="text-[var(--accent)] underline underline-offset-4"
                >
                  PDF
                </a>{" "}
                · {manual.pages} {manual.pages === 1 ? "page" : "pages"} · {manualSize(manual)}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>

      {/*
       * The credit, and the reason for hosting rather than linking. Both
       * belong on the page rather than only in the commit history: someone
       * who wants the better scan should be told where it is, and neither
       * scanner was paid for making these exist on the web at all.
       */}
      <Reveal delay={0.2}>
        <section className="mt-12 border-t border-[var(--line)] pt-6" aria-labelledby="provenance">
          <h2
            id="provenance"
            className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-[var(--accent)]"
          >
            Where these came from
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--fg-soft)]">
            The two service manuals were scanned by a private contributor and put on the Internet
            Archive in 2022, where they have been public ever since; each one above links to the
            item it came from. The copies here are the Archive&rsquo;s own text-layer edition,
            which is smaller and sharper than the plain scan, so a part number reads cleanly and
            the whole binder can be searched.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--fg-soft)]">
            Every bulletin was scanned by{" "}
            <a
              href="https://www.pacificrimcamera.com/rl/rlBolexMisc.htm"
              target="_blank"
              rel="noreferrer nofollow"
              className="text-[var(--accent)] underline underline-offset-4"
            >
              Pacific Rim Camera&rsquo;s reference library
            </a>
            , who put them on the web and ask nothing for it. Their originals are larger and
            sharper than the copies here, and are worth going to if you need to read a figure off
            a chart precisely.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--fg-soft)]">
            They are hosted here as well because a library that exists in one place exists
            conditionally, which is the lesson of this entire archive. The copies have been
            recompressed to 150 dpi, which took fifteen documents from 106 MB to 9 MB without
            making anything harder to read, and each one&rsquo;s text layer was kept.
          </p>
        </section>
      </Reveal>
    </div>
  );
}
