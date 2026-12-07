# UIUX.md — Triangle Heating & Cooling UX Strategy & Interaction Guidelines

## 1. UX Strategy & Conversion Goals

Triangle Heating & Cooling serves residential homeowners and commercial building operators across Milwaukee, WI, and 19 listed surrounding communities. The website must feel **dependable, local, clear, and easy to act on** under both urgent breakdown scenarios and planned replacement research.

### Primary Conversion Hierarchy
1. **Primary Action — Phone Call (`414-336-2300` / `tel:+14143362300`):** Always accessible in the top header, hero section, mid-page CTA bands, mobile sticky action bar, and footer.
2. **Secondary Action — Request an Estimate (`/contact`):** Accessible via "Request an Estimate" buttons across pages, leading to a structured, accessible estimate form with transparent Gmail compose handoff.
3. **Informational Discovery:** Clear navigation separating **Residential HVAC**, **Commercial HVAC**, **Our Services**, **Service Areas**, and **About Us** so different visitor types reach relevant information in 1 click.

> **Content Integrity Rule:** Never display unverified claims ("24/7 Emergency", "Free Estimate", "Licensed & Insured", "NATE Certified", "5-Star Rated", testimonials, or unconfirmed business hours). Use "Request an Estimate" until the owner confirms free estimates.

---

## 2. Sitemap & Route Architecture

| Route | Nav Label | Purpose |
| :--- | :--- | :--- |
| `/` | Home | Primary brand introduction, hero CTAs, service highlights, Residential vs. Commercial split, Why Choose Us, Service Areas preview, Estimate CTA |
| `/services` | Our Services | Comprehensive breakdown of Heating/Furnace, AC, General HVAC, Commercial HVAC, and Additional Equipment (Boilers, Heat Pumps, Ductwork, Ventilation, Thermostats, IAQ) |
| `/residential` | Residential HVAC | Homeowner-focused overview of heating, cooling, seasonal maintenance, and indoor comfort services |
| `/commercial` | Commercial HVAC | Business-focused overview for offices, retail, and commercial buildings (installation, repair, maintenance, upgrades) without fabricated SLAs |
| `/service-areas` | Service Areas | Milwaukee (`3579 S Clement Ave, Milwaukee, WI 53207`) and the exact 19 nearby communities listed in `DATA.md` |
| `/about` | About Us | Company positioning, Milwaukee local focus, residential/commercial commitment, and customer-first service philosophy |
| `/contact` | Contact Us | Phone CTA, street address, configurable hours slot (omitted/flagged if unconfirmed), and the validated Estimate Request Form with Gmail compose handoff |
| `/privacy` | Privacy Notice | Conservative, truthful disclosure explaining client-side form handling, Gmail handoff, and lack of server storage |

---

## 3. Core User Journeys

### Journey 1: Urgent Homeowner on Mobile (Broken Furnace / AC)
1. Lands on `/` or `/services` on mobile (`320–430px`).
2. Immediately sees headline, Milwaukee service positioning, and **Call Now: 414-336-2300** in the hero and persistent mobile quick-call bar.
3. Taps phone CTA -> initiates `tel:+14143362300` directly in 1 tap.

### Journey 2: Homeowner Planning Replacement or Seasonal Maintenance
1. Lands on `/` -> clicks **Residential HVAC** or **Our Services** to confirm Triangle handles furnaces, AC, heat pumps, boilers, thermostats, or ductwork.
2. Checks `/service-areas` to verify their community (e.g., Wauwatosa, Oak Creek, Brookfield) is covered.
3. Clicks **Request an Estimate** -> navigates to `/contact`, fills out name, email, phone, residential property type, service needed, and details -> submits to launch prefilled Gmail compose (or uses `mailto:` fallback).

### Journey 3: Commercial Facility / Retail Manager
1. Lands on `/` -> clicks **Commercial HVAC** in top nav or homepage split card.
2. Reviews commercial capabilities (commercial heating, commercial AC, troubleshooting/repair, system upgrades, maintenance for offices & retail).
3. Calls `414-336-2300` or navigates to `/contact` (or `/contact?property=commercial`) to preselect Commercial property type in the estimate form.

### Journey 4: Estimate Form Submission & Gmail Handoff
1. Visitor completes required fields (`Full Name`, `Email Address`, `Phone Number`, `Property Type`, `Service Needed`, `Message`) and optional fields (`Preferred Contact Method`, `Preferred Date/Time`, `Service Address`).
2. On submit:
   - Invalid fields show inline accessible errors, an `aria-live` summary, and focus moves to the first invalid control.
   - Valid submission checks honeypot and duplicate-submit cooldown, formats the subject and body, and synchronously calls `window.open(...)` to open `https://mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...`.
   - Page immediately renders a clear **Next Step Confirmation Panel**:
     - Explains: *"Your estimate details were prepared for Gmail. Please review and press **Send** in the Gmail window to deliver your message — this website does not automatically send or store form submissions."*
     - Provides a **`mailto:` fallback button**, a **Copy Message Details** button, and an **Edit Form** option in case a popup blocker intervened or the visitor uses Outlook/Apple Mail.
   - If the business email recipient has not yet been configured by the owner (`PUBLIC_CONTACT_EMAIL` is unset/placeholder), the form displays an upfront banner explaining that live email delivery awaits owner email configuration while preserving preview/testing clarity.

---

## 4. Layout Structure & Navigation Rules

