---
trigger: always_on
---

# Rule 01 — Project & Architecture (Always On)

1. `AGENTS.md`, `docs/PRD_FRONTEND.md`, `docs/API_CONTRACT.md` and backend OpenAPI govern scope and contracts.
2. Inspect existing repository patterns before creating directories or dependencies.
3. Use Next.js App Router; RSC by default. Keep client boundaries small.
4. TanStack Query = remote state. Zustand = client/local state. Do not duplicate remote API data in Zustand.
5. Single-vendor initial release. Multi-vendor, native apps and autonomous AI shopping are out of initial scope.
6. No AI/LLM runtime in checkout, payment, inventory or risk decision paths.
7. Never invent API endpoints, payload fields, role permissions, provider capabilities or business thresholds. Ask or label OPEN CONTRACT.
8. Backend is authoritative for authorization, pricing, stock, coupon, delivery fee, COD risk, payment and order state.
9. Route protection uses `src/proxy.ts` (edge cookie pre-check) + server-only DAL (`src/lib/auth/session.ts`, `guards.ts`, `permissions.ts`, `routes.ts`) validating sessions against FastAPI `/api/v1/users/me`.
10. Keep integrations behind API contracts; frontend does not call courier/payment provider secrets directly.
10. Do not run git commands unless explicitly asked.
