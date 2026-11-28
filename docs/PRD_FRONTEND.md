# Frontend Product Requirements — Fashion & Apparel E-Commerce Platform
**Baseline:** PRD v3.0, updated 26 November 2026  
**Market:** Bangladesh · **Currency:** BDT (`৳`) · **Release model:** Single-vendor

## 1. Product purpose
Deliver a reliable mobile-first shopping experience and an operations console for a Bangladesh-focused fashion/apparel retailer. The platform aims to reduce avoidable COD/RTO loss, improve checkout completion, protect stock accuracy, improve trust and make contribution margin visible. Frontend must make server decisions understandable without pretending to own them.

## 2. Users and permissions
| Role | Frontend experience |
|---|---|
| Guest | Browse/search, local cart/wishlist, compare, guest checkout, public policies |
| Customer | Guest capabilities + profile, addresses, orders, synced wishlist, eligible reviews, returns |
| Support Agent | Assigned customer/order context, messages, internal notes, escalation; no unrestricted financial/stock actions |
| Order Operator | Order confirmation, risk review, courier booking, fulfillment updates, exceptions |
| Inventory Manager | Products, variants, stock adjustments/movements, low-stock alerts |
| Admin | Catalog, users/roles, settings, promotions, orders, reports, courier rules |
| Super Admin | Admin access, sensitive settings, audit logs, integration credentials |

The UI must hide unavailable actions based on permission data, but backend authorization remains the security boundary. Do not infer permissions from role labels alone if the API returns granular permissions.

## 3. Approved architecture
- Next.js App Router, TypeScript strict, Tailwind CSS, shadcn/ui.
- TanStack Query: remote data, caching, mutation lifecycle.
- Zustand: limited local/UI state and guest-persisted state.
- FastAPI async, Pydantic v2, SQLAlchemy 2.0, Alembic, PostgreSQL, Redis backend.
- Media: Cloudinary or S3, only via approved backend upload flow.
- Payments: SSLCommerz hosted flow; bKash/Nagad/cards only as supported by gateway configuration; COD.
- Couriers: Pathao, Steadfast, RedX only after official credentials, documentation and commercial approval.
- No AI/LLM dependency in checkout, inventory, payment or fraud decision path.

## 4. Storefront requirements

### 4.1 Catalog and variants
- Product parent contains presentation/catalog information; ProductVariant represents SKU combinations such as size and color.
- Variant selection updates available sizes/colors, variant-specific price where applicable, stock status and gallery images.
- Out-of-stock variants cannot be added to cart.
- Low-stock label may display only when live sellable stock is 1–3. Do not infer from stale cached quantity or fabricate urgency.
- Product detail: multi-angle images, accessible zoom/lightbox, category-specific size guide.
- Product content and attributes must be data-driven; do not hardcode apparel-specific values that API does not provide.

### 4.2 Search and discovery
- Search product name, SKU, category, brand/label, attributes and description.
- Filters: category, price range, size, color, availability, rating, sort.
- Search, filters, sort and pagination are URL-synced, shareable and stable on refresh/back/forward.
- Backend owns full-text, typo tolerance and Bangla/English normalization.
- Recently viewed: last 10 products locally; show Continue Browsing.
- Wishlist: guest local state; merge with account after login.
- Compare 2–4 products side-by-side: price, fabric, fit, sizes, colors, rating; reject more than four.
- Frequently Bought Together is curated or order-history-derived; never silently add suggested items.
- Video reviews: only eligible delivered purchases; moderation, consent and configured file limits apply.
- Size guide: category-specific Men/Women/Kids measurement tables; units visible.
- Sticky mobile Add-to-Cart appears when primary CTA leaves viewport.
- Estimated delivery uses destination, configured courier SLA and business-day calendar; show a range when uncertain.

### 4.3 PWA and performance
- Responsive/mobile-first; installable PWA.
- Cache static assets and safe public catalog data only. Never publicly cache account, checkout, payment, OTP or private risk data.
- Responsive image sizes, lazy loading and optimized fonts.
- Category/product TTFB target <300 ms under agreed load/cache conditions; measure real-device Core Web Vitals.
- Graceful loading, empty, error and offline states.

