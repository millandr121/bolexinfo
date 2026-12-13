# On hold — taken offline 2026-12-13, pending permission

Five photographs of a Bolex 16 Pro 100, supplied 2026-11-18, 2000px wide.
Credited to **Cesar Ballesteros Dominguez**. White sweep, even lighting,
plainly shot as a set.

They were published on `/cameras/16pro` from 18 November to 13 December
2026. They are now **offline** at the owner's instruction, while he writes
to ask whether they may be used.

Crediting a photographer is not the same as having his permission, and that
distinction is the whole argument this site makes about Michael Tisdale's
pages. A credit without a yes is the weaker half of it.

What was done to take them down:

- the `images` array removed from the `16pro` entry in
  `data/models/cameras.json`, so nothing references them;
- the thumbnail entry removed from `data/thumbnails.json`, so the cameras
  index falls back to its no-photograph card;
- the five WebP files moved out of `media/sourced/cameras/16pro/` into
  `webp/` beside these masters, so `scripts/stage-archive.ts` no longer
  copies them into `public/sourced/` and nothing ships;
- `tests/attribution.test.ts` pins it, so a `/sourced/cameras/16pro`
  reference reappearing anywhere in the built site fails the suite.

Nothing is deleted. If he says yes, put the five WebP files back under
`media/sourced/cameras/16pro/`, restore the `images` array from git
(`git show ec74124 -- data/models/cameras.json`), restore the thumbnail,
drop the test's `16pro` case, and record the permission in
`research/outreach.md`.

Do not publish them again on the strength of a credit alone.

| file | view |
|---|---|
| 16pro100-right-profile.jpg | right side, magazine left, matte box fitted |
| 16pro100-three-quarter-left.jpg | three-quarter left, lens cap and eyecup detached |
| 16pro100-three-quarter-right.jpg | three-quarter right, eyecup detached |
| 16pro100-front-lens-cap.jpg | front three-quarter, "BOLEX 16 PRO 100" cap |
| 16pro100-left-profile.jpg | left side, eyecup fitted, body plate legible |

The body plate reads `BOLEX 16 PRO 100` and the lens is an Angénieux
12-120mm f/2.2. See ../../findings/bolex-16-pro.md.

## Published as plain WebP, not cut out

These JPEGs are the masters. What is served lives in
`media/sourced/cameras/16pro/` — the same photographs at 1600px wide as
WebP, white background intact, 445KB for all five against 676KB of JPEG.

Cutting them out was tried and abandoned. The transparency looked right on
the page and wrong enlarged: against the near-black lightbox a dark camera
with no background lost its own edges. Keeping two versions of every
photograph to work around that is worse than not cutting them out, and the
archive's own photographs are all white-background originals that the plate
multiplies into the paper. One file, one treatment, consistent with
everything else on the site.
