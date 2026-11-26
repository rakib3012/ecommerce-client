# Product Requirements Document — PRD v3.0

This is the product source-of-truth summary for frontend agents. The full generated PDF should also be kept in the project documentation if the team wants page-accurate reference.

## Product

Bangladesh-focused single-store fashion and apparel e-commerce platform. Main business goals: reduce fake/high-risk COD orders, improve checkout conversion, increase repeat purchases and protect contribution margin.

## Backend and integrations

- Backend: FastAPI (async), Pydantic v2.
- Primary database: PostgreSQL.
- Cache / queue support: Redis.
- Payment: SSLCommerz integration, with bKash/Nagad/cards according to approved gateway channels; COD.
- Courier: provider adapters for Pathao, Steadfast and RedX only after official API access and commercial approval.
- Messaging: SMS provider; WhatsApp only through approved business/API setup.
- Frontend: Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui Base UI + Maia, TanStack Query, Zustand, Lucide React.

## Storefront

- Responsive, mobile-first fashion storefront and PWA readiness.
- Product parents and purchasable variants (SKU, size, color, stock).
- Product listing/detail, category, filters, sort, search and product media.
- Bangla/English search readiness, typo tolerance and synonyms as backend capabilities allow.
- Product comparison: 2–4 products; compare image, price, fabric, fit, sizes, colors, rating and add-to-cart.
- Wishlist, recently viewed, size guide, sticky mobile add-to-cart, image zoom.
- Frequently Bought Together and verified customer video reviews as later-stage features.
- Estimated delivery based on destination/courier SLA; show a range when uncertain.

## Cart and checkout

- Guest checkout; phone-first one-page checkout.
- District/area/address fields; email optional unless required by a provider.
- Clear subtotal, discount, delivery charge and payable total before submission.
- COD and supported prepaid methods.
- Configurable prepaid discount and free-delivery threshold.
- Checkout abandonment capture only after valid contact and required consent.
- Recovery link is single-use/expiring and must revalidate current stock, price and delivery fee.
- Do not reserve inventory just because contact information was captured.

## COD risk and fraud prevention

- OTP verification.
- Duplicate order detection using normalized phone/session/product/time signals.
- Courier history only from authorized official APIs; fallback to internal store order history if unavailable.
- Explainable risk bands and reason codes; manual review/override with audit.
- Configurable advance delivery fee for selected high-risk COD orders.
- Area-based COD controls, rate limits and expiring watchlist/blacklist entries.
- Risk decisions are not proof of fraud; avoid unfair or opaque denial.

## Orders, payments and delivery

- Server-authoritative payment verification; never treat redirect alone as success.
- Idempotent payment callbacks and order state transitions.
- Order state machine: pending payment, confirmed, processing, ready to ship, shipped/in transit, delivered, cancelled, payment failed, return requested/returned.
- Courier booking, tracking timeline, webhook/polling reconciliation and SMS updates.
- Delivery fees by configured destination/zone; delivery estimate from business days and observed SLA.

## Returns, retention and support

- Clear return eligibility and policy.
- Return request with reason and optional evidence; video must not be the only valid proof.
- Verified reviews tied to delivered purchases; media moderation.
- Support tickets/live chat; FAQ assistant is bounded and escalates uncertain cases.
- Consent and opt-out for marketing/recovery messages.

## Admin-facing frontend areas

- Overview, order operations, risk review, products/inventory, abandoned checkout, courier analytics, profitability, promotions, returns/support, content/review moderation, settings and audit logs.

## Important constraints

- No multi-vendor marketplace in initial scope.
- No autonomous ML fraud decision in initial release; use deterministic explainable rules.
- Courier customer-history availability is an external dependency.
- Contribution margin is not revenue: net item revenue minus product cost, discount, payment fee, delivery, packaging, RTO and other variable costs.
- The full PRD roadmap is phased; frontend should implement P0 first, then P1 and P2.
