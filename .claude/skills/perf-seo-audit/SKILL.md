---
name: perf-seo-audit
description: Run a Lighthouse performance, accessibility and SEO audit on Easyclaims Billing pages, fix anything under 95, and verify metadata, sitemap, robots and structured data. Use after major phases and before delivery.
---

# Performance and SEO audit

Target: Lighthouse mobile 95+ in Performance, Accessibility, Best Practices and SEO.

## Steps
1. Build and serve the production build (`npm run build`, then the preview server).
2. Run Lighthouse (mobile) on the homepage and one service page. Record scores.
3. For each score under 95, find the cause and fix it. Common fixes:
   - Images: correct `sizes`, AVIF/WebP, lazy loading, `priority` only on the hero, fixed aspect ratios
   - JS: convert to Server Components, dynamic-import sliders and heavy animation, remove unused packages
   - Fonts: Inter self-hosted with `next/font`, `display: swap`, latin subset only
   - Layout shift: reserve space for images, sliders and marquees
   - Animation cost: only `transform` and `opacity`, no heavy blur on large areas
   - Caching headers for static assets
4. Accessibility: contrast AA, alt text, labels, focus states, aria on menu, accordion and slider, 44 px touch targets.
5. SEO checks:
   - Unique `<title>` and meta description per page
   - Canonical URLs, OpenGraph and Twitter tags, OG image per page
   - `sitemap.xml` and `robots.txt`
   - JSON-LD: Organization, Service, FAQPage, BreadcrumbList validate without errors
   - One H1 per page, logical heading order
6. Link check: no 404s, no redirect chains.
7. Report before and after scores in a short table.

## Rules
- Do not remove required features to raise a score. Optimize them instead.
- Re-run `npm run build` after changes.
