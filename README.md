# Spendometer Client (`Spendometer_Client`)

Frontend application for **Spendometer** — a personal finance and automobile calculator suite with an MDX blog for Indian users (`₹` / Lakh / Crore formatting). Built with Next.js (App Router + TypeScript + Tailwind CSS).

All 10 calculators and the MDX blog run **100% client-side / statically** with zero database dependency. Contact form submissions and double opt-in newsletter signups connect over HTTPS to the standalone `Spendometer_Server` API via `NEXT_PUBLIC_API_BASE_URL`.

---

## Features

- **10 Client-Side Calculators:** Car Loan EMI, Bike Loan EMI, General Loan EMI, SIP (with optional Step-Up), Fixed Deposit (FD), Recurring Deposit (RD), Simple & Compound Interest, EV vs Petrol Total Cost Comparison, Car/Bike Running Cost (`₹/km`), and Fuel Cost & Trip Splitter.
- **MDX Blog (`content/blog/*.mdx`):** 3 India-focused guides with `remark-gfm` tables, reading time, `Article` JSON-LD, and bidirectional calculator links.
- **Static Export & Standard Next.js Ready:** Toggle `NEXT_OUTPUT_EXPORT=true` to generate static HTML/assets in `out/` (ideal for Cloudflare Pages) or keep `false` for Node/Vercel hosting.
- **SEO & Monetization:** Metadata API + per-page canonicals, `sitemap.xml`, `robots.txt`, `FAQPage`/`Article`/`BreadcrumbList`/`WebSite` JSON-LD, dynamic `/opengraph-image`, SVG favicon, `<AdSlot />` (CLS-safe), `<AffiliateBox />` (hidden unless real partner URLs are configured), and `public/ads.txt`.

---

## Local Development Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Set `NEXT_PUBLIC_API_BASE_URL=http://localhost:4000` in `.env.local` while running `Spendometer_Server` locally on port `4000`.

### Scripts

```bash
npm test            # Run Vitest unit tests (formulas, formatters, JSON-LD, MDX, config, affiliate)
npm run typecheck   # Generate Next route types & run tsc --noEmit
npm run lint        # Run ESLint
npm run format      # Format codebase with Prettier
npm run format:check
npm run build       # Standard Next.js production build
npm run audit:deps  # Check dependency vulnerabilities (run regularly before releases)
```

---

## Environment Variables

Copy `.env.example` to `.env.local` (never commit `.env.local`).

| Variable                               | Required?            | Purpose                                                                      |
| -------------------------------------- | -------------------- | ---------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                 | **Yes (prod build)** | Canonical base URL without trailing slash (e.g. `https://spendometer.in`)    |
| `AUTHOR_NAME`                          | **Yes (prod build)** | Author name displayed on `/about` (production build fails if missing)        |
| `AUTHOR_BIO`                           | **Yes (prod build)** | 1–2 sentence author background shown on `/about` (prod build fails if unset) |
| `CONTACT_PUBLIC_EMAIL`                 | **Yes (prod build)** | Public contact email on `/about` and `/contact` (prod build fails if unset)  |
| `NEXT_PUBLIC_API_BASE_URL`             | **Yes (forms)**      | Origin of `Spendometer_Server` (e.g. `https://api.spendometer.in`)           |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`       | **Yes (prod forms)** | Cloudflare Turnstile public site key (optional in local dev)                 |
| `NEXT_OUTPUT_EXPORT`                   | Optional             | Set `true` to enable `output: "export"` + `unoptimized` images (`out/`)      |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional             | Google Search Console HTML verification meta tag token                       |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID`        | Optional             | Google AdSense Publisher Client ID (`ca-pub-xxxxxxxxxxxxxxxx`)               |
| `NEXT_PUBLIC_AFFILIATE_*_URL`          | Optional             | Real partner URLs; `<AffiliateBox />` renders nothing until configured       |

---

## Deploying on Cloudflare Pages (Static Export)

1. Push `Spendometer_Client/` to its GitHub repository.
2. Create a new **Cloudflare Pages** project and connect the repo.
3. Configure build settings:
   - **Build command:** `NEXT_OUTPUT_EXPORT=true npm run build`
   - **Build output directory:** `out`
4. Set **all** required environment variables in **Settings -> Environment variables** **BEFORE** the first build:
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://spendometer.in`)
   - `NEXT_PUBLIC_API_BASE_URL` (e.g. `https://api.spendometer.in`)
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
   - `AUTHOR_NAME`, `AUTHOR_BIO`, `CONTACT_PUBLIC_EMAIL`
5. Update `public/_headers` so `connect-src` matches your real `Spendometer_Server` origin (`https://api.spendometer.in`) before deploying.

_(Alternatively, on **Vercel**, leave `NEXT_OUTPUT_EXPORT` unset/`false`, set the same env vars before building, and Vercel serves `next.config.ts` headers automatically.)_

---

## How to Add a Calculator or Blog Post

- **New Calculator:** Add pure math in `src/lib/calculators/<name>.ts` + tests in `tests/calculators/`, create a widget in `src/components/calculators/widgets/`, register it in `src/lib/calculators/registry.ts`, and wire it in `src/components/calculators/CalculatorRenderer.tsx`.
- **New Blog Post:** Add `content/blog/<slug>.mdx` with valid YAML frontmatter (`title`, `description`, `publishedAt`, `category`, `tags`, `author`, `relatedCalculators`), link calculators via `<CalculatorCta slug="..." />`, and run `npm test`.

---

## Connecting Custom Domain, Search Console, AdSense & Enforcing CSP

1. **Custom Domain:** Point your domain in Cloudflare Pages (**Custom domains**) and ensure `NEXT_PUBLIC_SITE_URL` matches `https://your-domain.com`.
2. **Google Search Console:** Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, and submit `https://your-domain.com/sitemap.xml`.
3. **Google AdSense & Switching CSP to Enforcing Mode:**
   - Set `NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxxxxxxxxxxxxxxx` and uncomment your Publisher ID in `public/ads.txt`.
   - In `next.config.ts` (and `public/_headers` for Cloudflare Pages), include:
     - `script-src`: `'self' 'unsafe-inline' https://challenges.cloudflare.com https://pagead2.googlesyndication.com https://partner.googleadservices.com https://tpc.googlesyndication.com https://www.googletagservices.com https://adservice.google.com https://adservice.google.co.in`
     - `connect-src`: `'self' <YOUR_API_BASE_URL> https://challenges.cloudflare.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://ep1.adtrafficquality.google`
     - `frame-src`: `'self' https://challenges.cloudflare.com https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com`
   - Test calculators, blog posts, Turnstile forms, and ads in DevTools with zero CSP report violations, then rename `Content-Security-Policy-Report-Only` to `Content-Security-Policy`.
