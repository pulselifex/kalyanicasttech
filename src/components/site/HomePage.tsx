import {
  ArrowRight,
  Package,
  Train,
  Factory,
  Boxes,
  Lightbulb,
  ShieldCheck,
  CheckCircle2,
  Layers,
  FlaskConical,
  FileText,
  Building2,
  Calendar,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./SiteLink";
import { HomeIntegratedHero } from "./HomeIntegratedHero";

/* ------------------------------------------------------------------ */
/* Section 2: Corporate Transformation 3-Stage Progression Data       */
/* ------------------------------------------------------------------ */
const transformationStages = [
  {
    step: "01",
    phase: "Stage 01 · Foundry & Metallurgical Engineering",
    title: "Heavy Casting Craftsmanship",
    desc: "Established IS 12117:1996 Class A ferrous foundry at Rewari Works (Haryana). Specialised in Lloyd's Register approved ISO 1161 container corner castings and heavy rolling-stock castings from 20 kg to 2,000 kg.",
    metrics: "IS 12117 Class A · ISO 1161 Castings · 2,000 kg Pour",
    icon: Factory,
  },
  {
    step: "02",
    phase: "Stage 02 · Freight Container Manufacturing",
    title: "Specialised Container Fabrication",
    desc: "Expanded into comprehensive freight container manufacturing with 16 specialised container designs. In-house 3D CAD modeling, automated GMAW/FCAW welding, and full-scale ISO 1496 Series-1 load testing rig.",
    metrics: "16 Container Types · ISO 1496 Series-1 Rig · 80T Proof Load",
    icon: Package,
  },
  {
    step: "03",
    phase: "Stage 03 · Multimodal Rail Logistics Platform",
    title: "Integrated Shivlakha Infrastructure",
    desc: "Strategic expansion into rail-linked terminal infrastructure at the 150-acre Integrated Shivlakha Project in Kachchh, Gujarat. Connecting Western Dedicated Freight Corridor (DFC) rail lines and Kandla/Mundra ports.",
    metrics: "150-Acre Platform · Gati Shakti Terminal · Rail Siding",
    icon: Train,
  },
];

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
/* Section 5: Authorised 150-Acre Land Allocation Table               */
/* ------------------------------------------------------------------ */
const shivlakhaAllocations = [
  {
    zone: "Gati Shakti Cargo Terminal (GCT)",
    acres: "30 Acres",
    status: "Operational Rail Siding",
    statusColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
    notes: "Inaugurated 15 September 2026. 720 m broad-gauge siding connecting to Western Railway network. Terminal Code: KEGS (08524078). Commercial freight movement subject to railway scheduling.",
  },
  {
    zone: "Inland Container Depot (ICD)",
    acres: "30 Acres",
    status: "Under Construction",
    statusColor: "text-amber-700 bg-amber-50 border-amber-200",
    notes: "Qualified LOI / In-Principle approval stage. Dedicated customs-bonded import/export container handling yard and administrative facility under development.",
  },
  {
    zone: "Container & Wagon Manufacturing Shed",
    acres: "5 Acres",
    status: "Manufacturing Infrastructure",
    statusColor: "text-blue-700 bg-blue-50 border-blue-200",
    notes: "Heavy fabrication and assembly shed infrastructure co-located with the rail siding. High-capacity manufacturing operations subject to scheduled commissioning.",
  },
  {
    zone: "Strategic Future Expansion",
    acres: "85 Acres",
    status: "Available for Expansion",
    statusColor: "text-slate-700 bg-slate-50 border-slate-200",
    notes: "Allocated land bank for planned multimodal warehousing, bonded logistics parks, liquid cargo storage, and allied industrial freight development.",
  },
];

/* ------------------------------------------------------------------ */
/* Section 6: Selected Innovation & Specialized Concept Highlights    */
/* ------------------------------------------------------------------ */
const innovationHighlights = [
  {
    title: "Double-Stack Dwarf Containers",
    tag: "Electrified Rail Corridors",
    specs: "1,930 mm Height · 2,600 mm Width",
    copy: "Engineered to run double-stacked beneath 25 kV AC overhead electric equipment (OHE) on Indian Railways broad-gauge routes, maximizing train volume without civil route modifications.",
    link: "/innovation#dwarf-containers",
    img: "/assets/containers/Dwarf Container.jpeg",
  },
  {
    title: "304-Grade Stainless Steel Salt Containers",
    tag: "Corrosion Protection",
    specs: "AISI 304 Stainless Steel Body",
    copy: "Designed specifically for harsh marine salt pan environments in Kachchh, eliminating rust contamination in edible/industrial salt transit and extending asset service life.",
    link: "/innovation#stainless-salt",
    img: "/assets/containers/Salt  n multipurpose Containers.png",
  },
  {
    title: "Heavy Open-Top Coiltainers",
    tag: "36 MT Lift · 71 MT Chassis",
    specs: "Integral Cradle Well Design",
    copy: "Engineered with reinforced internal saddles to transport hot-rolled steel coils and heavy steel billets, preventing shifting and distributing concentrated point loads across rail wagons.",
    link: "/products-applications#coiltainers",
    img: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
  },
  {
    title: "CUBOID Parcel & Automotive Boxes",
    tag: "Express Freight Logistics",
    specs: "12.5 m³ Modular Unit Capacity",
    copy: "Modular freight containers optimized for express parcel logistics, e-commerce networks, and multi-tier two-wheeler distribution with rapid mechanical loading.",
    link: "/products-applications#cuboid",
    img: "/assets/containers/Three-Tier Motorcycle Transport Container.png",
  },
];

/* ------------------------------------------------------------------ */
/* Section 7: Corporate Trust & Governance Pillars                    */
/* ------------------------------------------------------------------ */
const trustPillars = [
  {
    title: "Triple ISO Management Accreditations",
    desc: "Certified to ISO 9001:2015 (Quality), ISO 14001:2015 (Environment), and ISO 45001:2018 (Occupational Health & Safety) across operating works.",
    icon: ShieldCheck,
  },
  {
    title: "In-House Metallurgical & NDT Labs",
    desc: "Equipped with 40-Tonne UTM tensile test, -45°C sub-zero Charpy impact testing, spectrometer chemical analysis, USFD, MPI, and dye penetrant inspection.",
    icon: FlaskConical,
  },
  {
    title: "Full-Scale ISO 1496 Series-1 Load Rig",
    desc: "Rigorous physical proof testing: 86,400 kg per corner post 9-high stacking load, transversal racking, floor proof load, and weatherproof water spray testing.",
    icon: Layers,
  },
  {
    title: "Listed Corporate Governance & Transparency",
    desc: "Publicly listed on BSE SME (Scrip: 544023, CIN: L26990DL2012PLC242760), complying with SEBI (LODR) Regulation 46 disclosures and audited statutory filings.",
    icon: FileText,
  },
];

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ============================================================ */}
      {/* SECTION 1: HERO — Strategic Industrial Capability Showcase    */}
      {/* ============================================================ */}
      <HomeIntegratedHero />

      {/* ============================================================ */}
      {/* SECTION 2: CORPORATE TRANSFORMATION (3 Stages)               */}
      {/* ============================================================ */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
              Strategic Evolution
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#101820] sm:text-3xl lg:text-4xl leading-tight">
              Corporate Transformation: From Foundry Heritage to Integrated Logistics
            </h2>
            <p className="mt-4 text-base text-[#44505e] leading-relaxed">
              Kalyani Cast Tech Limited has methodically expanded from specialized ferrous casting craftsmanship to high-capacity freight container engineering, advancing strategically into integrated rail-linked multimodal terminal infrastructure.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {transformationStages.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-[#f8fafc] p-6 sm:p-7 shadow-xs transition-all hover:border-[#1b4b96] hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0e2a55] text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-2xl font-extrabold text-[#1b4b96]/30">
                        {stage.step}
                      </span>
                    </div>
                    <span className="mt-4 block font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                      {stage.phase}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#101820]">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#44505e]">
                      {stage.desc}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#d9dfe6]/60 pt-4">
                    <span className="block font-mono text-xs font-semibold text-[#0e2a55]">
                      {stage.metrics}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3: ABOUT KALYANI CAST TECH LIMITED                    */}
      {/* ============================================================ */}
      <section className="bg-[#f1f4f8] py-16 lg:py-20 border-b border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                Corporate Profile &middot; BSE SME: 544023
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#101820] sm:text-3xl lg:text-4xl leading-tight">
                About Kalyani Cast Tech Limited
              </h2>
              <p className="mt-4 text-base text-[#44505e] leading-relaxed">
                Kalyani Cast Tech Limited is a publicly listed Indian engineering enterprise dedicated to manufacturing specialized freight containers, producing high-integrity railway castings, and developing rail-linked terminal infrastructure.
              </p>
              <p className="mt-3 text-sm text-[#44505e] leading-relaxed">
                Operating with metallurgical discipline, calibrated physical testing, and statutory transparency, the company serves Indian Railways, container train operators (CTOs), and national industrial logistics supply chains.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  asChild
                  className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-semibold text-white hover:bg-[#143a75]"
                >
                  <SiteLink to="/about-us">
                    Read Corporate Profile <ArrowRight className="ml-2 h-4 w-4" />
                  </SiteLink>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-md border-[#d9dfe6] bg-white px-5 text-sm font-semibold text-[#101820] hover:border-[#1b4b96]"
                >
                  <SiteLink to="/leadership">Board &amp; Leadership</SiteLink>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#d9dfe6] bg-white p-5 shadow-xs">
                  <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#1b4b96]">
                    16+
                  </span>
                  <h4 className="mt-1 font-display text-sm font-bold text-[#101820]">
                    Container Models
                  </h4>
                  <p className="mt-1 text-xs text-[#44505e]">
                    ISO standard, dwarf, coiltainer, and bespoke industrial designs.
                  </p>
                </div>
                <div className="rounded-xl border border-[#d9dfe6] bg-white p-5 shadow-xs">
                  <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#0e2a55]">
                    Class A
                  </span>
                  <h4 className="mt-1 font-display text-sm font-bold text-[#101820]">
                    Ferrous Foundry
                  </h4>
                  <p className="mt-1 text-xs text-[#44505e]">
                    IS 12117:1996 accredited heavy casting facility at Rewari Works.
                  </p>
                </div>
                <div className="rounded-xl border border-[#d9dfe6] bg-white p-5 shadow-xs">
                  <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#1b4b96]">
                    80T Rig
                  </span>
                  <h4 className="mt-1 font-display text-sm font-bold text-[#101820]">
                    Physical Testing
                  </h4>
                  <p className="mt-1 text-xs text-[#44505e]">
                    Full-scale ISO 1496 Series-1 structural load and stacking test rig.
                  </p>
                </div>
                <div className="rounded-xl border border-[#d9dfe6] bg-white p-5 shadow-xs">
                  <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#0e2a55]">
                    150 Acres
                  </span>
                  <h4 className="mt-1 font-display text-sm font-bold text-[#101820]">
                    Shivlakha Hub
                  </h4>
                  <p className="mt-1 text-xs text-[#44505e]">
                    Rail-linked multimodal platform in Kachchh, Gujarat.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4: MANUFACTURING CAPABILITIES & INFRASTRUCTURE       */}
      {/* ============================================================ */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                Manufacturing Capabilities
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#101820] sm:text-4xl">
                Integrated Facilities &amp; Production Infrastructure
              </h2>
              <p className="mt-3 text-base text-[#44505e] leading-relaxed">
                Operating heavy engineering works in Rewari (Haryana) and Shivlakha (Gujarat), supported by in-house casting, automated fabrication, structural testing, and custom design engineering.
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
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-xs transition-all hover:border-[#1b4b96] hover:shadow-md"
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
                        <h3 className="font-display text-lg font-bold text-[#101820] group-hover:text-[#1b4b96]">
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
      {/* SECTION 5: INTEGRATED SHIVLAKHA PROJECT & SPV DISCLOSURE      */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-[#07162c] py-16 text-white lg:py-22 border-b border-[#d9dfe6]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Kachchh Multimodal Infrastructure · Gujarat</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                The Integrated Shivlakha Project
              </h2>
              {/* Mandatory Management Authorised SPV Disclosure */}
              <div className="mt-4 rounded-lg border border-emerald-400/30 bg-emerald-950/40 p-4 backdrop-blur-xs">
                <p className="text-sm font-semibold text-emerald-300">
                  The Integrated Shivlakha Project is being developed through KMT Engineering Private Limited, the working Special Purpose Vehicle (SPV) for the project.
                </p>
              </div>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                Located at Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat (Khasra No. 438), the 150-acre platform is strategically situated near National Highway 41, connecting directly to Kandla and Mundra ports and the Western Dedicated Freight Corridor (DFC).
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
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

            <div className="lg:col-span-5">
              <SiteLink
                to="/shivlakha-rail-logistics"
                className="group block overflow-hidden rounded-xl border border-white/15 bg-white/5 shadow-2xl backdrop-blur-xs transition-all hover:border-emerald-400/60"
              >
                <div className="p-1 relative overflow-hidden">
                  <img
                    src="/assets/shivlakha/shivlakha-isometric-masterplan.jpg"
                    alt="Shivlakha Rail and Logistics Platform 150-Acre Master Plan"
                    className="w-full rounded object-contain transition-transform duration-500 group-hover:scale-105"
                    style={{
                      maxHeight: "360px",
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
                    <strong className="text-white">Master Plan Layout:</strong> 150 Acres across 12 infrastructure zones.
                  </div>
                  <span className="font-mono text-emerald-400 font-bold ml-2 shrink-0">
                    Explore &rarr;
                  </span>
                </div>
              </SiteLink>
            </div>
          </div>

          {/* Factual 150-Acre Allocation Table (Section 8 Disclosure) */}
          <div className="mt-12">
            <h3 className="font-display text-lg font-bold text-white mb-4">
              Authorised 150-Acre Platform Allocation &amp; Operational Status
            </h3>
            <div className="overflow-x-auto rounded-xl border border-white/15 bg-white/5 backdrop-blur-xs">
              <table className="w-full text-left text-sm text-white/90">
                <thead className="border-b border-white/10 bg-white/10 font-mono text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th scope="col" className="px-5 py-3.5">Platform Component</th>
                    <th scope="col" className="px-5 py-3.5">Allocation</th>
                    <th scope="col" className="px-5 py-3.5">Operational Status</th>
                    <th scope="col" className="px-5 py-3.5">Statutory Notes &amp; Infrastructure Context</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {shivlakhaAllocations.map((row) => (
                    <tr key={row.zone} className="hover:bg-white/5">
                      <td className="px-5 py-4 font-semibold text-white">{row.zone}</td>
                      <td className="px-5 py-4 font-mono font-bold text-emerald-300">{row.acres}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${row.statusColor}`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs text-white/75 leading-relaxed">{row.notes}</td>
                    </tr>
                  ))}
                  <tr className="bg-white/10 font-bold text-white">
                    <td className="px-5 py-3.5">Total Master Plan Allocation</td>
                    <td className="px-5 py-3.5 font-mono text-emerald-300">150 Acres</td>
                    <td className="px-5 py-3.5 text-xs uppercase font-mono text-emerald-400">Master Site</td>
                    <td className="px-5 py-3.5 text-xs text-white/90">Comprehensive multimodal logistics and container manufacturing platform.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 6: INNOVATION & SPECIALIZED CONCEPTS                  */}
      {/* ============================================================ */}
      <section className="bg-[#f8fafc] py-16 lg:py-20 border-b border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                Research &amp; Specialized Solutions
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#101820] sm:text-4xl">
                Engineered for Physical Freight Challenges
              </h2>
              <p className="mt-3 max-w-2xl text-base text-[#44505e] leading-relaxed">
                Specialized container architectures and rail logistics concepts designed for concentrated payloads, electrified rail routes, and severe corrosion environments.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="h-10 shrink-0 border-[#d9dfe6] bg-white text-[#101820] hover:border-[#1b4b96]"
            >
              <SiteLink to="/innovation">
                Explore Innovations <ArrowRight className="ml-1.5 h-4 w-4" />
              </SiteLink>
            </Button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {innovationHighlights.map((card) => (
              <SiteLink
                key={card.title}
                to={card.link}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-xs transition-all hover:border-[#1b4b96] hover:shadow-md"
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
                    <h3 className="font-display text-lg font-bold text-[#101820] group-hover:text-[#1b4b96]">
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

          <p className="mt-6 text-xs text-[#718096] italic">
            * Note: Certain specialized container designs and rail wagon concepts represent custom engineering solutions and work-in-progress platforms developed to client operational specifications.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 7: CORPORATE TRUST, QUALITY & GOVERNANCE              */}
      {/* ============================================================ */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#d9dfe6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
              Industrial Discipline &amp; Compliance
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#101820] sm:text-3xl lg:text-4xl leading-tight">
              Engineering Discipline, Certifications &amp; Corporate Governance
            </h2>
            <p className="mt-4 text-base text-[#44505e] leading-relaxed">
              Every container, casting, and terminal operation adheres to rigorous quality control frameworks, documented testing regimes, and the governance expectations of a publicly listed enterprise.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#d9dfe6] bg-[#f8fafc] p-6 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0e2a55] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#101820]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#44505e]">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Links to Investor Portal & Quality Page */}
          <div className="mt-10 rounded-xl border border-[#d9dfe6] bg-slate-50 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-display text-base font-bold text-[#101820]">
                Statutory Investor Disclosures &amp; Quality Rig Details
              </h4>
              <p className="text-sm text-[#44505e]">
                Review SEBI LODR Regulation 46 disclosures, board governance, and ISO 1496 load rig specifications.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button
                asChild
                className="h-10 rounded-md bg-[#1b4b96] px-5 text-sm font-semibold text-white hover:bg-[#143a75]"
              >
                <SiteLink to="/engineering-quality">
                  Review Quality Rig <ArrowRight className="ml-1.5 h-4 w-4" />
                </SiteLink>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-10 rounded-md border-[#d9dfe6] bg-white px-5 text-sm font-semibold text-[#101820] hover:border-[#1b4b96]"
              >
                <SiteLink to="/investor-relations">Investor Portal</SiteLink>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 8: CONTACT & COMMERCIAL BUSINESS ENQUIRY              */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-[#07162c] py-16 text-white lg:py-20">
        <div
          className="pointer-events-none absolute -right-20 top-0 h-full w-96 opacity-10"
          style={{
            background: "linear-gradient(135deg, #1b4b96 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:px-8">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-300">
              Commercial &amp; Technical Consultation
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl lg:text-4xl">
              Discuss Your Cargo Movement &amp; Container Requirements
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              Submit technical container specifications, evaluate rail freight siding access at the Shivlakha terminal, or connect directly with our corporate team.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-md bg-[#1b4b96] px-7 text-sm font-bold text-white shadow-md transition-all hover:bg-[#143a75] hover:-translate-y-0.5"
            >
              <SiteLink to="/contact#enquiry-form">
                Commercial Enquiry Form <ArrowRight className="ml-2 h-4 w-4" />
              </SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-md border-white/30 bg-transparent px-6 text-sm font-bold text-white hover:bg-white hover:text-[#07162c]"
            >
              <SiteLink to="/contact">Corporate Directory &amp; Offices</SiteLink>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
