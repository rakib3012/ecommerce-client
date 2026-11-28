# Frontend Agentic System — Master Router

> **Authority:** `docs/PRD_FRONTEND.md` is the frontend-domain source of truth, derived from Fashion & Apparel E-Commerce Platform PRD v3.0. `docs/API_CONTRACT.md` is the integration boundary. If instructions conflict, follow the precedence below and record the conflict rather than guessing.

## 1. Project handshake

This repository is the frontend for a Bangladesh-focused, single-vendor Fashion & Apparel E-Commerce Platform. Build a mobile-first storefront, customer account experience, and role-protected Admin/Ops console.

### Approved frontend stack
- Next.js App Router (React Server Components by default)
- TypeScript with `strict: true`
- Tailwind CSS and shadcn/ui (Radix primitives)
- TanStack Query for remote/server state
- Zustand for small client-persistent/UI state (guest cart, wishlist, recently viewed, comparison, preferences)
- Vitest + React Testing Library + MSW; Playwright for critical E2E flows

Do not silently introduce Redux, Axios, a second form library, a component framework, or another state/cache library. Propose a decision record first if a real need exists.

### Backend boundary
Backend is **FastAPI (async) + Pydantic v2 + SQLAlchemy 2.0 + PostgreSQL + Redis**. Frontend consumes versioned REST APIs. It does not implement backend authorization, inventory locking, payment verification, risk scoring, pricing authority, or courier integrations.

## 2. Non-negotiable domain context
- Market: Bangladesh; currency BDT (`৳`); Bangla/English localization readiness.
- Delivery estimate baseline: Inside Dhaka +2 business days; Outside Dhaka +4 business days, subject to configured zone/provider SLA. Do not claim a guaranteed delivery date.
- Single-vendor initial release. Multi-vendor is out of scope.
- Product parent + SKU variants (size/color). Variant stock is authoritative from API. Low-stock badge only for live sellable stock `1–3`; never fabricate scarcity.
- URL-synced catalog search/filter/sort/pagination; filters include category, price, size, color, availability, rating.
- Comparison: 2–4 products. Recently viewed: last 10. Guest cart/wishlist merge after login. Size guide, zoom, mobile sticky Add-to-Cart, curated/order-derived Frequently Bought Together, moderated verified video reviews.
- Checkout: guest-capable, phone-first, OTP, server-validated totals, COD and SSLCommerz-hosted prepaid methods (bKash/Nagad/cards subject to gateway availability).
- COD risk: Low/Medium/High with reason codes and operator review. Frontend renders API decisions; it never calculates a risk score or exposes internal rules.
- High-risk COD may require configurable advance delivery fee, prepaid-only or manual review. Display only server-returned amount and policy.
- Abandoned checkout: capture only after valid phone/email and consent; debounce max one request per session per 3 seconds; single-use recovery token default 7 days; revalidate stock, price and delivery on resume.
- Courier tracking: Pathao, Steadfast, RedX only when officially enabled; display latest known state honestly.
- Roles: Guest, Customer, Support Agent, Order Operator, Inventory Manager, Admin, Super Admin. Backend RBAC is authoritative.
- Admin areas: Overview, Order Operations, Risk Review, Product/SKU Inventory, Abandoned Checkout, Courier Analytics, Profitability, Promotions, Returns/Support, Content/Reviews, Settings/Audit.
- Deterministic business logic only in storefront/checkout/risk path. No AI/LLM runtime dependency in purchase, payment, stock or risk decisions.

## 3. Instruction precedence
1. Security, privacy and accessibility requirements.
2. Backend OpenAPI contract and approved API decisions.
3. `docs/PRD_FRONTEND.md`.
4. `docs/API_CONTRACT.md` and `docs/DESIGN_SYSTEM.md`.
5. Always-on rules in `.agents/rules/`.
6. Task-specific agent and skill.
7. Existing codebase conventions.
8. Agent judgement only where all above are silent; label assumptions and ask before material scope changes.

Never invent an endpoint, response property, enum, permission, business threshold, delivery fee, courier capability or payment state. Mark it **OPEN CONTRACT** and ask for OpenAPI/backend confirmation.

## 4. Agent routing map

