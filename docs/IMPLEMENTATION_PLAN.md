# IMPLEMENTATION_PLAN.md — Triangle Heating & Cooling Phased Delivery Plan

## 1. Execution Model & Approval Gates

Development follows **6 strict sequential phases**. No phase may begin until the prior phase passes all tests/checks, documentation stays synchronized, and the user grants explicit approval at the phase gate.

---

## 2. Phase Breakdown

### Phase 1 — Discovery, Documentation, and Setup *(Current Phase)*
- **Objectives:** Audit repository and runtime environment; research HVAC UX, SEO, accessibility, and skills; separate verified `DATA.md` facts from unknowns; establish complete architecture, UX, design, and implementation documentation.
- **Scope:**
  - Read `PROMPT.md` and `DATA.md` completely.
  - Inspect workspace files, installed runtimes, browsers, and available agent skills/marketplace options.
  - Author `docs/RESEARCH.md`, `docs/UIUX.md`, `docs/DESIGN.md`, `docs/ARCHITECTURE.md`, and `docs/IMPLEMENTATION_PLAN.md`.
  - Verify all documents against `DATA.md` for zero fabricated claims.
- **Files Created:**
  - `docs/RESEARCH.md`
  - `docs/UIUX.md`
  - `docs/DESIGN.md`
  - `docs/ARCHITECTURE.md`
  - `docs/IMPLEMENTATION_PLAN.md`
- **Implementation Steps:**
  1. Audit workspace and host environment.
  2. Research HVAC UX, `HVACBusiness` schema rules, Gmail compose constraints, and Astro static architecture.
  3. Write all 5 Markdown documents and cross-check every fact against `DATA.md`.
  4. Report findings, missing business info, Node.js prerequisite, and Phase 2 scope; stop for approval.
- **Testing Requirements:** Cross-document consistency check against `DATA.md` (zero unverified claims, accurate NAP data, exact 20 service areas).
- **Acceptance Criteria:**
  - All 5 docs created and internally consistent.
  - Missing business items and missing Node.js runtime clearly reported.
  - Phase 2 has NOT started.

---

### Phase 2 — Core Foundation and Homepage
- **Objectives:** Establish the Node.js + Astro + TypeScript + Tailwind project foundation, design tokens, global shell (header, mobile nav, footer, mobile CTA bar), central business config, local HVAC visual assets, and complete Homepage.
- **Scope:**
  - Install Node.js LTS (`OpenJS.NodeJS.LTS` via `winget`, with user approval) and scaffold Astro + TypeScript + Tailwind CSS + Vitest + Playwright + `@axe-core/playwright`.
  - Create `.env.example`, `.gitignore`, `README.md`, `src/config/business.ts`, `src/data/*`, `src/styles/tokens.css`, `src/styles/global.css`.
  - Build core UI components (`BrandLogo`, `Button`, `SiteHeader`, `MobileActionBar`, `SiteFooter`, `SEOHead`, `HeroSection`, `ServiceCard`, `FeatureGrid`, `CTABanner`).
  - Generate/prepare local realistic HVAC photography assets in `src/assets/images/` (unless owner supplies photos).
  - Build Homepage (`/`) with Hero, Service Highlights, About Summary, Why Choose Us, Residential/Commercial Split, Service Area Preview, and Estimate CTA.
- **Files to Create/Modify:**
  - `package.json`, `astro.config.mjs`, `tsconfig.json`, `eslint.config.mjs`, `.env.example`, `.gitignore`, `README.md`
  - `src/styles/tokens.css`, `src/styles/global.css`
  - `src/config/business.ts`, `src/data/services.ts`, `src/data/serviceAreas.ts`, `src/data/navigation.ts`
  - `src/layouts/BaseLayout.astro`, `src/components/*.astro`, `src/scripts/mobileMenu.ts`
  - `src/pages/index.astro`, `src/assets/images/*`, `tests/unit/businessConfig.test.ts`
- **Implementation Steps:**
  1. Confirm Node.js LTS installation and initialize `npm` + Astro project.
  2. Configure design tokens, self-hosted fonts, and global accessibility styles (`focus-visible`, `prefers-reduced-motion`).
  3. Implement `src/config/business.ts` and data modules.
  4. Build layout shell, provisional `BrandLogo`, mobile drawer, sticky mobile bar, and Homepage sections.
  5. Run `astro check`, `npm run build`, `npm test`, and inspect Homepage in headless/live browser across all 5 breakpoint tiers (`320px`, `390px`, `768px`, `1280px`, `1600px`).
