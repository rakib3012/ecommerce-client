# Frontend Scope and Traceability

## Frontend applications

1. Customer storefront.
2. Customer account/order area.
3. Admin and operations console with role-aware navigation.

## P0 — Launch-critical screens

| Area | Screens / UI | Key behaviors |
|---|---|---|
| Public | Home, category, search results, product detail | SSR where appropriate, filters, sorting, variant selection, size guide |
| Cart | Cart drawer/page | Variant-aware lines, quantity, stock/price changes, totals |
| Checkout | One-page guest checkout | Phone-first, address, delivery fee/ETA, OTP, COD/prepaid, validation |
| Payment | Payment pending/result states | Verified status only; failure/cancel/retry |
| Customer | Login/register, order list/detail | Secure session, order status and tracking |
| Admin | Login, overview, order list/detail | RBAC, operational queues, order status |
| Admin | Product/variant management | CRUD, stock status, images, size/color |
| Admin | Basic inventory | Stock adjustments and low-stock visibility |

## P1 — Early growth

- OTP management and customer-friendly risk hold states.
- Admin risk review with safe reason summaries and manual override.
- Abandoned checkout queue and recovery link action.
- Wishlist, recently viewed and product comparison.
- Courier shipment creation/tracking and customer tracking timeline.
- Promotions, prepaid incentives and free-delivery threshold presentation.
- Courier performance and contribution-margin reporting.
- Transactional SMS status visibility.

## P2 — Experience expansion

- PWA install experience and offline-safe public shell.
- Frequently Bought Together.
- Verified video reviews and moderation UI.
- Advanced support inbox / FAQ assistant.
- Enhanced search suggestions and Bangla typo/synonym behavior.
- Advanced merchandising and cohort reporting.

## Route map (proposed; confirm against current repository)

### Storefront
- `/` — home
- `/products` — product listing/search
- `/categories/[slug]` — category listing
- `/products/[slug]` — product detail
- `/cart` — cart
- `/checkout` — checkout
- `/checkout/resume/[token]` — recovery
- `/compare` — comparison
- `/wishlist` — wishlist
- `/track-order` — public order tracking (only if the backend supports a safe lookup mechanism)
- `/account` — account overview
- `/account/orders` — order list
- `/account/orders/[orderNumber]` — order detail
- `/account/addresses` — saved addresses
- `/account/profile` — profile

### Admin (suggested namespace; align with existing auth/layout)
- `/admin` — dashboard
- `/admin/orders`
- `/admin/orders/[id]`
- `/admin/risk`
- `/admin/products`
- `/admin/products/new`
- `/admin/products/[id]`
- `/admin/inventory`
- `/admin/abandoned-checkouts`
- `/admin/shipments`
- `/admin/courier-performance`
- `/admin/profitability`
- `/admin/promotions`
- `/admin/returns`
- `/admin/reviews`
- `/admin/support`
- `/admin/settings`
- `/admin/audit-logs`

Do not create every route at once. Confirm route conventions, access roles and API support before implementation.
