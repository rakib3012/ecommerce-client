---
name: page-builder
description: Builds Next.js App Router pages using native Route Group layouts, Server Components, Suspense skeletons, and modular sub-components.
---

# Skill: Next.js App Router Page Builder

## Mandatory Page Architecture

1. **Use Native Route Group Layouts:**
   - Storefront pages live under `src/app/(storefront)/` and automatically inherit `src/app/(storefront)/layout.tsx`.
   - Admin pages live under `src/app/(admin)/` and automatically inherit `src/app/(admin)/layout.tsx`.
   - Account pages live under `src/app/(account)/` and automatically inherit `src/app/(account)/layout.tsx`.
   - NEVER import a Navbar, Footer, or Sidebar inside `page.tsx`.
2. **Page Anatomy (`page.tsx`):**
   - Keep `page.tsx` as a clean Server Component (< 150 lines).
   - Export `metadata` or `generateMetadata`.
   - Compose modular feature components from `src/components/<domain>/` wrapped in `<Suspense fallback={<Skeleton />}>`.
3. **Companion Route Files:**
   - Every major route group MUST include `loading.tsx` (matching shadcn skeleton layout) and `error.tsx` (clean retry boundary).
