import { ShieldCheck, TrainFront, Landmark, AlertTriangle } from "lucide-react";
import { MILESTONES, type Milestone } from "@/data/milestones";

const toneStyles = {
  operational: {
    dot: "bg-emerald-500 border-emerald-200",
    badge: "border-emerald-600 bg-emerald-50 text-emerald-800",
    icon: TrainFront,
  },
  regulatory: {
    dot: "bg-[#1b4b96] border-blue-200",
    badge: "border-[#1b4b96] bg-blue-50 text-[#1b4b96]",
    icon: ShieldCheck,
  },
  "under-development": {
    dot: "bg-amber-500 border-amber-200",
    badge: "border-amber-600 bg-amber-50 text-amber-900",
    icon: Landmark,
  },
} as const;

function MilestoneCard({ m }: { m: Milestone }) {
  const style = toneStyles[m.tone];
  const Icon = style.icon;
  return (
    <li className="relative pb-8 pl-8 sm:pl-10">
      {/* Timeline rail + dot */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1 h-3.5 w-3.5 rounded-full border-2 ${style.dot}`}
      />
      <span
        aria-hidden="true"
        className="absolute left-[6px] top-5 bottom-0 w-px bg-[#d9dfe6]"
      />
      <div className="rounded-xl border border-[#d9dfe6] bg-white p-5 shadow-xs transition-all hover:border-[#1b4b96] hover:shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-extrabold text-[#1b4b96]">
            {m.date}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${style.badge}`}
          >
            <Icon className="h-3 w-3" /> {m.status}
          </span>
        </div>
        <h3 className="mt-2.5 font-display text-base font-bold text-[#101820]">
          {m.title}
        </h3>
        <span className="mt-0.5 block font-mono text-[11px] text-[#718096]">
          {m.authority}
        </span>
        <p className="mt-2 text-sm text-[#44505e] leading-relaxed">{m.desc}</p>
        {m.needsConfirmation && (
          <p className="mt-3 flex gap-1.5 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[10px] font-medium text-amber-900">
            <AlertTriangle className="h-3 w-3 shrink-0 mt-0.5" />
            <span>
              {m.confirmationNote ?? "Date pending confirmation before publication."}
            </span>
          </p>
        )}
      </div>
    </li>
  );
}

/**
 * MilestonesTimeline — verified, chronological executive timeline.
 * Reads exclusively from data/milestones.ts. Items flagged
 * `needsConfirmation` render an explicit pending-confirmation note and must
 * be verified before final publication.
 */
export function MilestonesTimeline({
  limit,
  className = "",
}: {
  limit?: number;
  className?: string;
}) {
  const items = limit ? MILESTONES.slice(0, limit) : MILESTONES;
  return (
    <section
      id="milestones-timeline"
      aria-label="Milestones and proofs"
      className={`rounded-2xl border border-[#d9dfe6] bg-white p-6 shadow-sm sm:p-8 ${className}`}
    >
      <div className="border-b border-[#e2e8f0] pb-5">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
          Milestones &amp; Proofs
        </span>
        <h2 className="mt-1 font-display text-2xl font-extrabold text-[#101820]">
          2026 Project &amp; Regulatory Milestones
        </h2>
        <p className="mt-1.5 text-sm text-[#44505e]">
          Verified, dated milestones across terminal commissioning, rolling-stock
          design approvals and statutory clearances. Only dates confirmed in
          company/stock-exchange records are published; pending items are flagged.
        </p>
      </div>
      <ol className="mt-6">
        {items.map((m) => (
          <MilestoneCard key={m.sortDate + m.title} m={m} />
        ))}
      </ol>
    </section>
  );
}

export default MilestonesTimeline;
