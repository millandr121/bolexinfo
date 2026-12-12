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

## 4. bolexcollector.com renewed itself. Stand down.

**Checked 12 December 2026: the domain did not lapse.** RDAP now reads
expiration **2027-12-11**, moved on a year, with "last changed"
**2026-12-12 at 08:54 UTC**. That is about ten hours after it expired.
Still at DreamHost, nameservers unchanged.

So the whole acquisition plan written here on 7 December is off. No
backorder, no drop window, nothing to watch in February. It was a
reasonable call on the evidence at the time, and the evidence was
wrong: last year's renewal came a month early and this year's came the
morning after, which read as a lapse and was not one.

**What it actually tells us, kept separate from what it might.**

Certain: a payment method on that account worked on 12 December 2026,
and the registration runs to December 2027.

Not certain: whether a person did it. Registrars commonly process
auto-renewals on or just after the expiry date rather than before, so
this may be a machine. It may equally be Michael acting on the notice
ICANN requires the registrar to send within five days of expiry.

Either way the earlier worry in outreach.md, that renewal warnings
were being delivered to mtisdale@bolexcollector.com and bouncing into
a domain that could not receive them, did not play out. Something got
through, or nothing needed to.

**What does not change.** Reaching him still matters, and this is
mildly encouraging rather than discouraging: the account is live. The
routes are unchanged and are in outreach.md section 3.

**How to check, for whatever comes next.** `https://rdap.org/domain/`
followed by any domain redirects to the right registry and returns
status and dates for any TLD. No account, no cost, authoritative.

## 5. Nothing else, yet

Everything else the site needs can be done from the session. This file
is here so that when something cannot be, it does not get lost in a
conversation.
