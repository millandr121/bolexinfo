/**
 * The four Reddit title sweeps the harvest still owed.
 *
 * The selftext sweep of each subreddit has already run, so what is
 * missing is threads whose *title* names a Bolex but whose body does
 * not — someone posting "finally got my H16" with a photograph and
 * nothing else, under which the whole conversation then happens.
 *
 * ## The trap this is built around
 *
 * Arctic Shift answers an empty `data` array when it wants the caller
 * to slow down. It looks exactly like "this thread has no comments",
 * and a harvester that believes it will quietly record a busy thread
 * as empty and then stop, having apparently reached the end of the
 * subreddit. The previous harvester did that, which is why four
 * sweeps were owed rather than finished.
 *
 * So: a post whose `num_comments` is above zero and whose comment
 * fetch comes back empty is retried with backoff, and if it is still
 * empty it is counted as owed and named at the end rather than
 * written down as a thread nobody answered.
 *
 * Resumable. Every record already in the corpus is read first and the
 * sweep skips what it has, so a run that dies costs only its tail.
 *
 * Run: npx tsx scripts/harvest-reddit-titles.ts [--limit N] [--sub NAME]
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
const CORPUS = path.join(ROOT, "research", "corpus", "bolex-reddit-corpus.jsonl");
const API = "https://arctic-shift.photon-reddit.com/api";

/**
 * Where each sweep has to reach back to, from
 * research/roadmap.md. Each subreddit already has a recent watermark
 * from its selftext sweep, so a plain resume would fetch nothing:
 * these dates are what make the title sweep actually go back.
 */
const SWEEPS: Array<{ sub: string; since: string }> = [
  { sub: "AnalogCommunity", since: "2005-01-01" },
  { sub: "cinematography", since: "2022-11-18" },
  { sub: "Filmmakers", since: "2005-01-01" },
  { sub: "Super8", since: "2005-01-01" },
];

const PAGE = 100;
const PAUSE_MS = 900;
const RETRIES = 4;

interface Post {
  id: string;
  title: string;
  selftext?: string;
  author: string;
  created_utc: number;
  permalink: string;
  num_comments?: number;
  subreddit: string;
}

interface Comment {
  id: string;
  body?: string;
  author: string;
  created_utc: number;
  link_id: string;
}

interface Record {
  source: string;
  thread_id: string;
  thread: string;
  url: string;
  n: number;
  author: string;
  date: string;
  text: string;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const day = (utc: number) => new Date(utc * 1000).toISOString().slice(0, 10);

/**
 * One request, with the throttle treated as a throttle.
 *
 * `soft` says whether an empty result is plausible. Where it is not —
 * a post with comments — an empty array is read as "slow down" and
 * retried, and the caller is told whether it ever filled.
 */
async function get<T>(url: string, expectRows: boolean): Promise<{ rows: T[]; throttled: boolean }> {
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": "BolexArchive/1.0 (research harvest)" },
      });
      if (response.status === 422 || response.status === 429) {
        await sleep(4000 * (attempt + 1));
        continue;
      }
      if (!response.ok) throw new Error(String(response.status));
      const body = (await response.json()) as { data?: T[] };
      const rows = body.data ?? [];
      if (rows.length === 0 && expectRows && attempt < RETRIES) {
        await sleep(3000 * (attempt + 1));
        continue;
      }
      return { rows, throttled: rows.length === 0 && expectRows };
    } catch {
      if (attempt === RETRIES) return { rows: [], throttled: true };
      await sleep(2500 * (attempt + 1));
    }
  }
  return { rows: [], throttled: true };
}

