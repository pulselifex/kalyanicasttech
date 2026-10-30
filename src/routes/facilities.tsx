import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { ShivlakhaStatus } from "@/components/site/ShivlakhaStatus";
import { MilestonesLedger2026 } from "@/components/site/MilestonesLedger2026";
import { Button } from "@/components/ui/button";
import {
  Factory,
  MapPin,
  Train,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Plane,
  Warehouse,
  Flame,
} from "lucide-react";

export const Route = createFileRoute("/facilities")({
  head: () => pageHead("/facilities"),
  component: FacilitiesPage,
});

export function FacilitiesPage() {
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
            <SiteLink to="/about-us" className="hover:text-amber-300">
              Company
            </SiteLink>
            <span>/</span>
            <span className="text-amber-300">Facilities &amp; Locations</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />2 Strategically
            Positioned Operating Hubs
          </div>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Facilities &amp; Locations
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            Rewari, Haryana for foundry and container production. Shivlakha, Kachchh for container
            manufacturing and a developing rail-linked cargo platform.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* ============================================================ */}
        {/* Rewari Works Core Manufacturing Metrics Stat Strip           */}
        {/* ============================================================ */}
        <div className="mt-10 overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm">
          <div className="border-b border-[#d9dfe6] bg-[#0e2a55] px-6 py-3 text-xs font-mono text-white/90 flex items-center justify-between">
            <span>Rewari Works Infrastructure &middot; Haryana Plant</span>
            <span className="text-emerald-400 font-bold">Operational Baseline</span>
          </div>
          <div className="grid grid-cols-2 divide-x divide-y sm:divide-y-0 sm:grid-cols-4 divide-[#d9dfe6]">
            {[
              { value: "5 Acres", label: "Land Area", sub: "Industrial manufacturing plant at Rewari" },
              { value: ">6,000 sq.m", label: "Covered Workshop", sub: "Across 4 fabrication & painting sheds" },
              { value: "Up to 6,000 / Yr", label: "Installed Capacity", sub: "Annual tooling capacity (IRS DLH21X014 baseline ≥1,000/yr)" },
              { value: "20 kg – 2,000 kg", label: "Class A Castings", sub: "Single pour ferrous casting range" },
            ].map((m) => (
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
        {/* 2:1 Side-by-Side Facility Comparison Panels                  */}
        {/* ============================================================ */}
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {/* Facility 1: Rewari Manufacturing Works */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-lg">
            <div>
              {/* 2:1 Photo Panel */}
              <div className="aspect-[2/1] w-full overflow-hidden bg-slate-100 relative">
                <img
                  src="/assets/manufacturing/Rewari Kalyani Casttech.png"
                  alt="Kalyani Cast Tech Rewari Works Exterior Facade"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Operational
                </div>
              </div>
              <div className="border-t border-[#d9dfe6] bg-[#0a1f3d] px-4 py-2 text-xs font-mono text-white/90">
                Rewari Works Facade &middot; Village Mamaria Thethar, District Rewari, Haryana
              </div>

              <div className="p-7">
                <div className="flex items-center gap-2 text-xs font-mono text-[#1b4b96]">
                  <MapPin className="h-4 w-4" />
                  <span>Village Mamaria Thethar, District Rewari, Haryana – 123101</span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold text-[#101820]">
                  Rewari Manufacturing Works
                </h2>
                <p className="mt-2 text-xs font-semibold text-[#44505e]">
                  Directly Owned &amp; Operated by Kalyani Cast Tech Limited &middot; Class A Foundry, Fabrication &amp; ISO 1496 Rig
                </p>

                {/* Confirmed Rewari Plant Stats Visual Grid per Section 5 */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div className="rounded-lg border border-[#d9dfe6] bg-[#f8fafc] p-3.5">
                    <span className="font-display text-2xl font-extrabold text-[#0e2a55]">
                      5 Acres
                    </span>
                    <span className="mt-1 block text-xs font-bold text-[#101820]">Land Area</span>
                    <span className="mt-0.5 block text-[11px] text-[#44505e]">
                      Industrial manufacturing facility at Rewari
                    </span>
                  </div>

                  <div className="rounded-lg border border-[#d9dfe6] bg-[#f8fafc] p-3.5">
                    <span className="font-display text-2xl font-extrabold text-[#0e2a55]">
                      &gt;6,000 sq.m
                    </span>
                    <span className="mt-1 block text-xs font-bold text-[#101820]">
                      Covered Workshop Area
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#44505e]">
                      Across 4 fabrication and painting sheds
                    </span>
                  </div>

                  <div className="rounded-lg border border-[#d9dfe6] bg-[#f8fafc] p-3.5">
                    <span className="font-display text-2xl font-extrabold text-[#1b4b96]">
                      6,000 / Year
                    </span>
                    <span className="mt-1 block text-xs font-bold text-[#101820]">
                      Annual Production Capacity
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#44505e]">
                      Containers per year installed capacity
                    </span>
                  </div>

                  <div className="rounded-lg border border-[#d9dfe6] bg-[#f8fafc] p-3.5 sm:col-span-1">
                    <span className="font-display text-xl font-extrabold text-[#0e2a55]">
                      20 kg to 2,000 kg
                    </span>
                    <span className="mt-1 block text-xs font-bold text-[#101820]">
                      Foundry Casting Range
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#44505e]">
                      Single-piece ferrous castings (IS 12117:1996 Class A Foundry)
                    </span>
                  </div>

                  <div className="rounded-lg border border-[#b8c9e5] bg-[#ebf3fe] p-3.5 sm:col-span-2">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xl font-extrabold text-[#1b4b96]">
                        &ge;1,000 Containers / Year
                      </span>
                      <span className="rounded bg-[#1b4b96] px-2 py-0.5 text-[10px] font-bold text-white">
                        Report No. DLH21X014
                      </span>
                    </div>
                    <span className="mt-1 block text-xs font-bold text-[#101820]">
                      Assessed Capacity Record
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-relaxed text-[#44505e]">
                      IRS Certificate Report No. DLH21X014 (dated 24 June 2021, &ge;1,000
                      containers/year for 20&apos; HC End Open 34T under ISO 1496:2013 &amp; CSC
                      1972)
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-3 text-xs leading-relaxed text-[#44505e]">
                  <p>
                    <strong>Scope &amp; Equipment:</strong> Class A ferrous foundry to IS 12117:1996
                    (Reaffirmed 2007), machine shop, 3D CAD design centre (AutoCAD and SolidWorks),
                    four workshop sheds for container fabrication and painting, and the full-scale
                    ISO 1496 Series-1 container testing rig. Located 90 km from New Delhi Airport.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-7 pt-0 border-t border-[#d9dfe6] mt-4 flex items-center justify-between">
              <span className="text-xs font-mono text-[#44505e]">
                Tel:{" "}
                <a href="tel:+919650891119" className="text-[#1b4b96] hover:underline">
                  +91-9650891119
                </a>{" "}
                /{" "}
                <a href="tel:+918076389093" className="text-[#1b4b96] hover:underline">
                  +91-8076389093
                </a>
              </span>
              <Button
                asChild
                size="sm"
                className="rounded-md bg-[#1b4b96] text-xs font-semibold text-white hover:bg-[#143a75]"
              >
                <SiteLink to="/manufacturing">Plant Details &rarr;</SiteLink>
              </Button>
            </div>
          </div>

          {/* Facility 2: Shivlakha Platform */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-lg">
            <div>
              {/* 2:1 Photo Panel */}
              <div className="aspect-[2/1] w-full overflow-hidden bg-slate-100 relative">
                <img
                  src="/assets/shivlakha/Shivlakha GCT Rail Terminal.png"
                  alt="Shivlakha Rail Siding and Terminal Site"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1 text-xs font-bold text-white shadow">
                  <Clock className="h-3.5 w-3.5" />
                  Phased Operations &amp; Development
                </div>
              </div>
              <div className="border-t border-[#d9dfe6] bg-[#0a1f3d] px-4 py-2 text-xs font-mono text-white/90">
                Shivlakha Rail &amp; Logistics Platform &middot; Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat – 370145, India
              </div>

              <div className="p-7">
                <div className="flex items-center gap-2 text-xs font-mono text-[#1b4b96]">
                  <MapPin className="h-4 w-4" />
                  <span>Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat – 370145, India</span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold text-[#101820]">
                  Shivlakha Rail &amp; Logistics Platform
                </h2>
                <p className="mt-2 text-xs font-semibold text-[#44505e]">
                  Operated by KMT Engineering Pvt. Ltd. (Wholly Owned Subsidiary / Project SPV) &middot; Container Fabrication, Siding, GCT &amp; ICD
                </p>

                {/* Status Callout Note per Section 5 */}
                <div className="mt-4 rounded-lg bg-[#ebf3fe] border border-[#b8c9e5] p-3 text-xs leading-relaxed text-[#101820]">
                  <strong>Operational Transparency:</strong> Having terminal infrastructure
                  operational does not mean every service is available for every cargo stream.
                  Specific terminal handling or rail movements depend on applicable railway
                  permissions, operating arrangements and commercial agreement.
                </div>

                {/* 4-Component Status Grid */}
                <div className="mt-6">
                  <ShivlakhaStatus />
                </div>

                {/* 3D Isometric Master Plan Callout Card */}
                <div className="mt-6 rounded-lg border border-[#b8c9e5] bg-gradient-to-r from-slate-900 to-[#0e2a55] p-4 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-16 overflow-hidden rounded border border-white/20 bg-slate-950 shrink-0">
                      <img
                        src="/assets/shivlakha/shivlakha-isometric-masterplan.jpg"
                        alt="Shivlakha Master Plan preview"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">
                        Interactive Isometric Master Plan
                      </span>
                      <p className="font-display text-sm font-bold text-white">
                        Shivlakha 12-Zone Isometric Master Plan
                      </p>
                      <p className="text-[11px] text-white/75">
                        Interactive tour across platforms, rail sidings &amp; container factory.
                      </p>
                    </div>
                  </div>
                  <Button
                    asChild
                    size="sm"
                    className="shrink-0 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs"
                  >
                    <SiteLink to="/shivlakha-rail-logistics#masterplan-explorer">
                      Explore 3D Plan &rarr;
                    </SiteLink>
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-7 pt-0 border-t border-[#d9dfe6] mt-4 flex items-center justify-between">
              <a
                href="mailto:terminal.head@kalyanicasttech.com"
                className="text-xs font-mono text-[#1b4b96] hover:underline"
              >
                terminal.head@kalyanicasttech.com
              </a>
              <Button
                asChild
                size="sm"
                className="rounded-md bg-[#0e2a55] text-xs font-semibold text-white hover:bg-[#1b4b96]"
              >
                <SiteLink to="/shivlakha-rail-logistics">Shivlakha Hub &rarr;</SiteLink>
              </Button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2026 Project & Regulatory Milestones                         */}
        {/* ============================================================ */}
        <div className="mt-16">
          <MilestonesLedger2026 />
        </div>

        {/* ============================================================ */}
        {/* Site Visits & Technical Audits Section                       */}
        {/* ============================================================ */}
        <div className="mt-16 rounded-xl border border-[#d9dfe6] bg-white p-8 shadow-sm">
          <div className="sm:flex sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-[#1b4b96]">Technical Audits &amp; Inspections</p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#101820]">
                Customer Technical Audits &amp; Site Visits
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#44505e] leading-relaxed">
                Customer technical audits, classification society surveys and engineering site
                visits to Rewari works or the Shivlakha platform can be arranged in advance through
                our central commercial office. Please contact us in advance to verify security
                clearances and PPE requirements.
              </p>
            </div>
            <div className="mt-6 sm:mt-0 sm:shrink-0">
              <Button
                asChild
                className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-semibold text-white hover:bg-[#143a75]"
              >
                <SiteLink to="/contact">
                  Arrange Site Visit <ArrowRight className="ml-2 h-4 w-4" />
                </SiteLink>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
