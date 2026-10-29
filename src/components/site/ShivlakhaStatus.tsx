import { SiteLink } from "./SiteLink";

export interface ShivlakhaNode {
  nodeId: string;
  name: string;
  badge: string;
  color: "emerald" | "blue" | "amber";
  specs: string;
  copy: string;
  to: string;
}

const nodes: ShivlakhaNode[] = [
  {
    nodeId: "Node 01",
    name: "Gati Shakti Cargo Terminal (GCT)",
    badge: "Operational · Inaugurated 15 Sept 2026",
    color: "emerald",
    specs: "720m × 30m BG Siding · Code KEGS (08524078) · CC+8 Capacity",
    copy: "Western Railway siding commissioned via subsidiary KMT Engineering Pvt. Ltd. First commercial rake officially inaugurated on 15 September 2026 by Hon'ble Minister of Railways Shri Ashwini Vaishnaw.",
    to: "/shivlakha-rail-logistics",
  },
  {
    nodeId: "Node 02",
    name: "Container Manufacturing Plant",
    badge: "Operational",
    color: "emerald",
    specs: "~10,000 TEUs/Annum Capacity · Special & ISO Containers",
    copy: "Active fabrication in 220 m × 45 m covered workshop and 60-acre master plan envelope for standard dry, dwarf, coil, and bulk salt containers.",
    to: "/manufacturing",
  },
  {
    nodeId: "Node 03",
    name: "Railway Wagon Manufacturing",
    badge: "RDSO Stage-I Approved (26 Oct 2026)",
    color: "blue",
    specs: "~2,400 Wagons/Annum Planned Capacity · Container & Special Freight Wagons",
    copy: "Secured RDSO Stage-I Concept Design Approval for specialized rolling stock to carry ISO, domestic, and dwarf containers. ~2,400 wagons/annum facility under execution.",
    to: "/products-applications#wagons",
  },
  {
    nodeId: "Node 04",
    name: "Inland Container Depot (ICD)",
    badge: "CBIC LoI Issued 10 Sept 2026 · Target Q1 FY 2027-28",
    color: "amber",
    specs: "EXIM Customs Clearance · LDB & RFID Gate Integration",
    copy: "30-acre customs bonded area on NA-approved layout (233,304 sq. m / 114-acre footprint) registered under Gujarat Logistics Policy 2021 following IMC approval.",
    to: "/shivlakha-rail-logistics",
  },
];

const statusStyles = {
  emerald: {
    dot: "bg-emerald-500",
    badge: "border-emerald-600 bg-emerald-50 text-emerald-800",
    badgeDark: "border-emerald-400 bg-emerald-500/20 text-emerald-300",
    specBox: "border-emerald-200 bg-emerald-50/70 text-emerald-950",
    specBoxDark: "border-emerald-500/30 bg-emerald-950/40 text-emerald-200",
    specLabel: "text-emerald-800",
    specLabelDark: "text-emerald-300",
    borderHover: "hover:border-emerald-500",
  },
  blue: {
    dot: "bg-blue-500",
    badge: "border-blue-600 bg-blue-50 text-blue-800",
    badgeDark: "border-blue-400 bg-blue-500/20 text-blue-300",
    specBox: "border-blue-200 bg-blue-50/70 text-blue-950",
    specBoxDark: "border-blue-500/30 bg-blue-950/40 text-blue-200",
    specLabel: "text-blue-800",
    specLabelDark: "text-blue-300",
    borderHover: "hover:border-blue-500",
  },
  amber: {
    dot: "bg-amber-600",
    badge: "border-amber-600 bg-amber-50 text-amber-900",
    badgeDark: "border-amber-400 bg-amber-500/20 text-amber-300",
    specBox: "border-amber-200 bg-amber-50/70 text-amber-950",
    specBoxDark: "border-amber-500/30 bg-amber-950/40 text-amber-200",
    specLabel: "text-amber-800",
    specLabelDark: "text-amber-300",
    borderHover: "hover:border-amber-500",
  },
};

/** Shows each Shivlakha component separately with statutory status disclosures and engineering specs */
export function ShivlakhaStatus({ dark }: { dark?: boolean }) {
  return (
    <div className={`${dark ? "text-white" : "text-[#101820]"}`}>
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${
          dark ? "border-white/20" : "border-[#d9dfe6]"
        }`}
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            4-Node Integrated Logistics &amp; Manufacturing Complex
          </span>
          <p
            className={`mt-2 font-mono text-xs uppercase tracking-wider ${
              dark ? "text-white/70" : "text-[#44505e]"
            }`}
          >
            Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat – 370145, India
          </p>
        </div>
      </div>

      <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node) => {
          const style = statusStyles[node.color];
          return (
            <li key={node.name} className="flex">
              <SiteLink
                to={node.to}
                className={`group flex h-full w-full flex-col justify-between rounded-xl border p-5 transition-all duration-200 shadow-xs hover:shadow-md ${
                  dark
                    ? `border-white/15 bg-white/5 hover:bg-white/10 ${style.borderHover}`
                    : `border-[#d9dfe6] bg-white hover:border-[#1b4b96] hover:shadow-slate-200`
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider opacity-60">
                      {node.nodeId}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold leading-tight ${
                        dark ? style.badgeDark : style.badge
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full shrink-0 ${style.dot} ${
                          node.color === "emerald" ? "animate-pulse" : ""
                        }`}
                      />
                      <span>{node.badge}</span>
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-inherit group-hover:text-[#1b4b96] transition-colors">
                    {node.name}
                  </h3>

                  {/* Spec Box */}
                  <div
                    className={`rounded-md border p-2.5 font-mono text-xs leading-relaxed ${
                      dark ? style.specBoxDark : style.specBox
                    }`}
                  >
                    <span
                      className={`block font-sans text-[10px] font-bold uppercase tracking-wider mb-1 ${
                        dark ? style.specLabelDark : style.specLabel
                      }`}
                    >
                      Core Specifications
                    </span>
                    <p className="font-semibold [font-variant-numeric:tabular-nums]">
                      {node.specs}
                    </p>
                  </div>

                  <p className={`text-sm leading-relaxed ${dark ? "text-white/75" : "text-[#44505e]"}`}>
                    {node.copy}
                  </p>
                </div>

                <div
                  className={`mt-4 pt-3 border-t flex items-center justify-between text-xs font-bold transition-colors ${
                    dark
                      ? "border-white/10 text-amber-300 group-hover:text-white"
                      : "border-slate-100 text-[#1b4b96] group-hover:text-[#0e2a55]"
                  }`}
                >
                  <span>Explore Node Details</span>
                  <span className="transform transition-transform group-hover:translate-x-1">&rarr;</span>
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
