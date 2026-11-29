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

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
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

async function closest(url: string): Promise<string | null> {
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

  const todo = index.threads.filter((t) => !(t.url in known)).slice(0, limit);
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
