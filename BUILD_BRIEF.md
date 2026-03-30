# MVP 3 · QuoteWorkbench

## Concept
Comparison-first procurement desk for small teams that normalizes vendor quotes, scores options, and prepares negotiation notes.

## Original / competition
- Original pain sources: procurement and estimator discussions about drowning in quote PDFs and maintaining Excel price history.
- Competition: Precoro, Procurify, spreadsheets, shared-drive folders.

## Why this direction
The wedge is not end-to-end procurement. It is faster side-by-side comparison, freshness visibility, and decision support before PO creation.

## Target user
Procurement generalist, estimator, founder/operator buying recurring materials or services.

## Required product shape
- Web MVP
- ko/en support by default
- Detect default locale from browser on first load
- Small KO / EN switch at top
- Local-first persistence via localStorage

## Core feature
1. Quote matrix that scores vendors side by side using price, lead time, quality, and risk inputs.

## Supporting features
1. Weighted scoring presets by scenario
2. Quote freshness and expiry warnings
3. Negotiation note builder / counter-offer checklist
4. Vendor history mini-ledger with last update dates
5. Summary export card / shortlist recommendation view

## Onboarding / settings / persistence
- Quick-start sample quotes
- Settings for scoring weights and currency
- Saved vendor/quote history in localStorage
- Basic empty/error states

## Deliverables
- README.md
- RESULT.md
- Static web app files
- Minimal package.json and any verification scripts needed

## Verification target
User can load sample quotes, compare vendors, adjust weights, inspect freshness/risk, produce negotiation notes, and save a shortlisted decision in one complete flow.
