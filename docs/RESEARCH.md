# RESEARCH.md — Triangle Heating & Cooling Discovery & Technical Research

## 1. Purpose & Source-of-Truth Discipline

This document consolidates business analysis from `DATA.md`, repository and environment inspection findings, skill/tooling research, HVAC industry UX/SEO research, and asset/configuration gaps.

All facts are strictly separated into:
- **Verified Business Facts** (explicitly stated in `DATA.md`)
- **Unresolved / Owner Confirmation Required** (marked TBD or omitted in `DATA.md`)
- **Design & Engineering Decisions / Assumptions** (derived to support implementation without fabricating business claims)

---

## 2. Business Analysis (`DATA.md`)

### 2.1 Verified Business Facts
| Field | Verified Value | Source |
| :--- | :--- | :--- |
| **Business Name** | Triangle Heating & Cooling | `DATA.md` §2 |
| **Category** | Residential and commercial heating, ventilation, and air conditioning (HVAC) | `DATA.md` §2 |
| **Logo Tagline / Descriptor** | Residential Installation & Repair | `DATA.md` §2 |
| **Primary Location** | Milwaukee, Wisconsin, USA | `DATA.md` §2 |
| **Phone** | `414-336-2300` (`tel:+14143362300`) | `DATA.md` §3, §8 |
| **Street Address** | `3579 S Clement Ave, Milwaukee, WI 53207, USA` | `DATA.md` §3 |
| **Brand Tone** | Professional, reliable, clear, locally focused, customer-friendly | `DATA.md` §2 |
| **Palette Direction** | Navy blue, red, white, light blue | `DATA.md` §10 |
| **Logo Visual Motifs** | Triangular emblem with flame (heating) and snowflake (cooling) | `DATA.md` §2, §10 |
| **Contact Form Mechanism** | Client-side handoff opening prefilled Gmail compose (`mailto:` fallback; no backend storage/submission) | `DATA.md` §3, §11 |
| **Hero Headline Guidance** | "Reliable Heating & Cooling Services in Milwaukee, WI" | `DATA.md` §8 |
| **Hero Subheadline Guidance** | "Residential & Commercial HVAC Installation, Repair, and Maintenance" | `DATA.md` §8 |
| **Service Categories** | Heating/Furnace, Air Conditioning, General HVAC, Commercial HVAC, Additional Equipment (Boilers, Heat Pumps, Ductwork, Ventilation, Thermostats, Indoor Air Quality) | `DATA.md` §4 |
| **Service Areas (20 Communities)** | Milwaukee, Oak Creek, South Milwaukee, Cudahy, St. Francis, Franklin, Greenfield, Greendale, West Allis, Wauwatosa, Brookfield, New Berlin, Hales Corners, Glendale, Shorewood, Whitefish Bay, Menomonee Falls, Waukesha, Muskego, Mequon | `DATA.md` §6 |

### 2.2 Unknowns / Owner Confirmation Checklist (`DATA.md` §12)
These values **must not be invented** in copy, metadata, or structured data. They must remain configurable via environment/config or be omitted from public display until confirmed by the owner:

1. **Business recipient email** for the estimate/contact form (currently unconfirmed; must use a configurable placeholder in local dev and avoid claiming live delivery until configured).
2. **Confirmed business hours** (Monday–Saturday, 8:00 AM–6:00 PM is noted in `DATA.md` §3 as an *illustrative example only* — do not publish as verified hours unless confirmed/configured).
3. **Confirmed production domain** (`www.triangleheatingcooling.com` is only a suggestion in `DATA.md` §3 — must be configurable via env var).
4. **Whether estimates are free** (`DATA.md` §8 instructs preferring **"Request an Estimate"** until the owner confirms "Request a Free Estimate").
5. **Credentials & business claims** — NO certifications (e.g., NATE, EPA), license numbers, insurance claims, warranties, financing offers, 24/7 emergency claims, years in business, awards, review scores, testimonials, pricing, staff names, or social media links exist in `DATA.md`. All must be omitted.
6. **Original source graphic assets** — `DATA.md` §13 mentions a website content brief graphic and a logo/contact graphic, neither of which is present in the workspace files.
7. **Future backend/CRM integration** — Out of scope unless requested later; current behavior is Gmail compose handoff only.

### 2.3 Target Audiences & Conversion Goals
- **Audience A — Residential Homeowners (Milwaukee & nearby suburbs):** Seeking dependable furnace repair/replacement in Wisconsin winters, AC installation/tune-ups in summer, thermostats, indoor air quality, and straightforward ways to call or request an estimate.
- **Audience B — Commercial Property / Facility Managers & Small Business Owners:** Seeking HVAC installation, maintenance, repair, and system upgrades for offices, retail spaces, and commercial buildings without fabricated SLA or contract claims.
- **Primary Conversion Goal:** Immediate phone call via prominent, accessible `414-336-2300` (`tel:+14143362300`) CTAs across header, hero, section callouts, mobile quick-action bar, and footer.
- **Secondary Conversion Goal:** Qualified estimate requests via an accessible form that formats a clear summary and hands off to Gmail compose (with `mailto:` fallback and explicit client-side transparency).

