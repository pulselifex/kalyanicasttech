import { describe, it, expect } from "vitest";
import { handleLegacyRouting, SPAM_PATTERNS, LEGACY_REDIRECT_MAP } from "@/lib/legacy-redirects";

describe("Legacy URL Redirects and 410 Spam Purge Router", () => {
  it("purges confirmed historical casino spam with HTTP 410 Gone", () => {
    const spamUrls = [
      "https://kalyanicasttech.com/innovations/online-casino-cz/",
      "https://kalyanicasttech.com/innovations/online-casino-ru/",
      "https://kalyanicasttech.com/innovations/online-casino-hu/",
      "https://kalyanicasttech.com/innovations/online-casino-pl/",
      "https://kalyanicasttech.com/online-casino-free-spins/",
    ];

    for (const url of spamUrls) {
      const res = handleLegacyRouting(url);
      expect(res).not.toBeNull();
      expect(res?.status).toBe(410);
      expect(res?.statusText).toBe("Gone");
      expect(res?.headers.get("X-Robots-Tag")).toBe("noindex, nofollow, noarchive");
    }
  });

  it("redirects legacy director profile URLs to /company/leadership with HTTP 301", () => {
    const directorUrls = [
      "/mr-naresh-kumar/",
      "/mr-devender-kumar/",
      "/mr-ratnesh-mahajan/",
      "/mr-javed-aslam/",
      "/mr-naresh-kumar",
    ];

    for (const path of directorUrls) {
      const res = handleLegacyRouting(`https://kalyanicasttech.com${path}`);
      expect(res).not.toBeNull();
      expect(res?.status).toBe(301);
      expect(res?.headers.get("Location")).toBe("https://kalyanicasttech.com/company/leadership");
    }
  });

  it("redirects core corporate and product URLs with HTTP 301", () => {
    const testCases: [string, string][] = [
      ["/about-2/", "/company"],
      ["/our-journey/", "/company/our-journey"],
      ["/manufacturing-facilities/", "/manufacturing"],
      ["/manufacturing-facilities-2/", "/manufacturing/facilities-locations"],
      ["/products/", "/containers-solutions"],
      ["/20-feet-hc-container/", "/containers-solutions/standard-containers"],
      ["/40-feet-side-access-dwarf-container-2/", "/containers-solutions/specialised-containers"],
      ["/gallery/", "/resources/news-media"],
    ];

    for (const [oldPath, expectedDest] of testCases) {
      const res = handleLegacyRouting(`https://kalyanicasttech.com${oldPath}`);
      expect(res).not.toBeNull();
      expect(res?.status).toBe(301);
      expect(res?.headers.get("Location")).toBe(`https://kalyanicasttech.com${expectedDest}`);
    }
  });

  it("redirects retired draft stubs to homepage with HTTP 301", () => {
    const retiredPaths = [
      "/investor-test/",
      "/products-old/",
      "/sample-page/",
      "/the-food-project/",
    ];

    for (const path of retiredPaths) {
      const res = handleLegacyRouting(`https://kalyanicasttech.com${path}`);
      expect(res).not.toBeNull();
      expect(res?.status).toBe(301);
      expect(res?.headers.get("Location")).toBe("https://kalyanicasttech.com/");
    }
  });

  it("redirects Sakana content master alternative URLs to canonical routes with HTTP 301", () => {
    const sakanaPaths: [string, string][] = [
      ["/about-us/", "/company"],
      ["/about-us", "/company"],
      ["/leadership/", "/company/leadership"],
      ["/leadership", "/company/leadership"],
      ["/facilities/", "/manufacturing/facilities-locations"],
      ["/facilities", "/manufacturing/facilities-locations"],
      ["/products-applications/", "/containers-solutions"],
      ["/products-applications", "/containers-solutions"],
      ["/engineering-quality/", "/manufacturing/testing-quality"],
      ["/engineering-quality", "/manufacturing/testing-quality"],
      ["/investor-relations/", "/investors"],
      ["/investor-relations", "/investors"],
    ];

    for (const [sakanaPath, canonicalDest] of sakanaPaths) {
      const res = handleLegacyRouting(`https://kalyanicasttech.com${sakanaPath}`);
      expect(res).not.toBeNull();
      expect(res?.status).toBe(301);
      expect(res?.headers.get("Location")).toBe(`https://kalyanicasttech.com${canonicalDest}`);
    }
  });

  it("passes through valid new routes without intercepting", () => {
    const validPaths = [
      "/",
      "/company",
      "/company/leadership",
      "/manufacturing",
      "/containers-solutions",
      "/shivlakha-rail-logistics",
      "/investors",
      "/contact",
      "/business-enquiry",
    ];

    for (const path of validPaths) {
      const res = handleLegacyRouting(`https://kalyanicasttech.com${path}`);
      expect(res).toBeNull();
    }
  });
});
