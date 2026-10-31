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
} from "lucide-react";

export const Route = createFileRoute("/about-us")({
  head: () => pageHead("/about-us"),
  component: AboutUsPage,
});

export function AboutUsPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-24">
      {/* ============================================================ */}
      {/* 1. Large Hero with Genuine Manufacturing Photograph          */}
      {/* ============================================================ */}
      <div className="relative overflow-hidden bg-[#07162c] text-white">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/assets/containers/Salt  n multipurpose Containers.png"
            alt="Kalyani Cast Tech specialized containers in assembly yard"
            className="h-full w-full object-cover object-center opacity-30"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(7,22,44,0.95) 0%, rgba(7,22,44,0.85) 60%, rgba(7,22,44,0.6) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-2 text-xs font-mono text-white/70"
          >
            <SiteLink to="/" className="hover:text-amber-300">
              Home
            </SiteLink>
            <span>/</span>
            <span className="text-amber-300">About Kalyani</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            BSE SME: 544023 · Incorporated September 2012 · Rewari &amp; Shivlakha
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Built for what India moves.
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
            Kalyani Cast Tech Limited is a listed industrial engineering and manufacturing company.
            We design and manufacture specialized freight containers, produce high-integrity ferrous
            castings, and operate a rail-linked logistics platform connecting western port corridors
            with northern industrial freight.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/our-journey">
                View Our Journey <ArrowRight className="ml-2 h-4 w-4" />
              </SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white hover:text-[#07162c]"
            >
              <SiteLink to="/manufacturing">
                Explore Manufacturing
              </SiteLink>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-11 rounded-md text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white"
            >
              <SiteLink to="/contact#enquiry-form">
                Contact Business Desk
              </SiteLink>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* ============================================================ */}
        {/* 2. Three Visual Business Areas                                */}
        {/* ============================================================ */}
        <section className="mt-16">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow text-[#1b4b96]">Three Core Capabilities</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
              What We Do
            </h2>
            <p className="mt-2 text-sm text-[#44505e]">
              A connected engineering and logistics model spanning casting, fabrication, load testing,
              and direct rail connectivity.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Business Focus 1: Heavy Manufacturing */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md">
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src="/assets/manufacturing/Rewari Kalyani Casttech.png"
                  alt="Rewari Works container manufacturing"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-1 flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                    Core Capability 01
                  </span>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#101820]">
                    Heavy Manufacturing
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44505e]">
                    Freight container fabrication and IS 12117 Class A ferrous foundry at Rewari Works
                    (Haryana), plus operational container production at Shivlakha (Gujarat).
                  </p>
                </div>
                <div className="mt-6 border-t border-[#f1f4f8] pt-4">
                  <SiteLink
                    to="/manufacturing"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1b4b96] hover:underline"
                  >
                    Explore Manufacturing Facilities &rarr;
                  </SiteLink>
                </div>
              </div>
            </div>

            {/* Business Focus 2: Engineering & Quality */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md">
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src="/assets/castings/corner-castings-for-containers.png"
                  alt="Lloyd's Register approved corner castings"
                  className="h-full w-full object-contain p-4 bg-slate-900 transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-1 flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                    Core Capability 02
                  </span>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#101820]">
                    Engineering &amp; Quality
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44505e]">
                    In-house 3D CAD design, metallurgical laboratory, and full-scale ISO 1496 Series-1
                    structural load-testing rig verifying corner-post stacking up to 96,012 kg.
                  </p>
                </div>
                <div className="mt-6 border-t border-[#f1f4f8] pt-4">
                  <SiteLink
                    to="/engineering-quality"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1b4b96] hover:underline"
                  >
                    View Testing Rig &amp; Certifications &rarr;
                  </SiteLink>
                </div>
              </div>
            </div>

            {/* Business Focus 3: Rail-Linked Logistics */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md">
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src="/assets/shivlakha/Shivlakha GCT Rail Terminal.jpeg"
                  alt="Shivlakha broad-gauge rail siding and GCT terminal"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-1 flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                    Core Capability 03
                  </span>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#101820]">
                    Rail-Linked Logistics
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44505e]">
                    114-acre integrated terminal platform at Shivlakha, Kachchh with an operational
                    720 m × 30 m broad-gauge rail siding (Western Railway Code: KEGS), handling full rakes.
                  </p>
                </div>
                <div className="mt-6 border-t border-[#f1f4f8] pt-4">
                  <SiteLink
                    to="/shivlakha-rail-logistics"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1b4b96] hover:underline"
                  >
                    View Shivlakha Platform &rarr;
                  </SiteLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 3. Company Overview with Concise Text                        */}
        {/* ============================================================ */}
        <section className="mt-16 rounded-2xl border border-[#d9dfe6] bg-white p-8 sm:p-10 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#1b4b96]">Company Overview</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
                Engineering Solutions for Industrial Freight
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#44505e]">
                Founded in September 2012, Kalyani Cast Tech Limited manufactures standard ISO and
                application-specific freight containers, high-grade ferrous castings, and custom
                rolling-stock components.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#44505e]">
                By integrating container manufacturing with our private broad-gauge rail terminal at
                Shivlakha, we enable shippers to place equipment directly at the siding, minimizing
                empty road repositioning and optimizing freight turnaround.
              </p>

              <div className="mt-6 flex flex-wrap gap-4 text-xs font-mono text-[#556579]">
                <span className="rounded bg-[#f8fafc] border border-[#e2e8f0] px-3 py-1.5">
                  CIN: <strong>L26990DL2012PLC242760</strong>
                </span>
                <span className="rounded bg-[#f8fafc] border border-[#e2e8f0] px-3 py-1.5">
                  BSE SME: <strong>544023</strong>
                </span>
                <span className="rounded bg-[#f8fafc] border border-[#e2e8f0] px-3 py-1.5">
                  Foundry: <strong>IS 12117 Class A</strong>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#d9dfe6] bg-slate-900 shadow-inner">
                <img
                  src="/assets/manufacturing/hero_facade_kct.png"
                  alt="Kalyani Cast Tech manufacturing facility"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 4. Visual Links: Journey, Manufacturing, Shivlakha           */}
        {/* ============================================================ */}
        <section className="mt-16">
          <div className="mb-6">
            <p className="eyebrow text-[#1b4b96]">Explore Further</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#101820]">
              Key Destinations Across the Business
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <SiteLink
              to="/our-journey"
              className="group rounded-xl border border-[#d9dfe6] bg-white p-6 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md block"
            >
              <Calendar className="h-6 w-6 text-[#1b4b96]" />
              <h3 className="mt-3 font-display text-lg font-bold text-[#101820] group-hover:text-[#1b4b96]">
                Our Journey &rarr;
              </h3>
              <p className="mt-1.5 text-sm text-[#44505e] leading-relaxed">
                Review the 14-year chronological development ledger from 2012 incorporation to 2026 rail terminal milestones.
              </p>
            </SiteLink>

            <SiteLink
              to="/manufacturing"
              className="group rounded-xl border border-[#d9dfe6] bg-white p-6 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md block"
            >
              <Factory className="h-6 w-6 text-[#1b4b96]" />
              <h3 className="mt-3 font-display text-lg font-bold text-[#101820] group-hover:text-[#1b4b96]">
                Manufacturing Hub &rarr;
              </h3>
              <p className="mt-1.5 text-sm text-[#44505e] leading-relaxed">
                Explore our dual facilities at Rewari and Shivlakha, product capabilities, innovation, and quality rigs.
              </p>
            </SiteLink>

            <SiteLink
              to="/shivlakha-rail-logistics"
              className="group rounded-xl border border-[#d9dfe6] bg-white p-6 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md block"
            >
              <Train className="h-6 w-6 text-[#1b4b96]" />
              <h3 className="mt-3 font-display text-lg font-bold text-[#101820] group-hover:text-[#1b4b96]">
                Shivlakha Platform &rarr;
              </h3>
              <p className="mt-1.5 text-sm text-[#44505e] leading-relaxed">
                Explore the 114-acre master plan, operational GCT broad-gauge siding, and planned ICD development.
              </p>
            </SiteLink>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 5. Clear Contact CTA                                         */}
        {/* ============================================================ */}
        <section className="mt-16 rounded-2xl border border-[#b8c9e5] bg-[#0e2a55] p-8 text-white sm:p-10 shadow-lg">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                Direct Commercial Routing
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Tell us what you are moving. We&apos;ll route it to the right desk.
              </h3>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/90 leading-relaxed">
                Whether you require standard ISO containers, heavy coiltainers, railway castings, or
                an evaluation of Shivlakha rail freight movements, our technical team is ready to assist.
              </p>
            </div>
            <div className="shrink-0 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
              >
                <SiteLink to="/contact#enquiry-form">
                  Send Commercial Enquiry <ArrowRight className="ml-2 h-4 w-4" />
                </SiteLink>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
