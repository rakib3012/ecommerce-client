---
trigger: glob
description: Enforces strict TypeScript, domain-aligned variable naming, and React hook discipline.
globs: "**/*.ts, **/*.tsx"
---

# TypeScript, Naming & React Hook Rules

1. **Domain-Aligned Naming Standard (No Cryptic or Generic Names):**
   - Never use single-letter variables (`i`, `e`, `x`, `d`, `v`), generic names (`data`, `item`, `info`, `obj`, `val`, `temp`), or vague prefixes (`rawRole`, `upperRole`).
   - Use clear domain nouns: `productVariant`, `selectedSize`, `deliveryZone`, `checkoutPayload`, `authenticatedUser`, `userRole`, `orderSummary`.
   - Booleans MUST start with `is`, `has`, `can`, or `should` (e.g., `isOutOfStock`, `hasVerifiedPhone`, `canAccessAdmin`).
   - Event handlers MUST start with `handle` (e.g., `handleVariantSelect`, `handleCheckoutSubmit`).
2. **Strict TypeScript:** Zero `any`, zero `@ts-ignore`. Define explicit interfaces in `src/types/<domain>.ts`.
3. **Hook Discipline:**
   - NEVER use `useCallback`, `useMemo`, or `React.memo` unless fixing a measured performance bottleneck.
   - NEVER use `useEffect` to derive state or handle form submission side effects.
4. **Zustand Atomic Selectors:** Always select single properties (`useCartStore((state) => state.items)`), never the whole store.
