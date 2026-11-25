# HANDOFF: context from the planning chat

This file summarizes the planning conversation (done in claude.ai) so Claude Code can continue without it. Read it once at the start, together with `CLAUDE.md`.

## Owner
- Speaks Roman Urdu. **Reply to the owner in Roman Urdu**, but write all code, file names, commit messages and website content in English.
- Has a Claude Pro plan with Claude Code. Node.js and Git are installed.
- Will deploy on Cloudflare (Workers + D1). Will show the finished site to a client.

## Project
Premium, human, trustworthy website for **Easyclaims Billing** (US medical billing company). Goal: the client sees it and is impressed. Full details are in the docs below.

## Docs in this folder
`CLAUDE.md` (rules), `SPEC.md` (pages and features), `DESIGN.md` (design system), `CONTENT.md` (copy rules), `IMAGES.md` (stock images), `SECURITY.md` (Cloudflare, D1, forms), `PLAN.md` (7 phases), `PROMPTS.md` (owner's prompts). Skills are in `.claude/skills`: phase-check, design-review, stock-images, secure-form-api, write-content, perf-seo-audit, add-data-page.

## Decisions already made
- Next.js (App Router) + TypeScript + Tailwind, Cloudflare Workers via `@opennextjs/cloudflare`, D1 + Drizzle
- Motion + Lenis for animation, Embla for sliders, lucide-react as the only icon library
- Inter font only
- Mega menu for 12 services, separate `/services` page, one page per service
- 55 specialties shown as a slider on the homepage and on every service page, and as a searchable grid on `/specialties`
- Homepage must include "Top Insurance Payers We Work With" and "We Know the Ins and Outs of All Major EHRs/EMRs" logo sections (neutral placeholder logos for now)
- Glass effects on header, mega menu, stat cards and footer CTA
- No AI-look elements (no unusual gradients, glowing blobs, pulsing dots, decorative tags, sparkle emojis, custom icons)
- Stock images from Unsplash and Pexels, downloaded locally, used broadly in every section, credited in `credits.md`
- Claude writes all content itself. Stats and testimonials are sample data (`isSample: true`)
- Forms must not collect patient information

## Inspiration
The owner liked the structure and depth of a US medical billing agency site (advhealthcaresol.com): long homepage with services, stats, comparison table, process, EHR logos, testimonials, specialty grid. Use it only for structure ideas. **Do not copy its text, logo or images.**

## Status
- Nothing has been built yet. Phase 1 has not started.
- Owner has created the project folder and opened it in Claude Code.

## Open items to ask the owner about
1. **Color palette hex codes**: the owner mentioned palette images, but they were not visible in the planning chat. `DESIGN.md` still has blanks. Ask for the hex codes (or the images) before building the design tokens.
2. Real phone number, email, address and business hours for the header, footer and contact page (use clearly marked placeholders until provided)
3. Logo: use a simple SVG wordmark for now unless the owner provides one

## How to start
1. Confirm the palette in `DESIGN.md`. If blank, ask the owner.
2. Make a short plan from `PLAN.md`, then do **Phase 1 only**.
3. Use the `phase-check` skill at the end, commit, report briefly in Roman Urdu, and wait for the owner to say "continue".
