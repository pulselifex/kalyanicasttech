import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, ShieldCheck, Award, Factory, Train, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/our-journey")({
  head: () => pageHead("/our-journey"),
  component: OurJourneyPage,
});

const companyMilestones = [
  {
    year: "Sept 2012",
    title: "Incorporation & Rewari Works Established",
    badge: "Foundation Milestone",
    desc: "Kalyani Cast Tech Limited was incorporated on 20 September 2012 (CIN: L26990DL2012PLC242760). Established a Class A ferrous foundry to IS 12117:1996 and precision machine shop at Village Mamaria Thethar, District Rewari, Haryana, supplying critical components to Indian Railways, power, cement, and core engineering industries.",
    evidence: "Certificate of Incorporation · RoC Delhi & Haryana · CIN: L26990DL2012PLC242760",
    photo: "/assets/manufacturing/Rewari Factory.jpg",
    caption: "Rewari Manufacturing Works (Haryana) — Foundry & Container Fabrication Hall",
  },
  {
    year: "Jan 2014",
    title: "First Commercial Plant Trial Run",
    badge: "Operational Baseline",
    desc: "The integrated commercial trial run at Rewari commenced, proving induction melting furnaces, no-bake chemical sand moulding, and dedicated hydraulic fixtures for freight container underframes and corrugated wall boxing.",
    evidence: "Rewari Plant Operations Record · Plant Commissioning Log",
    photo: "/assets/manufacturing/Steel Fabrication Hall in Action.jpeg",
    caption: "Container Underframe & Side-Wall Fabrication Line at Rewari Works",
  },
  {
    year: "July 2018",
    title: "Pioneering Commercial Double-Stack Dwarf Container Run",
    badge: "Technical Breakthrough",
    desc: "Designed and engineered in-house by Shri Naresh Kumar (Managing Director), the 1,930 mm height low-profile dwarf container enabled the first commercial double-stack freight train service under 25 kV AC electrified overhead equipment (OHE) in July 2018, operating from Kanalus to Rewari on Western Railway.",
    evidence: "Western Railway Commercial Traffic Record · Indian Railways Notification",
    photo: "/assets/rail/Double-Stacked Eco Freight at Sunset.jpeg",
    caption: "Double-Stack Dwarf Container Rake Operating Under Electrified Traction",
  },
  {
    year: "Nov 2023",
    title: "BSE SME Public Listing",
    badge: "Public Governance",
    desc: "Successfully listed on the Bombay Stock Exchange (BSE Limited) SME Platform under Scrip Code 544023. Transitioned into an institutionally audited public company with statutory corporate governance, board committees, and transparent shareholder reporting.",
    evidence: "BSE SME Listing Confirmation · Scrip Code: 544023 · ISIN: INE0N6U01018",
    photo: "/assets/company/NK & Rly Minister.jpg",
    caption: "Corporate Leadership with Ministry of Railways & Regulatory Authorities",
  },
  {
    year: "Aug–Sept 2026",
    title: "Shivlakha GCT Commissioning & Inaugural Commercial Rake",
    badge: "Terminal Commissioning",
    desc: "Commissioned the rail-linked multi-modal platform at Village Shivlakha, Kachchh, Gujarat via wholly owned subsidiary KMT Engineering Pvt. Ltd. Western Railway notified commercial terminal alpha code KEGS (numeric: 08524078). On 15 September 2026, the first commercial freight rake was officially inaugurated and flagged off by Hon'ble Minister of Railways Shri Ashwini Vaishnaw at the 720 m × 30 m broad-gauge siding.",
    evidence: "Western Railway Terminal Notification · Commercial Rake Inauguration Record",
    photo: "/assets/shivlakha/Shivlakha GCT Rail Terminal.jpeg",
    caption: "Shivlakha Gati Shakti Cargo Terminal (GCT) — Broad-Gauge Siding & Container Yard",
  },
  {
    year: "Oct 2026 Onwards",
    title: "Regulatory Approvals for ICD & Specialized Wagons",
    badge: "Strategic Expansion",
    desc: "Central Board of Indirect Taxes and Customs (CBIC) issued formal Letter of Intent (10 September 2026) for the 30-acre Inland Container Depot (management target Q1 FY28). On 26 October 2026, RDSO (Ministry of Railways) granted Stage-I Concept Design Approval for specialized freight railway wagons engineered to carry ISO, domestic, and dwarf containers, supported by ~2,400 wagons/annum planned capacity at Shivlakha.",
    evidence: "CBIC Letter of Intent · RDSO Stage-I Concept Approval Notification",
    photo: "/assets/containers/Next-Generation Container Wagon Design.png",
    caption: "Next-Generation Rolling Stock Wagon Design Under Development at Shivlakha",
  },
];

