import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { ContainerCatalog } from "@/components/site/ContainerCatalog";
import { CargoSolutionsGrid } from "@/components/site/CargoSolutionsGrid";
import { Button } from "@/components/ui/button";
import {
  Package,
  Layers,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileSpreadsheet,
  Cog,
  Train,
  Factory,
  FileText,
  Lock,
  ExternalLink,
} from "lucide-react";

export const Route = createFileRoute("/products-applications")({
  head: () => pageHead("/products-applications"),
  component: ProductsApplicationsPage,
});

export function ProductsApplicationsPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-24">
      {/* ============================================================ */}
      {/* Section 1: Product Hero Banner                               */}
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
            <span className="text-amber-300">Products &amp; Applications</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Engineered Freight Containers &middot; ISO 1496 Series-1 Rig Tested
          </div>

          <p className="mt-4 text-xs font-mono font-bold uppercase tracking-widest text-[#5b8def]">
            Kalyani Cast Tech Limited &middot; Manufacturing Capabilities &amp; Product Catalogue
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            The cargo picks the container. We engineer it.
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg">
            Explore Kalyani Cast Tech Limited&apos;s specialised freight container range, heavy-payload steel coiltainers, double-stack dwarf solutions, and precision ferrous castings. Designed to international standards (ISO 1496 Series-1, CSC 1972) and verified through in-house structural load testing at Rewari Works.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <a href="#catalogue">
                Explore Product Catalogue <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
            >
              <a href="#cargo-solutions">Solutions by Cargo</a>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-11 rounded-md text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white"
            >
              <SiteLink to="/contact#enquiry-form">Commercial &amp; Technical Enquiry</SiteLink>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* ============================================================ */}
        {/* Section 2: Supported Product Categories                      */}
        {/* ============================================================ */}
        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#d9dfe6] pb-3">
            <div>
              <p className="eyebrow text-[#1b4b96]">Supported Product Categories</p>
              <h2 className="font-display text-xl font-bold text-[#101820]">
                Explore by Equipment &amp; Component Range
              </h2>
            </div>
            <p className="text-xs text-[#44505e]">
              Categorised freight equipment verified through engineering documentation and authentic production records
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Specialised High-Cube & Bulk",
                desc: "High volumetric efficiency containers engineered for low-density bulk cargo, including 84 m³ yarn/cotton configurations and multi-commodity units.",
                anchor: "catalogue",
                tag: "ISO 1496 Series-1",
                img: "/assets/containers/20 HC SuperHigh Volume Container.png",
              },
              {
                title: "Double-Stack Dwarf Range",
                desc: "2,600 mm wide × 1,930 mm low-profile profile engineered for double-stack rail operations beneath 25 kV AC electrified overhead equipment (OHE).",
                anchor: "dwarf",
                tag: "Electrified Corridors",
                img: "/assets/containers/Dwarf Container.jpg",
              },
              {
                title: "Heavy Coiltainers & Steel Freight",
                desc: "Open-top heavy units rated for 36 MT lift-on and 71 MT chassis operation, designed for heavy hot-rolled coils and 12-meter TMT rebar bundles.",
                anchor: "coiltainers",
                tag: "71 MT Chassis Protocol",
                img: "/assets/containers/CJ DARCL42 feet contr.png",
              },
              {
                title: "CUBOID Parcel & Automotive Boxes",
                desc: "12.5 m³ modular intermodal boxes carrying 10 motorbikes or 4 three-wheelers per unit, engineered for standard BLC rail flat wagons.",
                anchor: "cuboid",
                tag: "Parcel & Auto Logistics",
                img: "/assets/containers/Three-Tier Motorcycle Transport Container.png",
              },
              {
                title: "Cargo & Industry Solutions",
                desc: "6-Sector commodity matching matrix aligning cargo characteristics with verified container designs and terminal transshipment methods.",
                anchor: "cargo-solutions",
                tag: "Commodity Matching",
                img: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
              },
              {
                title: "Precision Foundry & Rail Castings",
                desc: "Lloyd's Register certified ISO 1161 container corner fittings and locomotive components cast at our Rewari Class A foundry (IS 12117:1996).",
                anchor: "castings",
                tag: "IS 12117 Class A",
                img: "/assets/castings/corner-castings-for-containers.png",
              },
            ].map((card) => (
              <a
                key={card.anchor}
                href={`#${card.anchor}`}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm transition-all duration-300 hover:border-[#1b4b96] hover:shadow-md"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 relative">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded bg-[#0e2a55]/90 px-2 py-0.5 font-mono text-xs font-bold text-white shadow-xs">
                      {card.tag}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-base font-bold text-[#101820] group-hover:text-[#1b4b96] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#44505e]">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <div className="px-4 pb-3 pt-1 border-t border-[#f1f4f8] flex items-center justify-between text-sm font-bold text-[#1b4b96]">
                  <span>Explore Equipment Range</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            ))}
          </div>

          {/* Rolling Stock & Innovation Callout Note */}
          <div className="mt-6 rounded-lg border border-[#b8c9e5] bg-gradient-to-r from-[#ebf3fe] via-white to-white p-4 text-xs sm:text-sm text-[#44505e] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Train className="h-4 w-4 text-[#1b4b96] shrink-0" />
              <span>
                <strong>Looking for Railway Rolling Stock Concepts?</strong> Rolling stock R&amp;D concepts (bi-level auto car carriers and special container flat wagons) belong strictly in our separate Innovation section.
              </span>
            </div>
            <SiteLink
              to="/innovation"
              className="inline-flex items-center gap-1 font-bold text-[#1b4b96] hover:underline shrink-0"
            >
              <span>Explore Innovation R&amp;D</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </SiteLink>
          </div>
        </div>

        {/* ============================================================ */}
        {/* Section 3: Visual-First Product Catalogue                    */}
        {/* ============================================================ */}
        <div id="containers" className="scroll-mt-28" />
        <div id="catalogue" className="mt-16 scroll-mt-28">
          <div className="mb-8">
            <p className="eyebrow text-[#1b4b96]">
              Interactive Engineering Catalogue
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              Container Range &amp; Verified Configurations
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Filter by category, search by dimensional parameters, or select any container to inspect the certified engineering drawer with verified tolerances, gross weight limits, and floor load ratings.
            </p>
          </div>

          <ContainerCatalog />
        </div>

        {/* ============================================================ */}
        {/* Section 4: 6-Sector Cargo & Industry Solutions Grid          */}
        {/* ============================================================ */}
        <div id="cargo-solutions" className="mt-20 scroll-mt-28">
          <CargoSolutionsGrid />
        </div>

        {/* ============================================================ */}
        {/* Section 5: Technical Documentation & Drawing Policy          */}
        {/* ============================================================ */}
        <div className="mt-20 rounded-xl border border-[#b8c9e5] bg-white p-8 shadow-sm">
          <div className="border-b border-[#d9dfe6] pb-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#1b4b96]" />
              <p className="eyebrow text-[#1b4b96]">
                Drawing Security &amp; Documentation Policy
              </p>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
              Technical Documentation &amp; Engineering Drawing Governance
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Kalyani Cast Tech Limited protects its engineering intellectual property, proprietary structural profiles, and customer-specific designs through strict document access controls.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#1b4b96]">
                <Lock className="h-4 w-4 text-[#1b4b96]" />
                <span>CONFIDENTIAL DRAWINGS</span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-[#101820]">
                Manufacturing Prints
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#44505e]">
                Detailed component-level fabrication drawings, internal weld schedules, and toolroom fixtures are strictly confidential and protected against public disclosure.
              </p>
            </div>

            <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#1b4b96]">
                <FileText className="h-4 w-4 text-[#1b4b96]" />
                <span>CONTROLLED GA DRAWINGS</span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-[#101820]">
                General Arrangement
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#44505e]">
                Full General Arrangement (GA) drawing packages are released strictly under verified engineering enquiries following file-specific Engineering and IP review.
              </p>
            </div>

            <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#1b4b96]">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>PUBLIC DIAGRAMS</span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-[#101820]">
                Sanitised Schematics
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#44505e]">
                Only sanitised line drawings illustrating overall exterior envelopes and principal dimensions are published on public-facing digital channels.
              </p>
            </div>

            <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#1b4b96]">
                <Cog className="h-4 w-4 text-[#1b4b96]" />
                <span>METADATA GOVERNANCE</span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-[#101820]">
                CAD Layer Sanitisation
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#44505e]">
                All technical visuals undergo metadata scrubbing and CAD layer stripping to ensure proprietary design tolerances and customer details remain secure.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#b8c9e5] bg-[#ebf3fe]/60 p-5">
            <div>
              <h4 className="font-display text-base font-bold text-[#101820]">
                Require Controlled Engineering Datasheets or GA Drawings?
              </h4>
              <p className="mt-1 text-xs text-[#44505e]">
                Verified engineering and procurement teams can request official documentation packages directly from our design team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                className="h-10 rounded-md bg-[#1b4b96] px-5 text-xs font-bold text-white hover:bg-[#143a75]"
              >
                <SiteLink to="/contact#enquiry-form">
                  Request Technical Datasheet / GA Drawing &rarr;
                </SiteLink>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-10 rounded-md border-[#d9dfe6] bg-white px-5 text-xs font-semibold text-[#101820] hover:border-[#1b4b96]"
              >
                <SiteLink to="/engineering-quality">
                  Testing Rig &amp; Certifications
                </SiteLink>
              </Button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* Section 6A: Foundry & Railway Castings Section (#castings)   */}
        {/* ============================================================ */}
        <div id="foundry" className="scroll-mt-28" />
        <div
          id="castings"
          className="mt-20 scroll-mt-28 rounded-xl border border-[#d9dfe6] bg-white p-8 shadow-sm"
        >
          <div className="border-b border-[#d9dfe6] pb-6">
            <p className="eyebrow text-[#1b4b96]">
              Foundry &amp; Railway Castings
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
              Precision Ferrous Castings for Rail &amp; Core Industry
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Produced at our Class A ferrous foundry at Rewari, Haryana (IS 12117:1996), supplying
              high-load structural cast steel, SG iron (ductile iron), and graded grey cast iron
              from 20 kg to 2,000 kg single pours.
            </p>
          </div>

          {/* 5-Photo Foundry & Component Showcase Grid */}
          <div className="mt-8">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96] block mb-4">
              Authentic Production Component Photography (Rewari Works)
            </span>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  src: "/assets/castings/corner-castings-for-containers.png",
                  name: "Container Corner Castings",
                  spec: "ISO 1161 & 242 × 115 × 178 mm Dwarf Fittings · Lloyd's Register Approved",
                  desc: "Precision cast steel corner fittings for ISO containers and wide-body dwarf containers.",
                },
                {
                  src: "/assets/castings/adapter-for-WDG4-loco.png",
                  name: "WDG4 Locomotive Adapter",
                  spec: "Heavy Freight Diesel Locomotive Bogie Component · High-Tensile Cast Steel",
                  desc: "Machined adapter for WDG4 locomotive bogie assemblies running on Indian Railways.",
                },
                {
                  src: "/assets/castings/bearing-housing-for-electrical-loco.png",
                  name: "Electric Locomotive Bearing Housing",
                  spec: "Grade DIN 17182 Structural Cast Steel · Precision CNC Machined",
                  desc: "Axle bearing housing for electric locomotives, stress-relieved via computerized heat treatment.",
                },
                {
                  src: "/assets/castings/CI-brake-blocks.png",
                  name: "Graded Cast-Iron Brake Blocks",
                  spec: "High-Friction Graded Cast Iron · Indian Railways Rolling-Stock Specification",
                  desc: "Locomotive and wagon brake shoes cast in-house with continuous metallurgical testing.",
                },
                {
                  src: "/assets/castings/end-covers-for-electrical-locos.png",
                  name: "Electrical Loco End Covers & Plungers",
                  spec: "Traction Motor End Covers & Buffer Plungers · High Impact Resistance",
                  desc: "Heavy-duty end covers and coach buffer plungers for high-impact operating conditions.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm"
                >
                  <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                    <img
                      src={item.src}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="border-t border-[#d9dfe6] bg-[#0a1f3d] px-3.5 py-2 text-xs font-mono font-medium text-white/90">
                    {item.spec}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display text-base font-bold text-[#101820]">{item.name}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#44505e]">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-6">
              <span className="font-mono text-xs font-bold text-[#1b4b96]">ISO 1161 &amp; DWARF CORNER FITTINGS</span>
              <h3 className="mt-1 font-display text-lg font-bold text-[#101820]">
                Container Corner Fittings (ISO 1161 &amp; Dwarf)
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#44505e]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>
                    <strong>Standard ISO 1161:</strong> Corner castings certified by Lloyd&apos;s
                    Register and Indian Register of Shipping for international ISO containers.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>
                    <strong>Wide-Body Dwarf (242 &times; 115 &times; 178 mm):</strong> Proprietary
                    modified corner fittings engineered for 2,600 mm-wide double-stack dwarf units.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-6">
              <span className="font-mono text-xs font-bold text-[#1b4b96]">IS 12117 CLASS A FOUNDRY / RDSO RAILWAY CASTINGS</span>
              <h3 className="mt-1 font-display text-lg font-bold text-[#101820]">
                Railway Rolling-Stock Castings (20 kg to 2,000 kg)
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#44505e]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>
                    <strong>Locomotive Components:</strong> WDG4 locomotive adapters, electric loco
                    bearing housings in DIN 17182 material, and traction motor hubs.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>
                    <strong>Braking &amp; Buffing:</strong> Graded cast-iron brake blocks and side
                    buffer plungers for Indian Railways coaches and freight stock.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* Section 6B: Custom Engineering & Commercial Enquiry          */}
        {/* ============================================================ */}
        <div className="mt-16 rounded-xl border border-[#b8c9e5] bg-gradient-to-r from-[#ebf3fe] via-white to-white p-8 shadow-sm">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#1b4b96]">
              Custom Engineering &amp; Commercial Enquiry
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
              Looking for the Right Container Configuration?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#44505e]">
              Share your cargo, bulk density, and transit route constraints with our engineering team. We engineer each container around the cargo rather than forcing cargo into a generic box.
            </p>

            <div className="mt-6 border-t border-[#b8c9e5] pt-6">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96] block mb-3">
                Key Parameters We Review to Confirm a Configuration:
              </span>
              <div className="grid gap-3 sm:grid-cols-2 text-xs">
                {[
                  "Commodity type and bulk density (kg/m³)",
                  "Unit dimensions and total payload weight",
                  "Loading and unloading method (crane, forklift, gravity)",
                  "Handling equipment at origin and destination",
                  "Route, transport mode and electrified rail clearances",
                  "Target requirement date and annual delivery schedule",
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 rounded bg-white p-2.5 border border-[#d9dfe6]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1b4b96] font-mono text-[10px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="text-[#101820] font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Governance Disclaimer on Timelines & Quotations */}
            <div className="mt-6 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-4 text-xs text-[#44505e]">
              <p className="leading-relaxed">
                <strong>Commercial Notice:</strong> Production slots, custom design feasibility, minimum order quantities (MOQ), and delivery timelines are subject to formal commercial and engineering evaluation. Formal quotations are issued upon technical parameter confirmation.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                asChild
                className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
              >
                <SiteLink to="/contact#enquiry-form">
                  Enquire About a Product Configuration <ArrowRight className="ml-2 h-4 w-4" />
                </SiteLink>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-md border-[#d9dfe6] bg-white px-6 text-sm font-semibold text-[#101820] hover:border-[#1b4b96]"
              >
                <SiteLink to="/contact">
                  Corporate Directory &amp; Plant Enquiries
                </SiteLink>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
