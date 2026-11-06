import { describe, it, expect } from "vitest";
import { pageHead, pages } from "@/content/site";
import {
  CANONICAL_DOMAIN,
  PRIMARY_CANONICAL_ROUTES,
  resolveCanonicalUrl,
  isRouteIndexable,
  getRouteSocialImage,
  generateStructuredData,
} from "@/content/seo-metadata";

describe("WP-5B.25: SEO, SMO & AIEO Metadata Architecture", () => {
  it("enforces exact 16 primary canonical routes", () => {
    expect(PRIMARY_CANONICAL_ROUTES).toHaveLength(16);
  });

  it("resolves canonical URLs to canonical production domain https://kalyanicasttech.com", () => {
    expect(resolveCanonicalUrl("/")).toBe("https://kalyanicasttech.com/");
    expect(resolveCanonicalUrl("/about-us")).toBe("https://kalyanicasttech.com/about-us");
    expect(resolveCanonicalUrl("/facilities")).toBe("https://kalyanicasttech.com/facilities");
    expect(resolveCanonicalUrl("/products-applications")).toBe(
      "https://kalyanicasttech.com/products-applications"
    );
    expect(resolveCanonicalUrl("/shivlakha-rail-logistics/gati-shakti-terminal")).toBe(
      "https://kalyanicasttech.com/shivlakha-rail-logistics/gati-shakti-terminal"
    );
  });

  it("consolidates legacy subpages to primary canonical targets", () => {
    expect(resolveCanonicalUrl("/company/our-journey")).toBe(
      "https://kalyanicasttech.com/our-journey"
    );
    expect(resolveCanonicalUrl("/containers-solutions/standard-containers")).toBe(
      "https://kalyanicasttech.com/products-applications"
    );
    expect(resolveCanonicalUrl("/investors/financial-information")).toBe(
      "https://kalyanicasttech.com/investor-relations"
    );
  });

  it("marks primary routes indexable and legacy subpages as non-indexable", () => {
    expect(isRouteIndexable("/")).toBe(true);
    expect(isRouteIndexable("/facilities")).toBe(true);
    expect(isRouteIndexable("/company/our-journey")).toBe(false);
    expect(isRouteIndexable("/containers-solutions/standard-containers")).toBe(false);
  });

  it("provides complete Open Graph, Twitter cards and JSON-LD schemas across all 16 canonical routes", () => {
    for (const route of PRIMARY_CANONICAL_ROUTES) {
      const head = pageHead(route);

      // Canonical link
      const canonical = head.links.find((l) => l.rel === "canonical");
      expect(canonical).toBeDefined();
      expect(canonical?.href).toMatch(/^https:\/\/kalyanicasttech\.com/);

      // Title & Meta Description
      const titleObj = head.meta.find((m) => "title" in m);
      const descObj = head.meta.find((m) => "name" in m && m.name === "description");
      expect(titleObj).toBeDefined();
      expect(descObj).toBeDefined();

      const title = (titleObj as any)?.title;
      const desc = (descObj as any)?.content;
      expect(title.length).toBeGreaterThan(15);
      expect(title.length).toBeLessThanOrEqual(65);
      expect(desc.length).toBeGreaterThanOrEqual(120);
      expect(desc.length).toBeLessThanOrEqual(165);

      // Robots directive
      const robotsObj = head.meta.find((m) => "name" in m && m.name === "robots");
      expect(robotsObj).toBeDefined();
      expect((robotsObj as any)?.content).toContain("index, follow");

      // Open Graph Tags
      const ogSite = head.meta.find((m) => "property" in m && (m as any).property === "og:site_name");
      const ogTitle = head.meta.find((m) => "property" in m && (m as any).property === "og:title");
      const ogDesc = head.meta.find((m) => "property" in m && (m as any).property === "og:description");
      const ogUrl = head.meta.find((m) => "property" in m && (m as any).property === "og:url");
      const ogImage = head.meta.find((m) => "property" in m && (m as any).property === "og:image");

      expect((ogSite as any)?.content).toBe("Kalyani Cast Tech Limited");
      expect((ogTitle as any)?.content).toBe(title);
      expect((ogDesc as any)?.content).toBe(desc);
      expect((ogUrl as any)?.content).toBe(canonical?.href);
      expect((ogImage as any)?.content).toMatch(/^https:\/\/kalyanicasttech\.com\/assets\//);

      // Twitter Card Tags
      const twCard = head.meta.find((m) => "name" in m && m.name === "twitter:card");
      const twTitle = head.meta.find((m) => "name" in m && m.name === "twitter:title");
      const twImage = head.meta.find((m) => "name" in m && m.name === "twitter:image");
      expect((twCard as any)?.content).toBe("summary_large_image");
      expect((twTitle as any)?.content).toBe(title);
      expect((twImage as any)?.content).toMatch(/^https:\/\/kalyanicasttech\.com\/assets\//);

      // Structured Data (JSON-LD)
      expect(head.scripts).toBeDefined();
      expect(head.scripts.length).toBeGreaterThanOrEqual(3);

      const parsedSchemas = head.scripts.map((s) => JSON.parse((s as any).children));
      const types = parsedSchemas.map((s) => s["@type"]);

      expect(types).toContain("Corporation");
      expect(types).toContain("WebSite");
      expect(types).toContain("BreadcrumbList");

      // Verify Corporation details
      const corp = parsedSchemas.find((s) => s["@type"] === "Corporation");
      expect(corp.name).toBe("Kalyani Cast Tech Limited");
      expect(corp.identifier.some((id: any) => id.value === "L26990DL2012PLC242760")).toBe(true);
      expect(corp.identifier.some((id: any) => id.value === "544023")).toBe(true);
    }
  });

  it("injects ManufacturingPlant schema specifically on /facilities", () => {
    const head = pageHead("/facilities");
    const parsedSchemas = head.scripts.map((s) => JSON.parse((s as any).children));
    const plant = parsedSchemas.find((s) => s["@type"] === "ManufacturingPlant");
    expect(plant).toBeDefined();
    expect(plant.name).toBe("Rewari Manufacturing Works");
    expect(plant.address.postalCode).toBe("123101");
  });

  it("injects LocalBusiness schema specifically on Gati Shakti Terminal route", () => {
    const head = pageHead("/shivlakha-rail-logistics/gati-shakti-terminal");
    const parsedSchemas = head.scripts.map((s) => JSON.parse((s as any).children));
    const terminal = parsedSchemas.find((s) => s["@type"] === "LocalBusiness");
    expect(terminal).toBeDefined();
    expect(terminal.name).toContain("Gati Shakti");
    expect(terminal.description).toContain("Operational 30-acre");
  });

  it("ensures no unapproved Kolkata office exists in /contact meta description", () => {
    const head = pageHead("/contact");
    const descObj = head.meta.find((m) => "name" in m && m.name === "description");
    const desc = (descObj as any)?.content || "";
    expect(desc.toLowerCase()).not.toContain("kolkata");
  });
});
