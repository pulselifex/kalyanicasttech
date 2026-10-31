import {
  ArrowRight,
  Package,
  Train,
  Factory,
  Boxes,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./SiteLink";
import { HomeIntegratedHero } from "./HomeIntegratedHero";
import { EngineeringStandardsSection } from "./EngineeringStandardsSection";
import { ShivlakhaStatus } from "./ShivlakhaStatus";

/* ------------------------------------------------------------------ */
/* Section 4: 4 Manufacturing Destination Cards                        */
/* ------------------------------------------------------------------ */
const manufacturingDestinations = [
  {
    title: "Manufacturing Facilities",
    headline: "Two operating plants. One engineering standard.",
    desc: "Rewari Works (Haryana) for foundry and container fabrication; Shivlakha Platform (Gujarat) for high-capacity manufacturing and rail logistics.",
    link: "/facilities",
    linkText: "View Operating Facilities",
    icon: Factory,
    img: "/assets/manufacturing/Rewari Kalyani Casttech.png",
  },
  {
    title: "Capabilities & Products",
    headline: "The cargo picks the container. We engineer it.",
    desc: "Standard ISO containers, high-cube units, double-stack dwarf boxes, heavy open-top coiltainers, and ISO 1161 corner castings.",
    link: "/products-applications",
    linkText: "View Products Catalogue",
    icon: Boxes,
    img: "/assets/containers/Salt  n multipurpose Containers.png",
  },
  {
    title: "Engineering Innovation",
    headline: "Hardware engineered for physical freight challenges.",
    desc: "Commercial double-stack dwarf containers for electrified OHE rail routes, 304-grade stainless steel salt boxes, and CUBOID parcel boxes.",
    link: "/innovation",
    linkText: "Explore Innovations",
    icon: Lightbulb,
    img: "/assets/containers/Dwarf Container.jpeg",
  },
  {
    title: "Engineering & Quality",
    headline: "From design to physical testing under one roof.",
    desc: "In-house 3D CAD modeling, calibrated metallurgical spectroscopy, NDT flaw detection, and full-scale ISO 1496 Series-1 load testing rig.",
    link: "/engineering-quality",
    linkText: "Review Quality Rig & Testing",
    icon: ShieldCheck,
    img: "/assets/castings/corner-castings-for-containers.png",
  },
];

/* ------------------------------------------------------------------ */
/* Section 5: Selected Product Highlights (Authentic Photos)           */
/* ------------------------------------------------------------------ */
const productHighlights = [
  {
    title: "Standard ISO Freight Containers",
    tag: "ISO 1496 Series-1 Tested",
    specs: "20' & 40' Standard & High-Cube",
    copy: "Standard dry freight containers built to ISO 1496 Series-1 and CSC 1972 requirements, with verified 9-high stacking rigidity.",
    link: "/products-applications#standard-iso",
    img: "/assets/containers/ISO Container.png",
  },
  {
    title: "Double-Stack Dwarf Containers",
    tag: "Electrified Rail Corridors",
    specs: "1,930 mm Height · 2,600 mm Width",
    copy: "Low-profile design engineered to run double-stacked beneath 25 kV AC overhead electric wires across Indian Railways broad-gauge routes.",
    link: "/products-applications#dwarf",
    img: "/assets/containers/Dwarf Container.jpeg",
  },
  {
    title: "Heavy Open-Top Coiltainers",
    tag: "36 MT Lift · 71 MT Chassis",
    specs: "40' & 42' Heavy Freight Units",
    copy: "Purpose-built with internal cradle wells for heavy steel coils and TMT bars, protecting concentrated rail payloads against shifting.",
    link: "/products-applications#coiltainers",
    img: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
  },
  {
    title: "CUBOID Parcel & Automotive Boxes",
    tag: "Express Freight Logistics",
    specs: "12.5 m³ Modular Unit Capacity",
    copy: "Engineered for express parcel logistics and two-wheeler distribution with internal racking configurations for rapid loading.",
    link: "/products-applications#cuboid",
    img: "/assets/containers/Three-Tier Motorcycle Transport Container.png",
  },
];

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ============================================================ */}
      {/* SECTION 1: HERO — Integrated Industrial Capability Showcase  */}
      {/* ============================================================ */}
      <HomeIntegratedHero />

      {/* ============================================================ */}
      {/* SECTION 2: COMPANY INTRODUCTION                               */}
      {/* ============================================================ */}
      <section className="bg-white py-14 lg:py-18 border-b border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
              Corporate Profile &amp; Operating Model
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#101820] sm:text-3xl lg:text-4xl leading-tight">
              Engineering freight solutions tailored to physical cargo and rail corridors.
            </h2>
            <p className="mt-4 text-base text-[#44505e] leading-relaxed">
              Kalyani Cast Tech Limited designs and manufactures specialised freight containers, produces
              high-integrity ferrous castings at its Rewari Works (Haryana), and is developing an integrated
              manufacturing and multimodal rail logistics terminal platform at Shivlakha (Kachchh, Gujarat)
              through its wholly owned subsidiary, KMT Engineering Private Limited.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3: THREE VISUAL BUSINESS AREAS                        */}
      {/* ============================================================ */}
      <section className="bg-[#f8fafc] py-16 lg:py-20 border-b border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <p className="eyebrow text-[#1b4b96]">Three Core Business Pillars</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#101820] sm:text-4xl">
              Integrated Engineering &amp; Rail Logistics
            </h2>
            <p className="mt-3 text-base text-[#44505e] leading-relaxed">
              From precision casting and container fabrication to an operational Gati Shakti rail terminal,
              each pillar fulfills distinct freight logistics and manufacturing requirements.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Pillar 1: Containers */}
            <div className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-white p-7 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md">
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
                  Standard ISO dry freight boxes, 40&apos; &amp; 42&apos; double-stack dwarf containers, heavy
                  coiltainers with integral saddles, and 304-grade stainless steel salt containers engineered for
                  severe corrosion resistance.
                </p>
              </div>
              <div className="mt-6 border-t border-[#f1f4f8] pt-4">
                <SiteLink
                  to="/products-applications"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1b4b96] hover:underline"
                >
                  Explore Container Range &rarr;
                </SiteLink>
              </div>
            </div>

            {/* Pillar 2: Foundry & Engineering */}
            <div className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-white p-7 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md">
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
                  IS 12117 Class A Ferrous Foundry at Rewari Works. Lloyd&apos;s Register approved ISO 1161 container
                  corner castings, plus heavy rolling-stock castings from 20 kg to 2,000 kg single pour weight.
                </p>
              </div>
              <div className="mt-6 border-t border-[#f1f4f8] pt-4">
                <SiteLink
                  to="/manufacturing"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1b4b96] hover:underline"
                >
                  Foundry Capabilities &rarr;
                </SiteLink>
              </div>
            </div>

            {/* Pillar 3: Shivlakha Platform */}
            <div className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-white p-7 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md">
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
                  Operated by wholly owned subsidiary KMT Engineering Pvt. Ltd. at Shivlakha, Kachchh, Gujarat.
                  Operational broad-gauge rail siding and Gati Shakti Cargo Terminal co-located with container
                  manufacturing, wagon works, and ICD.
                </p>
              </div>
              <div className="mt-6 border-t border-[#f1f4f8] pt-4">
                <SiteLink
                  to="/shivlakha-rail-logistics"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 hover:underline"
                >
                  Shivlakha Hub Details &rarr;
                </SiteLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4: MANUFACTURING OVERVIEW (Intro + 4 Subpage Links)  */}
      {/* ============================================================ */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-[#1b4b96]">Manufacturing Ecosystem</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#101820] sm:text-4xl">
                Integrated Facilities &amp; Production Capabilities
              </h2>
              <p className="mt-3 text-base text-[#44505e] leading-relaxed">
                Operating heavy manufacturing facilities in Rewari (Haryana) and Shivlakha (Gujarat),
                supported by in-house engineering, casting, fabrication, and structural testing.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="h-10 shrink-0 border-[#d9dfe6] bg-white text-[#101820] hover:border-[#1b4b96]"
            >
              <SiteLink to="/manufacturing">
                Explore All Manufacturing <ArrowRight className="ml-1.5 h-4 w-4" />
              </SiteLink>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {manufacturingDestinations.map((dest) => {
              const Icon = dest.icon;
              return (
                <SiteLink
                  key={dest.title}
                  to={dest.link}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img
                        src={dest.img}
                        alt={dest.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-[#1b4b96]" />
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#101820] group-hover:text-[#1b4b96]">
                          {dest.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#44505e]">
                        {dest.desc}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-[#f1f4f8] p-4 bg-[#f8fafc] text-sm font-bold text-[#1b4b96] group-hover:underline flex items-center justify-between">
                    <span>{dest.linkText}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </SiteLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5: PRODUCT HIGHLIGHTS (Selected Authentic Visuals)   */}
      {/* ============================================================ */}
      <section className="bg-[#f1f4f8] py-16 lg:py-20 border-b border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-[#1b4b96]">Containers Built Around the Cargo</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#101820] sm:text-4xl">
                The right container depends on what you are moving
              </h2>
              <p className="mt-3 max-w-2xl text-base text-[#44505e] leading-relaxed">
                Selected freight container designs engineered for standard intermodal transit, high-cube volume,
                heavy steel coils, and express rail parcel logistics.
              </p>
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

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {productHighlights.map((card) => (
              <SiteLink
                key={card.title}
                to={card.link}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-lg"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="border-t border-[#d9dfe6] bg-[#0e2a55] px-3.5 py-1.5 text-xs font-mono text-emerald-400 font-bold">
                    {card.tag}
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#101820] group-hover:text-[#1b4b96]">
                      {card.title}
                    </h3>
                    <div className="mt-2 rounded bg-[#f8fafc] border border-[#e2e8f0] px-2.5 py-1 font-mono text-xs font-semibold text-[#1b4b96]">
                      {card.specs}
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#44505e]">
                      {card.copy}
                    </p>
                  </div>
                </div>
                <div className="border-t border-[#f1f4f8] p-4 text-sm font-semibold text-[#1b4b96] flex items-center justify-between">
                  <span>View Specifications</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </SiteLink>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 6: ENGINEERING STANDARDS & QUALITY ASSURANCE          */}
      {/* ============================================================ */}
      <EngineeringStandardsSection />

      {/* ============================================================ */}
      {/* SECTION 7: SHIVLAKHA INTRODUCTION                             */}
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
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Kachchh Logistics Infrastructure
              </div>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Shivlakha Integrated Rail &amp; Logistics Hub
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80">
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
                  <SiteLink to="/shivlakha-rail-logistics">
                    Explore Shivlakha Platform <ArrowRight className="ml-2 h-4 w-4" />
                  </SiteLink>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-md border-white/25 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <SiteLink to="/contact">Discuss Rail Movement</SiteLink>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SiteLink
                to="/shivlakha-rail-logistics"
                className="group block overflow-hidden rounded-xl border border-white/15 bg-white/5 shadow-2xl backdrop-blur-sm transition-all hover:border-emerald-400/60"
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
                      View Master Plan &rarr;
                    </span>
                  </div>
                </div>
                <div className="border-t border-white/10 p-4 text-sm text-white/80 flex items-center justify-between">
                  <div>
                    <strong className="text-white">Isometric Master Plan &middot; 12 Zones:</strong>{" "}
                    Platforms, rail siding, container plant &amp; ICD.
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
      {/* SECTION 8: INVESTOR INFORMATION (Concise Link, No Clutter)   */}
      {/* ============================================================ */}
      <section className="bg-white py-14 lg:py-18 border-b border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="rounded-2xl border border-[#d9dfe6] bg-slate-50/70 p-8 sm:p-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                BSE SME: 544023 &middot; CIN: L26990DL2012PLC242760
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
                Investor Relations &amp; Statutory Governance
              </h2>
              <p className="mt-2 text-sm text-[#44505e] leading-relaxed">
                Access official financial results, shareholding patterns, Board committee compositions,
                and SEBI LODR Regulation 46 disclosures on our dedicated Investor Relations portal.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3.5">
              <Button
                asChild
                className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-semibold text-white hover:bg-[#143a75]"
              >
                <SiteLink to="/investor-relations">
                  Visit Investor Portal <ArrowRight className="ml-2 h-4 w-4" />
                </SiteLink>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-md border-[#d9dfe6] bg-white px-5 text-sm font-semibold text-[#101820] hover:border-[#1b4b96]"
              >
                <SiteLink to="/leadership">Board &amp; Committees</SiteLink>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 9: ENQUIRY CTA                                        */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-[#07162c] py-16 text-white">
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
              Submit a technical container requirement, request cargo movement evaluation for the
              Shivlakha terminal, or connect with our commercial team.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-md bg-[#1b4b96] px-6 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#143a75] hover:-translate-y-0.5"
            >
              <SiteLink to="/contact#enquiry-form">
                Commercial Enquiry Form <ArrowRight className="ml-2 h-4 w-4" />
              </SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-md border-white/30 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white hover:text-[#07162c]"
            >
              <SiteLink to="/contact">Contact &amp; Directory</SiteLink>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
