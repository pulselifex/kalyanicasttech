import { useState } from "react";
import {
  MapPin,
  Ruler,
  Scale,
  Truck,
  TrainFront,
  Zap,
  Anchor,
  ArrowRight,
  Megaphone,
  FileText,
  Building2,
  CalendarCheck,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./SiteLink";
import {
  FACILITY_STATUS,
  GCT_SCOPE_NOTE,
  TERMINAL_OPERATIONS,
  CTO_VALUE,
  ENTITIES,
  type FacilityStatus,
  type StatusTone,
} from "@/data/verifiedFacts";
import { MILESTONES } from "@/data/milestones";

/* ------------------------------------------------------------------ */
/* Status colour encoding (never colour alone — always a text badge)  */
/* ------------------------------------------------------------------ */
const toneStyles: Record<StatusTone, { badge: string; dot: string; icon: string }> = {
  operational: {
    badge: "border-emerald-600 bg-emerald-50 text-emerald-800",
    dot: "bg-emerald-500",
    icon: "text-emerald-600",
  },
  "under-development": {
    badge: "border-amber-600 bg-amber-50 text-amber-900",
    dot: "bg-amber-500",
    icon: "text-amber-600",
  },
};

function StatusBadge({ facility }: { facility: FacilityStatus }) {
  const style = toneStyles[facility.tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold leading-tight ${style.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${style.dot}`} />
      <span>
        {facility.status === "Operational" ? "✔ Operational" : "◐ Under Development"}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Operational parameter tiles (all values from TERMINAL_OPERATIONS)  */
/* ------------------------------------------------------------------ */
const paramIcon = {
  stationCode: MapPin,
  railSiding: Ruler,
  wharf: Anchor,
  weighbridge: Scale,
  handlingEquipment: Truck,
  roadAccess: TrainFront,
} as const;

const PARAM_TILES = [
  { key: "stationCode", label: "Station Code", icon: paramIcon.stationCode },
  { key: "railSiding", label: "Rail Siding", icon: paramIcon.railSiding },
  { key: "wharf", label: "Cargo Wharf", icon: paramIcon.wharf },
  { key: "weighbridge", label: "Weighbridge", icon: paramIcon.weighbridge },
  { key: "handlingEquipment", label: "Handling", icon: paramIcon.handlingEquipment },
  { key: "roadAccess", label: "Road Access", icon: paramIcon.roadAccess },
] as const;

function OperationalParameters() {
  const ops = TERMINAL_OPERATIONS as unknown as Record<string, string>;
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {PARAM_TILES.map((tile) => {
        const Icon = tile.icon;
        return (
          <div
            key={tile.key}
            className="rounded-lg border border-[#d9dfe6] bg-[#f8fafc] p-3"
          >
            <Icon className="h-4 w-4 text-[#1b4b96]" />
            <span className="mt-2 block font-mono text-[10px] uppercase tracking-wider text-[#718096]">
              {tile.label}
            </span>
            <span className="mt-0.5 block text-xs font-bold text-[#101820]">
              {ops[tile.key]}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Quick Action bar                                                    */
/* ------------------------------------------------------------------ */
function QuickActionBar() {
  return (
    <div className="flex flex-wrap gap-3 border-t border-[#d9dfe6] pt-5">
      <Button
        asChild
        className="h-10 rounded-md bg-[#1b4b96] px-5 text-sm font-semibold text-white hover:bg-[#143a75]"
      >
        <SiteLink to="/contact#enquiry-form">
          Business Enquiry <ArrowRight className="ml-1.5 h-4 w-4" />
        </SiteLink>
      </Button>
      <Button
        asChild
        variant="outline"
        className="h-10 rounded-md border-[#d9dfe6] bg-white text-[#101820] hover:border-[#1b4b96]"
      >
        <SiteLink to="/contact#enquiry-form">
          <CalendarCheck className="mr-1.5 h-4 w-4" /> Request Site Visit
        </SiteLink>
      </Button>
      <Button
        asChild
        variant="outline"
        className="h-10 rounded-md border-[#d9dfe6] bg-white text-[#101820] hover:border-[#1b4b96]"
      >
        <SiteLink to="/products-applications">
          <FileText className="mr-1.5 h-4 w-4" /> Terminal Specs
        </SiteLink>
      </Button>
      {/* Phase 2 — disabled until the partner/TOS portal ships */}
      <span
        aria-disabled="true"
        title="Partner / TOS Portal — planned Phase 2"
        className="inline-flex h-10 cursor-not-allowed items-center rounded-md border border-dashed border-[#d9dfe6] bg-[#f8fafc] px-5 text-sm font-semibold text-[#a0aec0]"
      >
        <Building2 className="mr-1.5 h-4 w-4" /> Partner / TOS Portal
        <span className="ml-1.5 font-mono text-[10px] uppercase">Phase 2</span>
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CTO dual-asset value block                                          */
/* ------------------------------------------------------------------ */
function CtoValueBlock() {
  return (
    <div className="rounded-xl border border-[#1b4b96]/20 bg-[#f8fafc] p-5 sm:p-6">
      <h3 className="font-display text-lg font-bold text-[#101820]">
        {CTO_VALUE.heading}
      </h3>
      <p className="mt-1.5 text-sm text-[#44505e]">{CTO_VALUE.intro}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {CTO_VALUE.points.map((pt) => (
          <div
            key={pt.title}
            className="rounded-lg border border-[#d9dfe6] bg-white p-4"
          >
            <strong className="text-sm font-bold text-[#101820]">{pt.title}</strong>
            <p className="mt-1 text-xs text-[#44505e] leading-relaxed">{pt.desc}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-medium text-amber-900">
        {CTO_VALUE.scopeExclusion}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main board                                                          */
/* ------------------------------------------------------------------ */
export function TerminalStatusBoard({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const [showScope, setShowScope] = useState(false);
  const shivlakha = ENTITIES.shivlakha;
  const updates = MILESTONES.slice(0, compact ? 2 : 3);

  return (
    <section
      id="terminal-status-board"
      aria-label="Shivlakha terminal operations and readiness board"
      className={`rounded-2xl border border-[#d9dfe6] bg-white p-6 shadow-sm sm:p-8 ${className}`}
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#e2e8f0] pb-5 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Terminal Operations &amp; Readiness Board
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-[#101820]">
            Shivlakha Integrated Rail &amp; Logistics Hub
          </h2>
          {/* Management Clarification 1: KMT operator attribution is reserved for
              the /shivlakha page introduction and is suppressed on the homepage
              (compact) board. The full operator naming renders on /shivlakha. */}
          {!compact && (
            <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-[#44505e]">
              <MapPin className="h-3.5 w-3.5 shrink-0" /> {shivlakha.operatorNote}
            </p>
          )}
        </div>
        <div className="shrink-0 rounded-md border border-[#d9dfe6] bg-[#f8fafc] px-3 py-2 text-center font-mono text-[11px] text-[#44505e]">
          <div className="font-bold text-[#1b4b96]">
            {TERMINAL_OPERATIONS.stationCode}
          </div>
          <div className="mt-0.5 max-w-[180px]">{TERMINAL_OPERATIONS.stationSection}</div>
        </div>
      </div>

      {/* Status badges — every facility, explicit status */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {FACILITY_STATUS.map((f) => (
          <div
            key={f.id}
            className="rounded-xl border border-[#e2e8f0] bg-white p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-[#101820]">
                {f.name}
              </h3>
              <StatusBadge facility={f} />
            </div>
            <p className="mt-2 text-xs text-[#44505e] leading-relaxed">{f.detail}</p>
            {/* Operator attribution suppressed on the homepage (compact) board —
                reserved for the /shivlakha page per Management Clarification 1. */}
            {!compact && (
              <span className="mt-2 block font-mono text-[10px] uppercase tracking-wide text-[#718096]">
                Operator: {f.operator}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* GCT scope note (collapsible, always available) */}
      <button
        type="button"
        onClick={() => setShowScope((v) => !v)}
        aria-expanded={showScope}
        className="mt-4 flex w-full items-center gap-2 rounded-md border border-[#d9dfe6] bg-[#f8fafc] px-3 py-2 text-left text-[11px] font-semibold text-[#1b4b96]"
      >
        <Info className="h-3.5 w-3.5 shrink-0" />
        GCT operational scope &amp; station note
        <span className="ml-auto font-mono">{showScope ? "−" : "+"}</span>
      </button>
      {showScope && (
        <p className="mt-2 rounded-md border border-[#d9dfe6] bg-white px-3 py-2 text-[11px] text-[#44505e] leading-relaxed">
          {GCT_SCOPE_NOTE}
        </p>
      )}

      {/* Operational parameters */}
      {!compact && (
        <>
          <h3 className="mt-7 font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
            Operational Parameters
          </h3>
          <div className="mt-3">
            <OperationalParameters />
          </div>
        </>
      )}

      {/* CTO dual-asset value */}
      {!compact && (
        <div className="mt-6">
          <CtoValueBlock />
        </div>
      )}

      {/* Terminal notices / operational updates (real, dated events only) */}
      <div className="mt-7 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 sm:p-5">
        <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
          <Megaphone className="h-4 w-4" /> Terminal Notices &amp; Operational Updates
        </h3>
        <ul className="mt-3 space-y-2.5">
          {updates.map((m) => (
            <li key={m.sortDate} className="flex gap-3 text-xs">
              <span className="shrink-0 rounded bg-white px-2 py-0.5 font-mono font-bold text-[#1b4b96] border border-[#d9dfe6]">
                {m.date}
              </span>
              <span className="text-[#44505e] leading-relaxed">
                <strong className="text-[#101820]">{m.title}.</strong> {m.status}.
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[10px] text-[#718096]">
          Regular operational advisories (e.g. block notices, monsoon advisories) are
          posted here when issued. No live rake schedule is published; booking is
          subject to railway operating arrangements.
        </p>
      </div>

      {/* Quick actions */}
      <div className="mt-6">
        <QuickActionBar />
      </div>
    </section>
  );
}

export default TerminalStatusBoard;
