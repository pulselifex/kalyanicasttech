# Deliverable 11 — Git and Deployment Record

**Programme:** Kalyani Cast Tech Limited Corporate Website Modernisation  
**Work Package:** WP-5B.25B — Final Discoverability Validation, Metadata Cleanup & Publication Integrity Closure  
**Active Feature Branch:** `feature/kct-step5b25b-discoverability-closure`  
**Active Commit:** `0e88b7a`  
**Parent Commit:** `a5ea24f` (feat(wp-5b.25a): correct search indexability, canonical strategy, metadata & structured data)  
**Protected Release Baseline:** `release/kct-website-v1` at `f1e26bb72a15f8c35665b8cf6444c621bb8114fd` (STRICTLY FROZEN)  
**Active Staging Deployment ID:** `6aedf6669632ee93e53f8ad2`  
**Active Staging URL:** `https://6aedf6669632ee93e53f8ad2--kalyanicasttech.netlify.app`  
**Netlify Site Name:** `kalyanicasttech`  
**Netlify Account:** Mohammad Arshad / PulseLifeX  
**Execution Date:** 06 November 2026  

---

## 1. Git Ancestry & Working Branch Tree

```
* 0e88b7a (HEAD -> feature/kct-step5b25b-discoverability-closure) feat(wp-5b.25b): resolve public terminology, remove routing claims, and fix social preview URLs
* a5ea24f (feature/kct-step5b25a-indexability-correction) feat(wp-5b.25a): correct search indexability, canonical strategy, metadata & structured data
* 60849c6 docs(wp-5b.25): record executed git commit hash in deployment record
* f1206fe (feature/kct-step5b25-seo-smo-aieo) feat(wp-5b.25): complete SEO, SMO & AIEO technical audit and implementation
* 4194f83 (feature/kct-step5b24a-management-corrections) feat(wp-5b.24a): complete management corrections, iso wording standard, gct operational status & alt text cleanup
* 9238edd (feature/kct-step5b24-content-correction) feat(wp-5b.24): final content corrections, operational gct photos, iso claim refinement & publication integrity
...
* f1e26bb (release/kct-website-v1) Protected Release Baseline (FROZEN)
```

---

## 2. Modified Files in Commit `0e88b7a`

| File Path | Type | Modifications Summary |
| :--- | :--- | :--- |
| `src/content/pages.json` | Content Registry | 1. Removed 'Gati Shakti Cargo Terminal' in `/shivlakha-rail-logistics` meta description; replaced with 'Gati Shakti Terminal'.<br>2. Removed unverified 'via Gandhidham-Samakhiali' routing claim in `/shivlakha-rail-logistics/gati-shakti-terminal` meta description.<br>3. Replaced unapproved abbreviation 'GCT Shivlakha operations' in `/gallery` meta description with 'Shivlakha terminal operations'. |
| `src/content/seo-metadata.ts` | SEO Registry | Replaced `20'%20ISO%20Container%20on%20rake.png` (which caused 404 in social scrapers due to entity encoding `&#x27;`) with clean asset `ISO%20Container.png` (resolves with HTTP 200). Fixed for both `/products-applications` and `/resources/news-media`. |
| `src/routes/about-us.tsx` | Custom Page Component | Replaced descriptive lowercase 'cargo terminals' and 'cargo terminal' with 'terminal operations' and 'freight terminal' to eliminate ambiguity with retired entity name. |

---

## 3. Staging Deployment Record

```
Deployment ID:     6aedf6669632ee93e53f8ad2
Live Staging URL:  https://6aedf6669632ee93e53f8ad2--kalyanicasttech.netlify.app
Deploy Type:       Draft Preview (Non-Production)
Build Time:        1m 19.2s
Client Chunks:     472 files
Server Functions:  1 function (server.mjs - Netlify SSR / Cloudflare Module)
Edge Verification: 34/34 endpoints verified HTTP 200/301
```
