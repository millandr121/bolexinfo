/**
 * Which of the threads behind the answers index have a copy in the
 * Wayback Machine, and where.
 *
 * Every quotation on /answers links to a live page on somebody else's
 * site, and those go: a third of the Bolex forum's threads are
 * already gone and the live site sits behind a challenge page. The
 * passage itself is safe, because it is committed to this repository
 * — what is at risk is the reader's ability to go and read the rest
 * of the conversation.
 *
 * This asks archive.org which threads already have a snapshot and
 * writes the answer into data/answers/archived.json, keyed by thread
 * URL. The index build reads it and shows an "Archived copy" link
 * only for a thread a capture is known to exist for, with the real
 * timestamped URL rather than a redirect that may find nothing.
 *
 * ## What it cannot do
 *
 * Make the copies. Submitting a page to the Wayback Machine means
 * POSTing to web.archive.org/save/, and web.archive.org is not
 * reachable from this session: every request to it is reset at the
 * TLS layer while archive.org answers normally. So this measures the
 * gap rather than closing it. Closing it needs a machine that can
 * reach web.archive.org.
 *
 * Resumable on purpose: it merges into whatever is already in the
 * file, so a run that dies halfway costs only the part it had left.
 *
 * Run: npx tsx scripts/check-archive-coverage.ts [--limit N]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/*
 * fileURLToPath, not `.pathname`.
 *
 * On Windows a file URL's pathname is "/C:/Users/Some%20Name/...": a
 * leading slash that makes path.resolve produce "C:\\C:\\...", and
 * percent-encoded spaces that match no real folder. Both are silent on
 * Linux and CI, so this read as working right up until somebody ran it
 * on a desktop with a space in their user name, where it reported the
 * corpus files missing and then wrote to a path that cannot exist.
 */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const INDEX = path.join(ROOT, "public", "answers-index.json");
const OUT_DIR = path.join(ROOT, "data", "answers");
const OUT = path.join(OUT_DIR, "archived.json");

/** Polite: one request at a time with a pause, not a stampede. */
const PAUSE_MS = 120;
const TIMEOUT_MS = 25_000;
const RETRIES = 2;

interface Index {
  threads: Array<{ title: string; url: string; source: string }>;
}

interface Available {
  archived_snapshots?: { closest?: { available?: boolean; url?: string; timestamp?: string } };
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * The same thread under the forum's other URL.
 *
 * cinematography.com's software writes a thread two ways —
 * `index.php?/topic/28288-…` and `index.php?/forums/topic/28288-…` —
 * and the Wayback Machine keys captures on the exact string, so a
 * thread crawled under one form answers "not archived" when asked
 * about the other. 22 of the first 30 threads this survey had written
 * off as missing turned out to be sitting there under the other form,
 * which means the honest coverage figure was never the one the first
 * pass printed. Both forms serve the same page, so either URL is a
 * sound link for a reader.
 */
function otherForm(url: string): string | null {
  if (!url.includes("cinematography.com")) return null;
  if (url.includes("index.php?/forums/topic/")) {
    return url.replace("index.php?/forums/topic/", "index.php?/topic/");
  }
  if (url.includes("index.php?/topic/")) {
    return url.replace("index.php?/topic/", "index.php?/forums/topic/");
  }
  return null;
}

async function closest(url: string): Promise<string | null> {
  const direct = await ask(url);
  if (direct) return direct;
  const alternate = otherForm(url);
  if (!alternate) return null;
  await sleep(PAUSE_MS);
  return ask(alternate);
}

async function ask(url: string): Promise<string | null> {
  const api = `https://archive.org/wayback/available?url=${encodeURIComponent(url)}`;
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      const response = await fetch(api, {
        signal: controller.signal,
        headers: { "user-agent": "BolexArchive/1.0 (link-rot survey)" },
      });
      clearTimeout(timer);
      /* A 429 is not an answer about this URL. The availability API's
         window is small and a 600ms retry lands inside it, which is
         how a rate-limited request gets written down as "no copy". */
      if (response.status === 429) {
        await sleep(20_000 * (attempt + 1));
        continue;
      }
      if (!response.ok) throw new Error(String(response.status));
      const body = (await response.json()) as Available;
      const snap = body.archived_snapshots?.closest;
      if (!snap?.available || !snap.url) return null;
      /* The API answers with http:// and no scheme upgrade; https is
         what a reader's browser should be sent to. */
      return snap.url.replace(/^http:\/\//, "https://");
    } catch {
      if (attempt === RETRIES) return null;
      await sleep(600 * (attempt + 1));
    }
  }
  return null;
}

async function main() {
  const limitArg = process.argv.indexOf("--limit");
  const limit = limitArg > -1 ? Number(process.argv[limitArg + 1]) : Infinity;

  if (!fs.existsSync(INDEX)) {
    console.error("No answers index. Run: npm run answers:index");
    process.exit(1);
  }

  const index = JSON.parse(fs.readFileSync(INDEX, "utf8")) as Index;
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const known: Record<string, string | null> = fs.existsSync(OUT)
    ? (JSON.parse(fs.readFileSync(OUT, "utf8")) as Record<string, string | null>)
    : {};

  /* --retry-missing asks again about the threads a previous pass found
     nothing for. Worth it after a change to how we ask (the other URL
     form) or after a pass that ran into the rate limit, and harmless
     otherwise: a thread with a copy is left alone. */
  const retry = process.argv.includes("--retry-missing");
  const todo = index.threads
    .filter((t) => !(t.url in known) || (retry && known[t.url] === null))
    .slice(0, limit);
  console.log(`${index.threads.length} threads, ${Object.keys(known).length} already checked, ${todo.length} to do`);

  let done = 0;
  let found = 0;
  for (const thread of todo) {
    known[thread.url] = await closest(thread.url);
    if (known[thread.url]) found++;
    done++;
    if (done % 25 === 0 || done === todo.length) {
      fs.writeFileSync(OUT, `${JSON.stringify(known, null, 0)}\n`);
      console.log(`  ${done}/${todo.length} checked, ${found} with a snapshot`);
    }
    await sleep(PAUSE_MS);
  }

  fs.writeFileSync(OUT, `${JSON.stringify(known, null, 0)}\n`);

  const all = Object.entries(known);
  const bySource = new Map<string, { total: number; archived: number }>();
  for (const thread of index.threads) {
    const site = thread.source.split("/")[0]!;
    const row = bySource.get(site) ?? { total: 0, archived: 0 };
    row.total++;
    if (known[thread.url]) row.archived++;
    bySource.set(site, row);
  }
  console.log(`\n  ${all.filter(([, v]) => v).length} of ${all.length} threads have a copy in the Wayback Machine`);
  for (const [site, row] of bySource) {
    console.log(`    ${site}: ${row.archived}/${row.total}`);
  }
}

void main();