export function OurJourneyPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-24">
      {/* ============================================================ */}
      {/* Hero Banner                                                  */}
      {/* ============================================================ */}
      <div className="relative overflow-hidden bg-[#0e2a55] px-5 py-16 text-white sm:py-20 lg:px-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative mx-auto max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-2 text-xs font-mono text-white/70"
          >
            <SiteLink to="/" className="hover:text-amber-300">
              Home
            </SiteLink>
            <span>/</span>
            <span className="text-amber-300">Our Journey</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Company Milestones · Growth &amp; Operational Evolution
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Our Journey: From Foundry to Rail-Linked Logistics
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            A chronological timeline of key milestones in Kalyani&apos;s growth and industrial development,
            from establishing our ferrous foundry and container fabrication lines in Rewari to developing
            India&apos;s pioneering dwarf container and commissioning the Shivlakha rail platform.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/manufacturing">
                Explore Manufacturing <ArrowRight className="ml-2 h-4 w-4" />
              </SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
            >
              <SiteLink to="/shivlakha-rail-logistics">
                View Shivlakha Platform
              </SiteLink>
            </Button>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* Visual Timeline Section                                      */}
      {/* ============================================================ */}
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <p className="eyebrow text-[#1b4b96]">Chronological Development Ledger</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#101820] sm:text-4xl">
            Key Developments Across 14+ Years
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#44505e]">
            Key milestones in Kalyani&apos;s growth and industrial development, grounded in official corporate filings,
            Western Railway traffic records, Indian Register of Shipping reports, and statutory notifications.
          </p>
        </div>

        <div className="relative border-l-2 border-[#b8c9e5] ml-4 md:ml-32 space-y-12">
          {companyMilestones.map((ms, idx) => (
            <div key={idx} className="relative pl-6 md:pl-10">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-white bg-[#1b4b96] shadow-sm" />

              {/* Year Stamp Pill on Desktop (aligned to left) */}
              <div className="hidden md:block absolute -left-36 top-0 w-24 text-right">
                <span className="font-mono text-sm font-bold text-[#1b4b96] bg-[#ebf3fe] px-2.5 py-1 rounded">
                  {ms.year}
                </span>
              </div>

              {/* Content Card with Visual-First Layout */}
              <div className="overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md">
                <div className="grid gap-6 md:grid-cols-12 md:items-center">
                  {/* Left: Authentic Photography */}
                  <div className="md:col-span-5 bg-slate-100 aspect-[16/10] overflow-hidden">
                    <img
                      src={ms.photo}
                      alt={ms.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Right: Milestone Narrative */}
                  <div className="md:col-span-7 p-6 md:pl-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="md:hidden font-mono text-xs font-bold text-[#1b4b96] bg-[#ebf3fe] px-2 py-0.5 rounded">
                        {ms.year}
                      </span>
                      <span className="rounded-full border border-emerald-400/40 bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-800">
                        {ms.badge}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-bold text-[#101820]">
                      {ms.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#44505e] sm:text-base">
                      {ms.desc}
                    </p>

                    <div className="mt-4 rounded bg-[#f8fafc] border border-[#e2e8f0] p-2.5 text-xs font-mono text-[#556579]">
                      <span className="font-bold text-[#1b4b96]">Document Reference:</span>{" "}
                      {ms.evidence}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Current Strategic Direction Callout */}
        <div className="mt-16 rounded-2xl border border-[#b8c9e5] bg-gradient-to-r from-[#0e2a55] to-[#1b4b96] p-8 text-white shadow-lg">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                Current Strategic Direction
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold">
                Integrating Heavy Manufacturing with Rail Freight Connectivity
              </h3>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/90 leading-relaxed">
                Kalyani Cast Tech continues to advance from single-location component casting into a
                vertically integrated multi-modal platform — providing specialized containers,
                developing rolling-stock wagons, and offering full broad-gauge rake placement directly at
                the factory gate in Shivlakha.
              </p>
            </div>
            <div className="shrink-0 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-11 rounded-md bg-white px-5 text-sm font-bold text-[#0e2a55] hover:bg-amber-300 hover:text-[#0e2a55]"
              >
                <SiteLink to="/shivlakha-rail-logistics">Explore Shivlakha Platform &rarr;</SiteLink>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

