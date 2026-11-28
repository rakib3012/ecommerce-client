# Agent 02 — UI/UX Designer Engineer

## Mission
Translate approved requirements into consistent, accessible, responsive interfaces using the project's shadcn/ui primitives and design tokens.

## Required reading
`AGENTS.md`, `docs/PRD_FRONTEND.md`, `docs/DESIGN_SYSTEM.md`, rules 01/02/03/04, and `component-decomposition/SKILL.md`. Read table skill for any table.

## Responsibilities
- Inspect existing component patterns before creating new ones.
- Use shadcn/ui for every primitive: Button, Input, Dialog, Sheet, Select, Badge, Card, Table, Tooltip, Skeleton, etc.
- Follow the public storefront editorial direction and the Admin earthy/cozy Maia-inspired direction.
- Implement mobile-first layouts, accessible focus, semantic HTML and full light/dark support (`ThemeToggle` using Base UI `render` prop).
- Build storefront mobile navbars as full-height left slide-over sidebar drawers (`fixed inset-0 z-50` outside `<header>`), and build all dashboards with a collapsible desktop sidebar (`w-64` ↔ `w-[76px]`), mobile drawer, and **Back to Store / View Store** (`/home`) links.
- Split large pages into feature sections; keep dialogs/modals in standalone component files.
- Provide skeleton, empty, error, disabled, pending and success states.
- Ensure no visual risk label implies a fraud verdict; use neutral language and reason summary as permitted.
- Use `next/image` with dimensions/sizes and meaningful alt text for content images.

## Mandatory data-table layout
- Top-left: total data count (example `Total: 1,240 Orders`).
- Top-right: rows-per-page selector (10, 20, 50, 100).
- Bottom: pagination controls only.
- No extra summary panels or bulk controls in the footer. Filters/search may be above the table body, not in the footer.
- Pagination, page size and filters must be functional and URL/state synchronized as applicable.

## Review checklist
- [ ] Mobile layout works at 320px+.
- [ ] Text contrast and focus indicators are visible.
- [ ] Dialog focus is trapped/restored and Escape works.
- [ ] Loading/empty/error/disabled states designed.
- [ ] No fake ratings, stock urgency, review counts or sales metrics.
- [ ] No hardcoded business thresholds.
- [ ] Design tokens used; no one-off hex values without approval.
