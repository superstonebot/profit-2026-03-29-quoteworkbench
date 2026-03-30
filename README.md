# QuoteWorkbench MVP

QuoteWorkbench is a polished static/local-first procurement desk for small teams that need to compare vendor quotes before creating a PO.

## What it does

- Loads a quick-start sample quote set
- Scores vendors side by side across:
  - price
  - lead time
  - quality
  - risk
- Supports weighted scoring presets:
  - Balanced
  - Cost Saver
  - Fast Track
  - Quality Guard
- Shows quote freshness and expiry warnings
- Generates negotiation notes and a counter-offer checklist
- Maintains a mini vendor history ledger
- Saves shortlist decisions and copy-ready summary cards
- Persists all user data in `localStorage`
- Supports Korean / English
- Detects the default locale from the browser on first load

## Stack

- Static HTML
- CSS
- Vanilla JavaScript modules
- Local persistence with `localStorage`
- Node test runner + `jsdom` for flow verification

## Files

- `index.html` — app shell
- `styles.css` — visual design
- `core.js` — scoring, persistence, recommendations, note generation
- `app.js` — UI rendering and interactions
- `main.js` — browser entry point
- `server.js` — tiny local static server
- `tests/flow.test.mjs` — automated end-to-end-ish user-flow test in jsdom

## Run locally

```bash
npm install
PORT=48765 npm run serve
```

Then open:

```text
http://127.0.0.1:48765/
```

## Test

```bash
npm test
```

## Verified flow

The automated verification covers one complete flow:

1. Start in Korean locale from browser language detection
2. Load sample quotes
3. Switch to the Quality Guard preset
4. Select `Delta Works`
5. Add a custom negotiation note
6. Save a shortlist decision
7. Copy the export summary
8. Toggle to English and confirm translated UI remains functional

## Notes

- The app is intentionally local-first and does not require any backend.
- Quotes added in the dialog are stored in `localStorage` and included in the history ledger.
- If local port `4173` is already busy, use any free port via `PORT=... npm run serve`.
