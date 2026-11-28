---
name: hydration-and-perf-audit
description: >-
  Audit and fix Next.js hydration mismatches, React Server Component boundaries, client state hydration and frontend performance issues.
---

# Skill — Hydration & Performance Audit

## Hydration audit
Search for browser-only APIs and nondeterministic render values:
- `window`, `document`, `localStorage`, `sessionStorage`, `navigator`
- `Date.now()`, `new Date()` when locale/time differs, `Math.random()`, random IDs
- persisted Zustand state used before client hydration
- browser width/theme/timezone read during server render

Fix by:
1. Keep server output deterministic.
2. Read browser-only state in a client effect or a deliberate client-only boundary.
3. Render stable placeholder until persisted state hydrates where necessary.
4. Prefer `useId` for stable accessible IDs.
5. Avoid disabling SSR for entire pages as a blanket fix.

## RSC/client boundary
- RSC by default.
- Client only for event handlers, browser APIs, client hooks, Zustand, interactive libraries.
- Push `"use client"` to leaf controls.
- Do not import server-only modules into client components.

## Zustand audit
- Use atomic selectors: `useCartStore((state) => state.items)`.
- Avoid `useCartStore()` whole-store subscription.
- Persist only non-sensitive guest state; never tokens, phone, address, OTP, payment or risk data.
- Version/migrate persisted state deliberately.
- Prevent hydration mismatch from persisted state.

## TanStack Query audit
- Centralized stable keys.
- No sensitive key values.
- Invalidate correct dependent queries after mutations.
- No duplicate fetching between RSC prefetch and client mount without hydration strategy.
- Do not retry unsafe mutations by default.

## Performance
- Check image `sizes`, dimensions, priority and lazy loading.
- Inspect client bundle and route-level JS.
- Avoid unnecessary memoization; profile before optimizing.
- Avoid effects for derived state.
- Use Suspense/loading skeleton where it improves perceived loading.
- Measure Core Web Vitals under defined conditions; do not claim <300ms without evidence.

## QA output
List finding, severity, file/line, reproduction, impact, fix, regression test and measured evidence.
