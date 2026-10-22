import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { Button } from "@/components/ui/button";
import {
  Factory,
  Wrench,
  Flame,
  Layers,
  Paintbrush,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Cog,
  FileCheck,
} from "lucide-react";

export const Route = createFileRoute("/manufacturing/")({
  head: () => pageHead("/manufacturing"),
  component: ManufacturingPage,
});

const equipmentGroups = [
  {
    title: "Automatic Welding & Sub-Assembly Jigs",
    badge: "Container Fabrication Lines",
    desc: "Automatic panel seam welding machines for side-wall, end-wall and roof corrugations; certified MIG welding stations across high-load container underframes; dedicated hydraulic jigs and fixtures for sub-assemblies and final boxing.",
    icon: Wrench,
    photo: "/assets/manufacturing/Container Welding Process after Boxing.jpg",
  },
  {
    title: "In-House Corner Castings & FRP Flooring",
    badge: "In-House Components",
    desc: "In-house production of standard ISO 1161 corner castings and modified 242 × 115 × 178 mm dwarf fittings; custom variable-thickness FRP composite flooring sheets saving ~400 kg tare weight versus timber.",
    icon: Cog,
    photo: "/assets/manufacturing/Container Boxing Process.jpg",
  },
  {
    title: "1,000 kg Shot Blasting & Covered Paint Booth",
    badge: "Surface Preparation",
    desc: "Full grit/shot blasting facility for SA 2.5 surface cleanliness; covered environmental paint booth for zinc-rich primer and polyurethane top coat applications with DFT verification.",
    icon: Paintbrush,
    photo: "/assets/manufacturing/Contrs Coming Out from Paint Booth.jpg",
  },
  {
    title: "2,000 kg & 1,000 kg Induction Furnaces",
    badge: "Class A Ferrous Foundry",
    desc: "Dual medium-frequency induction melting furnaces delivering high metallurgical purity for structural cast steel, SG iron (ductile iron), and graded grey cast iron from 20 kg to 2,000 kg single pours.",
    icon: Flame,
    photo: "/assets/manufacturing/Container Production sed Internal View.jpg",
  },
  {
    title: "10 TPH No-Bake Sand Plant & Reclamation",
    badge: "Moulding Lines",
    desc: "Continuous 10 tonnes-per-hour resin-bonded sand mixer; jolt-squeeze and compaction moulding lines; mechanical knock-out, screening, fluidised bed cooling and sand reclamation plant.",
    icon: Layers,
    photo: "/assets/manufacturing/Container Internal Painting.jpg",
  },
  {
    title: "10-Tonne Heat Treatment Furnace",
    badge: "Metallurgical Quality",
    desc: "Computerised 10-tonne annealing and normalising furnace with continuous multi-point temperature data logging and agitated water quenching for stress-relieving heavy rail castings.",
    icon: Factory,
    photo: "/assets/manufacturing/Container Final After Logo Designing.jpg",
  },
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
              <SiteLink to="/manufacturing/testing-quality">Quality &amp; Testing Rig</SiteLink>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* ============================================================ */}
        {/* Shop-Floor Equipment Cards (Section 4.1 & 4.2)               */}
        {/* ============================================================ */}
        <div id="equipment" className="mt-14 scroll-mt-28">
          <div className="mb-8">
            <p className="eyebrow text-[#1b4b96]">Section 4.1 &middot; Production Infrastructure</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              Shop-Floor Equipment &amp; Fabrication Lines
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Our Rewari manufacturing works combines container shell fabrication, automated panel
              welding, a certified Class A ferrous foundry, and a heat-treatment shop.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {equipmentGroups.map((eq, idx) => {
              const Icon = eq.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-lg"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                      <img
                        src={eq.photo}
                        alt={eq.title}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <span className="rounded bg-[#f1f4f8] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#1b4b96]">
                        {eq.badge}
                      </span>
                      <h3 className="mt-3 font-display text-base font-bold text-[#101820]">
                        {eq.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#44505e]">{eq.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 4-Step Order Confirmation Stepper (Section 4.3)              */}
        {/* ============================================================ */}
        <div className="mt-20 rounded-xl border border-[#d9dfe6] bg-white p-8 shadow-sm">
          <div className="border-b border-[#d9dfe6] pb-5">
            <p className="eyebrow text-[#1b4b96]">Section 4.3 &middot; Engineering Workflow</p>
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
              <SiteLink to="/business-enquiry">Submit Technical Requirements &rarr;</SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-[#d9dfe6] px-6 text-sm font-semibold text-[#101820]"
            >
              <SiteLink to="/containers-solutions">View 16 Published Models</SiteLink>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