- **Testing Requirements:**
  - `astro check` and `eslint` pass with 0 errors.
  - `npm run build` produces static `dist/index.html` cleanly.
  - Unit test validates `business.ts` NAP values and 20-community list.
  - Visual & DOM check verifies zero horizontal overflow and keyboard menu open/close.
- **Acceptance Criteria:**
  - Clean build, zero console errors, responsive Homepage verified at mobile/tablet/laptop/desktop, no fabricated claims.

---

### Phase 3 — Service Pages and Service Areas
- **Objectives:** Build the dedicated service and local coverage pages with tailored SEO metadata, internal linking, breadcrumbs, and realistic category visuals.
- **Scope:**
  - Implement `/services` (all categories from `DATA.md` §4: Heating/Furnace, Air Conditioning, General HVAC, Commercial HVAC, Additional Equipment).
  - Implement `/residential` (homeowner heating, cooling, maintenance, thermostats, IAQ).
  - Implement `/commercial` (offices, retail, commercial buildings — installation, repair, maintenance, upgrades without implied SLAs).
  - Implement `/service-areas` (Milwaukee + 19 nearby communities with natural local SEO copy and Milwaukee address anchor).
- **Files to Create/Modify:**
  - `src/pages/services.astro`
  - `src/pages/residential.astro`
  - `src/pages/commercial.astro`
  - `src/pages/service-areas.astro`
  - `src/components/Breadcrumb.astro`, `src/components/ServiceAreaList.astro`
  - Update `docs/RESEARCH.md` with any newly generated image asset logs.
- **Implementation Steps:**
  1. Build `Breadcrumb.astro` and `ServiceAreaList.astro`.
  2. Implement the 4 content routes using `src/data/services.ts` and `src/data/serviceAreas.ts`.
  3. Add unique page titles, meta descriptions, internal cross-links (`?property=residential` / `?property=commercial` to `/contact`), and realistic imagery.
  4. Build and verify all routes, links, responsive layout, and factual boundaries.
- **Testing Requirements:**
  - `astro check`, `eslint`, `npm run build`.
  - Playwright route & link verification across `/services`, `/residential`, `/commercial`, `/service-areas` at `320px`, `768px`, `1440px`.
  - Verify exact 20 communities rendered and zero unapproved cities or claims.
- **Acceptance Criteria:**
  - All 4 routes build and render cleanly with zero broken links, zero overflow, and accurate `DATA.md` copy.

---

### Phase 4 — About, Contact, Privacy, and Gmail Handoff
- **Objectives:** Implement About Us, Contact / Request an Estimate, and Privacy Notice pages along with fully tested client-side validation and Gmail compose handoff.
- **Scope:**
  - Implement `/about` grounded strictly in `DATA.md` (no fabricated years, staff, or awards).
  - Implement `/contact` with phone CTA, street address, configurable hours notice, accessible estimate form, client-side validation, honeypot, duplicate guard, synchronous Gmail compose URL launch, `mailto:` fallback, clipboard copy, and unconfigured-email warning state.
  - Implement `/privacy` truthfully explaining client-side form handling and lack of server retention.
- **Files to Create/Modify:**
  - `src/pages/about.astro`, `src/pages/contact.astro`, `src/pages/privacy.astro`
  - `src/components/EstimateForm.astro`, `src/scripts/estimateForm.ts`, `src/utils/gmailCompose.ts`
  - `tests/unit/gmailCompose.test.ts`, `tests/e2e/estimateForm.spec.ts`
- **Implementation Steps:**
  1. Write pure `gmailCompose.ts` module (validation, subject/body formatter, `encodeURIComponent` builder, `1900`-char length guard, `mailto:` builder).
  2. Write comprehensive unit tests (`gmailCompose.test.ts`) for special characters (`&`, `?`, `#`, newlines), optional blank fields, URL length bounds, and honeypot rejection.
  3. Build `EstimateForm.astro`, `estimateForm.ts`, `/contact`, `/about`, and `/privacy`.
  4. Test with Playwright for validation errors, `aria-invalid`/`aria-live` announcements, synchronous `window.open` URL verification, popup-blocked/fallback UI, and unconfigured-email mode.
- **Testing Requirements:**
  - Unit tests pass for all encoding, validation, and length edge cases.
  - E2E tests verify required field errors, optional empty fields, `?property=commercial` query prefill, Gmail URL format (`https://mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...`), `mailto:` fallback, and unconfigured-email notice.
- **Acceptance Criteria:**
  - Form is 100% keyboard/screen-reader operable, never claims server delivery, and safely handles missing owner email config.

---

