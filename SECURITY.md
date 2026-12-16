# Security Policy & Architecture (`Spendometer_Client`)

## 1. What Is Protected

- **Zero Server-Side Financial Data:** All 10 calculators execute locally in the browser; no salary, loan, or fuel inputs are transmitted to any server.
- **No Admin Panel, Accounts, or Uploads:** Eliminates authentication, session-cookie hijacking, and file-upload attack surfaces.
- **Production Identity Guard (`src/lib/config/site-env.ts`):** `next build` fails intentionally if `NEXT_PUBLIC_SITE_URL`, `AUTHOR_NAME`, `AUTHOR_BIO`, or `CONTACT_PUBLIC_EMAIL` is unset in production.
- **XSS & Script-Injection Prevention:**
  - `<JsonLd />` escapes `<`, `>`, `&`, `\u2028`, and `\u2029` via `safeJsonLdStringify`.
  - `next-mdx-remote/rsc` compiles repo-local MDX files with `blockJS: true` and `blockDangerousJS: true`; outbound links restrict protocols to `http:` / `https:`.
  - No raw `dangerouslySetInnerHTML` on any user or external input.
- **Affiliate Link Hygiene (`src/lib/monetization/affiliate.ts`):** `<AffiliateBox />` rejects non-HTTP(S), placeholder, and government/regulatory domains and renders nothing unless a valid partner URL is configured.
- **Security Headers (`next.config.ts` & `public/_headers`):** Configures `Content-Security-Policy-Report-Only`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.
- **Single-Use Turnstile Reset:** Both `ContactForm` and `NewsletterForm` reset the Turnstile widget and clear token state after every submission attempt so expired/used tokens cannot lock retries.
- **Supply Chain Hygiene:** Minimal pinned dependencies in `package.json` + `npm run audit:deps` check.

## 2. What Is Not Covered Here

- **Server Validation, Rate Limiting & Database Security:** Enforced inside `Spendometer_Server` (Zod, NoSQL key stripping, Upstash Redis rate limiting, HMAC tokens, Turnstile server verify, Mongoose strict schemas).
- **Third-Party Ad/Widget Scripts:** Once Google AdSense and Cloudflare Turnstile are enabled, third-party scripts operate under their own domains and privacy terms.
- **Static Hosting Header Enforcement:** If deploying via `NEXT_OUTPUT_EXPORT=true` (`out/`), Next.js `headers()` do not execute at runtime; your CDN/host must serve `public/_headers` (Cloudflare Pages reads `public/_headers` natively).

## 3. Pre-Launch Security Checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `AUTHOR_NAME`, `AUTHOR_BIO`, and `CONTACT_PUBLIC_EMAIL` in Cloudflare Pages / Vercel **before** running the build.
- [ ] Verify `public/_headers` `connect-src` lists your exact production `Spendometer_Server` origin (remove any localhost origins).
- [ ] Verify `Spendometer_Server` `ALLOWED_ORIGIN` matches your exact production frontend `https://` origin.
- [ ] Run `npm run format:check`, `npm test`, `npm run typecheck`, `npm run lint`, `npm run audit:deps`, and `npm run build` (plus `NEXT_OUTPUT_EXPORT=true npm run build` if using Cloudflare Pages).
- [ ] Verify browser DevTools shows zero CSP violation reports across `/`, `/calculators/*`, `/blog/*`, and `/contact` (Turnstile), then promote `Content-Security-Policy-Report-Only` to `Content-Security-Policy`.
- [ ] Confirm `/ads.txt` only contains your verified Google AdSense Publisher ID once approved.
