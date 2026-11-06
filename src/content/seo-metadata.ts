/**
 * Centralised SEO, SMO (Social Media Optimisation), and AIEO (AI Engine Optimisation)
 * metadata registry and structured data generator for Kalyani Cast Tech Limited.
 * 
 * Enforces strict canonicalization to https://kalyanicasttech.com, comprehensive Open Graph &
 * Twitter cards, valid JSON-LD schemas (Corporation, WebSite, BreadcrumbList, ManufacturingPlant),
 * and precise robots indexability directives.
 */

export const CANONICAL_DOMAIN = "https://kalyanicasttech.com";

export const PRIMARY_CANONICAL_ROUTES = [
  "/",
  "/about-us",
  "/our-journey",
  "/leadership",
  "/manufacturing",
  "/facilities",
  "/products-applications",
  "/innovation",
  "/engineering-quality",
  "/investor-relations",
  "/gallery",
  "/shivlakha-rail-logistics",
  "/shivlakha-rail-logistics/gati-shakti-terminal",
  "/shivlakha-rail-logistics/inland-container-terminal",
  "/contact",
  "/resources",
] as const;

export type PrimaryCanonicalRoute = typeof PRIMARY_CANONICAL_ROUTES[number];

/** Maps legacy or secondary subpages to their primary canonical destination */
export const CANONICAL_TARGET_MAP: Record<string, string> = {
  "/company/our-journey": "/our-journey",
  "/company/our-business": "/about-us",
  "/company": "/about-us",
  "/company/": "/about-us",
  "/company/leadership": "/leadership",
  "/containers-solutions": "/products-applications",
  "/containers-solutions/": "/products-applications",
  "/containers-solutions/standard-containers": "/products-applications",
  "/containers-solutions/specialised-containers": "/products-applications",
  "/containers-solutions/rail-parcel-vehicle-cargo": "/products-applications",
  "/containers-solutions/application-specific-designs": "/products-applications",
  "/containers-solutions/technical-data-sheets": "/products-applications",
  "/manufacturing/container-manufacturing": "/manufacturing",
  "/manufacturing/design-engineering": "/engineering-quality",
  "/manufacturing/facilities-locations": "/facilities",
  "/manufacturing/testing-quality": "/engineering-quality",
  "/investors": "/investor-relations",
  "/investors/": "/investor-relations",
  "/investors/financial-information": "/investor-relations",
  "/investors/stock-exchange-disclosures": "/investor-relations",
  "/investors/corporate-governance": "/investor-relations",
  "/investors/shareholder-information": "/investor-relations",
  "/investors/ipo-corporate-actions": "/investor-relations",
  "/investors/investor-grievance-contact": "/investor-relations",
  "/investors/meetings-presentations": "/investor-relations",
  "/resources/corporate-profile-brochures": "/resources",
  "/resources/product-data-sheets": "/resources",
  "/resources/quality-certifications": "/resources",
  "/resources/news-media": "/resources",
  "/shivlakha-rail-logistics/cargo-opportunities": "/shivlakha-rail-logistics",
  "/shivlakha-rail-logistics/gati-shakti-cargo-terminal": "/shivlakha-rail-logistics/gati-shakti-terminal",
  "/shivlakha-rail-logistics/inland-container-depot": "/shivlakha-rail-logistics/inland-container-terminal",
  "/business-enquiry": "/contact",
};

/** Resolve the canonical URL for any given path, consolidating aliases to primary pages */
export function resolveCanonicalUrl(path: string = "/"): string {
  const cleanPath = path.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
  const mappedTarget = CANONICAL_TARGET_MAP[cleanPath] || cleanPath;
  if (mappedTarget === "/" || mappedTarget === "") {
    return `${CANONICAL_DOMAIN}/`;
  }
  return `${CANONICAL_DOMAIN}${mappedTarget.startsWith("/") ? mappedTarget : `/${mappedTarget}`}`;
}

/** Determines whether a URL is a primary indexable page or should be tagged noindex */
export function isRouteIndexable(path: string = "/"): boolean {
  const cleanPath = path.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
  return (PRIMARY_CANONICAL_ROUTES as readonly string[]).includes(cleanPath);
}

export interface OgImageMetadata {
  url: string;
  alt: string;
  width: number;
  height: number;
  type: string;
}

