# Fernway

A small plant storefront. Browse the catalog, fill a cart, check out, and get an
order confirmation. Promo management lives behind an admin login.

## Getting started

```bash
pnpm install
pnpm seed
pnpm dev
```

The shop runs at [http://localhost:3000](http://localhost:3000).

## Pages

| Route | What it does |
| --- | --- |
| `/` | Catalog |
| `/cart` | Line items and quantity controls |
| `/checkout` | Shipping details and order summary |
| `/orders/[id]` | Order confirmation |
| `/admin` | Promo management (requires login) |

## Scripts

- `pnpm dev` — dev server on port 3000
- `pnpm seed` — reset local data (`pnpm seed --reset` clears orders too)
- `pnpm test` — run the unit tests

## Notes

- All prices are handled in cents; formatting happens in `lib/format.ts`.
- Order math lives in `lib/totals.ts` and is shared by the cart, checkout, and
  order confirmation surfaces.
- Local state is file-backed in `data/db.json` (created by `pnpm seed`); no
  external services or API keys are required.
- Admin login checks the `FERNWAY_ADMIN_PASSWORD` environment variable. If it is
  not set, admin access is simply unavailable.
