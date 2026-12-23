"use client";

import Link from "next/link";
import { useRef } from "react";

export interface Door {
  href: string;
  label: string;
  blurb: string;
  external?: boolean;
}

/**
 * The front page's links, on a small wheel.
 *
 * A native sideways scroller, so a thumb or a trackpad turns it without any
 * script. The arrows go round: past the last one is the first.
 */
export function DoorWheel({ doors }: { doors: readonly Door[] }) {
  const rail = useRef<HTMLUListElement>(null);

  const turn = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const step = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 280;
    const end = el.scrollWidth - el.clientWidth;
    const past = dir > 0 ? el.scrollLeft >= end - 4 : el.scrollLeft <= 4;
    const left = past ? (dir > 0 ? 0 : end) : el.scrollLeft + dir * step;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left, behavior: still ? "auto" : "smooth" });
  };

  return (
    <section aria-label="Start here" className="wheel">
      <button type="button" onClick={() => turn(-1)} aria-label="Previous links">←</button>
      <ul ref={rail}>
        {doors.map((d) => {
          const body = (
            <>
              <h2>
                {d.label}
                {d.external && <span aria-hidden="true"> ↗</span>}
              </h2>
              <p>{d.blurb}</p>
            </>
          );
          return (
            <li key={d.href}>
              {d.external ? (
                <a href={d.href} target="_blank" rel="noreferrer">{body}</a>
              ) : (
                <Link href={d.href}>{body}</Link>
              )}
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => turn(1)} aria-label="More links">→</button>
    </section>
  );
}
