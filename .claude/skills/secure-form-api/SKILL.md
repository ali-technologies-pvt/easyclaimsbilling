---
name: secure-form-api
description: Build or audit a form API route on Cloudflare Workers with D1 (contact, demo request, newsletter) following SECURITY.md. Use whenever creating or changing a form, an API route, a D1 table or security headers.
---

# Secure form API route (Cloudflare + D1)

Follow `SECURITY.md`. Every form and API route must pass this checklist.

## Build order
1. **Schema**: define the zod schema once in `/src/lib/validators/` and share it between client and server.
2. **D1 table**: add or update the Drizzle schema in `/src/db/schema.ts` and generate a migration into `/drizzle`. Always include `id`, `created_at`. Use parameterized queries only through Drizzle.
3. **Route handler** in `/src/app/api/<name>/route.ts`:
   - Accept only the expected method (POST). Others return 405.
   - Check `Origin` / `Host` matches the site.
   - Parse JSON safely. Reject oversized bodies.
   - Validate with the shared zod schema.
   - Check the honeypot field (silently succeed for bots).
   - Verify the Turnstile token server-side.
   - Rate-limit per IP (Cloudflare rate limiting or D1/KV counter).
   - Insert into D1.
   - Send the notification email via Resend. Never block the user response on email failure.
   - Return generic messages (`{ ok: true }` or `{ ok: false, error: "Something went wrong. Please try again." }`). Never return stack traces or internals.
4. **Client form** (react-hook-form + zod resolver): inline validation, accessible labels and errors, loading state, friendly success message, Turnstile widget, honeypot input hidden from users and screen readers.
5. **Notice** near the form: "Please do not include patient information in this form."

## Never
- Collect PHI.
- Put secrets in client code or the repo. Use Wrangler secrets and `.env.example` (names only).
- Build raw SQL strings.
- Log full form contents or personal data.

## Headers (middleware or `_headers`)
Strict CSP (self, Turnstile, needed font and image sources), HSTS, `X-Content-Type-Options: nosniff`, `frame-ancestors 'none'`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.

## Verify
- Test valid, invalid, oversized, bot (honeypot) and rapid-repeat (rate limit) submissions.
- Run `npm run build`.
- Confirm `.gitignore` excludes `.env*`, `.dev.vars`, `.wrangler`.
