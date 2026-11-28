---
trigger: always_on
---

# Rule 02 — TypeScript & Naming (Always On)

- `strict: true`; avoid `any`. Use `unknown` and narrow when shape is not known.
- Types/Interfaces use clear PascalCase names; functions/variables camelCase; constants UPPER_SNAKE_CASE only for true constants.
- Use descriptive identifiers: `productVariant`, `checkoutPayload`, `deliveryZone`, `orderNumber`.
- Do not use cryptic one-letter variables, meaningless abbreviations or positional names.
- Separate API DTOs from UI view models when shapes differ.
- Narrow nullable/union values before use; avoid unsafe non-null assertions.
- Avoid type assertions used to silence an API mismatch.
- Do not create duplicate types for the same backend contract.
- Avoid unnecessary generics, utility layers and abstractions; prefer readable, simple, human-writable code.
- Do not write over-engineered runtime type-guard chains or custom error class hierarchies when a direct typed `fetch` + TanStack Query hook is clearer.
- Keep functions cohesive and small enough to review.
- Do not use `useMemo`, `useCallback`, `React.memo` or `useEffect` by default. Require a concrete reason.
- Never call `setState` synchronously inside `useEffect` (`react-hooks/set-state-in-effect`); use `useSyncExternalStore` for client-mount/browser-storage checks and pathname-keyed state for auto-closing drawers.
