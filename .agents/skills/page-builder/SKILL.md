---
name: page-builder
description: >-
  Assemble Next.js App Router pages using Server Components by default, metadata, Suspense boundaries, and existing layout/UI components.
---

# Skill — Page Builder

## Workflow
1. Check existing route groups (`(public)`, `(private)/admin`, `(private)/user`) before creating a route.
2. Keep `page.tsx` as a **Server Component** with `export const metadata` (or `generateMetadata` for dynamic routes, `robots: { index: false, follow: false }` for private/auth pages).
3. Reuse existing layout shells (`(public)/layout.tsx`, `AdminShell`, `UserShell`) — never duplicate `Navbar` or `Footer` in nested layouts.
4. For interactive sections or forms, extract a `"use client"` component into `src/components/<Domain>/` and render it from `page.tsx`.
5. Wrap any async `cookies()`, `searchParams`, or `requireAuth()`/`requireRole()` calls in `<Suspense>` when `cacheComponents: true` is enabled.

## Rules
- No raw `fetch` or business logic inside `page.tsx` UI JSX.
- Mobile-first (`360px+`), accessible headings (single `h1`), and full light/dark mode support.
