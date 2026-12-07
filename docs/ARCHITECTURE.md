# ARCHITECTURE.md — Triangle Heating & Cooling Technical Architecture

## 1. Technology Stack & Justification

### Selected Stack
- **Framework:** **Astro 5.x** (Static Site Generation / `output: 'static'`)
- **Language:** **TypeScript** (`strict` mode)
- **Styling:** **Tailwind CSS v4** (via `@tailwindcss/vite`) layered over centralized CSS custom properties in `src/styles/tokens.css`
- **Icons & Fonts:** `lucide-astro` + self-hosted `@fontsource-variable/plus-jakarta-sans` & `@fontsource-variable/inter`
- **SEO Integrations:** `@astrojs/sitemap` + custom `SEOHead.astro` component + validated `HVACBusiness` JSON-LD
- **Testing & Quality:**
  - `vitest` (unit & integration tests for business config, form validation, Gmail URL encoding/length limits, and schema generation)
  - `@playwright/test` + `@axe-core/playwright` (E2E flows, 5-breakpoint responsive overflow checks, keyboard navigation, and WCAG 2.2 AA scans)
  - `eslint` + `astro check` (`@astrojs/check` + `typescript`)

### Justification
1. **Zero-JS Marketing Pages:** Content pages (`/`, `/services`, `/residential`, `/commercial`, `/service-areas`, `/about`, `/privacy`) compile to pure static HTML + CSS with zero framework hydration runtime, maximizing mobile Core Web Vitals (LCP and INP).
2. **Scoped Client TypeScript:** Interactive elements (accessible mobile menu drawer, `/contact` estimate form validation and Gmail compose handoff) use lightweight, zero-dependency TypeScript modules.
3. **Static Hosting Simplicity:** Outputs a portable `dist/` folder deployable to any static host (Cloudflare Pages, Netlify, Vercel, GitHub Pages, or traditional web hosting) without requiring a Node server in production.

---

## 2. Runtime Prerequisites & Environment Configuration

### Host Prerequisites
- **Node.js LTS** (`>= 20.x`; `OpenJS.NodeJS.LTS` v26.14.0 verified available via `winget`) and **npm** (note: currently absent from the Windows host PATH at Phase 1 audit; must be installed at the start of Phase 2).

### Environment Variables (`.env.example`)
All unresolved owner details are isolated in environment configuration (`PUBLIC_*` prefix for Astro static build exposure):

```ini
# Confirmed production site URL (leave blank in local dev; required before enabling canonical URLs & sitemap domain)
PUBLIC_SITE_URL=

# Business email recipient for Estimate Form Gmail/mailto handoff (REQUIRED from owner before live launch)
PUBLIC_CONTACT_EMAIL=

# Confirmed business hours (leave blank until owner confirms; illustrative brief hours are NOT auto-published)
PUBLIC_BUSINESS_HOURS=

# Estimate CTA wording override: default "Request an Estimate". Only set to "Request a Free Estimate" if owner confirms.
PUBLIC_ESTIMATE_CTA_LABEL=Request an Estimate
```

- **Safe Unconfigured Behavior:**
  - When `PUBLIC_CONTACT_EMAIL` is empty, `src/config/business.ts` sets `contactEmailConfigured: false`. The `/contact` form displays a clear configuration notice stating that live email delivery awaits the owner's email address (and never fabricates an `@triangleheatingcooling.com` inbox).
  - When `PUBLIC_SITE_URL` is empty, canonical `<link rel="canonical">` and `url` in JSON-LD fall back safely or omit unverified domain strings without claiming an unowned domain.
  - When `PUBLIC_BUSINESS_HOURS` is empty, operating hours are omitted from UI and `HVACBusiness` JSON-LD.

---

## 3. Planned Folder Structure

