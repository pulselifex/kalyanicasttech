import { Train, Ship, Package, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./SiteLink";
import { CORPORATE } from "@/data/verifiedFacts";

/**
 * AudienceRouterStrip — 4 clear B2B/investor pathways off the homepage.
 * Routes each visitor type to the most relevant deep page.
 */
const PATHWAYS = [
  {
    id: "cto",
    icon: Train,
    title: "Container Train Operators (CTOs)",
    desc: "Rake turnaround, TXR support, KEGS Base Depot nomination and on-site Container M&R at the Shivlakha Gati Shakti Terminal.",
    cta: "CTO Terminal Services",
    href: "/shivlakha-rail-logistics",
    tone: "text-[#1b4b96]",
  },
  {
    id: "shipper",
    icon: Ship,
    title: "EXIM & Domestic Shippers",
    desc: "Rail-linked cargo movement via the operational GCT (KEGS) and the upcoming 30-acre Customs Inland Container Depot.",
    cta: "Explore Cargo Solutions",
    href: "/shivlakha-rail-logistics/cargo-opportunities",
    tone: "text-emerald-700",
  },
  {
    id: "buyer",
    icon: Package,
    title: "Container & Casting Buyers",
    desc: "ISO 1496 freight containers, specialised dwarf/coiltainer designs and ISO 1161 corner castings from our certified foundry.",
    cta: "View Catalogue",
    href: "/products-applications",
    tone: "text-[#1b4b96]",
  },
  {
    id: "investor",
    icon: TrendingUp,
    title: "Investors",
    desc: `${CORPORATE.listingSymbolLine} — annual reports, financial results, shareholding and statutory disclosures.`,
    cta: "Investor Relations",
    href: "/investor-relations",
    tone: "text-emerald-700",
  },
] as const;

export function AudienceRouterStrip({ className = "" }: { className?: string }) {
  return (
    <section
      id="audience-router"
      aria-label="Find your pathway"
      className={`bg-white py-14 border-b border-[#d9dfe6] ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
            Who Are You?
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
            Start With Your Requirement
          </h2>
          <p className="mt-3 text-base text-[#44505e] leading-relaxed">
            Four pathways to the information, specifications or team you need.
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PATHWAYS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.id}
                className="group flex flex-col rounded-xl border border-[#d9dfe6] bg-white p-5 shadow-xs transition-all hover:border-[#1b4b96] hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f8fafc] border border-[#d9dfe6]">
                  <Icon className={`h-5 w-5 ${p.tone}`} />
                </div>
                <h3 className="mt-4 font-display text-base font-bold leading-snug text-[#101820]">
                  {p.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-[#44505e] leading-relaxed">
                  {p.desc}
                </p>
                <div className="mt-4 pt-3 border-t border-[#f1f4f8]">
                  <SiteLink
                    to={p.href}
                    className="inline-flex items-center text-sm font-bold text-[#1b4b96] group-hover:underline"
                  >
                    {p.cta} <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </SiteLink>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AudienceRouterStrip;
