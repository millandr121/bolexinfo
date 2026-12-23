import { Chapter } from "@/components/Chapter";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { AnswersSearch } from "@/components/AnswersSearch";
import { FACEBOOK_GROUP_URL } from "@/lib/community";

export const metadata: Metadata = {
  title: "Answers",
  description:
    "Search what Bolex owners worked out between them: short quotations from the cinematography.com Bolex forum and from Reddit, each one named, dated and linked back to where it was written.",
};

/**
 * Answers from the web.
 *
 * The rest of this site is about objects. This is the other half of
 * knowing how to use one, and it was never written down anywhere
 * durable: it is in forum threads from 2008 that load behind a
 * challenge page now, and in Reddit posts that are already hard to
 * find a year later.
 *
 * So the archive harvested two corpora and this is the way in. A
 * search returns short quotations, each with the name of whoever
 * wrote it, the date, and a link to the thread it came from. It never
 * returns a page of its own holding somebody's whole post, and there
 * is no route on this site that does: the index is built with the
 * quotations already cut short, so the wrong thing is not available
 * to build rather than merely discouraged. See
 * scripts/build-answers-index.ts.
 *
 * What this deliberately is not: an answer. The page does not
 * summarise, rank by confidence or put words in anybody's mouth. Two
 * of these people will often disagree, and showing both, named, is
 * more use than a confident paragraph that is wrong.
 */
export default function AnswersPage() {
  return (
    <div className="pb-16">
      <Chapter
        as="p"
        compact
        word="Answers"
        plate="answers"
        verse={["Somebody, somewhere,", "has had this same camera open", "on this same kind of table."]}
      >
        <h1 className="poster-title">Community Answers</h1>
        <p className="font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.2em] text-[var(--accent)]">
          Searching the forums
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-[var(--fg-soft)]">
          Describe your problem in your own words.
        </p>
      </Chapter>

      <Reveal delay={0.1}>
        <div className="mt-10 max-w-3xl">
          <AnswersSearch />
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <section className="rule mt-16 max-w-2xl pt-5">
          {/*
            No preamble about whose words these are.

            Every result already carries its author, its date, its source
            and a link to the thread, so a paragraph explaining that the
            quotations are quotations was telling a reader what they can
            already see. What is left is the one thing the page cannot do
            for them: where to go when nobody has answered the question yet.
          */}
          <p className="text-sm leading-relaxed text-[var(--fg-soft)]">
            For a question nobody has answered yet, the{" "}
            <a
              href={FACEBOOK_GROUP_URL}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--accent)] underline underline-offset-4"
            >
              Bolex group on Facebook
            </a>{" "}
            is busy most days, and{" "}
            <Link href="/technicians" className="text-[var(--accent)] underline underline-offset-4">
              a technician
            </Link>{" "}
            is the answer to a good many of them.
          </p>
        </section>
      </Reveal>
    </div>
  );
}
