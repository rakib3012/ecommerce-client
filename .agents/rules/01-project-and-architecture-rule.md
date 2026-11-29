---
trigger: always_on
description: Enforces project architecture, Next.js App Router conventions, API contracts, state management, security, naming conventions, and development workflow.
---

# Project Architecture & Development Rules (Always On)

## Rule 01 — Project Scope & Source of Truth

1. `AGENTS.md`, `docs/PRD_FRONTEND.md`, `docs/API_CONTRACT.md`, and backend OpenAPI documentation are the primary sources of truth for project scope, requirements, and API contracts.
2. Always inspect existing repository structure, coding patterns, dependencies, and conventions before creating new files, directories, or installing dependencies.
3. Never invent API endpoints, request/response payload fields, role permissions, provider capabilities, or business thresholds.
4. If any requirement or API contract is missing or unclear, ask for clarification or explicitly mark it as `OPEN CONTRACT`.
5. Initial release is strictly Single-Vendor.
   - Multi-Vendor functionality is out of scope.
   - Native mobile applications are out of scope.
   - Autonomous AI shopping features are out of scope.

## Rule 02 — Next.js Architecture

1. Use Next.js App Router exclusively.
2. Prefer React Server Components (RSC) by default.
3. Use `"use client"` only when client-side interactivity, browser APIs, or client-side state is required.
4. Keep client component boundaries as small as possible.
5. Follow Next.js native routing and layout conventions.
6. Never create custom layout shell components inside `src/components/`, such as:
   - `ShopLayoutShell.tsx`
   - `UserShell.tsx`
   - `AdminShell.tsx`
7. Shared navigation, sidebars, headers, and footers must be implemented through native Next.js `layout.tsx` files under the appropriate route groups:
   - `src/app/(storefront)/layout.tsx`
   - `src/app/(auth)/layout.tsx`
   - `src/app/(account)/layout.tsx`
   - `src/app/(admin)/layout.tsx`

## Rule 03 — Folder & File Naming Convention

1. Every folder and `.ts` / `.tsx` file inside `src/` must use strict `kebab-case`.
2. Never create PascalCase or camelCase folders or filenames.
3. Examples:
   - Correct: `src/components/storefront/shop-catalog.tsx`
   - Correct: `src/components/admin/admin-sidebar.tsx`
   - Correct: `src/hooks/api/use-products.ts`
   - Incorrect: `src/components/Shop/`
   - Incorrect: `src/components/AdminSidebar.tsx`
   - Incorrect: `src/components/useProducts.ts`
4. Follow existing repository naming conventions for files outside `src/` unless explicitly specified otherwise.

## Rule 04 — State Management Strategy

Use each state management solution only for its intended purpose.

1. **TanStack Query — Remote Server State**
   - API data fetching.
   - Server data caching.
   - Mutations and invalidation.
   - Loading, error, and synchronization states.
   - Keep API-related hooks inside `src/hooks/api/`.

2. **Zustand — Client & Persistent UI State**
   - Shopping cart UI state when appropriate to the existing architecture.
   - Theme preferences.
   - Client-side interface preferences.
   - Other genuinely client-owned state.
   - Keep Zustand stores inside `src/store/`.

3. **URL Search Params — Navigational & Shareable State**
   - Product filters.
   - Search queries.
   - Pagination.
   - Sorting.
   - Category and catalog navigation state.

4. Never duplicate remote API data in Zustand.
5. Avoid unnecessary global state. Prefer local component state when the state is only relevant to one component.

## Rule 05 — Authentication & Authorization

1. Route protection must follow the established architecture:
   - `src/proxy.ts` — Edge-level cookie pre-check.
   - `src/lib/auth/session.ts` — Server-only session validation.
   - `src/lib/auth/guards.ts` — Authentication guards.
   - `src/lib/auth/permissions.ts` — Permission checks.
   - `src/lib/auth/routes.ts` — Route access rules.
2. Server-side session validation must use the FastAPI endpoint:
   - `GET /api/v1/users/me`
3. Never rely exclusively on client-side route protection for security.
4. Backend authorization is authoritative.
5. Never expose sensitive authentication tokens, secrets, or server-only credentials to client components.
6. Follow existing authentication and cookie handling contracts.

## Rule 06 — Backend Authority & API Integration

1. The backend is the single source of truth for:
   - Authorization and permissions.
   - Product pricing.
   - Product stock and inventory.
   - Coupon validation.
   - Delivery fees.
   - Cash on Delivery (COD) risk.
   - Payment processing and status.
   - Order creation and order lifecycle.
2. Frontend must never independently determine or override authoritative business decisions.
3. Follow documented API contracts when implementing API integrations.
4. Keep external integrations behind backend API contracts.
5. Never call courier or payment providers directly from the frontend using provider secrets.
6. Do not assume undocumented provider features or backend behavior.

## Rule 07 — AI & Runtime Restrictions

1. Do not introduce AI/LLM runtime dependencies into:
   - Checkout flows.
   - Payment processing.
   - Inventory management.
   - Risk assessment and decision-making.
2. Never install runtime AI SDKs unless explicitly authorized and the project scope is updated.
3. AI-assisted development tools may be used for coding, but generated implementations must follow the project's documented architecture and contracts.

## Rule 08 — Development Workflow & Restrictions

1. Before implementing any feature:
   - Inspect the existing project structure.
   - Review related components and existing patterns.
   - Check relevant API contracts.
   - Identify reusable utilities and hooks.
   - Avoid unnecessary dependencies and abstractions.
2. Prefer simple, readable, maintainable, production-oriented implementations.
3. Avoid unnecessary refactoring outside the requested feature scope.
4. Do not create duplicate components, hooks, utilities, or types when existing implementations can be reused.
5. Never execute Git commands unless explicitly requested by the user.
6. Never install runtime AI SDKs.
7. Do not modify documented business logic or architecture without an explicit requirement.

---

# Final Enforcement Principles

- Follow existing project documentation before making assumptions.
- Prefer Server Components and minimize client-side JavaScript.
- Keep layouts in native Next.js route-group layouts.
- Enforce strict `kebab-case` naming inside `src/`.
- Use TanStack Query for remote data, Zustand for client state, and URL search params for navigational state.
- Keep backend business logic and authorization authoritative.
- Never invent API contracts or business rules.
- Prioritize readable, reusable, secure, and maintainable production-quality code.
- Avoid unnecessary dependencies, abstractions, and refactoring.
