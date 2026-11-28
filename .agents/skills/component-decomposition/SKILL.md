---
name: component-decomposition
description: >-
  Guidance for decomposing complex React and Next.js pages into maintainable, reusable and testable components.
---

# Skill — Component Decomposition

## Trigger
A page has multiple independent sections, complex forms, data table + filters, repeated UI, modal workflows, or becomes difficult to review/test.

## Method
1. Identify route responsibility and page-level data dependencies.
2. Group UI by domain responsibility, not arbitrary line count.
3. Extract page sections into named components.
4. Every modal/dialog/sheet gets a standalone component file.
5. Extract tables, filters, forms, toolbars and complex cards when independently testable.
6. Keep domain types and API hooks outside visual component files.
7. Keep shared components generic only when at least two real use cases exist.
8. Avoid passing huge prop objects or duplicating server data into local state.
9. Keep client boundaries local to interactive components.

## Example layout
```text
features/orders/
  components/
    order-list.tsx
    order-filters.tsx
    order-table.tsx
    order-status-badge.tsx
    order-detail-dialog.tsx
  hooks/
  types/
  utils/
```

## Dialog rules
- Dialog component owns open/close and form UI, not unrelated page state.
- Accessible title/description, focus trap/restore, Escape and pending state.
- Destructive confirmation states consequences.
- Do not create a modal framework when shadcn Dialog/Sheet is sufficient.

## Dashboard Shell Pattern
- Lock the dashboard outer shell to `flex h-screen overflow-hidden` with a collapsible sidebar (`h-full overflow-y-auto`) and a right column (`flex min-w-0 flex-1 flex-col overflow-hidden`) where only `<main className="flex-1 overflow-y-auto">` (`children`) scrolls.

## Avoid
- Splitting every small JSX fragment into a file.
- Generic component APIs with many boolean flags.
- Business logic inside presentation components.
- One giant page component containing all sections, forms and dialogs.
