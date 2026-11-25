---
name: phase-check
description: Run the verification checklist after finishing a phase of PLAN.md (build, screenshots, links, accessibility). Use at the end of every phase before reporting to the owner.
---

# Phase check

Run this at the end of every phase from `PLAN.md`. Do not report a phase as done until every step passes.

## Steps
1. Run `npm run build`. Fix every error and warning.
2. Run `npm run lint` and fix issues.
3. Start the dev server. Use Playwright to screenshot the pages touched in this phase at **390, 768 and 1440 px** widths.
4. Review the screenshots critically like a design director. Check: alignment, spacing consistency, text contrast, image cropping, horizontal overflow, broken or janky animation, mobile menu behavior.
5. Click through every internal link added in this phase. No 404s.
6. Keyboard test: Tab through menus, accordions and sliders. Focus must be visible and logical.
7. Open the browser console. No errors or warnings.
8. Tick the finished checkboxes in `PLAN.md`.
9. Commit with a clear message, e.g. `feat: phase 2 homepage`.

## Report format (keep it short)
- What was built
- What was verified (build, screenshots, links, keyboard)
- Problems found and fixed
- What the owner should look at

Then stop and wait for the owner to say "continue".
