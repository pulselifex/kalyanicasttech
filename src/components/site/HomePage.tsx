import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  ShieldCheck,
  Award,
  Package,
  Train,
  Factory,
  FlaskConical,
  Wrench,
  Paintbrush,
  Ruler,
  TestTube,
} from "lucide-react";
import { getPage, pages, investorGroup, type Section } from "@/content/site";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./SiteLink";
import { ShivlakhaStatus } from "./ShivlakhaStatus";
import { SectionBody } from "./ContentPage";
import { HomeIntegratedHero } from "./HomeIntegratedHero";
import { WhyShivlakhaCoLocation } from "./WhyShivlakhaCoLocation";
import { QuickCommercialCapture } from "./QuickCommercialCapture";
import { CargoMatcher } from "./CargoMatcher";
import { CertificatesGallery } from "./CertificatesGallery";

/* ------------------------------------------------------------------ */
/* 4 Visual Application Cards — Content Master §1                      */
/* ------------------------------------------------------------------ */
const applicationCards = [
  {
    title: "Standard ISO Containers",
    tag: "ISO 1496 Series-1",
    specs: "36,500 kg M.G.W. · 84.1 m³ High-Cube · DLH21X014 Approved",
    copy: "20-foot and 40-foot standard dry freight and high-cube containers built and tested to ISO 1496 Series-1 requirements.",
    link: "/products-applications#standard-iso",
    linkText: "View Standard Containers",
    img: "/assets/containers/ISO Container.png",
  },
  {
    title: "Specialised Cargo Containers",
    tag: "80,000 kg Gross Weight",
    specs: "40' & 42' Dwarf (2,600 × 1,930 mm) · 71,000 kg Payload on 80T Rake",
    copy: "Double-stack dwarf, heavy open-top coiltainers with integral saddles, and 20' tank/hopper configurations specified against physical cargo.",
    link: "/products-applications#coiltainers",
    linkText: "View Specialised Range",
    img: "/assets/containers/Salt  n multipurpose Containers.png",
  },
  {
    title: "Rail, Parcel & Vehicle Boxes",
    tag: "High-Cube Auto Transit",
    specs: "12.5 m³ CUBOID Boxes (270 per rake) · Two- & Three-Wheeler Multi-Tier",
    copy: "CUBOID boxes at 12.5 m³ and specialized multi-tier vehicle transport containers engineered for parcel and two-wheeler rail logistics.",
    link: "/products-applications#cuboid",
    linkText: "View Rail Cargo Boxes",
    img: "/assets/containers/40HC Bike Carrying Container.jpeg",
  },
  {
    title: "Foundry & Railway Castings",
    tag: "IS 12117 Class A Foundry",
    specs: "ISO 1161 Corner Castings · 20 kg to 2,000 kg Single Pour · WDG4/WAP7 Parts",
    copy: "Container corner castings, locomotive bearing housings, adapters, brake blocks and coach buffer plungers cast and machined in-house.",
    link: "/products-applications#castings",
    linkText: "View Foundry & Castings",
    img: "/assets/castings/corner-castings-for-containers.png",
  },
];

/* ------------------------------------------------------------------ */
/* 6-Stage Manufacturing Process Strip — Content Master §1             */
/* ------------------------------------------------------------------ */
const processSteps = [
  {
    zoneBadge: "Stage 01 · Rewari Engineering",
    title: "CAD & 3D Structural Modelling",
    sentence:
      "3D structural modelling and FEA in AutoCAD and SolidWorks validated against physical cargo weight and rail clearances.",
    src: "/assets/containers/40_spl_steel_drawing_elevation.png",
  },
  {
    zoneBadge: "Stage 02 · Class A Foundry",
    title: "Foundry & Corner Castings",
    sentence:
      "Induction melting from 20 kg to 2,000 kg single pours and Lloyd's Register approved ISO 1161 corner castings.",
    src: "/assets/castings/corner-castings-for-containers.png",
  },
  {
    zoneBadge: "Stage 03 · Hydraulic Jig Line",
    title: "Precision Sub-Assembly Jigs",
    sentence:
      "Hydraulic sub-assembly fixtures guaranteeing millimetre fit-up tolerances (+0/-5 mm) across container underframes and walls.",
    src: "/assets/manufacturing/Industrial Container Boxing Process.png",
  },
  {
    zoneBadge: "Stage 04 · Certified Welding Line",
    title: "Automated & MIG Welding",
    sentence:
      "Automatic corrugation seam welding and certified MIG stations built for high-load structural container frames.",
    src: "/assets/manufacturing/Steel Fabrication Hall in Action.png",
  },
  {
    zoneBadge: "Stage 05 · Surface Finishing Hall",
    title: "Shot Blasting & Marine Coating",
    sentence:
      "1,000 kg shot blasting to SA 2.5 cleanliness with covered booth application of high-build marine epoxy coatings.",
    src: "/assets/manufacturing/Contrs Coming Out from Paint Booth.jpg",
  },
  {
    zoneBadge: "Stage 06 · ISO 1496 Test Rig",
    title: "Full-Scale Load & Proof Testing",
    sentence:
      "In-house physical test rig verifying 96,000 kg stacking loads, 7,260 kg forklift floor strength, and high-pressure water tightness.",
    src: "/assets/manufacturing/Industrial Container Fabrication Workshop.png",
  },
];

