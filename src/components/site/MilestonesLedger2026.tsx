import { CalendarCheck2, ShieldCheck, Train, CheckCircle2 } from "lucide-react";

export const MILESTONES_2026 = [
  {
    date: "19 August 2026",
    title: "GCT Statutory Registration & Terminal Code",
    authority: "Western Railway (Terminal Code: KEGS / 08524078, Track Capacity: CC+8)",
    desc: "Kalyani Cast Tech Limited secured statutory terminal registration and commercial code notification from Western Railway for the Shivlakha Gati Shakti Cargo Terminal, commissioned via subsidiary KMT Engineering Pvt. Ltd.",
    status: "🟢 Commissioned & Coded",
    icon: CalendarCheck2,
  },
  {
    date: "20 August 2026",
    title: "First Container Trial Train Received",
    authority: "Western Railway / Shivlakha Private Rail Siding",
    desc: "Successfully received and placed the first broad-gauge trial train carrying Rewari-built containers onto the 720 m × 30 m Shivlakha GCT rail siding via Chitrod Junction turnout.",
    status: "🟢 Trial Completed",
    icon: Train,
  },
  {
    date: "10 September 2026",
    title: "CBIC Letter of Intent (LoI) for 30-Acre ICD",
    authority: "Central Board of Indirect Taxes and Customs (CBIC), Ministry of Finance",
    desc: "Following Inter-Ministerial Committee (IMC) review on 25 August 2026, CBIC issued the formal LoI for the 30-Acre Inland Container Depot (1-year statutory window). Target operational Q1 FY 2027-28 on NA-approved layout (233,304 sq. m / 114-acre footprint) registered under Gujarat Logistics Policy 2021.",
    status: "🟡 CBIC Approved · Target Q1 FY 2027-28",
    icon: ShieldCheck,
  },
  {
    date: "15 September 2026",
    title: "First Commercial Rake Inauguration",
    authority: "Hon'ble Minister of Railways Shri Ashwini Vaishnaw",
    desc: "First commercial freight train rake officially inaugurated and flagged off by Hon'ble Minister of Railways Shri Ashwini Vaishnaw, commencing regular commercial dispatches from the 720 m × 30 m siding.",
    status: "🟢 Inaugurated & Operational",
    icon: CheckCircle2,
  },
  {
    date: "26 October 2026",
    title: "RDSO Stage-I Wagon Concept Design Approval",
    authority: "RDSO, Ministry of Railways",
    desc: "Secured RDSO Stage-I Concept Design Approval for next-generation specialized freight railway wagons engineered to carry ISO, domestic, and dwarf containers (backed by ~2,400 wagons/annum Shivlakha capacity).",
    status: "🟢 Stage-I Approved",
    icon: ShieldCheck,
  },
];

export function MilestonesLedger2026({ className = "" }: { className?: string }) {
  return (
    <section
      id="milestones-2026"
      className={`scroll-mt-28 rounded-2xl border border-[#d9dfe6] bg-white p-6 sm:p-8 shadow-sm ${className}`}
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end border-b border-[#e2e8f0] pb-5">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
            Verified Regulatory &amp; Operational Ledger
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#101820]">
            2026 Project &amp; Regulatory Milestones
          </h2>
          <p className="mt-1 text-xs text-[#556579]">
            Verified milestones achieved by Kalyani Cast Tech Limited across terminal commissioning, rolling-stock design approvals, and statutory clearances.
          </p>
        </div>
        <div className="rounded-md bg-emerald-50 border border-emerald-300 px-3 py-1 font-mono text-[11px] font-bold text-emerald-800 shrink-0">
          🟢 Operational Terminal + Approved ICD &amp; Wagon Pipeline
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {MILESTONES_2026.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 transition-all hover:border-[#1b4b96] hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#e2e8f0] pb-2.5">
                  <span className="font-mono text-xs font-extrabold text-[#1b4b96]">
                    {m.date}
                  </span>
                  <Icon className="h-4 w-4 text-[#1b4b96]" />
                </div>
                <h3 className="mt-3 font-display text-sm font-bold text-[#101820]">
                  {m.title}
                </h3>
                <span className="mt-1 block font-mono text-[10px] text-[#64748b]">
                  {m.authority}
                </span>
                <p className="mt-2.5 text-xs leading-relaxed text-[#44505e]">
                  {m.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#e2e8f0]">
                <span className="text-[11px] font-semibold text-[#1b4b96]">
                  {m.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
