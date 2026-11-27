# Easyclaims Billing website

Next.js (App Router) + TypeScript + Tailwind CSS 4, deployed to Cloudflare Workers with `@opennextjs/cloudflare`. Form data lives in Cloudflare D1.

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

## Cloudflare setup (step by step)

Fastest way on Windows: log in with `npx wrangler login`, then run `powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1`. It does steps 2 to 8 below and asks for the values it needs. The manual steps follow.

Run these once, in order. Replace the example names if you use different ones.

1. **Log in**: `npx wrangler login`
2. **Create the database**: `npx wrangler d1 create easyclaims-billing-db`. Copy the `database_id` it prints into `wrangler.jsonc` (binding stays `DB`).
3. **Create the tables**: `npx wrangler d1 migrations apply easyclaims-billing-db --remote` (use `--local` for local testing). Migrations live in `/drizzle`. After changing `src/db/schema.ts`, run `npx drizzle-kit generate` and apply again.
4. **Turnstile**: in the Cloudflare dashboard open Turnstile, add a widget for your domain, and copy the two keys.
   - Site key: set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in the build environment (it is public and baked in at build time).
   - Secret key: `npx wrangler secret put TURNSTILE_SECRET_KEY`
5. **Email (Resend)**: verify your sending domain at resend.com, then set secrets:
   `npx wrangler secret put RESEND_API_KEY`, `EMAIL_FROM` and `NOTIFY_EMAIL_TO` (the inbox that receives form messages). Forms still save to D1 if email fails.
6. **Site URL**: set `NEXT_PUBLIC_SITE_URL` (for example `https://www.yourdomain.com`) before building. It is used at build time for canonical links, sitemap and social images.
7. **Deploy**: `npm run cf:deploy`
8. **Custom domain and SSL**: Workers & Pages, your worker, Settings, Domains & Routes, Add custom domain. SSL/TLS mode: Full (strict). Turn on Always Use HTTPS and Automatic HTTPS Rewrites.

Preview locally on the Workers runtime with `npm run cf:preview`. For local secrets, copy `.env.example` to `.dev.vars`. Without a Turnstile secret, forms skip the check locally only; in production a missing or failed check blocks the submission.

### Recommended Cloudflare settings

- **Rate limiting (WAF)**: add a rule for `POST /api/*`, for example 10 requests per minute per IP, action Block. The app also limits to 5 submissions per 10 minutes per IP per form.
- **WAF**: enable the Cloudflare Managed Ruleset and Bot Fight Mode.
- **Caching**: `/images/*` already sends long-lived cache headers. Add a Cache Rule to cache static assets (`/_next/static/*`, `/images/*`, `/logos/*`) with Edge TTL of 1 month.
- **Cloudflare Access**: if you share a staging URL with the client, protect it with Zero Trust, Access, Applications, so only invited emails can open it.
- **Form data**: submissions are in D1 tables `contact_submissions`, `demo_requests`, `newsletter_subscribers`. View them with `npx wrangler d1 execute easyclaims-billing-db --remote --command "SELECT * FROM contact_submissions ORDER BY id DESC LIMIT 20"`. Never ask visitors for patient health information; the forms show a notice about this.
- **Before every delivery**: run `npm audit` and fix high or critical issues.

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

Photos in `public/images` are stock or owner supplied (see `credits.md`). Confirm licenses before launch. Slots without a photo show a clean tinted block. To add or swap one: save the file in `public/images/<section>/` and set its `src` in `src/data/images.ts`.

- `homeHero`: the large hero photo (portrait, about 4:5). The glass stats card appears over it automatically.
- `homeWhy`, `homeResults`, `homeCta`, `megaMenuFeatured`
- `testimonialT1` to `testimonialT4`: portraits (initials show until then)
- Specialty thumbnails: add entries to `specialtyImages` (key = specialty slug)

## Sample content to replace

- Stats in `src/data/home.ts` and testimonials in `src/data/testimonials.ts` are samples (`isSample: true`).
- Payer and EHR logos in `public/logos/` are neutral placeholders. Swap in authorized logo files and update `src/data/payers.ts` and `src/data/ehrs.ts`.

## Known temporary items

- Legal pages (`src/data/legal.ts`) are placeholder text. Have a lawyer review them before launch.
- Blog posts in `src/data/blog.ts` are original starter articles; edit or replace as needed.
