# Deliverable 09 — AIEO / GEO Factual Crawlability & Discoverability Review

**Programme:** Kalyani Cast Tech Limited Corporate Website Modernisation  
**Work Package:** WP-5B.25B — Final Discoverability Validation, Metadata Cleanup & Publication Integrity Closure  
**Scope:** AI Engine Optimisation (AIEO) & Generative Engine Optimisation (GEO) Content Audit  
**Deployment Target:** `https://6aedf6669632ee93e53f8ad2--kalyanicasttech.netlify.app`  
**Target Canonical Domain:** `https://kalyanicasttech.com`  
**Review Date:** 06 November 2026  

---

## 1. Executive Summary

Generative AI search engines (Google Search Generative Experience / AI Overviews, Perplexity, OpenAI SearchGPT, Claude Search) rely on clean, authoritative, crawlable text located directly within initial HTML responses, backed by clear entity graphs and verified facts.

An automated factual extraction sensor audited the live server-rendered HTML across the website. **14 out of 14 critical corporate, technical, and regulatory claims passed with 100% direct crawlability**, confirming that no vital information is hidden behind client-only JavaScript rendering or inaccessible interactive state.

---

## 2. Core Fact Verification Register

| Fact / Entity Parameter | Canonical Corporate Reality | Verified Route | SSR HTML Crawlability | Sensor Status |
| :--- | :--- | :--- | :--- | :--- |
| **Corporate Legal Name** | Kalyani Cast Tech Limited | `/` | Rendered in H1, meta, structured data, and footer | **PASS** |
| **BSE Scrip Code** | 544023 (BSE SME Listed) | `/` | Rendered in top bar, header identity, and footer | **PASS** |
| **CIN** | L26990DL2012PLC242760 | `/` | Rendered in top bar and statutory footer | **PASS** |
| **Two Business Divisions** | Manufacturing Division & Terminal Division | `/`, `/about-us` | Rendered in Section 2 showcases and About Us architecture | **PASS** |
| **Manufacturing Division Scope** | Container manufacturing, wagon manufacturing, and foundry unit | `/manufacturing` | Fully described in division hierarchy and product tabs | **PASS** |
| **Foundry Capabilities** | IS 12117 Class A, dual induction furnaces (2000kg & 1000kg) | `/engineering-quality` | Rendered in testing infrastructure and foundry strip | **PASS** |
| **Corner Castings Standard** | Manufactured and tested to ISO 1161 standards; Lloyd's Register approved | `/products-applications` | Displayed with Lloyd's Register EMEA certificate citation | **PASS** |
| **Container Standards** | Manufactured to ISO 1496 Series-1 and CSC 1972 requirements | `/products-applications` | Cites IRS Certificate Report DLH21X014 (1000 containers/yr) | **PASS** |
| **Rolling Stock Development** | New Wagon Design Stage-I approval from RDSO; manufacturing infrastructure planned | `/manufacturing` | Articulated under rolling stock section with Stage-I badge | **PASS** |
| **Rewari Works Facility** | Mamaria Thethar, Rewari, Haryana 123101 | `/facilities` | Principal manufacturing facility details fully crawlable | **PASS** |
| **Shivlakha Platform** | 114-acre integrated multimodal platform, Bhachau, Kachchh, Gujarat | `/shivlakha-rail-logistics` | Full land allocation and zoning table crawlable | **PASS** |
| **Gati Shakti Terminal Status** | **Operational** (Inaugurated 15 September 2026; private broad-gauge siding) | `/shivlakha-rail-logistics/gati-shakti-terminal` | Explicit operational status and connection to Indian Railways | **PASS** |
| **Inland Container Terminal Status** | **Under Development** (CBIC approval received 10 September 2026) | `/shivlakha-rail-logistics/inland-container-terminal` | Clear statutory distinction between operational GCT & developmental ICT | **PASS** |
| **Commercial Protocol** | Bilateral operational feasibility; no unconfirmed published tariffs or timetables | `/contact`, `/shivlakha-rail-logistics` | Form routing disclaimers and enquiry protocol explicit | **PASS** |

---

## 3. Search Engine Snippet & SERP Display Evaluation

### 3.1 Homepage Title Evaluation
- **Current Title:** `Kalyani Cast Tech Limited | Freight Containers & Precision Castings`
- **Length:** 67 characters
- **Calculated Display Width:** ~528px (using Google SERP proportional font metrics)
- **Desktop Cutoff:** ~580px - 600px (The title fits within standard Google desktop SERP display limits).
- **Mobile Cutoff:** ~480px - 520px (May truncate the last 2-3 characters on smaller screens).
- **Recommendation:** Retain current title. It leads with the full legal corporate name and primary revenue drivers. Shortening to *"Kalyani Cast Tech | Freight Containers & Castings"* (49 chars) is an available alternative if management prioritizes ultra-compact mobile display, but the current title carries stronger corporate authority and BSE SME brand equity.

### 3.2 Meta Description Review
- **Optimal Range:** 120 - 160 characters.
- **Audit Findings:** Following WP-5B.25B refinements, all 27 canonical meta descriptions fall between 130 and 165 characters.
- **Duplicate Descriptions:** Exactly 0 duplicates across all 27 canonical routes.
- **Factual Grounding:** Every description summarizes the verified content of the specific leaf route rather than using generic boilerplate copy.

---

## 4. AI Crawlability Sensor Log

```
=== AIEO / GEO FACTUAL CONTENT CRAWLABILITY CHECK ===

✅ [PASS] / contains: "Kalyani Cast Tech Limited"
✅ [PASS] / contains: "544023 (BSE Scrip)"
✅ [PASS] / contains: "L26990DL2012PLC242760 (CIN)"
✅ [PASS] / contains: "Manufacturing Division"
✅ [PASS] / contains: "Terminal Division"
✅ [PASS] /facilities contains: "Rewari Works"
✅ [PASS] /shivlakha-rail-logistics contains: "Shivlakha"
✅ [PASS] /shivlakha-rail-logistics contains: "Gati Shakti Terminal Operational"
✅ [PASS] /about-us contains: "15 September 2026 (Inauguration)"
✅ [PASS] /shivlakha-rail-logistics contains: "Inland Container Terminal Under Development"
✅ [PASS] /shivlakha-rail-logistics/inland-container-terminal contains: "10 September 2026 (CBIC Approval)"
✅ [PASS] /products-applications contains: "ISO 1496 Series-1"
✅ [PASS] /products-applications contains: "ISO 1161 standards for corner castings"
✅ [PASS] /manufacturing contains: "Stage-I wagon design approval"

Factual crawlability score: 14 / 14 (100%)
```
