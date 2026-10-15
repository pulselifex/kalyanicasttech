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
      <ol className={`mt-5 grid border-t md:grid-cols-3 ${dark ? "border-primary-foreground/25" : "border-border"}`}>
        {components.map((c, i) => (
          <li key={c.name}>
            <SiteLink
              to={c.to}
              className={`flex h-full flex-col justify-between gap-5 border-b py-6 pr-6 md:border-b-0 md:border-r md:pl-6 ${dark ? "border-primary-foreground/25 hover:bg-primary-foreground/5" : "border-border hover:bg-muted"}`}
            >
              <span className="eyebrow opacity-60">Component 0{i + 1}</span>
              <span className="font-display text-lg font-semibold leading-snug">{c.name}</span>
              <span className={`inline-flex w-fit items-center gap-2 px-2.5 py-1 text-xs font-semibold ${c.confirmed ? "bg-signal text-signal-foreground" : dark ? "border border-primary-foreground/30" : "border border-border text-muted-foreground"}`}>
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
