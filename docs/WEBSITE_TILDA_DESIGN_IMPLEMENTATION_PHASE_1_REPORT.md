# KALYANI CAST TECH LIMITED

## TILDA-INSPIRED DESIGN IMPLEMENTATION — PHASE 1 EVIDENCE REPORT

**Document Reference:** `DOC-DES-2026-001`  
**Date:** 2026-10-16  
**Git Branch:** `feature/tilda-design-phase1`  
**Base Commit:** `14b4591`  
**Evaluator:** Senior Frontend Architect & Design Systems Lead

---

### Executive Summary

Phase 1 of the Tilda-inspired design implementation has been successfully executed on a dedicated branch (`feature/tilda-design-phase1`).

In strict adherence to project constraints:

1. **The website was NOT migrated to Tilda.** The robust React 19, TanStack Start, Nitro SSR, and Tailwind CSS v4 architecture has been preserved in its entirety.
2. **Zero routes were deleted.** All 34 routes continue to return HTTP 200 OK.
3. **Zero unverified claims were introduced.** The Shivlakha rail project remains strictly designated as **"Under Development"** with explicit 51% operating subsidiary disclosure (`KMT Engineering Private Limited`).
4. **Authentic DSLR plant photography** was placed into structured industrial containers.
5. **Full test, lint, and production-build gates passed** with zero errors.

---

### 1. Visual Before-and-After Comparison

Visual evidence was recorded on the active local runtime (`http://localhost:3001`):

#### 1.1 Desktop Viewport (1360 × 900 px)

- **Before:** Light-gray background with flat text hierarchy, standard text-heavy layout, and unoptimized visual contrast.  
  _Artifact:_ `homepage_before_desktop_1792155153665.png`
- **After:** High-impact Deep Industrial Navy (`#0e2a55`) hero banner with architectural grid overlay, high-contrast white and ice-blue typography, dual-action buttons (Corporate Blue `#1b4b96` primary CTA + frosted white outline secondary CTA), verified trust badges (BSE 544023, ISO 9001, RDSO), and an authentic photographic showcase of the Rewari container plant.  
  _Artifact:_ `homepage_after_desktop_1792155517832.png`

#### 1.2 Tablet Viewport (768 × 1024 px)

- **Before:** Single-column stacked cards with basic borders and low visual pacing.  
  _Artifact:_ `homepage_before_tablet_1792155159617.png`
- **After:** Balanced 2-column grid layout, high-contrast metric bar, legible card boundaries with `1px solid #d9dfe6`, and responsive image containers with zero horizontal scrolling.  
  _Artifact:_ `homepage_after_tablet_1792155525508.png`

#### 1.3 Mobile Viewport (375 × 812 px)

- **Before:** Text overflow risks, unpadded mobile menus, and indistinct CTAs.  
  _Artifact:_ `homepage_before_mobile_1792155165553.png`
- **After:** Clean mobile typography, thumb-friendly 48px touch targets, compact trust pills, vertical-stacked CTA buttons, and a clean mobile navigation drawer.  
  _Artifact:_ `homepage_after_mobile_1792155533827.png`

_Session Video Recording:_ `homepage_after_record_1792155499569.webp`

---

### 2. Implementation Scope Breakdown

#### A. Shared Industrial Design System (`src/styles.css` & `src/routes/__root.tsx`)

- Registered Tilda-extracted industrial palette in Tailwind v4 `@theme inline`:
  - `--color-tilda-navy-deep: #0e2a55`
  - `--color-tilda-navy-medium: #143a75`
  - `--color-tilda-blue-primary: #1b4b96`
  - `--color-tilda-bg-soft: #f1f4f8`
  - `--color-tilda-border: #d9dfe6`
  - `--color-tilda-text-primary: #101820`
  - `--color-tilda-text-secondary: #44505e`
  - `--color-tilda-amber-text: #8a4b00`
  - `--color-tilda-amber-bg: #fcf3e6`
- Imported Google Font `Roboto:wght@300;400;500;700` in root head layout.
- Defined utility classes: `.hero-industrial`, `.section-soft`, `.card-industrial`, `.badge-amber`.

#### B. Homepage Elevation (`src/components/site/HomePage.tsx`)

