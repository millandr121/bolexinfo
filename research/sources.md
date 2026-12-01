# Source register

Every site offered for research, what it actually holds, whether it can be
reached from a build session, and what its terms allow. Kept so the same
links are not re-tested and the same dead ends not re-walked.

Reachability was tested on 2026-11-18 from this project's cloud session.

## Reachable

| Source | Holds | Reachable | Terms |
|---|---|---|---|
| [pacificrimcamera.com](https://www.pacificrimcamera.com/rl/rlBolex.htm) | **75 Bolex PDFs**, all downloaded and catalogued — 72 misc (brochures, instruction books, catalogues 1946–1965, *Bolex Reporter*, 16 technical bulletins), 11 price lists, 3 projector, with overlaps. The earlier count of 83 here was wrong, and so was "8 price lists" | yes | none stated; describes itself as "an online library of photo related PDF files" |
| [camera-wiki.org](https://camera-wiki.org/wiki/Bolex) | encyclopaedia entries | yes | **GFDL 1.3** — reusable with attribution and share-alike |
| [filmatlas.com](https://www.filmatlas.com/entry/150) | Bolex Stereo / Triorama, detailed | yes | no licence stated; cite Hess, Hillary (2024), *Film Atlas*, FIAF / George Eastman Museum. Some images credited individually |
| [pathefilm.uk](https://pathefilm.uk/95gear/95gearBolex.htm) | 9.5mm gear, Pathé side | yes | none stated |
| [bolexh16user.net](http://bolexh16user.net/) | H16 cameras, lenses, motors, accessories; a repair list | yes | none stated |
| [phsc.ca](https://phsc.ca/repair/Bolex/bolex_camera-h8_h16.pdf) | H8/H16 **repair manual**, 31 MB | yes | none stated |
| [cinematography.com](https://cinematography.com/index.php?/forums/forum/78-bolex/) **via the Wayback Machine** | a dedicated **Bolex forum** (forum 78), 27 listing pages, **571 threads** 2003–2026 — repair knowledge, technical argument, history, the working technicians | **only through web.archive.org** — see below | posts are their authors' own words; treat as citable sources, not reusable content |

## Not reachable from a build session

| Source | Why |
|---|---|
| [bolex.com](https://bolex.com/) | 406 — blocks automated requests |
| [manuals.plus/category/bolex](https://manuals.plus/category/bolex) | 403 |
| [learncamerarepair.com](https://learncamerarepair.com/productlist.php?category=2&secondary=109) | 403 |
| [filmlabs.org Bolex_Manual.pdf](https://www.filmlabs.org/docs/Bolex_Manual.pdf) | no response |
| [Facebook group 746982282801800](https://www.facebook.com/groups/746982282801800) | private; serves a login wall to anything unauthenticated |

Blocked does not mean unusable — a person with a browser can open any of
them. It means the material has to be fetched by hand and brought in.

## Reading cinematography.com

The live site sits behind a Cloudflare interstitial that answers anything
non-interactive with 403, a real headless Chromium included — it never gets
past "Just a moment...". The forum is readable all the same, because the
Wayback Machine has it: 1,930 archived URLs under the Bolex forum and
snapshots of the listing pages as recent as 2026.

Two details make the difference between working and not:

- Use the **raw `id_` replay endpoint**
  (`web.archive.org/web/<timestamp>id_/<url>`), which serves the stored
  bytes without the archive's own chrome. It answers in about a second,
  where the ordinary replay URL takes long enough that this session's
  proxy closes the tunnel first and curl reports a bare connection reset.
- The forum is **Invision Community**, and its post bodies are
  `<div data-role='commentContent'>` with **single-quoted** attributes and
  nested divs. Author, date and body appear in that order per post.

`research/findings/cinematography-forum.md` records what the threads
actually hold. The harvest scripts are not committed: they are scaffolding,
and re-running them is a minute's work from the notes above.

### What may be done with it

Forum posts are the writing of the people who wrote them — Dom Jaeger,
Simon Wyss and the rest are living specialists, not an anonymous data set.
So the rule here is the same one the rest of this project follows for
material it did not create:

- **Facts** learned from a thread may be stated on the site in our own
  words, cited to the thread.
- **Short quotations** with the author named are ordinary scholarly use.
- **Wholesale republication** of posts is not ours to do, and bulk forum
  text never becomes page content.
- Nothing is **attributed** to a named person that they did not write.

## Notable documents

### The factory service manuals, on archive.org

Found 30 November 2026 and now hosted, which closes the "repair manuals
to host" line that had been on the roadmap since the beginning.

- **`archive.org/details/bolex_service_manual_1961`** — Paillard S.A.,
  Sainte-Croix. *Pièces de rechange et instructions techniques*, 290
  pages, trilingual, H16 from serial 100401 and H8 from 97801. Parts
  drawn in disassembly order with the symbol and number to order each
  one by, a trouble shooting table (defect against cause and remedy,
  including the pressure-pad figure of 90 ±10 grams), obligatory
  improvements, camera-to-camera conversions, and the gear train drawn
  out. The binder is a 1961 edition updated in service: sheets inside
  it are dated into 1963.
- **`archive.org/details/bolex_service_manual_1971`** — Bolex
  International S.A. 118 pages, H16M, RX, SB, SBM and the EBM.

Both were scanned by a private contributor and have been public since
2022. **Take the `_text.pdf` derivative, not the plain scan**: it is
half the size, its image layer is 264 ppi against the scan's 150, and
it carries the OCR as a real text layer so the PDF is searchable. The
plain scan has no text layer at all, and `_djvu.txt` is a separate
file.

Neither carries a licence statement, and both print a line saying they
are lent to the service department and must not be handed to third
parties. Paillard's camera business is gone; Bolex International S.A.
still exists in Sainte-Croix. So this is published knowingly rather
than innocently, the reasoning is on the page itself, and it comes
down if the holder asks.

### Pacific Rim

**All 75 Bolex PDFs on Pacific Rim were downloaded and catalogued on 25
November 2026. The full list, what each one is, which are mined and
which are not, is in findings/pacific-rim-sweep.md.** That file also
collects the OCR traps document by document, which is the part worth
reading before opening any of them.

Picked out of the Pacific Rim list because they close a known gap:

- `rl/00936/00936.pdf` — **Bolex 16 Pro Sales Brochure**. Primary source,
  Paillard Inc., dating code 7/70. Read; see findings/bolex-16-pro.md.
- `rl/02239/02239.pdf` — **Bolex 5120 dealer sheet**, Ehrenreich
  Photo-Optical Industries, code P-76. Read. Settles that the 5120 is a
  Super 8 sound camera, not a projector, and heads the Sound-8 line above
  the 581 and the 551XL.
- Bolex catalogues, paired to the right ids. This file previously listed
  them in the wrong order, which would have dated a Feb 1952 catalogue to
  1946 and backdated everything read out of it by six years:
  - `rl/02027` — **1946**. Image-only scan, 122 MB.
  - `rl/01775` — **Feb 1952**. Image-only, 78 MB; OCR'd, and its pages 21
    and 22 are a full Bolex retail price list.
  - `rl/01859` — **Nov 1952**. Carries text, and **pages 21 and 22 are a
    second full retail price list**, nine months after the February one.
    Mined. It prices the **Bolex Stereo** in full, kit by kit, which no
    other document here does. Setting it beside February: every H-16 and
    H-8 outfit with a single lens held its price exactly, the two
    three-lens outfits rose $7.00 and $8.05, the Yvar 75mm went $87.50 to
    $94.50 and three small Yvars rose a few dollars, and an H-8 with the
    Yvar 13mm appears that February does not sell.
  - `rl/04916` — **Feb 1965**. Carries text. Mined for prices and has
    **none**: not a price in the document. Worth knowing so nobody opens
    122 MB looking again.
- **The dealer price lists, and a trap in the 1970s ones.** Seven of the
  eight Pacific Rim holds have now been mined: `rl/04928`, `rl/04929`,
  `rl/04932`, `rl/04933` (1965–67), `rl/02211`, `rl/02210`, `rl/02209`
  (1976–79). Transcriptions are in `research/price-lists/`.
  - `rl/02211` — **1 October 1976**, EPOI. Columns print as **Dealer Cost
    then Suggested Retail**, so retail is the *second* number.
  - `rl/02210` — **1 January 1978**, EPOI. Columns print as **Suggested
    Retail then Dealer Net**, the other way round, so retail is the
    *first* number.
  - Nothing distinguishes them but the column headers, which the OCR does
    not reliably keep beside their own numbers. Taking the same column
    from both would publish a dealer's cost as a shop price, roughly a
    third under. Both headers were read off the rendered page, and so was
    every figure taken from them. The same rule holds for the rest.
  - These two also price the **H-16 EL, EBM and SBM**. All three now have
    entries, written from `rl/02241`, the EPOI brochure covering the five
    H-16 models, which gives full specifications and the same product
    numbers the lists use. The rest of the gap is in
    findings/models-the-price-lists-name.md.
- **The price-list index holds ELEVEN, not eight.** This file said eight
  for a long time and it was wrong: `rl/rlBolexPriceLists.htm` lists
  eleven, one of which is a projector sheet. All ten Bolex ones are now
  mined. The two found late were:
  - `rl/04950` — **13 February 1970**, H-16 dealer list, two pages, one
    Suggested Retail Price column. It fills the 1967 to 1972 gap, which
    was the widest the chart had, and it is the densest single document
    the archive holds: lenses, accessories, tripods, motors, cases, the
    S-311 and S-321 projectors and the camera bodies, each with its
    five-letter code. Its OCR corrupts the prices themselves, printing
    48.00 as 4B.00 and 59.50 as 59_50, so every figure was read off the
    rendered page.
  - `rl/04946` — **Bolex/Hasselblad Federal Supply Schedule**, 30 March
    to 30 November 1970, 16 pages. A GSA contract price list covering
    Bolex cameras, Super 8 projectors, Hasselblad and **the Bolex 16
    Pro**. Downloaded, not yet mined. Government contract prices are not
    retail and would need saying so plainly if used.
- **Three more price lists exist and are not on Pacific Rim.** Each is
  named as the one its successor replaced:
  - `rl/04950` (Feb 1970, 16mm) replaces a list dated **February 1969**.
  - `rl/04932` (Feb 1972, 16mm) replaces one dated **July 1971**.
  - `rl/04942` (Feb 1972, Super 8) replaces one dated **June 1971**.
  The 1971 pair would be the earliest pricing the archive could hold for
  the EBM and the Super 8 line.

  **Two of the three are for sale, 30 November 2026.** Not in Pacific
  Rim's free reference library, which is why four sweeps of it never
  found them, but in their shop catalogue at
  `pacificrimcamera.com/catalog/ae11.htm`, as physical paper:

  | Item | What | Condition | Price |
  | --- | --- | --- | --- |
  | 83708 | Bolex price list, **Feb 1969** | EX | $10.00 |
  | 83709 | Bolex price list, **July 1971** | EX | $10.00 |
  | 78425 | Bolex price list, **July 1971** | EX+ | $10.00 |
  | 135524 | Bolex price list, **June 1969**, 8 pages | EX | $15.00 |

  June 1969 is new information: no document the archive holds names it,
  so it was not on the missing list at all and there may be others like
  it. Eight pages makes it a substantial one.

  **June 1971, Super 8, is not there.** The nearest thing they sell is
  an undated eight-panel Super 8 fold-out, which is a sales brochure.
  That one stays a watching brief.

  Buying and scanning the three would cost $35 and would give the
  archive the earliest pricing it could hold for the EBM, and a 1969
  pair either side of a year it currently has nothing for.
- **The Feb 1970 list keys every row to the Bolex Reporter Product
  Buying Guide**, by page number. Pacific Rim holds Bolex Reporter
  issues 1967 to 1972 in its Misc section. That guide is therefore a
  real document with a known structure, and finding the matching issue
  would pair a picture and a description to each priced line.
- **`rl/04932` holds camera bodies, not only lenses.** It was mined for
  lenses first and the bodies were missed: the EBM at $1,320.00 body
  only, the SBM at $720.00, the REX-5 and the M-5. It also has **no EL
  in it at all**, which with the EL present in October 1976 brackets
  that camera's arrival between the two dates. Its OCR renders every
  capital B as an E, so BOLEX reads EOLEX and SBM reads SEM; read it by
  eye.
- **The two Super 8 price lists, downloaded and mined.** Both have a
  single Suggested Retail column, so neither carries the 16mm lists' trap.
  - `rl/04942` — **23 February 1972**, Paillard Inc., Linden NJ and Los
    Angeles. Headed "BOLEX SUPER 8MM CONFIDENTIAL PRICE LIST,
    MODIFICATION OF PRICE LIST DATED JUNE, 1971", so a **June 1971 list
    exists** and is not on Pacific Rim. The bracketed number beside each
    row is the dealer's cost, not a product code: the 160 Macrozoom reads
    `(08200-00)` against a $300.00 retail, which is $200.00 to the dealer
    and $190.00 at three or more.
  - `rl/02226` — **1 April 1979**, Bolex (U.S.A.) Inc., list no. S1.
  - **This was the manufacturer document for the SP8**, which the archive
    had no entry for: "SP8 SOUND, product 2480, w/f/1.3 15-30mm Zoom
    Lens, $299.50". The SP 8 entry is now written from it. The same page
    prices the SM8 Sound at $449.50 and the 18-5L Super at $199.50, both
    of which the archive had undated and unpriced.
  - **The SM-80 question, answered.** The April 1979 list has no SP 80.
    It has an **SM-80 Programmatic** at $780.00, which looked at first
    like the SP 80 under another name. It is not. Super8Data has it as
    its own 1977 model with a 240m reel, recording on both tracks and a
    f/1.2 12.5-25mm lens, against the SP 80's 180m reel, single track and
    1973 to 1974 run. So the SP 80 still has **no** manufacturer document
    and the entry is unchanged. An SM 80 Programmatic entry is a separate
    thing the archive could add, and it now has a price for it.
  - Same source on the family: the SP 8 runs on Eumig's Mark S chassis,
    and the SP 80 on the SP 8 Special's. That is a collector database,
    not Bolex, so it is cited as one.
- **The 1965 lists hold projectors, and the archive had only taken lenses
  and accessories out of them.** `rl/04929` (June 1965) prices the 18-5
  and 18-5 Automatic in six configurations each, by case and by lens,
  with a five-letter code for every one, plus the separate projector
  lenses. Those are in now. It also prices an **18-5R Automatic
  Projector**, identical in price to the 18-5 Automatic, and the price
  list does not say what the R means. **`rl/04924` does: "A 50-cycle
  version R is available for use outside of the U.S.A."** So the 18-5R
  is the export 18-5 Automatic and not a separate model, which is why it
  costs the same to the cent. No entry needed, and the question is
  closed.
- `rl/04927` — **Paillard's factory service charges**, Service and
  Technical Division, New York and Los Angeles. Undated; the footer print
  code reads SU-58, and the Octameter installation is at the same $75.50
  the November 1952 list gives while the sound-sprocket installation has
  gone from $13.50 to $16.50, so it is later than 1952. Retail and Dealer
  Net columns, in that order, read by eye.
  - **An H camera overhaul was $48.00, a clean and lubrication $30.00**,
    parts extra. An 8mm L8, C8 or B8 was $22.00 and $14.50, an M8
    projector $22.50, a G816 $58.00. Cited in the "What one is worth"
    article, which until now asserted that servicing costs a meaningful
    fraction of a camera's value without anything behind it.
  - It also prices **conversions and modernizations**, which is history
    the archive does not otherwise hold: a new Supreme Turret fitted to
    an H-8 or H-16 for $74.50 less $10.00 for the old one, a Deluxe
    Turret for $49.00 less the same, an Octameter installation, a filter
    slot with holders and gelatins, sound sprockets for H-16 only, a new
    pressure pad, a 20 per cent stronger spring motor, a third turret
    focusing lock, and **conversion of a C-8 to a B-8**. Worth an entry
    or an article of its own; not yet written up.
  - Several figures in it are OCR-damaged, $48.00 printing as $~8.00 and
    $74.50 as $?q.50. Read the page.
- "Bolex Sterero Instruction Book" (their spelling) — the Stereo/Triorama.
- The SP 80 is **not on Pacific Rim**, despite an earlier note here saying
  an "SP8/SP80 Instruction Book" was listed. It is not. The SP59 to SP62
  codes on that site are its own bulletin numbering, not model names. The
  SP 80 entry rests on dealer and collector listings only, and a
  manufacturer document for it is still wanted.
- **15 technical bulletins, 1959–1962, downloaded and hosted** at /manuals.
  Not repair material, which is what this file and the roadmap both said:
  they are dealer literature. Lens charts, accessories, the Tripod H, the
  Pan Cinors, anamorphic projection, photomicrography. The count of 29 was
  wrong too. The series runs to at least No. 36, Pacific Rim holds 16, and
  one of those (No. 3, `rl/02108/02108.pdf`) 404s on their own server.
  **Re-checked 25 November 2026: still 404, and the archive hosts all 15
  that do resolve.** The bulletin series is therefore complete as far as
  Pacific Rim can make it.

## How material gets here

Attaching a file to the conversation works: it arrives as a real file and
can be read, catalogued and committed. That is the shortest path for
anything found by hand, the Facebook group included.

## ETH-Bibliothek Bildarchiv (E-Pics Image Archive)

<https://ba.e-pics.ethz.ch/> — the ETH Zurich library's image archive.
Given by the site owner, 2026-11-19, as five record links.

**This is the first source found that offers genuinely reusable
historic photography of Paillard and Bolex.** Nearly everything else
is either rights-reserved (bolex.com states its pictures are the
property of Bolex International SA and may not be reproduced without
written permission) or simply does not exist (Wikimedia Commons holds
nothing for Moïse Paillard, Bogopolsky or the early factory).

Almost every relevant record is **Creative Commons BY-SA 4.0**; a few
older ones carry the **Public Domain Mark**. Each record states its
licence in `eth_license` and its required credit line in
`eth_copyright_notice`, e.g. "ETH Library Zurich, Image Archive /
PI_38-G-0023".

### Reading it

The site is a JavaScript application and its URLs are hash fragments,
so the asset id never reaches the server and fetching the URL returns
only the shell. Two non-obvious things, recorded so they need not be
rediscovered:

- The data comes from `https://api.ethz.sharedien.com/api/v10/`.
  `assets/{id}/properties` is the metadata, `assets/{id}/derivations`
  lists the files (Original TIFF, Print, Screen, Thumbnail), and
  `POST assets/search` takes `{"q": "...", "operator": "And"}`.
- It needs a bearer token, which the front end obtains anonymously.
  Load any archive page in a browser and read the `authorization`
  header off its own API calls. The token is short-lived.

Titles are frequently **German only**. A reader that keeps only
`dataLanguageIdentifier == "en"` silently drops most records' titles
and makes the archive look empty — it is not.

### What it holds

"Bolex" returns 7 records; "Paillard" returns far more, but most are
an unrelated person (C. Paillard) or a street, so results must be
filtered on the title and description actually naming the company or
Sainte-Croix.

Genuinely relevant, all CC BY-SA 4.0:

- `PI_38-G-0023` — **Paillard cine projector, 10 January 1937**, glass
  plate, Photographisches Institut der ETH Zürich. A studio
  photograph; the Paillard name is legible on the reel.
- `PI_51-S-0086` — **Paillard 16mm camera in an equatorial mount**,
  December 1951, made for the Swiss Federal Observatory's solar
  eclipse observations, ordered by Prof. Max Waldmeier.
- `Com_C16-049-001` … `-005` — five press photographs, **1967**, Jack
  Metzger (1918–1999), "Fototipps für Amateure": a Paillard Bolex 150
  Super beside a Kodak Retina S2.
- `SIK_03-080632`, `-080636` — **the Paillard-Bolex-Hermes works at
  Sainte-Croix**, November 1996, Hans-Peter Bärtschi (1950–2022).
- `SIK_03-080637` — Sainte-Croix, Paillard, Colonie du Progrès, 1996.
- `SIK_03-080656`, `-080659`, `-080660`, `-080663`, `-080664`,
  `-080665` — Sainte-Croix, Avenue des Alpes, Paillard, September 1996.
- `SIK_03-080641` — Sainte-Croix, Paillard, "à vendre 23'000m2",
  October 2002. The works offered for sale.
- `SIK_04-E1401-061` — Ste-Croix, the former Paillard MEM factory,
  2013, "today Migros".

The two ETH Photographic Institute plates are the only period
photographs of Paillard equipment this project has found that may be
reused. The Bärtschi series is modern but is the actual factory.

### Using it

BY-SA 4.0 requires the author, the licence and a link, and that
adaptations be shared alike. Putting a licensed photograph on a page
does not place the page under the licence; cropping or retouching one
does make that image an adaptation. So these are shown unaltered,
credited to the named photographer and to "ETH Library Zurich, Image
Archive", with the record signature and a link to the licence.

## Where the photographs actually come from

Written up on 30 November 2026 after a sweep of the places Andrew
found, because "where do people get old Bolex photos" has a real
answer and most of it is not reusable.

### Home Movies, and the end of the 1931 wall

Found 1 December 2026, and the most useful photographic source opened
since the archive started.

Everything else here from a magazine is pre-1931, because that is where
American copyright reliably runs out, and the practical effect was that
the chronology could be illustrated up to 1930 and then not at all.
**Home Movies**, the Los Angeles amateur monthly, was scanned by the
Library of Congress for the **Media History Digital Library**, and each
item carries the Library's statement that it is "unaware of any
copyright restrictions". That is the same footing as the pre-1931 trade
press, from an institution, and not an assumption made on this end.

Three bound volumes are on archive.org. There are no others: volumes
02, 05, 09, 16, 17, 20 and 23 were all probed and return nothing.

| Item | Volume | Year | Pages | Bolex mentions |
| --- | --- | --- | --- | --- |
| `homemovies06unse` | 6 | **1939** | 556 | 262 |
| `homemovies08unse` | 8 | **1941** | 690ish | 109 |
| `homemovies15unse` | 15 | **1948** | 690 | 333 |

They are full of the American Bolex Company's own full-page
advertising, which is the only widely published photography of these
cameras when they were new. Two are in use: the April 1939 page that
prices the H-8 by name, on the 1938 entry, and the May 1948
"Masterpiece" H-16, on 1949.

**How to find the ads.** The `_djvu.txt` has no page markers, so
splitting it is useless. Take the PDF and walk it page by page with
`pdftotext -f N -l N`, counting "bolex" against the word count: an
advertisement is three or more mentions on a page of under 700 words.
That gives about fifteen candidates per volume, and a 45 dpi montage
of those sorts them by eye in one look. 1939's are formal and
technical, 1948's are the dogs-and-horses kind.

**Still unmined, and worth it.** 1941 is untouched. 1939 and 1948 have
at least ten good pages each beyond the two taken. The same collection
holds *American Cinematographer* and *Movie Makers* on the same terms.

### Reachable from here, and used

**ETH Library Zurich, Image Archive** (ba.e-pics.ethz.ch). The best
source this project has. Not simple to search: it is a single-page app
whose search is a bearer-token API, so it has to be driven from inside
its own page session rather than with a plain HTTP client. Doing that
turns up about thirty Paillard and Sainte-Croix records. Most are
Hans-Peter Bärtschi's 1996 industrial survey, which we already use.
The find on this sweep was **LBS_MH03-0948**, the works from the air on
5 November 1925, **public domain**, seventy years older than anything
else here.

**The Internet Archive.** The pre-1931 trade press: Kodak's and Bell &
Howell's own advertising and booklets, out of copyright in the United
States and faithful scans of flat pages, so free of any new claim. Six
of the chronology's photographs came from there in one evening.

**Oficina Española de Patentes y Marcas.** Bogopolsky filed in Spain
twice and the office publishes both files as PDFs, drawings included.
ES 92.533 is the BOL-Cinégraphe, ES 104.557 the automatic camera.

### Reachable, and not usable as they stand

**pathefilm.uk**, **bolexh16user.net**, **vintagebolex.uk**. Rich, and
exactly the material this archive wants: factory interiors, a portrait
of Bogopolsky himself. None of them states where a single image came
from or under what terms. An enthusiast site reusing a photograph
without provenance does not give us the right to reuse it again, and
this project's rule is that a credit which cannot be checked is not a
credit. The way in is to write and ask, not to copy.

### Not reachable from this container

**Science Museum Group** (collection.sciencemuseumgroup.org.uk),
which holds the Paillard Bolex **H-9** we are missing a photograph of,
and the Buckingham Movie Museum / John Burgoyne-Johnson collection.
Their CloudFront serves this container a 403 to curl and to a headless
browser alike. Their images are CC BY-NC-SA 4.0, which is a licence we
could work with, so this is worth someone fetching from an ordinary
connection: object co241086 is the H-9.

### Worth asking, not taking

bolex.com states its historical photographs may not be reproduced
without written permission, and the notreHistoire records of Bolexes
being assembled are marked "tous droits réservés". Those are the
factory shots with cameras in them that everybody wants. The holders
are approachable: Bolex International, and in Sainte-Croix the CIMA
and the Musée Baud. See research/outreach.md.

Also rights-reserved, and named here because the photographs page used
to carry this and no longer does: the **Musée d'Yverdon et région**
holds photographs of Bolex cameras being assembled at Yverdon and of
the Bolex repair workshop, and the only surviving material found
anywhere on **Jacques Bogopolsky** himself is under the same terms.
Bolex International's own historical photographs remain the best that
exist of the early years and are the single most valuable thing
permission would unlock.

### The photographs page is unlinked on purpose

Taken out of the Library menu on 30 November 2026, and the route kept.
Do not "fix" the missing nav entry without reading this.

Nine photographs is not a gallery, and most of what is there is period
trade press rather than Bolex: a Bell & Howell Filmo booklet cover, a
Ciné-Kodak advertisement, a Victor Animatograph one. Each is doing real
work on the timeline, illustrating the year a competitor did something
that mattered to Bolex, and none of them is what a reader clicking
"Archive photographs" on a Bolex site expects to find.

The route has to stay regardless of the menu: every plate on the
timeline links its credit to `/photographs#slug`, which is where the
licence, the collection and the reference are, and the two CC BY-NC-ND
photographs require exactly that. The page is also not in the sitemap,
and was not before this.

If Bolex International ever grants permission, there is a gallery worth
a menu item and the entry goes back.

### A citable account, not a photograph

Barbara Turquier, "'Bolex Artists': Bolex Cameras, Amateurism, and New
York Avant-Garde Film", chapter 11 of an Amsterdam University Press
open-access volume, DOI 10.5117/9789462983168-13. Scholarly, free to
read, and good on what the H-16 meant to the American avant-garde.
Its own figure of an H-16 is credited to the National Media Museum,
which is the Bradford collection now inside the Science Museum Group.
