import { useState } from "react";
import {
  ArrowRight,
  Package,
  Train,
  Factory,
  Boxes,
  ShieldCheck,
  FlaskConical,
  FileText,
  Building2,
  Anchor,
  Award,
  Layers,
  ChevronRight,
  Leaf,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./SiteLink";
import { HomeIntegratedHero } from "./HomeIntegratedHero";
import { VerifiedStatsStrip } from "./VerifiedStatsStrip";
import { AudienceRouterStrip } from "./AudienceRouterStrip";
import { TerminalStatusBoard } from "./TerminalStatusBoard";
import { MilestonesTimeline } from "./MilestonesTimeline";
import { EngineeringLabSection } from "@/components/three/EngineeringLabSection";

/* ------------------------------------------------------------------ */
/* Data: Two Business Divisions Architecture                          */
/* ------------------------------------------------------------------ */
const businessDivisions = [
  {
    id: "mfg-division",
    title: "Manufacturing Division",
    subtitle: "Container Manufacturing, Railway Equipment & Precision Castings",
    location: "Rewari Manufacturing Works · Haryana",
    img: "/assets/manufacturing/Rewari Kalyani Casttech.png",
    imgAlt: "Kalyani Cast Tech Rewari Works manufacturing plant and fabrication bays",
    desc: "Rewari Works brings together container manufacturing, railway equipment development and ferrous foundry operations.",
    capabilities: [
      {
        title: "Freight Container Manufacturing",
        desc: "ISO standard, high-cube, open-top coiltainers and custom freight containers.",
      },
      {
        title: "Railway Equipment & Rolling Stock",
        desc: "New Wagon Design has received RDSO Stage-I approval and is progressing through subsequent levels of approval.",
      },
      {
        title: "Foundry Unit & Precision Castings",
        desc: "Ferrous foundry producing container corner castings manufactured as per ISO 1161 specifications, and heavy industrial castings.",
      },
    ],
    link: "/manufacturing",
    linkText: "Explore Manufacturing Capabilities",
    theme: "border-[#1b4b96]/20 bg-white hover:border-[#1b4b96]",
    badgeColor: "bg-[#1b4b96]/10 text-[#1b4b96] border-[#1b4b96]/20",
  },
  {
    id: "terminal-division",
    title: "Terminal Division",
    subtitle: "Rail-Linked Logistics Infrastructure",
    location: "Shivlakha Integrated Platform · Kachchh, Gujarat",
    img: "/assets/shivlakha/terminal-shivlakha-rake-handling-01.jpg",
    imgAlt: "Operational container rake handling at Gati Shakti Terminal Shivlakha private rail siding",
    desc: "150-acre integrated development at Shivlakha, comprising terminal infrastructure, a container and wagon manufacturing shed, and land reserved for future expansion.",
    capabilities: [
      {
        title: "Gati Shakti Cargo Terminal (GCT · KEGS)",
        desc: "Operational private rail-linked cargo terminal (Station Code KEGS, Western Railway PNU–SIOB section) with a dedicated broad-gauge railway siding.",
      },
      {
        title: "30-Acre Customs Inland Container Depot (ICD)",
        desc: "Under Development — CBIC Letter of Intent (LoI) received September 2026; management target Q1 FY 2027–28. Not yet a bonded ICD in service.",
      },
      {
        title: "Integrated Development",
        desc: "5-acre container and wagon manufacturing shed and 85-acre land reserve within the 150-acre master plan.",
      },
    ],
    link: "/shivlakha-rail-logistics",
    linkText: "Explore Terminal Infrastructure",
    theme: "border-emerald-600/20 bg-white hover:border-emerald-600",
    badgeColor: "bg-emerald-500/10 text-emerald-800 border-emerald-500/20",
  },
];

/* ------------------------------------------------------------------ */
/* Data: Services & Capability Grid (compliant, status-explicit)       */
/* ------------------------------------------------------------------ */
const capabilityGrid = [
  {
    id: "containers",
    title: "Containers",
    status: null as string | null,
    tone: "operational" as const,
    desc: "ISO 1496 Series-1 standard, high-cube, open-top coiltainer and custom freight containers.",
  },
  {
    id: "castings",
    title: "Ferrous Castings",
    status: null as string | null,
    tone: "operational" as const,
    desc: "Corner castings manufactured as per ISO 1161 and heavy industrial castings from a Lloyd's Register–approved foundry.",
  },
  {
    id: "wagon",
    title: "Wagon Engineering",
    status: "Under Development — RDSO Stage-I",
    tone: "under-development" as const,
    desc: "New wagon design at Stage-I concept approval; production target Q4 FY 2026–27.",
  },
  {
    id: "gct",
    title: "Operational GCT (KEGS)",
    status: "Operational",
    tone: "operational" as const,
    desc: "Gati Shakti Cargo Terminal, Station Code KEGS, on the Western Railway PNU–SIOB section.",
  },
  {
    id: "icd",
    title: "30-Acre ICD",
    status: "Under Development — CBIC LoI",
    tone: "under-development" as const,
    desc: "Customs Inland Container Depot; CBIC Letter of Intent received, target Q1 FY 2027–28.",
  },
];

/* ------------------------------------------------------------------ */
/* Data: Selected Flagship Product Families                           */
/* ------------------------------------------------------------------ */
const productFamilies = {
  standard: {
    id: "standard",
    name: "Standard ISO Containers",
    tag: "Manufactured to ISO 1496 Series-1 Requirements",
    title: "20' GP & High Cube ISO Freight Containers",
    desc: "Manufactured and designed to comply with ISO 1496 Series-1 requirements. 20-foot GP and high-cube containers for multimodal freight movement.",
    specs: [
      "Corten steel construction",
      "Structural welding and inspection",
      "Verified stacking and payload ratings",
    ],
    img: "/assets/containers/product-20ft-gp-container-01.png",
    imgAlt: "20 Feet GP Standard ISO Container on Rail Rake",
    link: "/products-applications#standard-containers",
  },
  specialised: {
    id: "specialised",
    name: "Specialised Industrial Freight",
    tag: "Heavy Payloads & Severe Environments",
    title: "Heavy Open-Top Coiltainers & Specialised Freight Boxes",
    desc: "Custom freight containers engineered for concentrated steel coils, bulk minerals and heavy industrial cargo.",
    specs: [
      "Integral cradle well saddles for heavy coil cargo",
      "Heavy-duty corner posts and reinforced end frames",
      "Forklift pockets and top-lifting apertures",
    ],
    img: "/assets/containers/product-40ft-open-top-coiltainer-01.jpeg",
    imgAlt: "Specialised Salt and Steel Cargo Container manufactured by Kalyani Cast Tech",
    link: "/products-applications#specialised-containers",
  },
  rail: {
    id: "rail",
    name: "Electrified Rail Logistics",
    tag: "Low-Profile Design",
    title: "Commercial Double-Stack Dwarf Freight Containers",
    desc: "Patented 1,930 mm low-profile container architecture engineered to run double-stacked under 25 kV AC overhead electric equipment on Indian Railways.",
    specs: [
      "1,930 mm low profile maximizing overhead clearance",
      "Operational on Western Railway since July 2018",
      "Compatible with low-deck container flat wagons",
    ],
    img: "/assets/containers/product-40ft-dwarf-side-access-01.png",
    imgAlt: "Patented Double-Stack Dwarf Container for electrified Indian Railways routes",
    link: "/innovation#dwarf-containers",
  },
  castings: {
    id: "castings",
    name: "Precision Castings & Foundry",
    tag: "Manufactured to ISO 1161",
    title: "Corner Castings & Heavy Rolling-Stock Components",
    desc: "High-integrity carbon-manganese steel castings manufactured in an IS 12117 compliant ferrous foundry. Our Corner Castings are manufactured as per ISO 1161 specifications.",
    specs: [
      "Manufactured as per ISO 1161 specifications with Lloyd's Register foundry approval",
      "In-house optical emission spectrometer analysis",
      "Sub-zero Charpy impact and physical tensile testing",
    ],
    img: "/assets/castings/factory-rewari-corner-castings-01.jpg",
    imgAlt: "Corner Castings manufactured as per ISO 1161 specifications at Rewari Works",
    link: "/products-applications#precision-castings",
  },
};

/* ------------------------------------------------------------------ */
/* Data: Dual Operating Facilities Footprint                          */
/* ------------------------------------------------------------------ */
const facilityLocations = [
  {
    name: "Rewari Manufacturing Works",
    state: "Haryana",
    type: "Container Fabrication Plant & Foundry Unit",
    img: "/assets/manufacturing/manufacturing-container-finishing-assembly-01.jpg",
    imgAlt: "Heavy steel fabrication bay at Rewari Works, Haryana",
    desc: "Established production plant housing a ferrous foundry, CNC plate preparation, automated boxing jigs, and structural container test rig.",
    highlights: [
      "Ferrous foundry pouring corner castings manufactured as per ISO 1161 specifications",
      "In-house ISO 1496 structural load-testing facility for container designs",
      "CNC hydraulic press brake and automated welding lines",
      "In-house spectrometer and ultrasonic flaw detection",
    ],
    link: "/facilities#rewari",
    linkText: "View Rewari Works Details",
  },
  {
    name: "Shivlakha Integrated Platform",
    state: "Kachchh, Gujarat",
    type: "150-Acre Rail-Linked Logistics Platform",
    img: "/assets/shivlakha/terminal-shivlakha-rail-siding-01.jpg",
    imgAlt: "Operational broad-gauge railway siding and terminal layout at Shivlakha, Gujarat",
    desc: "150-acre integrated development at Shivlakha, comprising terminal infrastructure, a container and wagon manufacturing shed, and land reserved for future expansion.",
    highlights: [
      "Gati Shakti Cargo Terminal (KEGS): Operational · Dedicated Rail Siding",
      "30 Acres: Customs Inland Container Depot — Under Development (CBIC LoI, Sep 2026)",
      "5 Acres: Container and wagon manufacturing shed",
      "85 Acres: Future expansion reserve (150-Acre Master Plan)",
    ],
    link: "/shivlakha-rail-logistics",
    linkText: "Explore Shivlakha Platform",
  },
];

/* ------------------------------------------------------------------ */
/* Data: Key Statutory Investor Disclosures                           */
/* ------------------------------------------------------------------ */
const investorDisclosures = [
  {
    title: "13th Annual Report (FY 2024-25)",
    category: "Annual Statements",
    date: "September 2025",
    url: "/documents/investors/13th-Annual-Report_FY-2024-2025.pdf",
  },
  {
    title: "Financial Results (Half-Year ended 30.09.2025)",
    category: "Financial Results",
    date: "November 2025",
    url: "/documents/investors/annual-statements/Financial-Results_30.09.2025.pdf",
  },
  {
    title: "Shareholding Pattern (Quarter ended 31.03.2025)",
    category: "Shareholder Information",
    date: "April 2025",
    url: "/documents/investors/Shareholding-pattern_31.03.2025.pdf",
  },
  {
    title: "Code of Conduct & Corporate Governance Policies",
    category: "Governance Policies",
    date: "Statutory Disclosures",
    url: "/investors/corporate-governance",
  },
];

/* ------------------------------------------------------------------ */
/* Data: 3 B2B Commercial Enquiry Personas                            */
/* ------------------------------------------------------------------ */
const enquiryPersonas = [
  {
    title: "Container Fleet Procurement",
    subtitle: "Standard ISO & Specialised Freight",
    desc: "Submit technical specifications for standard ISO dry cargo boxes, high-cube units, dwarf containers, or custom industrial bulk containers.",
    cta: "Inquire Container Fleet",
    href: "/contact#enquiry-form",
    icon: Boxes,
  },
  {
    title: "Precision Castings & Foundry",
    subtitle: "Corner Castings & Rolling Stock",
    desc: "Enquire about Corner Castings manufactured as per ISO 1161 specifications, locomotive brake blocks, or heavy carbon-manganese industrial castings from our ferrous foundry.",
    cta: "Inquire Castings Supply",
    href: "/contact#enquiry-form",
    icon: Factory,
  },
  {
    title: "Terminal Infrastructure & Siding",
    subtitle: "Shivlakha Rail-Linked Platform",
    desc: "Enquire about rail-linked infrastructure, terminal development status, and logistics requirements at our Shivlakha platform.",
    cta: "Enquire About Infrastructure",
    href: "/contact#enquiry-form",
    icon: Train,
  },
];

export function HomePage() {
  const [activeFamily, setActiveFamily] = useState<
    "standard" | "specialised" | "rail" | "castings"
  >("standard");

  const currentProduct = productFamilies[activeFamily];

  return (
    <div className="flex flex-col">
      {/* ============================================================ */}
      {/* SECTION 1: HERO & CORPORATE POSITIONING GATEWAY              */}
      {/* ============================================================ */}
      <HomeIntegratedHero />

      {/* ============================================================ */}
      {/* VERIFIED 4-METRIC STATS STRIP (directly below the fold)      */}
      {/* ============================================================ */}
      <VerifiedStatsStrip />

      {/* ============================================================ */}
      {/* AUDIENCE ROUTER STRIP (4 pathways)                           */}
      {/* ============================================================ */}
      <AudienceRouterStrip />

      {/* ============================================================ */}
      {/* SECTION 2: TWO BUSINESS DIVISIONS ARCHITECTURE SHOWCASE      */}
      {/* ============================================================ */}
      <section
        id="business-divisions"
        className="bg-white py-16 lg:py-24 border-b border-[#d9dfe6]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
              Business Divisions
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#101820] sm:text-3xl lg:text-4xl leading-tight">
              Two Business Divisions. One Integrated Vision.
            </h2>
            <p className="mt-4 text-base text-[#44505e] leading-relaxed">
              Kalyani Cast Tech operates through two divisions: Manufacturing and Terminal.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {businessDivisions.map((division) => (
              <div
                key={division.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border ${division.theme} shadow-xs transition-all duration-300 hover:shadow-xl`}
              >
                <div>
                  {/* High-Resolution Division Photo */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={division.img}
                      alt={division.imgAlt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-bold backdrop-blur-md ${division.badgeColor}`}
                      >
                        {division.location}
                      </span>
                    </div>
                  </div>

                  {/* Division Narrative & Key Capabilities */}
                  <div className="p-6 sm:p-8">
                    <h3 className="font-display text-2xl font-bold text-[#101820]">
                      {division.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-medium text-[#1b4b96]">
                      {division.subtitle}
                    </p>
                    <p className="mt-4 text-sm text-[#44505e] leading-relaxed">
                      {division.desc}
                    </p>

                    <div className="mt-6 space-y-3.5 border-t border-[#d9dfe6]/60 pt-6">
                      {division.capabilities.map((cap) => (
                        <div key={cap.title} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1b4b96]" />
                          <div>
                            <strong className="text-sm font-semibold text-[#101820]">
                              {cap.title}:
                            </strong>{" "}
                            <span className="text-sm text-[#44505e]">
                              {cap.desc}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Clear Action Link */}
                <div className="border-t border-[#f1f4f8] bg-[#f8fafc] p-5 sm:px-8">
                  <Button
                    asChild
                    className="w-full sm:w-auto h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-semibold text-white hover:bg-[#143a75] shadow-xs"
                  >
                    <SiteLink to={division.link}>
                      {division.linkText} <ArrowRight className="ml-2 h-4 w-4" />
                    </SiteLink>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3: SERVICES & CAPABILITY GRID (status-explicit)       */}
      {/* ============================================================ */}
      <section
        id="capability-grid"
        className="bg-[#f8fafc] py-14 border-b border-[#d9dfe6]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
              Services &amp; Capabilities
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
              What We Build &amp; Operate
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {capabilityGrid.map((cap) => (
              <div
                key={cap.id}
                className="flex flex-col rounded-xl border border-[#d9dfe6] bg-white p-5 shadow-xs transition-all hover:border-[#1b4b96] hover:shadow-md"
              >
                <h3 className="font-display text-base font-bold text-[#101820]">
                  {cap.title}
                </h3>
                {cap.status && (
                  <span
                    className={`mt-2 inline-flex w-fit items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                      cap.tone === "operational"
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                        : "border-amber-600 bg-amber-50 text-amber-900"
                    }`}
                  >
                    {cap.tone === "operational" ? "✔" : "◐"} {cap.status}
                  </span>
                )}
                <p className="mt-2.5 flex-1 text-xs text-[#44505e] leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3B: TERMINAL OPERATIONS BOARD (compact teaser)        */}
      {/* ============================================================ */}
      <section
        id="terminal-board-teaser"
        className="bg-white py-14 border-b border-[#d9dfe6]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TerminalStatusBoard compact />
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3C: MILESTONES & PROOFS TIMELINE (teaser)            */}
      {/* ============================================================ */}
      <section
        id="milestones-teaser"
        className="bg-[#f1f4f8] py-14 border-b border-[#d9dfe6]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MilestonesTimeline limit={3} />
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3D: SUSTAINABILITY TEASER BAND                       */}
      {/* ============================================================ */}
      <section
        id="sustainability-teaser"
        data-testid="sustainability-teaser"
        className="bg-white py-14 border-b border-[#d9dfe6]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#d9dfe6] bg-[#f8fafc] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-emerald-600/10 text-emerald-700">
                <Leaf className="h-5 w-5" />
              </span>
              <div>
                <p className="eyebrow text-emerald-700">Sustainability</p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#101820] sm:text-2xl">
                  Lower-carbon freight, engineered from box to track.
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#44505e]">
                  Electric rail modal shift, high-payload double-stack containers, SS-304 asset
                  longevity and clean cold-chain technology — grounded in verified facts and cited
                  public benchmarks.
                </p>
              </div>
            </div>
            <SiteLink
              to="/sustainability"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800"
            >
              Explore Sustainability <ArrowRight className="h-4 w-4" />
            </SiteLink>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4: SELECTED FLAGSHIP PRODUCT FAMILIES SHOWCASE        */}
      {/* ============================================================ */}
      <section
        id="product-families"
        className="bg-white py-16 lg:py-24 border-b border-[#d9dfe6]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                Capabilities &amp; Products
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#101820] sm:text-3xl lg:text-4xl">
                Container Manufacturing &amp; Rolling Stock
              </h2>
              <p className="mt-3 max-w-2xl text-base text-[#44505e] leading-relaxed">
                Standard and specialised freight containers, railway equipment and precision castings.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="h-11 shrink-0 border-[#d9dfe6] bg-white text-[#101820] hover:border-[#1b4b96] hover:bg-slate-50 font-semibold"
            >
              <SiteLink to="/products-applications">
                Explore Product Catalogue <ArrowRight className="ml-2 h-4 w-4" />
              </SiteLink>
            </Button>
          </div>

          {/* Interactive Category Selector Tabs */}
          <div className="mt-10 flex flex-wrap gap-2.5 border-b border-[#d9dfe6] pb-4">
            {Object.values(productFamilies).map((family) => {
              const isActive = activeFamily === family.id;
              return (
                <button
                  key={family.id}
                  onClick={() =>
                    setActiveFamily(
                      family.id as "standard" | "specialised" | "rail" | "castings"
                    )
                  }
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-[#1b4b96] text-white shadow-xs"
                      : "bg-[#f8fafc] text-[#44505e] hover:bg-slate-100 hover:text-[#101820]"
                  }`}
                >
                  {family.name}
                </button>
              );
            })}
          </div>

          {/* Dynamic Media Showcase (Large Split Layout) */}
          <div className="mt-8 rounded-2xl border border-[#d9dfe6] bg-[#f8fafc] p-6 sm:p-8 lg:p-10">
            <div className="space-y-8">
              {/* Product Visual Asset (Full Width) */}
              <div>
                <div className="group relative overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-xs aspect-[16/10] animate-cinematic-enter">
                  <img
                    src={currentProduct.img}
                    alt={currentProduct.imgAlt}
                    className="h-full w-full object-cover cinematic-ken-burns"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 scrim-cinematic-subtle" />
                </div>
              </div>

              {/* Product Technical Narrative (Full Width) */}
              <div className="flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center rounded-full border border-blue-500/20 bg-blue-50 px-3 py-1 font-mono text-xs font-bold text-[#1b4b96]">
                    {currentProduct.tag}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#101820]">
                    {currentProduct.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#44505e] leading-relaxed">
                    {currentProduct.desc}
                  </p>

                  <div className="mt-6 space-y-2.5">
                    {currentProduct.specs.map((spec) => (
                      <div key={spec} className="flex items-start gap-2">
                        <ChevronRight className="h-4 w-4 shrink-0 text-[#1b4b96] mt-0.5" />
                        <span className="text-xs sm:text-sm font-medium text-[#101820]">
                          {spec}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#d9dfe6]">
                  <Button
                    asChild
                    className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-semibold text-white hover:bg-[#143a75]"
                  >
                    <SiteLink to={currentProduct.link}>
                      View Specifications in Catalogue <ArrowRight className="ml-2 h-4 w-4" />
                    </SiteLink>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 text-xs text-[#718096] italic">
            * Note: Certain specialized container designs and rail wagon concepts represent custom engineering solutions developed to client operational specifications.
          </p>

          {/* Interactive 3D Engineering Lab (verified hero models) */}
          <EngineeringLabSection className="mt-12" />
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5: DUAL OPERATING LOCATIONS & TERMINAL FOOTPRINT      */}
      {/* ============================================================ */}
      <section
        id="operating-locations"
        className="bg-[#f1f4f8] py-16 lg:py-24 border-b border-[#d9dfe6]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
              Infrastructure &amp; Plant Locations
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#101820] sm:text-3xl lg:text-4xl leading-tight">
              Our Facilities
            </h2>
            <p className="mt-4 text-base text-[#44505e] leading-relaxed">
              Manufacturing at Rewari, Haryana, and an integrated rail-linked development at Shivlakha, Gujarat.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {facilityLocations.map((loc) => (
              <div
                key={loc.name}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d9dfe6] bg-white shadow-xs transition-all hover:border-[#1b4b96] hover:shadow-lg"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={loc.img}
                      alt={loc.imgAlt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="rounded-full bg-[#0e2a55]/90 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur-md">
                        {loc.state}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <span className="font-mono text-xs font-bold text-[#1b4b96]">
                      {loc.type}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#101820]">
                      {loc.name}
                    </h3>
                    <p className="mt-3 text-sm text-[#44505e] leading-relaxed">
                      {loc.desc}
                    </p>

                    <div className="mt-6 space-y-2.5 border-t border-[#d9dfe6] pt-6">
                      {loc.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1b4b96]" />
                          <span className="text-sm font-medium text-[#101820]">
                            {h}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#f1f4f8] bg-[#f8fafc] p-5 sm:px-8">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full sm:w-auto h-11 border-[#d9dfe6] bg-white text-[#101820] hover:border-[#1b4b96] hover:bg-slate-50 font-semibold"
                  >
                    <SiteLink to={loc.link}>
                      {loc.linkText} <ArrowRight className="ml-2 h-4 w-4" />
                    </SiteLink>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#556579] text-center max-w-3xl mx-auto">
            * Commercial freight movement at the Gati Shakti Terminal is subject to railway operating arrangements and scheduling. The 30-acre Customs Inland Container Depot is under active planning and construction backed by a CBIC Letter of Intent (LoI) received in September 2026.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 6: ENGINEERING RIGOR, TESTING RIG & CERTIFICATIONS    */}
      {/* ============================================================ */}
      <section
        id="engineering-rigor"
        className="bg-white py-16 lg:py-24 border-b border-[#d9dfe6]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {/* Full-Width: Authentic Workshop / Testing Bay Image */}
            <div>
              <div className="group relative overflow-hidden rounded-2xl border border-[#d9dfe6] bg-slate-100 shadow-md aspect-[16/10] animate-cinematic-enter">
                <img
                  src="/assets/manufacturing/manufacturing-container-mig-welding-01.jpg"
                  alt="Industrial container fabrication workshop and testing bay at Rewari Works"
                  className="h-full w-full object-cover cinematic-ken-burns"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 scrim-cinematic-hero" />
                <div className="absolute bottom-4 left-4 right-4 z-10 rounded-xl border border-white/20 bg-[#07162c]/90 p-4 text-white backdrop-blur-md">
                  <span className="font-mono text-xs font-bold text-blue-300">
                    Structural Load Testing
                  </span>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-white/90">
                    In-house structural load testing for container designs.
                  </p>
                </div>
              </div>
            </div>

            {/* Accredited Frameworks & Credentials */}
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                Industrial Discipline &amp; Compliance
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#101820] sm:text-3xl lg:text-4xl leading-tight">
                Engineering, Quality &amp; Governance
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#44505e] leading-relaxed">
                Our manufacturing activities are supported by defined quality systems, engineering tests and relevant certifications.
              </p>

              <div className="mt-8 space-y-4">
                <div className="rounded-xl border border-[#d9dfe6] bg-[#f8fafc] p-4 flex items-start gap-3.5">
                  <Award className="h-5 w-5 text-[#1b4b96] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#101820]">
                      Lloyd&apos;s Register EMEA Approved Foundry
                    </h4>
                    <p className="text-xs text-[#556579] mt-0.5">
                      Certificate No: LR2489004WA foundry shop approval for carbon and alloy steel castings (Valid to June 2027).
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#d9dfe6] bg-[#f8fafc] p-4 flex items-start gap-3.5">
                  <ShieldCheck className="h-5 w-5 text-[#1b4b96] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#101820]">
                      ISO Management System Certifications
                    </h4>
                    <p className="text-xs text-[#556579] mt-0.5">
                      ISO 9001:2015 (Quality), ISO 14001:2015 (Environment), ISO 45001:2018 (Safety).
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#d9dfe6] bg-[#f8fafc] p-4 flex items-start gap-3.5">
                  <FlaskConical className="h-5 w-5 text-[#1b4b96] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#101820]">
                      In-House Metallurgical &amp; NDT Labs
                    </h4>
                    <p className="text-xs text-[#556579] mt-0.5">
                      40T UTM tensile test, -45°C sub-zero Charpy impact, spectrometer chemical analysis.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#d9dfe6] bg-[#f8fafc] p-4 flex items-start gap-3.5">
                  <FileText className="h-5 w-5 text-[#1b4b96] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#101820]">
                      Listed Corporate Governance &amp; Transparency
                    </h4>
                    <p className="text-xs text-[#556579] mt-0.5">
                      BSE SME Scrip: 544023 · SEBI LODR Regulation 46 disclosures and audited statutory filings.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-semibold text-white hover:bg-[#143a75]"
                >
                  <SiteLink to="/engineering-quality">
                    Explore Engineering &amp; Quality <ArrowRight className="ml-2 h-4 w-4" />
                  </SiteLink>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-md border-[#d9dfe6] bg-white px-5 text-sm font-semibold text-[#101820] hover:border-[#1b4b96]"
                >
                  <SiteLink to="/investor-relations">Investor Portal</SiteLink>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 7: LISTED CORPORATE GOVERNANCE & INVESTOR GATEWAY     */}
      {/* ============================================================ */}
      <section
        id="investor-gateway"
        className="bg-[#f8fafc] py-16 border-b border-[#d9dfe6]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                Investor Relations · BSE SME: 544023
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
                Investor Information &amp; Disclosures
              </h2>
              <p className="mt-2 text-sm text-[#44505e] max-w-2xl leading-relaxed">
                Annual reports, financial results, shareholding information and corporate disclosures.
              </p>
            </div>
            <Button
              asChild
              className="h-10 shrink-0 rounded-md bg-[#1b4b96] px-5 text-sm font-semibold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/investor-relations">
                Access Investor Relations Portal <ArrowRight className="ml-1.5 h-4 w-4" />
              </SiteLink>
            </Button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {investorDisclosures.map((doc) => (
              <a
                key={doc.title}
                href={doc.url}
                target={doc.url.startsWith("http") || doc.url.endsWith(".pdf") ? "_blank" : undefined}
                rel={doc.url.startsWith("http") || doc.url.endsWith(".pdf") ? "noreferrer noopener" : undefined}
                className="group flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-white p-5 shadow-xs transition-all hover:border-[#1b4b96] hover:shadow-md"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold text-[#1b4b96] uppercase">
                    {doc.category}
                  </span>
                  <h4 className="mt-2 text-sm font-bold text-[#101820] group-hover:text-[#1b4b96]">
                    {doc.title}
                  </h4>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#f1f4f8] pt-3 text-xs text-[#556579]">
                  <span>{doc.date}</span>
                  <span className="font-semibold text-[#1b4b96] group-hover:underline">
                    Access &rarr;
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 8: TARGETED B2B COMMERCIAL ENQUIRY DESK               */}
      {/* ============================================================ */}
      <section
        id="commercial-enquiry"
        className="relative overflow-hidden bg-[#07162c] py-16 lg:py-20 text-white"
      >
        <div
          className="pointer-events-none absolute -right-20 top-0 h-full w-96 opacity-10"
          style={{
            background: "linear-gradient(135deg, #1b4b96 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-300">
              Business Enquiries
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl lg:text-4xl text-white">
              Discuss Your Business Requirements
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/80">
              Contact our team about containers, precision castings or Shivlakha infrastructure.
            </p>
          </div>

          {/* 3 Targeted Persona Action Cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {enquiryPersonas.map((persona) => {
              const Icon = persona.icon;
              return (
                <div
                  key={persona.title}
                  className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs transition-all hover:border-blue-400/60 hover:bg-white/10"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1b4b96] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">
                      {persona.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-blue-300">
                      {persona.subtitle}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm text-white/75 leading-relaxed">
                      {persona.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10">
                    <Button
                      asChild
                      className="w-full h-10 rounded-md bg-[#1b4b96] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-[#143a75]"
                    >
                      <SiteLink to={persona.href}>
                        {persona.cta} <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </SiteLink>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-white/60">
              Technical evaluations and business enquiries available for specialized container designs and fleet requirements.
            </span>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-10 rounded-md border-white/30 bg-transparent px-5 text-xs font-bold text-white hover:bg-white hover:text-[#07162c]"
            >
              <SiteLink to="/contact">Corporate Directory &amp; Offices</SiteLink>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
