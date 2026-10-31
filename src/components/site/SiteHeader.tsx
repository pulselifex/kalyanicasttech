import { useState } from "react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { mainNavItems } from "@/content/site";
import { SiteLink } from "./SiteLink";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SiteSearch } from "./SiteSearch";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-border bg-background print:static"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          e.currentTarget
            .querySelector<HTMLButtonElement>('[aria-controls="mobile-menu"]')
            ?.focus();
        }
      }}
    >
      {/* ── Bar 1: Slim Statutory Strip (desktop only) ── */}
      <div className="hidden border-b border-[#e2e8f0] bg-[#f8fafc] text-xs font-mono text-[#44505e] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-1.5 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#0e2a55]">Kalyani Cast Tech Limited</span>
            <span>&middot;</span>
            <span>CIN: L26990DL2012PLC242760</span>
            <span>&middot;</span>
            <span className="rounded bg-[#e2e8f0] px-1.5 py-0.5 text-[#1b4b96] font-bold">
              BSE SME: 544023
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-sans">
            <SiteLink to="/facilities" className="text-[#44505e] hover:text-[#1b4b96]">
              Rewari Works (Haryana)
            </SiteLink>
            <span className="text-gray-300">&middot;</span>
            <SiteLink
              to="/shivlakha-rail-logistics"
              className="text-[#44505e] hover:text-[#1b4b96]"
            >
              Shivlakha GCT (Kachchh, Gujarat)
            </SiteLink>
          </div>
        </div>
      </div>

      {/* ── Bar 2: Main Sticky Navigation ── */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 lg:px-8">
        {/* Left: Logo + Brand */}
        <SiteLink to="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src="/assets/company/Kalyani Cast Tech Logo.jpeg"
            alt="Kalyani Cast Tech Ltd. logo"
            className="h-10 w-10 shrink-0 object-contain"
          />
          <span className="font-display text-base font-bold leading-tight text-foreground sm:text-lg">
            Kalyani Cast Tech
          </span>
        </SiteLink>

        {/* Center: Primary page links (desktop - exact 8-item order) */}
        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {mainNavItems.map((g) =>
            !g.children || g.children.length === 0 ? (
              <SiteLink
                key={g.to}
                to={g.to}
                className="rounded-md px-2.5 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors whitespace-nowrap"
              >
                {g.label}
              </SiteLink>
            ) : (
              <DropdownMenu key={g.to}>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="h-auto rounded-md px-2.5 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-transparent whitespace-nowrap"
                  >
                    {g.label}
                    <ChevronDown className="ml-1 h-3.5 w-3.5 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="w-80 rounded-lg p-2 shadow-lg border border-border"
                >
                  <DropdownMenuItem
                    asChild
                    className="rounded-md px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#1b4b96] bg-[#f8fafc] border-b border-[#e2e8f0] mb-1"
                  >
                    <SiteLink to={g.to}>Manufacturing Overview &rarr;</SiteLink>
                  </DropdownMenuItem>
                  {g.children.map((c) => (
                    <DropdownMenuItem
                      key={c.to}
                      asChild
                      className="rounded-md px-3 py-2 text-sm font-medium cursor-pointer"
                    >
                      <SiteLink to={c.to}>{c.label}</SiteLink>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )
          )}
        </nav>

        {/* Right: Utilities + CTA */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <SiteSearch />
          <ThemeToggle />
          <Button
            asChild
            className="hidden h-10 rounded-md bg-[#1b4b96] px-5 text-sm font-semibold text-white shadow-sm hover:bg-[#143a75] sm:inline-flex"
          >
            <SiteLink to="/contact#enquiry-form">
              Send Business Enquiry <ArrowUpRight className="ml-1 h-4 w-4" />
            </SiteLink>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0 rounded-md xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* ── Mobile Drawer (accordion — all categories in exact order) ── */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border bg-background px-5 pb-6 xl:hidden"
        >
          {mainNavItems.map((g) =>
            !g.children || g.children.length === 0 ? (
              <SiteLink
                key={g.to}
                to={g.to}
                onClick={() => setOpen(false)}
                className="block border-b border-border py-4 font-display text-sm font-semibold text-foreground hover:text-primary"
              >
                {g.label}
              </SiteLink>
            ) : (
              <details key={g.to} className="border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-sm font-semibold text-foreground">
                  {g.label}
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </summary>
                <div className="pb-3 pl-3 space-y-1">
                  <SiteLink
                    to={g.to}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-sm font-bold text-[#1b4b96] hover:underline"
                  >
                    Manufacturing Overview &rarr;
                  </SiteLink>
                  {g.children.map((c) => (
                    <SiteLink
                      key={c.to}
                      to={c.to}
                      onClick={() => setOpen(false)}
                      className="block py-2 text-sm font-medium text-muted-foreground hover:text-primary"
                    >
                      {c.label}
                    </SiteLink>
                  ))}
                </div>
              </details>
            )
          )}
          <div className="pt-4">
            <Button
              asChild
              className="w-full rounded-md bg-[#1b4b96] py-3 text-sm font-semibold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/contact#enquiry-form" onClick={() => setOpen(false)}>
                Send Business Enquiry <ArrowUpRight className="ml-1 h-4 w-4" />
              </SiteLink>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