## 5. Cart, checkout and conversion
- Guest cart persists locally; after login reconcile with server cart. Merge lines by variant and validate quantity/stock.
- Show subtotal, discounts, delivery fee, payable total and savings transparently. Server is authoritative.
- Guest checkout supported; account creation is optional and cannot block purchase.
- Phone-first flow: phone, customer name, district, area/thana, concise delivery address. Email optional unless a defined workflow requires it.
- Show delivery charge and ETA before final submission.
- Offer COD and currently supported prepaid methods.
- Inline phone/address validation; preserve recoverable form values safely.
- Typing contact data alone must not create an order or reserve stock.
- Promotions: server-validated coupon, prepaid incentive and free-delivery threshold. Show only eligible offers; stacking and amount are server-calculated.
- Frequently Bought Together never silently adds products.

## 6. Abandoned checkout
- Capture a lightweight snapshot only after valid phone or email and consent.
- Maximum one capture request per session per 3 seconds; upsert identity handled by backend.
- Recovery token is cryptographically random, single-use and expires; default seven days.
- Resume restores cart and non-sensitive checkout details; revalidate stock, price, delivery fee and payment before order placement.
- Admin queue can filter by date, cart value, phone/email and recovery status; display PII only to authorized roles.
- Recovery messaging requires consent and opt-out. Never log or expose token/PII.

## 7. OTP and COD risk UI
- OTP verification is required before COD confirmation according to backend policy. Provide retry/expiry/error states without revealing whether a phone belongs to another account.
- Duplicate-order detection may warn, merge or hold; do not block legitimate multi-quantity orders based on frontend assumptions.
- Risk bands: Low, Medium, High; reason codes and decisions come from backend.
- Low: standard COD if API says eligible.
- Medium: OTP plus operator confirmation or configured advance fee.
- High: prepaid-only or manual review, according to API decision.
- Advance delivery fee must display exact server-returned amount, payment channel, refundability and conditions.
- Admin can override only when permission exists; require reason and show audit result.
- Do not reveal internal thresholds, other customers' courier history, raw risk signals or scoring formula to storefront users.
- Courier history unavailable must be represented as unavailable, never as a fabricated score.
- Risk is an operational aid, not proof of fraud.

## 8. Payments, orders and tracking
- SSLCommerz hosted initiation is server-created. Frontend follows returned redirect/session URL; never constructs gateway signatures.
- Payment success is based on verified backend state, not return URL alone.
- Repeated callbacks are backend-idempotent; UI should tolerate pending/unknown states.
- COD starts as unpaid/payment_due until collection confirmed.
- Order states from PRD: DRAFT/CHECKOUT, PENDING_PAYMENT, CONFIRMED, PROCESSING, READY_TO_SHIP, SHIPPED/IN_TRANSIT, DELIVERED, CANCELLED, PAYMENT_FAILED, RETURN_REQUESTED/RETURNED. API may refine; use exact OpenAPI enums.
- Tracking timeline displays latest known status, courier, consignment ID and timestamps when returned. Label delays/unavailable updates honestly.
- Delivery fee and ETA are configured by Dhaka/non-Dhaka, district, area, weight/size and courier.
- Baseline planning estimate: Inside Dhaka +2 business days; Outside Dhaka +4 business days. Actual display must follow API-configured zone/SLA and avoid guarantees.

## 9. Returns, reviews and support
- Customer return request: reason, order item, optional evidence photo/video.
- Unboxing video can be requested for selected claims but cannot be the only acceptable evidence or automatic denial basis.
- Return UI shows eligibility, window, product-condition rules, exchange/refund options and processing estimate from policy/API.
- Verified review requires eligible delivered purchase. Rating/text/images/short video; moderation before publication.
- Show actual review count and average only; never fabricate.
- Support: contact/live-chat or ticket, business hours, queue state, ticket history.
- FAQ assistant is bounded to approved policy, sizing, shipping and order status; uncertain cases escalate. External AI is optional future work, isolated from order/payment authorization.

## 10. Admin/Ops modules
1. Overview: gross/net sales, order count, AOV, prepaid/COD mix, cancellations, returns, pending shipments, low stock.
2. Order Operations: search, risk band, OTP/payment state, fulfillment queue, notes, status history.
3. Risk Review: score/reasons, duplicate warning, authorized courier history if available, advance fee, override.
4. Product & Inventory: product/SKU CRUD, stock adjustment, movement ledger, threshold, valuation.
5. Abandoned Checkout: date/search/cart value/age/consent/recovery link/recovered order.
6. Courier Analytics: delivery success, RTO, duration, cost, COD remittance, area performance.
7. Profitability: contribution margin by order/product/category/courier.
8. Promotions: coupons, prepaid discount, free delivery threshold, validity and usage.
9. Returns & Support: evidence, refund, tickets, resolution SLA.
10. Content & Reviews: size guides, policies, banners, FAQ and moderation.
11. Settings & Audit: COD/risk/OTP/delivery/integrations/permissions/audit logs.

