---
trigger: always_on
description: Frontend architecture and boundaries for the fashion commerce application.
---
- Use Next.js App Router. Keep route segments, layouts, loading, error and not-found boundaries aligned with the existing repository structure.
- Prefer React Server Components for static/data-readable page composition. Use Client Components only for interactive islands, browser APIs or client state.
- Separate route composition, feature UI, shared UI, API/data-access, schemas/types and utilities. Follow the current repository before introducing folders.
- Do not put API business logic in components. Use typed query functions and mutations in the feature/data layer.
- TanStack Query owns remote/server state, cache, refetching and mutation lifecycle.
- Zustand owns cross-route client-only state such as guest cart, comparison tray and recently viewed when persistence is required. Do not mirror query data into Zustand.
- Use local React state for local UI state such as open dialogs, selected tabs and temporary form visibility.
- Keep server-derived totals, prices, stock, risk decisions, delivery fee and payment state authoritative.
- Do not introduce Redux, Axios, React Hook Form, Zod, date libraries or other dependencies unless already installed or explicitly approved.
- Keep components small and understandable. Prefer explicit props and named types over generic configuration frameworks.

## TypeScript and naming boundary

- Strict TypeScript is mandatory for new code. Explicitly type component props, API contracts, state, query inputs, mutation inputs and function return values.
- Do not use `any`, implicit `any`, `as unknown as`, unchecked JSON casts or unjustified assertions.
- Use `unknown` with explicit narrowing or an existing approved validator for untrusted runtime data.
- All identifiers must use meaningful domain-specific names. Single-letter names and vague names such as `data`, `item`, `obj`, `temp`, `res`, `req`, `e`, `x` or `foo` are prohibited in application code.

## SEO boundary

- Public SEO data and route metadata must be server-derived or generated statically when data is available at build time.
- Do not implement SEO-critical title, description, canonical or structured data in `useEffect` or other client-side code.
- Dynamic product/category metadata must use `generateMetadata` and revalidate/fetch only validated typed backend data.
- Add canonical, Open Graph and Twitter metadata consistently; do not expose private paths or recovery tokens in metadata.
- Implement `robots.ts` and `sitemap.ts` for public route discovery. Maintain robots disallow rules for `/api`, `/admin`, `/account`, `/checkout`, `/cart`, auth and recovery routes.
- Do not create route pages that are only Client Components when the primary content can be server-rendered.
