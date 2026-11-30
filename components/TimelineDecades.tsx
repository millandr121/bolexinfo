"use client";

import { useEffect, useState } from "react";

/**
 * A rail of decades down the right-hand edge.
 *
 * ## Why it is as thin as it is
 *
 * Every title card was taken out of this page on purpose: an opening
 * screen, then a chapter screen for each era, each one a thing a reader
 * had to get past to reach what they came for. Putting a heavy index
 * back down the side would undo that quietly. So this is a column of
 * years and nothing else, and it keeps out of the way until it is
 * looked at.
 *
 * ## It works with scripting off
 *
 * Each decade is an ordinary link to the first entry of that decade,
 * which already carries an id. No handler, no scroll maths: the
 * browser does it, the keyboard gets it for free, and `scroll-behavior`
 * in the stylesheet makes it glide. The only thing script adds is the
 * mark against the decade you are in, and losing that costs nothing.
 *
 * It is also deliberately not wired into the playback. Jumping is a
 * scroll like any other, and the player already stops when the reader
 * scrolls, so clicking a decade mid-film hands control back exactly
 * the way dragging the scrollbar does.
 */
export function TimelineDecades({
  decades,
}: {
  /** Each decade, and the first year of the chronology inside it. */
  decades: ReadonlyArray<{ label: string; year: string }>;
}) {
  const [here, setHere] = useState<string | null>(null);

  useEffect(() => {
    const entries = decades
      .map((d) => ({ year: d.year, el: document.getElementById(`year-${d.year}`) }))
      .filter((x): x is { year: string; el: HTMLElement } => x.el !== null);
    if (entries.length === 0) return;

    /*
     * Which decade is current is answered by asking where the page is,
     * not by watching every entry. An observer over forty-five panels
     * fires constantly during playback and has to be de-duplicated
     * anyway; a read on scroll is simpler and cheaper, and this runs
     * at most once a frame.
     */
    let queued = false;
    const mark = () => {
      queued = false;
      const line = window.innerHeight * 0.46;
      let current = entries[0]!.year;
      for (const { year, el } of entries) {
        if (el.getBoundingClientRect().top <= line) current = year;
      }
      setHere(current);
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(mark);
    };

    mark();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [decades]);

  return (
    <nav className="decades" aria-label="Jump to a decade">
      <ol>
        {decades.map((d) => (
          <li key={d.label}>
            <a
              href={`#year-${d.year}`}
              data-here={here === d.year ? "" : undefined}
              aria-current={here === d.year ? "true" : undefined}
            >
              {d.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
