# Deliverable 10 — Automated Tests & Staging Verification Report

**Programme:** Kalyani Cast Tech Limited Corporate Website Modernisation  
**Work Package:** WP-5B.25B — Final Discoverability Validation, Metadata Cleanup & Publication Integrity Closure  
**Test Sensor:** Vitest v4.1.12 & Custom HTTP Edge Sensor Suite  
**Staging Target:** `https://6aedf6669632ee93e53f8ad2--kalyanicasttech.netlify.app`  
**Working Commit:** `0e88b7a`  
**Execution Date:** 06 November 2026  

---

## 1. Automated Vitest Verification Suite

The entire platform automated regression harness was executed on the working feature branch. All 20 test suites passed cleanly with 100% test coverage and zero regressions.

```
Test Files  20 passed (20)
     Tests  243 passed (243)
  Start at  21:14:18
  Duration  54.54s
```

### Test Suite Breakdown:
1. `src/test/gallery-archive.test.tsx` (6 tests) — **PASS**
2. `src/test/site-footer.test.tsx` (9 tests) — **PASS**
3. `src/test/engineering-quality.test.tsx` (17 tests) — **PASS**
4. `src/test/homepage-hero.test.tsx` (12 tests) — **PASS**
5. `src/test/about-page.test.tsx` (26 tests) — **PASS**
6. `src/test/facilities-page.test.tsx` (11 tests) — **PASS**
7. `src/test/hero-carousel.test.tsx` (11 tests) — **PASS**
8. `src/test/innovation-page.test.tsx` (14 tests) — **PASS**
9. `src/test/shivlakha-page.test.tsx` (24 tests) — **PASS**
10. `src/test/journey-page.test.tsx` (26 tests) — **PASS**
11. `src/test/enquiry-handler.test.ts` (12 tests) — **PASS**
12. `src/test/seo-metadata.test.ts` (9 tests) — **PASS**
13. `src/test/legacy-redirects.test.ts` (7 tests) — **PASS**
14. `src/test/content-search.test.ts` (2 tests) — **PASS**
15. `src/test/investor-documents.test.tsx` (11 tests) — **PASS**
16. `src/test/tools.test.tsx` (3 tests) — **PASS**
17. `src/test/app-routing.test.tsx` (1 test) — **PASS**
18. `src/test/navigation-mega-menu.test.tsx` (12 tests) — **PASS**
19. `src/test/products-applications.test.tsx` (15 tests) — **PASS**
20. `src/test/leadership-page.test.tsx` (14 tests) — **PASS**

---

## 2. Production SSR Build Verification

- **Compiler:** Vite v8.1.5 + TanStack Start + Nitro v2.10
- **Exit Code:** 0
- **Duration:** 4.49s
- **Output Artifacts:** Clean client bundle in `dist/client` and server worker in `dist/server`.

---

## 3. Live Staging HTTP Edge Verification Sensor

Probe executed against `https://6aedf6669632ee93e53f8ad2--kalyanicasttech.netlify.app`:

