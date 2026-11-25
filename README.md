# Easyclaims Billing website

Next.js (App Router) + TypeScript + Tailwind CSS 4, deployed to Cloudflare Workers with `@opennextjs/cloudflare`. Data lives in Cloudflare D1 (added in Phase 6).

## Run it locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
npm run typecheck
npm run format
```
Node 20 or newer. Copy `.env.example` to `.env.local` if you need to change the site URL.

## Cloudflare (preview and deploy)
```bash
npm run cf:preview   # builds with OpenNext and runs locally on Workers
npm run cf:deploy    # builds and deploys (run `npx wrangler login` first)
```
D1 is declared in `wrangler.jsonc` with a placeholder id. Create the real database with `npx wrangler d1 create easyclaims-billing-db` and paste its id there. The full setup guide (migrations, secrets, Turnstile, WAF, Access) is completed in Phase 6 and 7.

## Change things in one place
- **Colors**: the tokens at the top of `src/app/globals.css`. Nothing else contains hex values.
- **Logo**: files in `public/brand/` (`logo.png`, `logo-header.png`, `logo-icon.png`). Original is in `brand/logo-original.png`.
- **Company details, menus, footer links**: `src/data/site.ts`.
- **Services**: `src/data/services.ts`. **Images**: `src/data/images.ts`.

## Placeholders to replace before launch
- Phone `(000) 000-0000`, email `hello@example.com`, address and hours in `src/data/site.ts` (all marked `isPlaceholder`).
- Social links in `src/data/site.ts` point to each network's home page.
- Logo is a PNG made from the supplied artwork. Replace with an SVG when available.

## Images to replace
No photos have been added yet (stock sites were unreachable when this was built). Until a photo is set, each slot shows a clean tinted block or collapses so nothing looks broken. To add one: save the file in `public/images/<section>/` and set its `src` in `src/data/images.ts`.
- `homeHero`: the large hero photo (portrait, about 4:5). The glass stats card appears over it automatically.
- `homeWhy`, `homeResults`, `homeCta`, `megaMenuFeatured`
- `testimonialT1` to `testimonialT4`: portraits (initials show until then)
- Specialty thumbnails: add entries to `specialtyImages` (key = specialty slug)

## Sample content to replace
- Stats in `src/data/home.ts` and testimonials in `src/data/testimonials.ts` are samples (`isSample: true`).
- Payer and EHR logos in `public/logos/` are neutral placeholders. Swap in authorized logo files and update `src/data/payers.ts` and `src/data/ehrs.ts`.

## Known temporary items
- `src/app/api/newsletter/route.ts` and `src/app/api/contact/route.ts` validate but do not store or email anything. Phase 6 replaces it with the full secure route.
- Header and footer link to pages built in later phases (services, specialties, about, blog, contact and so on). They show the default 404 until then.
