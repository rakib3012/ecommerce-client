---
trigger: glob
globs: "**/*.{ts,tsx}"
description: TanStack Query, typed API access and server/client data boundaries.
---
- Inspect installed TanStack Query version and current provider setup before changing it.
- Use stable query keys defined close to the relevant feature; include all parameters that affect results.
- Query functions must be typed, handle non-2xx responses and surface safe, user-friendly errors.
- Set staleTime, gcTime, retry and refetch behavior intentionally; do not apply one global policy blindly.
- Mutations must invalidate or update only affected query keys. Use optimistic updates only when rollback behavior is implemented.
- Avoid duplicate fetches caused by mixing Server Component fetches and client queries without an explicit hydration strategy.
- Do not cache private user/order data in a shared public cache.
- Abort obsolete requests when supported by the existing API layer.
- API base URL and secrets must be read from environment configuration; never hard-code production hosts or credentials.
- Do not assume endpoint paths or payloads. Confirm them against `docs/API-INTEGRATION-CONTRACT.md` and backend OpenAPI.
