---
name: code-review-and-refactoring
description: >-
  Review code changes for architecture, strict TypeScript, security, accessibility, and safe duplication-free refactoring without changing behavior.
---

# Skill — Code Review & Safe Refactoring

## Review Checklist
- **Architecture:** Server Components by default; `src/proxy.ts` + server-only DAL (`src/lib/auth/`) for route protection; no duplicate layouts or API calls in UI.
- **TypeScript:** `strict: true`; no `any`; descriptive domain identifiers (no single-letter variables).
- **Simplicity:** Flat, human-writable `fetch` + TanStack Query hooks; no over-engineered runtime guard chains or unnecessary `useMemo`/`useCallback`/`useEffect`.
- **UI & Accessibility:** shadcn/ui Base UI primitives, light/dark semantic tokens, `min-h-11` mobile targets, collapsible dashboard sidebars + **Back to Store** links, and mobile slide-over navbar drawer.
- **Security:** No tokens in `localStorage`/`sessionStorage`/JS cookies; `HttpOnly` cookies via BFF; `sanitizeReturnTo` on redirects; backend RBAC authoritative.

## Safe Refactoring Rules
- Preserve existing API contracts and public component interfaces.
- Extract shared helpers only when logic is genuinely duplicated.
- Always run `yarn lint`, `npx tsc --noEmit`, and `yarn build` after refactoring.
