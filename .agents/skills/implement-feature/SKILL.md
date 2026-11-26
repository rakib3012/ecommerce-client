---
name: implement-feature
description: Implement one PRD-aligned frontend feature as a complete, tested vertical slice.
---
# Feature Implementation Protocol

Input: one named feature, acceptance criteria and relevant route(s).

1. Read the matching PRD section, frontend scope, route map, design system and API contract.
2. Inspect existing code and reuse established conventions.
3. List assumptions and missing backend contract details. Ask before inventing endpoint/payload/state behavior.
4. Produce a plan: route, components, types, query keys, Zustand/local state, states, accessibility, tests and files to change.
5. Implement the smallest complete vertical slice. Avoid unrelated refactors.
6. UI implementation is shadcn-only: use generated shadcn Base UI + Maia components for controls and composite patterns.
7. Do not add custom fields, custom buttons, custom dialogs/drawers, custom dropdowns or custom shadcn-like wrappers. Add missing components with the shadcn pattern/CLI instead.
8. Reapply mobile-first behavior at 360×800 and 390×844 before desktop styling.
9. Ensure server-authoritative values are not recalculated as trusted client values.
10. Add loading/skeleton, empty, error, success, disabled and unauthorized states as applicable.
11. Test mobile and desktop, keyboard flow and accessible labels.
12. Run available lint, typecheck, relevant tests and build.
13. Report files changed, behavior, checks, screenshots/evidence, unresolved API dependencies and follow-up tasks.
14. For a public feature, verify metadata, canonical URL, social tags, structured data and server-rendered HTML before completion.
15. Before completion, review changed identifiers for meaningful names and confirm strict TypeScript types with no unsafe assertions or suppressed diagnostics.
16. Complete a security review of auth, authorization, sensitive data, redirects, API boundaries, payment state and error output for the feature.
