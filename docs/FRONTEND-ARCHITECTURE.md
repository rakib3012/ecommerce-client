# Frontend Architecture Guide

## Architecture principles

- Next.js App Router; Server Components by default.
- Client Components only for interactive experiences, browser APIs, Zustand stores and TanStack Query interactions.
- Feature-oriented organization that follows the repository's existing structure.
- One typed API/data-access boundary; no ad hoc endpoint calls scattered through UI.
- TanStack Query for remote state; Zustand for client-only cross-route state; local React state for local UI.
- Backend owns business truth: prices, inventory, discounts, delivery fee, risk, payment and order status.

## Suggested organization (adapt, do not force)

```text
src/
  app/
    (storefront)/
    (account)/
    admin/
    api/                 # only if Next route handlers are actually needed
  components/
    ui/                  # shadcn Base UI + Maia generated components
    shared/
    layout/
  features/
    catalog/
    cart/
    checkout/
    wishlist/
    comparison/
    orders/
    tracking/
    reviews/
    admin/
  lib/
    api/
    auth/
    query/
    format/
    utils/
  stores/
  types/
```

Do not reorganize a working repository merely to match this diagram. First audit the current tree.

## Data ownership

| Data | Owner | Frontend mechanism |
|---|---|---|
| Products, categories, search results | FastAPI | Server fetch or TanStack Query |
| Price, stock, variant availability | FastAPI | Display returned values; refresh on critical actions |
| Cart | Guest client + backend reconciliation | Zustand for guest UX; server API after auth if supported |
| Wishlist | Backend for signed-in user; local guest state | TanStack Query + small Zustand/local persistence |
| Comparison selection | Client | Zustand, max 4 IDs; compare result from API |
| Recently viewed | Client | Zustand persistence, bounded list |
| Orders, payments, tracking | FastAPI/providers | TanStack Query; never trust local-only status |
| Dialogs, menus, tabs | Component | Local state |
| Admin role/permissions | Backend auth/session | Server-verified claims/permissions |

## Rendering guidance

- Public catalog pages can use server rendering/caching only where data is safe to share.
- User-specific data must be request-scoped and must not enter a shared public cache.
- Avoid duplicate fetches from server and client for the same resource; use an explicit hydration/dehydration strategy only if installed version and project setup support it.
- Keep client bundles small; do not mark a whole page client-side just to support one button.

## State and mutation guidance

- Use query keys with stable, serializable parameters.
- Invalidate related queries after mutations.
- Optimistic updates are appropriate only when rollback is implemented and the UI can recover from server rejection.
- Prevent duplicate checkout submissions with UI pending state and backend idempotency.
- Keep client cart values as a UX snapshot; server validates variant, price and stock at checkout.

## Environment

Document actual variable names in `.env.example`. Never commit `.env`. Only variables intentionally exposed to browser may use `NEXT_PUBLIC_`. API base URL must be environment-configured, not hard-coded.
