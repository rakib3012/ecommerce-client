---
trigger: always_on
---

# Rule 05 — API & Security (Always On)

- Confirm DTOs/endpoints/enums/errors against FastAPI OpenAPI.
- Use shared fetch client; query/mutation hooks follow `tanstack-query-hook-builder/SKILL.md`.
- Centralize hierarchical query keys; never include secrets, phone, address, OTP or recovery token.
- Sensitive data belongs in request bodies, not URL query or route params.
- Do not expose access/refresh tokens to JavaScript-readable storage. HttpOnly cookies cannot be read by JS; follow approved auth and CSRF contract.
- Never log password, OTP, token, phone, address, payment secret, or raw risk signals.
- Do not cache sensitive account/checkout/payment responses in public caches/service worker.
- Frontend permission checks (including `token`/`role` cookies in `src/proxy.ts` and `Navbar`) are presentation/UX routing only; backend RBAC is mandatory.
- Never trust client totals, stock, coupons, delivery charges, risk bands or payment redirect parameters.
- Payment state is confirmed by backend verification. Courier/payment webhooks are not frontend-owned.
- Handle 401/403/409/422/429 and network failures distinctly when contract provides them.
- Clear user-scoped cache on logout/account switch.
