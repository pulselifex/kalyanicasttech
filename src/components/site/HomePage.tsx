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

/* ------------------------------------------------------------------ */
/* 4 Visual Application Cards — Content Master §1                      */
/* ------------------------------------------------------------------ */
const applicationCards = [
  {
    num: "01",
    title: "Standard ISO Containers",
    tag: "Controlled Data Sheets",
    copy: "20-foot and 40-foot general-purpose and high-cube dry containers built and tested to ISO 1496 Series-1 requirements.",
    link: "/products-applications#standard-iso",
    linkText: "View Standard Containers",
    img: "/assets/containers/container-1.jpg",
  },
  {
    num: "02",
    title: "Specialised Cargo Containers",
    tag: "Application-Assessed",
    copy: "Dwarf, open-top, side-access, tank and hopper configurations, specified against the cargo rather than a catalogue.",
    link: "/products-applications#coiltainers",
    linkText: "View Specialised Range",
    img: "/assets/containers/Salt  n multipurpose Containers.png",
  },
  {
    num: "03",
    title: "Rail, Parcel & Vehicle Boxes",
    tag: "Route & Wagon Checked",
    copy: "CUBOID boxes at 12.5 m³ and double-stack rail containers designed for parcels, two-wheelers and three-wheelers.",
    link: "/products-applications#cuboid",
    linkText: "View Rail Cargo Boxes",
    img: "/assets/containers/40HC Bike Carrying Container.jpeg",
  },
  {
    num: "04",
    title: "Foundry & Railway Castings",
    tag: "IS 12117 Class A Foundry",
    copy: "Container corner castings, locomotive bearing housings, adapters, brake blocks and coach buffer plungers cast in-house.",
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
    num: 1,
    title: "CAD & Drawing Review",
    tag: "3D CAD & FEA",
    caption:
      "3D structural modelling in AutoCAD and SolidWorks against cargo weight, loading method and rail clearances.",
    src: "/assets/containers/40_spl_steel_drawing_elevation.png",
    machineInfo: "Rewari Engineering Centre · AutoCAD & SolidWorks 3D Modeling",
  },
  {
    num: 2,
    title: "Foundry & Corner Castings",
    tag: "IS 12117 Class A",
    caption:
      "Induction melting at 2,000 kg and 1,000 kg, 10 TPH no-bake sand moulding, and Lloyd's Register approved corner castings.",
    src: "/assets/castings/corner-castings-for-containers.png",
    machineInfo: "Rewari Foundry · 2,000 kg Induction Furnace & No-Bake Line",
  },
  {
    num: 3,
    title: "Sub-Assembly Jigs",
    tag: "Precision Fit-Up",
    caption:
      "Dedicated fixtures for base underframes, side walls, end walls, roof panels and doors.",
    src: "/assets/manufacturing/Industrial Container Boxing Process.png",
    machineInfo: "Rewari Shed 2 · Hydraulic Sub-Assembly Jig Line",
  },
  {
    num: 4,
    title: "Automated & MIG Welding",
    tag: "Certified MIG",
    caption:
      "Automatic panel seam welding and certified MIG welding across high-load container frames.",
    src: "/assets/manufacturing/Steel Fabrication Hall in Action.png",
    machineInfo: "Rewari Shed 3 · Automatic Corrugation Seam & MIG Stations",
  },
  {
    num: 5,
    title: "Shot Blasting & Painting",
    tag: "Surface Protection",
    caption:
      "1,000 kg blasting facility and covered paint booth for surface preparation and protective coating.",
    src: "/assets/manufacturing/Contrs Coming Out from Paint Booth.jpg",
    machineInfo: "Rewari Shed 4 · 1,000 kg Blasting & Covered Paint Booth",
  },
  {
    num: 6,
    title: "Load, Floor & Water Testing",
    tag: "ISO 1496 Series-1",
    caption:
      "Physical testing on our ISO 1496 Series-1 rig for stacking loads, floor wheel loads and water tightness.",
    src: "/assets/manufacturing/Industrial Container Fabrication Workshop.png",
    machineInfo: "Rewari Testing Yard · ISO 1496 Series-1 Structural Test Rig",
  },
];

