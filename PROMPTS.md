# PROMPTS (owner's copy-paste prompts for Claude Code)

## 0. Before you start
1. Put all `.md` files in the project folder.
2. Open `DESIGN.md` and fill in the palette hex codes.
3. Open a terminal in the folder, run `claude`.
4. Use plan mode (Shift+Tab) for the first prompt.

## 1. Kickoff prompt
```
Read CLAUDE.md, SPEC.md, DESIGN.md, CONTENT.md, IMAGES.md, SECURITY.md and PLAN.md fully. Your goal is a result that makes the client say "wow, this looks like a real premium agency site" the first time they open it.

Before writing code:
1. Confirm the palette in DESIGN.md is filled in. If not, ask me for the hex codes.
2. Initialize git. Commit after every completed phase with a clear message.
3. Work only through PLAN.md, phase by phase, ticking checkboxes as you finish.

Quality bar:
- The homepage hero must be striking within 3 seconds: large high-quality human photo, confident warm headline, one clear primary CTA, clean glass stats card, no clutter.
- Each section answers a client question in order: What do you do? Why you? How does it work? Is it safe and proven? What do I do next?
- Consistent spacing, alternating section backgrounds, one grid, consistent image ratios and radius.
- Premium details: hover states on everything clickable, focus states, button press feedback, image fade-in, counters, staggered reveals, friendly form success states.
- Copy that sells: outcome-driven headlines, short plain text, a CTA on every page.
- Finish details: favicon, OpenGraph images, branded 404, loading states.
- All AI-look bans in DESIGN.md apply.

Verify yourself after each phase: npm run build, Playwright screenshots at 390, 768 and 1440 px reviewed critically like a design director, link check, keyboard navigation, Lighthouse.

Start with Phase 1 only. Stop after Phase 1 with a short report (what was built, what you verified, what I should look at) and wait for me to say "continue".
```

## 2. Continue to the next phase
```
continue
```
If the context is getting full, run `/clear` first and then:
```
Read CLAUDE.md and PLAN.md. Continue with the next unfinished phase only. Stop after it and report.
```

## 3. Design review (after Phase 2 and again near the end)
```
Act as a harsh senior design director reviewing this site for a client presentation. Take fresh screenshots at 390, 768 and 1440 px of the homepage and one service page. List the 10 weakest points (spacing, typography, image choice, hierarchy, animation, copy, contrast), then fix all of them and show me before/after screenshots.
```

## 4. Content quality check
```
Review all written content against CONTENT.md. Find repeated sentences, generic filler, jargon without explanation and any unverifiable claims. Rewrite them. Make sure every service and specialty has unique copy.
```

## 5. Security audit (after Phase 6)
```
Audit the whole project against SECURITY.md. Check every API route for: method check, origin check, zod validation, Turnstile verification, honeypot, rate limiting, safe errors. Check headers and CSP, secrets handling and .gitignore. Fix everything and list what you changed.
```

## 6. Performance pass
```
Run Lighthouse (mobile) on the homepage and one service page. For every score under 95, find the cause and fix it (image sizes, unused JS, layout shift, fonts, animation cost). Report before and after scores.
```

## 7. Final client-demo polish
```
Do a final client-demo polish across the whole site: spacing consistency, image quality and cropping, copy quality, animation smoothness, mobile menu, form success states, 404, favicon, OG images and Lighthouse. Then write DEMO.md with the best pages to show the client and the order to show them in.
```

## 8. Swap content later
Replace images: edit `/src/data/images.ts` and drop files in `/public/images`.
Replace logos: put authorized logo files in `/public/logos/payers` and `/public/logos/ehrs`, then update `payers.ts` and `ehrs.ts`.
Replace stats and testimonials: edit `testimonials.ts` and set `isSample: false`.

## 9. Before showing the client
- Replace or clearly label sample testimonials, stats and placeholder logos.
- Check that no patient information is requested in any form.
- Have legal text (Privacy, Terms, HIPAA notice) reviewed before going live.
