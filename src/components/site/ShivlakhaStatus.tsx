import { SiteLink } from "./SiteLink";

const components = [
  { name: "Container and railway wagon manufacturing", status: "Status to be confirmed", to: "/manufacturing/facilities-locations", confirmed: false },
  { name: "Gati Shakti Cargo Terminal", status: "Status to be confirmed", to: "/shivlakha-rail-logistics/gati-shakti-cargo-terminal", confirmed: false },
  { name: "Inland container depot", status: "Under development", to: "/shivlakha-rail-logistics/inland-container-depot", confirmed: true },
];

/** Shows each Shivlakha component separately so none implies an end-to-end operational service. */
export function ShivlakhaStatus({ dark }: { dark?: boolean }) {
  return (
    <div className={dark ? "text-primary-foreground" : "text-foreground"}>
      <p className={`eyebrow ${dark ? "text-signal" : "text-primary"}`}>Village Shivlakha · Taluka Bachau · District Kachchh, Gujarat</p>
      <ol className="mt-5 grid gap-px md:grid-cols-3">
        {components.map((c, i) => (
          <li key={c.name}>
            <SiteLink
              to={c.to}
              className={`flex h-full flex-col justify-between gap-8 p-6 transition-colors ${dark ? "bg-primary-foreground/5 hover:bg-primary-foreground/10" : "border border-border bg-card hover:border-primary"}`}
            >
              <span className="eyebrow opacity-60">Component 0{i + 1}</span>
              <span className="font-display text-lg font-semibold leading-snug">{c.name}</span>
              <span className={`inline-flex w-fit items-center gap-2 px-2.5 py-1 text-xs font-semibold ${c.confirmed ? "bg-signal text-signal-foreground" : dark ? "border border-primary-foreground/30" : "border border-border text-muted-foreground"}`}>
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
                {c.status}
              </span>
            </SiteLink>
          </li>
        ))}
      </ol>
      <p className={`mt-4 text-xs ${dark ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
        Separate components at different stages. Not presented as a single operational end-to-end service.
      </p>
    </div>
  );
}
