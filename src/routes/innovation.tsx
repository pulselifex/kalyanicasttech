import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb, ShieldCheck, Wrench, Layers, CheckCircle2, Clock } from "lucide-react";

export const Route = createFileRoute("/innovation")({
  head: () => pageHead("/innovation"),
  component: InnovationPage,
});

const innovationCards = [
  {
    id: "dwarf-containers",
    title: "Double-Stack Dwarf Container (1,930 mm Profile)",
    category: "Commercially In-Service",
    statusBadge: "🟢 Commercial In-Service Operation",
    badgeColor: "emerald",
    challenge:
      "Indian Railways trunk routes operating under standard 25 kV AC overhead electric traction (OHE) cannot accommodate double-stacking of standard ISO containers (2,591 mm or 2,896 mm height) due to structural overhead wire clearances.",
    approach:
      "Designed and patented in-house by Shri Naresh Kumar (Managing Director). Engineered a low-profile 1,930 mm structural container with lightweight FRP composite flooring, meeting Indian Railways Maximum Moving Dimensions (MMD) under electrified lines.",
    application:
      "Commercial freight runs operating since July 2018 on Western Railway. Delivers up to 66% greater volume capacity per train for industrial cargo, petrochemicals, white goods, and light manufacturing.",
    photo: "/assets/containers/Dwarf Container.jpeg",
    specs: "Height: 1,930 mm · Width: 2,600 mm · FRP Composite Floor · Tested to ISO 1496 Series-1",
  },
  {
    id: "ss-salt-container",
    title: "304-Grade Stainless Steel Salt & Chemical Container",
    category: "Field Trials & Development",
    statusBadge: "🔵 Field Trials / Engineering Development",
    badgeColor: "blue",
    challenge:
      "Bulk marine salt, chlor-alkali products, and corrosive chemicals cause rapid galvanic corrosion, pitting, and premature floor failure in conventional Corten and mild steel containers.",
    approach:
      "Engineered in technical collaboration with Jindal Stainless. Fabricated with corrosion-resistant 304-grade stainless steel panels, reinforced internal corner joints, and a specialized 2.6 MT tare weight profile.",
    application:
      "Field trialed at Bhimasar, Kachchh for regional salt and chemical producers. Designed for dedicated coastal-to-inland bulk salt movement without product contamination.",
    photo: "/assets/containers/SS Steel  Container.png",
    specs: "Material: 304 Stainless Steel · Tare: ~2.6 MT · Acid/Corrosion Resistant · Bhimasar Field Trialed",
  },
  {
    id: "open-top-coiltainer",
    title: "Heavy-Duty Open-Top Coiltainer with Integral Saddle",
    category: "Commercially Approved",
    statusBadge: "🟢 Commercially Approved & Production Tested",
    badgeColor: "emerald",
    challenge:
      "Steel coils (up to 30 MT single piece) generate severe localized point loads and dynamic braking forces that crack timber floors and cause load-shifting in standard dry boxes.",
    approach:
      "Engineered with a heavy-duty structural steel well incorporating integral contoured cradle saddles, anti-shifting locking wedges, and heavy underframe longitudinal stringers rated for 36 MT lift-on and 71 MT chassis load.",
    application:
      "Hot-rolled (HR) and cold-rolled (CR) steel coil distribution from primary steel mills to regional auto-ancillary and stamping hubs across India.",
    photo: "/assets/containers/model-07-hc-open-top-coiltainer.jpg",
    specs: "Gross Rating: Up to 80T · Chassis Rating: 71 MT · Dedicated Well Saddles · SA 2.5 Blasted",
  },
  {
    id: "cuboid-parcel-box",
    title: "CUBOID 12.5 m³ Modular Parcel & 2-Wheeler Box",
    category: "Engineering Prototype",
    statusBadge: "🟡 Engineering Prototype / R&D Testing",
    badgeColor: "amber",
    challenge:
      "Express courier parcels, e-commerce cartons, and manufactured two-wheelers have low bulk density, leading to wasted headspace and inefficient volume utilization in standard ISO boxes on flat railcars.",
    approach:
      "Engineered as a 3-tier modular lockable container system (12.50 m³ volume per unit). Sized to stack in multiples of six on standard BLC/BLSS railway flat wagons (up to 270 independent boxes or 600 motorcycles per 45-wagon rake).",
    application:
      "Automotive OEMs, regional express courier aggregators, and multi-drop LTL (Less-Than-Truckload) rail transport.",
    photo: "/assets/containers/Three-Tier Motorcycle Transport Container.png",
    specs: "Volume: 12.50 m³ · Capacity: 10 Motorcycles / 4 Three-Wheelers · Modular Racking · 2.5 MT Payload",
  },
  {
    id: "specialized-wagons",
    title: "Next-Generation Rail Freight Wagons (RDSO Stage-I Approved)",
    category: "Concept Approved / Under Development",
    statusBadge: "🔵 RDSO Concept Approved · Target Q4 FY 2026–27",
    badgeColor: "blue",
    challenge:
      "Modern freight corridors demand rolling stock specifically designed for high-cube dwarf containers and multimodal bi-level automotive logistics to replace outdated wagon designs.",
    approach:
      "Secured formal RDSO Stage-I Concept Design Approval on 26 October 2026 for next-generation freight wagons engineered to carry ISO, domestic, and dwarf boxes. Supported by ~2,400 wagons/annum licensed capacity under execution at Shivlakha.",
    application:
      "Dedicated unit train services connecting the Shivlakha broad-gauge siding directly to ports (Kandla, Mundra) and Northern DFC industrial clusters.",
    photo: "/assets/containers/Next-Generation Container Wagon Design.png",
    specs: "Approval: RDSO Stage-I Concept (26 Oct 2026) · Siding: Direct 720 m Broad-Gauge Placement",
  },
];