/* ------------------------------------------------------------------ */
/* Single Authoritative 4-Column KPI Ribbon                          */
/* ------------------------------------------------------------------ */
const kpiRibbon = [
  {
    kpi: "Since 2012",
    label: "BSE SME Listed (544023) · Class A Foundry & Container Works",
  },
  {
    kpi: "Portfolio",
    label: "ISO, Dwarf, Coiltainer, CUBOID & 304-SS Salt Containers",
  },
  {
    kpi: "720m × 30m",
    label: "Operational BG Rail Siding & Gati Shakti Terminal (Shivlakha)",
  },
  {
    kpi: "IRS & Lloyd's",
    label: "Certified Manufacturing + RDSO Stage-I Wagon Approval",
  },
];

export function HomePage() {
  const home = getPage("/");
  const [containers, manufacturing, shivlakha] = home.sections as [
    Section,
    Section,
    Section,
    Section,
  ];

  return (
    <div className="flex flex-col">
      {/* ============================================================ */}
      {/* HERO — Integrated Capability Showcase (DEF-01 flush)         */}
      {/* ============================================================ */}
      <HomeIntegratedHero />

      {/* ============================================================ */}
      {/* AUTHORITATIVE 4-COLUMN KPI RIBBON                           */}
      {/* ============================================================ */}
      <section className="bg-white border-b border-[#d9dfe6] shadow-sm">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-[#d9dfe6] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            {kpiRibbon.map((item) => (
              <div key={item.kpi} className="flex flex-col justify-center px-6 py-7">
                <span className="font-display text-[28px] sm:text-[32px] font-extrabold text-[#0e2a55] tracking-tight leading-none">
                  {item.kpi}
                </span>
                <span className="mt-2 text-sm font-medium text-[#44505e] leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THREE DISTINCT BUSINESS PILLARS — Master Section 6           */}
      {/* ============================================================ */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <p className="eyebrow text-[#1b4b96]">Three Core Business Pillars</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#101820] sm:text-4xl">
              Integrated Engineering &amp; Rail Logistics
            </h2>
            <p className="mt-3 text-base text-[#44505e] leading-relaxed">
              From precision casting and container fabrication to an operational Gati Shakti rail terminal, each pillar fulfills distinct freight logistics and manufacturing requirements.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Pillar 1 */}
            <div className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-slate-50/50 p-7 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0e2a55] text-white">
                  <Package className="h-6 w-6" />
                </div>
                <span className="mt-4 inline-block font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                  Pillar 01 &middot; Operational
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#101820]">
                  Freight Containers &amp; Specialised Units
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#44505e]">
                  Standard 20&apos; &amp; 40&apos; ISO dry freight containers, 40&apos; &amp; 42&apos; double-stack dwarf containers, heavy coiltainers, and specialized 304-grade stainless steel salt containers engineered for severe corrosion resistance.
                </p>
              </div>
              <div className="mt-6 border-t border-[#e2e8f0] pt-4">
                <SiteLink
                  to="/products-applications"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1b4b96] hover:underline"
                >
                  Explore Container Portfolio &rarr;
                </SiteLink>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-slate-50/50 p-7 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0e2a55] text-white">
                  <Factory className="h-6 w-6" />
                </div>
                <span className="mt-4 inline-block font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                  Pillar 02 &middot; Operational
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#101820]">
                  Foundry &amp; Precision Castings
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#44505e]">
                  IS 12117 Class A Ferrous Foundry at Rewari Works. Lloyd&apos;s Register approved ISO 1161 container corner castings and dwarf fittings, plus heavy rolling-stock castings from 20 kg to 2,000 kg single pour weight.
                </p>
              </div>
              <div className="mt-6 border-t border-[#e2e8f0] pt-4">
                <SiteLink
                  to="/manufacturing"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1b4b96] hover:underline"
                >
                  Foundry Capabilities &rarr;
                </SiteLink>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex flex-col justify-between rounded-xl border border-emerald-600/30 bg-emerald-50/30 p-7 shadow-sm transition-all hover:border-emerald-600 hover:shadow-md">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-800 text-white">
                  <Train className="h-6 w-6" />
                </div>
                <span className="mt-4 inline-block font-mono text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Pillar 03 &middot; Active &amp; Phased Hub
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#101820]">
                  Shivlakha Integrated Platform
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#44505e]">
                  Operated by wholly owned subsidiary KMT Engineering Pvt. Ltd. at Shivlakha, Kachchh, Gujarat. Operational broad-gauge rail siding and Gati Shakti Cargo Terminal (KEGS: 08524078) co-located with container manufacturing, wagon works, and ICD.
                </p>
              </div>
              <div className="mt-6 border-t border-emerald-200 pt-4">
                <SiteLink
                  to="/shivlakha-rail-logistics"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:underline"
                >
                  Platform Readiness Status &rarr;
                </SiteLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4 VISUAL APPLICATION CARDS (DEF-03 — replaces 5 truncated)   */}
      {/* ============================================================ */}
      <section className="bg-[#f1f4f8] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-[#1b4b96]">
                Containers Built Around the Cargo
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#101820] sm:text-4xl lg:text-5xl">
                The right container depends on
                <br />
                <em className="not-italic text-[#1b4b96]">what you are moving</em>
              </h2>
            </div>
            <Button
              asChild
              variant="outline"
              className="h-10 shrink-0 border-[#d9dfe6] bg-white text-[#101820] hover:border-[#1b4b96]"
            >
              <SiteLink to="/products-applications">
                View All Products <ArrowRight className="ml-1.5 h-4 w-4" />
              </SiteLink>
            </Button>
          </div>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#44505e]">
            The right container depends on what you are moving, how it is loaded, the handling
            equipment at both ends, and the route.
          </p>

          {/* 4-card grid — no line-clamp, no truncation */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {applicationCards.map((card, idx) => (
              <SiteLink
                key={idx}
                to={card.link}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-lg"
              >
                {/* 16:10 photo with high-contrast technical caption bar */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f1f4f8]">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#d9dfe6] bg-[#0e2a55] px-3.5 py-1.5 text-[10px] font-mono text-white/90">
                  <span className="font-bold text-emerald-400">{card.tag}</span>
                  <span className="text-white/80 font-mono text-[9px] uppercase tracking-wider">Specifications</span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#101820] group-hover:text-[#1b4b96]">
                      {card.title}
                    </h3>
                    <div className="mt-2 rounded bg-[#f8fafc] border border-[#e2e8f0] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#1b4b96] leading-tight">
                      {card.specs}
                    </div>
                    {/* Full copy — no truncation */}
                    <p className="mt-3 text-xs leading-relaxed text-[#44505e]">{card.copy}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-[#d9dfe6] pt-3 text-xs font-semibold text-[#1b4b96]">
                    {card.linkText}{" "}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </SiteLink>
            ))}
          </div>

          {/* Interactive Cargo Matcher */}
          <CargoMatcher className="mt-16" />
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6-STAGE MANUFACTURING PROCESS STRIP — Content Master §1       */}
      {/* ============================================================ */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10">
            <p className="eyebrow text-[#1b4b96]">
              Manufacturing &amp; Testing at Rewari
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#101820] sm:text-4xl">
              From CAD to Controlled Data Sheet
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#44505e]">
              Our Rewari plant combines a Class A ferrous foundry, a machine shop, container
              assembly lines and a full-scale structural test rig on one site.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <div
                key={step.title}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
              >
                {/* 1. 16:9 Image with 1 single top-left badge */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f1f4f8]">
                  <img
                    src={step.src}
                    alt={step.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 rounded-md bg-[#0e2a55]/90 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur-sm shadow-sm">
                    {step.zoneBadge}
                  </div>
                </div>

                {/* 2 & 3: Content Block */}
                <div className="p-5 flex-1 flex flex-col justify-start">
                  <h3 className="font-display text-[20px] font-bold text-[#101820] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] sm:text-base leading-snug text-[#44505e]">
                    {step.sentence}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-semibold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/manufacturing">
                Explore Plant Capabilities <ArrowRight className="ml-2 h-4 w-4" />
              </SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-[#d9dfe6] px-6 text-sm font-semibold text-[#101820] hover:border-[#1b4b96]"
            >
              <SiteLink to="/manufacturing/testing-quality">
                Engineering, Quality & Testing
              </SiteLink>
            </Button>
          </div>

          {/* Interactive Certificates Gallery with Modal Lightbox */}
          <CertificatesGallery className="mt-16" />
        </div>
      </section>

      {/* ============================================================ */}
      {/* SHIVLAKHA 4-COMPONENT STATUS GRID — Content Master §1        */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-[#0e2a55] py-16 text-white lg:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 overflow-hidden rounded-xl border border-white/15 bg-white/5 shadow-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
              {[
                {
                  src: "/assets/shivlakha/Shivlakha GCT Rail Terminal.png",
                  caption: "Gati Shakti Cargo Terminal (GCT) Rail Siding at Village Shivlakha",
                },
                {
                  src: "/assets/shivlakha/Shivlakha GCT Rail Terminal1.png",
                  caption: "Private broad-gauge rail siding tracks connecting to IR mainline",
                },
                {
                  src: "/assets/shivlakha/Shivlakha GCT Rail Terminal2.png",
                  caption: "Wharf and container handling staging area at Shivlakha Hub",
                },
              ].map((item, i) => (
                <div key={i} className="flex flex-col overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                      src={item.src}
                      alt={item.caption}
                      className="h-full w-full object-cover brightness-90 transition-all duration-500 hover:brightness-100 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="bg-[#0a1f3d] border-t border-white/10 px-3 py-2 text-[11px] font-mono text-white/80">
                    {item.caption}
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-[#07162c] px-5 py-3 text-xs text-white/70 border-t border-white/10 flex items-center justify-between flex-wrap gap-2">
              <div>
                <strong className="text-white">Operational Broad-Gauge Siding &amp; GCT Staging Wharf:</strong> Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat – 370145, India
              </div>
              <span className="font-mono text-emerald-400 font-semibold">Broad-Gauge Siding Active</span>
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Manufacturing & Rail Handling in Kachchh
              </div>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Shivlakha Integrated Rail &amp; Logistics Hub
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/80">
                At Village Shivlakha (Taluka Bhachau, Kachchh) we are developing container
                manufacturing, a Gati Shakti Cargo Terminal, wagon manufacturing and an Inland
                Container Depot on one platform. Two components are operational today and two are
                under development.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-semibold text-white hover:bg-[#143a75]"
                >
                  <SiteLink to="/shivlakha-rail-logistics#masterplan-explorer">
                    Explore 3D Master Plan <ArrowRight className="ml-2 h-4 w-4" />
                  </SiteLink>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-md border-white/25 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <SiteLink to="/contact">Submit Cargo Enquiry</SiteLink>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SiteLink
                to="/shivlakha-rail-logistics#masterplan-explorer"
                className="group block overflow-hidden rounded-xl border border-white/15 bg-white/5 shadow-2xl backdrop-blur-sm transition-all hover:border-emerald-400/60 hover:shadow-emerald-900/20"
              >
                <div className="p-1 relative overflow-hidden">
                  <img
                    src="/assets/shivlakha/shivlakha-isometric-masterplan.jpg"
                    alt="Shivlakha Rail & Logistics Platform Key Plan Isometric View"
                    className="w-full rounded object-contain transition-transform duration-500 group-hover:scale-105"
                    style={{
                      maxHeight: "380px",
                      background: "rgba(0,0,0,0.3)",
                    }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#0e2a55]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="rounded bg-emerald-500 px-4 py-2 font-mono text-xs font-bold uppercase text-white shadow-xl">
                      Launch Interactive Isometric Master Plan &rarr;
                    </span>
                  </div>
                </div>
                <div className="border-t border-white/10 p-4 text-xs text-white/75 flex items-center justify-between">
                  <div>
                    <strong className="text-white">Isometric Master Plan &middot; 12 Zones:</strong>{" "}
                    Platforms, rail sidings, container plant &amp; ICD.
                  </div>
                  <span className="font-mono text-emerald-400 font-bold ml-2 shrink-0">
                    Explore &rarr;
                  </span>
                </div>
              </SiteLink>
            </div>
          </div>

          <div className="mt-12">
            <ShivlakhaStatus dark />
          </div>

          <div className="mt-12">
            <WhyShivlakhaCoLocation summaryOnly />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* INVESTOR & RESOURCES SPLIT BANNER — Content Master §1        */}
      {/* ============================================================ */}
      <section className="bg-[#f1f4f8] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10">
            <p className="eyebrow text-[#1b4b96]">Investor Relations &amp; Corporate Resources</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#101820] sm:text-4xl">
              Transparent governance, open disclosure
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-[#d9dfe6] bg-white p-8 shadow-sm">
              <p className="eyebrow text-[#1b4b96]">
                BSE SME: 544023 &middot; L26990DL2012PLC242760
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#101820]">
                Official Investor Information
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#44505e]">
                Transparent statutory governance, Regulation 30 disclosures, quarterly shareholding
                patterns, and financial accounts.
              </p>
              <div className="mt-6 divide-y divide-[#d9dfe6] border-y border-[#d9dfe6]">
                {[
                  { label: "Financial Results", to: "/investor-relations" },
                  { label: "BSE Announcements & LODR Reg 46", to: "/investor-relations" },
                  { label: "Board of Directors & Committees", to: "/leadership" },
                  { label: "Shareholder Contacts & Compliance", to: "/investor-relations" },
                ].map((c) => (
                  <SiteLink
                    key={c.label}
                    to={c.to}
                    className="flex items-center justify-between py-3.5 text-sm font-semibold text-[#101820] hover:text-[#1b4b96]"
                  >
                    <span>{c.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#1b4b96]" />
                  </SiteLink>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between pt-2">
                <SiteLink
                  to="/investor-relations"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#1b4b96] hover:underline"
                >
                  Visit Complete Investor Portal <ArrowRight className="h-4 w-4" />
                </SiteLink>
                <a
                  href="https://scores.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#44505e] hover:underline"
                >
                  SEBI SCORES Grievance ↗
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-[#d9dfe6] bg-white p-8 shadow-sm">
              <p className="eyebrow text-[#1b4b96]">Resources &amp; Downloads</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#101820]">
                Corporate Publications &amp; Technical Data
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#44505e]">
                Download official corporate profile brochures, audited capacity certificates, and
                technical presentation decks.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  {
                    href: "/documents/corporate/Kalyani Cast Tech Limited — Master Content Document _ Website & Brochure Edition V1.0.pdf",
                    label: "Master Corporate Presentation & Brochure (PDF)",
                  },
                  {
                    href: "/documents/approvals/Certificate-of-Capacity-1.jpg",
                    label: "IRS Certificate of Capacity (Verification Doc)",
                  },
                  {
                    href: "/documents/investors/Kalyani-Cast-Tech-Investor-Presentation.pptx",
                    label: "Institutional Investor Corporate Presentation",
                  },
                ].map((doc) => (
                  <a
                    key={doc.href}
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-[#d9dfe6] p-3 text-xs font-semibold text-[#101820] hover:border-[#1b4b96] hover:bg-[#f1f4f8]"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileText className="h-4 w-4 text-[#1b4b96]" />
                      <span>{doc.label}</span>
                    </div>
                    <Download className="h-4 w-4 text-[#44505e]" />
                  </a>
                ))}
              </div>
              <div className="mt-6 pt-2">
                <SiteLink
                  to="/resources"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#1b4b96] hover:underline"
                >
                  Explore Complete Resources Hub <ArrowRight className="h-4 w-4" />
                </SiteLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* QUICK COMMERCIAL CAPTURE BAR                                 */}
      {/* ============================================================ */}
      <section className="bg-[#f8f9fa] py-12 border-t border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <QuickCommercialCapture initialMode="cargo" />
        </div>
      </section>

      {/* ============================================================ */}
      {/* FINAL CTA                                                     */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-[#0e2a55] py-16 text-white">
        <div
          className="pointer-events-none absolute -right-20 top-0 h-full w-96 opacity-10"
          style={{
            background: "linear-gradient(135deg, #1b4b96 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 text-center sm:text-left lg:flex-row lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Ready to discuss your cargo movement requirements?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">
              Submit a technical container requirement, request cargo feasibility for the Shivlakha
              terminal, or connect with our Rewari commercial team.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-md bg-[#1b4b96] px-6 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#143a75] hover:-translate-y-0.5 hover:shadow-lg"
            >
              <SiteLink to="/contact#enquiry-form">
                Submit Commercial Enquiry <ArrowRight className="ml-2 h-4 w-4" />
              </SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-md border-white/30 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white hover:text-[#0e2a55]"
            >
              <SiteLink to="/contact">Contact Rewari Works</SiteLink>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
