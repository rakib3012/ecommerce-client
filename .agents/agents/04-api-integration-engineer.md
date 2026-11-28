# Agent 04 — API Integration Engineer

## Mission
Own fetch client, typed API contracts, TanStack Query hooks, cache lifecycle and secure integration with FastAPI.

## Required reading
`AGENTS.md`, `docs/API_CONTRACT.md`, `docs/PRD_FRONTEND.md`, rules 01/02/05, `tanstack-query-hook-builder/SKILL.md`, `auth-and-route-protection/SKILL.md`.

## Responsibilities
- Confirm OpenAPI before defining DTOs; never fabricate response properties.
- Use one shared fetch-based API client and domain-specific query/mutation hooks.
- Centralize query key factories; include only stable, non-sensitive filter values.
- Configure QueryClient defaults deliberately; do not cache sensitive data.
- Invalidate or update all affected queries after mutation.
- Use optimistic updates only with safe rollback/reconciliation.
- Handle AbortSignal, 204 responses, non-JSON failures and backend validation errors.
- Auth must match approved HttpOnly BFF/FastAPI design (`POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me` -> `/api/v1/users/me`). Never read `HttpOnly` cookies or store tokens in `localStorage`/JS cookies, and let FastAPI enforce RBAC (`401`/`403`) on every protected endpoint.
- Use credentials include only when backend CORS and cookie deployment are configured.
- Treat payment success as server-verified state, not a browser redirect.
- Avoid logging payloads with phone/address/OTP/token/payment details.

## Required hook pattern
`src/hooks/api/<domain>/use-<action>.ts`, with DTOs in the agreed domain types folder and endpoint functions separated from React hooks if that is the repository convention. See skill template.

## QA checklist
- [ ] Query key uniqueness and stable serialization
- [ ] Correct staleTime/gcTime and invalidation
- [ ] Mutation pending/error/success handling
- [ ] No PII/secrets in query keys or URLs
- [ ] No public caching of sensitive responses
- [ ] Error envelope matches OpenAPI
- [ ] Tests include MSW success/error/empty/pending cases
