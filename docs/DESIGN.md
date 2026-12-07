# DESIGN.md — Triangle Heating & Cooling Design System

> **Note on Brand Tokens:** Exact hex codes were not provided in `DATA.md` (which specifies **navy blue, red, white, and light blue**). All hex values below are proposed, WCAG AA contrast-verified design system choices created for this project—not official brand styleguide specifications—and are centralized as CSS custom properties for effortless adjustment if the owner supplies brand hex values later.

---

## 1. Color Palette & Design Tokens

### 1.1 Brand & Surface Tokens
| Token | Hex | Role | Contrast Notes |
| :--- | :--- | :--- | :--- |
| `--color-navy-950` | `#0A1E36` | Deep footer background, dark hero accents | `#FFFFFF` on `#0A1E36` = **16.5:1** (AAA) |
| `--color-navy-900` | `#0F2D52` | Primary headings, primary brand navy, secondary CTA buttons | `#FFFFFF` on `#0F2D52` = **13.4:1** (AAA) |
| `--color-navy-800` | `#163F70` | Secondary CTA hover, dark card headers | `#FFFFFF` on `#163F70` = **10.2:1** (AAA) |
| `--color-red-600` | `#C81E2B` | Primary CTA buttons (Call Now / Estimate), heating accent | `#FFFFFF` on `#C81E2B` = **5.5:1** (AA) |
| `--color-red-700` | `#A51621` | Primary CTA hover/active state | `#FFFFFF` on `#A51621` = **7.1:1** (AA/AAA) |
| `--color-ice-50` | `#F2F7FC` | Alternating light-blue section background | `#0F2D52` on `#F2F7FC` = **12.5:1** (AAA) |
| `--color-ice-100` | `#E1EEFA` | Card icon badge fill, subtle highlight container | `#0F2D52` on `#E1EEFA` = **11.5:1** (AAA) |
| `--color-ice-200` | `#C3DDF5` | Soft borders, dividers on light-blue panels | Non-text UI border |
| `--color-ice-600` | `#1D6FA5` | Cooling accent icon/badge text on white/ice-50 | `#1D6FA5` on `#FFFFFF` = **5.3:1** (AA) |
| `--color-white` | `#FFFFFF` | Primary page background, card surface | Base surface |
| `--color-slate-900` | `#131F2E` | Primary body copy | `#131F2E` on `#FFFFFF` = **16.4:1** (AAA) |
| `--color-slate-600` | `#475569` | Secondary body copy, captions, labels | `#475569` on `#FFFFFF` = **7.5:1** (AAA) |
| `--color-slate-300` | `#CBD5E1` | Default form input borders, subtle card borders | Meets 3:1 UI boundary when paired with `#64748B` focus/active |
| `--color-slate-500` | `#64748B` | Input border default (ensures ≥ 3:1 against `#FFFFFF` = **4.7:1**) | Used for interactive control outlines |

### 1.2 Semantic Status Tokens
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-success-bg` | `#ECFDF5` | Confirmation panel background (Gmail handoff ready) |
| `--color-success-text` | `#065F46` | Confirmation heading/text (`>= 7:1` on `#ECFDF5`) |
| `--color-warning-bg` | `#FFFBEB` | Configuration notice (e.g., unconfigured recipient email notice) |
| `--color-warning-text` | `#92400E` | Warning text (`>= 6.5:1` on `#FFFBEB`) |
| `--color-error-bg` | `#FEF2F2` | Error summary alert background |
| `--color-error-text` | `#991B1B` | Field error text & border (`>= 7.5:1` on `#FEF2F2`) |
| `--color-focus-ring` | `#0F2D52` / `#2563EB` | `2px solid` outline with `2px` offset (`--focus-ring-light` `#93C5FD` on dark surfaces) |

---

## 2. Typography System

- **Heading Font:** `'Plus Jakarta Sans'`, fallback `system-ui, -apple-system, 'Segoe UI', sans-serif` (clean geometric confidence for HVAC engineering).
- **Body Font:** `'Inter'`, fallback `system-ui, -apple-system, 'Segoe UI', sans-serif` (high legibility at 16px and in form inputs).
- **Loading Strategy:** Self-hosted via `@fontsource-variable/plus-jakarta-sans` and `@fontsource-variable/inter` (or `@fontsource` woff2 weights `400, 500, 600, 700`) with `font-display: swap` to eliminate external Google Fonts network latency and prevent CLS.

### Fluid Type Scale
| Role | Token | Size (`clamp`) | Line Height | Weight |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Hero H1** | `--text-display` | `clamp(2rem, 3.6vw + 1rem, 3.25rem)` (32px–52px) | `1.12` | `700` |
| **Page H1 (Inner pages)** | `--text-h1` | `clamp(1.875rem, 2.5vw + 1rem, 2.75rem)` (30px–44px) | `1.15` | `700` |
| **Section H2** | `--text-h2` | `clamp(1.5rem, 1.8vw + 0.9rem, 2.125rem)` (24px–34px) | `1.2` | `700` |
| **Card / Group H3** | `--text-h3` | `clamp(1.1875rem, 0.8vw + 0.95rem, 1.375rem)` (19px–22px) | `1.3` | `600` |
| **Body Large (Lead)** | `--text-lead` | `1.125rem` (18px) | `1.6` | `400` |
| **Body Default** | `--text-base` | `1rem` (16px) | `1.65` | `400` |
| **Small / Meta / Label** | `--text-sm` | `0.875rem` (14px) | `1.5` | `500` |

- Maximum prose line length: `65ch` (`max-w-prose`) to preserve readability on wide 1600px+ screens.

