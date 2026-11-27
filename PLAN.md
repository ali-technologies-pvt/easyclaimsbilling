# PLAN: Easyclaims Billing

Work one phase at a time. Tick boxes as you complete them. Stop after each phase and report. Commit after each phase.

Verification after every phase:

- [x] `npm run build` passes with no errors or warnings
- [x] Playwright screenshots at 390 / 768 / 1440 px reviewed and issues fixed
- [x] No console errors, no broken links

## Phase 1: Foundation

- [x] Next.js + TypeScript + Tailwind project, ESLint, Prettier
- [x] Cloudflare adapter and Wrangler config, D1 binding
- [x] Design tokens from `DESIGN.md`, Figtree via `next/font` (was Inter)
- [x] Base UI components (Button, SectionHeading, Container, etc.)
- [x] Header with glass effect, scroll behavior and progress line
- [x] Services mega menu (hover, keyboard, featured card) and mobile drawer
- [x] Footer with newsletter form
- [x] Lenis smooth scroll and route transitions

## Phase 2: Homepage

- [x] Hero with stats
- [x] Services overview grid
- [x] Why Easyclaims Billing
- [x] Specialties slider component
- [x] Our process
- [x] Top Insurance Payers We Work With (logo marquee)
- [x] We Know the Ins and Outs of All Major EHRs/EMRs (logo marquee)
- [x] Results band with counters
- [x] Testimonials slider
- [x] FAQ accordion
- [x] Final CTA + contact form
- [x] Design review pass (see `PROMPTS.md`)

## Phase 3: Services

- [x] `/src/data/services.ts` with unique content for all 12 services
- [x] `/services` listing page
- [x] `/services/[slug]` template with every section from `SPEC.md`
- [x] Per-page SEO and JSON-LD
- [x] All 12 service pages verified

## Phase 4: Specialties

- [x] `/src/data/specialties.ts` with all 55 entries and unique descriptions (done in Phase 2)
- [x] Reusable `SpecialtyCard` (done in Phase 2)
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

- [ ] Performance pass, Lighthouse 95+ (home + one service page). Now 90 on both (a11y, SEO, best practices 100); LazyMotion refactor would close the gap
- [x] Accessibility pass (keyboard, contrast, aria)
- [x] Responsive pass at all breakpoints
- [x] Link check (no 404s)
- [x] Favicon, app icons, OpenGraph images, sitemap, robots
- [x] `credits.md` complete, "Images to replace" list in README
- [x] README with setup, D1, deployment, how to change colors, logos, images and content
- [x] `DEMO.md` with the best pages to show the client and in what order

## Phase 8: Admin app (PWA)

- [x] Every form submission saved in D1 with a status (new, contacted, closed) and private notes
- [x] `/admin` installable PWA: overview, leads, lead detail, live visitors, subscribers, settings
- [x] Sign-in with Cloudflare Access, token checked again in the app, closed by default in production
- [x] Anonymous live visitor tracking (no cookies, no IP stored) and the pages a lead viewed before writing
- [x] Phone push alerts for new leads and subscribers, optional new visitor alerts, email alerts kept
- [x] CSV export for leads and subscribers
- [ ] Cloudflare Access application created and ACCESS_TEAM_DOMAIN and ACCESS_AUD set (owner)
- [ ] `scripts\setup-admin.ps1` run once to create push keys (owner)
