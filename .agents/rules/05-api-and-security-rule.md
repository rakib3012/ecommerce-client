---
trigger: glob
description: TanStack Query caching standards, query key factory, and payload-only security.
globs: "src/hooks/**/*.ts, src/lib/**/*.ts"
---

# API Integration & Security Rules

1. **Payload-Only Sensitive Data:** Never put tokens, OTPs, phone numbers, passwords, PII, or payment amounts in URL query strings or path params. Send them in JSON request bodies (`POST`/`PATCH`).
2. **Centralized Query Keys:** Use typed factories from `src/lib/query-keys.ts` for all `useQuery` and `invalidateQueries` calls.
3. **Mutation Invalidation:** Every `useMutation` must invalidate affected query keys in `onSuccess` and show `sonner` toast feedback.
4. **Silent Abandoned Checkout:** Debounce `POST /api/v1/checkout/abandoned` by `3000ms` and fail silently without blocking UI.