Revenue must not be labelled profit. Contribution margin formula:
`net item revenue − product cost − discount − gateway fee − outbound delivery − packaging − return/RTO cost − other variable costs`.

## 11. Localization, money and content
- BDT display uses `৳` and locale-aware formatting; never use floating-point arithmetic for authoritative money calculations.
- Prepare all customer-facing strings for Bangla and English. Do not translate API enum identifiers or silently change backend values.
- Dates, numbers and address labels should be locale-aware. Preserve Bangla input and search text.
- No final brand name/domain was approved in PRD; use configurable neutral brand placeholders.

## 12. Security, privacy and non-functional requirements
- Short-lived access JWT and HttpOnly, Secure, SameSite refresh cookie with rotation/revocation strategy are backend design requirements. Align browser auth to approved deployment topology.
- Never log passwords, OTPs, tokens or payment secrets.
- Backend RBAC for every protected action; frontend gating is not authorization.
- CSRF protection where cookie-authenticated mutations require it; CORS allowlist and input validation.
- Never place secrets/PII in URL query/route params, analytics, console logs or public cache.
- Consent and opt-out for marketing/recovery. Minimize PII and risk-signal retention.
- Accessible keyboard navigation, semantic forms, visible focus, labels and clear validation.
- Structured errors/request IDs where available; no raw stack traces to users.

## 13. Analytics events
Approved event names include: `product_viewed`, `search_submitted`, `filter_applied`, `variant_selected`, `add_to_cart`, `remove_from_cart`, `checkout_started`, `checkout_contact_captured`, `otp_requested`, `otp_verified`, `risk_assessed`, `checkout_abandoned`, `payment_initiated`, `payment_succeeded`, `payment_failed`, `order_created`, `order_confirmed`, `order_cancelled`, `shipment_created`, `shipment_status_updated`, `delivered`, `returned_to_origin`, `return_requested`, `refund_completed`, `review_submitted`, `review_approved`, `wishlist_added`, `comparison_started`, `support_ticket_created`.
Do not include phone, address, OTP, tokens, payment secrets or raw risk details in analytics.

## 14. Acceptance criteria and QA gates
- Guest cart merges without duplicate variant lines and preserves valid quantities.
- Last-unit concurrent checkout cannot be represented as guaranteed available based on client state; handle API insufficient-stock response.
- Repeated payment callback does not duplicate order/payment state.
- OTP expiry/attempt states render clearly; raw OTP never persisted/logged.
- Risk decision is explainable and operator override is auditable.
- Courier history unavailable does not break checkout or fabricate score.
- Recovery token expires/single-use; resume revalidates stock/price/fee.
- Comparison rejects >4 product IDs; wishlist insertion is idempotent.
- Delivery fee/free shipping are server-calculated and shown before placement.
- Courier timeline handles retries/delayed updates.
- Support Agent cannot access sensitive admin actions.
- PWA does not expose private data in offline cache.
- Unit, integration, contract, E2E, security and performance testing are expected at appropriate release stages.

## 15. Scope and dependencies
**Out of scope initial release:** multi-vendor marketplace/seller settlements; native mobile apps (PWA first); ML fraud decisions; fully autonomous generative shopping agent; unauthorized courier-history access. Advanced FAQ/AI support is staged separately.

**External dependencies:** SSLCommerz merchant approval and callbacks; courier API credentials/contracts; SMS provider, sender ID and cost; media storage; approved return policy; exact advance-fee/risk thresholds; free-delivery threshold; hosting/traffic/SLO. If not confirmed, present unavailable/configuration-pending state.

## 16. Roadmap guidance
Indicative PRD phases: Foundation (weeks 1–2); Commerce Core (3–4); Trust & Risk (5–6); Delivery Operations (7–8); Conversion & Retention (9–10); Profit & Quality (11–12). This is not a delivery guarantee. Prioritize P0 launch-critical features; P1 growth; P2 experience expansion.