export function InnovationPage() {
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
            <SiteLink to="/manufacturing" className="hover:text-amber-300">
              Manufacturing
            </SiteLink>
            <span>/</span>
            <span className="text-amber-300">Innovation</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Engineering Problem-Solving · Verified Developments &amp; Commercially In-Service
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Engineering Innovation &amp; Custom Development
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            Our engineering work begins with the specific physical demands of cargo, railway route
            constraints, and handling realities. Here we present genuine engineering innovations,
            clearly distinguishing commercial in-service equipment from active development projects.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/products-applications">
                View Commercial Products <ArrowRight className="ml-2 h-4 w-4" />
              </SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
            >
              <SiteLink to="/contact">
                Discuss a Custom Requirement
              </SiteLink>
            </Button>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* Visual Innovation Cards Grid                                 */}
      {/* ============================================================ */}
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="eyebrow text-[#1b4b96]">Development Portfolio</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#101820] sm:text-4xl">
            Hardware Innovations Tailored to Industrial Cargo
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#44505e]">
            Each project addresses an unmet freight challenge—from OHE wire clearance to chemical
            corrosion and heavy coil handling.
          </p>
        </div>

        <div className="space-y-10">
          {innovationCards.map((card) => (
            <div
              key={card.id}
              className="overflow-hidden rounded-2xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                {/* Visual Asset (5 cols) */}
                <div className="lg:col-span-5 bg-slate-950 aspect-[16/10] overflow-hidden flex items-center justify-center p-2">
                  <img
                    src={card.photo}
                    alt={card.title}
                    className="h-full w-full object-contain transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Technical Story (7 cols) */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:pl-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                      {card.category}
                    </span>
                    <span className="text-gray-300">·</span>
                    <span className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 font-mono text-xs font-bold text-gray-800">
                      {card.statusBadge}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-[#101820]">
                    {card.title}
                  </h3>

                  <div className="mt-4 space-y-3 text-sm sm:text-base text-[#44505e] leading-relaxed">
                    <div>
                      <strong className="font-semibold text-[#101820]">The Freight Challenge:</strong>{" "}
                      {card.challenge}
                    </div>
                    <div>
                      <strong className="font-semibold text-[#101820]">Engineering Approach:</strong>{" "}
                      {card.approach}
                    </div>
                    <div>
                      <strong className="font-semibold text-[#101820]">Practical Application:</strong>{" "}
                      {card.application}
                    </div>
                  </div>

                  <div className="mt-5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-3 font-mono text-xs sm:text-sm text-[#1b4b96]">
                    <span className="font-bold text-[#101820]">Technical Highlights:</span> {card.specs}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Engineering Discussion Callout */}
        <div className="mt-16 rounded-2xl border border-[#b8c9e5] bg-[#0e2a55] p-8 text-white shadow-lg">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                Application-Specific Engineering
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold">
                Have a Complex Commodity or Logistics Route Constraint?
              </h3>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/90 leading-relaxed">
                We review cargo dimensions, density, railway handling requirements, and loading/unloading
                mechanisms to determine whether a standard box, an existing modified design, or a custom
                engineering drawing is appropriate.
              </p>
            </div>
            <div className="shrink-0">
              <Button
                asChild
                className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
              >
                <SiteLink to="/contact#enquiry-form">Submit Cargo Details &rarr;</SiteLink>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