/** High-contrast authentic social preview assets mapped by route */
export function getRouteSocialImage(path: string = "/"): OgImageMetadata {
  const cleanPath = path.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";

  switch (cleanPath) {
    case "/our-journey":
      return {
        url: `${CANONICAL_DOMAIN}/assets/company/2016-Indian-Railways-Plan-to-Introduce-Dwarf-ContainersDesigned-and-Developed-by-Shri-Naresh-Kumar-Director-Kalyani-Cast-Tech.jpg`,
        alt: "Kalyani Cast Tech Corporate Evolution & Dwarf Container Milestone",
        width: 1200,
        height: 630,
        type: "image/jpeg",
      };
    case "/leadership":
      return {
        url: `${CANONICAL_DOMAIN}/assets/leadership/naresh-kumar.jpeg`,
        alt: "Mr. Naresh Kumar, Chairman & Managing Director, Kalyani Cast Tech Limited",
        width: 1200,
        height: 630,
        type: "image/jpeg",
      };
    case "/manufacturing":
      return {
        url: `${CANONICAL_DOMAIN}/assets/manufacturing/Steel%20Fabrication%20Hall%20in%20Action.png`,
        alt: "Kalyani Cast Tech Manufacturing Division - Heavy Fabrication Hall",
        width: 1200,
        height: 630,
        type: "image/png",
      };
    case "/facilities":
      return {
        url: `${CANONICAL_DOMAIN}/assets/manufacturing/Rewari%20Kalyani%20Casttech.png`,
        alt: "Rewari Works Principal Manufacturing Plant - Rewari, Haryana",
        width: 1200,
        height: 630,
        type: "image/png",
      };
    case "/products-applications":
      return {
        url: `${CANONICAL_DOMAIN}/assets/containers/20'%20ISO%20Container%20on%20rake.png`,
        alt: "Freight Containers and Industrial Castings Catalogue - Kalyani Cast Tech Limited",
        width: 1200,
        height: 630,
        type: "image/png",
      };
    case "/innovation":
      return {
        url: `${CANONICAL_DOMAIN}/assets/containers/Dwarf%20Container.jpg`,
        alt: "Specialised Double-Stack Dwarf Container Engineering - Kalyani Cast Tech",
        width: 1200,
        height: 630,
        type: "image/jpeg",
      };
    case "/engineering-quality":
      return {
        url: `${CANONICAL_DOMAIN}/assets/manufacturing/Industrial%20Container%20Fabrication%20Workshop.png`,
        alt: "In-House Structural Load Testing and Quality Assurance Rig at Rewari Works",
        width: 1200,
        height: 630,
        type: "image/png",
      };
    case "/gallery":
      return {
        url: `${CANONICAL_DOMAIN}/assets/manufacturing/Steel%20Fabrication%20Hall%20in%20Action.png`,
        alt: "Authentic Visual Archive: Plants, Products, and Terminal Operations",
        width: 1200,
        height: 630,
        type: "image/png",
      };
    case "/shivlakha-rail-logistics":
    case "/shivlakha-rail-logistics/gati-shakti-terminal":
      return {
        url: `${CANONICAL_DOMAIN}/assets/shivlakha/gct-shivlakha-rake-handling-ops.jpg`,
        alt: "Operational Gati Shakti Cargo Terminal (GCT) at Shivlakha, Kachchh, Gujarat",
        width: 1200,
        height: 630,
        type: "image/jpeg",
      };
    case "/shivlakha-rail-logistics/inland-container-terminal":
      return {
        url: `${CANONICAL_DOMAIN}/assets/shivlakha/shivlakha-isometric-masterplan.jpg`,
        alt: "Inland Container Terminal Under Development at Shivlakha, Kachchh - CBIC Approved",
        width: 1200,
        height: 630,
        type: "image/jpeg",
      };
    default:
      return {
        url: `${CANONICAL_DOMAIN}/assets/manufacturing/Rewari%20Kalyani%20Casttech.png`,
        alt: "Kalyani Cast Tech Limited - Industrial Container & Precision Casting Manufacturer",
        width: 1200,
        height: 630,
        type: "image/png",
      };
  }
}

/** Breadcrumb navigation items based on actual routing hierarchy */
export function getRouteBreadcrumbs(path: string = "/") {
  const cleanPath = path.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
  if (cleanPath === "/") {
    return [
      { name: "Home", item: `${CANONICAL_DOMAIN}/` },
    ];
  }

  const items = [{ name: "Home", item: `${CANONICAL_DOMAIN}/` }];

  if (cleanPath.startsWith("/shivlakha-rail-logistics/gati-shakti-terminal")) {
    items.push({ name: "Shivlakha", item: `${CANONICAL_DOMAIN}/shivlakha-rail-logistics` });
    items.push({ name: "Gati Shakti Terminal", item: `${CANONICAL_DOMAIN}/shivlakha-rail-logistics/gati-shakti-terminal` });
  } else if (cleanPath.startsWith("/shivlakha-rail-logistics/inland-container-terminal")) {
    items.push({ name: "Shivlakha", item: `${CANONICAL_DOMAIN}/shivlakha-rail-logistics` });
    items.push({ name: "Inland Container Terminal", item: `${CANONICAL_DOMAIN}/shivlakha-rail-logistics/inland-container-terminal` });
  } else if (cleanPath === "/facilities") {
    items.push({ name: "Manufacturing", item: `${CANONICAL_DOMAIN}/manufacturing` });
    items.push({ name: "Manufacturing Facilities", item: `${CANONICAL_DOMAIN}/facilities` });
  } else if (cleanPath === "/products-applications") {
    items.push({ name: "Manufacturing", item: `${CANONICAL_DOMAIN}/manufacturing` });
    items.push({ name: "Products & Applications", item: `${CANONICAL_DOMAIN}/products-applications` });
  } else if (cleanPath === "/innovation") {
    items.push({ name: "Manufacturing", item: `${CANONICAL_DOMAIN}/manufacturing` });
    items.push({ name: "Innovation", item: `${CANONICAL_DOMAIN}/innovation` });
  } else if (cleanPath === "/engineering-quality") {
    items.push({ name: "Manufacturing", item: `${CANONICAL_DOMAIN}/manufacturing` });
    items.push({ name: "Engineering & Quality", item: `${CANONICAL_DOMAIN}/engineering-quality` });
  } else {
    const titles: Record<string, string> = {
      "/about-us": "About Kalyani",
      "/our-journey": "Our Journey",
      "/leadership": "Board & Management",
      "/manufacturing": "Manufacturing",
      "/investor-relations": "Investor Relations",
      "/gallery": "Gallery",
      "/shivlakha-rail-logistics": "Shivlakha",
      "/contact": "Contact",
      "/resources": "Resources",
    };
    items.push({ name: titles[cleanPath] || "Overview", item: `${CANONICAL_DOMAIN}${cleanPath}` });
  }

  return items;
}

