/**
 * Ask the Wayback Machine to take a copy of every thread we quote that
 * has not got one.
 *
 * ## Why this is a script and not something that already ran
 *
 * scripts/check-archive-coverage.ts measures the gap: it asks
 * archive.org which threads already have a snapshot and writes the
 * answer to data/answers/archived.json. Closing the gap means POSTing
 * to web.archive.org/save/, and web.archive.org is not reachable from
 * the cloud session this site is built in — every request to it is
 * reset at the TLS layer while archive.org itself answers normally. So
 * this is written to be run from an ordinary machine: a laptop, or
 * anywhere with plain outbound HTTPS.
 *
 *     npx tsx scripts/save-to-wayback.ts            # dry run, prints what it would do
 *     npx tsx scripts/save-to-wayback.ts --go       # actually submits
 *
 * ## The rate limit is the whole problem
 *
 * Anonymous /save/ requests are throttled hard and silently: a few a
 * minute, then long stretches of 429. An archive.org account's S3 keys
 * (archive.org/account/s3.php, free) raise that to a real queue and
 * give back a job id. If WAYBACK_ACCESS_KEY and WAYBACK_SECRET_KEY are
 * in the environment the script uses them; without them it still
 * works, just slowly, and it is safe to stop and run again because it
 * records what it has done.
 *
 * Progress is written to data/answers/saved.json after every request,
 * so a run that dies, or a laptop that sleeps, costs only the request
 * it was on. Re-running skips everything already submitted.
 *
 * Afterwards, run `npx tsx scripts/check-archive-coverage.ts` from
 * anywhere (that one only needs archive.org) to pick up the new
 * captures, then `npm run answers:index` so the site shows them.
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
const COVERAGE = path.join(ROOT, "data", "answers", "archived.json");
const OUT = path.join(ROOT, "data", "answers", "saved.json");

/** Anonymous: slow on purpose. With keys the limit is far higher. */
const PAUSE_ANON_MS = 30_000;
const PAUSE_KEYED_MS = 4_000;
/** A 429 means the window is full; waiting is the only remedy. */
const BACKOFF_MS = 120_000;
const TIMEOUT_MS = 60_000;

interface Index {
  threads: Array<{ title: string; url: string; source: string }>;
}

/** What happened when we asked, per URL. */
type Outcome = { at: string; job?: string; status: string };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function auth(): string | null {
  const key = process.env.WAYBACK_ACCESS_KEY;
  const secret = process.env.WAYBACK_SECRET_KEY;
  return key && secret ? `LOW ${key}:${secret}` : null;
}

/**
 * One save request.
 *
 * `capture_all=1` keeps a page that answers 403 or 404 — the
 * cinematography.com forum sits behind a challenge page for some
 * clients, and a capture of what a visitor actually sees is still
 * worth more than nothing. `skip_first_archive=1` tells the crawler
 * not to spend time looking for an earlier copy we have already
 * established does not exist.
 */
async function save(url: string, credentials: string | null): Promise<Outcome> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const at = new Date().toISOString();
  try {
    const response = await fetch("https://web.archive.org/save", {
      method: "POST",
      signal: controller.signal,
      headers: {
        accept: "application/json",
        "content-type": "application/x-www-form-urlencoded",
        "user-agent": "BolexArchive/1.0 (preserving quoted threads)",
        ...(credentials ? { authorization: credentials } : {}),
      },
      body: new URLSearchParams({
        url,
        capture_all: "1",
        skip_first_archive: "1",
      }).toString(),
    });
    if (response.status === 429) return { at, status: "429" };
    if (!response.ok) return { at, status: `http ${response.status}` };
    const body = (await response.json().catch(() => ({}))) as {
      job_id?: string;
      message?: string;
    };
    if (body.job_id) return { at, job: body.job_id, status: "queued" };
    return { at, status: body.message ? `refused: ${body.message}` : "accepted" };
  } catch (error) {
    return { at, status: `failed: ${(error as Error).message}` };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const go = process.argv.includes("--go");
  const limitArg = process.argv.indexOf("--limit");
  const limit = limitArg > -1 ? Number(process.argv[limitArg + 1]) : Infinity;

  if (!fs.existsSync(INDEX)) {
    console.error("No answers index. Run: npm run answers:index");
    process.exit(1);
  }
  const index = JSON.parse(fs.readFileSync(INDEX, "utf8")) as Index;
  const coverage: Record<string, string | null> = fs.existsSync(COVERAGE)
    ? JSON.parse(fs.readFileSync(COVERAGE, "utf8"))
    : {};
  const saved: Record<string, Outcome> = fs.existsSync(OUT)
    ? JSON.parse(fs.readFileSync(OUT, "utf8"))
    : {};

  /* Only threads the survey has actually looked at and found nothing
     for. A thread not yet surveyed is not known to be missing, and
     asking for a copy of a page that already has one wastes a slot in
     a very small rate-limit window. */
  const owed = index.threads.filter(
    (t) => t.url in coverage && coverage[t.url] === null && !(t.url in saved),
  );
  const unsurveyed = index.threads.filter((t) => !(t.url in coverage)).length;

  const credentials = auth();
  console.log(
    `${index.threads.length} threads quoted, ` +
      `${Object.values(coverage).filter(Boolean).length} already in the archive, ` +
      `${Object.keys(saved).length} already submitted, ` +
      `${owed.length} to ask for` +
      (unsurveyed ? `, ${unsurveyed} not yet surveyed (run check-archive-coverage first)` : ""),
  );
  console.log(credentials ? "using archive.org keys" : "no keys: anonymous, one every 30s");

  if (!go) {
    console.log("\ndry run. the first few it would submit:");
    for (const t of owed.slice(0, 10)) console.log(`  ${t.url}`);
    console.log("\nre-run with --go to submit.");
    return;
  }

  const pause = credentials ? PAUSE_KEYED_MS : PAUSE_ANON_MS;
  let queued = 0;
  let refused = 0;

  for (const [i, thread] of owed.slice(0, limit).entries()) {
    let outcome = await save(thread.url, credentials);
    if (outcome.status === "429") {
      console.log(`  rate limited, waiting ${BACKOFF_MS / 1000}s`);
      await sleep(BACKOFF_MS);
      outcome = await save(thread.url, credentials);
    }
    /* A 429 twice over is not an answer about this URL, so it is left
       unrecorded and the next run will try it again. */
    if (outcome.status !== "429") saved[thread.url] = outcome;
    if (outcome.status === "queued" || outcome.status === "accepted") queued++;
    else refused++;
    fs.writeFileSync(OUT, `${JSON.stringify(saved, null, 0)}\n`);
    console.log(`  ${i + 1}/${Math.min(owed.length, limit)} ${outcome.status}  ${thread.url}`);
    await sleep(pause);
  }

  console.log(`\n  ${queued} queued, ${refused} not`);
  /*
   * --retry-missing, and not tomorrow's problem: without it the next
   * line does nothing at all.
   *
   * Every thread just submitted is recorded as null in archived.json,
   * and check-archive-coverage skips any URL it has already seen. The
   * first version of this hint left the flag off, so following it
   * exactly would have surveyed nothing and reported no change.
   *
   * The wait is real too. A page submitted to the Wayback Machine
   * takes minutes to hours to answer the availability API, so a survey
   * run straight afterwards reads mostly as false negatives. The
   * survey is resumable, so running it again later costs nothing.
   */
  console.log("\n  next, tomorrow rather than now, because a capture takes hours to show up:");
  console.log("    npx tsx scripts/check-archive-coverage.ts --retry-missing");
  console.log("    npm run answers:index");
}

void main();
