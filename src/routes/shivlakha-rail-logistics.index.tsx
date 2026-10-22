import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { ShivlakhaStatus } from "@/components/site/ShivlakhaStatus";
import { Button } from "@/components/ui/button";
import {
  Train,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Box,
  Truck,
  Building2,
  Factory,
  Layers,
  Fuel,
} from "lucide-react";

export const Route = createFileRoute("/shivlakha-rail-logistics/")({
  head: () => pageHead("/shivlakha-rail-logistics"),
  component: ShivlakhaPage,
});

const catchmentIndustries = [
  {
    name: "Bulk Minerals",
    desc: "Bauxite, bentonite, silica sand and china clay movements across Kachchh corridors.",
    icon: Layers,
  },
  {
    name: "Industrial Salt & Marine Chemicals",
    desc: "Large-scale salt works and bromine chemical extraction units along the coastal belt.",
    icon: Factory,
  },
  {
    name: "Steel & Ferro-Alloys",
    desc: "Coil, slab, billet and heavy structural steel shipments moving inland.",
    icon: Building2,
  },
  {
    name: "Ceramics & Wall Tiles",
    desc: "Morbi-Kachchh ceramics cluster dispatching finished floor and wall tiles.",
    icon: Box,
  },
  {
    name: "Cement & Fertiliser",
    desc: "Clinker, bulk cement and bagged agricultural fertiliser distributions.",
    icon: Fuel,
  },
  {
    name: "Containerised EXIM Flows",
    desc: "Export-import container rakes feeding Kandla, Mundra and Tuna ports.",
    icon: Train,
  },
];

const evaluationStages = [
  {
    stage: 1,
    title: "Cargo & Volume",
    caption:
      "The commodity, its packaging, unit handling profile, monthly shipment volume and dispatch frequency.",
  },
  {
    stage: 2,
    title: "Route & Mode",
    caption:
      "Origin, destination, current road or rail haulage mode, and railway wagon type compatibility.",
  },
  {
    stage: 3,
    title: "First Mile, Terminal & Last Mile",
    caption:
      "Road distance from plant to terminal, handling equipment requirements at both ends, and staging storage needs.",
  },
  {
    stage: 4,
    title: "Total Logistics Cost & Trial Feasibility",
    caption:
      "Full door-to-door cost comparison before proposing a commercial rail movement or test rake trial run.",
  },
];

function ShivlakhaPage() {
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
            <span className="text-amber-300">Shivlakha Platform</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Taluka Bhachau, Kachchh, Gujarat &middot; Private Rail Siding
          </div>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Shivlakha Rail &amp; Logistics Platform
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            Manufacturing, rail cargo handling and developing depot infrastructure at Village
            Shivlakha, connecting Kachchh industrial freight with the broad-gauge railway network.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <a href="#status-grid">
                Check 4-Component Status <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
            >
              <SiteLink to="/business-enquiry">Submit Cargo Movement Enquiry</SiteLink>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* ============================================================ */}
        {/* Live Site Photography & Master Layout Diagram                */}
        {/* ============================================================ */}
        <div className="mt-12 overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#d9dfe6]">
            {[
              {
                src: "/assets/shivlakha/Ktech Rail Siding Siding n Plant access via rail.jpg",
                caption: "Private broad-gauge railway track connecting to Indian Railways mainline",
              },
              {
                src: "/assets/shivlakha/Ktech Rail Siding2.jpg",
                caption: "Rail siding track and container staging ground at Shivlakha",
              },
              {
                src: "/assets/shivlakha/Detailed Diagram of KTech Shivlakha Project.jpeg",
                caption: "Master site engineering diagram: terminal siding and ICD yard alignment",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 text-[11px] leading-tight text-[#44505e] bg-[#f8fafc] border-t border-[#d9dfe6]">
                  {item.caption}
                </div>
              </div>
            ))}
          </div>
          <div className="bg-[#0e2a55] px-6 py-3 text-xs text-white/80 flex items-center justify-between">
            <span className="font-mono">
              Location: Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat
              – 370145
            </span>
            <span className="font-semibold text-emerald-400">Broad-Gauge Siding Active</span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 4-Component Status Grid (#status-grid)                       */}
        {/* ============================================================ */}
        <div id="status-grid" className="mt-16 scroll-mt-28">
          <div className="mb-6">
            <p className="eyebrow text-[#1b4b96]">Section 8.2 &middot; Infrastructure Readiness</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              Component Status, Separated by Readiness
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Each component is at a different stage. Operational infrastructure does not by itself
              confirm that a service is commercially available to a given cargo stream. We state
              status transparently so customers know exactly what is operational today.
            </p>
          </div>

          <ShivlakhaStatus />
        </div>

        {/* ============================================================ */}
        {/* Kachchh Catchment Industry Tags (Section 8.1)                */}
        {/* ============================================================ */}
        <div className="mt-20">
          <div className="mb-8">
            <p className="eyebrow text-[#1b4b96]">
              Section 8.1 &middot; Regional Industrial Catchment
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              Cargo Streams We Evaluate
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              The Kachchh catchment has one of India&apos;s densest concentrations of bulk and
              process industries. These cargo classes move in volume at low value density and are
              sensitive to handling cost, which is the profile that rail linkage directly addresses:
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {catchmentIndustries.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-[#d9dfe6] bg-white p-6 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0e2a55] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#101820]">{ind.name}</h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#44505e]">{ind.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 4-Stage Cargo Evaluation Stepper (Section 8.4)               */}
        {/* ============================================================ */}
        <div
          id="cargo-evaluation"
          className="mt-20 scroll-mt-28 rounded-xl border border-[#d9dfe6] bg-white p-8 shadow-sm"
        >
          <div className="border-b border-[#d9dfe6] pb-5">
            <p className="eyebrow text-[#1b4b96]">
              Section 8.4 &middot; Technical &amp; Commercial Review
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
              How We Assess a Cargo Opportunity
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Rail is not automatically cheaper or better than road for every movement. Four stages
              stand between an enquiry and a commercial proposal:
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {evaluationStages.map((stg) => (
              <div
                key={stg.stage}
                className="relative rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1b4b96] font-mono text-xs font-bold text-white">
                    {stg.stage}
                  </span>
                  <span className="font-mono text-[10px] uppercase font-bold text-[#44505e]">
                    Stage 0{stg.stage}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-sm font-bold text-[#101820]">{stg.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#44505e]">{stg.caption}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-lg bg-[#ebf3fe] border border-[#b8c9e5] p-4 text-xs text-[#101820] leading-relaxed">
            <strong>What an enquiry does and does not do:</strong> Submitting cargo details starts a
            technical and commercial review. It does not confirm a route, a tariff, a service level
            or an operating start date. Movements that do not hold up commercially are identified
            early and reported honestly.
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/business-enquiry">Submit Cargo Movement Details &rarr;</SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-[#d9dfe6] px-6 text-sm font-semibold text-[#101820]"
            >
              <SiteLink to="/contact">Contact Terminal Operations</SiteLink>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
