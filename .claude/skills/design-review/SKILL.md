---
name: design-review
description: Critical design-director review of the Easyclaims Billing site with screenshots at 390, 768 and 1440 px, then fix the weakest points. Use after the homepage is built, before client demos, or when the owner asks for a design review or polish.
---

# Design review

Act as a harsh senior design director preparing the site for a client presentation.

## Process
1. Start the dev server. Take fresh Playwright screenshots of the homepage and one service page at **390, 768 and 1440 px**.
2. Review against `DESIGN.md`. Score each area and list the **10 weakest points**:
   - Spacing rhythm and alignment to the grid
   - Typography hierarchy (Inter only, sizes, weights, line length)
   - Color usage (palette tokens only, contrast AA)
   - Image choice, cropping and consistency
   - Section flow (what / why / how / proof / next step)
   - Animation quality (smooth, purposeful, only transform and opacity)
   - Hover and focus states on everything clickable
   - Mobile menu, tablet layout, overflow
   - Copy clarity and CTA strength
3. Check the AI-look bans: no rainbow or unusual gradients, glowing blobs, pulsing dots, decorative badges or tags, sparkle emojis, random shapes, custom icons.
4. Fix all 10 points in code.
5. Take new screenshots and show before and after for the biggest changes.
6. Run `npm run build` to confirm nothing broke.

## Rules
- Do not add new decorative effects to "fix" things. Prefer removing clutter, increasing whitespace and tightening hierarchy.
- Never hardcode colors. Use tokens.
- Keep a short list of anything you could not fix and why.
