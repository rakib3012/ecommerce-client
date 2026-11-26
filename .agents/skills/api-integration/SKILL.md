---
name: api-integration
description: Connect a frontend feature to the FastAPI backend using typed, reusable and secure data-access patterns.
---
# API Integration Procedure

1. Read `docs/API-INTEGRATION-CONTRACT.md`; inspect backend OpenAPI if available in the workspace or supplied URL/file.
2. Confirm method, path, auth, request schema, response schema, status codes, pagination, error format and idempotency behavior.
3. If any contract field is unknown, document it and ask; do not guess.
4. Use the existing API client and environment configuration.
5. Define TypeScript types from the confirmed contract; do not pretend these types validate runtime payloads.
6. Implement query/mutation functions and stable TanStack Query keys.
7. Handle network, validation, unauthorized, conflict, rate-limit and server errors.
8. Invalidate/update cache correctly; optimistic updates require rollback.
9. Never expose secrets or log sensitive customer/payment data.
10. Test success and failure paths and document contract assumptions.
11. Runtime validate response payloads through `unknown` narrowing or an existing approved validator; do not rely on TypeScript casts alone.
12. Keep request/response types, parameter names and query-key names domain-specific and descriptive.
13. Verify authorization, secret handling, sensitive logging, cache privacy, open redirects and server-authoritative payment/commerce values.
