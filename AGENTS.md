# Fashion & Apparel E-Commerce Platform — Master Agent Instructions (PRD v3.0)

## 1. Project Identity & Hard Guardrails

- **Project:** Fashion & Apparel E-Commerce Platform (`ecommerce-client`), a Bangladesh-focused, mobile-first modern SaaS storefront and operations console.
- **Stack:** Next.js (App Router), TypeScript (Strict), Tailwind CSS, shadcn/ui (`Maia` preset, `0.75rem` radius), TanStack Query, Zustand (`localStorage` persistence).
- **Single Source of Truth:** Always follow `docs/PRD_FRONTEND.md`, `docs/DESIGN_SYSTEM.md`, and `docs/API_CONTRACT.md`.
- **Forbidden Actions:**
  1. NEVER create custom page layout shells inside `src/components/` (e.g., NO `ShopLayoutShell.tsx`, `user-shell.tsx`). All shared layouts MUST use Next.js App Router `layout.tsx` inside route groups.
  2. NEVER use `PascalCase` or `camelCase` for folder names or component filenames. Use `kebab-case` everywhere.
  3. NEVER run `git` or `gh` commands unless explicitly instructed.
  4. NEVER install external AI/LLM SDKs into the runtime.

## 2. Canonical Directory Structure (Strict Enforcement)

```text
src/
├── proxy.ts                         # Edge route protection & role redirect
├── app/
│   ├── globals.css                       # Warm Cream, Espresso, Sage & Baby Blue tokens
│   ├── layout.tsx                        # Root HTML, fonts, ThemeProvider, QueryProvider
│   ├── (storefront)/                     # Public Storefront Route Group
│   │   ├── layout.tsx                    # Storefront Navbar + Footer + ComparisonTray
│   │   ├── page.tsx                      # Homepage
│   │   ├── shop/page.tsx                 # Product Listing Page (PLP)
│   │   ├── products/[slug]/page.tsx      # Product Detail Page (PDP)
│   │   ├── compare/page.tsx              # Product Comparison (2-4 items)
│   │   └── checkout/page.tsx             # Phone-first one-page checkout
│   ├── (auth)/                           # Auth Route Group
│   │   ├── layout.tsx                    # Centered split/minimal auth layout
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (account)/                        # Customer Account Route Group
│   │   ├── layout.tsx                    # Customer Sidebar + Account Shell
│   │   └── account/orders/page.tsx
│   └── (admin)/                          # Operations & Admin Route Group
│       ├── layout.tsx                    # Soft Sage Admin Sidebar + Topbar
│       └── admin/page.tsx                # KPI Overview Dashboard
├── components/
│   ├── ui/                               # shadcn/ui primitives ONLY
│   ├── shared/                           # StandardDataTable, BrandLogo, ThemeToggle
│   ├── storefront/                       # Hero, ProductCard, ShopCatalog, FilterSidebar
│   ├── checkout/                         # CheckoutForm, OtpModal, RiskNoticeCard
│   └── admin/                            # KpiCards, OrderTable, CourierModal
├── hooks/
│   └── api/<domain>/use-<action>.ts      # TanStack Query hooks
├── lib/
│   ├── api-client.ts                     # Fetch/Axios wrapper with Bearer + refresh
│   ├── query-keys.ts                     # Typed Query Key factory
│   └── auth/
│       ├── session.ts                    # Server/Client token & user session helpers
│       └── permissions.ts                # 3-role RBAC matrix & route rules
├── store/                                # Zustand stores (cart, comparison, wishlist)
└── types/                                # Domain TypeScript interfaces
```

## 3. Canonical User Roles

Use ONLY these 3 exact role strings across TypeScript, RBAC, and UI guards (unauthenticated visitors are treated as `null` / unauthenticated session):

- `CUSTOMER` | `ADMIN` | `SUPER_ADMIN`

## 4. Agent Routing Matrix

| Task Type                                     | Primary Agent                     | Active Rules           | Required Skills                                                  |
| :-------------------------------------------- | :-------------------------------- | :--------------------- | :--------------------------------------------------------------- |
| Architecture, Routing, Auth & Code Audit      | `01-frontend-senior-engineer`     | `01`, `02`, `04`       | `auth-and-route-protection`                                      |
| Pages, Layouts, Design Theme, Modals & Tables | `02-ui-ux-designer-engineer`      | `01`, `03`, `04`       | `page-builder`, `data-table-standard`, `component-decomposition` |
| App Router Logic, Checkout, Cart & State      | `03-feature-developer`            | `01`, `02`, `04`, `05` | `checkout-and-risk-ui`                                           |
| TanStack Query Hooks & API Security           | `04-api-integration-engineer`     | `01`, `02`, `05`       | `tanstack-query-hook-builder`                                    |
| Hydration, Re-render Audit & Tests            | `05-testing-debugging-specialist` | `01`, `02`, `04`, `05` | `hydration-and-perf-audit`                                       |
