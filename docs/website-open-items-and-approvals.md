# Kalyani Cast Tech Limited — Open Items & Management Approvals Register
**Document Reference:** `docs/website-open-items-and-approvals.md`  
**Target Release Branch:** `release/kct-website-v1`  
**Production Host:** `https://kalyanicasttech.netlify.app`  
**Status:** Pre-Release Governance Register  
**Date:** 30 October 2026  
**Compiled By:** Lead Web Strategist & Systems Release Engineer  

---

## 1. Governance Principles & Authority Precedence

To protect Kalyani Cast Tech Limited (`BSE SME: 544023`, `CIN: L26990DL2012PLC242760`) against regulatory exposure, misrepresentation, or publication of unsubstantiated commercial claims, all website content and technical modifications are subject to a strict source-authority hierarchy:

```
[1] Explicit Written Management Instructions
                     ↓
[2] Primary Statutory Records (BSE Filings, MCA Filings, RDSO Approvals, CBIC LoI)
                     ↓
[3] Approved Master Content Document (V1.0)
                     ↓
[4] Implementation Guidelines & Technical Baseline
                     ↓
[5] External Audit Observations & Review Notes
                     ↓
[6] AI Synthesized Recommendations (Advisory Only)
```

No AI agent, developer, or external reviewer has the authority to invent, fabricate, or silently alter corporate governance records, financial metrics, engineering tolerances, or statutory timelines.

---

## 2. Change Classification Summary

All items identified during the audit and implementation lifecycle are grouped into three distinct governance classes:

- **Class A (Safe / Editorial / Polish):** Layout improvements, typography scaling, visual hierarchy fixes, CSS adjustments, component de-duplication, performance optimizations, and broken link repairs.  
  *Action:* Implemented and verified directly.
- **Class B (Evidence-Dependent / Reconciled):** Technical specs, capacity numbers, partner trials, and milestone dates that are grounded in verified documentation.  
  *Action:* Implemented only after corroboration against primary documents (e.g., IRS Certificate DLH21X014, Jindal Stainless Bhimasar trial, Western Railway GCT siding agreement).
- **Class C (Statutory / Commercial Approval Required):** Forward-looking dates, capital expenditure commitments, commercial pricing/tariff tables, customer logos without NDAs, and director appointments.  
  *Action:* Held in this register pending formal written sign-off from the Board of Directors, Managing Director, or Company Secretary.

---

## 3. Register of Open Items & Approvals (Class C & External Dependencies)