---

## 3. Repository & Environment Audit

Conducted in `c:\Users\hp\Desktop\triangle` on Windows:

| Check | Result | Notes |
| :--- | :--- | :--- |
| **Existing workspace files** | `DATA.md`, `PROMPT.md` only | Greenfield project; no `package.json`, `src/`, `public/`, or image assets exist yet. |
| **Git repository** | Not initialized | `git status` reports not a git repository; `git` v2.56.1 and `gh` CLI are installed. |
| **Node.js / Package Managers** | **Not installed / not on PATH** | `node`, `npm`, `pnpm`, `yarn`, `bun`, `python`, `lighthouse` were not found. `winget` v1.29.380 is installed and `OpenJS.NodeJS.LTS` (v26.14.0) is available via `winget`. |
| **Browsers available** | Google Chrome, Mozilla Firefox | Chrome verified at `C:\Program Files\Google\Chrome\Application\chrome.exe`. |
| **Supplied visual assets** | Not present in workspace | Logo and content brief images referenced in `DATA.md` §13 are missing from the repo. |

### Action Needed Before Phase 2 Code Scaffolding
- **Node.js LTS installation:** Because `node` and `npm` are not currently installed on the host machine, Phase 2 begins by installing Node.js LTS (e.g., via `winget install OpenJS.NodeJS.LTS`) with user approval, or using a user-installed Node.js runtime.
- **Asset confirmation:** Request the official Triangle Heating & Cooling logo file if available; otherwise proceed with a clearly documented geometric triangle + flame/snowflake SVG emblem fallback and locally generated/sourced realistic HVAC photography.

---

## 4. Skills & Tooling Research

### 4.1 Environment Skills Checked
- Built-in Antigravity skills inspected in `C:\Users\hp\.gemini\antigravity\builtin\skills`: focused on platform/workspace tasks (`agy-customizations`, `antigravity-guide`, `automation`, `conversations`, `generative_ui`, `mcp-app-development`, `migrate-agent-settings`, `migrate-workflows`, `plugin`, `run-workflow`, `swarm_monitor`, `swarm_pane`, `ui-plugin-navigation`). None are domain-specific frontend/UI/SEO skills.
- Built-in subagents available in this environment: `research`, `browser` (Chrome DevTools live browser inspection & interaction), `image-generator` (for creating realistic local image assets if photos are not supplied).
- IDE extensions (`C:\Users\hp\.antigravity-ide\extensions\extensions.json`): empty `[]`.

### 4.2 Agent Marketplace Search Results
Searched the marketplace catalog for `frontend`, `ui ux`, `seo`, `accessibility`, `design`, `responsive`, `chrome`, `web`, `test`, `react`, `astro`, `tailwind`. Relevant plugins found (not installed by the agent, as marketplace installation is user-initiated):
- `antigravity-plugins-official/plugin/modern-web-guidance-plugin` — *Modern Web Guidance*: keeps coding agents up to date on modern web best practices.
- `antigravity-plugins-official/plugin/chrome-devtools-plugin` — *Chrome DevTools*: Chrome DevTools and Puppeteer debugging/performance automation.

### 4.3 Engineering Decision on Tooling
Because no external UI/SEO/a11y skills were pre-installed in the workspace, standards for UI/UX, WCAG 2.2 AA accessibility, responsive design, technical SEO, and Core Web Vitals are codified directly in `docs/UIUX.md`, `docs/DESIGN.md`, and `docs/ARCHITECTURE.md`, and will be enforced in Phase 2–6 using automated tooling (`eslint`, TypeScript strict checks, Vitest, Playwright, and `@axe-core/playwright`) plus live Chrome inspection via the `browser` subagent.

---

## 5. Industry UX, Technical SEO & Architecture Research

### 5.1 HVAC Website UX & Conversion Patterns
1. **Dual-Audience Separation:** Homeowners and commercial facility managers evaluate HVAC providers differently. Providing a clear top-level navigation and homepage split ("Residential HVAC" vs. "Commercial HVAC") reduces friction without inventing unverified corporate SLAs.
2. **Click-to-Call Prominence:** Users with broken heating or cooling equipment prioritize rapid phone contact. Placing `414-336-2300` in the header, hero CTA, footer, and an unobtrusive mobile action bar drives primary conversion while keeping forms clear for estimate inquiries.
3. **Honest Trust Signals:** Industry best practices often suggest star ratings, NATE/EPA badges, or "24/7 emergency" banners. Per `DATA.md` and `PROMPT.md`, **none of those are verified** for Triangle Heating & Cooling and must be excluded. Instead, trust is built through clarity, Milwaukee street address visibility, accurate 20-community service coverage, clean typography, realistic photography, and transparent form behavior.
4. **WCAG 2.2 AA Accessibility:** High-contrast text (≥ 4.5:1 normal, ≥ 3:1 large), ≥ 44×44px (ideally 48×48px) touch targets on mobile, persistent `<label>` elements on all inputs, full keyboard tabbing and visible focus indicators, and `prefers-reduced-motion` support.

