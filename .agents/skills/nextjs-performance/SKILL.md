---
name: nextjs-performance
description: Review and improve Next.js rendering, data loading, images, caching and Core Web Vitals without unnecessary complexity.
---
# Performance Review

1. Inspect the installed Next.js version and existing rendering/caching patterns.
2. Keep static and read-only content server-rendered where appropriate.
3. Avoid turning whole route trees into Client Components.
4. Use Next.js image optimization with correct dimensions, sizes and aspect ratios where configured.
5. Prevent layout shift by reserving image/media dimensions and stable skeletons.
6. Avoid waterfalls; parallelize independent server requests where safe.
7. Do not cache personalized data publicly. Confirm cache boundaries explicitly.
8. Avoid unnecessary dependencies, duplicate query caches and repeated client fetches.
9. Measure before optimizing; do not add memoization without a reason.
10. Report measured improvements and trade-offs, not speculative percentage claims.
11. SEO and performance are coupled: keep public primary content server-rendered, prevent render-blocking client islands and preserve crawlable internal links.
12. Verify unique metadata and canonical output, sitemap/robots coverage and structured data validity for changed public routes.
