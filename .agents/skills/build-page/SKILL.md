---
name: build-page
description: Design and implement a polished, responsive Next.js page using the established Maia design system.
---
# Page Build Procedure

1. Confirm route purpose, audience, required content, primary action and PRD acceptance criteria.
2. Inspect adjacent pages and existing shared components; preserve established visual language.
3. Define page hierarchy and responsive behavior before coding.
4. Compose only from existing/generated shadcn Base UI + Maia components in `src/components/ui/`.
5. Do not create custom replacements or hand-built fields for shadcn components. Raw HTML controls are prohibited when a shadcn equivalent exists.
6. Implement mobile-first at 360px, then 390px, tablet and desktop. Use full-width mobile controls, 44–48px targets and no horizontal overflow.
7. Use Server Components by default; isolate interactive client components.
8. Use real typed data. If API is not ready, use clearly marked development fixtures in a dedicated mock boundary, never fake production data.
9. Design all relevant UI states and accessible interactions.
10. Verify at 360px, 390px, tablet and desktop.
11. Run checks and visually inspect browser output.
12. Summarize decisions and any missing product/API requirements.
13. For public pages, add route metadata and SEO-specific content as part of the implementation:
    - unique title and description;
    - canonical and social metadata;
    - server-rendered primary content and heading hierarchy;
    - meaningful internal links and optimized images;
    - JSON-LD where the route represents a known entity;
    - robots/sitemap inclusion or intentional indexing exclusion.
