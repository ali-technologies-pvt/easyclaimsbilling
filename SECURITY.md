# SECURITY: Easyclaims Billing

Security is a high priority. Deployment target: **Cloudflare Workers + D1**.

## 1. Data and PHI
- Forms must **not** collect patient health information (PHI).
- Show near every form: "Please do not include patient information in this form."
- Collect only what is needed (name, email, phone, practice name, specialty, message).

## 2. D1 database (Drizzle ORM)
Tables:
- `contact_submissions`
- `demo_requests`
- `newsletter_subscribers`
- `rate_limits` (if needed)

Rules: migrations in `/drizzle`, parameterized queries only, no raw string SQL, timestamps on every row.

## 3. Every API route must
1. Accept only the expected HTTP method
2. Check the request `Origin` / `Host` on POST
3. Validate input with the shared **zod** schema
4. Verify the **Cloudflare Turnstile** token server-side
5. Check the honeypot field
6. Rate-limit per IP (Cloudflare rate limiting or D1/KV counter)
7. Sanitize and escape anything stored or rendered
8. Return generic error messages (no stack traces, no internals)
9. Send the notification email via Resend, and never block the user response on email failure

## 4. Security headers (middleware or `_headers`)
- Strict `Content-Security-Policy` (allow only self, Turnstile, and required font/image sources)
- `Strict-Transport-Security` (HSTS)
- `X-Content-Type-Options: nosniff`
- `frame-ancestors 'none'` / `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` (disable unused features)
- HTTPS only

## 5. Secrets
- No secrets in client code or the repo
- Use Wrangler secrets and environment variables
- Provide `.env.example` with names only
- `.gitignore` must exclude `.env*`, `.dev.vars`, `.wrangler`

## 6. Admin / leads view
Build one **only** if it is protected behind Cloudflare Access. Otherwise skip it.

## 7. Dependencies
Keep dependencies minimal and pinned. Run `npm audit` before delivery.

## 8. README must include a Cloudflare setup guide
D1 creation and bindings, running migrations, setting secrets, Turnstile keys, WAF and rate-limiting recommendations, Cloudflare Access for any admin route, custom domain and SSL, caching rules.
