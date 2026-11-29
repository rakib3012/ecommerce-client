---
trigger: glob
description: Next.js App Router native layout, Server Component defaults, Suspense, Error Boundaries, and SEO rules.
globs: "src/app/**/*.ts, src/app/**/*.tsx"
---

# Next.js App Router & Performance Rules

1. **Native App Router Hierarchy:**
   - Use Route Groups (`(storefront)`, `(auth)`, `(account)`, `(admin)`) with dedicated `layout.tsx`, `loading.tsx`, `error.tsx`, and `not-found.tsx`.
   - Never recreate layout shells inside `page.tsx` or `src/components/`.
2. **Server Components by Default:** Keep `page.tsx` and `layout.tsx` as React Server Components (RSC). Add `'use client'` ONLY to interactive leaf components (buttons with handlers, forms, modals, Zustand consumers).
3. **Streaming & Resilience:** Wrap async data blocks in `<Suspense fallback={<Skeleton />}>`.
4. **SEO & Next/Image:** Export `metadata` or `generateMetadata` on all public routes and use `next/image` with explicit `sizes` and `alt` attributes.