---

## 3. Spacing, Grid & Radii

- **Container Max Width:** `1280px` (`80rem`), horizontal padding `1rem` (16px) on mobile, `1.5rem` (24px) on tablet, `2rem` (32px) on laptop/desktop.
- **Section Vertical Rhythm:**
  - Mobile: `48px` (`3rem`) top/bottom
  - Tablet: `64px` (`4rem`) top/bottom
  - Desktop: `80px` (`5rem`) top/bottom
- **Grid Breakpoints:**
  - `sm`: `480px`
  - `md`: `768px` (Tablet)
  - `lg`: `1024px` (Laptop / Desktop nav threshold)
  - `xl`: `1280px` (Standard Desktop)
  - `2xl`: `1536px` (Wide Desktop)
- **Border Radii:**
  - Buttons & inputs: `8px` (`0.5rem`)
  - Cards & panels: `12px` (`0.75rem`)
  - Pills / service-area chips: `9999px` (or `8px` structured chips)
- **Elevation / Shadows:** Subtle crisp shadows only (`0 1px 3px rgba(15, 45, 82, 0.08)`, `0 8px 24px -4px rgba(15, 45, 82, 0.10)`); rely primarily on clean borders (`1px solid #E2E8F0`) and surface contrast (`#FFFFFF` vs. `#F2F7FC`).

---

## 4. Component Inventory & Specifications

| Component | Purpose & Variants |
| :--- | :--- |
| `BrandLogo.astro` | Provisional geometric SVG triangle emblem (flame + snowflake in navy, red, light blue) + wordmark ("Triangle Heating & Cooling", optional "Residential Installation & Repair" sublabel). Easy single-file swap when official logo image is supplied. |
| `SiteHeader.astro` | Sticky top bar with utility address strip (`3579 S Clement Ave, Milwaukee, WI 53207`), desktop nav links, Estimate CTA, Phone CTA, and accessible mobile menu drawer button. |
| `MobileActionBar.astro` | Fixed bottom quick-action bar on `< 768px` screens with `Call 414-336-2300` and `Request Estimate` (`min-height: 48px` tap targets). |
| `Button.astro` | Variants: `primary` (Red `#C81E2B` bg, white text), `secondary` (Navy `#0F2D52` bg, white text), `outline` (White bg, Navy border/text), `ghost-light` (for dark navy bands). Minimum height `44px` (`48px` on mobile CTAs). |
| `HeroSection.astro` | Asymmetric 2-column split on desktop (left: H1, supporting copy, dual CTAs, Milwaukee coverage note; right: high-res local HVAC photo with subtle frame). Stacks cleanly on mobile. |
| `ServiceCard.astro` | Image (`4:3`) or SVG icon header, H3 title, concise 2–3 line description, optional bullet summary, and accessible link/CTA. |
| `FeatureGrid.astro` | Clean icon-left or icon-top value proposition cards for "Why Choose Triangle Heating & Cooling" (using strictly verified themes from `DATA.md`). |
| `ServiceAreaList.astro` | Accessible multi-column list/grid of Milwaukee + 19 nearby communities with clear local framing and no doorway links. |
| `Breadcrumb.astro` | Semantic `<nav aria-label="Breadcrumb">` with `<ol>` on inner pages (`Home / Services`, etc.). |
| `CTABanner.astro` | Full-width Navy `#0F2D52` band with prominent white heading, phone link (`414-336-2300`), and "Request an Estimate" button. |
| `EstimateForm.astro` + `estimateForm.ts` | Accessible contact/estimate form with client-side validation, honeypot, duplicate guard, Gmail compose launcher, `mailto:` fallback, copy-to-clipboard, and transparent status panel. |
| `SiteFooter.astro` | Dark navy (`#0A1E36`) 4-column footer with NAP details, page links, and configurable hours/email status. |

---

## 5. Iconography & Imagery Rules

- **Icon System:** `lucide-astro` (or typed inline SVG icon wrappers with `aria-hidden="true"` and explicit `width`/`height`) for consistent `1.75px` stroke weight across heating (flame), cooling (snowflake), wrench/tools, building/commercial, home/residential, phone, map pin, and shield/checkmarks.
- **Photographic Subjects (`DATA.md` §8 & `PROMPT.md` §3):**
  1. **Hero (`16:10` / `4:3`):** Technician servicing a modern residential heating/cooling system in a clean home utility room.
  2. **Furnace / Heating (`4:3`):** Clean residential gas furnace inspection/maintenance.
  3. **Air Conditioning (`4:3`):** Outdoor residential central AC condenser unit beside a home.
  4. **Commercial HVAC (`4:3`):** Commercial rooftop packaged HVAC units on a flat commercial building.
  5. **Thermostats & Ductwork (`4:3`):** Modern digital programmable thermostat and clean sheet-metal HVAC ductwork/ventilation.
- **Performance Rules:** Explicit `width` and `height` on every `<img>` to ensure `CLS = 0`; hero image uses `loading="eager"` and `fetchpriority="high"`; below-the-fold images use `loading="lazy"` and `decoding="async"`.

---

## 6. Motion & Interaction Guidelines

- **Transitions:** `150ms–200ms cubic-bezier(0.2, 0.8, 0.2, 1)` on button background colors, card border highlights, and link underlines. Avoid bouncy/excessive scroll-reveal animations that delay content visibility.
- **Reduced Motion:** Global `@media (prefers-reduced-motion: reduce)` rule sets `scroll-behavior: auto` and forces `transition-duration: 0.01ms !important` and `animation-duration: 0.01ms !important`.
