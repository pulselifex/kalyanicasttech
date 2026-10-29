import { SiteLink } from "./SiteLink";

const components = [
  {
    name: "Container Manufacturing (Shivlakha)",
    status: "🟢 Operational",
    color: "emerald" as const,
    copy: "Active fabrication line in the 220 m × 45 m workshop alongside Rewari Works.",
    to: "/manufacturing",
  },
  {
    name: "Gati Shakti Cargo Terminal (GCT)",
    status: "🟢 Operational",
    color: "emerald" as const,
    copy: "Commissioned Aug/Sept 2026 · Western Railway Terminal Code: KEGS / 08524078 (CC+8) via subsidiary KMT Engineering Pvt. Ltd. · 720 m (L) × 30 m (W) North Platform, 720 m (L) × 20 m (W) South Platform & dual broad-gauge rail sidings.",
    to: "/shivlakha-rail-logistics",
  },
  {
    name: "Railway Wagon Manufacturing",
    status: "🟡 RDSO Stage-I Approved · Target Readiness: Q4 FY 2026-27",
    color: "amber" as const,
    copy: "Secured RDSO Stage-I Concept Design Approval on 26 Oct 2026 for specialized wagons carrying ISO, domestic & dwarf containers; ~2,400 wagons/annum facility under development at Shivlakha.",
    to: "/shivlakha-rail-logistics",
  },
  {
    name: "Inland Container Depot (ICD — 30 Acres)",
    status: "🟡 CBIC Approved · Target Operational Q1 FY 2027-28",
    color: "amber" as const,
    copy: "CBIC Letter of Intent (LoI) issued on 10 September 2026 following IMC review. Active site execution on NA-approved layout (233,304 sq. m / 114-acre footprint) registered under Gujarat Logistics Policy 2021; target operational Q1 FY 2027-28.",
    to: "/shivlakha-rail-logistics",
  },
];

const statusColors = {
  emerald: {
    dot: "bg-emerald-500",
    badge: "border-emerald-600 bg-emerald-50 text-emerald-800 font-bold",
    badgeDark: "border-emerald-400 bg-emerald-500/20 text-emerald-300 font-bold",
  },
  amber: {
    dot: "bg-amber-500",
    badge: "border-amber-600 bg-amber-50 text-amber-800 font-bold",
    badgeDark: "border-amber-400 bg-amber-500/20 text-amber-300 font-bold",
  },
};

/** Shows each Shivlakha component separately with statutory status disclosures */
export function ShivlakhaStatus({ dark }: { dark?: boolean }) {
  return (
    <div className={`${dark ? "text-white" : "text-[#101820]"}`}>
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${dark ? "border-white/20" : "border-[#d9dfe6]"}`}
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Phased Operations & Development
          </span>
          <p
            className={`mt-2 font-mono text-xs uppercase tracking-wider ${dark ? "text-white/70" : "text-[#44505e]"}`}
          >
            Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat – 370145, India
          </p>
        </div>
      </div>

      <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {components.map((c, i) => {
          const colors = statusColors[c.color];
          return (
            <li key={c.name}>
              <SiteLink
                to={c.to}
                className={`flex h-full flex-col justify-between gap-4 rounded-lg border p-5 transition-all ${
                  dark
                    ? "border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10"
                    : "border-[#d9dfe6] bg-white hover:border-[#1b4b96] hover:shadow-sm"
                }`}
              >
                <div className="space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider opacity-60">
                    Component 0{i + 1}
                  </span>
                  <h4 className="font-display text-base font-bold leading-snug">{c.name}</h4>
                  <p
                    className={`text-xs leading-relaxed ${dark ? "text-white/70" : "text-[#44505e]"}`}
                  >
                    {c.copy}
                  </p>
                </div>
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${dark ? colors.badgeDark : colors.badge}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${colors.dot}`} />
                    {c.status}
                  </span>
                </div>
              </SiteLink>
            </li>
          );
        })}
      </ol>
      <p
        className={`mt-4 text-xs leading-relaxed ${dark ? "text-white/60" : "text-muted-foreground"}`}
      >
        Separate infrastructure components at different development stages. Having infrastructure
        operational does not mean every service is available for every cargo stream.
      </p>
    </div>
  );
}