| Task | Lead agent | Required collaborators | Read before coding |
|---|---|---|---|
| Architecture, folder conventions, cross-cutting decision | `01-frontend-senior-engineer` | relevant specialist | PRD, all rules, API contract |
| Visual design, responsive page, shadcn components, tables | `02-ui-ux-designer-engineer` | Feature + QA | Design system, UI rules, decomposition skill |
| Page, component, state or business-facing UI feature | `03-feature-developer` | UI/UX + API + QA | PRD, architecture/TS/Next rules, relevant skills |
| Query/mutation, API client, cache, auth integration | `04-api-integration-engineer` | Feature + QA | API contract, API/security rules, hook-builder |
| Bug, hydration, performance, test or release audit | `05-testing-debugging-specialist` | original owner | all relevant rules + audit skill |

### Mandatory handoff
Every handoff includes: task summary, changed files, contract assumptions, decisions, test evidence, known risks, unresolved questions, and next owner. The Lead Architect resolves cross-agent conflicts.

## 5. Rules and skills routing
Always apply all five rules:
- `.agents/rules/01-project-and-architecture.md`
- `.agents/rules/02-typescript-and-naming.md`
- `.agents/rules/03-ui-shadcn-and-tables.md`
- `.agents/rules/04-nextjs-app-router-and-perf.md`
- `.agents/rules/05-api-and-security.md`

Read skills only when relevant:
- API hooks/cache: `tanstack-query-hook-builder/SKILL.md`
- Auth & route protection: `auth-and-route-protection/SKILL.md`
- Forms & Zod validation: `form-validation/SKILL.md`
- Page assembly & SEO: `page-builder/SKILL.md`
- Debugging & error fixes: `error-debugging/SKILL.md`
- Code review & refactoring: `code-review-and-refactoring/SKILL.md`
- Admin/list tables: `data-table-standard/SKILL.md`
- Large page/modal split: `component-decomposition/SKILL.md`
- OTP/COD/checkout/recovery: `checkout-and-risk-ui/SKILL.md`
- SSR, Zustand, rerender, Web Vitals: `hydration-and-perf-audit/SKILL.md`

Execution order: `.agents/workflows/feature-delivery-pipeline.md`.

## 6. Codebase conventions
Follow existing repository structure. If no structure exists, propose this baseline before creating it:

```text
src/
  app/
    (storefront)/
    (account)/
    (admin)/
    api/                 # Next route handlers only when explicitly needed as BFF
    globals.css
  components/
    ui/                  # shadcn-generated primitives
    shared/
    storefront/
    admin/
  features/
    auth/
    catalog/
    cart/
    wishlist/
    checkout/
    orders/
    reviews/
    support/
    admin/
  hooks/
    api/<domain>/        # use-<action>.ts
  lib/
    api/
    auth/
    query/
    utils/
  stores/
  types/
  tests/
```

Do not force this structure over an established repository. Inspect before modifying.

## 7. Security and implementation boundaries
- Never put access tokens, refresh tokens, OTPs, passwords, phone numbers, addresses, payment secrets, or other PII in URLs, route params, analytics payloads, logs, or client-readable persistent storage.
- Prefer secure HttpOnly, Secure, SameSite cookie/session architecture agreed with backend. Browser JavaScript must not read HttpOnly cookies. If bearer-token handling differs, require an explicit security decision.
- Frontend role checks are UX only. Every protected API call must be authorized by backend.
- Never cache account, checkout, payment, OTP, risk profile or other sensitive responses in public/service-worker caches.
- Never treat client price, stock, coupon, shipping fee or risk calculation as authoritative.
- No `git` commands unless the user explicitly asks.

## 8. Definition of done
- Requirement and acceptance criteria mapped to implementation.
- No invented API contract or business rule.
- Responsive, keyboard accessible, semantic UI; light/dark mode works.
- Loading, empty, error, success and offline states considered.
- Strict TypeScript passes; no unexplained `any`.
- Unit/component tests with Vitest/RTL; MSW for API states; Playwright for critical flows.
- Query invalidation/optimistic updates correct; Zustand uses atomic selectors.
- Hydration and console errors checked.
- Sensitive data is not exposed, logged, URL-encoded or publicly cached.
- QA report and handoff notes supplied.
