import logo from "@/assets/kalyani-cast-tech-logo.jpeg.asset.json";
import { navGroups, investorGroup } from "@/content/site";
import { SiteLink } from "./SiteLink";

export function SiteFooter() {
  return (
    <footer className="blueprint text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1.4fr_repeat(3,1fr)] lg:px-8">
        <div>
          <div className="inline-block bg-card p-2">
            <img src={logo.url} alt="Kalyani Cast Tech Ltd. logo" className="h-16 w-16 object-contain" />
          </div>
          <p className="mt-5 font-display text-xl font-semibold">Engineering Solutions for Cargo Movement</p>
          <p className="mt-3 max-w-sm text-sm text-primary-foreground/70">
            Container manufacturing, specialised cargo applications and an evolving rail and logistics platform.
          </p>
          <p className="mt-6 border border-primary-foreground/20 p-3 text-xs text-primary-foreground/70">
            Registered office and contact details: awaiting confirmation against current statutory records.
          </p>
        </div>
        {[navGroups.slice(0, 3), navGroups.slice(3), [investorGroup]].map((col, i) => (
          <div key={i} className="space-y-6">
            {col.map((g) => (
              <div key={g.to}>
                <SiteLink to={g.to} className="eyebrow text-signal hover:underline">{g.label}</SiteLink>
                <ul className="mt-3 space-y-2">
                  {g.children.slice(1).map((c) => (
                    <li key={c.to}>
                      <SiteLink to={c.to} className="text-sm text-primary-foreground/75 hover:text-primary-foreground">{c.label}</SiteLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 py-6 text-xs text-primary-foreground/60 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-8">
          <span>© {new Date().getFullYear()} Kalyani Cast Tech Limited. Review preview — not for publication.</span>
          <span className="flex flex-wrap gap-x-5 gap-y-3">
            <SiteLink to="/contact" className="hover:text-primary-foreground">Contact</SiteLink>
            <SiteLink to="/business-enquiry" className="hover:text-primary-foreground">Business Enquiry</SiteLink>
            <SiteLink to="/investors" className="hover:text-primary-foreground">Investor Relations</SiteLink>
          </span>
        </div>
      </div>
    </footer>
  );
}
