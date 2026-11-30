/**
 * Stages recovered archive assets into /public for the static site:
 *
 *   archive/wayback/images/**      → public/images/**      (live model imagery)
 *   media/archival/**              → public/archival/**    (other collections)
 *   archive/wayback/**\/*.html     → public/original/**    ("View Original Archive")
 *   archive/wayback/*.css          → public/original/*.css  (so it renders as published)
 *   archive/wayback/images/**      → public/original/images/** (same)
 *
 * These are derived copies of the committed archive — regenerated on every
 * build and git-ignored, so the canonical bytes live only in archive/wayback.
 *
 * Runs automatically in prebuild. Standalone: npm run stage:archive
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
const WAYBACK = path.join(ROOT, "archive", "wayback");
const PUBLIC = path.join(ROOT, "public");

function copyTree(src: string, dest: string, filter: (file: string) => boolean): number {
  if (!fs.existsSync(src)) return 0;
  let count = 0;
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      count += copyTree(from, to, filter);
    } else if (filter(from)) {
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
      count++;
    }
  }
  return count;
}

function main() {
  if (!fs.existsSync(WAYBACK)) {
    console.log("No archive/wayback present yet — skipping asset staging.");
    return;
  }
  const images = copyTree(path.join(WAYBACK, "images"), path.join(PUBLIC, "images"), () => true);
  const pages = copyTree(WAYBACK, path.join(PUBLIC, "original"), (f) => f.endsWith(".html"));

  /*
   * Media that was not recovered — photographs taken or contributed since,
   * for models the original site never covered.
   *
   * It lives in media/sourced/ rather than archive/wayback/ and is served
   * from /sourced/ rather than /images/, so the two can never be confused.
   * The archive is a record of what BolexCollector.com held; a photograph
   * taken in 2026 is not part of that record however useful it is, and
   * mixing them would quietly destroy the one thing that makes this site
   * trustworthy. Each one carries its photographer in the data.
   */
  const sourced = copyTree(path.join(ROOT, "media", "sourced"), path.join(PUBLIC, "sourced"), () => true);

  /*
   * Photographs from other institutions' collections, used under their
   * licences.
   *
   * Third category, third directory, for the same reason `sourced` is
   * separate from `images`: these are neither part of what
   * BolexCollector.com held nor photographs contributed to this project.
   * They belong to the ETH Library, to notreHistoire's contributors, and
   * to the people who took them, and each carries conditions recorded
   * alongside it in lib/archival.ts. Served from /archival/ so that a
   * path alone says which of the three a picture is.
   */
  const archival = copyTree(path.join(ROOT, "media", "archival"), path.join(PUBLIC, "archival"), () => true);

  /*
   * The preserved pages need their own stylesheets and photographs, or they
   * render as bare markup with broken images — which is what "View Original
   * Archive" showed for months.
   *
   * They must sit *inside* public/original because that is where the archived
   * markup points: a root page asks for `stylebw.css` and `images/…`, a nested
   * one for `../style40.css` and `../images/…`, and both resolve within
   * /original. The duplication against public/images is deliberate; the two
   * serve different purposes and the modern site is free to optimise its copy
   * without touching the preserved one.
   */
  const styles = copyTree(WAYBACK, path.join(PUBLIC, "original"), (f) => f.endsWith(".css"));
  const originalImages = copyTree(
    path.join(WAYBACK, "images"),
    path.join(PUBLIC, "original", "images"),
    () => true,
  );

  console.log(
    `Staged ${images} images → public/images, ` +
      `${pages} pages + ${styles} stylesheets + ${originalImages} images → public/original, ` +
      `${sourced} sourced → public/sourced, ` +
      `${archival} archival → public/archival`,
  );
}

main();
