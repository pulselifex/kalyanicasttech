import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { ContainerCatalog } from "@/components/site/ContainerCatalog";
import { WagonCatalog } from "@/components/site/WagonCatalog";
import { CargoSolutionsGrid } from "@/components/site/CargoSolutionsGrid";
import { QuickCommercialCapture } from "@/components/site/QuickCommercialCapture";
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

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg">
            Explore Kalyani's container range through product photographs, applications and technical details. Standard ISO freight containers, proprietary double-stack dwarf containers for electrified rail corridors, heavy-duty coiltainers, tank and hopper containers, CUBOID parcel boxes, and precision ferrous castings.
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
        {/* Category Jump Cards (Visual Category Cards)                  */}
        {/* ============================================================ */}
        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#d9dfe6] pb-3">
            <div>
              <p className="eyebrow text-[#1b4b96]">Container Categories</p>
              <h2 className="font-display text-xl font-bold text-[#101820]">
                Explore by Product Category
              </h2>
            </div>
            <p className="text-xs text-[#44505e]">
              Visual navigation across Kalyani's engineered freight container and rolling stock range
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Standard ISO Containers",
                desc: "20' and 40' GP and High Cube dry freight containers tested to ISO 1496 Series-1.",
                anchor: "standard-iso",
                tag: "ISO 1496 Series-1",
                img: "/assets/containers/20' ISO Container on rake.png",
              },
              {
                title: "Double-Stack Dwarf Range",
                desc: "2,600 mm wide × 1,930 mm high for electrified Indian Railways routes beneath 25kV OHE.",
                anchor: "dwarf",
                tag: "Electrified Corridors",
                img: "/assets/containers/Dwarf Container.jpg",
              },
              {
                title: "Coiltainers & Heavy Cargo",
                desc: "Heavy-duty open top boxes rated for 36 MT lift-on and 71 MT chassis steel transport.",
                anchor: "coiltainers",
                tag: "High-Payload Steel",
                img: "/assets/containers/CJ DARCL42 feet contr.png",
              },
              {
                title: "Tank & Hopper Series",
                desc: "31 m³ liquid ISO tanks and 37 m³ gravity discharge bulk hoppers for liquid and dry bulk.",
                anchor: "tank-hopper",
                tag: "Dry & Liquid Bulk",
                img: "/assets/containers/model-14-20ft-tank-container.jpg",
              },
              {
                title: "CUBOID Parcel & Auto Boxes",
                desc: "12.5 m³ boxes carrying 10 motorbikes or 4 three-wheelers per unit on BLC flat wagons.",
                anchor: "cuboid",
                tag: "Parcel Logistics",
                img: "/assets/containers/Three-Tier Motorcycle Transport Container.png",
              },
              {
                title: "Cargo & Industry Solutions",
                desc: "6-Sector commodity matrix matching freight with container & terminal solutions.",
                anchor: "cargo-solutions",
                tag: "Commodity Solutions",
                img: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
              },
              {
                title: "Railway Wagons (Rolling Stock)",
                desc: "Bi-Level auto car carriers, container flat wagons, and heavy steel wagons under development.",
                anchor: "wagons",
                tag: "Under Development",
                img: "/assets/wagons/Next-Generation Container Wagon Design.png",
              },
              {
                title: "Foundry & Railway Castings",
                desc: "ISO 1161 corner castings and machined railway rolling-stock components to IS 12117.",
                anchor: "castings",
                tag: "Class A Castings",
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
                  <span>Explore Range</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 6-Sector Cargo & Industry Solutions Grid                     */}
        {/* ============================================================ */}
        <div id="cargo-solutions" className="mt-16 scroll-mt-28">
          <CargoSolutionsGrid />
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
        {/* What We Need to Confirm a Configuration                      */}
        {/* ============================================================ */}
        {/* ============================================================ */}
        {/* Section 5: Enquiry CTA — Looking for the right container?   */}
        {/* ============================================================ */}
        <div className="mt-16 rounded-xl border border-[#b8c9e5] bg-gradient-to-r from-[#ebf3fe] via-white to-white p-8 shadow-sm">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#1b4b96]">
              Container Engineering &amp; Commercial Enquiry
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
              Looking for the right container?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#44505e]">
              Share your cargo and application requirements with our team. We specify each container against the cargo rather than forcing cargo into a pre-set box.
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

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                asChild
                className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
              >
                <SiteLink to="/contact#enquiry-form">
                  Enquire About a Product <ArrowRight className="ml-2 h-4 w-4" />
                </SiteLink>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-md border-[#d9dfe6] bg-white px-6 text-sm font-semibold text-[#101820] hover:border-[#1b4b96]"
              >
                <SiteLink to="/engineering-quality">
                  Engineering &amp; Quality Certifications
                </SiteLink>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
