"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The preserved site, scaled to fit a narrow screen.
 *
 * ## Why this is not done in the pages
 *
 * BolexCollector.com was built for a desktop monitor: `#container` in
 * its stylesheet is a flat `width: 760px` with no media queries, which
 * is what everybody did in 2004. On a 390-pixel phone the right-hand
 * half of every page is simply off the edge.
 *
 * The obvious fix is a viewport meta tag and a little responsive CSS
 * in the archived pages. We will not do that. Those pages are the
 * record, and a record that has been improved is not a record; it is
 * why public/_headers exists, so the 2000s markup could be served
 * safely without a byte being altered.
 *
 * So the work happens out here, in our own viewer, where the frame is
 * ours to do as we like with. The page inside still thinks it is 760
 * pixels wide, because it is. We only change the size at which it is
 * drawn, the way a magnifying glass changes nothing about the paper.
 *
 * ## How
 *
 * The frame is laid out at the site's own width and then scaled down
 * by however much it has to be to fit. Scaling never goes above 1:
 * on a desktop the page is shown at its true size, as it always was,
 * and only a screen too narrow for it gets shrunk. Because `scale`
 * leaves layout alone, the frame is also made proportionally taller so
 * that after scaling it still fills the space, and the wrapper clips
 * the overhang.
 *
 * A reader who wants it bigger can pinch: the viewport in app/layout
 * sets neither `maximum-scale` nor `user-scalable=no`, which is
 * deliberate and worth leaving alone.
 */

/** `#container` in the preserved stylesheets, plus a little air. */
const DESIGN_WIDTH = 800;

export function OriginalCanvas({
  src,
  title,
  lazy = false,
}: {
  src: string;
  title: string;
  lazy?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = box.current;
    if (!el) return;

    const measure = () => {
      const width = el.clientWidth;
      if (!width) return;
      /* Never magnify. A wide screen shows the site at the size it was
         drawn for, which is the whole point of keeping it. */
      setScale(Math.min(1, width / DESIGN_WIDTH));
    };

    measure();

    /* ResizeObserver rather than a window listener: this also catches
       the phone's address bar collapsing and the device rotating,
       neither of which always fires a resize. */
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={box} className="relative min-h-0 w-full flex-1 overflow-hidden bg-white">
      {/*
       * `sandbox` without `allow-scripts` keeps the period page quiet — the
       * dead AddThis and eBay widgets it still calls cannot run — while links
       * inside the frame continue to navigate the frame itself.
       *
       * `lazy` matters on the homepage, where this markup is served to every
       * visitor but hidden by CSS for those reading the modern edition. A
       * lazily loaded frame that is never near the viewport is never fetched,
       * so phone visitors do not pay for a site they were not shown.
       */}
      <iframe
        src={src}
        title={title}
        sandbox="allow-same-origin"
        {...(lazy ? { loading: "lazy" as const } : {})}
        className="absolute left-0 top-0 origin-top-left border-0 bg-white"
        style={
          /*
           * On a screen wide enough, the frame is simply the box and
           * nothing is scaled. That matters: the preserved pages centre
           * themselves with their own `margin: 0 auto`, and pinning the
           * frame to 800 pixels would shove the site against the left
           * edge of a desktop window with white beside it, which is not
           * how it ever looked.
           */
          scale === 1
            ? { width: "100%", height: "100%" }
            : {
                width: `${DESIGN_WIDTH}px`,
                /* Taller by exactly as much as it is about to be shrunk,
                   so the scaled result still reaches the bottom. */
                height: `${100 / scale}%`,
                transform: `scale(${scale})`,
              }
        }
      />
    </div>
  );
}