### 5.2 Stack Selection: Astro Static Site vs. Next.js / SPA
- **Core Web Vitals & Minimal JS:** For a 7–8 page local service marketing site, **Astro (static output)** ships 0 KB of JavaScript by default for content pages, keeping LCP and INP fast on mobile networks compared to React SPA or Next.js client hydration overhead.
- **Native SEO:** Static HTML per route ensures every crawler (Googlebot and AI search crawlers) receives complete markup, meta tags, Open Graph tags, canonical URLs, and JSON-LD immediately, with built-in `@astrojs/sitemap` generation.
- **Scoped Interactivity:** Only interactive components (mobile navigation drawer, contact/estimate form validation + Gmail handoff) ship small, clean client-side TypeScript.

### 5.3 Local SEO & `HVACBusiness` Schema.org Rules
- **Specific Type:** Use `@type: "HVACBusiness"` (a specific subtype of `LocalBusiness` / `HomeAndConstructionBusiness`).
- **NAP Consistency & Visible Content Rule:** Only include properties visible on the page and verified in `DATA.md`:
  - `name`: `"Triangle Heating & Cooling"`
  - `telephone`: `"+1-414-336-2300"`
  - `address`: `3579 S Clement Ave, Milwaukee, WI 53207, US`
  - `areaServed`: the exact 20 communities listed in `DATA.md` §6
  - `url`: included only when `PUBLIC_SITE_URL` is configured
- **Strict Omissions:** Omit `email` (unless configured), `openingHoursSpecification` (unless confirmed/configured), `aggregateRating` (no verified reviews), `geo` (unless exact ≥ 5-decimal coordinates are verified), and `sameAs` (no verified social URLs).
- **Avoid Doorway Pages:** Do not generate 20 thin city pages; instead build a rich, helpful `/service-areas` page covering Milwaukee and the 19 listed nearby communities naturally.

### 5.4 Gmail Compose URL Constraints & Safeguards
- **URL Format (`PROMPT.md` §4):**
  `https://mail.google.com/mail/?view=cm&fs=1&to=RECIPIENT&su=SUBJECT&body=BODY`
- **Encoding & Length:** All parameter values must use `encodeURIComponent()`, with `%0A` for line breaks. To prevent `414 Request-URI Too Large` server errors across browsers/proxies, keep the full constructed URL safely under ~2,000 characters (we will enforce a safe threshold, e.g., 1,900 chars, with user-friendly message length limits and fallback copy/paste support).
- **Popup Blocker Avoidance:** Invoke `window.open(url, '_blank', 'noopener,noreferrer')` synchronously inside the form's `submit` event handler (never after an async `setTimeout` or `fetch`). Always display a fallback result panel containing a `mailto:` link, a "Copy Email Details" button, and an explicit note that the visitor must click **Send** inside Gmail/their email app.

### 5.5 Imagery & Logo Sourcing Strategy
- **Logo:** No supplied logo file is present in `c:\Users\hp\Desktop\triangle`. We built `<BrandLogo />` featuring a clean geometric triangle emblem with flame and snowflake motifs in navy, red, and light blue, paired with the "Triangle Heating & Cooling" wordmark and "Residential Installation & Repair" descriptor. It is marked in code as a provisional fallback SVG so swapping in the owner's official image file requires editing only one component/asset path.
- **Photography Asset Log (Local Assets in `src/assets/images/`):**
  No external hotlinked URLs are used; all assets are stored locally and optimized via Astro `<Image />`:
  1. `hero-hvac-tech.jpg` — **Public domain** (U.S. Air Force / DVIDS, Wikimedia Commons `File:HVAC_Airmen_provide_more_than_summer_comfort_150805-F-HB285-031.jpg`) — HVAC technician checking digital pressure gauges.
  2. `service-ac.jpg` — **Project-generated asset** (AI-generated photorealistic residential central AC condenser unit beside a brick-and-siding home, saved locally).
  3. `service-commercial.jpg` — **Public domain** (Wikimedia Commons `File:Rooftop_Packaged_Units.JPG`) — Commercial rooftop packaged HVAC units.
  4. `service-heatpump-hvac.jpg` — **Public domain** (NIST, Wikimedia Commons `File:HVAC.jpg`) — Outdoor HVAC condenser unit and disconnect installation.

---

## 6. Reference Sources (Research Links)

- Google Search Central — Local Business Structured Data (`LocalBusiness` / `HVACBusiness`): https://developers.google.com/search/docs/appearance/structured-data/local-business
- Schema.org — `HVACBusiness` specification: https://schema.org/HVACBusiness
- W3C WAI — Web Content Accessibility Guidelines (WCAG) 2.2: https://www.w3.org/TR/WCAG22/
- Astro Documentation — Static Site Generation & Image Optimization: https://docs.astro.build/
