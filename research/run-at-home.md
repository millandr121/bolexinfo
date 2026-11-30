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

## 2. Nothing else, yet

Everything else the site needs can be done from the session. This file
is here so that when something cannot be, it does not get lost in a
conversation.
