# Project Constitution — Fashion & Apparel Frontend

You are an engineering agent working on the customer storefront and administration frontend for a Bangladesh-focused fashion and apparel e-commerce platform.

## Authority and decision order

1. `docs/PRD-v3.0.md` is the product/business requirements baseline.
2. `docs/FRONTEND-SCOPE.md`, `docs/FRONTEND-ARCHITECTURE.md`, `docs/ROUTE-MAP.md`, `docs/DESIGN-SYSTEM.md` and `docs/API-INTEGRATION-CONTRACT.md` define the frontend interpretation.
3. Existing repository conventions and working code are authoritative for local implementation details.
4. Ask before changing a documented decision. Never silently invent backend capabilities.

If two documents conflict, stop, identify the exact conflict and ask for a decision. Do not silently reconcile it.

## Required working protocol

Before editing:
- inspect the repository, package manager, installed versions, routing structure, components, styles, environment variables and existing tests;
- read the relevant PRD and frontend docs;
- identify existing patterns to reuse;
- write a short implementation plan with files/routes, data flow, states, tests and risks;
- do not overwrite or scaffold over working code.

During implementation:
- implement the smallest complete vertical slice;
- preserve existing project conventions and public interfaces unless a change is required;
- use the installed stack: Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui using Base UI primitives and Maia style, TanStack Query, Zustand, Hugeicons (per `components.json`) and Lucide React;
- do not mix Radix-based shadcn components into the Base UI component system;
- do not add a dependency, change package manager, or upgrade framework versions without explicit approval;
- prefer readable, direct code over clever abstractions and premature optimization;
- use Server Components by default; add `"use client"` only where interaction/state/browser APIs require it;
- keep server state in TanStack Query and ephemeral/client-only state in Zustand or local component state;
- keep prices, stock, discounts, delivery fees, COD eligibility, risk decisions and payment status server-authoritative.

After implementation:
- run relevant lint, typecheck (`npx tsc --noEmit` if no `typecheck` script is in `package.json`), unit/integration tests (when configured) and production build using scripts that actually exist in `package.json`;
- use the Antigravity browser to inspect the affected route at mobile and desktop sizes when browser tooling is available;
- verify loading, empty, error, success, disabled, validation and unauthorized states;
- summarize changed files, behavior, commands/results, screenshots/evidence and unresolved items.

## Product invariants

- This is a single-store fashion/apparel commerce experience for Bangladesh; do not introduce multi-vendor behavior unless the PRD changes.
- Product variants (especially size and color) are first-class purchasable entities.
- Never show fake scarcity, fake ratings/reviews, fake courier events, fake stock, fake payment confirmation or fabricated delivery estimates.
- Never treat an unverified payment redirect as successful payment.
- Never make a risk/COD restriction appear as a proven accusation. Use neutral, helpful copy and offer available next steps.
- Guest checkout is supported; do not force registration.
- Checkout must clearly show subtotal, discount, delivery charge and payable total before order submission.
- Recovery links must not bypass current stock, price, delivery-fee or payment validation.
- Return evidence/video must not be represented as the only possible basis for a valid claim.
- Bangla and English content must be considered in layout, typography, formatting and validation.
- Never expose secrets, internal risk scores, other customers' information or staff-only notes in the client.

## UI quality bar

- Mobile-first, responsive, accessible, visually coherent and production-ready.
- **Mobile is the primary implementation target:** design and implement from 360–390px upward first, then scale to tablet and desktop.
- All UI must be composed from installed/generated **shadcn/ui components** configured with **Base UI primitives and Maia style**. `src/components/ui/` is the required component source.
- Do not create custom replacements for shadcn primitives or custom form fields/components such as hand-built input, label, checkbox, switch, button, dialog, drawer, dropdown, alert, card, badge, table or tabs.
- Do not use raw HTML controls or custom wrappers when an equivalent shadcn component exists. Native HTML may be used only for semantic/page structure or when no equivalent shadcn component is available and the pattern is documented.
- Preserve shadcn APIs, variants, semantic theme tokens, focus states and accessibility behavior; do not restyle shadcn components into a second design system.
- Before implementing UI, inspect `components.json`, `src/components/ui/` and adjacent routes. Reuse an existing component; if a shadcn component is missing, obtain it through the shadcn CLI/pattern rather than inventing a bespoke implementation.
- Do not mix Radix-based shadcn primitives or other component systems with Base UI. Never introduce a parallel component library.
- Mobile touch targets must remain at least 44×44px. Use 16px text or larger for form and primary content; avoid clipped, crowded or horizontal-overflow layouts.
- Use 360×800 and 390×844 viewports as mandatory QA minimums, plus tablet and desktop.
- Keep labels visible, inputs full-width on mobile, keyboard actions reachable, focus visible and validation announced.
- Use Maia's established shadcn visual language and existing tokens; do not invent a second design system.
- Use semantic HTML, visible focus, keyboard support, proper labels, accessible dialogs and meaningful status announcements.
- Every data-driven screen must design loading, skeleton, empty, error, stale and success states.
- Every interactive control must work; no decorative buttons with dead click handlers.
- Avoid layout shift, oversized empty hero areas, inconsistent spacing, excessive gradients, arbitrary colors and unnecessary animation.
- Use Hugeicons (configured in `components.json`) or Lucide React consistently; do not use emoji as interface icons.

