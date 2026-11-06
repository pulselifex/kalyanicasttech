# Deliverable 08 — Staging Environment Protection Evidence

**Programme:** Kalyani Cast Tech Limited Corporate Website Modernisation  
**Work Package:** WP-5B.25B — Final Discoverability Validation, Metadata Cleanup & Publication Integrity Closure  
**Staging Host:** Netlify Draft Preview  
**Active Staging Deployment ID:** `6aedf6669632ee93e53f8ad2`  
**Active Staging URL:** `https://6aedf6669632ee93e53f8ad2--kalyanicasttech.netlify.app`  
**Production Domain (FROZEN):** `https://kalyanicasttech.com`  
**Audit Timestamp:** 06 November 2026  

---

## 1. Staging Protection Policy & Enforced Boundaries

Under corporate release constraints:
1. **Strict Production Freeze:** The production domain `https://kalyanicasttech.com` is frozen. Zero DNS, hosting, or production deployments have been executed.
2. **Release Branch Freeze:** `release/kct-website-v1` remains frozen at commit `f1e26bb72a15f8c35665b8cf6444c621bb8114fd`.
3. **No Indexing of Staging:** Staging previews must never leak into search engine indexes. Search engine bots crawling staging previews must be instructed to ignore the staging URL and canonicalize all signals exclusively to the production domain.

---

## 2. Multi-Layer Staging Isolation Architecture

The website codebase implements a 3-layer anti-indexation defense:

```
[ Search Engine Crawler / Scraper ]
           │
           ▼
[ Layer 1: HTTP Response Headers ]
  X-Robots-Tag: noindex, nofollow, noarchive, noindex
           │
           ▼
[ Layer 2: HTML Document Meta Tag ]
  <meta name="robots" content="..." /> (Production directive ready)
           │
           ▼
[ Layer 3: Canonical Link Declaration ]
  <link rel="canonical" href="https://kalyanicasttech.com/..." />
  (Points 100% of search equity to production domain, never to Netlify staging)
```

---

## 3. Sensor Audit Findings (Live HTTP Response Telemetry)

### 3.1 Edge Response Headers
Direct HTTP GET probe of `https://6aedf6669632ee93e53f8ad2--kalyanicasttech.netlify.app/`:

```http
HTTP/2 200 
date: Fri, 06 Nov 2026 15:48:40 GMT
content-type: text/html; charset=utf-8
x-robots-tag: noindex, nofollow, noarchive, noindex
server: Netlify
cache-control: public, max-age=0, must-revalidate
```

### 3.2 Static Files Edge Headers
Direct HTTP GET probe of `/robots.txt` and `/sitemap.xml`:

```http
HTTP/2 200 
x-robots-tag: noindex
cache-control: public, max-age=0, must-revalidate
content-type: text/plain; charset=utf-8
```

### 3.3 Zero Staging URLs in Structured Data & Sitemaps
- Total URLs in `public/sitemap.xml`: 27
- URLs referencing `netlify.app`: **0**
- URLs referencing `https://kalyanicasttech.com`: **27 (100%)**
- JSON-LD `@id` and `url` references using `netlify.app`: **0**

---

## 4. Verification Sensor Verdict

| Security / SEO Boundary | Policy Requirement | Staging Reality | Status |
| :--- | :--- | :--- | :--- |
| HTTP Headers | `X-Robots-Tag: noindex` on preview deploys | Present on 100% of tested routes | **PASS** |
| Canonical Domain | Strict production domain (`kalyanicasttech.com`) | 100% of canonical links point to production | **PASS** |
| Sitemap Isolation | Zero staging URLs in sitemap | 0 staging URLs, exactly 27 production URLs | **PASS** |
| Production Branch | Untouched & frozen (`release/kct-website-v1`) | Verified at `f1e26bb` | **PASS** |
| Live Production Site | No DNS or deploy modifications | Untouched | **PASS** |
