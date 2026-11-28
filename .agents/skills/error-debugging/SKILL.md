---
name: error-debugging
description: >-
  Diagnose and fix Next.js 16 App Router, React 19, TypeScript, Tailwind v4, Base UI, and HMR errors in ecommerce-client.
---

# Skill — Error Debugging & Resolution

## Common Project Errors & Exact Fixes

1. **`cookies()` / `searchParams` accessed outside `<Suspense>` (`cacheComponents: true`)**
   - Wrap the `async` Server Component calling `cookies()`, `searchParams`, or `requireAuth()` in `<Suspense fallback={...}>`.

2. **`react-hooks/set-state-in-effect` (ESLint 9 / React 19)**
   - Never call `setState` synchronously inside `useEffect`.
   - Use `React.useSyncExternalStore` for client-mount or browser-storage reads, and pathname-keyed state (`openForPathname === pathname`) for auto-closing drawers.

3. **Tailwind v4 `bg-primary` / `dark:*` classes not applying**
   - Verify `src/app/globals.css` contains `@import "tw-animate-css";`, `@import "shadcn/tailwind.css";`, `@custom-variant dark (&:is(.dark *));`, and `@theme inline { --color-primary: var(--primary); ... }`.

4. **Base UI `DropdownMenuTrigger` `asChild` error**
   - This repo uses `@base-ui/react`, not Radix. Use `render={<Button ... />}` on `DropdownMenuTrigger` instead of `asChild`.

5. **WebSocket HMR failed on LAN IP (`ws://192.168.x.x:3000/_next/hmr`)**
   - Ensure the LAN IP is listed in `allowedDevOrigins` in `next.config.ts` and restart `yarn dev`.

6. **Stale `.next/types/validator.ts` errors after adding/moving routes**
   - Delete `.next` and run `npx next typegen` before `npx tsc --noEmit`.
