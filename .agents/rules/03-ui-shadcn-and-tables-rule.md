---
trigger: glob
description: Concrete ultra-modern UI patterns, Warm Cream/Espresso/Sage/Baby Blue design system, shadcn/ui enforcement, and standard table layout.
globs: "**/*.tsx, **/globals.css"
---

# Ultra-Modern UI, Theme & Data Table Rules

1. **Visual Aesthetic Blueprint (Concrete Execution):**
   - **Color System:** Warm Cream canvas (`bg-background` `#F2EBDA`), Deep Espresso text (`text-foreground` `#382418`), Soft Warm Off-White elevated cards (`bg-card`), Soft Sage sidebar (`bg-secondary`), and Baby Blue (`bg-accent` `#8EC5FF`) or Espresso primary CTAs.
   - **Modern SaaS & Editorial Polish (Never Generic Bootstrap/Boxy UI):**
     - Use generous breathing room (`py-12 md:py-20` for storefront sections, `p-6 gap-6` for dashboard grids).
     - Use soft rounded corners (`rounded-2xl` on cards/containers, `rounded-xl` on buttons/inputs, `rounded-full` on pills/badges).
     - Use subtle hairline borders (`border-border/60`) and soft ambient elevation (`shadow-xs hover:shadow-md transition-all duration-200`) instead of heavy dark drop-shadows.
     - Storefront hero & featured categories must use asymmetric **Bento Grids** (`grid-cols-1 md:grid-cols-12`), crisp editorial typography (`tracking-tight font-semibold`), and smooth hover image scale (`group-hover:scale-105 transition-transform duration-500`).
     - Admin dashboard KPI cards must use soft pastel surface tints (`bg-[var(--kpi-sage)]`, `bg-[var(--kpi-peach)]`, `bg-[var(--kpi-rose)]`, `bg-[var(--kpi-sky)]`) with clean trend badges.
   - **Full Dark Mode:** Every custom color or surface must work cleanly with `.dark` CSS tokens.
2. **100% `shadcn/ui` Primitives:** Use `shadcn/ui` for all buttons, inputs, selects, dialogs, sheets, tables, badges, cards, tabs, and skeletons.
3. **Mandatory Standard Data Table Layout:**
   - **Top-Left:** Total record count (`Total: {totalCount} records`).
   - **Top-Right:** Rows per page selector (`10`, `20`, `50`, `100`).
   - **Bottom:** Pagination controls ONLY.
4. **Multi-Component Splitting:** Every Modal/Dialog MUST be a standalone file. Keep `page.tsx` files under 150 lines by extracting tables, filters, and forms.