async function main() {
  const limitArg = process.argv.indexOf("--limit");
  const limit = limitArg > -1 ? Number(process.argv[limitArg + 1]) : Infinity;
  const subArg = process.argv.indexOf("--sub");
  const only = subArg > -1 ? process.argv[subArg + 1]!.toLowerCase() : null;

  /* What the corpus already holds, so a resumed run adds and never
     repeats. Keyed the way a duplicate would actually look. */
  const seen = new Set<string>();
  const threadsHeld = new Set<string>();
  if (fs.existsSync(CORPUS)) {
    for (const line of fs.readFileSync(CORPUS, "utf8").split("\n")) {
      if (!line.trim()) continue;
      const r = JSON.parse(line) as Record;
      threadsHeld.add(r.thread_id);
      seen.add(`${r.thread_id}|${r.author}|${r.text.slice(0, 80)}`);
    }
  }
  console.log(`corpus holds ${seen.size} records across ${threadsHeld.size} threads`);

  const added: Record[] = [];
  const owed: string[] = [];

  for (const sweep of SWEEPS) {
    if (only && sweep.sub.toLowerCase() !== only) continue;
    console.log(`\n== r/${sweep.sub}, titles naming a Bolex since ${sweep.since}`);

    let after = sweep.since;
    let posts = 0;
    let fresh = 0;

    for (let page = 0; page < 200; page++) {
      const url =
        `${API}/posts/search?subreddit=${encodeURIComponent(sweep.sub)}` +
        `&title=bolex&limit=${PAGE}&sort=asc&after=${after}`;
      /*
       * The first page of a sweep is expected to have rows.
       *
       * The throttle-looks-like-emptiness trap is not confined to
       * comments, which is what the first version of this assumed. It
       * cost r/Filmmakers an entire sweep: the opening page came back
       * empty, the loop believed the subreddit had no matching posts
       * at all, and a hand check a minute later found five on the
       * first try. A later page may legitimately be empty, because
       * that is how the end of a subreddit looks; the first may not.
       */
      const { rows, throttled } = await get<Post>(url, page === 0);
      if (throttled) {
        owed.push(`r/${sweep.sub} page ${page + 1} after ${after} (throttled, not empty)`);
        break;
      }
      if (rows.length === 0) break;

      for (const post of rows) {
        posts++;
        const threadId = post.id;
        const permalink = `https://www.reddit.com${post.permalink}`;
        const source = `reddit.com/r/${post.subreddit}`;

        const body = (post.selftext ?? "").trim();
        if (body && body !== "[deleted]" && body !== "[removed]" && post.author !== "[deleted]") {
          const key = `${threadId}|${post.author}|${body.slice(0, 80)}`;
          if (!seen.has(key)) {
            seen.add(key);
            added.push({
              source,
              thread_id: threadId,
              thread: post.title,
              url: permalink,
              n: 0,
              author: post.author,
              date: day(post.created_utc),
              text: body,
            });
            fresh++;
          }
        }

        if ((post.num_comments ?? 0) > 0) {
          await sleep(PAUSE_MS);
          const { rows: comments, throttled } = await get<Comment>(
            `${API}/comments/search?link_id=t3_${threadId}&limit=${PAGE}&sort=asc`,
            true,
          );
          if (throttled) {
            owed.push(`r/${post.subreddit} ${threadId} (${post.num_comments} comments)`);
          }
          let n = 1;
          for (const comment of comments) {
            const text = (comment.body ?? "").trim();
            if (!text || text === "[deleted]" || text === "[removed]") continue;
            if (comment.author === "[deleted]") continue;
            const key = `${threadId}|${comment.author}|${text.slice(0, 80)}`;
            if (seen.has(key)) continue;
            seen.add(key);
            added.push({
              source,
              thread_id: threadId,
              thread: post.title,
              url: permalink,
              n: n++,
              author: comment.author,
              date: day(comment.created_utc),
              text,
            });
            fresh++;
          }
        }

        after = day(post.created_utc);
        if (added.length >= limit) break;
      }

      console.log(`   page ${page + 1}: ${posts} posts seen, ${fresh} records new, through ${after}`);
      if (rows.length < PAGE || added.length >= limit) break;
      await sleep(PAUSE_MS);
    }
  }

  if (added.length) {
    fs.appendFileSync(CORPUS, `${added.map((r) => JSON.stringify(r)).join("\n")}\n`);
  }
  console.log(`\n  ${added.length} records appended to ${path.relative(ROOT, CORPUS)}`);
  if (owed.length) {
    console.log(`  ${owed.length} threads whose comments never came back (throttled, not empty):`);
    for (const o of owed.slice(0, 20)) console.log(`    ${o}`);
    if (owed.length > 20) console.log(`    …and ${owed.length - 20} more`);
  }
}

void main();
