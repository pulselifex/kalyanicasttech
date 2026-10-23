# Kalyani Cast Tech Limited — Corporate Web Platform

Official corporate web application for **Kalyani Cast Tech Limited (KCT)** (`https://kalyanicasttech.com`).

- **BSE Scrip Code:** `544023`
- **CIN:** `L26990DL2012PLC242760`
- **Registered Office:** B-144, Second Floor, DDA Shed, Phase-1, Okhla Industrial Area Phase-1, New Delhi – 110020, India
- **Works:** Village Mamaria Thethar, District Rewari, Haryana 123101, India
- **Logistics Platform:** Khasra no. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat 370145, India

---

## Technical Architecture

The platform is engineered as a modern, high-performance SSR corporate web application:

- **Framework:** React 19 + TypeScript + TanStack Start (SSR)
- **Routing:** TanStack Router (`src/routes`) with type-safe file-based route definitions
- **Styling:** Tailwind CSS v4 with industrial design tokens (`src/styles.css`)
- **State & Query:** TanStack React Query v5
- **Build & Server:** Vite + Nitro (Cloudflare / Node SSR runtime)
- **Testing:** Vitest + React Testing Library

---

## Key Modules & Capabilities

1. **16-Model Technical Container Catalogue (`src/components/site/ContainerCatalog.tsx`):**
   - Full technical specification matrix covering all 16 KCT container variants (Models 6.5.1 to 6.5.16).
   - Real-time dimensional tolerances (+0/-6, +0/-5, +0/-10 mm), cubic capacity, and floor test ratings (`7,260 kg` fork-lift wheel load).
   - Heavy Coiltainer handling ratings (`Lift-On/Off: 36 MT · Chassis: 71 MT`) and approved stacking loads.
   - Interactive slide-over technical data sheet drawer.

2. **Shivlakha Rail & Logistics Platform Tracker (`src/components/site/ShivlakhaStatus.tsx`):**
   - Phased infrastructure status tracking:
     - Container Manufacturing: **Operational**
     - Gati Shakti Cargo Terminal (GCT): **Operational**
     - Railway Wagon Manufacturing: **Under Development · Target Q4 FY 2026-27**
     - Inland Container Depot (ICD): **Under Development · Target Q1 FY 2027-28**

3. **Commercial Enquiry & Statutory Routing Engine (`src/lib/enquiry-handler.ts`):**
   - Departmental routing across 5 locked enquiry categories.
   - CSRF protection, origin validation, payload sanitisation, and IP rate limiting.
   - Strict segregation of Investor Grievances to statutory Company Secretary channels (`cs@kalyanicasttech.com`).

4. **Legacy URL & SEO Preservation Engine (`src/lib/legacy-redirects.ts`):**
   - Exact 301 permanent redirects preserving 47+ historical WordPress URLs and canonical slug mappings.
   - 410 Gone responses for historical spam/exploit crawl paths.

---

## Project Structure

```text
├── public/                 # Static assets, certificate scans, investor documents, images
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── site/           # Corporate components (Header, Footer, ContainerCatalog, EnquiryForm, etc.)
│   │   └── ui/             # Design system base primitives
│   ├── content/            # Single source of truth (site-config.ts, route-assets.ts, pages.json)
│   ├── lib/                # Business logic (enquiry-handler, legacy-redirects, search)
│   ├── routes/             # File-based SSR route tree
│   ├── server.ts           # SSR entry wrapper & edge request handler
│   └── styles.css          # Design tokens and Tailwind utility layers
├── vite.config.ts          # Vite build pipeline & TanStack Start SSR configuration
└── vitest.config.ts        # Unit and integration test runner config
```

---

## Development & Build Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run full test suite
npm test

# Run code linter
npm run lint

# Compile production SSR bundle
npm run build

# Preview production build locally
npm run preview
```

---

## Statutory Disclaimers & Approvals

All technical specifications, plant capacities, and corporate claims are governed by `Kalyani_Cast_Tech_Website_Content_Master.md` and certified under IRS Certificate Report No. DLH21X014, ISO 9001:2015, and Lloyd's Register Chapter 4 Section 9.