- **Hero Section:** Replaced light hero with Deep Industrial Navy theme (`#0e2a55`), verified BSE listing tag, clear 2-line headline, dual CTA buttons, and photographic showcase card featuring `/assets/manufacturing/Rewari Factory.jpg`.
- **Metric Bar:** Added 4-item high-density credibility bar linking to Container Solutions, Rewari Plant Works, Shivlakha Rail SPV, and BSE Disclosures.
- **Section Rhythm:**
  - Section 1 (Container Solutions): Soft Light Gray (`#f1f4f8`) with 4 structured product cards (`1px solid #d9dfe6`).
  - Section 2 (Manufacturing): Pure White (`#ffffff`) with authentic DSLR photo of the Rewari container plant interior.
  - Section 3 (Shivlakha Rail & Logistics): Immersive Deep Navy (`#0e2a55`) with master site plan layout diagram.
  - Section 4 (Investors & Resources): Soft Light Gray (`#f1f4f8`) with two-column split for BSE disclosures and document downloads.
  - Section 5 (Commercial Conversion): Deep Navy banner with dual CTAs for `/business-enquiry` and `/contact`.

#### C. Shivlakha Platform Presentation (`src/components/site/ShivlakhaStatus.tsx`)

- Distinctive Amber badge pill (`#8a4b00` text on `#fcf3e6` background) explicitly declaring **"Strategic Platform · Under Development"**.
- Factual disclosure of operating SPV: **KMT Engineering Private Limited** (51% subsidiary).
- Component breakdown preserving all 3 individual sub-projects without claiming operational status.

#### D. Navigation & Footer Polish (`SiteHeader.tsx`, `SiteFooter.tsx`, `ContentPage.tsx`)

- Upgraded SiteHeader CTA button to Corporate Blue `#1b4b96` with `rounded-md` corners and crisp hover states.
- Re-themed SiteFooter in Deep Industrial Navy (`#0e2a55`) with statutory note, CIN, and BSE SME tags.
- Refined download button styling across ContentPage templates.

---

### 3. Verification & Quality Gates

| Quality Gate           | Evaluated Command           | Exit Code | Result                                                                                    |
| :--------------------- | :-------------------------- | :-------: | :---------------------------------------------------------------------------------------- |
| **Automated Tests**    | `npm test` (`vitest run`)   |    `0`    | **13/13 passed** across 3 test suites in 3.87s.                                           |
| **Code Linting**       | `npm run lint` (`eslint .`) |    `0`    | **0 errors**, 6 fast-refresh warnings in upstream Radix UI primitives.                    |
| **Production Build**   | `npm run build`             |    `0`    | **2,065 modules transformed** in 1.92s; Nitro Cloudflare Worker bundle packaged in 3.01s. |
| **Route Completeness** | Automated HTTP 200 Audit    |    `0`    | **34/34 routes return HTTP 200 OK** with zero broken links.                               |
| **Enquiry Workflow**   | `POST /api/enquiries`       |    `0`    | Returns HTTP 200 with `mode: "preview"`, ref ID `KCT-...`, and safe log masking.          |
| **Static Downloads**   | `GET /documents/...`        |    `0`    | Returns HTTP 200 with valid byte length (1.5 MB brochure verified).                       |

---

### 4. Changed Files Summary

The following 6 files were modified on branch `feature/tilda-design-phase1`:

1. `src/styles.css` — Tilda industrial palette tokens, Roboto font mapping, and utility classes.
2. `src/routes/__root.tsx` — Google Font stylesheet link update.
3. `src/components/site/HomePage.tsx` — Complete homepage redesign with authentic imagery and section rhythm.
4. `src/components/site/ShivlakhaStatus.tsx` — Amber pill badge and SPV disclosure styling.
5. `src/components/site/SiteHeader.tsx` — Corporate Blue button radius and hover refinement.
6. `src/components/site/SiteFooter.tsx` — Deep navy footer with statutory disclosures.
7. `src/components/site/ContentPage.tsx` — Subtle button styling refinements.

---

### 5. Remaining Release Blockers (External)

| Blocker ID | Category              |           Status           | Action Required                                                                               |
| :--------- | :-------------------- | :------------------------: | :-------------------------------------------------------------------------------------------- |
| **BLK-01** | Statutory Address     |        **BLOCKED**         | Company Secretary formal signoff on Registered Office (Okhla Phase-1 vs alternative address). |
| **BLK-02** | Compliance Contact    |        **BLOCKED**         | Company Secretary confirmation of named Compliance Officer and dedicated grievance email.     |
| **BLK-03** | Enquiry Live Delivery | **BLOCKED (Preview Safe)** | Supply `ENQUIRY_RECIPIENT_EMAIL` and `RESEND_API_KEY` for live email transmission.            |
| **BLK-04** | Production DNS        |        **BLOCKED**         | Public DNS routing cutover for `kalyanicasttech.com`.                                         |

---

### 6. Recommended Next Steps

1. **Review Homepage Preview:** User review of the updated homepage on `http://localhost:3001` or via captured artifacts.
2. **Phase 2 Expansion:** Upon visual approval, extend the industrial card, table, and header refinements across the remaining route templates (`/containers-solutions`, `/manufacturing`, `/shivlakha-rail-logistics`, `/investors`, `/resources`).
