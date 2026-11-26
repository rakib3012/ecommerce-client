---
name: frontend-audit
description: Inspect an existing frontend repository and produce a verified architecture, quality and implementation-gap report without changing code.
---
# Frontend Repository Audit

1. Inspect root files, package manager, package scripts, installed dependency versions, Next.js configuration, TypeScript config, Tailwind config, shadcn `components.json`, app routes, components, API layer, state providers, tests and environment examples.
2. Read `AGENTS.md` and relevant `docs/` files.
3. Do not edit code during the audit.
4. Identify actual current patterns; distinguish confirmed facts from assumptions.
5. Check whether shadcn is configured for Base UI and Maia. Do not regenerate or replace it.
6. Map routes and features against `docs/ROUTE-MAP.md` and `docs/FRONTEND-SCOPE.md`.
7. Report:
   - current architecture and dependency versions;
   - implemented / partial / missing requirements;
   - duplicate or conflicting patterns;
   - accessibility/responsive/performance risks;
   - missing API contracts;
   - scripts and current baseline check results;
   - prioritized next steps.
8. Save the report to `docs/reports/FRONTEND-AUDIT.md`.
9. End with a proposed Phase 0 plan and wait for approval before code changes.
