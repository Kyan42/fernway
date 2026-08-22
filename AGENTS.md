# AGENTS.md

## Setup commands
- Install: `pnpm install`
- Dev server: `pnpm dev` (port 3000)
- Seed test data: `pnpm seed`
- Tests: `pnpm test`

## User-visible behaviors
- Catalog at `/`, cart at `/cart`, checkout at `/checkout`
- Prices render as `$0.00` in `[data-testid=line-total]` and `[data-testid=order-total]`
- Free shipping applies over $50

## Conventions
- All money is integer cents until it hits `lib/format.ts`
- Order math goes through `computeTotals` in `lib/totals.ts` — never inline arithmetic in a page
- Local state is file-backed in `data/db.json`; run `pnpm seed --reset` for a clean slate
