# ANTIGRAVITY 3D INTEGRATION SPEC — Kalyani Cast Tech Website

**Audience:** Antigravity (Three.js / React Three Fiber engineering)
**Orchestrator:** Hermes — prepared the integration boundaries below
**Repo:** `Website_Codebase` (branch `feat/3d-upgrade-prep`)
**Goal:** elevate the current 2D industrial site into a larger-than-life 3D showcase
**WITHOUT** breaking TanStack SSR, the 289-test suite, the SSR build, or BSE-listed compliance.

> **Read this first.** You are building *inside* a live, compliance-gated corporate
> site for a BSE-listed issuer. Every number and status you render in 3D must be
> byte-identical to the audited 2D site. When in doubt, consume data via the typed
> contracts — never inline a spec, name, or status into a 3D component.

---

## 1. Toolchain (exact — do not substitute)

| Concern | Value |
|---|---|
| Package manager | **npm** (only `package-lock.json` is committed; never add `pnpm-lock.yaml`/`yarn.lock`) |
| Install | `npm install` |
| React | `react` / `react-dom` **^19.2.0** |
| Bundler | **Vite 8.1.5** |
| Language | **TypeScript ^5.8.3** (strict) |
| SSR framework | **TanStack Start** (`@tanstack/react-start/plugin/vite`) + **Nitro** |
| Routing | `@tanstack/react-router` 1.170.41 (file-based routes in `src/routes/`) |
| Hosting target | **Netlify** (`@netlify/vite-plugin-tanstack-start`) |
| CSS | **Tailwind CSS v4.2.1** — CSS-first config, **no `tailwind.config.js`**. Global stylesheet is `src/styles.css` (`@import "tailwindcss" source(none);`), wired via `@tailwindcss/vite` in `vite.config.ts`. Use utility classes; theme tokens are CSS variables. |
| 3D libs | **Not installed yet.** You add `three`, `@react-three/fiber`, `@react-three/drei` (React 19–compatible versions). Do NOT add a WebGL fallback polyfill. |

### Build & test commands (run from repo root)
```bash
# Unit + compliance suite (MUST be green before you report done)
node ./node_modules/vitest/vitest.mjs run

# SSR build (MUST be EXIT=0). The DEPLOY_TARGET prefix is REQUIRED —
# without it Nitro emits the cloudflare default and Netlify functions break.
DEPLOY_TARGET=netlify node ./node_modules/vite/bin/vite.js build
```
There is no `--reporter=basic`. SiteLink renders without a RouterProvider in tests
(it degrades to `<a>`); do not wrap components in `RouterProvider` in tests.

---

## 2. Step-1 Audit — flat 2D sections & exact mount points

These are the visually-flat 2D containers to elevate. **Exact file paths:**

### (a) Homepage 3D Hero Stage
- Mount file: `src/components/site/HomePage.tsx` (renders `<HomeIntegratedHero />` at line ~303)
- Target component: `src/components/site/HomeIntegratedHero.tsx`
  - Currently: CSS-gradient + grid background, headline, 2 CTAs, corporate-film
    click-to-play modal, and `HomeHeroCarousel` (`src/components/site/HomeHeroCarousel.tsx`,
    an image carousel — flat product stills).
- **3D Hero Stage** replaces/augments the hero backdrop here.

### (b) `/shivlakha` 3D Campus Digital Twin
- Mount file: `src/routes/shivlakha-rail-logistics.index.tsx` (renders
  `<ShivlakhaInteractiveMasterplan />` at line ~368)
- Target component: `src/components/site/ShivlakhaInteractiveMasterplan.tsx`
  - Currently: a 2D inline-SVG isometric plan with 7 selectable zone polygons,
    keyboard-focusable pins, filter pills, a 6-step guided tour, an inline
    `DossierPanel`, and an accessible text-directory `<table>`.
  - The 3D campus must drive the **same** selection state / dossier / `#zone-*`
    hash (see `Campus3DProps` in `src/components/three/types.ts`).

### (c) `/products` + Homepage 3D Engineering Lab
- Mount files: `src/routes/products-applications.tsx` (renders `<ContainerCatalog />`
  line ~438 and `<CargoSolutionsGrid />` line ~443)
- Target components:
  - `src/components/site/ContainerCatalog.tsx` — flat product cards with verified dims
  - `src/components/site/CargoSolutionsGrid.tsx`
- **3D Engineering Lab** visualises the 3 hero models (dims below).

---

## 3. The three mounts + the contracts you MUST consume

Two files already exist (built by the Orchestrator). **Use them; don't reinvent:**

### `src/components/three/Client3DBoundary.tsx`
SSR-safe client island. Handles: `typeof window` guard, WebGL detection,
`prefers-reduced-motion`, IntersectionObserver lazy-load (LCP protection),
and a WebGL Error Boundary that degrades to the 2D fallback on context loss.
It also renders the **"3D View | 2D Plan"** switcher.

**Every 3D scene MUST be mounted inside a `<Client3DBoundary>`, never directly.**
Pass `scene3D={...}` (your R3F `<Canvas>` tree) and `fallback={...}` (the existing
2D component). The 2D fallback is the SSR output and the always-available baseline.

