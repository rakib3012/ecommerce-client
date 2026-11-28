# Workflow — Feature Delivery Pipeline

## Goal
Deliver each feature through a repeatable sequence with traceable handoffs between all five agents.

## Stage 0 — Intake and scope
**Owner:** Lead Architect (Agent 01)
1. Read task, relevant PRD section and existing code.
2. Classify: UI-only, feature, API, checkout/risk, admin, bug/performance.
3. Identify acceptance criteria, dependencies and release priority.
4. Check in-scope/out-of-scope.
5. Record missing endpoint/field/permission/threshold as OPEN CONTRACT.
**Exit:** scoped task brief and owner map.

## Stage 1 — Architecture/API readiness
**Owner:** Agent 01 + Agent 04
1. Confirm route/component ownership and server/client boundary.
2. Confirm OpenAPI endpoint, DTO, error and auth behavior.
3. Define query keys, cache sensitivity and mutation invalidation.
4. Decide local state vs remote state.
**Exit:** implementation plan; no unresolved critical contract assumptions.

## Stage 2 — UI specification
**Owner:** Agent 02
1. Map responsive states and design tokens.
2. Select shadcn primitives.
3. Define loading/empty/error/disabled/success/pending states.
4. Decompose page, table, form and modal components.
5. Check accessibility and dark mode.
**Exit:** component plan and UI acceptance checklist.

## Stage 3 — Implementation
**Owner:** Agent 03; Agent 04 owns data layer
1. Build typed API client/hooks as needed.
2. Implement RSC-first page and small interactive client leaves.
3. Add local state only where justified.
4. Render server decisions; do not duplicate business logic.
5. Add error boundaries, loading and metadata as applicable.
**Exit:** code complete, no fabricated API behavior.

## Stage 4 — Tests and audit
**Owner:** Agent 05
1. Vitest/RTL tests for components and pure UI logic.
2. MSW tests for success/loading/empty/error/unauthorized/rate-limited states.
3. Playwright tests for critical user flow.
4. Hydration, route, query invalidation and Zustand selector audit.
5. Accessibility, mobile and security review.
**Exit:** test evidence and findings report.

## Stage 5 — Lead review
**Owner:** Agent 01
- Review architecture, naming, security, code readability, design consistency, query lifecycle and QA findings.
- Return defects to the owning agent with actionable feedback.
- Do not accept unresolved critical security or contract issues.

## Stage 6 — Handoff / completion
Provide:
- Summary and PRD acceptance criteria covered.
- Files created/changed.
- API endpoints/DTOs used and contract reference.
- Tests run and outcomes.
- Responsive/accessibility/hydration checks.
- Known limitations and OPEN CONTRACT items.
- Next recommended task.

## Mandatory gates for checkout/risk/payment
No release until server-calculated totals, OTP states, risk decision rendering, advance-fee disclosure, payment verification and sensitive-data handling are tested. A browser redirect is never payment proof.
