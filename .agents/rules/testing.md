---
trigger: model_decision
description: Load when writing tests, fixing bugs, completing a feature or preparing a release.
---
- Inspect package scripts and existing test tools before running or adding tests.
- Test user-visible behavior and business-critical boundaries, not implementation details alone.
- Cover loading, empty, error, success, validation, disabled, unauthorized and narrow-screen behavior.
- For cart/checkout UI, cover variant selection, stock changes, duplicate submission prevention, totals display and API failure recovery.
- For payment UI, cover pending, verified success, failure, cancellation and unknown status; never infer success from redirect alone.
- For risk UI, cover low/medium/high states without exposing internal-only signals to customers.
- For comparison, enforce the maximum of four items and accessible difference highlighting.
- For wishlist, test guest state, signed-in sync and duplicate add behavior.
- For abandoned checkout recovery, test expired/invalid token and revalidation messaging.
- Run lint, typecheck (`npx tsc --noEmit` if no `typecheck` script is in `package.json`), tests (when configured) and build. Report pre-existing failures separately from introduced failures.
- Test security boundaries for unauthorized routes, secret exposure, unsafe redirects, token/OTP handling, payment status and private-data caching.
- Test runtime API data with malformed, missing and unexpected fields; do not assume casts guarantee safety.
- Test sensitive action failures for safe copy and no raw server/provider details.
