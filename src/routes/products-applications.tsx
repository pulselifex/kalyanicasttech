import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { ContainerCatalog } from "@/components/site/ContainerCatalog";
import { WagonCatalog } from "@/components/site/WagonCatalog";
import { CargoSolutionsGrid } from "@/components/site/CargoSolutionsGrid";
import { QuickCommercialCapture } from "@/components/site/QuickCommercialCapture";
import { CargoMatcher } from "@/components/site/CargoMatcher";
import { RakeCalculator } from "@/components/site/RakeCalculator";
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
} from "lucide-react";

export const Route = createFileRoute("/products-applications")({
  head: () => pageHead("/products-applications"),
  component: ProductsApplicationsPage,
});

export function ProductsApplicationsPage() {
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
            <span className="text-amber-300">Products &amp; Applications</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Engineered Container Specifications &middot; ISO 1496 Series-1 Tested
          </div>

          <p className="mt-4 text-xs font-mono font-bold uppercase tracking-widest text-[#5b8def]">
            Products &amp; Applications
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            The cargo picks the container. We engineer it.
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            Standard ISO freight containers, proprietary double-stack dwarf containers for
            electrified rail corridors, heavy-duty coiltainers, tank and hopper containers,
            CUBOID parcel boxes, and precision ferrous castings.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <a href="#cargo-solutions">
                Solutions by Cargo <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
            >
              <a href="#containers">Browse Container Catalogue</a>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-11 rounded-md text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white"
            >
              <SiteLink to="/contact#enquiry-form">Request Controlled Datasheet</SiteLink>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* ============================================================ */}
        {/* Category Jump Cards (8 Anchors across Portfolio)            */}
        {/* ============================================================ */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Cargo & Industry Solutions",
              desc: "6-Sector commodity matrix matching freight with container & terminal solutions.",
              anchor: "cargo-solutions",
              count: "6 Sectors",
            },
            {
              title: "Standard ISO Containers",
              desc: "20' and 40' GP and High Cube containers tested to ISO 1496.",
              anchor: "standard-iso",
              count: "4 Models",
            },
            {
              title: "Double-Stack Dwarf Range",
              desc: "2,600 mm wide x 1,930 mm high for electrified Indian Railways routes.",
              anchor: "dwarf",
              count: "3 Models",
            },
            {
              title: "Coiltainers & Heavy Cargo",
              desc: "Heavy-duty open top boxes rated for 36 MT lift-on and 71 MT chassis.",
              anchor: "coiltainers",
              count: "6 Models",
            },
            {
              title: "Tank & Hopper Series",
              desc: "31 m³ liquid tanks and 37 m³ gravity discharge hoppers.",
              anchor: "tank-hopper",
              count: "2 Models",
            },
            {
              title: "CUBOID Parcel & Auto Boxes",
              desc: "12.5 m³ boxes carrying 10 motorbikes or 4 three-wheelers per unit.",
              anchor: "cuboid",
              count: "1 Model",
            },
            {
              title: "Railway Wagons (Rolling Stock)",
              desc: "Bi-Level auto car carriers, container flat wagons, and heavy steel wagons.",
              anchor: "wagons",
              count: "4 Configurations",
            },
            {
              title: "Foundry & Railway Castings",
              desc: "ISO 1161 corner castings and machined railway rolling-stock components.",
              anchor: "castings",
              count: "Foundry Range",
            },
          ].map((card) => (
            <a
              key={card.anchor}
              href={`#${card.anchor}`}
              className="group rounded-xl border border-[#d9dfe6] bg-white p-5 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#1b4b96]">{card.count}</span>
                <ArrowRight className="h-4 w-4 text-[#44505e] transition-transform group-hover:translate-x-1 group-hover:text-[#1b4b96]" />
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-[#101820] group-hover:text-[#1b4b96]">
                {card.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#44505e]">{card.desc}</p>
            </a>
          ))}
        </div>

        {/* ============================================================ */}
        {/* 6-Sector Cargo & Industry Solutions Grid                     */}
        {/* ============================================================ */}
        <div id="cargo-solutions" className="mt-16 scroll-mt-28">
          <CargoSolutionsGrid />
          <CargoMatcher className="mt-12" />
          <RakeCalculator className="mt-16" />
        </div>

        {/* ============================================================ */}
        {/* Interactive 16-Model Catalogue with Spec Drawer              */}
        {/* ============================================================ */}
        <div id="containers" className="scroll-mt-28" />
        <div id="catalogue" className="mt-16 scroll-mt-28">
          <div className="mb-8">
            <p className="eyebrow text-[#1b4b96]">
              Interactive Engineering Master
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              Complete Container Range &amp; Custom Specifications
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Filter by container category, search by dimensional parameters, or click any model to
              view the complete approved engineering specification drawer with
              millimetre tolerances and structural load limits.
            </p>
          </div>

          <ContainerCatalog />
        </div>

        {/* ============================================================ */}
        {/* Railway Wagons & Rolling Stock Section (#wagons)             */}
        {/* ============================================================ */}
        <div id="wagons" className="mt-20 scroll-mt-28">
          <div className="mb-8">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              <p className="eyebrow text-[#1b4b96]">
                Railway Rolling Stock &amp; Wagons
              </p>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              Railway Wagons &amp; Special Freight Rolling Stock
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Engineered rolling stock for container transport, automotive distribution, heavy steel coil logistics,
              and multimodal road-to-rail operations. Fabrication and rolling stock maintenance scheduled for
              commissioning at Shivlakha Works (Target Q4 FY 2026-27), integrated directly with our operational 720 m
              broad-gauge sidings.
            </p>
          </div>

          <WagonCatalog />
        </div>

        {/* ============================================================ */}
        {/* Foundry & Railway Castings Section (#castings)               */}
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

          {/* 5-Photo Foundry & Component Showcase Grid with High-Contrast Technical Captions */}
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
                  <div className="border-t border-[#d9dfe6] bg-[#0a1f3d] px-3.5 py-2 text-[10px] font-mono font-medium text-white/90">
                    {item.spec}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display text-sm font-bold text-[#101820]">{item.name}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#44505e]">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-6">
              <span className="font-mono text-xs font-bold text-[#1b4b96]">ISO 1161 &amp; DWARF CORNER FITTINGS</span>
              <h3 className="mt-1 font-display text-base font-bold text-[#101820]">
                Container Corner Fittings (ISO 1161 &amp; Dwarf)
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#44505e]">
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
              <h3 className="mt-1 font-display text-base font-bold text-[#101820]">
                Railway Rolling-Stock Castings (20 kg to 2,000 kg)
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#44505e]">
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
        {/* What We Need to Confirm a Configuration                      */}
        {/* ============================================================ */}
        <div className="mt-16 rounded-xl border border-[#b8c9e5] bg-gradient-to-r from-[#ebf3fe] via-white to-white p-8 shadow-sm">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#1b4b96]">
              Engineering Specification &amp; Verification
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#101820]">
              What We Need to Confirm a Configuration
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#44505e] sm:text-sm">
              We specify each container against the cargo rather than forcing cargo into a pre-set
              box. Share these operating parameters and our technical team will review railway
              clearances, axle loads, and handling feasibility:
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 text-xs">
              {[
                "Commodity type and bulk density (kg/m³)",
                "Unit dimensions and total payload weight",
                "Loading and unloading method (crane, forklift, gravity)",
                "Handling equipment at both origin and destination",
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

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                asChild
                className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
              >
                <SiteLink to="/contact#enquiry-form">Submit Engineering Requirement &rarr;</SiteLink>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-md border-[#d9dfe6] bg-white px-6 text-sm font-semibold text-[#101820] hover:border-[#1b4b96]"
              >
                <SiteLink to="/resources">
                  Browse Resources &amp; Specifications
                </SiteLink>
              </Button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* Quick Commercial Qualification Bar                           */}
        {/* ============================================================ */}
        <div className="mt-16">
          <QuickCommercialCapture initialMode="quote" />
        </div>
      </div>
    </div>
  );
}
