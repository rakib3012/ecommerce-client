---
trigger: always_on
---

# Rule 03 — UI, shadcn/ui & Tables (Always On)

- Every primitive UI control must come from shadcn/ui components generated in the repository.
- Do not add a parallel component framework or raw custom primitives where shadcn exists.
- Follow `docs/DESIGN_SYSTEM.md`; Admin uses warm cream/espresso/sage/pastel and 0.75rem radius.
- Storefront uses editorial product imagery, whitespace and clear Baby Blue primary action.
- Full dark mode support; `globals.css` must keep `@import "tw-animate-css";`, `@import "shadcn/tailwind.css";`, `@custom-variant dark (&:is(.dark *));`, and `@theme inline` so semantic tokens (`bg-primary`, `bg-card`, `dark:*`) always resolve, wired through `next-themes` (`ThemeProvider` in `src/app/provider.tsx`) with a Base UI `DropdownMenu` `ThemeToggle` (`Light` / `Dark` / `System`, using `render` prop on `DropdownMenuTrigger`, not Radix `asChild`).
- **Mobile Navbar Standard:** On small screens (`md:hidden`), the storefront navbar menu MUST open as a full-height left slide-over sidebar drawer (`fixed inset-0 z-50`) rendered outside `<header>`'s `backdrop-blur` stacking context, with a blurred backdrop, search bar, nav links, clickable profile/dashboard link, and sign-out/auth actions.
- Use semantic HTML, labels, accessible names, visible focus and keyboard support.
- All tables: top-left total count; top-right rows-per-page (10/20/50/100); bottom pagination controls only.
- Table page size, pagination and filters must work and sync with URL/state.
- Extract table, filters, form and dialogs into dedicated components when page complexity grows.
- Do not fabricate ratings, counts, reviews, inventory urgency or analytics.
- Show risk/status with text and accessible contrast; never rely on color alone.
- **Dashboard & Sidebar Standard:** Any dashboard or sidebar layout MUST automatically include:
  1. A **collapsible desktop sidebar** (expanded `w-64` ↔ compact icon-only `w-[76px]` with collapse/expand toggle button and `title`/`aria-label` on collapsed items) plus a responsive mobile slide-over drawer.
  2. A **fixed viewport shell** (`h-screen overflow-hidden` on the outer layout, `h-full overflow-y-auto` on the sidebar, and `flex-1 overflow-y-auto` on `<main>`) so only the `children` content area scrolls while the sidebar and topbar stay fixed.
  3. A prominent **Back to Store / View Store** navigation link (`/home`) in both the dashboard sidebar and topbar so users can always return to the public storefront.
