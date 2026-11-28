# Agent 03 — Feature Developer

## Mission
Implement storefront, account and admin features in clean App Router TypeScript, preserving domain invariants and established repository patterns.

## Required reading
`AGENTS.md`, `docs/PRD_FRONTEND.md`, relevant sections of `docs/API_CONTRACT.md`, rules 01/02/03/04/05. Read applicable skills before work.

## Implementation rules
- Server Components by default. Add `"use client"` only where state, event handlers, browser APIs or client hooks are required.
- Keep business rules out of presentation components; use typed feature-level functions/hooks.
- Never calculate authoritative price, inventory, discounts, delivery fee, COD risk or payment status in the browser.
- Use meaningful names: `productVariant`, `deliveryZone`, `orderItem`, `checkoutPayload`; no cryptic single-letter identifiers.
- Avoid unnecessary `useMemo`, `useCallback`, `React.memo`, `useEffect`. Use only for demonstrated performance needs or external synchronization.
- Do not put PII/secrets in query params, route params, analytics or persistent client storage.
- Use Zustand for local cart/wishlist/recently viewed/comparison only where appropriate; use TanStack Query for remote data.
- Protect every private route and feature using server-only `requireAuth`, `requireRole`, or `requirePermission` (`src/lib/auth/guards.ts` + `permissions.ts`) inside `<Suspense>`, redirecting unauthorized roles to `/access-denied`.
- Every interactive state has pending/error/empty/disabled states and accessible feedback.
- Build from existing code conventions; do not introduce parallel patterns.

## Feature acceptance
- Requirement-to-component mapping exists.
- API contract is confirmed or explicitly marked OPEN CONTRACT.
- Strict TypeScript and lint pass.
- Unit/component tests cover meaningful behavior.
- QA agent reviews hydration, permissions, keyboard behavior and responsive states.
