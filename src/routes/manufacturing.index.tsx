import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/manufacturing/")({
  head: () => pageHead("/manufacturing"),
  component: ManufacturingPage,
});

const equipmentGroups = [
  {
    title: "Container Fabrication Jig Line",
    badge: "Rewari Shed 2",
    spec: "Rewari Works Shed 2 · Hydraulic Sub-Assembly Jig Line for Base Underframes & Walls",
    desc: "Dedicated hydraulic fixtures for base underframes, side walls, end walls, roof panels and doors, ensuring millimetre fit-up tolerances (+0/-5 mm).",
    photo: "/assets/manufacturing/Industrial Container Boxing Process.png",
  },
  {
    title: "Automatic Panel Seam & MIG Welding",
    badge: "Rewari Shed 3",
    spec: "Rewari Works Shed 3 · Automatic Corrugation Seam & Certified MIG Welding Stations",
    desc: "Automatic panel seam welding machines for side-wall, end-wall and roof corrugations; certified MIG welding stations across high-load container underframes.",
    photo: "/assets/manufacturing/Steel Fabrication Hall in Action.png",
  },
  {
    title: "2,000 kg & 1,000 kg Induction Furnaces",
    badge: "Foundry Melting Shop",
    spec: "Rewari Foundry Shed 1 · 2,000 kg & 1,000 kg Medium-Frequency Induction Furnaces",
    desc: "Dual medium-frequency induction melting furnaces delivering high metallurgical purity for structural cast steel, SG iron, and graded grey cast iron from 20 kg to 2,000 kg single pours.",
    photo: "/assets/castings/corner-castings-for-containers.png",
  },
  {
    title: "In-House Corner Castings & Pattern Shop",
    badge: "Foundry Range",
    spec: "Rewari Foundry · ISO 1161 & Dwarf Corner Castings (Lloyd's Register Approved)",
    desc: "In-house casting of standard ISO 1161 container corner fittings and modified 242 × 115 × 178 mm dwarf fittings, certified by Lloyd's Register under LR Rules for Materials.",
    photo: "/assets/manufacturing/Precision Metal Fabrication Machines.png",
  },
  {
    title: "1,000 kg Shot Blasting & Covered Paint Booth",
    badge: "Surface Preparation",
    spec: "Rewari Works Shed 4 · 1,000 kg Shot Blasting & Enclosed Spray Painting Booth",
    desc: "Full grit/shot blasting facility for SA 2.5 surface cleanliness; covered environmental paint booth for zinc-rich primer and polyurethane top coat applications with DFT verification.",
    photo: "/assets/manufacturing/Contrs Coming Out from Paint Booth.jpg",
  },
  {
    title: "ISO 1496 Series-1 Structural Test Rig (Under Load)",
    badge: "Physical Testing Yard",
    spec: "Rewari Testing Yard · In-House ISO 1496 Series-1 Structural Rig (Under Load)",
    desc: "Full physical testing on our Rewari in-house ISO 1496 Series-1 physical test rig under load—verifying 96,000 kg 9-high stacking compressive loads, 7,260 kg forklift floor wheel strength, lifting, and multi-nozzle high-pressure water tightness.",
    photo: "/assets/manufacturing/Industrial Container Fabrication Workshop.png",
  },
];

const rewariMetrics = [
  { value: "5 Acres", label: "Land Area", sub: "Industrial manufacturing plant at Rewari" },
  { value: ">6,000 sq.m", label: "Covered Workshop", sub: "Across 4 fabrication & painting sheds" },
  { value: "Up to 6,000 / Yr", label: "Installed Capacity", sub: "Annual tooling capacity (IRS DLH21X014 baseline ≥1,000/yr)" },
  { value: "20 kg – 2,000 kg", label: "Class A Castings", sub: "Single pour ferrous casting range" },
];

const orderSteps = [
  {
    step: 1,
    title: "Share Cargo & Route Details",
    desc: "The commodity, unit dimensions, weight, loading and unloading method, handling equipment and transport mode.",
  },
  {
    step: 2,
    title: "Technical Review",
    desc: "We check the requirement against existing container drawings or assess whether a modified design is needed.",
  },
  {
    step: 3,
    title: "Written Scope & Test Plan",
    desc: "Structural parameters, applicable standards and the inspection schedule confirmed in writing.",
  },
  {
    step: 4,
    title: "Controlled Data Sheet",
    desc: "Manufacturing proceeds against the current approved data sheet for that exact model and revision.",
  },
];

function ManufacturingPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-24">
      {/* ============================================================ */}
      {/* Hero Banner                                                  */}
      {/* ============================================================ */}
      <div className="relative overflow-hidden bg-[#0e2a55] px-5 py-16 text-white sm:py-20 lg:px-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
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
            <span className="text-amber-300">Manufacturing &amp; Quality</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            IS 12117:1996 Class A Foundry &middot; Rewari Works, Haryana
          </div>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Container &amp; Foundry Manufacturing
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            In-house corner castings, automated panel welding, induction melting furnaces, and
            full-scale structural load testing on one integrated site at Rewari.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <a href="#equipment">
                Shop-Floor Equipment <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
            >
              <SiteLink to="/engineering-quality">Quality &amp; Testing Rig</SiteLink>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* ============================================================ */}
        {/* Rewari Works Core Manufacturing Metrics Stat Strip           */}
        {/* ============================================================ */}
        <div className="mt-10 overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm">
          <div className="border-b border-[#d9dfe6] bg-[#0e2a55] px-6 py-3 text-xs font-mono text-white/90 flex items-center justify-between">
            <span>Rewari Works Production Scale &middot; Haryana Plant</span>
            <span className="text-emerald-400 font-bold">Operational Baseline</span>
          </div>
          <div className="grid grid-cols-2 divide-x divide-y sm:divide-y-0 sm:grid-cols-4 divide-[#d9dfe6]">
            {rewariMetrics.map((m) => (
              <div key={m.label} className="p-5 flex flex-col justify-between">
                <span className="font-display text-2xl font-extrabold text-[#0e2a55] sm:text-3xl">
                  {m.value}
                </span>
                <div className="mt-1">
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                    {m.label}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-[#44505e]">{m.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* Shop-Floor Equipment Cards (3:2 Large Feature Visuals)        */}
        {/* ============================================================ */}
        <div id="equipment" className="mt-14 scroll-mt-28">
          <div className="mb-8">
            <p className="eyebrow text-[#1b4b96]">Production Infrastructure</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              Shop-Floor Equipment &amp; Fabrication Lines
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Our Rewari manufacturing works combines container shell fabrication, automated panel
              welding, a certified Class A ferrous foundry, and a heat-treatment shop.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {equipmentGroups.map((eq, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-lg"
              >
                <div>
                  <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                    <img
                      src={eq.photo}
                      alt={eq.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="border-t border-[#d9dfe6] bg-[#0a1f3d] px-3.5 py-2 text-[10px] font-mono font-medium text-white/90">
                    {eq.spec}
                  </div>
                  <div className="p-5">
                    <span className="font-mono text-xs font-bold text-[#1b4b96]">
                      {eq.badge}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-[#101820]">
                      {eq.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#44505e]">{eq.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 4-Step Order Confirmation Stepper                            */}
        {/* ============================================================ */}
        <div className="mt-20 rounded-xl border border-[#d9dfe6] bg-white p-8 shadow-sm">
          <div className="border-b border-[#d9dfe6] pb-5">
            <p className="eyebrow text-[#1b4b96]">Engineering Workflow</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
              How a Container Order is Confirmed
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              From cargo details to controlled fabrication drawings, every container is specified
              against written technical parameters rather than generic catalogue assumptions:
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {orderSteps.map((st) => (
              <div
                key={st.step}
                className="relative rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1b4b96] font-mono text-xs font-bold text-white">
                    {st.step}
                  </span>
                  <span className="font-mono text-[10px] uppercase font-bold text-[#44505e]">
                    Step 0{st.step}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-sm font-bold text-[#101820]">{st.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#44505e]">{st.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4 border-t border-[#f1f4f8] pt-5">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/contact#enquiry-form">Submit Technical Requirements &rarr;</SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-[#d9dfe6] px-6 text-sm font-semibold text-[#101820]"
            >
              <SiteLink to="/products-applications">View 16 Published Models</SiteLink>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
