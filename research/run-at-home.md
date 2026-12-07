# Run at home

Things that need your own machine rather than the cloud session the site
is built in. Short list on purpose.

---

## 1. Ask the Wayback Machine for copies of the quoted threads

**Why it cannot be done from the session:** every request to
web.archive.org is reset at the TLS layer from the cloud container,
while archive.org itself answers normally. So measuring the gap works
there and closing it does not.

The script is already in the repository, so there is nothing to copy
across. Pull the branch and run it.

```
git pull
npm install                      # only if you have not run it here before
npm run answers:save             # dry run: prints what it would submit, sends nothing
npm run answers:save -- --go     # actually submits
```

**Get a free archive.org key first.** It turns five hours into about
forty minutes. Sign in at archive.org, go to
<https://archive.org/account/s3.php>, and put the pair in your shell
before running:

```
export WAYBACK_ACCESS_KEY=...
export WAYBACK_SECRET_KEY=...
```

Without keys it still works, just at one page every thirty seconds,
because anonymous submissions are throttled hard.

**You can stop it any time.** Progress is written to
`data/answers/saved.json` after every single request, so a laptop that
goes to sleep costs one URL. Running it again skips everything already
submitted.

**When it has finished, wait before checking.** A page submitted to the
Wayback Machine takes anywhere from a few minutes to several hours to
start answering the availability API, so a survey run straight after the
submissions reads mostly as false negatives. Leave it until the next
day. The survey is resumable, so running it twice costs nothing.

Then:

```
npx tsx scripts/check-archive-coverage.ts --retry-missing
npm run answers:index
npm run typecheck && npm run build && npm test
git add -A && git commit && git push
```

That picks up the new captures and puts the "Archived copy" link on the
passages that have just gained one.

---

## 2. The H-9 photograph, from the Science Museum

**Why it cannot be done from the session:** the Science Museum Group's
collection site sits behind a CloudFront rule that answers this
container 403 to every request, curl and headless browser alike. From
an ordinary home connection it opens normally.

They hold a Paillard Bolex H-9 as object **co241086**:

<https://collection.sciencemuseumgroup.org.uk/objects/co241086/>

Their images are published under **CC BY-NC-SA 4.0**, which this site
can use: non-commercial, credit given, same licence passed on. That is
already how several photographs here are handled, so nothing new has to
be decided, and `lib/archival.ts` has the shape to copy.

What is needed, and it is three minutes of work:

1. Open the page and download the largest image offered.
2. Copy, from the page itself rather than from memory, the object
   number, the credit line exactly as they word it, the licence as
   stated, and any date or maker detail on the record.
3. Drop the file somewhere in the repository and paste the credit into
   the conversation. The entry, the resizing and the credit block get
   written from there.

The H-9 is the last 16mm-era camera in the catalogue with no picture at
all, and it is the one people ask about, so it is worth the three
minutes.

## 3. Three price lists that can simply be bought

Not a technical blocker, a shopping list. Pacific Rim's **shop**
catalogue, which is a different thing from the reference library the
archive has swept four times, sells the paper itself:

<https://www.pacificrimcamera.com/catalog/ae11.htm>

| Item | What | Price |
| --- | --- | --- |
| 83708 | Bolex price list, February 1969 | $10.00 |
| 78425 | Bolex price list, July 1971 (the better copy of two) | $10.00 |
| 135524 | Bolex price list, June 1969, eight pages | $15.00 |

That is $35 and it closes two of the three known gaps, plus one nobody
knew existed. A phone photograph of each page, flat and in daylight, is
enough: these are typewritten price columns, not halftones, and the
figures are what matter.

The one that is still missing after that is **June 1971, Super 8**,
which they do not have. It stays a watching brief.

## 4. bolexcollector.com, on a clock

**Michael's original domain expires 11 December 2026.** It is still
registered, at DreamHost, and was renewed on 10 November 2025. This
year that same November came and went without a renewal, which reads
like it is lapsing. Decided 7 December 2026: acquire it if it does.

### Why, in one line

The forum corpus links to bolexcollector.com from dozens of posts and
every one of those links is dead. A redirect to the archive revives
all of them. If a domain investor catches it instead, they point at
advertising.

### The window, from ICANN's own rules

| Stage | Length | Who can act |
| --- | --- | --- |
| Auto-renew grace | 1 to 45 days, the registrar picks | Michael, normally |
| Redemption grace | 30 days, mandatory | Michael, at a penalty fee |
| Pending delete | 5 days | nobody |
| Released | — | first come, first served |

So it becomes registerable somewhere between **16 January and 1 March
2027**. Nothing at all happens on the 11th except the DNS going dark.

### What to do, in order

1. **Before the 11th: keep trying to reach him.** If he renews, this
   whole section is moot and that is the best outcome by a distance.
   @bolexcollector on Twitter, the Bolex Collector Facebook page, or
   somebody in the users' group who knows him.
2. **Now: place backorders** at two or three drop-catch services.
   They cost nothing unless they succeed and they lapse harmlessly if
   he renews. Expect somewhere around $20 to $100 on success, and an
   auction if more than one person wants it, which for an aged .com
   with real backlinks is likely.
3. **From the 11th: watch for a registrar auction.** ICANN explicitly
   permits the registrar to auction a name during the grace period, so
   DreamHost may sell it directly rather than let it drop. That could
   be the actual route and it comes first.
4. **Mid-January onward: the drop window.**
5. **If it is acquired:** a 301 from every bolexcollector.com path to
   the matching bolexcollector.org one where there is a match, and to
   the homepage where there is not. The old URL structure is in
   `archive/wayback/`, so the mapping can be built from what is
   already held rather than guessed.
6. **And say so.** A line on the About page: the domain is held for
   Michael Tisdale and returns to him whenever he asks. See the note
   in outreach.md on why that has to be meant rather than said.

**One sad possibility worth naming.** ICANN requires the registrar to
send at least two renewal warnings before expiry and another within
five days after. His registrant address is very likely
mtisdale@bolexcollector.com, which has no MX records and cannot
receive anything. If so, the warnings about the domain dying are being
delivered to an address that only works while it lives, and nobody is
reading them.

## 5. Nothing else, yet

Everything else the site needs can be done from the session. This file
is here so that when something cannot be, it does not get lost in a
conversation.
