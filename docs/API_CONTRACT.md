# API Contract — Frontend Integration Boundary

> This is a PRD-derived endpoint inventory, **not** a substitute for backend OpenAPI. Exact request/response schemas, error envelopes, pagination shape, enum values and auth transport must be confirmed against FastAPI OpenAPI before implementation.

## 1. Base conventions
- Base path shown in PRD: `/api/v1`.
- HTTP JSON for application APIs unless endpoint explicitly uses multipart/redirect.
- Use typed request/response DTOs. Never infer fields from UI copy.
- Server owns price, stock, discounts, delivery fee, risk, payment verification, order state and authorization.
- Normalize API errors centrally without discarding status/code/request ID.
- Keep secrets and PII out of URL query/route params. Catalog filters and public search terms may be query params; sensitive checkout data must be request body.
- API path examples below abbreviate `/api/v1` after first row; confirm exact prefixes in OpenAPI.

## 2. PRD endpoint inventory
| Domain | Method | Endpoint |
|---|---|---|
| Auth | POST | `/api/v1/auth/register` |
| Auth | POST | `/api/v1/auth/login` |
| Auth | POST | `/api/v1/auth/refresh` |
| Auth | POST | `/api/v1/auth/logout` |
| Auth | GET | `/api/v1/auth/me` |
| OTP | POST | `/api/v1/otp/request` |
| OTP | POST | `/api/v1/otp/verify` |
| Catalog | GET | `/api/v1/categories` |
| Catalog | GET | `/api/v1/products` |
| Catalog | GET | `/api/v1/products/{slug}` |
| Catalog | GET | `/api/v1/products/compare?ids=...` |
| Cart | GET | `/api/v1/cart` |
| Cart | POST | `/api/v1/cart/items` |
| Cart | PATCH | `/api/v1/cart/items/{item_id}` |
| Cart | DELETE | `/api/v1/cart/items/{item_id}` |
| Cart | POST | `/api/v1/cart/merge` |
| Wishlist | GET | `/api/v1/wishlist` |
| Wishlist | POST | `/api/v1/wishlist` |
| Wishlist | DELETE | `/api/v1/wishlist/{product_id}` |
| Wishlist | POST | `/api/v1/wishlist/merge` |
| Checkout | POST | `/api/v1/checkout/validate` |
| Checkout | POST | `/api/v1/checkout` |
| Checkout | POST | `/api/v1/checkout/abandoned` |
| Checkout | GET | `/api/v1/checkout/resume/{token}` |
| Risk | POST | `/api/v1/orders/{order_id}/risk-review` |
| Risk | GET | `/api/v1/admin/risk-assessments` |
| Risk | PATCH | `/api/v1/admin/risk-assessments/{id}` |
| Payments | POST | `/api/v1/payments/sslcommerz/init` |
| Payments | POST | `/api/v1/payments/sslcommerz/ipn` |
| Payments | POST | `/api/v1/payments/sslcommerz/success` |
| Payments | POST | `/api/v1/payments/sslcommerz/fail` |
| Orders | GET | `/api/v1/orders` |
| Orders | GET | `/api/v1/orders/{order_number}` |
| Orders | POST | `/api/v1/orders/{order_number}/cancel` |
| Courier | POST | `/api/v1/admin/orders/{id}/shipments` |
| Courier | GET | `/api/v1/shipments/{id}/tracking` |
| Courier | POST | `/api/v1/webhooks/couriers/{provider}` |
| Returns | POST | `/api/v1/orders/{order_number}/returns` |
| Returns | GET | `/api/v1/returns/{id}` |
| Returns | PATCH | `/api/v1/admin/returns/{id}` |
| Reviews | POST | `/api/v1/products/{product_id}/reviews` |
| Reviews | POST | `/api/v1/reviews/{id}/media` |
| Reviews | PATCH | `/api/v1/admin/reviews/{id}/moderation` |
| Support | POST | `/api/v1/support/tickets` |
| Support | GET | `/api/v1/support/tickets` |
| Support | POST | `/api/v1/support/tickets/{id}/messages` |
| Admin | GET | `/api/v1/admin/analytics` |
| Admin | GET | `/api/v1/admin/courier-performance` |
| Admin | GET | `/api/v1/admin/profitability` |
| Admin | GET | `/api/v1/admin/abandoned-checkouts` |

