import { useState } from "react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import logo from "@/assets/kalyani-cast-tech-logo.jpeg.asset.json";
import { navGroups, investorGroup } from "@/content/site";
import { SiteLink } from "./SiteLink";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { SiteSearch } from "./SiteSearch";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background" onKeyDown={(e) => { if (e.key === "Escape") { setOpen(false); e.currentTarget.querySelector<HTMLButtonElement>('[aria-controls="mobile-menu"]')?.focus(); } }}>
      <div className="mx-auto grid min-h-20 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 lg:px-8">
        <SiteLink to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="Kalyani Cast Tech Ltd. logo" className="h-12 w-12 shrink-0 object-contain" />
          <span className="min-w-0 font-display text-sm font-bold leading-tight text-foreground sm:text-lg">
            Kalyani Cast Tech<span className="block font-sans text-xs font-medium text-muted-foreground">Limited</span>
          </span>
        </SiteLink>
        <div className="flex shrink-0 items-center gap-1 sm:gap-4">
          <SiteSearch />
          <SiteLink to="/investors" className="hidden items-center gap-2 text-sm font-semibold text-primary sm:inline-flex" onClick={() => setOpen(false)}>Investor Relations <ArrowUpRight className="h-4 w-4" /></SiteLink>
          <SiteLink to="/contact" className="hidden text-sm font-medium text-foreground lg:block">Contact</SiteLink>
          <Button asChild className="hidden h-10 rounded-none sm:inline-flex"><SiteLink to="/business-enquiry">Business Enquiry <ArrowUpRight /></SiteLink></Button>
          <Button type="button" variant="ghost" size="icon" className="shrink-0 rounded-none xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
        </div>
      </div>
      <div className="border-t border-border">
        <nav aria-label="Main" className="mx-auto hidden max-w-7xl items-center gap-8 px-8 xl:flex">
          {navGroups.map((g) => (
            <DropdownMenu key={g.to}>
              <DropdownMenuTrigger asChild><Button variant="ghost" className="h-auto rounded-none px-0 py-3 text-sm font-medium">{g.label}<ChevronDown className="h-3.5 w-3.5 text-muted-foreground" /></Button></DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72 rounded-none p-2">
                {g.children.map((c) => <DropdownMenuItem key={c.to} asChild className="rounded-none px-3 py-3"><SiteLink to={c.to}>{c.label}</SiteLink></DropdownMenuItem>)}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
        </nav>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:hidden">
          <SiteLink to="/investors" className="text-xs font-semibold text-primary" onClick={() => setOpen(false)}>Investor Relations ↗</SiteLink>
          <SiteLink to="/business-enquiry" className="text-xs font-semibold text-foreground" onClick={() => setOpen(false)}>Business Enquiry ↗</SiteLink>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-border bg-background px-5 pb-6 xl:hidden">
          {[...navGroups, investorGroup].map((g) => (
            <details key={g.to} className="border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-sm font-semibold text-foreground">{g.label}<ChevronDown className="h-4 w-4" /></summary>
              <div className="pb-3">{g.children.map((c) => <SiteLink key={c.to} to={c.to} onClick={() => setOpen(false)} className="block py-3 pl-3 text-sm text-muted-foreground hover:text-primary">{c.label}</SiteLink>)}</div>
            </details>
          ))}
          <SiteLink to="/contact" onClick={() => setOpen(false)} className="block py-4 text-sm font-semibold text-foreground">Contact</SiteLink>
          <Button asChild className="w-full rounded-none"><SiteLink to="/business-enquiry" onClick={() => setOpen(false)}>Submit a Business Enquiry <ArrowUpRight /></SiteLink></Button>
        </nav>
      )}
    </header>
  );
}