| Item Ref | Component / Route | Description / Scope | Governing Authority / Source | Why Action is Held | Action Required for Next Phase | Risk Level |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **APP-01** | **Director Portraits (Remaining Board Members)** | Four Board and KMP members (`Mrs. Jayashree Kumar`, `Mr. Kumar Sharat Chandra`, `Mr. Sanjeev Negi`, `Mr. Amit Kumar`, `Mr. Pankaj Kumar`, `Mr. Ratnesh Mahajan`) render elegant SVG monogram initial badges rather than photographs. | Board of Directors / Secretarial Department | Company policy prohibits using stock imagery or unverified personal photographs on the corporate website. | Company Secretary to supply high-resolution, officially authorized studio headshots of all directors. | **LOW (Protected by Monogram Fallback)** |
| **APP-02** | **Inland Container Depot (ICD) Operational Date** | Target Operational Date is currently stated as "April 2027 / Q1 FY 2027–28" under CBIC LoI dated 10 September 2026 (carrying a statutory 1-year operationalisation condition up to 10 September 2027). | Central Board of Indirect Taxes and Customs (CBIC) / Ministry of Finance | Commercial EXIM operations cannot be announced as active until final Customs Section 7/8 notifications are issued and published in the Official Gazette. | Monitor statutory compliance milestones; update website copy upon receipt of final CBIC customs notification. | **MEDIUM (Carefully Qualified in Code)** |
| **APP-03** | **Railway Wagon Commercial Production Timeline** | Target commencement is stated as "Q4 FY 2026–27" following RDSO Stage-I Concept Design Approval received on 26 October 2026. | Research Designs & Standards Organisation (RDSO), Ministry of Railways | Stage-I Concept Approval authorizes prototype engineering and testing, not immediate mass commercial dispatch. | Technical Directorate to confirm completion of RDSO prototype oscillation trials and Stage-II approval prior to updating status to "Commercial Production". | **MEDIUM (Statutory Disclaimer Active)** |
| **APP-04** | **Commercial Tariffs & Handling Rates** | Terminal handling charges (THC), container storage rates, and private siding rail placement charges are intentionally excluded from the public website. | Commercial Directorate, KMT Engineering Pvt. Ltd. | Tariffs depend on cargo volume commitments, commodity classification under IR Goods Tariff, and customized handling infrastructure (e.g., tippler, reach stacker). | Commercial enquiries routed through the private `/contact#enquiry-form` and direct evaluation desks (`terminal.head@kalyanicasttech.com`). | **LOW (Controlled via Private Quoting)** |
| **APP-05** | **Third-Party Logistics Customer Logos** | Customer brand logos (e.g., private train operators, shipping lines, container logistics operators) are not displayed in a public client marquee. | Corporate Communications & Legal Counsel | Display of corporate trademarks is restricted by non-disclosure agreements (NDAs) and commercial contract terms. | Legal approval required prior to publishing named client case studies or corporate logos. | **LOW (Neutral Industrial Presentation)** |
| **APP-06** | **LinkedIn Corporate Profile URL** | In `SiteFooter.tsx`, the LinkedIn icon renders an informative tool-tip state: *"Kalyani Cast Tech on LinkedIn (Official profile pending management URL)"*. | Secretarial Department / HR | Official verified company LinkedIn page URL has not yet been designated as the canonical corporate communications channel. | Corporate Communications to provide canonical LinkedIn company URL to update `SITE_CONFIG.socialLinks.linkedinUrl`. | **VERY LOW (Graceful Tooltip State)** |
| **APP-07** | **New Statutory BSE Filings Upload** | Continuous quarterly and half-yearly filings under SEBI LODR Regulation 46 require regular synchronization. | Compliance Officer (`cs@kalyanicasttech.com`) | 156 PDF filings are currently hosted on disk; future quarterly filings must be ingested as they are submitted to BSE Limited. | Routine secretarial ingestion cycle following each Board Meeting outcome and AGM disclosure. | **LOW (Document Architecture Scalable)** |

---

## 4. Reconciled Items (Closed via Evidence)

The following items were previously open or questioned during earlier audit reviews and are now formally **CLOSED**:

1. **Shivlakha SPV Legal Clarity:** Reconciled by adding explicit dual-entity governance cards to `about-us.tsx` and tagging KMT Engineering Private Limited as the Wholly Owned Subsidiary (100% WOS) and SPV operating the GCT terminal under Western Railway code `KEGS` / `08524078`.
2. **Container Model Range (16 vs 17):** Reconciled by standardizing the taxonomy across catalog and matcher as *"16 Approved Core Configurations + 1 Custom Application Variant"* (Model 17: 20ft 304-Grade SS Salt Container trialed with Jindal Stainless at Bhimasar).
3. **Rewari Plant Capacity (6,000 vs ≥1,000):** Reconciled by presenting both the installed plant capacity (6,000 containers/year across 4 fabrication sheds) and the IRS assessed baseline (Certificate Report DLH21X014, ≥1,000 containers/year for 20ft HC 34T).
4. **Model 06 Heavy Coiltainer Specifications:** Reconciled to approved engineering drawings: 12,192 × 2,438 × 2,591 mm, 61.03 m³ volume, 80,000 kg gross rating, 75,000 kg max payload (71 MT chassis rating).
5. **Model 04 High-Cube Cotton Bale Volume:** Reconciled: 76.09 m³ standard ISO volume / up to 84.00 m³ for specialized compressed cotton bale configurations.
6. **Elimination of Marketing Buzzwords:** Reconciled by removing 100% of "Digital Twin", "Ground Reality", "FACADE:", "Commercial ROI", and "Industry-Leading Efficiency" mentions across the repository.
7. **Excised Prohibited Phrasing:** Reconciled by deleting "Customs and depot services open only after regulatory commissioning" from `ShivlakhaInteractiveMasterplan.tsx`.

---

## 5. Protocol for Future Content Releases

1. **Statutory Disclosures:** Any update to Director bios, KMP contacts, or Shareholding patterns must originate from the Company Secretary (`cs@kalyanicasttech.com`).
2. **Engineering Specifications:** Any changes to dimensions, tare weights, payloads, or standard certifications must be signed off by the Technical / Design Directorate against controlled CAD drawings.
3. **Infrastructure Milestones:** Any revision to target dates for Wagon Works or ICD must be supported by official regulatory filings with BSE Limited or statutory communications from RDSO / CBIC.

