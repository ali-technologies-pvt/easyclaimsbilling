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
- Mega menu featured card (`megaMenuFeatured` in `src/data/images.ts`) has no photo yet.

## Known temporary items
- `src/app/api/newsletter/route.ts` validates but does not store signups. Phase 6 replaces it with the full secure route.
- Header and footer link to pages built in later phases (services, specialties, about, blog, contact and so on). They show the default 404 until then.
