import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { Train, Box, ShieldCheck, Leaf, ArrowRight, Info, ExternalLink } from "lucide-react";
import {
  SUSTAINABILITY_PILLARS,
  BENCHMARK_METHODOLOGY_NOTE,
  BENCHMARK_SOURCE,
  GOVERNANCE_NOTE,
} from "@/data/sustainability";

export const Route = createFileRoute("/sustainability")({
  head: () => pageHead("/sustainability"),
  component: SustainabilityPage,
});

const ICONS = { train: Train, box: Box, shield: ShieldCheck, leaf: Leaf } as const;

export function SustainabilityPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-24">
      {/* ── Hero ── */}
      <div className="relative overflow-hidden bg-[#0e2a55] px-5 py-16 text-white sm:py-20 lg:px-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative mx-auto max-w-7xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-steel-cobalt">
            Sustainability &amp; ESG
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Lower-carbon freight, engineered from box to track.
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/80 sm:text-base">
            Freight engineering that moves more cargo per unit of energy, keeps assets in service
            longer, and shifts tonnes from highway to electrified rail — grounded in verified
            operational facts and cited public benchmarks.
          </p>
        </div>
      </div>

      {/* ── Pillars ── */}
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SUSTAINABILITY_PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.icon];
            return (
              <article
                key={pillar.id}
                data-testid={`pillar-${pillar.id}`}
                className="flex flex-col rounded-xl border border-[#d9dfe6] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-md bg-[#1b4b96]/10 text-[#1b4b96]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono text-xs font-bold text-[#1b4b96]">
                      Pillar {pillar.num}
                    </span>
                    <h2 className="font-display text-lg font-bold leading-tight text-[#101820]">
                      {pillar.title}
                    </h2>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#44505e]">{pillar.summary}</p>

                <dl className="mt-4 space-y-2 border-t border-[#e2e8f0] pt-4">
                  {pillar.points.map((pt) => (
                    <div key={pt.label} className="flex flex-col">
                      <dt className="font-mono text-[10px] uppercase tracking-wide text-[#718096]">
                        {pt.label}
                      </dt>
                      <dd className="text-xs font-semibold text-[#101820]">{pt.value}</dd>
                    </div>
                  ))}
                </dl>

                {/* Pillar-specific compliance note */}
                {pillar.complianceNote && (
                  <p className="mt-4 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-medium leading-relaxed text-amber-900">
                    {pillar.complianceNote}
                  </p>
                )}

                {/* Mandatory modal-shift benchmark methodology note */}
                {pillar.id === "modal-shift" && (
                  <div
                    data-testid="benchmark-note"
                    className="mt-4 rounded-md border border-[#1b4b96]/20 bg-[#f1f5fb] px-3 py-2.5 text-[11px] leading-relaxed text-[#334155]"
                  >
                    <span className="mb-1 flex items-center gap-1.5 font-mono font-bold uppercase text-[#1b4b96]">
                      <Info className="h-3.5 w-3.5" /> Benchmark methodology
                    </span>
                    <span className="block">{BENCHMARK_SOURCE.citation}</span>
                    <span className="mt-1 block">{BENCHMARK_SOURCE.sources.join(" · ")}</span>
                    <span className="mt-1.5 block font-semibold">{BENCHMARK_METHODOLOGY_NOTE}</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* ── Governance strip ── */}
        <div className="mt-10 rounded-xl border border-[#d9dfe6] bg-white p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-3xl text-xs leading-relaxed text-[#44505e]">{GOVERNANCE_NOTE}</p>
            <SiteLink
              to="/investor-relations"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#1b4b96] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1b4b96] hover:bg-[#1b4b96] hover:text-white"
            >
              Investor Relations <ExternalLink className="h-3.5 w-3.5" />
            </SiteLink>
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0e2a55] p-6 text-white sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm text-white/85">
            Evaluate a lower-carbon rail modal shift for your cargo movement through Shivlakha.
          </p>
          <SiteLink
            to="/contact?subject=Sustainability%20%26%20Green%20Rail%20Freight#enquiry-form"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white px-5 py-2.5 text-sm font-bold text-[#1b4b96] hover:bg-[#e8eef7]"
          >
            Enquire Now <ArrowRight className="h-4 w-4" />
          </SiteLink>
        </div>
      </div>
    </div>
  );
}

export default SustainabilityPage;
