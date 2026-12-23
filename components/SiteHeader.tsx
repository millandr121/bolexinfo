import Link from "next/link";
import { SearchButton } from "./SearchPalette";
import { DesktopNav, SectionMenu } from "./NavLinks";
import { RevisitButton } from "./RevisitButton";

export function SiteHeader() {
  return (
    <header className="w-full site-header sticky top-0 z-40 safe-top">
      <div className="sheet flex items-center justify-between gap-4 py-3 sm:py-4">
        {/*
         * The wordmark is a two-line stack: title above, imprint below. It
         * deliberately does not use the .tap-target utility — that sets
         * `display: inline-flex`, which would lay these two spans out as row
         * flex items and run the whole lockup onto one line, stretching the
         * brand and squeezing the nav. The 44px floor is set directly instead.
         */}
        <Link
          href="/"
          className="group shrink-0 no-underline flex flex-col justify-center min-h-[44px]"
        >
          <span className="wordmark">
            Bolex Collector
          </span>
        </Link>
        <DesktopNav />
        {/* Tools, kept together and apart from the sections in the nav. */}
        <div className="flex shrink-0 items-center gap-2">
          <RevisitButton />
          <SearchButton />
        </div>
      </div>

      {/*
       * Narrow screens get the same two levels the desktop menus have,
       * in a panel. It replaced a flat rail of every destination that
       * scrolled sideways: with this many places to go that had become a
       * long drag under a scrollbar, and it looked broken on a tablet.
       */}
      <SectionMenu />
    </header>
  );
}