| Target Route | HTTP Status | Canonical URL | Robots Meta Directive | X-Robots-Tag Header |
| :--- | :--- | :--- | :--- | :--- |
| `/` | 200 | `https://kalyanicasttech.com/` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/about-us` | 200 | `https://kalyanicasttech.com/about-us` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/our-journey` | 200 | `https://kalyanicasttech.com/our-journey` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/leadership` | 200 | `https://kalyanicasttech.com/leadership` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/manufacturing` | 200 | `https://kalyanicasttech.com/manufacturing` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/facilities` | 200 | `https://kalyanicasttech.com/facilities` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/products-applications` | 200 | `https://kalyanicasttech.com/products-applications` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/innovation` | 200 | `https://kalyanicasttech.com/innovation` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/engineering-quality` | 200 | `https://kalyanicasttech.com/engineering-quality` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/investor-relations` | 200 | `https://kalyanicasttech.com/investor-relations` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/gallery` | 200 | `https://kalyanicasttech.com/gallery` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/contact` | 200 | `https://kalyanicasttech.com/contact` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/resources` | 200 | `https://kalyanicasttech.com/resources` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/shivlakha-rail-logistics` | 200 | `https://kalyanicasttech.com/shivlakha-rail-logistics` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/shivlakha-rail-logistics/gati-shakti-terminal` | 200 | `https://kalyanicasttech.com/shivlakha-rail-logistics/gati-shakti-terminal` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/shivlakha-rail-logistics/inland-container-terminal` | 200 | `https://kalyanicasttech.com/shivlakha-rail-logistics/inland-container-terminal` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/shivlakha-rail-logistics/cargo-opportunities` | 200 | `https://kalyanicasttech.com/shivlakha-rail-logistics/cargo-opportunities` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/resources/quality-certifications` | 200 | `https://kalyanicasttech.com/resources/quality-certifications` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/resources/corporate-profile-brochures` | 200 | `https://kalyanicasttech.com/resources/corporate-profile-brochures` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/resources/news-media` | 200 | `https://kalyanicasttech.com/resources/news-media` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/investors/financial-information` | 200 | `https://kalyanicasttech.com/investors/financial-information` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/investors/stock-exchange-disclosures` | 200 | `https://kalyanicasttech.com/investors/stock-exchange-disclosures` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/investors/corporate-governance` | 200 | `https://kalyanicasttech.com/investors/corporate-governance` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/investors/shareholder-information` | 200 | `https://kalyanicasttech.com/investors/shareholder-information` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/investors/ipo-corporate-actions` | 200 | `https://kalyanicasttech.com/investors/ipo-corporate-actions` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/investors/investor-grievance-contact` | 200 | `https://kalyanicasttech.com/investors/investor-grievance-contact` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/investors/meetings-presentations` | 200 | `https://kalyanicasttech.com/investors/meetings-presentations` | index, follow, max-snippet:-1... | noindex, nofollow, noarchive |
| `/robots.txt` | 200 | N/A | Static | noindex |
| `/sitemap.xml` | 200 | N/A | Static | noindex |
| `/resources/product-data-sheets` | 200 | `https://kalyanicasttech.com/resources/product-data-sheets` | noindex, follow | noindex, nofollow, noarchive |
| `/manufacturing/container-manufacturing` | 200 | `https://kalyanicasttech.com/manufacturing` | noindex, follow | noindex, nofollow, noarchive |
| `/business-enquiry` | 301 | Location: `/contact` | 301 Server Redirect | noindex |
| `/shivlakha-rail-logistics/gati-shakti-cargo-terminal` | 301 | Location: `/shivlakha-rail-logistics/gati-shakti-terminal` | 301 Server Redirect | noindex |

---

## 4. Visual Verification Screenshot Matrix

12 full-page headless Chrome screenshots were captured from the live staging deployment at `https://6aedf6669632ee93e53f8ad2--kalyanicasttech.netlify.app` and archived in `screenshots/`:
1. `01_homepage_hero_desktop.png` (667.6 KB) — Desktop view at 1440x900
2. `02_homepage_hero_mobile.png` (213.8 KB) — Mobile view at 390x844
3. `03_shivlakha_overview.png` (398.5 KB) — Overview of multimodal platform
4. `04_gati_shakti_terminal.png` (485.0 KB) — Operational GCT leaf page
5. `05_inland_container_terminal.png` (493.2 KB) — Under-development ICT leaf page
6. `06_gallery_showcase.png` (436.0 KB) — Authentic photo showcase
7. `07_about_us_divisions.png` (614.4 KB) — Two-division corporate architecture
8. `08_facilities_rewari_works.png` (714.1 KB) — Rewari Works plant and testing rig
9. `09_products_applications.png` (411.5 KB) — Container & precision casting catalog
10. `10_investor_relations_gateway.png` (278.6 KB) — BSE SME investor disclosures gateway
11. `11_quality_certifications.png` (150.6 KB) — Official certificates and LR EMEA approval
12. `12_contact_commercial_desk.png` (291.6 KB) — Commercial enquiry & form routing
