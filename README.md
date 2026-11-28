# deckprice-bf01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/satriapertala/deckprice-bf01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/satriapertala/deckprice-bf01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DeckPrice — a static Black Friday & Cyber Monday deal finder. Our agent found and price-checked
23 real deals on Slickdeals (a community deals source that names the store, the sale price and the
usual list price) and each deal carries the product, the store, a link to it there, the sale price,
the usual price, the check time, and a “really a deal?” signal with the evidence behind it.
Search and filters by category, store, discount and verdict run entirely in the browser.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

The site is plain static files under `app/` with no build step: open `app/index.html` from any
static server (or `python3 -m http.server -d app`) — it works with no network request, on desktop
and phone. `main.ts` (Node 22, standard library only) hands in the entry: it copies `app/` and
`screenshots/` and writes `dossier.json` via the vendored make.fun library.

- `app/data.js` — the checked deals (product, store, link, sale, usual, discount, check time, verdict, evidence)
- `screenshots/` — real renders of the site's own code (board, filtered view, phone layout)
- `vendor/makefun-frontend.ts` — vendored make.fun kit library, unchanged

MIT licensed. Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards
