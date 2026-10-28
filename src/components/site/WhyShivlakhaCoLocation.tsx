import { Factory, Train, Boxes, Building } from "lucide-react";
import { SiteLink } from "./SiteLink";

export const CO_LOCATION_ADVANTAGES = [
  {
    num: "01",
    title: "Zero Empty-Container Repositioning (Factory-on-Siding)",
    tag: "Co-Located Production",
    icon: Factory,
    summary:
      "Container fabrication (220 m × 45 m shed) sits directly alongside the 720 m × 30 m GCT rail wharf on the same plot (Khasra No. 438).",
    detail:
      "Newly built or refurbished containers move straight from the paint booth to the loading platform for first-load dispatch, eliminating empty road haulage from distant yards.",
    stat: "0 km Haul",
    statLabel: "Factory to Rail Wharf",
  },
  {
    num: "02",
    title: "Full-Rake 720 m × 30 m Broad-Gauge Siding & Dual Handling Tracks",
    tag: "Non-Split Rake Operations",
    icon: Train,
    summary:
      "Designed to handle full broad-gauge freight rakes (45 BLC/BLSS wagons) without splitting rakes.",
    detail:
      "Located 7.33 km from Chitrod junction on the Mundra–Kandla–Palanpur rail corridor and directly on NH-27 (~68 km to Deendayal/Kandla Port, ~132 km to Mundra Port).",
    stat: "45 Wagons",
    statLabel: "Single Placement Capacity",
  },
  {
    num: "03",
    title: "Purpose-Built Container Fleet for Regional Cargo",
    tag: "16 Engineered Designs",
    icon: Boxes,
    summary:
      "Direct access to Kalyani's 16 specialized container designs engineered for heavy and high-cube commodities.",
    detail:
      "Includes 80T gross / 71T chassis open-top coiltainers for steel coils and TMT bars, 40'/42' double-stack dwarf containers (1,930 mm height) for electrified OHE routes, 84 Cu.m cotton bale boxes, and 37 m³ bulk hoppers for salt, cement, and minerals.",
    stat: "80 MT Gross",
    statLabel: "Extreme Payload Density",
  },
  {
    num: "04",
    title: "Phased Transition to a 30-Acre Customs-Bonded ICD",
    tag: "CBIC LoI Approved",
    icon: Building,
    summary:
      "Operational domestic Gati Shakti Cargo Terminal (GCT) today, with customs-bonded ICD commissioning underway.",
    detail:
      "Backed by CBIC Letter of Intent (10 September 2026) to commission a 30-acre Inland Container Depot (Target Operational Date: April 2027 / Q1 FY 2027-28; statutory backstop 10 September 2027) for integrated EXIM customs clearance, stuffing, de-stuffing, and bonded storage.",
    stat: "30 Acres",
    statLabel: "Customs-Bonded Enclosure",
  },
];

export function WhyShivlakhaCoLocation({
  summaryOnly = false,
  className = "",
}: {
  summaryOnly?: boolean;
  className?: string;
}) {
  return (
    <section
      id="why-shivlakha"
      className={`scroll-mt-28 rounded-2xl border border-[#b8c9e5] bg-gradient-to-b from-[#f8fafc] to-white p-6 sm:p-10 shadow-sm ${className}`}
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end border-b border-[#d9dfe6] pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
            Platform Economics &middot; Zero Empty Runs
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#101820] sm:text-3xl">
            Why Shivlakha? &mdash; Co-Located Manufacturing &amp; Rail Economics
          </h2>
          <p className="mt-2 max-w-3xl text-xs sm:text-sm leading-relaxed text-[#44505e]">
            Cargo owners, CTOs, and shippers face structural haulage dead-loss when containers must
            be trucked empty from distant storage depots. Kalyani Cast Tech resolves this by
            co-locating heavy container fabrication directly on an operational full-rake broad-gauge
            rail siding.
          </p>
        </div>
        <div className="shrink-0">
          <SiteLink
            to="/contact?type=cargo#enquiry-form"
            className="inline-flex items-center gap-2 rounded-md bg-[#1b4b96] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#143a75]"
          >
            Evaluate Shivlakha Movement &rarr;
          </SiteLink>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CO_LOCATION_ADVANTAGES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.num}
              className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-white p-5 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#f1f4f8] pb-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0e2a55] font-mono text-xs font-bold text-white">
                    {item.num}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1b4b96]">
                    {item.tag}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#ebf3fe] text-[#1b4b96]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-sm font-bold leading-snug text-[#101820]">
                    {item.title}
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#2c3847] font-medium">
                  {item.summary}
                </p>

                {!summaryOnly && (
                  <p className="mt-2 text-[11px] leading-relaxed text-[#556579]">
                    {item.detail}
                  </p>
                )}
              </div>

              <div className="mt-5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-2.5 text-center">
                <span className="block font-mono text-sm font-extrabold text-[#1b4b96]">
                  {item.stat}
                </span>
                <span className="text-[10px] font-medium text-[#64748b]">
                  {item.statLabel}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
