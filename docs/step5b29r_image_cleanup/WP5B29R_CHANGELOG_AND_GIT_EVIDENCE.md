# WP-5B.29R — Changelog, Verification Evidence & Git Audit Pack

**Programme:** Kalyani Cast Tech Limited Corporate Website Modernisation  
**Work Package:** WP-5B.29R — Image De-Duplication, Naming Correction & Visual Simplification  
**Role:** Senior Digital Asset Manager & Frontend Implementation Lead  
**Audit Baseline:** Commit `7ea316ad` on `feature/kct-step5b25b-discoverability-closure`  
**Date:** 10 November 2026  
**Status:** COMPLETE & VERIFIED  

---

## 1. Environment & Branch Integrity Baseline

- **Repository Root:** `Website_Codebase/`
- **Active Feature Branch:** `feature/kct-step5b25b-discoverability-closure`
- **Starting HEAD Commit:** `7ea316ad735772af83781392bc6d0d0b62822b8d`
- **Protected Release Branch:** `release/kct-website-v1` at `f1e26bb72a15f8c35665b8cf6444c621bb8114fd` — **100% UNTOUCHED & FROZEN**
- **Production Domain:** `https://kalyanicasttech.com` — **100% UNTOUCHED & FROZEN**
- **Staging Deployment Baseline:** Deployment ID `6af2ccea106f3175cf10e973` at `https://6af2ccea106f3175cf10e973--kalyanicasttech.netlify.app/`
- **Live Edge Header Verification:**
  - `X-Robots-Tag: nofollow, noarchive, noindex` (Single verified token; HTTP 200 OK).

---

## 2. Automated Sensor Verification Suite (Proof of Work)

Automated test harness executed via `cmd /c "cd Website_Codebase && node ./node_modules/vitest/vitest.mjs run"`:

```
Test Files  20 passed (20)
     Tests  243 passed (243)
  Start at  15:27:07
  Duration  103.86s
```

### Breakdown of Test Suites Passing:
1. `gallery-archive.test.tsx` (6 tests) — PASS
2. `site-footer.test.tsx` (9 tests) — PASS
3. `homepage-hero.test.tsx` (12 tests) — PASS
4. `journey-page.test.tsx` (26 tests) — PASS
5. `engineering-quality.test.tsx` (17 tests) — PASS
6. `about-page.test.tsx` (26 tests) — PASS
7. `hero-carousel.test.tsx` (8 tests) — PASS
8. `products-applications.test.tsx` (23 tests) — PASS
9. `shivlakha-masterplan.test.tsx` (10 tests) — PASS
10. `navigation-mega-menu.test.tsx` (12 tests) — PASS
11. `innovation-page.test.tsx` (14 tests) — PASS
12. `facilities-page.test.tsx` (11 tests) — PASS
13. `shivlakha-page.test.tsx` (24 tests) — PASS
14. `enquiry-handler.test.ts` (12 tests) — PASS
15. `seo-metadata.test.ts` (9 tests) — PASS
16. `investor-documents.test.tsx` (11 tests) — PASS
17. `legacy-redirects.test.ts` (7 tests) — PASS
18. `content-search.test.ts` (2 tests) — PASS
19. `tools.test.tsx` (3 tests) — PASS
20. `app-routing.test.tsx` (1 test) — PASS

---

## 3. Production Build Sensor Verification

Production build executed via `npm run build`:
- Zero TypeScript errors (`tsc --noEmit` clean).
- Vite bundling and asset tree compilation successful.
- Output directory: `dist/` ready for preview deployment.

---

## 4. Itemized Summary of Changes Committed

1. **31 Canonical Web-Safe Assets Created:**
   - Standardized kebab-case format: `[subject]-[location]-[view]-[sequence].[ext]`.
   - Stored in `Website_Codebase/public/assets/` across `castings/`, `company/`, `containers/`, `manufacturing/`, and `shivlakha/`.
2. **14 Source Code Files Remediated:**
   - `route-assets.ts`: Process stages, container models, facility assets, and route bindings updated.
   - `shivlakha-rail-logistics.index.tsx`: Intra-page rake handling duplication eliminated via 8K drone aerial in hero; gallery de-duplicated.
   - `gallery.tsx`: All duplicate hash files removed; 40 unique cards verified; news updates canonicalized.
   - `facilities.tsx`: Side-by-side duplicate cards resolved to two distinct views (Finishing/Staging vs. Facade/Entrance).
   - `ShivlakhaStatus.tsx`: Attributed container fabrication to Rewari; assigned authentic GCT and master plan assets.
   - `contact.tsx`, `innovation.tsx`, `products-applications.tsx`, `our-journey.tsx`, `manufacturing.index.tsx`, `HomeHeroCarousel.tsx`, `HomePage.tsx`, `ImageSlot.tsx`, `ShivlakhaInteractiveMasterplan.tsx`: All obsolete paths eliminated.
3. **8 Audit Deliverables Published:**
   - Saved under `Website_Codebase/docs/step5b29r_image_cleanup/`.
   - Synchronized to master documentation directory `04_WEBSITE_DOCUMENTATION/step5b29r_image_cleanup/`.
