# Route Map

Proposed route inventory only. Audit the existing application and backend support before creating routes.

## Storefront
- `/` — Home
- `/products` — Listing/search
- `/categories/[slug]` — Category
- `/products/[slug]` — Product detail
- `/cart` — Cart
- `/checkout` — Checkout
- `/checkout/resume/[token]` — Recovery
- `/compare` — Comparison
- `/wishlist` — Wishlist
- `/track-order` — Public tracking only if safe lookup contract exists

## Customer
- `/account` — Overview
- `/account/orders` — Orders
- `/account/orders/[orderNumber]` — Order detail
- `/account/addresses` — Addresses
- `/account/profile` — Profile

## Admin
- `/admin` — Overview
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
