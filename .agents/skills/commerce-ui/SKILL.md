---
name: commerce-ui
description: Implement fashion-commerce patterns such as product listing/detail, variants, cart, wishlist, comparison and checkout.
---
# Commerce UI Standards

- Use shadcn Base UI + Maia components for every commerce control and surface: `Button`, `Card`, `Input`, `Label`, `Select`, `Checkbox`, `Dialog/Sheet`, `Table`, `Tabs`, `Badge`, `Alert`, `Skeleton`, `Toast`/feedback where available.
- Do not create custom product, cart, checkout, variant, filter or form fields when a shadcn primitive/component exists.
- Mobile-first is mandatory: 360×800 and 390×844, single-column forms, thumb-friendly actions, sticky controls only where operationally useful and no horizontal page overflow.
- Product listing: stable image ratio, clear title/price, variant or color affordance only when data exists, accessible wishlist and compare controls.
- Product detail: gallery, title, price, variant selection, size guide, stock state, quantity, delivery estimate and add-to-cart feedback.
- Variant selection: selected variant must map to a real SKU and server-provided availability; never infer stock from parent product.
- Cart: line items use variant identity; handle changed price/stock and unavailable variants clearly.
- Wishlist: guest local state can merge after authentication; prevent duplicate items and show optimistic rollback.
- Comparison: max four products; sticky tray on desktop/mobile appropriate; table labels remain readable on small screens; highlight actual differences.
- Checkout: phone-first guest flow, district/area/address, delivery fee and ETA, COD/prepaid options, OTP state, transparent total.
- Abandoned checkout: show consent-aware recovery behavior; resume must revalidate cart, stock, price and delivery.
- Trust and conversion: no false countdowns, fake low-stock messages, fake reviews or manipulative urgency.
- All components must have keyboard, screen-reader and touch-friendly behavior.
- Public commerce routes must provide SEO-safe server-rendered content and metadata.
- Product/category pages require descriptive titles, descriptions, canonical URLs, optimized media, breadcrumbs and valid JSON-LD backed by real product data.
- Never emit structured data that includes fabricated ratings, reviews, stock, discounts or delivery promises.
