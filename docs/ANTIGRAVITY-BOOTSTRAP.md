# Antigravity IDE — First Session Bootstrap

## Model

Choose **Gemini 4 Hydrogen — Medium** in the Antigravity model picker if available. This kit intentionally does not create a model configuration file because model availability and selection are controlled by the IDE/account.

## First prompt (copy into Antigravity)

```text
You are joining an existing frontend repository for a Bangladesh-focused Fashion & Apparel E-Commerce Platform.

First read AGENTS.md and all relevant docs:
- docs/PRD-v3.0.md
- docs/FRONTEND-SCOPE.md
- docs/FRONTEND-ARCHITECTURE.md
- docs/ROUTE-MAP.md (inside FRONTEND-SCOPE)
- docs/DESIGN-SYSTEM.md
- docs/API-INTEGRATION-CONTRACT.md
- docs/FRONTEND-IMPLEMENTATION-PLAN.md
- docs/AGENT-TEAM.md

Do not write or modify code yet.

Perform a full frontend repository audit:
1. Inspect package manager, package scripts, installed dependency versions, Next.js App Router setup, TypeScript strictness, Tailwind, shadcn components.json, Base UI + Maia configuration, TanStack Query provider, Zustand stores, API client, auth/session strategy, routes, components and tests.
2. Confirm actual repository structure and identify existing patterns worth preserving.
3. Compare current implementation with PRD frontend scope. Mark each requirement IMPLEMENTED, PARTIAL, MISSING, BLOCKED or NEEDS CONFIRMATION.
4. Identify missing backend OpenAPI contracts. Do not invent endpoints or payloads.
5. Run existing baseline checks only when safe and report exact results.
6. Create docs/reports/FRONTEND-AUDIT.md with findings and a prioritized Phase 0 plan.

Do not install dependencies, replace components, redesign the app, refactor unrelated files, change package manager or modify existing business logic.
Stop after the report and ask me to approve Phase 0.
```

## Second prompt — approve foundation plan

```text
Review the audit and implement only the approved Phase 0 items. Preserve existing working code. Before each cross-cutting change, explain the reason and affected files. Do not add dependencies without approval. Run the available checks and report results.
```

## How to use skills

Type a slash and select the skill if Antigravity indexes it:
- `/frontend-audit`
- `/implement-feature`
- `/build-page`
- `/api-integration`
- `/commerce-ui`
- `/visual-qa`
- `/nextjs-performance`
- `/release-check`

If slash discovery is unavailable, ask the agent to read the corresponding `.agents/skills/<name>/SKILL.md` file and follow it.

## Suggested task loop

1. Product Analyst brief → 2. Architect plan → 3. UI/UX plan → 4. Implementer → 5. QA → 6. Reviewer.
For small tasks, one agent can perform all roles sequentially, but it must still produce the same handoff evidence.