### Phase 5 — SEO, Accessibility, Performance, and Quality Hardening
- **Objectives:** Validate structured data, sitemap, robots.txt, WCAG 2.2 AA compliance, responsive integrity across all 5 breakpoints, and Core Web Vitals/performance characteristics.
- **Scope:**
  - Implement and verify `src/utils/schema.ts` (`HVACBusiness` JSON-LD using verified fields only).
  - Configure `@astrojs/sitemap` and `public/robots.txt`.
  - Run `@axe-core/playwright` across all 8 routes in desktop and mobile viewports.
  - Run responsive overflow and layout checks at `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1440px`, `1600px`.
  - Check bundle sizes, image dimensions/lazy-loading, heading hierarchy, and broken links.
- **Files to Create/Modify:**
  - `src/utils/schema.ts`, `public/robots.txt`, `public/favicon.svg`, `astro.config.mjs`
  - `tests/unit/schema.test.ts`, `tests/e2e/accessibility.spec.ts`, `tests/e2e/responsive.spec.ts`, `tests/e2e/navigation.spec.ts`
- **Implementation Steps:**
  1. Add `schema.ts` and integrate into `SEOHead.astro`.
  2. Run automated accessibility (`axe-core`), responsive, link, and schema tests.
  3. Inspect rendered site in live Chrome via `browser` subagent; fix every layout, contrast, or ARIA finding.
  4. Update docs if any architecture or design choices changed.
- **Testing Requirements:**
  - Zero critical/serious `axe-core` violations across all 8 routes.
  - Zero horizontal overflow at all 8 tested viewport widths.
  - JSON-LD parses cleanly and omits unverified fields (`email`, `openingHours`, `aggregateRating`, `geo`).
- **Acceptance Criteria:**
  - All automated unit, E2E, accessibility, and responsive checks pass after final edits.

---

### Phase 6 — Final Verification and Handoff
- **Objectives:** Execute clean build + full test suite verification, verify documentation and `README.md` completeness, and present the production handoff checklist without unauthorized deployment.
- **Scope:**
  - Clean `npm ci` / `npm run build` + full `vitest` + `playwright` suite run.
  - Final review of `README.md`, `.env.example`, and owner confirmation checklist (`PUBLIC_CONTACT_EMAIL`, `PUBLIC_SITE_URL`, `PUBLIC_BUSINESS_HOURS`, `PUBLIC_ESTIMATE_CTA_LABEL`, official logo asset).
- **Files to Create/Modify:**
  - Final polish to `README.md` and `docs/*` if needed.
- **Testing Requirements:** Full clean build (`npm run build`), `astro check`, `eslint`, `vitest run`, `playwright test` executed after final edit with 100% pass rate.
- **Acceptance Criteria:**
  - Complete evidence report delivered (executed commands, exact pass/fail counts, known limitations, deployment instructions, owner config items).

---

## 3. Master Test Matrix

| Category | Tooling | Coverage |
| :--- | :--- | :--- |
| **Static Types & Astro** | `npx astro check` | All `.astro` and `.ts` files |
| **Linting** | `npx eslint .` | Code style, unused vars, accessibility lint rules |
| **Unit Tests** | `vitest` | `businessConfig`, `gmailCompose` (encoding, length, validation), `schema` JSON-LD |
| **E2E Functional** | `@playwright/test` | Navigation, active states, mobile drawer focus trap, form submission + Gmail URL + fallback |
| **Responsive Layout** | `@playwright/test` | `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1440px`, `1600px` (`scrollWidth <= innerWidth`) |
| **Accessibility** | `@axe-core/playwright` + Keyboard E2E | WCAG 2.2 AA rules across all 8 pages, skip link, tab order, form alerts |
| **Visual / Live Browser** | Chrome / `browser` subagent | Rendered inspection of layout, imagery, contrast, and zero console errors |

---

## 4. Risk Register & Dependencies

| Risk / Blocker | Impact | Mitigation |
| :--- | :--- | :--- |
| **Node.js / npm not installed on host** | Blocks Phase 2 scaffolding & builds | Install `OpenJS.NodeJS.LTS` via `winget` at Phase 2 start (with user approval). |
| **Missing owner email address** | Estimate form cannot send to real inbox | Keep `PUBLIC_CONTACT_EMAIL` configurable; display transparent pre-launch notice when blank. |
| **Missing official logo & photo files** | Brand visual assets absent from repo | Use documented provisional triangle SVG fallback + realistic local generated HVAC images until owner supplies originals. |
| **Gmail compose URL length overflow** | `414 URI Too Large` on long messages | Limit message input (`800` chars), enforce `1900`-char URL guard, provide `mailto:` and clipboard copy fallback. |
