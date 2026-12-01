# The ten object pages with no photograph, and what has been tried

Written 30 November 2026, after a sweep that closed none of them, so
that the same ground is not walked again without a new idea.

Four cameras and six projectors have an entry, specifications and no
picture:

| Kind | Models |
| --- | --- |
| Cameras | H-9, 250, 5122 Sound Macrozoom, 564 XL Auto Focus Sound |
| Projectors | 501, 510, SM 80 Programmatic, Sound 714, Sound 715, Sound 815 |

Nine of the ten are the 1970s consumer line. The H-9 is the outlier and
is the one that can actually be solved.

## What was tried, and what each one gave

**Wikimedia Commons.** 180 Bolex files, searched model by model. Every
one is an H-16, a B8, a C8, a Paillard projector of the 18-5 family or
a lens. Nothing from the late Super 8 line, which is what you would
expect: nobody donates a studio photograph of a 1979 sound projector to
a free-media library.

**museum-digital, the German and European museum federation.** Sixteen
Bolex objects across all its institutions. Two 18-5s, an M8, an L8, a
233 Compact S and some catalogue plates. None of our ten.

**Pacific Rim Camera's Bolex literature,** which is where the
photographs on most of the other sourced pages came from. All 75
documents are already catalogued in `pacific-rim-sweep.md`, and the two
that cover the missing projectors were re-read page by page for this:

- `00953`, the 16mm range brochure, illustrates the **521** across a
  full page and describes the **510** and **501** in text only. The
  three share a chassis, which is exactly why the 521 photograph must
  not be filed under the other two. A reader would take it as a
  picture of the machine named above it.
- `02675` and `02670` cover the Super 8 cameras. The **250** appears
  only in a group photograph of four cameras in the Bolex Reporter,
  and at the resolution of that scan the body marking on the one that
  might be it cannot be read. Two of the four are legible: they are the
  280 and the 160. Filing an unidentified camera under the 250 would be
  a guess dressed as a record.

**Super8Data (filmkorn.org)** has all of them photographed. They are a
collector's own photographs with no licence stated, so the route is a
message asking, not a download.

## What would actually close these

- **H-9: solvable now.** Science Museum Group object `co241086`, under
  CC BY-NC-SA, unreachable from the build container and ordinary from a
  home connection. Written up as a step in `run-at-home.md`.
- **The nine Super 8 machines:** either a licensed photograph from
  somebody who owns one, or permission from Super8Data. Both are
  asking, not searching. The suggest page is the natural catch for the
  first.

## The rule this sweep kept running into

A photograph has to be of the thing it is filed under. Three times here
there was a picture that would have filled a hole and told a reader
something false: the 521 for the 501, the 521 for the 510, and an
unidentified body for the 250. An empty frame says "we do not have
this", which is true. The alternative says something that is not.

---

# The bare timeline years, 1 December 2026

Thirteen left of the original twenty-six: 1814, 1898, 1907, 1917,
1920, 1931, 1932, 1935, 1936, 1948, 1956, 1962, 1963. Three closed
today, 1938, 1942 and 1949, all from Home Movies. See `sources.md` for how that
source works.

Sorted by what each would actually take, rather than by date.

## Reachable now, with more of the same work

**1936, 1935.** Home Movies vol 8 is 1941 and has not been mined at
all. The 1939 volume is also the American Bolex Company's own
advertising, which is the company the 1936 entry founds, so a second
page from it would sit on that year honestly. Worth a pass.

Checked and ruled out for 1942: the 1941 volume's two "L-8" hits are
a **Keystone** Model L-8 projector, not the Bolex. The Bolex L-8 is
1942 and the next volume is 1948, which is where its plate came from.

**1956, 1962.** Wikimedia Commons has CC-licensed modern photographs
of the exact cameras: `Paillard-Bolex H16 Reflex camera 1956.jpg`
(CC BY 4.0, 4032x3024, Manuel Schmalstieg) would carry 1956. The
four-year rule only binds the earliest chapter, so a modern photograph
is allowed later on as long as the slide prints its real date, which
is how the 1875 slide already works.

## Blocked on the calendar

**1931, 1932.** Nothing published in those years is public domain in
the United States until 1 January 2027 and 2028 respectively. There is
no work to do here; there is a date.

## Blocked on a decision, not on a search

**1814.** Home Movies for 1948 carries an American Bolex Company
advertisement headed "Craftsmanship: proud heritage for 130 years",
showing a watchmaker at a bench. It is page 418 of `homemovies15unse`,
and it is the best illustration of that entry that could ever exist,
because the entry is a company founded in 1814 and photography did not
exist yet.

Using it means adding "1814" to the ANACHRONISMS set in
`tests/timeline-plates.test.ts`, whose own comment says that adding to
it "is a decision, not a convenience: the next bare year does not get
in just because it is bare". The precedent is good — 1875 carries the
works in 1996 and 1910 carries Victor's 1930 advertising, both company
entries that nobody photographed — and the case here is stronger,
since the advertisement is itself about the 1814 founding. It was left
alone rather than decided while nobody was about to disagree.

## Probably never

**1898, 1907, 1917, 1920.** Birt Acres' Birtac, Bell & Howell's
founding, their 17.5mm prototype, Paillard opening at Yverdon. All
four are pre-1931 and so would be free to use if a photograph existed,
and no photograph of any of them has been found in a collection that
states its terms. 1920 has the only real chance: Hermes typewriter
advertising from the 1920s would illustrate what the Yverdon plant was
opened to build.

## The Home Movies pages already surveyed

Both volumes were walked page by page and the Bolex advertisements
sorted by eye off a contact sheet. Recording them with page numbers so
that picking one later is a choice rather than a second search. Fetch
a page with `pdftoppm -r 300 -png -f N -l N <volume>.pdf out`.

**`homemovies06unse`, 1939.** Formal and technical, mostly; the
American Bolex Company at 155 East 44th Street, New York.

| Page | What it is |
| --- | --- |
| 135 | **Used, on 1938.** "When professional cameramen buy", with the H-8 price table |
| 157 | "Compare feature by feature", a woman holding the camera |
| 281 | "Thoroughbreds", horses |
| 325 | "Pedigreed", a dog show |
| 348 | "Aristocrats, the masters of action", riders |
| 447 | "Cherished moments", a child |
| 499 | "Only Bolex 16 and 8mm cameras have these 7 exclusive features", December |
| 25, 66, 280 | "Bolex because…", with the projector and accessory range |

**`homemovies15unse`, 1948.** Warmer and more illustrated; the company
has moved to 521 Fifth Avenue.

| Page | What it is |
| --- | --- |
| 193 | **Used, on 1942.** "The Winner, on points", the L-8 |
| 256 | **Used, on 1949.** "Masterpiece", an H-16 |
| 73 | A skier, with the H-16 |
| 133 | "Star performer", a ballerina, Model H-16 |
| 366 | "The secret of Bolex superiority" |
| 418, 472 | "Craftsmanship: proud heritage for 130 years", a watchmaker at his bench. **This is the 1814 candidate above** |
| 685 | "At Christmas, as throughout the year, better pictures with Bolex" |
| 210 | A Davega dealer page, prices rather than pictures |

**`homemovies08unse`, 1941, is not surveyed** and is unlikely to repay
it: it falls between the bare years, and the one thing it was checked
for, the L-8, is not in it.

Two cautions for whoever picks next. The 1949 slide is already an
H-16 and the 1938 slide is already an H turret body, so a third of
either would read as the same picture twice. And the entries these
would serve are mostly about companies rather than machines, which is
the case the "a picture must show what the entry names" rule is
strictest about.
