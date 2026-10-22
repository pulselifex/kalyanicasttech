import pagesData from "./pages.json";
import { getCanonicalUrl } from "./site-config";

export type Block = { p?: string; li?: string };
export type Section = { heading: string; body: Block[] };
export type PageContent = {
  area: string;
  name: string;
  url: string;
  seoTitle: string;
  meta: string;
  h1: string;
  hero?: string;
  sections: Section[];
  primaryCta?: string;
  secondaryCta?: string;
  links: { label: string; to: string }[];
  visual?: string;
};

export const pages = pagesData as PageContent[];

export function getPage(url: string): PageContent {
  const page = pages.find((p) => p.url === url);
  if (!page) throw new Error(`No content for ${url}`);
  return page;
}

export function pageHead(url: string) {
  const p = getPage(url);
  return {
    links: [
      {
        rel: "canonical",
        href: getCanonicalUrl(url),
      },
    ],
    meta: [
      { title: p.seoTitle },
      { name: "description", content: p.meta },
      { property: "og:title", content: p.seoTitle },
      { property: "og:description", content: p.meta },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

export type NavGroup = { label: string; to: string; children: { label: string; to: string }[] };

const group = (label: string, to: string, prefix: string): NavGroup => ({
  label,
  to,
  children: pages
    .filter((p) => p.url === to || p.url.startsWith(prefix + "/"))
    .map((p) => ({ label: p.name, to: p.url })),
});

export const navGroups: NavGroup[] = [
  group("Company", "/company", "/company"),
  group("Containers & Castings", "/containers-solutions", "/containers-solutions"),
  group("Manufacturing & Quality", "/manufacturing", "/manufacturing"),
  group("Shivlakha Platform", "/shivlakha-rail-logistics", "/shivlakha-rail-logistics"),
  group("Resources", "/resources", "/resources"),
];

export const investorGroup = group("Investor Relations", "/investors", "/investors");

/** Maps a CTA label to the most relevant page. */
export function ctaTarget(label: string, page: PageContent): string {
  const l = label.toLowerCase();
  if (/enquir|discuss|talk|requirement|contact|request a/.test(l) && !/data sheet/.test(l))
    return /investor|grievance/.test(l)
      ? "/investors/investor-grievance-contact"
      : "/business-enquiry";
  if (/data sheet/.test(l)) return "/containers-solutions/technical-data-sheets";
  const match = pages.find((p) => l.includes(p.name.toLowerCase()));
  if (match) return match.url;
  if (/container/.test(l)) return "/containers-solutions";
  if (/shivlakha/.test(l)) return "/shivlakha-rail-logistics";
  if (/manufactur/.test(l)) return "/manufacturing";
  if (/investor/.test(l)) return "/investors";
  return page.links[0]?.to ?? "/contact";
}

export const isPlaceholder = (text: string) => text.trim().startsWith("[Placeholder");
