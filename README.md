# Fashion & Apparel E-Commerce — Frontend

A Bangladesh-focused, mobile-first fashion and apparel storefront and administration frontend built with Next.js App Router.

## Stack

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui with Base UI primitives and Maia styling
- TanStack Query
- Zustand
- Lucide React
- Yarn 1.22.22

The product and frontend baselines are defined in:

- [Product requirements](docs/PRD-v3.0.md)
- [Frontend scope](docs/FRONTEND-SCOPE.md)
- [Frontend architecture](docs/FRONTEND-ARCHITECTURE.md)
- [Route map](docs/ROUTE-MAP.md)
- [Design system](docs/DESIGN-SYSTEM.md)
- [API integration contract](docs/API-INTEGRATION-CONTRACT.md)
- [Implementation plan](docs/FRONTEND-IMPLEMENTATION-PLAN.md)

## Getting started

Install dependencies and start the development server:

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

```bash
yarn dev    # Start the Next.js development server
yarn build  # Create a production build
yarn start  # Start the production server
yarn lint   # Run ESLint
```

Use Yarn consistently because the repository uses `yarn.lock` and declares Yarn 1.22.22 as the package manager.

## Engineering workflow

The repository includes project-wide rules in [AGENTS.md](AGENTS.md), reusable agent guidance in `.agents/`, role briefs in `docs/agents/`, and prompts/workflows in `docs/prompts/`.

Before feature work:

1. Read the PRD and relevant frontend documents.
2. Audit the existing routes, components, dependencies and API assumptions.
3. Follow [Phase 0 of the implementation plan](docs/FRONTEND-IMPLEMENTATION-PLAN.md).
4. Implement one small vertical slice at a time.
5. Verify loading, empty, error, success, disabled and unauthorized states.
6. Run lint, tests if available, and a production build.
7. Perform mobile and desktop browser QA.

The bootstrap process is documented in [ANTIGRAVITY-BOOTSTRAP.md](docs/ANTIGRAVITY-BOOTSTRAP.md).

## Product constraints

- This is a single-store Bangladesh fashion storefront; no multi-vendor behavior.
- Guest checkout must remain supported.
- Product variants, especially size and color, are purchasable entities.
- Prices, stock, discounts, delivery fees and payment status must come from the backend.
- Checkout must show subtotal, discount, delivery charge and payable total before submission.
- Never treat a payment redirect as verified payment success.
- Bangla and English content must be supported in layout and interaction design.
- Do not introduce fake scarcity, ratings, courier events, stock or payment confirmation.

## Environment

Do not commit secrets. If environment variables are introduced, keep server-only values outside `NEXT_PUBLIC_*` variables and document only public configuration.