### 4.1 Header & Navigation
- **Top Utility Strip (Desktop/Tablet):** Concise location note (`Serving Milwaukee, WI & Nearby Communities` + `3579 S Clement Ave, Milwaukee, WI 53207`). Never invent unconfirmed hours here.
- **Main Sticky Header (`72px–80px` height):**
  - Left: Triangle Heating & Cooling logo (`<a href="/">` with accessible name).
  - Center/Right: 6 concise top-level links: `Home`, `Services`, `Residential`, `Commercial`, `Service Areas`, `About`.
  - Far Right Primary Actions: Secondary/Outline link `Request an Estimate` (`/contact`) + High-contrast Red Phone CTA `414-336-2300` (`tel:+14143362300`).
- **Active State:** Current route indicated via `aria-current="page"`, bold weight, and distinct bottom indicator (not color alone).

### 4.2 Mobile Navigation & Reachable Phone CTA
- Below `1024px`, nav links collapse into a labeled hamburger menu button (`aria-expanded`, `aria-controls`, `aria-label="Open navigation menu"`).
- Opening the drawer traps keyboard focus inside the drawer, closes on `Escape` or backdrop click, and returns focus to the toggle button on close.
- **Mobile Phone CTA:** A compact bottom sticky bar (visible `< 768px`) with two balanced `>= 48px` tall actions: **Call 414-336-2300** and **Request Estimate**. Body gets bottom padding (`pb-20` on mobile) so the sticky bar **never** obscures footer links or form submit buttons.

### 4.3 Footer Architecture
- 4-column desktop grid (1-col mobile, 2-col tablet):
  1. **Brand & Positioning:** Logo, short Milwaukee residential & commercial summary.
  2. **Services:** Links to `/services`, `/residential`, `/commercial`.
  3. **Company & Coverage:** Links to `/service-areas`, `/about`, `/contact`, `/privacy`.
  4. **Contact Info:** Clickable phone `414-336-2300`, address `3579 S Clement Ave, Milwaukee, WI 53207`, and configurable hours/email status (only shown if confirmed/configured).
- Bottom copyright bar: `© [Current Year] Triangle Heating & Cooling. All rights reserved.`

---

## 5. Responsive Breakpoint Matrix

All layouts must be tested with **zero horizontal overflow** (`document.documentElement.scrollWidth <= window.innerWidth`) across:

| Tier | Width Range | Layout & Grid Behavior |
| :--- | :--- | :--- |
| **Small Mobile** | `320px – 375px` | Single-column stack, compact logo + menu toggle in header, stacked hero CTAs (`width: 100%`), sticky bottom Call/Estimate bar, 16px+ body text |
| **Typical Mobile** | `390px – 430px` | Single-column stack with generous `16px–20px` horizontal gutters, comfortable card spacing, full-width form inputs |
| **Tablet** | `768px` | 2-column card grids (service highlights, residential/commercial split, service area chips in 3 columns), 2-column footer |
| **Laptop** | `1024px – 1440px` | Full horizontal desktop nav bar, 2-column hero (text left, realistic HVAC visual right), 3-column service cards, 4-column footer |
| **Wide Desktop** | `1600px+` | Centered max-width container (`1280px` / `80rem`) with balanced outer whitespace; full-bleed background bands stay structured without stretching text lines past `65–72ch` |

---

## 6. Accessibility Requirements (WCAG 2.2 AA)

1. **Landmarks & Headings:** Every page includes `<header>`, `<nav>`, `<main id="main-content">`, `<footer>`, and a **Skip to main content** link as the first focusable element. Exactly one `<h1>` per page; no skipped heading levels (`h1 -> h2 -> h3`).
2. **Keyboard & Focus:** Every link, button, input, select, and drawer toggle is reachable via `Tab`/`Shift+Tab`, operates with `Enter`/`Space`, and renders a clear high-contrast `:focus-visible` ring (`>= 2px` solid outline with offset).
3. **Contrast:** Normal text `>= 4.5:1`, large text (`>= 18pt` or `14pt bold`) and UI controls/borders `>= 3:1`.
4. **Form Accessibility:**
   - Every input has an explicit `<label for="...">` (never placeholder-only).
   - Required fields marked both visually (`*` + legend) and programmatically (`required` / `aria-required="true"`).
   - Validation errors linked via `aria-describedby` and `aria-invalid="true"`, plus an accessible error summary region with `role="alert"` or `aria-live="polite"`.
5. **Images & Icons:**
   - Meaningful HVAC photos have concise, descriptive `alt` text (e.g., `"Technician inspecting a residential gas furnace"`).
   - Decorative icons and background flourishes use `aria-hidden="true"` or `alt=""`.
   - Icon-only buttons (e.g., mobile menu open/close) have explicit `aria-label`.
6. **Reduced Motion:** Respect `@media (prefers-reduced-motion: reduce)` by disabling smooth-scroll jumps and non-essential transforms/transitions.
7. **Non-Color Indicators:** Errors, active nav items, and form statuses always combine color with icons, text labels, or borders.

---

## 7. Visual Quality Criteria & Anti-Patterns

- **Do:** Clean white/ice-blue alternating section bands, crisp navy headings, purposeful red action buttons, realistic HVAC photography, clear card alignment, ample padding (`48px–80px` section vertical rhythm).
- **Avoid:** Garish multi-stop gradients, cartoon clip-art, unrequested floating chat widgets, auto-playing carousels, fabricated trust badges ("100% Satisfaction Guaranteed", "BBB A+", fake Google stars), or dense walls of SEO keyword text.
