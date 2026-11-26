---
name: release-check
description: Run the frontend release-readiness checklist and report verified results.
---
# Release Readiness

1. Inspect git diff and changed files. Flag unrelated or risky changes.
2. Run repository scripts that exist in `package.json` (`lint`, `build`, and `typecheck`/`tests` when configured; otherwise `npx tsc --noEmit` for typecheck).
3. Verify environment variable documentation and ensure no secrets are committed.
4. Verify auth boundaries, private cache behavior, payment status handling and customer data exposure.
5. Verify responsive and accessible behavior for changed routes.
6. Verify loading/error/empty/success states and no dead controls.
7. Confirm API contracts and backend dependencies.
8. Check bundle-impact or performance risks if tooling exists.
9. Save results to `docs/reports/RELEASE-CHECK.md`.
10. Return PASS / PASS WITH WARNINGS / BLOCKED, with exact command outputs summarized. Never claim a check passed if it was not run.
