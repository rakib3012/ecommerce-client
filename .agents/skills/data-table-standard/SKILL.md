---
name: data-table-standard
description: >-
  Standards for building accessible admin data tables with server-side pagination, filtering, sorting, loading and empty states.
---

# Skill — Admin Data Table Standard

## Mandatory layout
```text
┌──────────────────────────────────────────────────────────────┐
│ Total: 1,240 Orders                   Rows per page [20 ▾]   │
├──────────────────────────────────────────────────────────────┤
│ Table header                                                  │
│ Data rows                                                     │
├──────────────────────────────────────────────────────────────┤
│                         [Previous] 1 2 3 [Next]               │
└──────────────────────────────────────────────────────────────┘
```
- Top-left: total count, using actual API total when supplied.
- Top-right: rows per page selector: 10, 20, 50, 100.
- Bottom: pagination controls only.
- Footer must not contain totals, filters, page-size selector, bulk action or unrelated widgets.

## Behavior
- Use shadcn Table primitives.
- Pagination and page size are functional and synchronized to URL when shareable.
- Use server pagination for large datasets; do not fetch all rows without justification.
- Keep sorting/filter params stable and contract-backed.
- Loading skeleton, empty state, error/retry and no-results state.
- Preserve selected filters when changing page size only if product behavior specifies it.
- Display `total` only if API provides it; otherwise label the count as current page count.
- Respect role permissions for row actions; backend remains authoritative.
- For narrow screens use horizontal scroll or approved responsive card treatment; do not silently hide important columns.
- Accessible header scopes, labels, keyboard focus and action names.

## Implementation checklist
- [ ] Table wrapper reusable without hiding feature-specific semantics.
- [ ] Count and page size in top toolbar.
- [ ] Pagination-only footer.
- [ ] Query key includes safe filters/page/pageSize/sort.
- [ ] API pagination schema confirmed.
- [ ] Empty/loading/error states.
- [ ] Unit tests for pagination and page-size change.
