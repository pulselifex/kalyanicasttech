import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { Button } from "@/components/ui/button";
import { GrowthMatrix } from "@/components/site/GrowthMatrix";
import { MilestonesLedger2026 } from "@/components/site/MilestonesLedger2026";
import {
  Package,
  Layers,
  Train,
  CheckCircle2,
  Calendar,
  Building2,
  ShieldCheck,
  ArrowRight,
  Award,
} from "lucide-react";

export const Route = createFileRoute("/about-us")({
  head: () => pageHead("/about-us"),
  component: AboutUsPage,
});

const milestones = [
  {
    year: "Sept 2012",
    title: "Incorporation & Rewari Works Established",
    desc: "Incorporated with a Class A foundry to IS 12117:1996 and machine shop at Village Mamaria Thethar, District Rewari, Haryana, supplying components to Indian Railways, power, cement and core industries.",
    source: "Certificate of Incorporation · CIN: L26990DL2012PLC242760",
  },
  {
    year: "Jan 2014",
    title: "First Plant Commercial Trial Run",
    desc: "The first integrated trial run at the Rewari works commenced, proving foundry melting, no-bake sand moulding, and precision machining lines.",
    source: "Rewari Plant Operations Record",
  },
  {
    year: "July 2018",
    title: "Commercial Double-Stack Dwarf Container Run",
    desc: "First commercial double-stack dwarf container train service operated in July 2018, booked from Kanalus to Rewari. The dwarf container and its FRP composite flooring were designed and engineered in-house.",
    source: "Western Railway Commercial Traffic Record",
  },
  {
    year: "Nov 2023",
    title: "BSE SME Public Listing",
    desc: "Successfully listed on the BSE SME platform under Scrip Code 544023, establishing statutory disclosures, institutional transparency and shareholder accountability.",
    source: "Bombay Stock Exchange (BSE) Listing Record",
  },
  {
    year: "2024 Onwards",
    title: "Shivlakha Rail & Logistics Platform",
    desc: "Development of the rail-linked manufacturing and terminal hub at Village Shivlakha, Kachchh, Gujarat. Container manufacturing and Gati Shakti Cargo Terminal (GCT) are operational; rolling-stock wagon manufacturing and inland depot (ICD) are under development.",
    source: "Shivlakha Site Alignment & Terminal Master Plan",
  },
];

