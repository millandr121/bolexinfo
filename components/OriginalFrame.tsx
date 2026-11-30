import { OriginalCanvas } from "./OriginalCanvas";
import { ViewToggle } from "./ViewToggle";

/** The old site's own front page. */
export const ORIGINAL_ENTRY = "/original/index.html";

/**
 * The preserved site, filling the viewport beneath a strip of our own.
 *
 * Every page of BolexCollector.com is here byte for byte with its stylesheets
 * and photographs, and its internal links are relative, so pointing a frame at
 * the front page is enough to make the whole site navigate inside it. Nothing
 * is rebuilt and the modern data layer is not involved.
 *
 * The strip stays outside the frame so the record can stay untouched: injecting
 * it into the archived HTML would mean editing the pages to carry our own
 * furniture. Outside, every preserved byte is exactly as captured and the
 * attribution and the way back are still always visible.
 */
export function OriginalFrame({ lazy = false }: { lazy?: boolean }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[var(--bg)]">
      {/*
       * The strip is the only thing standing between the reader and the
       * preserved site, so it takes as little height as it can while still
       * crediting Michael and offering the way out. A warm ochre ground
       * rather than paper: it reads as this project's own furniture at a
       * glance, which is exactly what it is, and it stops the 1990s page
       * below looking like it continues upward into our header.
       */}
      <div className="safe-top shrink-0 bg-[var(--color-strip)] text-[#f2efe6]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-1.5">
          <p className="min-w-0 truncate font-[family-name:var(--font-mono)] text-[0.66rem] leading-tight">
            <span className="font-medium">BolexCollector.com as it was</span>
            <span className="hidden opacity-75 sm:inline">
              {" "}
              the work of Michael Tisdale, kept online while the original is down
            </span>
          </p>
          <ViewToggle
            to="modern"
            className="shrink-0 border border-[#f2efe6]/50 px-3 py-1 font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.12em] transition-colors duration-200 hover:bg-[#f2efe6] hover:text-[var(--color-strip)]"
          >
            Modern site
          </ViewToggle>
        </div>
      </div>

      {/*
       * The frame itself is in OriginalCanvas, which scales it to fit a
       * narrow screen. The pages were built at a flat 760 pixels and have
       * no media queries, so on a phone the right-hand half of every one
       * of them is off the edge; the scaling happens out here because the
       * pages themselves must not be touched.
       */}
      <OriginalCanvas
        src={ORIGINAL_ENTRY}
        title="The preserved BolexCollector.com"
        lazy={lazy}
      />
    </div>
  );
}
