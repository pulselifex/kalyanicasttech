import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "@/assets/kalyani-cast-tech-logo.jpeg.asset.json";
import { navGroups, investorGroup } from "@/content/site";
import { SiteLink } from "./SiteLink";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-6 px-5 lg:px-8">
        <SiteLink to="/" className="flex shrink-0 items-center gap-3">
          <img src={logo.url} alt="Kalyani Cast Tech Ltd. logo" className="h-12 w-12 object-contain" />
          <span className="hidden font-display text-sm font-bold uppercase leading-tight tracking-wide text-foreground sm:block xl:hidden 2xl:block">
            Kalyani Cast Tech
            <span className="block font-sans text-[0.65rem] font-medium tracking-[0.2em] text-muted-foreground">
              Limited
            </span>
          </span>
        </SiteLink>

        <nav aria-label="Main" className="ml-auto hidden items-center xl:flex">
          {navGroups.map((g) => (
            <div key={g.to} className="group relative">
              <SiteLink
                to={g.to}
                className="flex items-center gap-1 whitespace-nowrap px-2.5 py-7 text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                {g.label}
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </SiteLink>
              <div className="invisible absolute left-0 top-full w-72 border border-border bg-popover p-2 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                {g.children.map((c) => (
                  <SiteLink
                    key={c.to}
                    to={c.to}
                    className="block px-3 py-2 text-sm text-popover-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    {c.label}
                  </SiteLink>
                ))}
              </div>
            </div>
          ))}
          <SiteLink
            to="/investors"
            className="ml-2 whitespace-nowrap border-l border-border px-4 py-2 text-sm font-semibold text-primary hover:underline"
          >
            Investor Relations
          </SiteLink>
          <SiteLink to="/contact" className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary">
            Contact
          </SiteLink>
        </nav>

        <Button asChild className="ml-auto hidden rounded-none xl:ml-2 md:inline-flex">
          <SiteLink to="/business-enquiry">Business Enquiry</SiteLink>
        </Button>
        <button
          type="button"
          className="ml-auto p-2 text-foreground md:ml-0 xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-border bg-background px-5 pb-8 xl:hidden">
          <SiteLink to="/investors" onClick={() => setOpen(false)} className="mt-4 block bg-accent px-4 py-3 font-semibold text-accent-foreground">
            Investor Relations
          </SiteLink>
          {[...navGroups, investorGroup].map((g) => (
            <details key={g.to} className="border-b border-border">
              <summary className="cursor-pointer list-none py-4 font-display font-semibold text-foreground">{g.label}</summary>
              <div className="pb-3">
                {g.children.map((c) => (
                  <SiteLink key={c.to} to={c.to} onClick={() => setOpen(false)} className="block py-2 pl-3 text-sm text-muted-foreground hover:text-primary">
                    {c.label}
                  </SiteLink>
                ))}
              </div>
            </details>
          ))}
          <SiteLink to="/contact" onClick={() => setOpen(false)} className="block border-b border-border py-4 font-display font-semibold text-foreground">
            Contact
          </SiteLink>
          <Button asChild className="mt-6 w-full rounded-none">
            <SiteLink to="/business-enquiry" onClick={() => setOpen(false)}>Submit a Business Enquiry</SiteLink>
          </Button>
        </nav>
      )}
    </header>
  );
}