/** Structured JSON-LD schemas validating corporate identity, breadcrumbs and facilities */
export function generateStructuredData(path: string = "/") {
  const canonicalUrl = resolveCanonicalUrl(path);
  const breadcrumbItems = getRouteBreadcrumbs(path);

  // 1. Corporation Entity Schema
  const corporationSchema = {
    "@context": "https://schema.org",
    "@type": "Corporation",
    "@id": `${CANONICAL_DOMAIN}/#corporation`,
    name: "Kalyani Cast Tech Limited",
    legalName: "Kalyani Cast Tech Limited",
    alternateName: "Kalyani Cast Tech",
    url: `${CANONICAL_DOMAIN}/`,
    logo: `${CANONICAL_DOMAIN}/favicon.png`,
    description:
      "Indian manufacturer of freight containers, specialised cargo equipment, and precision castings at Rewari Works, Haryana, with multimodal terminal operations at Shivlakha, Kachchh, Gujarat.",
    identifier: [
      {
        "@type": "PropertyValue",
        name: "CIN",
        value: "L26990DL2012PLC242760",
      },
      {
        "@type": "PropertyValue",
        name: "BSE Scrip Code",
        value: "544023",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "B-144, Second Floor, DDA Shed, Phase-1, Okhla Industrial Area Phase-1",
      addressLocality: "New Delhi",
      postalCode: "110020",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-9650891119",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-9711735302",
        email: "cs@kalyanicasttech.com",
        contactType: "investor relations",
        areaServed: "IN",
      },
    ],
    sameAs: [
      "https://www.bseindia.com/stock-share-price/kalyani-cast-tech-ltd/kct/544023/",
      "https://www.youtube.com/watch?v=7CTzRhpazSQ",
    ],
  };

  // 2. WebSite Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${CANONICAL_DOMAIN}/#website`,
    name: "Kalyani Cast Tech Limited",
    url: `${CANONICAL_DOMAIN}/`,
    publisher: {
      "@id": `${CANONICAL_DOMAIN}/#corporation`,
    },
    inLanguage: "en-IN",
  };

  // 3. BreadcrumbList Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };

  const schemas: any[] = [corporationSchema, websiteSchema, breadcrumbSchema];

  const cleanPath = path.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";

  // Route-specific schemas
  if (cleanPath === "/facilities") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ManufacturingPlant",
      name: "Rewari Manufacturing Works",
      parentOrganization: {
        "@id": `${CANONICAL_DOMAIN}/#corporation`,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Village Mamaria Thethar, Tehsil Khol",
        addressLocality: "Rewari",
        addressRegion: "Haryana",
        postalCode: "123101",
        addressCountry: "IN",
      },
      telephone: "+91-9650891119",
      description:
        "Principal manufacturing facility of Kalyani Cast Tech Limited housing container fabrication sheds, dual induction furnaces, and structural load testing rigs.",
    });
  } else if (cleanPath === "/shivlakha-rail-logistics/gati-shakti-terminal") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Gati Shakti Cargo Terminal (Shivlakha)",
      parentOrganization: {
        "@id": `${CANONICAL_DOMAIN}/#corporation`,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Khasra No. 438, Village Shivlakha, Taluka Bhachau",
        addressLocality: "Kachchh",
        addressRegion: "Gujarat",
        postalCode: "370145",
        addressCountry: "IN",
      },
      description:
        "Operational 30-acre rail-linked Gati Shakti Terminal inaugurated on 15 September 2026, handling bulk cargo, general commodities, and industrial container movements.",
    });
  } else if (cleanPath === "/contact") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contact & Commercial Enquiry",
      url: canonicalUrl,
      mainEntity: {
        "@id": `${CANONICAL_DOMAIN}/#corporation`,
      },
    });
  } else if (cleanPath === "/about-us") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About Kalyani Cast Tech Limited",
      url: canonicalUrl,
      mainEntity: {
        "@id": `${CANONICAL_DOMAIN}/#corporation`,
      },
    });
  }

  return schemas;
}