```text
c:\Users\hp\Desktop\triangle\
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DESIGN.md
│   ├── IMPLEMENTATION_PLAN.md
│   ├── RESEARCH.md
│   └── UIUX.md
├── public/
│   ├── robots.txt
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── images/            # Local optimized HVAC photography
│   ├── components/
│   │   ├── BrandLogo.astro    # Provisional triangle+flame+snowflake SVG fallback
│   │   ├── Breadcrumb.astro
│   │   ├── Button.astro
│   │   ├── CTABanner.astro
│   │   ├── EstimateForm.astro
│   │   ├── FeatureGrid.astro
│   │   ├── HeroSection.astro
│   │   ├── MobileActionBar.astro
│   │   ├── SEOHead.astro
│   │   ├── ServiceAreaList.astro
│   │   ├── ServiceCard.astro
│   │   ├── SiteFooter.astro
│   │   └── SiteHeader.astro
│   ├── config/
│   │   └── business.ts        # Single source of truth for verified facts & env config
│   ├── data/
│   │   ├── navigation.ts      # Header & footer nav links
│   │   ├── serviceAreas.ts    # Exact 20 communities from DATA.md
│   │   └── services.ts        # Heating, AC, General, Commercial, Additional Equipment
│   ├── layouts/
│   │   └── BaseLayout.astro   # HTML shell, skip-link, SEOHead, Header, Footer, MobileActionBar
│   ├── pages/
│   │   ├── index.astro        # / (Home)
│   │   ├── services.astro     # /services
│   │   ├── residential.astro  # /residential
│   │   ├── commercial.astro   # /commercial
│   │   ├── service-areas.astro# /service-areas
│   │   ├── about.astro        # /about
│   │   ├── contact.astro      # /contact
│   │   └── privacy.astro      # /privacy
│   ├── scripts/
│   │   ├── estimateForm.ts    # Client-side validation, rate/dup guard, Gmail launcher
│   │   └── mobileMenu.ts      # Accessible drawer toggle, focus trap, Esc close
│   ├── styles/
│   │   ├── global.css         # Tailwind entry, base resets, focus-visible, reduced-motion
│   │   └── tokens.css         # CSS custom properties from DESIGN.md
│   └── utils/
│       ├── gmailCompose.ts    # Pure functions: validation, body formatting, URL builder
│       └── schema.ts          # Pure function: builds verified HVACBusiness JSON-LD
├── tests/
│   ├── unit/
│   │   ├── businessConfig.test.ts
│   │   ├── gmailCompose.test.ts
│   │   └── schema.test.ts
│   └── e2e/
│       ├── navigation.spec.ts
│       ├── responsive.spec.ts
│       ├── estimateForm.spec.ts
│       └── accessibility.spec.ts
├── .env.example
├── .gitignore
├── astro.config.mjs
├── eslint.config.mjs
├── package.json
├── playwright.config.ts
├── README.md
├── tsconfig.json
└── vitest.config.ts
```

---

## 4. Data Boundaries & Centralization

- **`src/config/business.ts`:** Exports immutable verified business identity (`name`, `phoneDisplay`, `phoneHref`, `address`, `tagline`) plus sanitized env-driven settings (`contactEmail`, `contactEmailConfigured`, `siteUrl`, `businessHours`, `estimateCtaLabel`). Zero components may hardcode phone numbers, street addresses, or email recipients.
- **`src/data/services.ts`:** Typed catalog matching `DATA.md` §4 verbatim categories (Heating/Furnace, Air Conditioning, General HVAC, Commercial HVAC, Additional Equipment).
- **`src/data/serviceAreas.ts`:** Exact 20-item array from `DATA.md` §6 (`Milwaukee` + 19 nearby Wisconsin communities). Unit tests assert exact count and zero unapproved cities.

---

## 5. Estimate Form & Gmail Compose Handoff Architecture

### 5.1 Form Fields (`DATA.md` §11 & `PROMPT.md` §4)
| Field | Name | Required | Validation Rule |
| :--- | :--- | :--- | :--- |
| Full Name | `fullName` | Yes | Trimmed length `2–100` chars |
| Email Address | `email` | Yes | Valid email syntax check |
| Phone Number | `phone` | Yes | Normalized digit count `10–15` digits (US-friendly formatting accepted) |
| Property Type | `propertyType` | Yes | Radio/Select: `Residential` or `Commercial` (supports `?property=commercial` URL prefill) |
| Service Requested | `serviceType` | Yes | Select populated from `DATA.md` categories (Furnace, AC, System Install/Replace, Preventive Maintenance, Diagnostics/Repair, Commercial HVAC, Boiler/Heat Pump/Ductwork/Thermostat/IAQ, Other) |
| Preferred Contact Method | `preferredContact` | Yes | Radio/Select: `Phone`, `Email`, or `Either` |
| Preferred Date/Time | `preferredTime` | No | Optional free text (max `100` chars) |
| Service Address | `serviceAddress` | No | Optional text (max `160` chars) |
| Message / Details | `message` | Yes | Trimmed length `10–800` chars (prevents oversized URL overflow) |
| Honeypot (hidden) | `companyWebsite` | No (must stay blank) | Visually hidden `aria-hidden="true"` `tabindex="-1"` trap; if filled, abort silently |

