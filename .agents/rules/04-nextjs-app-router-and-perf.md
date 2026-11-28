---
trigger: always_on
---

# Rule 04 — Next.js App Router & Performance (Always On)

- Server Components by default; `"use client"` only for state/events/browser APIs/client libraries.
- Use `src/proxy.ts` (`export function proxy`) for Next.js 16 edge cookie presence pre-checks with safe `returnTo` preservation (never trust cookie presence alone as auth proof; never call DB/API in `proxy.ts`).
- Enforce server-side authentication and RBAC via `src/lib/auth/guards.ts` (`requireAuth`, `requireRole`, `requirePermission`) inside `<Suspense>` when `cacheComponents: true` is enabled.
- Use `src/app/provider.tsx` for client providers (`QueryClientProvider`, `next-themes` `ThemeProvider`, and `/api/auth/me` session hydration).
- Keep `allowedDevOrigins` configured in `next.config.ts` when testing Next.js 16 dev HMR over LAN IPs.
- Keep interactive client islands at leaf level; do not turn entire layouts/pages into client components.
- Use `loading.tsx`, `error.tsx`, `not-found.tsx` and Suspense boundaries where async UX benefits.
- Skeleton fallback must preserve layout and use shadcn Skeleton.
- Add metadata and dynamic `generateMetadata` for public product/category routes where data is available.
- Avoid reading browser globals during render/SSR. Access browser storage after mount or through guarded client-only effects.
- Persisted Zustand state must not change first server/client render unexpectedly; gate hydration-sensitive UI.
- Use `next/image`, responsive sizes, correct dimensions and lazy loading for below-fold media.
- Avoid unnecessary client bundles, effects, rerenders and duplicated fetches.
- Target category/product TTFB <300ms only under agreed test conditions; measure rather than claim.
- PWA/service worker must never cache account, checkout, payment, OTP or private risk responses.
