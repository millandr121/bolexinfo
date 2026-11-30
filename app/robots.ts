import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/**
 * Who may crawl this, and the one test it has to pass.
 *
 * The archive exists so that Michael Tisdale's work stays findable and
 * so that somebody with a jammed Rex-5 at two in the morning can find
 * the answer. Anything that helps with that is welcome; anything that
 * takes the pages away and gives nothing back is not.
 *
 * So the rule is **does it send a reader back here**. A search engine
 * does: somebody searches, sees a result, clicks, and lands on the
 * page with the credit on it. An assistant that answers with a citation
 * does too. A training crawler does neither. It reads all 300-odd
 * pages once, folds them into weights, and from then on the answer
 * surfaces with no mention of where it came from and no way for
 * anybody to check it. For an archive whose whole claim is that its
 * facts are checkable, that is the opposite of the point.
 *
 * Three things worth being honest about:
 *
 * 1. **This file is advisory.** A crawler that ignores it is not
 *    breaking anything it can be stopped by here. Cloudflare's AI
 *    Crawl Control is what actually refuses a request, and these lists
 *    are written to say the same thing it does, so the two agree.
 *
 * 2. **ClaudeBot is on the blocked list.** It is Anthropic's training
 *    crawler and it gives no attribution, so it fails the same test as
 *    the rest. Claude-User and Claude-SearchBot stay allowed, because
 *    those fetch a page because a person asked and show them the link.
 *
 * 3. **The Internet Archive is explicitly welcome.** Half of what is
 *    on this site was recovered from the Wayback Machine after
 *    BolexCollector.com went down. Blocking the crawler that saved it
 *    would be a poor way to say thank you, and the next person to need
 *    rescuing may be us.
 */

/**
 * Crawlers that read everything and send nobody.
 *
 * Grouped by what they are, because the list is long and a name alone
 * tells you nothing in two years' time.
 */
const NO_REFERRAL = [
  /* Model training. They read the archive and never name it. */
  "GPTBot", // OpenAI, training
  "ClaudeBot", // Anthropic, training
  "anthropic-ai", // Anthropic, older agent string
  "Google-Extended", // Gemini training. Googlebot itself stays allowed.
  "Applebot-Extended", // Apple Intelligence training. Applebot stays allowed.
  "Meta-ExternalAgent", // Meta AI training
  "FacebookBot", // Meta, language models. Not facebookexternalhit.
  "Bytespider", // ByteDance. Heavy, and gives nothing back.
  "Amazonbot",
  "cohere-ai",
  "Diffbot",
  "PanguBot",
  "Kangaroo Bot",
  "Timpibot",

  /* Bulk corpora resold to whoever wants them. */
  "CCBot", // Common Crawl, the quarry most training sets are cut from
  "omgili",
  "omgilibot",
  "Webzio-Extended",
  "ImagesiftBot", // image scraping for Hive

  /* SEO and marketing crawlers. Pure cost: they are reading the site
     on behalf of someone selling a report about it. */
  "AhrefsBot",
  "SemrushBot",
  "DataForSeoBot",
  "MJ12bot",
  "DotBot",
  "BLEXBot",
  "Barkrowler",
  "SeekportBot",
];

/**
 * Pages that are no use to any crawler.
 *
 * /suggest is a form. It is also, by a distance, the most crawled path
 * on the site: 872 requests from AI crawlers in a week, for a page
 * whose entire content is "tell us what we got wrong". /inbox is the
 * editor's queue and has no business in an index at all.
 */
const POINTLESS = ["/suggest", "/inbox"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      /* Everything else, including every search engine and every
         assistant that cites what it quotes. */
      { userAgent: "*", allow: "/", disallow: POINTLESS },
      ...NO_REFERRAL.map((userAgent) => ({ userAgent, disallow: "/" })),
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