### 5.2 Spam, Duplicate & URL-Length Protections
1. **Honeypot:** Rejects automated bots filling hidden `companyWebsite`.
2. **Cooldown & Duplicate Guard:** Tracks last prepared submission hash and timestamp in memory; blocks identical re-submissions within 10 seconds with a clear polite message.
3. **URL Builder (`src/utils/gmailCompose.ts`):**
   - Subject: `Estimate Request: <Service Type> (<Property Type>) - <Full Name>`
   - Body: Clean structured plain-text summary (Name, Phone, Email, Property Type, Service, Preferred Contact, Optional Time/Address, Message).
   - Uses `encodeURIComponent()` on `to`, `su`, `body`, constructing:
     `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${body}`
   - Checks `gmailUrl.length <= 1900` characters. If user input causes URL overflow, trims/summarizes the trailing note in the URL safely and places the complete untruncated text in the "Copy Message Details" fallback buffer.

### 5.3 Synchronous Open & Fallback Handling
- Inside the synchronous `submit` handler (so browser popup blockers treat it as user-initiated):
  1. Validate fields; if invalid, focus first invalid field and update `aria-live` error summary.
  2. Build `gmailUrl` and `mailtoUrl`.
  3. Call `window.open(gmailUrl, '_blank', 'noopener,noreferrer')` if `contactEmailConfigured` is true.
  4. Render the **Handoff Confirmation Panel** (`role="status"` / `tabindex="-1"` focused cleanly) containing:
     - Explicit disclosure: *"Gmail was opened with your estimate details prefilled. Please click **Send** in Gmail to deliver your request. No data was stored or transmitted by this website."*
     - Fallback **`Open in Default Email App (mailto:)`** link (`mailtoUrl`)
     - **`Copy Formatted Request`** button (uses `navigator.clipboard.writeText`)
     - Notice if popup window returned `null` (popup blocked) directing the user to click the direct Gmail link or `mailto:` button.

---

## 6. SEO & Structured Data Architecture

- **`SEOHead.astro`:** Renders unique `<title>`, `<meta name="description">`, `<link rel="canonical">` (when `PUBLIC_SITE_URL` is configured), Open Graph (`og:title`, `og:description`, `og:type`, `og:url`, `og:locale`), Twitter card tags, and JSON-LD `<script type="application/ld+json">`.
- **`src/utils/schema.ts`:** Emits `HVACBusiness` JSON-LD only with verified fields:
  - `@context`: `"https://schema.org"`
  - `@type`: `"HVACBusiness"`
  - `name`: `"Triangle Heating & Cooling"`
  - `telephone`: `"+1-414-336-2300"`
  - `address`: `{ "@type": "PostalAddress", "streetAddress": "3579 S Clement Ave", "addressLocality": "Milwaukee", "addressRegion": "WI", "postalCode": "53207", "addressCountry": "US" }`
  - `areaServed`: array of `{ "@type": "City", "name": "<Community>, WI" }` for the exact 20 communities in `DATA.md`
  - `url`: included only when `PUBLIC_SITE_URL` is configured
  - `openingHours`: included only when `PUBLIC_BUSINESS_HOURS` is configured
  - `email`: included only when `PUBLIC_CONTACT_EMAIL` is configured
  - **Never emits:** `aggregateRating`, `review`, `priceRange`, `geo` (unless verified), or `sameAs`.
- **Sitemap & Robots:** `@astrojs/sitemap` generates `/sitemap-index.xml` when `site` is configured; `public/robots.txt` allows crawling and points to sitemap when domain is set.
