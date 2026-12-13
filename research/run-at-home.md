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

## 4. bolexcollector.com: still undecided, and a way to reach him

**Corrected twice on 12 December 2026. Read the whole thing before
acting on any part of it.**

The registry's thin record showed the expiration moving to 2027-12-11
and that was written up here as "it renewed, stand down". That was
wrong. The registrar's own RDAP, at
`https://dreamhost.rdap.tucows.com/domain/BOLEXCOLLECTOR.COM`, gives
the status as:

> active, **auto renew period**

`autoRenewPeriod` is an EPP status, and it means the **registry**
renewed the domain automatically when it expired. Not a person. ICANN
defines it as the grace period after expiry during which, if the
registrar deletes the name, the registry credits the renewal fee back
to them.

So nobody has decided anything. DreamHost has been billed for a year
they may not have been paid for, and they have roughly 45 days to
delete the domain and take the credit. If they do, it goes to
redemption, then pending delete, then it drops. **The original window
of roughly 16 January to 1 March stands.**

**The signal to watch**, at `https://rdap.org/domain/bolexcollector.com`:

| Status reads | Means |
| --- | --- |
| `auto renew period` | undecided, still in the grace window |
| `active` alone, after about 45 days | somebody paid, it is his for a year |
| `redemption period` | being deleted, the clock is running |
| `pending delete` | five days, and backorders matter now |

### The find that actually matters

The registrant is behind DreamHost's privacy service, Proxy Protection
LLC, so no name or address is exposed. But the proxy publishes a
working forwarding address:

**bolexcollector.com@proxy.dreamhost.com**

That is what a WHOIS privacy relay is for. Mail sent there is
forwarded to the registrant's real address, whatever it now is. It
does not depend on mtisdale@bolexcollector.com, which has no MX
records and bounces.

It is free to try, it is the designed mechanism, and it is the best
route to him found anywhere in this project. Caveats worth holding:
proxies filter hard, and if his underlying address is also dead it
goes nowhere. Neither is a reason not to send.

The phone and street address on that record (Brea, California) belong
to the proxy service, not to him. His own About page says Atlanta.

## 5. The Cloudflare cache rule serves stale HTML after a deploy

Found 2026-12-13, taking the 16 Pro photographs down. The deploy was
green, the image files were already 404 at the edge, and
`bolexinfo.pages.dev` served the corrected page. `bolexcollector.org`
still served the old HTML, with the five photographs still in it, for
minutes afterwards.

Proof it was the edge and not the build:

```
curl -sI https://bolexcollector.org/cameras/16pro
  cache-control: public, max-age=0, must-revalidate
  cf-cache-status: HIT
  age: 116

curl -s "https://bolexcollector.org/cameras/16pro?x=12345" | grep -c 16pro100
  0            # same URL, cache missed, page is clean
```

The origin sends `max-age=0, must-revalidate` on HTML, and Cloudflare
does not cache HTML by default. A `HIT` on that response means the cache
rule added in December is overriding both and holding pages at the edge.

**That is a consequence of the caching advice in this project, and it was
given without this caveat.** For a near-finished site that serves the
same pages for weeks it is the right trade. For a takedown it is the
wrong one: the one time the site must stop serving something
immediately, it keeps serving it.

Two things to do, in the dashboard:

1. **After any deploy that removes something, purge.** Caching →
   Configuration → Purge Everything. The site is small, so a cold cache
   costs nothing worth counting.
2. **Change the rule so it does not hold HTML.** Either scope it to the
   static paths that carry their own `Cache-Control` from
   `public/_headers` (`/_next/static/*`, `/images/*`, `/sourced/*`,
   `/archival/*`, `/manuals/*`, `/original/*`), or set its Edge TTL to
   "Respect origin TTL" so `must-revalidate` is honoured. The hashed
   asset paths are immutable and are where the speed comes from; HTML is
   a few kilobytes and gains little from being held.

`tests/headers.test.ts` checks that this repo never sends a long cache
on HTML. It passes, and it passed throughout. The rule lives in the
Cloudflare dashboard, outside the repository, where no test can see it.

## 6. Nothing else, yet

Everything else the site needs can be done from the session. This file
is here so that when something cannot be, it does not get lost in a
conversation.
