/**
 * Authoritative legacy redirect and malicious spam purge handler for Kalyani Cast Tech Limited.
 * Enforces HTTP 301 Moved Permanently for legacy WordPress URLs
 * and HTTP 410 Gone for historical injected casino spam URLs.
 */

// Confirmed malicious spam paths from legacy WordPress database breach
export const SPAM_PATTERNS = [/^\/innovations\/online-casino/i, /^\/online-casino/i, /casino/i];

// Mapping of legacy WordPress URLs to approved TanStack Start routes
export const LEGACY_REDIRECT_MAP: Record<string, string> = {
  // Core Pages with Legacy Trailing Slashes
  "/contact/": "/contact",
  "/investors/": "/investors",
  "/manufacturing/": "/manufacturing",
  "/resources/": "/resources",
  "/shivlakha-rail-logistics/": "/shivlakha-rail-logistics",

  // Sakana Content Master Alternative URL Mappings
  "/about-us": "/company",
  "/about-us/": "/company",
  "/facilities": "/manufacturing/facilities-locations",
  "/facilities/": "/manufacturing/facilities-locations",
  "/products-applications": "/containers-solutions",
  "/products-applications/": "/containers-solutions",
  "/engineering-quality": "/manufacturing/testing-quality",
  "/engineering-quality/": "/manufacturing/testing-quality",
  "/investor-relations": "/investors",
  "/investor-relations/": "/investors",

  // Corporate & About
  "/about-2": "/company",
  "/about-2/": "/company",
  "/about": "/company",
  "/about/": "/company",
  "/our-journey": "/company/our-journey",
  "/our-journey/": "/company/our-journey",

  // Leadership Profiles -> Dedicated Leadership Route
  "/leadership": "/company/leadership",
  "/leadership/": "/company/leadership",
  "/mr-naresh-kumar": "/company/leadership",
  "/mr-naresh-kumar/": "/company/leadership",
  "/mr-devender-kumar": "/company/leadership",
  "/mr-devender-kumar/": "/company/leadership",
  "/mr-ratnesh-mahajan": "/company/leadership",
  "/mr-ratnesh-mahajan/": "/company/leadership",
  "/mr-javed-aslam": "/company/leadership",
  "/mr-javed-aslam/": "/company/leadership",

  // Manufacturing Facilities
  "/manufacturing-facilities": "/manufacturing",
  "/manufacturing-facilities/": "/manufacturing",
  "/manufacturing-facilities-2": "/manufacturing/facilities-locations",
  "/manufacturing-facilities-2/": "/manufacturing/facilities-locations",

  // Products -> Containers & Solutions
  "/products": "/containers-solutions",
  "/products/": "/containers-solutions",
  "/20-feet-hc-container": "/containers-solutions/standard-containers",
  "/20-feet-hc-container/": "/containers-solutions/standard-containers",
  "/40-feet-hc-container-2": "/containers-solutions/standard-containers",
  "/40-feet-hc-container-2/": "/containers-solutions/standard-containers",
  "/40-feet-side-access-dwarf-container-2": "/containers-solutions/specialised-containers",
  "/40-feet-side-access-dwarf-container-2/": "/containers-solutions/specialised-containers",
  "/40-feet-open-top-coiltainer": "/containers-solutions/specialised-containers",
  "/40-feet-open-top-coiltainer/": "/containers-solutions/specialised-containers",
  "/40-feet-hc-open-top-coiltainer-40x8x9-5": "/containers-solutions/specialised-containers",
  "/40-feet-hc-open-top-coiltainer-40x8x9-5/": "/containers-solutions/specialised-containers",
  "/40-feet-universal-container-openable-top-40x8x9-5": "/containers-solutions/standard-containers",
  "/40-feet-universal-container-openable-top-40x8x9-5/":
    "/containers-solutions/standard-containers",
  "/42-feet-hc-open-top-coiltainer": "/containers-solutions/specialised-containers",
  "/42-feet-hc-open-top-coiltainer/": "/containers-solutions/specialised-containers",
  "/42-feet-dwarf-open-top-container": "/containers-solutions/specialised-containers",
  "/42-feet-dwarf-open-top-container/": "/containers-solutions/specialised-containers",
  "/42-feet-hc-open-top-coiltainer-3": "/containers-solutions/specialised-containers",
  "/42-feet-hc-open-top-coiltainer-3/": "/containers-solutions/specialised-containers",
  "/20-feet-tank-containers": "/containers-solutions/specialised-containers",
  "/20-feet-tank-containers/": "/containers-solutions/specialised-containers",
  "/hopper-container": "/containers-solutions/specialised-containers",
  "/hopper-container/": "/containers-solutions/specialised-containers",

  // Media, Articles & Railway Innovation Posts
  "/gallery": "/resources/news-media",
  "/gallery/": "/resources/news-media",
  "/indian-railways-new-dwarf-containers-have-67-more-volume-could-be-a-game-changer-in-capturing-high-end-traffic":
    "/containers-solutions/specialised-containers",
  "/indian-railways-new-dwarf-containers-have-67-more-volume-could-be-a-game-changer-in-capturing-high-end-traffic/":
    "/containers-solutions/specialised-containers",
  "/how-smaller-containers-could-mean-big-business-for-indian-railways":
    "/containers-solutions/standard-containers",
  "/how-smaller-containers-could-mean-big-business-for-indian-railways/":
    "/containers-solutions/standard-containers",
  "/indian-railways-zone-operates-its-1st-double-stack-dwarf-container-train-on-these-routes-check-details":
    "/containers-solutions/specialised-containers",
  "/indian-railways-zone-operates-its-1st-double-stack-dwarf-container-train-on-these-routes-check-details/":
    "/containers-solutions/specialised-containers",
  "/indian-railways-introduces-dwarf-container-service":
    "/containers-solutions/specialised-containers",
  "/indian-railways-introduces-dwarf-container-service/":
    "/containers-solutions/specialised-containers",
  "/tracks-cleared-for-dwarf-container-movement-between-gujarat-and-maharashtra":
    "/containers-solutions/specialised-containers",
  "/tracks-cleared-for-dwarf-container-movement-between-gujarat-and-maharashtra/":
    "/containers-solutions/specialised-containers",
  "/out-of-the-box-idea-dwarf-containers-that-can-bring-railways-bulk-revenues":
    "/containers-solutions/specialised-containers",
  "/out-of-the-box-idea-dwarf-containers-that-can-bring-railways-bulk-revenues/":
    "/containers-solutions/specialised-containers",
  "/railways-cube-containers-on-track-to-slash-supply-chain-cost-by-20-25":
    "/containers-solutions/standard-containers",
  "/railways-cube-containers-on-track-to-slash-supply-chain-cost-by-20-25/":
    "/containers-solutions/standard-containers",

  // Retired / Draft Stubs -> Home
  "/investor-test": "/",
  "/investor-test/": "/",
  "/innovations": "/",
  "/innovations/": "/",
  "/products-old": "/",
  "/products-old/": "/",
  "/products-old-original": "/",
  "/products-old-original/": "/",
  "/product-new-old": "/",
  "/product-new-old/": "/",
  "/faq": "/",
  "/faq/": "/",
  "/testimonials": "/",
  "/testimonials/": "/",
  "/the-food-project": "/",
  "/the-food-project/": "/",
  "/sample-page": "/",
  "/sample-page/": "/",
  "/7412-2": "/",
  "/7412-2/": "/",
  "/20-feet-hc-side-access": "/",
  "/20-feet-hc-side-access/": "/",
  "/40-feet-dwarf-open-top-coiltaner-40x8-5x6-3": "/",
  "/40-feet-dwarf-open-top-coiltaner-40x8-5x6-3/": "/",
  "/42-feet-hc-for-coil-and-tmt-bars": "/",
  "/42-feet-hc-for-coil-and-tmt-bars/": "/",
  "/dwarf-boxes-to-move-additional-2-mt-of-annual-cargo-for-railways": "/",
  "/dwarf-boxes-to-move-additional-2-mt-of-annual-cargo-for-railways/": "/",
  "/freight-on-the-front-foot": "/",
  "/freight-on-the-front-foot/": "/",
};

export function handleLegacyRouting(requestUrl: string): Response | null {
  const url = new URL(requestUrl);
  const pathname = url.pathname;

  // 1. Check for malicious spam injection -> Return HTTP 410 Gone immediately
  for (const pattern of SPAM_PATTERNS) {
    if (pattern.test(pathname)) {
      return new Response(
        "HTTP 410 Gone: The requested URL was historical injected spam on legacy systems and has been permanently purged.",
        {
          status: 410,
          statusText: "Gone",
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "X-Robots-Tag": "noindex, nofollow, noarchive",
          },
        },
      );
    }
  }

  // 2. Check for legacy WordPress redirects
  const normalizedPath = pathname.endsWith("/") && pathname.length > 1 ? pathname : `${pathname}/`;
  const exactTarget = LEGACY_REDIRECT_MAP[pathname] || LEGACY_REDIRECT_MAP[normalizedPath];

  if (exactTarget && exactTarget !== pathname) {
    const destination = new URL(exactTarget, url.origin);
    return new Response(null, {
      status: 301,
      statusText: "Moved Permanently",
      headers: {
        Location: destination.toString(),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  return null;
}
