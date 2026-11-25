# Easyclaims Billing: Project Rules

Read this file at the start of every session. It is short on purpose. Details live in the other docs:

- `SPEC.md`: pages, sections, routes, features
- `DESIGN.md`: design system, animations, banned "AI-look" elements
- `CONTENT.md`: tone, copy rules, services and specialties data
- `IMAGES.md`: stock image rules
- `SECURITY.md`: Cloudflare, D1, forms, headers
- `PLAN.md`: phases with checkboxes (update as you go)
- `PROMPTS.md`: prompts the owner will use (do not edit)

## Project
Premium, human, trustworthy multi-page website for **Easyclaims Billing**, a US medical billing company. Goal: a client opens it and thinks "this is a real premium agency site."

## Stack
- Next.js (App Router) + TypeScript, deployed to Cloudflare Workers via `@opennextjs/cloudflare`
- Cloudflare D1 + Drizzle ORM (migrations in `/drizzle`)
- Tailwind CSS with CSS-variable design tokens
- Motion (Framer Motion) + Lenis, Embla Carousel
- react-hook-form + zod (same schema client and server)
- lucide-react is the ONLY icon library
- Resend for email, Cloudflare Turnstile on all forms

## Non-negotiables
1. Font: **Figtree only** (replaced Inter on the owner's request), self-hosted via `next/font`.
2. Colors: only the palette tokens in `DESIGN.md`. No hardcoded hex in components.
3. Icons: lucide-react only. Never draw custom or AI-generated icons.
4. No AI-look effects: no rainbow or unusual gradients, glowing blobs, pulsing dots, decorative badges or tags, sparkle emojis, random shapes.
5. Glass effects only where listed in `DESIGN.md`, and always with accessible contrast.
6. Forms must never collect patient health information (PHI). Keep the visible notice.
7. Pages are data-driven (`/src/data`). Never copy-paste pages.
8. All copy is original. No lorem ipsum, no "coming soon". Do not copy anything from other websites.
9. Stock images are downloaded locally to `/public/images` (no hotlinking) and credited in `credits.md`.
10. Security rules in `SECURITY.md` apply to every API route.
11. Animate only `transform` and `opacity`. Respect `prefers-reduced-motion`.

## Folder structure
```
/src/app                 routes
/src/components/{layout,sections,ui,cards}
/src/data                services, specialties, faqs, testimonials, payers, ehrs, images
/src/lib                 db, validators, email, security, utils
/src/db                  schema, migrations
/public/images           hero, services, specialties, about, blog, team, process, testimonials, cta
/public/logos            payers, ehrs
/drizzle                 migrations
```

## Workflow
- Work one phase at a time from `PLAN.md`. Tick the checkboxes when done. Stop after each phase and report.
- Commit to git after every phase with a clear message.
- After each phase: run `npm run build`, fix all errors and warnings, take Playwright screenshots at 390, 768 and 1440 px and review them critically.
- Prefer Server Components. Add `"use client"` only where interaction needs it. Dynamic-import sliders and heavy animation.
- Keep code typed, small and reusable. Run ESLint and Prettier.

## Definition of done (every page)
- Responsive at 360, 768, 1280+ px with no overflow
- Unique SEO title and description, OpenGraph
- Keyboard accessible, visible focus, alt text on all images
- No console errors, no broken links
- Lighthouse mobile 95+ on performance, accessibility, best practices, SEO