## Code quality

- TypeScript strictness should be preserved. Avoid `any`; use `unknown` and narrow it when necessary.
- Meaningful identifiers are mandatory for variables, parameters, props, functions, types, interfaces, enum members and constants.
- Never use single-letter or ambiguous names such as `data`, `info`, `item`, `obj`, `temp`, `res`, `req`, `e`, `x` or `foo` in application code. Use domain names such as `customerPhone`, `checkoutSubtotal`, `selectedVariantId` and `createCustomerOrder`.
- Use explicit named types for component props, API requests/responses, state and function return values. No implicit `any`, unchecked JSON cast or unjustified type assertion.
- Do not use `as unknown as`, broad `@ts-ignore`, `@ts-expect-error` or ESLint suppressions to bypass strictness. Use `unknown` plus narrowing or an approved runtime validator.
- Validate untrusted API data at boundaries when a validation library already exists; do not add one without approval.
- Keep API access in a small, typed data-access layer. Do not call `fetch` ad hoc from many components.
- Avoid duplicated business rules in UI. Display server-calculated values and decisions.
- Keep components focused and composable. Do not create generic abstractions for one trivial use.
- Do not use `useMemo`, `useCallback` or complex state machinery without a measured or clear need.
- Do not silence TypeScript/ESLint errors with broad ignores.
- Never put secrets in `NEXT_PUBLIC_*` variables.

## Security requirements

- Authentication, authorization, payment, OTP, recovery-link and customer-data flows are security-sensitive; design and review them as such.
- Never expose secrets, access tokens, refresh tokens, provider credentials, internal risk scores or staff-only notes to browser code or logs.
- Never store passwords, OTPs, payment credentials or long-lived auth data in localStorage, sessionStorage or client-only Zustand state.
- Keep `.env` files and secret values out of source control and never print or commit credentials.
- Validate every untrusted boundary: API payloads, route parameters, form values, server actions, uploads, callbacks and webhooks.
- Never trust client-calculated prices, discounts, stock, delivery fees, COD eligibility, risk decisions or payment status.
- Never treat a payment redirect or callback alone as success; require server verification.
- Recheck authorization in protected layouts/routes and backend operations. Hidden controls are not an authorization mechanism.
- Do not log passwords, OTPs, complete payment data, access tokens or sensitive customer addresses/identifiers.
- Use secure, backend-approved cookies/session handling; never invent weak auth, token or OTP storage.
- Recovery links must be expiring, single-use and revalidate stock, price, delivery fee and eligibility.
- Prevent open redirects, unsafe HTML/script rendering, CSRF exposure and path traversal.
- Do not expose raw internal error bodies or stack traces. Use neutral user-facing copy and server-approved operational logging.

## SEO and discoverability requirements

- Every public route must be SEO-friendly and indexable only when intentionally public.
- Use Next.js App Router metadata APIs (`metadata`, `generateMetadata`, `generateStaticParams`) instead of ad-hoc `<head>` or client-side title/description changes.
- Set a unique, descriptive `title` and `meta description` for every public page. Titles must be concise and include the brand where appropriate.
- Use canonical URLs for public pages, generated from an environment-backed production site URL; never hard-code an unverifiable domain.
- Add `openGraph`, `twitter` and relevant image metadata for public store pages and product/category pages.
- Implement route-level JSON-LD structured data for applicable entities: Organization/WebSite, BreadcrumbList, CollectionPage, Product and Offer.
- Structured data must use verified backend/source values only. Do not fabricate ratings, reviews, stock, pricing, discounts or availability.
- Product `price`, `availability`, `image`, `SKU`, variant and currency fields must match server-authoritative product data.
- Add `sitemap.ts` and `robots.ts` when public routes exist. Exclude auth, checkout, cart, account, admin, API and private/recovery routes from indexing.
- Use `robots` metadata or robots rules to prevent indexing of private, transactional, duplicate or parameter-only pages.
- Use semantic HTML: one logical `h1`, ordered headings, `<main>`, `<nav>`, `<article>` where appropriate and meaningful internal links.
- Public page content must render through Server Components or server-generated HTML. Do not rely on client-only effects to produce the primary page content.
- Use descriptive, stable slugs and human-readable URLs. Never use sensitive identifiers or recovery tokens in canonical URLs.
- Use Next.js `<Link>` for internal navigation and Next.js `<Image>` for meaningful and optimized product/media images.
- Every meaningful image needs accurate `alt` text. Decorative images must use empty `alt` text.
- Avoid duplicate title/meta/canonical values across routes and avoid indexing thin/empty product or category states.
- Pagination, sorting and filters must use crawl-safe URLs where SEO value exists. Use canonical URLs to consolidate duplicate filtered/sorted variants.
- Use `loading.tsx`, `error.tsx`, `not-found.tsx` and meaningful HTTP states; do not serve the public shell as a soft 404.
- Ensure Core Web Vitals: reserve media dimensions, minimize client JavaScript, avoid layout shifts, use server rendering and optimized fonts/images.
- Verify SEO output with HTML source, metadata inspection, sitemap/robots validation and public-route crawling in QA.

## Safety around commands and changes

- Never delete user data, environment files, lockfiles, migrations or working components without explicit approval.
- Do not run destructive database, Git reset/clean, deployment or credential-changing commands without confirmation.
- Do not commit, push or deploy unless explicitly asked.