The PRD table sometimes omits `/api/v1` on subsequent endpoints; resolve from OpenAPI, do not normalize by guess.

## 3. Query keys
Use centralized, hierarchical, serializable key factories. Examples are frontend conventions, not backend fields:

```ts
export const queryKeys = {
  auth: {
    all: ["auth"] as const,
    me: () => [...queryKeys.auth.all, "me"] as const,
  },
  products: {
    all: ["products"] as const,
    lists: () => [...queryKeys.products.all, "list"] as const,
    list: (filters: ProductFilters) =>
      [...queryKeys.products.lists(), filters] as const,
    detail: (slug: string) =>
      [...queryKeys.products.all, "detail", slug] as const,
    compare: (ids: string[]) =>
      [...queryKeys.products.all, "compare", [...ids].sort()] as const,
  },
  cart: { all: ["cart"] as const, detail: () => ["cart", "detail"] as const },
  wishlist: { all: ["wishlist"] as const },
  orders: {
    all: ["orders"] as const,
    lists: () => ["orders", "list"] as const,
    detail: (orderNumber: string) => ["orders", "detail", orderNumber] as const,
  },
  admin: {
    analytics: (filters: AnalyticsFilters) => ["admin", "analytics", filters] as const,
    riskQueue: (filters: RiskFilters) => ["admin", "risk", filters] as const,
  },
} as const;
```

Do not put secrets, OTP, phone, address, recovery token or payment credentials in query keys. For sensitive data, avoid caching unless explicitly reviewed; clear user-scoped cache on logout/account switch.

## 4. API client policy
- One shared fetch-based client unless repository already has an approved wrapper.
- Set `Content-Type: application/json` only for JSON bodies; allow browser to set multipart boundaries.
- Parse response safely; handle 204/no-content.
- Abort stale requests with `AbortSignal`.
- Do not read HttpOnly cookies from JS. Cookie-auth requests use `credentials: "include"` only when backend/CORS/CSRF setup confirms it.
- If bearer auth is required, token acquisition/storage must be documented and security-reviewed; never adopt a readable `token=` cookie pattern by default.
- For cookie-auth mutations, include CSRF token/header per backend contract.
- Never log request bodies containing PII or secrets.

## 5. Mutation invalidation
| Mutation | Invalidate/update |
|---|---|
| Add/update/remove cart line | cart; relevant cart badge; products only if API returns stock change |
| Cart merge | cart; wishlist if merged |
| Wishlist add/remove/merge | wishlist; product wishlist state |
| Place/cancel order | orders lists/detail; cart; admin queue if applicable |
| Risk review override | risk queue; order detail |
| Inventory adjustment | product list/detail and inventory queries |
| Review submit/moderate | product detail/reviews; moderation queue |
| Return create/update | order detail; return lists; admin queue |
| Promotion/settings update | relevant admin configuration and affected views |

Use optimistic updates only when rollback and reconciliation are correct. Do not optimistically invent stock or payment success.

## 6. State and error handling
- Distinguish `loading`, `empty`, `error`, `success`, `pending/unknown`, `offline`.
- Preserve backend validation field errors when schema confirms their shape.
- Never display raw backend tracebacks.
- Payment redirect return is not proof of payment; query authoritative order/payment status.
- Treat payment/courier webhooks as backend-only endpoints unless OpenAPI explicitly defines a frontend operation.

## 7. OpenAPI contract checklist (must complete before feature coding)
- [ ] Auth transport, refresh rotation, CSRF and logout semantics
- [ ] Standard success/error envelope and validation error shape
- [ ] Pagination and sorting contract
- [ ] Product and variant DTOs; live sellable stock field
- [ ] Cart merge semantics and conflict behavior
- [ ] OTP purpose, expiry, retry and rate-limit responses
- [ ] Checkout validate/create payload and server-calculated totals
- [ ] Risk band/reason codes/decision/advance-fee response
- [ ] Payment init redirect and authoritative status lookup
- [ ] Exact order/payment/shipment enums and transitions
- [ ] Return/review/media upload flow and file limits
- [ ] Admin permissions and audit response
- [ ] Courier availability and unknown/unavailable states
