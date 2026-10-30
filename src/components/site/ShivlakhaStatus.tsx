import { SiteLink } from "./SiteLink";

export interface ShivlakhaComponent {
  componentId: string;
  name: string;
  badge: string;
  color: "emerald" | "blue" | "amber";
  operator: string;
  tagline?: string;
  copy: string;
  to: string;
}

const components: ShivlakhaComponent[] = [
  {
    componentId: "01",
    name: "Container Manufacturing",
    badge: "Operational",
    color: "emerald",
    operator: "KMT Engineering Pvt. Ltd. (Wholly Owned Subsidiary)",
    tagline: "Expanding Manufacturing Capacity",
    copy: "Shivlakha currently has a stated container manufacturing capacity of 10,000 containers per year, with planned expansion to 25,000 containers per year by Q4 FY 2026–27.",
    to: "/manufacturing",
  },
  {
    componentId: "02",
    name: "Gati Shakti Cargo Terminal (GCT)",
    badge: "Operational",
    color: "emerald",
    operator: "KMT Engineering Pvt. Ltd. · Terminal Code: KEGS (08524078)",
    tagline: "Inaugurated on 15 September 2026",
    copy: "Inaugurated on 15 September 2026. 720 m × 30 m broad-gauge siding connecting directly to the Indian Railways mainline network.",
    to: "/shivlakha-rail-logistics",
  },
  {
    componentId: "03",
    name: "Railway Wagon Manufacturing",
    badge: "Under Development",
    color: "blue",
    operator: "Under Execution by KMT Engineering Pvt. Ltd.",
    tagline: "Target: Q4 FY 2026–27",
    copy: "Specialized freight wagon manufacturing facility under development with a management target of Q4 FY 2026–27.",
    to: "/products-applications#wagons",
  },
  {
    componentId: "04",
    name: "Inland Container Depot (ICD)",
    badge: "Under Development",
    color: "amber",
    operator: "Under Execution by KMT Engineering Pvt. Ltd.",
    tagline: "Target: Q1 FY 2027–28",
    copy: "Following the Inter-Ministerial Committee review on 25 August 2026, the Central Board of Indirect Taxes and Customs (CBIC), Ministry of Finance, issued a Letter of Intent for the proposed 30-acre ICD. The project is being developed against a management target of Q1 FY 2027–28, within the applicable statutory framework.",
    to: "/shivlakha-rail-logistics",
  },
];

const statusStyles = {
  emerald: {
    dot: "bg-emerald-500",
    badge: "border-emerald-600 bg-emerald-50 text-emerald-800",
    badgeDark: "border-emerald-400 bg-emerald-500/20 text-emerald-300",
    borderHover: "hover:border-emerald-500",
  },
  blue: {
    dot: "bg-blue-500",
    badge: "border-blue-600 bg-blue-50 text-blue-800",
    badgeDark: "border-blue-400 bg-blue-500/20 text-blue-300",
    borderHover: "hover:border-blue-500",
  },
  amber: {
    dot: "bg-amber-600",
    badge: "border-amber-600 bg-amber-50 text-amber-900",
    badgeDark: "border-amber-400 bg-amber-500/20 text-amber-300",
    borderHover: "hover:border-amber-500",
  },
};

/** Shows each Shivlakha component separately with statutory status disclosures and concise descriptions */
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
            Shivlakha Integrated Rail &amp; Logistics Hub · Shivlakha (Gujarat)
          </span>
          <p
            className={`mt-2 font-mono text-xs uppercase tracking-wider ${
              dark ? "text-white/70" : "text-[#44505e]"
            }`}
          >
            Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat – 370145 · KMT Engineering Pvt. Ltd. (Wholly Owned Subsidiary)
          </p>
        </div>
      </div>

      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {components.map((item) => {
          const style = statusStyles[item.color];
          return (
            <li key={item.name} className="flex">
              <SiteLink
                to={item.to}
                className={`group flex h-full w-full flex-col justify-between rounded-xl border p-4.5 transition-all duration-200 shadow-2xs hover:shadow-md ${
                  dark
                    ? `border-white/15 bg-white/5 hover:bg-white/10 ${style.borderHover}`
                    : `border-[#d9dfe6] bg-white hover:border-[#1b4b96] hover:shadow-slate-200`
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-60">
                      {item.componentId}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-bold leading-tight ${
                        dark ? style.badgeDark : style.badge
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full shrink-0 ${style.dot} ${
                          item.color === "emerald" ? "animate-pulse" : ""
                        }`}
                      />
                      <span>{item.badge}</span>
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold leading-snug tracking-tight text-inherit group-hover:text-[#1b4b96] transition-colors">
                    {item.name}
                  </h3>

                  {item.tagline && (
                    <p className="font-mono text-[11px] font-semibold text-[#1b4b96]">
                      {item.tagline}
                    </p>
                  )}

                  <p className={`text-xs leading-relaxed ${dark ? "text-white/75" : "text-[#44505e]"}`}>
                    {item.copy}
                  </p>
                </div>

                <div
                  className={`mt-3.5 pt-2.5 border-t flex items-center justify-between text-xs font-bold transition-colors ${
                    dark
                      ? "border-white/10 text-amber-300 group-hover:text-white"
                      : "border-slate-100 text-[#1b4b96] group-hover:text-[#0e2a55]"
                  }`}
                >
                  <span>Explore Component Details</span>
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
        Operational terminal infrastructure does not confirm availability of every commercial service for every cargo stream. Specific freight movements are evaluated individually.
      </p>
    </div>
  );
}
