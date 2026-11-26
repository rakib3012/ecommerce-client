# Design System and UX Direction

## Visual direction

Create a premium, editorial fashion-shopping experience: clean, confident, product-led, refined typography, high-quality photography, clear spacing and restrained decoration. The interface should feel trustworthy and fast rather than like a generic admin template.

## Component foundation

- shadcn/ui configured with **Base UI primitives** and **Maia** style.
- Existing `components.json`, CSS variables and generated components are authoritative.
- Do not mix Radix-based component source into this project.
- Lucide React is the only default icon family.
- Tailwind utility classes should use semantic theme tokens where available.

## Tokens and consistency

Before designing, inspect existing tokens. If the project is not yet themed, propose a compact token set and ask for approval before introducing it:
- semantic background/foreground/surface/muted/border/accent/destructive/success/warning;
- typography scale for display, page title, section title, body, caption and label;
- spacing rhythm and consistent content max-width;
- radii and elevation levels;
- focus ring and motion duration.

Avoid arbitrary hex colors in feature components. Put approved palette decisions in theme tokens.

## Storefront UX principles

- Product photography is primary; use consistent image ratios and intentional crop.
- Show product title, price, relevant discount and variant affordance without visual clutter.
- Keep size/color selection obvious and selected state unmistakable.
- Provide clear size guide access close to size selection.
- Make add-to-cart feedback immediate and accessible.
- Make search discoverable on mobile.
- Use filter drawers on mobile and persistent/sidebar filters on larger screens when appropriate.
- Show delivery estimate and delivery fee before final order placement.
- Avoid aggressive popups, fake countdowns, fake stock scarcity and deceptive discount presentation.

## Admin UX principles

- Optimize for operational clarity, not decoration.
- Tables need search, filters, sort, pagination, empty/loading/error states and responsive overflow strategy.
- Status should use text plus color/icon.
- Destructive or irreversible actions require confirmation and clear consequences.
- Risk review should show safe reason codes, decision history and authorized override actions.
- Financial reports distinguish revenue, collected cash, pending COD, refunds and contribution margin.

## Responsive checkpoints

At minimum inspect:
- 360 × 800
- 390 × 844
- 768 × 1024
- 1280 × 800
- 1440 × 900

## UX acceptance checklist

- One clear primary action per key section.
- No horizontal overflow at mobile widths.
- Tap targets are comfortable.
- Text remains readable at 200% zoom.
- Keyboard focus is visible.
- Dialogs and menus are operable by keyboard.
- Empty/error/loading states are designed, not improvised.
- No fake content or dead controls.
