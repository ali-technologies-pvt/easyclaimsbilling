# PLAN: Easyclaims Billing

Work one phase at a time. Tick boxes as you complete them. Stop after each phase and report. Commit after each phase.

Verification after every phase:
- [x] `npm run build` passes with no errors or warnings
- [x] Playwright screenshots at 390 / 768 / 1440 px reviewed and issues fixed
- [x] No console errors, no broken links

## Phase 1: Foundation
- [x] Next.js + TypeScript + Tailwind project, ESLint, Prettier
- [x] Cloudflare adapter and Wrangler config, D1 binding
- [x] Design tokens from `DESIGN.md`, Inter via `next/font`
- [x] Base UI components (Button, SectionHeading, Container, etc.)
- [x] Header with glass effect, scroll behavior and progress line
- [x] Services mega menu (hover, keyboard, featured card) and mobile drawer
- [x] Footer with newsletter form
- [x] Lenis smooth scroll and route transitions

## Phase 2: Homepage
- [ ] Hero with stats
- [ ] Services overview grid
- [ ] Why Easyclaims Billing
- [ ] Specialties slider component
- [ ] Our process
- [ ] Top Insurance Payers We Work With (logo marquee)
- [ ] We Know the Ins and Outs of All Major EHRs/EMRs (logo marquee)
- [ ] Results band with counters
- [ ] Testimonials slider
- [ ] FAQ accordion
- [ ] Final CTA + contact form
- [ ] Design review pass (see `PROMPTS.md`)

## Phase 3: Services
- [ ] `/src/data/services.ts` with unique content for all 12 services
- [ ] `/services` listing page
- [ ] `/services/[slug]` template with every section from `SPEC.md`
- [ ] Per-page SEO and JSON-LD
- [ ] All 12 service pages verified

## Phase 4: Specialties
- [ ] `/src/data/specialties.ts` with all 55 entries and unique descriptions
- [ ] Reusable `SpecialtyCard`
- [ ] Slider on homepage and on every service page
- [ ] `/specialties` grid page with search

## Phase 5: Remaining pages
- [ ] About
- [ ] Contact
- [ ] Request Demo / Free Billing Analysis
- [ ] FAQs
- [ ] Blog listing, categories, post template, 4+ articles
- [ ] Privacy Policy, Terms, HIPAA notice
- [ ] Custom 404

## Phase 6: Backend and security
- [ ] D1 schema and migrations
- [ ] API routes (contact, demo, newsletter) following `SECURITY.md`
- [ ] Turnstile, honeypot, rate limiting
- [ ] Email notifications
- [ ] Security headers and CSP
- [ ] `.env.example`

## Phase 7: Polish and delivery
- [ ] Performance pass, Lighthouse 95+ (home + one service page)
- [ ] Accessibility pass (keyboard, contrast, aria)
- [ ] Responsive pass at all breakpoints
- [ ] Link check (no 404s)
- [ ] Favicon, app icons, OpenGraph images, sitemap, robots
- [ ] `credits.md` complete, "Images to replace" list in README
- [ ] README with setup, D1, deployment, how to change colors, logos, images and content
- [ ] `DEMO.md` with the best pages to show the client and in what order
