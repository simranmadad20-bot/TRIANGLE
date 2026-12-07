# Triangle Heating & Cooling Website

Responsive, accessible, SEO-oriented static website for **Triangle Heating & Cooling** (Milwaukee, WI).

## Tech Stack

- **Framework:** Astro (`output: 'static'`) + TypeScript (strict)
- **Styling:** Tailwind CSS v4 + CSS custom properties (`src/styles/tokens.css`)
- **Fonts:** Self-hosted `@fontsource-variable/plus-jakarta-sans` and `@fontsource-variable/inter`
- **Testing:** Vitest (unit) + Playwright & `@axe-core/playwright` (E2E, responsive breakpoints, WCAG 2.2 AA)

## Prerequisites

- **Node.js LTS** (`>= 20.x`) and **npm**

## Setup & Commands

```bash
# Install dependencies
npm install

# Configure environment variables (see .env.example)
cp .env.example .env

# Start local development server
npm run dev

# Type-check Astro & TypeScript
npm run check

# Run ESLint
npm run lint

# Run unit tests (Vitest)
npm test

# Build static production output to dist/
npm run build

# Run full static verification (check + lint + test + build)
npm run verify

# Run Playwright E2E, responsive, SEO, and accessibility tests against built preview
npm run test:e2e
```

## Environment Configuration (`.env`)

See [`.env.example`](.env.example). Unconfirmed business facts are intentionally omitted until configured:
- `PUBLIC_SITE_URL` — Confirmed production domain (e.g., `https://www.example.com`). Enables `<link rel="canonical">`, `url`/`@id` in `HVACBusiness` JSON-LD, `@astrojs/sitemap` (`/sitemap-index.xml`), and the `Sitemap:` entry in `/robots.txt`.
- `PUBLIC_CONTACT_EMAIL` — Destination inbox for the `/contact` estimate request form (Gmail compose & `mailto:` handoff). When left blank, the form displays an owner-configuration notice and does not claim online delivery.
- `PUBLIC_BUSINESS_HOURS` — Confirmed operating hours (omitted from header, footer, contact card, and JSON-LD until confirmed).
- `PUBLIC_ESTIMATE_CTA_LABEL` — Defaults to `"Request an Estimate"`. Update only if the owner confirms unconditional free estimates.

## Logo Replacement Note

No official logo image file was included in the initial repository. `src/components/BrandLogo.astro` renders a provisional geometric triangle SVG emblem (with flame and snowflake motifs) and `public/favicon.svg`. Replace those two files when the official brand logo asset is supplied.

## Deployment (Static Hosting)

1. Set the confirmed `PUBLIC_*` environment variables in your hosting provider (Cloudflare Pages, Netlify, Vercel, or any static host).
2. Run `npm run verify` and `npm run test:e2e`.
3. Build command: `npm run build`
4. Output directory: `dist`

## Project Documentation

- [`docs/RESEARCH.md`](docs/RESEARCH.md)
- [`docs/UIUX.md`](docs/UIUX.md)
- [`docs/DESIGN.md`](docs/DESIGN.md)
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md)
