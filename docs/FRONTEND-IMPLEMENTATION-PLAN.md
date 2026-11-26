# Frontend Implementation Plan

This is a staged plan. The agent must audit the repository first and adapt this plan to the actual codebase.

## Phase 0 — Repository alignment (do first)

- Inspect installed versions, scripts, routes, component library configuration and current code.
- Confirm shadcn uses Base UI primitives and Maia.
- Confirm TanStack Query provider, Zustand setup, auth strategy and API client.
- Establish lint/typecheck/test/build baseline.
- Create route inventory and PRD traceability report.
- Confirm design tokens and responsive shell.
- Do not build features until the audit is reviewed.

## Phase 1 — Foundation and design system

- Root layouts, fonts, metadata and global theme.
- Header, mobile navigation, footer, container and page shell.
- Query provider and typed API client.
- Toast/feedback patterns, skeletons, empty/error components.
- Auth-aware navigation and admin shell.
- Accessibility primitives and responsive tokens.

## Phase 2 — Catalog experience

- Home page and merchandising sections.
- Category and product listing.
- Search, sort and filters.
- Product detail, gallery, size/color variants, size guide and delivery estimate.
- Recently viewed and comparison selection.

## Phase 3 — Cart and checkout

- Guest cart and cart drawer/page.
- Cart validation and server synchronization.
- Phone-first one-page checkout.
- Address selection, delivery fee/ETA and OTP.
- COD/prepaid selection, discounts and order confirmation.
- Payment pending/success/failure states based on verified backend state.

## Phase 4 — Customer account and retention

- Auth pages and profile.
- Order list/detail and tracking.
- Wishlist and guest-to-user merge.
- Abandoned checkout recovery.
- Return request and review submission.

## Phase 5 — Admin operations

- Admin dashboard and role-aware navigation.
- Order operations.
- Product/variant and inventory management.
- Risk review.
- Abandoned checkout queue.
- Courier shipment/tracking.
- Returns/reviews/support.

## Phase 6 — Analytics, polish and release

- Courier performance and profitability dashboards.
- PWA behavior.
- Performance optimization based on measurement.
- Full responsive/accessibility/security QA.
- Release checklist and operational documentation.

## Feature slicing

For every feature:
1. Requirements and acceptance criteria.
2. API contract.
3. UI states and responsive design.
4. Data types and query/mutation design.
5. Implementation.
6. Tests.
7. Browser QA.
8. Review and handoff.
