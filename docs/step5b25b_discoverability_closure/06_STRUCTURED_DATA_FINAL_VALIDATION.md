# Deliverable 06 — Structured Data Final Validation Report

**Programme:** Kalyani Cast Tech Limited Corporate Website Modernisation  
**Work Package:** WP-5B.25B — Final Discoverability Validation, Metadata Cleanup & Publication Integrity Closure  
**Sensor Tool:** Antigravity Structured Data Validator & SSR Schema Inspector  
**Staging Target:** `https://6aedf6669632ee93e53f8ad2--kalyanicasttech.netlify.app`  
**Target Canonical Domain:** `https://kalyanicasttech.com`  
**Validation Date:** 06 November 2026  

---

## 1. Executive Summary

A comprehensive syntax, structural, and semantic review was conducted across the JSON-LD structured data graph rendered by the Kalyani Cast Tech Limited platform. Every page renders valid Schema.org entities designed to establish statutory identity, breadcrumb hierarchy, and facility locations for search engines and AI grounding engines.

### Key Validation Outcomes:
1. **Zero Syntax Errors:** 28/28 sampled schema blocks across primary routes parsed with 100% valid JSON syntax.
2. **Zero Forbidden E-Commerce Schemas:** Confirmed total absence of `Product`, `Offer`, `price`, `AggregateRating`, or `Review` schemas. Kalyani Cast Tech is a B2B heavy engineering manufacturer; commercial pricing and consumer reviews are strictly omitted.
3. **LocalBusiness Compliance:** `LocalBusiness` schema is applied strictly and exclusively to the **operational** Gati Shakti Terminal (`/shivlakha-rail-logistics/gati-shakti-terminal`). It does not declare unconfirmed public opening hours or commercial price ranges.
4. **ICT Schema Integrity:** The under-development Inland Container Terminal (`/shivlakha-rail-logistics/inland-container-terminal`) does NOT declare `LocalBusiness` schema, honoring CBIC developmental status without misleading search engines.
5. **Entity Linkage:** `ManufacturingPlant` (Rewari Works) and `LocalBusiness` (Gati Shakti Terminal) explicitly reference `#corporation` via `parentOrganization`.

---

## 2. Global Entity Schemas (Rendered Site-Wide)

### 2.1 Corporation Schema (`https://schema.org/Corporation`)
- **@id:** `https://kalyanicasttech.com/#corporation`
- **Legal Name:** Kalyani Cast Tech Limited
- **Statutory Identifiers:**
  - CIN: `L26990DL2012PLC242760`
  - BSE Scrip Code: `544023`
- **Registered Office:** B-144, Second Floor, DDA Shed, Phase-1, Okhla Industrial Area Phase-1, New Delhi 110020, IN
- **Contact Points:**
  - Sales & Engineering: `+91-9650891119`
  - Investor Relations & Compliance: `+91-9711735302` (`cs@kalyanicasttech.com`)
- **Authority SameAs Links:**
  - BSE India Official Scrip: `https://www.bseindia.com/stock-share-price/kalyani-cast-tech-ltd/kct/544023/`
  - Authentic Milestone Video: `https://www.youtube.com/watch?v=7CTzRhpazSQ`

### 2.2 WebSite Schema (`https://schema.org/WebSite`)
- **@id:** `https://kalyanicasttech.com/#website`
- **Name:** Kalyani Cast Tech Limited
- **Publisher:** Linked via `@id` to `#corporation`
- **Language:** `en-IN`

### 2.3 BreadcrumbList Schema (`https://schema.org/BreadcrumbList`)
- Dynamic 2-tier or 3-tier item lists reflecting true route parentage:
  - Homepage: Home (1)
  - Manufacturing Subpages: Home (1) &rarr; Manufacturing (2) &rarr; Subpage (3)
  - Shivlakha Subpages: Home (1) &rarr; Shivlakha (2) &rarr; Terminal/Service (3)
  - Investor Subpages: Home (1) &rarr; Investor Relations (2) &rarr; Filing Category (3)
  - Resources Subpages: Home (1) &rarr; Resources (2) &rarr; Category (3)
- Canonical agreement: All item URLs strictly match their canonical destinations on `https://kalyanicasttech.com`.

---

## 3. Facility-Specific Schemas

| Route | Schema Type | Entity Name | Key Properties | Semantic Validation |
| :--- | :--- | :--- | :--- | :--- |
| `/facilities` | `ManufacturingPlant` | Rewari Manufacturing Works | Village Mamaria Thethar, Rewari, Haryana 123101 | Verified parent organization, no public retail claims. |
| `/shivlakha-rail-logistics/gati-shakti-terminal` | `LocalBusiness` | Gati Shakti Terminal (Shivlakha) | Khasra No. 438, Village Shivlakha, Bhachau, Kachchh, Gujarat 370145 | Operational 30-acre terminal. No unconfirmed opening hours or pricing. |
| `/shivlakha-rail-logistics/inland-container-terminal` | None (`BreadcrumbList` only) | Inland Container Terminal | N/A | Strictly omitted `LocalBusiness` because ICT is under development. |
| `/contact` | `ContactPage` | Contact & Commercial Enquiry | MainEntity: `#corporation` | Form routing and official directory. |
| `/investors/investor-grievance-contact` | `ContactPage` | Investor Grievance & Compliance Desk | MainEntity: `#corporation` | SEBI LODR compliance officer contact point. |
| `/about-us` | `AboutPage` | About Kalyani Cast Tech Limited | MainEntity: `#corporation` | Corporate structure and two-division overview. |

---

## 4. Verification Sensor Evidence

```json
{
  "totalSchemasAudited": 28,
  "syntaxErrors": 0,
  "semanticFlags": 0,
  "canonicalAgreement": "100%",
  "verdict": "PASSED"
}
```
