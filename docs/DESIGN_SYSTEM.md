# Design System — Storefront + Admin/Ops

## 1. Two related visual languages
### Public storefront
Modern, editorial fashion-commerce aesthetic: generous whitespace, confident typography, large product imagery, clear hierarchy, restrained borders, subtle transitions and high-conversion mobile UX. Use the supplied product screenshot as direction for a clean product detail layout and Baby Blue primary CTA; do not copy third-party brand assets or exact layouts.

### Admin and operations
Earthy, cozy, soft-rounded SaaS aesthetic inspired by the supplied dashboard screenshot and Maia-style shadcn preset. Warm cream canvas, espresso typography, sage navigation, soft off-white cards, pastel metric surfaces and 0.75rem radius. Charts remain legible and not overly decorative.

## 2. Color tokens
| Token | Light | Purpose |
|---|---|---|
| background | `#F2EBDA` | warm cream canvas |
| foreground | `#382418` | espresso text |
| card | `#FBF8F1` | warm off-white surface |
| popover | `#FBF8F1` | menus/dialogs |
| primary | `#8EC5FF` | baby-blue CTA/highlight |
| primary-foreground | `#1D3044` | CTA text |
| secondary | `#E5EBDD` | sage secondary |
| muted | `#EAE3D5` | subdued surfaces |
| muted-foreground | `#786D61` | secondary text |
| accent | `#F1DCCB` | peach/terracotta |
| destructive | `#B94C43` | destructive actions |
| border/input | `#D9CFBE` | outlines |
| ring | `#6EADEB` | focus ring |
| sage | `#C9D6BE` | sidebar/surface |
| rose | `#F3D4D0` | metric accent |
| peach | `#F3D7B8` | metric accent |
| chart-1..5 | `#8EC5FF`, `#AFC3A2`, `#E6A98B`, `#DDAEBA`, `#C5B4D9` | chart series |

Dark mode: warm charcoal/espresso background; avoid pure black. Maintain accessible contrast and distinguish surfaces using subtle warm borders. CTA remains readable; adjust text token as needed.

## 3. Radius, spacing and shape
- Base radius: `0.75rem`; cards and dialogs use consistent rounded corners.
- Use a 4px spacing rhythm; spacious desktop, compact but breathable mobile.
- Avoid excessive shadows. Prefer subtle border + low elevation.
- Do not use color alone to convey risk/status.

## 4. Typography
- Use a readable sans-serif with Bangla glyph coverage. Verify selected font renders both Bangla and Latin well.
- Clear scale: page title, section title, body, helper, metadata.
- Avoid tiny dashboard labels; maintain readable contrast.
- Use tabular numerals for money, counts and KPI values.

## 5. Storefront components
- Header: logo placeholder, search, account, wishlist/cart; mobile navigation accessible.
- Product cards: optimized image, title, BDT price, actual rating if available, variant/stock signal only when API-backed.
- Product detail: gallery, title, price, variant selectors, size guide, stock state, delivery estimate, add-to-cart, description, reviews, related products.
- CTA: clear Baby Blue primary; focus/disabled/loading states.
- Image zoom/lightbox: keyboard dismiss, focus management, alt text.
- Sticky mobile cart: safe-area aware and must not obscure content.
- Empty/error/loading states should preserve layout and offer recovery action.

## 6. Admin dashboard
- Sidebar: soft sage, clear active state, role-filtered navigation.
- Top bar: breadcrumb, search only where functional, theme toggle, profile.
- KPI cards: pastel sage/peach/rose/baby-blue accents; do not imply revenue equals profit.
- Charts: labeled axes, legends, responsive sizing, accessible text summary.
- Tables follow the mandatory layout in `.agents/skills/data-table-standard/SKILL.md`.
- Risk badge labels: Low/Medium/High plus reason summary according to permission. Never expose raw internal thresholds to storefront.
- Destructive actions require confirmation and clear consequences.

## 7. Accessibility and responsive behavior
- Mobile-first breakpoints; test 320px, 375px, 768px, 1024px and wide desktop.
- Semantic landmarks, labels, keyboard navigation, visible focus, proper dialog focus trap.
- Respect reduced motion; animation is subtle and nonessential.
- Text contrast target WCAG AA; controls have accessible names.
- Do not rely on hover-only interactions.

## 8. Component source policy
All primitives (Button, Input, Dialog, Sheet, Select, Badge, Card, Table, Tooltip, Skeleton, etc.) must be shadcn/ui generated components. Customize variants/tokens, not a parallel primitive library. Feature-level components may compose shadcn primitives.

## 9. Theme implementation
`src/app/globals.css` is the token source. Use CSS variables in HSL-compatible values or valid CSS color syntax consistently with the installed Tailwind/shadcn setup. Confirm `tailwind.config`/CSS-first Tailwind version before changing theme integration. Avoid duplicate conflicting token systems.
