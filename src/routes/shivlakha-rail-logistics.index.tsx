import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { ShivlakhaStatus } from "@/components/site/ShivlakhaStatus";
import { ShivlakhaInteractiveMasterplan } from "@/components/site/ShivlakhaInteractiveMasterplan";
import { WhyShivlakhaCoLocation } from "@/components/site/WhyShivlakhaCoLocation";
import { MilestonesLedger2026 } from "@/components/site/MilestonesLedger2026";
import { QuickCommercialCapture } from "@/components/site/QuickCommercialCapture";
import { RakeCalculator } from "@/components/site/RakeCalculator";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/shivlakha-rail-logistics/")({
  head: () => pageHead("/shivlakha-rail-logistics"),
  component: ShivlakhaPage,
});

const catchmentIndustries = [
  {
    num: "01",
    name: "Bulk Minerals",
    desc: "Bauxite, bentonite, silica sand and china clay movements across Kachchh corridors.",
  },
  {
    num: "02",
    name: "Industrial Salt & Marine Chemicals",
    desc: "Large-scale salt works and bromine chemical extraction units along the coastal belt.",
  },
  {
    num: "03",
    name: "Steel & Ferro-Alloys",
    desc: "Coil, slab, billet and heavy structural steel shipments moving inland.",
  },
  {
    num: "04",
    name: "Ceramics & Wall Tiles",
    desc: "Morbi-Kachchh ceramics cluster dispatching finished floor and wall tiles.",
  },
  {
    num: "05",
    name: "Cement & Fertiliser",
    desc: "Clinker, bulk cement and bagged agricultural fertiliser distributions.",
  },
  {
    num: "06",
    name: "Containerised EXIM Flows",
    desc: "Export-import container rakes feeding Kandla, Mundra and Tuna ports.",
  },
];

const evaluationStages = [
  {
    stepName: "Volume Profiling",
    title: "Cargo & Volume Profiling",
    caption:
      "The commodity, its packaging, unit handling profile, monthly shipment volume and dispatch frequency.",
  },
  {
    stepName: "Route Feasibility",
    title: "Route & Mode Feasibility",
    caption:
      "Origin, destination, current road or rail haulage mode, and railway wagon type compatibility.",
  },
  {
    stepName: "Multimodal First/Last Mile",
    title: "First Mile & Terminal Handling",
    caption:
      "Road distance from plant to terminal, handling equipment requirements at both ends, and staging storage needs.",
  },
  {
    stepName: "Cost & Commercial Feasibility",
    title: "Logistics Cost & Commercial Trial",
    caption:
      "Full door-to-door cost comparison before proposing a commercial rail movement or test rake trial run.",
  },
];

function ShivlakhaPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-24">
      {/* ============================================================ */}
      {/* Hero Banner (16:9 Visual Showcase with Dark Gradient)        */}
      {/* ============================================================ */}
      <div className="relative overflow-hidden bg-[#0e2a55] text-white">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/assets/shivlakha/Shivlakha GCT Rail Terminal.png"
            alt="Shivlakha Rail Siding and Terminal Site"
            className="h-full w-full object-cover object-center"
            style={{ filter: "brightness(0.3) saturate(0.7)" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 35% 50%, rgba(14,42,85,0.92) 0%, rgba(10,31,61,0.85) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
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

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-950/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-200 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Operational GCT · Western Railway Code: KEGS / 08524078 (CC+8) · 720 m × 30 m Broad-Gauge Rail Siding
          </div>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Shivlakha Rail &amp; Logistics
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
              <a href="#masterplan-explorer">
                Interactive Master Plan <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
            >
              <a href="#status">Check 4-Component Status</a>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-11 rounded-md text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white"
            >
              <SiteLink to="/contact">Evaluate Cargo Movement</SiteLink>
            </Button>
          </div>
        </div>

        {/* Technical Caption Bar for Hero */}
        <div className="relative border-t border-white/15 bg-[#0a1f3d]/90 px-5 py-2.5 text-xs text-white/75 backdrop-blur-sm">
          <div className="mx-auto flex max-w-7xl items-center justify-between flex-wrap gap-2">
            <span>
              <strong className="text-white">Facility View:</strong> Gati Shakti Multi-Modal Cargo Terminal (GCT) &amp; Private Rail Siding
            </span>
            <span className="font-mono text-emerald-400 font-semibold">
              Location: Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat – 370145, India
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* ============================================================ */}
        {/* Large 3:2 Feature Bands: Shop-Floor & Terminal Showcase      */}
        {/* ============================================================ */}
        <div className="mt-14 space-y-8">
          {/* Feature Band 1: Rail Siding & Terminal Operations */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm">
              <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                <img
                  src="/assets/shivlakha/Shivlakha GCT Rail Terminal1.png"
                  alt="Private broad-gauge railway track at Shivlakha"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="border-t border-[#d9dfe6] bg-[#0a1f3d] px-4 py-2.5 text-xs font-mono text-white/90">
                Broad-Gauge Rail Siding Connecting Directly to Indian Railways Mainline
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm">
              <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                <img
                  src="/assets/shivlakha/Admin Shivlakha.png"
                  alt="Shivlakha Terminal Yard and Administration Building"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="border-t border-[#d9dfe6] bg-[#0a1f3d] px-4 py-2.5 text-xs font-mono text-white/90">
                Shivlakha Terminal Operations Yard &amp; Administration Building
              </div>
            </div>
          </div>

          {/* Feature Band 2: Container Workshop & Master Site Diagram */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm">
              <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                <img
                  src="/assets/shivlakha/Industrial Container Fabrication Workshop.png"
                  alt="Active Container Fabrication Workshop at Shivlakha"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="border-t border-[#d9dfe6] bg-[#0a1f3d] px-4 py-2.5 text-xs font-mono text-white/90">
                Active Freight Container Fabrication Workshop at Shivlakha
              </div>
            </div>

            <a
              href="#masterplan-explorer"
              className="group overflow-hidden rounded-xl border border-[#b8c9e5] bg-slate-950 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md block"
            >
              <div className="aspect-[3/2] overflow-hidden bg-slate-950 flex items-center justify-center p-2 relative">
                <img
                  src="/assets/shivlakha/shivlakha-isometric-masterplan.jpg"
                  alt="Approved Master Site Plan for Shivlakha Project"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#0e2a55]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="rounded bg-[#1b4b96] px-4 py-2 font-mono text-xs font-bold uppercase text-white shadow-lg">
                    Launch Interactive 3D Explorer &darr;
                  </span>
                </div>
              </div>
              <div className="border-t border-[#d9dfe6] bg-[#0a1f3d] px-4 py-2.5 text-xs font-mono text-white/90 flex items-center justify-between">
                <span>3D Isometric Master Plan &amp; Digital Twin (12 Zones)</span>
                <span className="text-emerald-400 font-bold">&darr; Launch</span>
              </div>
            </a>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 4-Component Status Grid (#status & #status-grid)             */}
        {/* ============================================================ */}
        <div id="status" className="mt-16 scroll-mt-28">
          <div id="status-grid" className="scroll-mt-28" />
          <div className="mb-6">
            <p className="eyebrow text-[#1b4b96]">Infrastructure Readiness</p>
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
        {/* Why Shivlakha? Co-Located Manufacturing & Rail Economics    */}
        {/* ============================================================ */}
        <div className="mt-20">
          <WhyShivlakhaCoLocation />
        </div>

        {/* ============================================================ */}
        {/* 2026 Project & Regulatory Milestones                         */}
        {/* ============================================================ */}
        <div className="mt-20">
          <MilestonesLedger2026 />
        </div>

        {/* ============================================================ */}
        {/* Interactive 3D Master Plan & Digital Twin Explorer           */}
        {/* ============================================================ */}
        <div className="mt-20">
          <ShivlakhaInteractiveMasterplan />
        </div>

        {/* ============================================================ */}
        {/* Kachchh Catchment Industry Tags                              */}
        {/* ============================================================ */}
        <div className="mt-20">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-[#1b4b96]">
                Regional Industrial Catchment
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
            <div className="shrink-0">
              <SiteLink
                to="/products-applications#cargo-solutions"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1b4b96] hover:underline"
              >
                View 6-Sector Cargo Solutions &rarr;
              </SiteLink>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {catchmentIndustries.map((ind) => (
              <div
                key={ind.name}
                className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-white p-6 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#1b4b96]">
                    Cargo Stream
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-[#101820]">{ind.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#44505e]">{ind.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 4-Stage Cargo Evaluation Stepper                             */}
        {/* ============================================================ */}
        <div
          id="cargo-evaluation"
          className="mt-20 scroll-mt-28 rounded-xl border border-[#d9dfe6] bg-white p-8 shadow-sm"
        >
          <div className="border-b border-[#d9dfe6] pb-5">
            <p className="eyebrow text-[#1b4b96]">
              Technical &amp; Commercial Review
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
            {evaluationStages.map((stg, idx) => (
              <div
                key={stg.title}
                className="relative rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1b4b96] font-mono text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <span className="font-mono text-[10px] uppercase font-bold text-[#1b4b96]">
                    {stg.stepName}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-sm font-bold text-[#101820]">{stg.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#44505e]">{stg.caption}</p>
              </div>
            ))}
          </div>

          {/* Interactive Rake & Payload Calculator */}
          <RakeCalculator className="mt-12" />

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

        {/* ============================================================ */}
        {/* Quick Commercial Qualification Bar                           */}
        {/* ============================================================ */}
        <div className="mt-16">
          <QuickCommercialCapture initialMode="cargo" />
        </div>
      </div>
    </div>
  );
}