export function AboutUsPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-24">
      {/* ============================================================ */}
      {/* Hero Banner                                                  */}
      {/* ============================================================ */}
      <div className="relative overflow-hidden bg-[#0e2a55] px-5 py-16 text-white sm:py-20 lg:px-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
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
            <span className="text-amber-300">About Us</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            BSE SME: 544023 &middot; Incorporated September 2012
          </div>

          <p className="mt-4 text-xs font-mono font-bold uppercase tracking-widest text-[#5b8def]">
            About Kalyani Cast Tech Limited
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            One company. Two plants. A rail-linked cargo story still being written.
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            From a ferrous foundry and container fabrication plant at Rewari, Haryana to a
            rail-linked manufacturing and multi-modal terminal platform at Shivlakha, Kachchh,
            Gujarat.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/leadership">
                Board &amp; Leadership Team <ArrowRight className="ml-2 h-4 w-4" />
              </SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
            >
              <SiteLink to="/facilities">
                View Operating Facilities
              </SiteLink>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* ============================================================ */}
        {/* Corporate Profile Card & Plant Facade Visual                  */}
        {/* ============================================================ */}
        <div className="mt-12 border border-[#d9dfe6] bg-white p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#1b4b96]">Company Background &amp; Heritage</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
                Engineering Solutions for Industrial Freight
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#44505e] sm:text-base">
                Kalyani Cast Tech Limited (CIN: L26990DL2012PLC242760) is a BSE SME-listed engineering
                and manufacturing company (Scrip Code 544023). We manufacture standard and
                special-application freight containers, cast and machine ferrous components for
                railways and core industries, and operate rail-linked cargo infrastructure in
                Kachchh, Gujarat.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-4 text-xs font-mono sm:grid-cols-4">
                <div>
                  <span className="block text-muted-foreground">FOUNDED</span>
                  <span className="font-bold text-foreground">Sept 2012</span>
                </div>
                <div>
                  <span className="block text-muted-foreground">REWARI WORKS</span>
                  <span className="font-bold text-foreground">5 Acres &middot; 4 Sheds</span>
                </div>
                <div>
                  <span className="block text-muted-foreground">ANNUAL RUN</span>
                  <span className="font-bold text-foreground">≥1,000 ISO/Yr (IRS Base)</span>
                </div>
                <div>
                  <span className="block text-muted-foreground">FOUNDRY CLASS</span>
                  <span className="font-bold text-foreground">IS 12117 Class A</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-border bg-black">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/assets/manufacturing/Rewari Kalyani Casttech.png"
                    alt="Kalyani Cast Tech Rewari Works manufacturing facade"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="border-t border-white/20 bg-[#0e2a55] px-3.5 py-2 font-mono text-[11px] text-white">
                  Rewari Works Manufacturing Facility &middot; Rewari, Haryana
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* Corporate Structure & Subsidiary Relationship                */}
        {/* ============================================================ */}
        <div className="mt-12 border border-[#d9dfe6] bg-white p-6 sm:p-8">
          <div className="border-b border-[#e2e8f0] pb-4">
            <p className="eyebrow text-[#1b4b96]">Statutory Governance &amp; Corporate Structure</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#101820]">
              Parent Entity &amp; Operating Subsidiary Structure
            </h2>
            <p className="mt-2 text-sm text-[#44505e] max-w-3xl leading-relaxed">
              Kalyani Cast Tech Limited functions as the listed holding and operating parent entity, with its wholly owned subsidiary executing dedicated infrastructure and rail terminal operations in Kachchh, Gujarat.
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {/* Parent Card */}
            <div className="rounded-lg border-2 border-[#1b4b96]/30 bg-slate-50/50 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#0e2a55] px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-white">
                    Listed Parent Entity (100%)
                  </span>
                  <span className="font-mono text-xs font-bold text-[#1b4b96]">BSE SME: 544023</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#101820]">
                  Kalyani Cast Tech Limited
                </h3>
                <p className="mt-1 font-mono text-xs text-[#556375]">
                  CIN: L26990DL2012PLC242760 &middot; Inc. Sept 2012
                </p>
                <div className="mt-4 space-y-2 text-sm text-[#44505e]">
                  <p>
                    <strong className="text-[#101820]">Corporate Role:</strong> Public listed parent entity holding corporate assets, engineering IP, foundry accreditations, and group governance.
                  </p>
                  <p>
                    <strong className="text-[#101820]">Direct Operating Facility:</strong> Rewari Works (Bawal Industrial Corridor, Haryana). IS 12117 Class A Ferrous Foundry, container fabrication lines, and ISO 1496 physical testing rig.
                  </p>
                </div>
              </div>
              <div className="mt-6 border-t border-slate-200 pt-3 flex items-center justify-between text-xs font-mono text-[#1b4b96]">
                <span>Status: Listed &amp; Operational</span>
                <span>Ownership: 100% Parent</span>
              </div>
            </div>

            {/* Subsidiary Card */}
            <div className="rounded-lg border-2 border-emerald-600/30 bg-emerald-50/30 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded bg-emerald-800 px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-white">
                    Wholly Owned Subsidiary (WOS)
                  </span>
                  <span className="font-mono text-xs font-bold text-emerald-800">Special Purpose Vehicle</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#101820]">
                  KMT Engineering Private Limited
                </h3>
                <p className="mt-1 font-mono text-xs text-[#556375]">
                  Wholly Owned Operating Subsidiary &middot; Incorporated under Companies Act, 2013
                </p>
                <div className="mt-4 space-y-2 text-sm text-[#44505e]">
                  <p>
                    <strong className="text-[#101820]">Operational Role:</strong> Project SPV and terminal operator for the Shivlakha Integrated Manufacturing &amp; Logistics Platform. Executed Gati Shakti Cargo Terminal (GCT) agreement with Indian Railways (Western Railway, Ahmedabad Division) under IR GCT Policy 2021.
                  </p>
                  <p>
                    <strong className="text-[#101820]">Operating Complex:</strong> Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat. Siding Alpha code <span className="font-mono font-bold text-[#101820]">KEGS</span>, Numerical code <span className="font-mono font-bold text-[#101820]">08524078</span>.
                  </p>
                </div>
              </div>
              <div className="mt-6 border-t border-emerald-200 pt-3 flex items-center justify-between text-xs font-mono text-emerald-800">
                <span>Consolidation: 100% Group Subsidiary</span>
                <span>Location: Shivlakha, Kachchh</span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 3-Pillar Activity Cards per Section 2.3                      */}
        {/* ============================================================ */}
        <div className="mt-14">
          <div className="mb-8">
            <p className="eyebrow text-[#1b4b96]">Core Operations &amp; Capabilities</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              Three Pillars of Our Business
            </h2>
            <p className="mt-2 text-sm text-[#44505e]">
              We keep the status of each activity clear so customers can distinguish an established
              product from an infrastructure facility under phased development.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Pillar 1 */}
            <div className="flex flex-col justify-between border border-[#d9dfe6] bg-white p-7 transition-all hover:border-[#1b4b96]">
              <div>
                <div className="flex h-12 w-12 items-center justify-center bg-[#0e2a55] text-white">
                  <Package className="h-6 w-6" />
                </div>
                <span className="mt-4 inline-block font-mono text-xs font-bold text-[#1b4b96]">
                  Container Fabrication &middot; Operational
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#101820]">
                  Freight Containers
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#44505e]">
                  Standard 20&apos; and 40&apos; ISO containers, 40&apos; and 42&apos; double-stack
                  dwarf containers, heavy open-top coiltainers, 20&apos; tank and hopper containers,
                  and CUBOID parcel and vehicle boxes.
                </p>
              </div>
              <div className="mt-6 border-t border-[#f1f4f8] pt-4">
                <SiteLink
                  to="/products-applications"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1b4b96] hover:underline"
                >
                  Explore Container Portfolio &rarr;
                </SiteLink>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex flex-col justify-between border border-[#d9dfe6] bg-white p-7 transition-all hover:border-[#1b4b96]">
              <div>
                <div className="flex h-12 w-12 items-center justify-center bg-[#0e2a55] text-white">
                  <Layers className="h-6 w-6" />
                </div>
                <span className="mt-4 inline-block font-mono text-xs font-bold text-[#1b4b96]">
                  Ferrous Foundry &middot; Operational
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#101820]">
                  Foundry &amp; Railway Castings
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#44505e]">
                  Container corner castings to ISO 1161 and modified 242 &times; 115 &times; 178 mm
                  dwarf fittings, plus machined railway rolling-stock castings from 20 kg to 2,000
                  kg single pour weight.
                </p>
              </div>
              <div className="mt-6 border-t border-[#f1f4f8] pt-4">
                <SiteLink
                  to="/manufacturing"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1b4b96] hover:underline"
                >
                  Foundry Capabilities &rarr;
                </SiteLink>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex flex-col justify-between border border-[#d9dfe6] bg-white p-7 transition-all hover:border-[#1b4b96]">
              <div>
                <div className="flex h-12 w-12 items-center justify-center bg-[#0e2a55] text-white">
                  <Train className="h-6 w-6" />
                </div>
                <span className="mt-4 inline-block font-mono text-xs font-bold text-amber-600">
                  Integrated Rail Hub &middot; Phased Development
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#101820]">
                  Shivlakha Integrated Rail &amp; Logistics Hub
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#44505e]">
                  Connecting container fabrication with an active broad-gauge rail siding and Gati
                  Shakti Cargo Terminal (GCT) in Kachchh, Gujarat, with wagon manufacturing and ICD
                  under phased development.
                </p>
              </div>
              <div className="mt-6 border-t border-[#f1f4f8] pt-4">
                <SiteLink
                  to="/shivlakha-rail-logistics"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1b4b96] hover:underline"
                >
                  Platform Status &rarr;
                </SiteLink>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 3-Horizon Capability & Growth Matrix                         */}
        {/* ============================================================ */}
        <GrowthMatrix className="mt-20 border-t border-[#d9dfe6] pt-16" />

        {/* ============================================================ */}
        {/* Visual Milestone Timeline Strip                              */}
        {/* ============================================================ */}
        <div className="mt-20">
          <div className="mb-8">
            <p className="eyebrow text-[#1b4b96]">Operational Heritage &amp; Milestone Timeline</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              How the Business Developed
            </h2>
            <p className="mt-2 text-xs text-[#44505e]">
              Every date traces to a verified company record, a dated press report or the BSE
              listing record.
            </p>
          </div>

          <div className="space-y-6">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className="relative flex flex-col md:flex-row gap-6 border border-[#d9dfe6] bg-white p-6 transition-all hover:border-[#1b4b96]"
              >
                <div className="md:w-52 shrink-0">
                  <span className="inline-flex items-center gap-1.5 bg-[#0e2a55] px-3.5 py-1 text-xs font-mono font-bold text-white">
                    <Calendar className="h-3.5 w-3.5" />
                    {m.year}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold text-[#101820]">{m.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#44505e]">{m.desc}</p>
                  <p className="mt-3 font-mono text-[11px] text-[#1b4b96]">Source: {m.source}</p>
                </div>
              </div>
            ))}
          </div>

          <MilestonesLedger2026 className="mt-8" />
        </div>

        {/* ============================================================ */}
        {/* Navigation Callout                                           */}
        {/* ============================================================ */}
        <div className="mt-16 border border-[#b8c9e5] bg-gradient-to-r from-[#ebf3fe] to-white p-8 sm:flex sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-xl font-bold text-[#101820]">
              Explore Our Operating Infrastructure
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#44505e]">
              Learn more about our Rewari works, manufacturing equipment, and test rig.
            </p>
          </div>
          <div className="mt-6 sm:mt-0 sm:shrink-0 flex gap-3">
            <Button
              asChild
              className="h-10 rounded-none bg-[#1b4b96] text-xs font-semibold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/manufacturing">Rewari Plant Works &rarr;</SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-10 rounded-none border-[#d9dfe6] text-xs font-semibold text-[#101820]"
            >
              <SiteLink to="/contact">Contact Office</SiteLink>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
