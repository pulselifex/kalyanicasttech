import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { Button } from "@/components/ui/button";
import {
  Factory,
  CheckCircle2,
  Train,
  ArrowRight,
  ShieldCheck,
  Building2,
  Calendar,
  Layers,
  MapPin,
  Users,
  Compass,
  FileCheck,
  TrendingUp,
  AlertCircle,
  ExternalLink,
} from "lucide-react";

export const Route = createFileRoute("/about-us")({
  head: () => pageHead("/about-us"),
  component: AboutUsPage,
});

export function AboutUsPage() {
  return (
    <article className="min-h-screen bg-slate-950 text-slate-100" aria-labelledby="about-kalyani-heading">
      {/* ============================================================ */}
      {/* 1. SECTION 1 — CORPORATE HERO                                */}
      {/* ============================================================ */}
      <header className="relative overflow-hidden bg-slate-950 border-b border-slate-800">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/manufacturing/hero_facade_kct.png"
            alt="Kalyani Cast Tech Limited Rewari Works corporate and manufacturing facility facade"
            className="h-full w-full object-cover object-center opacity-25 filter grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-900/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
            <SiteLink to="/" className="hover:text-blue-400 transition-colors">
              Home
            </SiteLink>
            <span>/</span>
            <span className="text-blue-300 font-semibold">About Kalyani</span>
          </nav>

          {/* Draft Status Badge & Statutory Strip */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-600/50 bg-amber-950/60 px-3.5 py-1 text-xs font-mono font-medium text-amber-300 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              Internal draft — verify/approve before publication
            </div>
            <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3.5 py-1 text-xs font-mono text-slate-300">
              <span className="font-semibold text-white">BSE SME: 544023</span>
              <span className="text-slate-600">&middot;</span>
              <span>CIN: L26990DL2012PLC242760</span>
              <span className="text-slate-600">&middot;</span>
              <span>Inc. Sep 2012</span>
            </div>
          </div>

          <p className="text-sm font-semibold uppercase tracking-wider text-blue-400 font-mono">
            Corporate Profile &amp; Business Overview
          </p>

          <h1
            id="about-kalyani-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Kalyani Cast Tech Limited
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Engineering and manufacturing capabilities supporting specialised industrial and
            infrastructure applications across freight container fabrication, precision railway
            castings, and multimodal logistics development.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
            >
              <a href="#business-areas">
                Explore Our Business <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-slate-700 bg-slate-900/80 px-6 text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:text-white"
            >
              <SiteLink to="/contact#enquiry-form">
                Connect with Us
              </SiteLink>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-11 rounded-md text-sm font-semibold text-slate-400 hover:bg-slate-900 hover:text-white"
            >
              <SiteLink to="/contact">
                Corporate Directory &rarr;
              </SiteLink>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* ============================================================ */}
        {/* 2. SECTION 2 — WHO WE ARE                                    */}
        {/* ============================================================ */}
        <section aria-labelledby="who-we-are-heading" className="scroll-mt-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-400">
                  Section 02 · Corporate Identity
                </p>
                <h2 id="who-we-are-heading" className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Who We Are
                </h2>
                <p className="mt-1 text-base font-medium text-slate-300">
                  An Industrial Engineering Enterprise Focused on Heavy Cargo Equipment &amp; Infrastructure
                </p>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-400">
                <p>
                  <strong className="text-slate-200">Kalyani Cast Tech Limited</strong> is an Indian listed
                  industrial engineering company incorporated in September 2012 (BSE SME: 544023, CIN:
                  L26990DL2012PLC242760). The company develops, fabricates, and supplies specialised freight
                  containers, precision ferrous castings, and heavy engineering components designed to meet the
                  rigorous operating standards of rail logistics and industrial bulk transport.
                </p>
                <p>
                  Our operations are structured around a disciplined, dual-location industrial framework:
                  an established manufacturing and foundry base at <strong className="text-slate-200">Rewari Works</strong> (Haryana),
                  coupled with an ongoing rail-linked multimodal logistics and manufacturing development at{" "}
                  <strong className="text-slate-200">Shivlakha</strong> (Kachchh, Gujarat).
                </p>
              </div>

              {/* Statutory SPV Disclosure Card */}
              <div className="rounded-xl border border-blue-900/60 bg-blue-950/30 p-5 backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-blue-300 font-semibold">
                      Corporate Project &amp; Subsidiary Framework
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-blue-100">
                      The Shivlakha Integrated Project is being developed through KMT Engineering Private Limited,
                      the project&apos;s working special purpose vehicle (SPV), within the Kalyani Cast Tech Limited
                      business framework.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Corporate Fact & Identifier Registry Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 font-mono border-b border-slate-800 pb-3 flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-blue-400" />
                  Statutory &amp; Operational Overview
                </h3>

                <dl className="mt-4 divide-y divide-slate-800/80 text-xs sm:text-sm">
                  <div className="py-2.5 flex justify-between items-center">
                    <dt className="text-slate-400">Legal Entity Name</dt>
                    <dd className="font-semibold text-white">Kalyani Cast Tech Limited</dd>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <dt className="text-slate-400">Incorporation Date</dt>
                    <dd className="font-mono text-slate-200">September 2012</dd>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <dt className="text-slate-400">Stock Exchange Listing</dt>
                    <dd className="font-mono text-emerald-400 font-semibold">BSE SME (Scrip: 544023)</dd>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <dt className="text-slate-400">Corporate Identity Number</dt>
                    <dd className="font-mono text-slate-300">L26990DL2012PLC242760</dd>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <dt className="text-slate-400">Manufacturing Works</dt>
                    <dd className="text-slate-200 text-right">Rewari Works, Haryana</dd>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <dt className="text-slate-400">Integrated Development</dt>
                    <dd className="text-slate-200 text-right">Shivlakha, Kachchh, Gujarat</dd>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <dt className="text-slate-400">Foundry Standard</dt>
                    <dd className="font-mono text-slate-200">IS 12117 Class A (Rewari)</dd>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <dt className="text-slate-400">Project Execution SPV</dt>
                    <dd className="text-slate-300 text-right">KMT Engineering Pvt. Ltd.</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 3. SECTION 3 — OUR BUSINESS (FIVE INDUSTRIAL PILLARS)        */}
        {/* ============================================================ */}
        <section id="business-areas" aria-labelledby="our-business-heading" className="scroll-mt-24">
          <div className="max-w-3xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-400">
              Section 03 · Industrial Operations
            </p>
            <h2 id="our-business-heading" className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Our Business
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Kalyani Cast Tech Limited focuses on five coordinated industrial areas, combining specialised container
              fabrication and precision ferrous castings with heavy engineering infrastructure and rail logistics development.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Business Area 1: Specialised Container Manufacturing */}
            <div className="group rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-sm hover:border-slate-700 transition-all flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden bg-slate-950">
                <img
                  src="/assets/containers/Salt  n multipurpose Containers.png"
                  alt="Specialised freight containers in assembly yard at Kalyani Cast Tech"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-1 flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                    Business Area 01
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    Specialised Container Manufacturing
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Engineering and fabrication of ISO standard intermodal containers, heavy open-top coiltainers,
                    bulk mineral containers, and application-specific boxes tailored to customer cargo load limits.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <SiteLink
                    to="/products-applications"
                    className="inline-flex items-center text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Explore Container Products <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </SiteLink>
                </div>
              </div>
            </div>

            {/* Business Area 2: Precision Castings */}
            <div className="group rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-sm hover:border-slate-700 transition-all flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden bg-slate-950 flex items-center justify-center p-4">
                <img
                  src="/assets/castings/corner-castings-for-containers.png"
                  alt="Certified container corner castings manufactured by Kalyani Cast Tech"
                  className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-1 flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                    Business Area 02
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    Precision Castings
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Production of high-integrity ferrous castings including certified container corner castings,
                    locomotive brake blocks, bearing housings, and structural railway equipment.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <SiteLink
                    to="/products-applications"
                    className="inline-flex items-center text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    View Precision Castings <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </SiteLink>
                </div>
              </div>
            </div>

            {/* Business Area 3: Industrial Manufacturing Facilities */}
            <div className="group rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-sm hover:border-slate-700 transition-all flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden bg-slate-950">
                <img
                  src="/assets/manufacturing/Rewari Kalyani Casttech.png"
                  alt="Rewari Works heavy fabrication bay and foundry facilities"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-1 flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                    Business Area 03
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    Industrial Manufacturing Facilities
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Foundry casting, automated plasma cutting, hydraulic forming, structural boxing, shot-blasting,
                    and climate-controlled industrial coating at our established Rewari Works in Haryana.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <SiteLink
                    to="/facilities"
                    className="inline-flex items-center text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Inspect Manufacturing Works <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </SiteLink>
                </div>
              </div>
            </div>

            {/* Business Area 4: Engineering & Quality Verification */}
            <div className="group rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-sm hover:border-slate-700 transition-all flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden bg-slate-950">
                <img
                  src="/assets/manufacturing/Container Welding Process after Boxing.jpg"
                  alt="Container structural welding and quality testing verification"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-1 flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                    Business Area 04
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    Engineering &amp; Quality Capabilities
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    In-house 3D CAD design analysis, metallurgical laboratory testing, spectrometer chemical audits,
                    and a full-scale ISO 1496 Series-1 container structural test rig verifying loads up to 96,012 kg.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <SiteLink
                    to="/engineering-quality"
                    className="inline-flex items-center text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Review Quality &amp; Test Rig <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </SiteLink>
                </div>
              </div>
            </div>

            {/* Business Area 5: Integrated Shivlakha Multimodal Project */}
            <div className="group rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-sm hover:border-slate-700 transition-all flex flex-col justify-between md:col-span-2 lg:col-span-2">
              <div className="aspect-[21/9] overflow-hidden bg-slate-950">
                <img
                  src="/assets/shivlakha/Shivlakha GCT Rail Terminal.png"
                  alt="Shivlakha General Cargo Terminal rail siding and infrastructure"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-1 flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                    Business Area 05 · Multimodal Rail Platform
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    Integrated Shivlakha Project Development
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    A contiguous 150-acre integrated development in Kachchh, Gujarat co-locating container and wagon
                    manufacturing with a private broad-gauge rail cargo terminal (GCT, inaugurated 15 September 2026),
                    planned inland container depot (ICD under construction), and future expansion land bank.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <SiteLink
                    to="/shivlakha-rail-logistics"
                    className="inline-flex items-center text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Explore Shivlakha Integrated Project <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </SiteLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 4. SECTION 4 — MANUFACTURING & ENGINEERING ORIENTATION       */}
        {/* ============================================================ */}
        <section aria-labelledby="manufacturing-orientation-heading" className="scroll-mt-24">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 sm:p-10">
            <div className="max-w-3xl">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-400">
                Section 04 · Technical Execution
              </p>
              <h2 id="manufacturing-orientation-heading" className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Manufacturing &amp; Engineering Orientation
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-400">
                Our engineering practices are governed by strict application parameters: cargo characteristics,
                tare-weight optimization, structural safety margins, and verified inspection protocols.
              </p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                <div className="h-8 w-8 rounded-lg bg-blue-950/60 border border-blue-800/50 flex items-center justify-center text-blue-400 mb-3">
                  <Layers className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-white">Cargo-Centric Design</h3>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                  Every container configuration originates from cargo payload specifications, load distribution patterns,
                  handling equipment constraints, and route dimensional envelopes.
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                <div className="h-8 w-8 rounded-lg bg-blue-950/60 border border-blue-800/50 flex items-center justify-center text-blue-400 mb-3">
                  <Factory className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-white">Standardised Fabrication</h3>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                  Automated plasma plate cutting, precision jig fixtures, certified welding processes, and controlled
                  surface preparation maintain dimensional accuracy across production runs.
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                <div className="h-8 w-8 rounded-lg bg-blue-950/60 border border-blue-800/50 flex items-center justify-center text-blue-400 mb-3">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-white">Inspection &amp; Quality Control</h3>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                  Spectrometric chemical analysis, weld non-destructive testing (NDT), ultrasonic flaw detection, and
                  formal ISO 1496 Series-1 physical load testing verify structural performance.
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                <div className="h-8 w-8 rounded-lg bg-blue-950/60 border border-blue-800/50 flex items-center justify-center text-blue-400 mb-3">
                  <Compass className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-white">Application Engineering</h3>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                  Tailoring container designs for specialized commodities—such as coiltainers for steel rolls,
                  bulk hoppers for minerals, and high-cube units for low-density volume cargo.
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                <div className="h-8 w-8 rounded-lg bg-blue-950/60 border border-blue-800/50 flex items-center justify-center text-blue-400 mb-3">
                  <Users className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-white">Customer Technical Alignment</h3>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                  Collaborative technical reviews with supply-chain heads and container train operators ensure
                  equipment compatibility with terminal handling systems and rail rolling stock.
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                <div className="h-8 w-8 rounded-lg bg-blue-950/60 border border-blue-800/50 flex items-center justify-center text-blue-400 mb-3">
                  <FileCheck className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-white">Regulatory Conformity</h3>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                  Manufacturing procedures conform to Indian Standards (IS), ISO requirements, and Lloyd&apos;s
                  Register/IRS specifications where certified, verified against current documentation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 5. SECTION 5 — OUR INDUSTRIAL DEVELOPMENT                    */}
        {/* ============================================================ */}
        <section aria-labelledby="industrial-development-heading" className="scroll-mt-24">
          <div className="max-w-3xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-400">
              Section 05 · Strategic Evolution
            </p>
            <h2 id="industrial-development-heading" className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Our Industrial Development
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Kalyani Cast Tech Limited&apos;s development trajectory connects proven manufacturing works with phased,
              multimodal infrastructure. Explore the dedicated sections of our corporate platform:
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <SiteLink
              to="/facilities"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-5 hover:border-slate-700 transition-all block"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span>Facility Infrastructure</span>
                <ArrowRight className="h-4 w-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="mt-2 text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                Manufacturing Facilities &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Review installed foundry casting, cutting, boxing, and paint facilities at Rewari Works (Haryana).
              </p>
            </SiteLink>

            <SiteLink
              to="/products-applications"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-5 hover:border-slate-700 transition-all block"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span>Equipment Catalogue</span>
                <ArrowRight className="h-4 w-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="mt-2 text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                Products &amp; Applications &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Examine verified container models, coiltainers, and precision castings with technical data sheets.
              </p>
            </SiteLink>

            <SiteLink
              to="/innovation"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-5 hover:border-slate-700 transition-all block"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span>Engineering R&amp;D</span>
                <ArrowRight className="h-4 w-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="mt-2 text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                Innovation &amp; Concepts &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Inspect next-generation rolling-stock concepts, specialized cargo units, and developmental prototypes.
              </p>
            </SiteLink>

            <SiteLink
              to="/engineering-quality"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-5 hover:border-slate-700 transition-all block"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span>Testing &amp; Compliance</span>
                <ArrowRight className="h-4 w-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="mt-2 text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                Engineering &amp; Quality &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Review full-scale ISO 1496 stacking test rig, laboratory equipment, and quality assurance framework.
              </p>
            </SiteLink>

            <SiteLink
              to="/shivlakha-rail-logistics"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-5 hover:border-slate-700 transition-all block sm:col-span-2 lg:col-span-2"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span>150-Acre Multimodal Hub</span>
                <ArrowRight className="h-4 w-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="mt-2 text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                Shivlakha Integrated Project &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Explore the master development combining an operational General Cargo Terminal (GCT, 30 acres, ready),
                Inland Container Depot (ICD, 30 acres, under construction), manufacturing shed (5 acres), and 85-acre land bank.
              </p>
            </SiteLink>
          </div>

          {/* Shivlakha Operational Status Clarity Callout */}
          <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/40 p-4 text-xs text-slate-400 leading-relaxed">
            <span className="font-semibold text-slate-300">Status Clarity Note:</span> Siding completion and infrastructure
            readiness at the Shivlakha GCT do not constitute regular commercial schedules or published tariffs. Siding access,
            container handling, and commercial operations are subject to railway operating rules, bilateral agreements, and
            statutory clearances.
          </div>
        </section>

        {/* ============================================================ */}
        {/* 6. SECTION 6 — OUR APPROACH                                  */}
        {/* ============================================================ */}
        <section aria-labelledby="our-approach-heading" className="scroll-mt-24">
          <div className="max-w-3xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-400">
              Section 06 · Corporate Methodology
            </p>
            <h2 id="our-approach-heading" className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Our Approach
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              We anchor our commercial relationships in engineering discipline, verified capabilities, and honest
              operational disclosure rather than generic corporate claims.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 space-y-2">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Manufacturing Quality &amp; Precision
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Adherence to specified metallurgical compositions, dimensional tolerances, and multi-stage inspection
                checklists across casting and fabrication bays.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 space-y-2">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Customer Requirements First
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Evaluating cargo density, handling equipment, and route axle-load parameters before proposing
                specific container structural drawings or material grades.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 space-y-2">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Engineering Discipline &amp; Verification
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Validating performance through accredited physical testing—including full-scale structural load
                stacking and spectrometer testing—prior to dispatch.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 space-y-2">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Disciplined Phased Development
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Expanding manufacturing and logistics infrastructure through verified milestones, ensuring that
                operational readiness precedes commercial commitments.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 7. SECTION 7 — EXPLORE KALYANI (8 APPROVED DESTINATIONS)     */}
        {/* ============================================================ */}
        <section aria-labelledby="explore-kalyani-heading" className="scroll-mt-24">
          <div className="max-w-3xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-400">
              Section 07 · Comprehensive Directory
            </p>
            <h2 id="explore-kalyani-heading" className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Explore Kalyani
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Navigate across the complete corporate, industrial, and investor destinations of the Kalyani Cast Tech Limited platform:
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SiteLink
              to="/our-journey"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:border-blue-500/50 hover:bg-slate-900 transition-all block"
            >
              <Calendar className="h-5 w-5 text-blue-400 mb-2" />
              <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                Our Journey &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Review the 14-year chronological development ledger from 2012 incorporation to 2026 rail terminal milestones.
              </p>
            </SiteLink>

            <SiteLink
              to="/leadership"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:border-blue-500/50 hover:bg-slate-900 transition-all block"
            >
              <Users className="h-5 w-5 text-blue-400 mb-2" />
              <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                Board &amp; Management &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Verified leadership profiles, executive management, independent directors, and governance committees.
              </p>
            </SiteLink>

            <SiteLink
              to="/facilities"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:border-blue-500/50 hover:bg-slate-900 transition-all block"
            >
              <Factory className="h-5 w-5 text-blue-400 mb-2" />
              <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                Manufacturing &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Explore the dual facilities at Rewari Works (foundry and fabrication) and Shivlakha (manufacturing shed).
              </p>
            </SiteLink>

            <SiteLink
              to="/products-applications"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:border-blue-500/50 hover:bg-slate-900 transition-all block"
            >
              <Layers className="h-5 w-5 text-blue-400 mb-2" />
              <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                Products &amp; Applications &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Standard ISO containers, specialized cargo solutions, and precision corner castings catalogue.
              </p>
            </SiteLink>

            <SiteLink
              to="/engineering-quality"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:border-blue-500/50 hover:bg-slate-900 transition-all block"
            >
              <ShieldCheck className="h-5 w-5 text-blue-400 mb-2" />
              <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                Engineering &amp; Quality &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Inspection protocols, testing equipment, metallurgical laboratory, and load testing verification.
              </p>
            </SiteLink>

            <SiteLink
              to="/shivlakha-rail-logistics"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:border-blue-500/50 hover:bg-slate-900 transition-all block"
            >
              <Train className="h-5 w-5 text-blue-400 mb-2" />
              <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                Shivlakha Project &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                150-acre multimodal development combining GCT rail terminal, ICD under construction, and expansion land.
              </p>
            </SiteLink>

            <SiteLink
              to="/investor-relations"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:border-blue-500/50 hover:bg-slate-900 transition-all block"
            >
              <TrendingUp className="h-5 w-5 text-blue-400 mb-2" />
              <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                Investor Relations &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Official BSE SME disclosures, audited financial reports, corporate presentations, and shareholder contacts.
              </p>
            </SiteLink>

            <SiteLink
              to="/contact"
              className="group rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:border-blue-500/50 hover:bg-slate-900 transition-all block"
            >
              <MapPin className="h-5 w-5 text-blue-400 mb-2" />
              <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                Contact Desk &rarr;
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Corporate registered office, plant addresses, investor grievance contacts, and business enquiry routing.
              </p>
            </SiteLink>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 8. SECTION 8 — BUSINESS ENQUIRY                              */}
        {/* ============================================================ */}
        <section aria-labelledby="connect-heading" className="scroll-mt-24">
          <div className="rounded-2xl border border-blue-900/60 bg-gradient-to-br from-blue-950/60 via-slate-900/80 to-slate-950 p-8 sm:p-10 shadow-lg">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl space-y-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Section 08 · Commercial Dialogue
                </span>
                <h2 id="connect-heading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Connect with Kalyani Cast Tech Limited
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  We invite industrial cargo consignors, railway freight operators, fleet leasing organizations,
                  and engineering procurement teams to discuss container manufacturing requirements, precision
                  castings, or multimodal logistics planning.
                </p>
                <p className="text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                  Commercial terms, siding access protocols, technical drawings, and manufacturing schedules
                  are shared strictly under bilateral confidentiality agreements and qualified industrial discussions.
                </p>
              </div>

              <div className="shrink-0 flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  className="h-11 rounded-md bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
                >
                  <SiteLink to="/contact#enquiry-form">
                    Submit Commercial Enquiry <ArrowRight className="ml-2 h-4 w-4" />
                  </SiteLink>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-md border-slate-700 bg-slate-900/80 px-6 text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:text-white"
                >
                  <SiteLink to="/contact">
                    View Corporate Directory
                  </SiteLink>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
