---
name: add-data-page
description: Add or change a service, specialty or blog entry in the data-driven Easyclaims Billing site without copy-pasting pages. Use when adding a new service, specialty or blog post, or changing the page templates.
---

# Add a data-driven page

Services, specialties and blog posts come from `/src/data` and render through shared templates. Never create a separate hand-built page for one item.

## Add a service
1. Add an entry to `/src/data/services.ts` with: `slug`, `title`, `shortDescription`, `icon` (a lucide-react icon name), `heroImage` key (from `/src/data/images.ts`), `overview`, `features[6-8]`, `process[steps]`, `benefits`, `stats` (`isSample: true`), `whoItsFor`, `faqs[5-6]`, `relatedSlugs`, `seo { title, description }`.
2. Use the `write-content` skill for the copy and `stock-images` for the images.
3. The route `/services/[slug]` must pick it up through `generateStaticParams`. Confirm the page renders, the mega menu lists it, and the sitemap includes it.
4. Add JSON-LD (`Service`) and breadcrumb data through the template.

## Add a specialty
1. Add an entry to `/src/data/specialties.ts`: `slug`, `name`, 1 to 2 line unique `description`, `thumbnail` key.
2. It should appear automatically in the homepage slider, every service page slider and the `/specialties` grid (with search).

## Add a blog post
1. Add to `/src/data/blog.ts`: `slug`, `title`, `excerpt`, `category`, `date`, `readingTime`, `coverImage` key, `body`, `seo`.
2. Confirm listing, category filter and post template work.

## Verify
- `npm run build` passes (all static params generated)
- New page is responsive at 390, 768 and 1440 px
- No component edits were needed for content-only changes. If they were, refactor so the data file drives it.
