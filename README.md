# Gold Rate Today

Single-page Next.js site for **live indicative gold rates in the UAE** — 24K, 22K, 21K and 18K in AED per gram, with SEO-focused content for Dubai and the Emirates.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Lucide React
- Recharts (lazy-loaded history chart, only when a history API key is configured)
- Server-side gold price fetch with shared 5-minute cache

## Features

- SSR HTML so Google can read prices without JavaScript
- Four purity cards + comparison table (gram, 10g, tola, ounce)
- Per-gram breakdown (1g / 5g / 8g / 10g)
- Auto refresh every 5 minutes via shared server cache
- Stale-data fallback (never fabricates prices)
- FAQ + informational SEO copy (cities, INR context, tola, coins)
- Sitemap, robots.txt, Open Graph, WebPage + FAQ JSON-LD

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000/](http://localhost:3000/).

`/gold-rate-today/` permanently redirects to `/`.

## Environment

| Variable | Purpose |
|----------|---------|
| `GOLD_API_PROVIDER` | `gold-api` (default) or `naif` |
| `GOLD_API_KEY` | Optional. Needed for gold-api history chart, or required for `naif` |
| `GOLD_REFRESH_INTERVAL_MINUTES` | Default `5` |
| `USD_AED_REFERENCE_RATE` | Default `3.6725` |
| `USD_INR_REFERENCE_RATE` | Fallback USD→INR when the live rate from open.er-api.com is unavailable |
| `NEXT_PUBLIC_SITE_URL` | Canonical / OG base URL (defaults to the Vercel production URL) |
| `NEXT_PUBLIC_SITE_NAME` | Default `Gold Rate Today` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console meta (optional) |

### Free live prices (recommended)

[gold-api.com](https://gold-api.com) `/price/XAU` needs **no API key**.

- Unit: USD per troy ounce
- Commercial display use: permitted per provider docs
- Cache at least 30s (this app caches ~5 minutes)
- History (`/history`) needs a free account key; without it the chart is hidden

### Optional Naif provider

Set `GOLD_API_PROVIDER=naif` and `GOLD_API_KEY` (or `NAIF_KEY`) to a Naif bearer token. Free Naif plans require on-page attribution and restrict redistribution — review their docs before production use.

## Conversion methodology

```
24K AED/g = USD/oz × USD_AED_RATE ÷ 31.1034768
22K = 24K × 22 ÷ 24
21K = 24K × 21 ÷ 24
18K = 24K × 18 ÷ 24
1 tola = 11.6638038 g
```

Prices are **indicative international conversions**, not official Dubai jewellery retail rates.

## Production

```bash
npm run build
npm start
```

Works on **Vercel**, **Cloudflare** (OpenNext / Node compatible), or **Hostinger** Node hosting.

1. Set `NEXT_PUBLIC_SITE_URL` to your real domain
2. Deploy
3. Add Search Console verification when ready
4. Optionally add `GOLD_API_KEY` to unlock the history chart

## Project structure

```
app/page.tsx           Landing page (SSR)
app/api/gold/          Cached live price JSON
app/api/gold/history/  Optional history JSON
components/            UI sections
lib/                   Conversion, cache, providers
```

## Security notes

- API keys stay server-side only
- Live and history responses share a server cache (default 5 minutes)
- Attribution links are allowlisted to known HTTPS hosts
- Client error messages are generic; details stay in server logs
- Cache file is schema-validated before use
- Security headers (CSP, frame deny, nosniff, referrer) are set in `next.config.ts`

## Notes

- English only in v1
- No accounts, calculators, ads, or trading features
- Day-over-day change uses a local Dubai-day baseline in `data/gold-cache.json`
- Keep `security-audit-skill-main/` out of production deploys