/* ------------------------------------------------------------------ */
/* 4-Point Fact Strip — Content Master §1                              */
/* ------------------------------------------------------------------ */
const factStrip = [
  {
    value: "Since 2012",
    label: "Foundry & Container Manufacturing",
    sub: "Incorporated September 2012 (CIN: L26990DL2012PLC242760)",
  },
  {
    value: "BSE SME: 544023",
    label: "Listed Public Company",
    sub: "Regular stock-exchange disclosures and statutory governance",
  },
  {
    value: "16 Configurations",
    label: "Standard & Special Containers",
    sub: "20′, 40′ and 42′ dry, dwarf, open-top coil, tank, hopper and parcel designs",
  },
  {
    value: "2 Operating Sites",
    label: "Rewari & Shivlakha",
    sub: "Established plant in Haryana plus container fabrication and GCT in Kachchh",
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
      {/* HERO — Full-Width Industrial (DEF-01 flush, DEF-02 updated)  */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-[#0e2a55] text-white">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/assets/manufacturing/Steel Fabrication Hall in Action.png"
            alt="Wide-angle (21:9) interior photograph of container assembly and welding inside the Rewari fabrication shed"
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
            style={{ filter: "brightness(0.28) saturate(0.65)" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 30% 50%, rgba(14,42,85,0.92) 0%, rgba(30,41,59,0.75) 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-24 sm:pt-20 sm:pb-28 lg:px-8 lg:pt-28 lg:pb-32">
          <div className="max-w-3xl">
            {/* Top badge — Content Master §1 */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              BSE SME: 544023 · Incorporated 2012 · Rewari (Haryana) &amp; Shivlakha (Kachchh)
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Engineering Solutions{" "}
              <br className="hidden sm:inline" />
              <span className="text-[#5b8def]">for Cargo Movement</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg lg:text-xl">
              We manufacture standard and special-application freight containers, produce ferrous
              castings for rail and industry, and are building a rail-linked cargo platform at
              Shivlakha in Kachchh, Gujarat.
            </p>

            {/* 3 CTAs — Content Master §1 */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="h-13 rounded-md bg-[#1b4b96] px-7 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#143a75] hover:shadow-xl hover:-translate-y-0.5"
              >
                <SiteLink to="/containers-solutions">
                  Explore Containers & Castings <ArrowRight className="ml-2 h-4 w-4" />
                </SiteLink>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-13 rounded-md border-white/30 bg-white/8 px-7 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-[#0e2a55]"
              >
                <SiteLink to="/business-enquiry">Send a Business Enquiry</SiteLink>
              </Button>
              <SiteLink
                to="/shivlakha-rail-logistics"
                className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline"
              >
                Check Shivlakha Platform Status →
              </SiteLink>
            </div>

            {/* Trust badges — no RDSO (DEF-02) */}
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/15 pt-6 text-xs text-white/65">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Rewari Works, Haryana
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Shivlakha Site, Kachchh
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Indian Register of Shipping
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Lloyd&apos;s Register Approved
              </span>
            </div>
          </div>
        </div>

        {/* Quick-link bar beneath hero */}
        <div className="relative border-t border-white/15 bg-[#0a1f3d]/80 backdrop-blur-sm">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
            <SiteLink
              to="/products-applications"
              className="flex items-center gap-3 px-5 py-4 text-xs font-semibold text-white/85 hover:bg-white/6 hover:text-white"
            >
              <Package className="h-4 w-4 text-[#5b8def]" />
              <span>Containers & Castings</span>
            </SiteLink>
            <SiteLink
              to="/manufacturing"
              className="flex items-center gap-3 px-5 py-4 text-xs font-semibold text-white/85 hover:bg-white/6 hover:text-white"
            >
              <Award className="h-4 w-4 text-[#5b8def]" />
              <span>Rewari Plant Works</span>
            </SiteLink>
            <SiteLink
              to="/shivlakha-rail-logistics"
              className="flex items-center gap-3 px-5 py-4 text-xs font-semibold text-white/85 hover:bg-white/6 hover:text-white"
            >
              <Train className="h-4 w-4 text-amber-400" />
              <span>Shivlakha Platform</span>
            </SiteLink>
            <SiteLink
              to="/investor-relations"
              className="flex items-center gap-3 px-5 py-4 text-xs font-semibold text-white/85 hover:bg-white/6 hover:text-white"
            >
              <ShieldCheck className="h-4 w-4 text-[#5b8def]" />
              <span>BSE Disclosures</span>
            </SiteLink>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4-POINT FACT STRIP — Content Master §1                       */}
      {/* ============================================================ */}
      <section className="bg-white border-b border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-2 divide-x divide-[#d9dfe6] sm:grid-cols-4">
            {factStrip.map((s) => (
              <div key={s.value} className="flex flex-col gap-0.5 px-5 py-7">
                <span className="font-display text-2xl font-extrabold text-[#0e2a55] sm:text-3xl">
                  {s.value}
                </span>
                <span className="text-xs font-bold uppercase tracking-wide text-[#1b4b96]">
                  {s.label}
                </span>
                <span className="text-xs text-[#44505e]">{s.sub}</span>
              </div>
            ))}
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
                01 &middot; Containers Built Around the Cargo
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
            {applicationCards.map((card) => (
              <SiteLink
                key={card.num}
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
                  <span className="font-bold text-emerald-400">CLASS {card.num}</span>
                  <span className="text-white/80">{card.tag}</span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#44505e]/70">
                        {card.num}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-[#101820] group-hover:text-[#1b4b96]">
                      {card.title}
                    </h3>
                    {/* Full copy — no truncation */}
                    <p className="mt-2 text-xs leading-relaxed text-[#44505e]">{card.copy}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-[#d9dfe6] pt-3 text-xs font-semibold text-[#1b4b96]">
                    {card.linkText}{" "}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </SiteLink>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6-STAGE MANUFACTURING PROCESS STRIP — Content Master §1       */}
      {/* ============================================================ */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10">
            <p className="eyebrow text-[#1b4b96]">
              02 &middot; Manufacturing &amp; Testing at Rewari
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#101820] sm:text-4xl">
              From CAD to Controlled Data Sheet
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#44505e]">
              Our Rewari plant combines a Class A ferrous foundry, a machine shop, container
              assembly lines and a full-scale structural test rig on one site.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#f1f4f8]">
                  <img
                    src={step.src}
                    alt={step.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5 rounded bg-[#0e2a55]/90 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white backdrop-blur-sm">
                    STAGE 0{step.num}
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 rounded bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white/90 backdrop-blur-xs">
                    {step.tag}
                  </div>
                </div>
                <div className="border-t border-[#d9dfe6] bg-[#0a1f3d] px-3.5 py-1.5 text-[10px] font-mono font-medium text-white/90">
                  {step.machineInfo}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0e2a55] font-mono text-xs font-bold text-white">
                        {step.num}
                      </span>
                      <h3 className="font-display text-sm font-bold text-[#101820]">{step.title}</h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#44505e]">{step.caption}</p>
                  </div>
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
                  caption: "Wharf and container handling staging area at Shivlakha platform",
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
                <strong className="text-white">Live site photography:</strong> Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat – 370145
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
                Shivlakha Platform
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
                    alt="Shivlakha Multi-Modal Logistic Park Key Plan Isometric View"
                    className="w-full rounded object-contain transition-transform duration-500 group-hover:scale-105"
                    style={{
                      maxHeight: "380px",
                      background: "rgba(0,0,0,0.3)",
                    }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#0e2a55]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="rounded bg-emerald-500 px-4 py-2 font-mono text-xs font-bold uppercase text-white shadow-xl">
                      Launch Interactive 3D Digital Twin &rarr;
                    </span>
                  </div>
                </div>
                <div className="border-t border-white/10 p-4 text-xs text-white/75 flex items-center justify-between">
                  <div>
                    <strong className="text-white">3D Master Plan &middot; 12 Zones:</strong>{" "}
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
        </div>
      </section>

      {/* ============================================================ */}
      {/* INVESTOR & RESOURCES SPLIT BANNER — Content Master §1        */}
      {/* ============================================================ */}
      <section className="bg-[#f1f4f8] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10">
            <p className="eyebrow text-[#1b4b96]">04 &middot; Investor Relations &amp; Resources</p>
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
