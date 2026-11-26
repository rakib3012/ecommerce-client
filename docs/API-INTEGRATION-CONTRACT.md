# API Integration Contract — Frontend Boundary

The backend is FastAPI + PostgreSQL. This file is a frontend integration checklist, not a substitute for the backend OpenAPI contract.

## Required contract evidence before implementation

For each endpoint confirm:
- HTTP method and exact path;
- authentication requirement and role;
- request and response schema;
- field nullability and enum values;
- pagination and filtering format;
- error response shape and status codes;
- idempotency behavior;
- rate limits;
- whether response is cacheable;
- provider/webhook state semantics.

## Domains expected from PRD

| Domain | Expected capabilities | Contract status |
|---|---|---|
| Auth | register/login/refresh/logout/me | Confirm against backend OpenAPI |
| OTP | request and verify | Confirm provider, cooldown, expiry, attempts |
| Catalog | categories, products, product detail, search, compare | Confirm filters, sorting, variant response |
| Cart | read, add/update/remove, merge | Confirm guest session and auth behavior |
| Wishlist | read/add/remove/merge | Confirm guest merge policy |
| Checkout | validate, create order, abandoned capture, resume | Confirm exact schema and consent fields |
| Orders | list/detail/cancel | Confirm allowed transitions and role rules |
| Payments | initiate, verified result/status | Confirm callback and polling semantics |
| Risk | assessment/review | Customer-safe fields vs admin-only fields |
| Courier | shipment creation/tracking | Confirm provider support and status mapping |
| Returns | create/list/update | Confirm evidence requirements and policy |
| Reviews | submit/media/moderate | Confirm verified-purchase eligibility |
| Admin analytics | sales, courier, profitability | Confirm metric definitions and access |

## Error handling convention

Do not assume a universal `{ message }` response. Inspect actual FastAPI error schemas. Normalize errors in the API layer only after the backend contract is known. Present user-safe messages; keep diagnostic details in protected logs.

## Mock data policy

If backend endpoints are not ready:
- use a dedicated mock adapter or fixture directory;
- label it development-only;
- keep mock types aligned with confirmed contract drafts;
- never mix fake records into production API responses;
- make the mock-to-real replacement explicit.