### `src/components/three/types.ts`
Strict typed contracts. Consume these — do NOT redeclare or widen them:

| Contract | Consumes | Notes |
|---|---|---|
| `Campus3DProps` | `zones: ShivlakhaZone[]` from `src/data/shivlakhaZones.ts` (`SHIVLAKHA_ZONES`), `selectedZoneId`, `onSelectZone(zoneId)`, `activeFilter`, `tourStepIndex`, `onExitTour()` | Selecting a building calls `onSelectZone` with the SAME `zone.id` the 2D map uses → shared `DossierPanel` + `#zone-*` hash stay in sync. **Never fork selection state.** |
| `EngineeringLab3DProps` | `models: EngineeringModel3D[]`, `selectedModelId`, `onSelectModel(id)` | See §4 for the 3 verified models. |
| `Hero3DProps` | `preset?`, `paused?`, `label?` | **No operator/entity field — see §5 KMT rule.** |

---

## 4. Engineering Lab — the 3 verified hero models

These dims are **verified facts**. They currently live inline in
`src/components/site/ContainerCatalog.tsx` (and related). Before building, **centralise
them into a new `src/data/engineeringLab.ts`** typed as `EngineeringModel3D[]`, and have
BOTH the 2D catalog and your 3D lab consume that single source. Do not duplicate numbers.

1. **40' Dwarf Container** — height `1,930 mm`; gross `36 MT`; payload `32.5 MT`;
   FRP floor; 25 kV OHE double-stack clearance.
2. **40' SS-304 Bulk Salt Container** — gross `73 MT`; tare `4.7 MT`; payload `68.2 MT`;
   bottom-discharge hopper; Jindal Stainless Grade-304.
3. **Next-Gen Container Flat Wagon** — deck height `948 mm` (low); `49-wagon` rake;
   `100 km/h`; `25T` axle load / `83 MT` loadability. Status badge **MUST** read
   verbatim: `Under Development — RDSO Stage-I Concept Design Cleared`.
   **Never** "RDSO-approved".

---

## 5. Compliance constraints (HARD — tests enforce these)

- **KMT rule (Management Clarification 1):** `KMT Engineering` / `KMT Engineering
  Private Limited` is NEVER named on the Homepage, footer, navigation, about, or
  journey pages — only on the `/shivlakha` intro. `Hero3DProps` deliberately has
  **no** operator/entity/subsidiary field. Adding one, or rendering an operator
  name in the Homepage hero, FAILS: `homepage-hero`, `site-footer`,
  `navigation-mega-menu`, `about-page`, `journey-page`, `facilities-page` tests.
- **Banned terms** (never in UI/copy/metadata/3D labels): `ROH`, `POH`,
  `220 MW` (substation is `220 kV`), `CBIC-approved ICD`, `RDSO-approved` (as
  complete), `150 bales/rake` (headline), `700 m` (siding is `2 × 720 m`),
  hardcoded model counts like `16 models` in headings.
  A source-scan test (`src/test/verifiedFactsCompliance.test.ts`) greps `src/**`
  for these with word-boundary regexes — including your new `src/components/three/**`.
- **Status wording — never upgrade:** GCT/KEGS = `Operational` (+ its scope note);
  30-acre ICD = `Under Development — CBIC Letter of Intent (LoI), Sep 2026`;
  Wagon mfg = `Under Development — RDSO Stage-I ... 27 Oct 2026`. The zone
  `complianceNote` fields in `shivlakhaZones.ts` already carry the exact wording —
  render them as-is; do not paraphrase or shorten.
- **No fabricated live data:** no mock rake schedules, tracking numbers, or
  testimonials in any 3D scene.
- **Approved hero metrics (exactly):** `150-Acre`, `2 × 720 m` (+ Station Code
  `KEGS`), `IRS & Lloyd's Register`, `BSE SME: 544023` (Symbol `KALYANI`).
- **Central data source of truth:** `src/data/verifiedFacts.ts`. If a fact you need
  isn't there, ask the Orchestrator — don't invent it.

---

## 6. Non-negotiables

1. No 3D code runs during SSR — everything goes through `Client3DBoundary`.
2. No new top-level dependencies beyond `three` / `@react-three/fiber` /
   `@react-three/drei` (and their required peers) without Orchestrator sign-off.
3. No edits to `src/data/verifiedFacts.ts`, existing tests, `netlify.toml`, or DNS.
4. Keep all existing tests passing (289) and the SSR build at `EXIT=0`.
5. `src/components/three/**` must be free of banned terms and operator names.

---

## 7. Definition of done (run these, paste output in your report)

```bash
node ./node_modules/vitest/vitest.mjs run      # expect: Tests  289+ passed (0 failed)
DEPLOY_TARGET=netlify node ./node_modules/vite/bin/vite.js build   # expect: EXIT=0
```

Report must list: files created under `src/components/three/`, the exact mount
edits in `HomePage.tsx` / `shivlakha-rail-logistics.index.tsx` /
`products-applications.tsx`, and the new `src/data/engineeringLab.ts`.
