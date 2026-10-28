import { useState } from "react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { navGroups, investorGroup } from "@/content/site";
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

  // 7 navigation categories per Content Master Section 0
  const contactGroup = {
    label: "Contact",
    to: "/contact",
    children: [
      { label: "Locations & Contact Directory", to: "/contact" },
      { label: "Commercial Enquiry Form", to: "/contact#enquiry-form" },
    ],
  };

  const desktopDropdownGroups = [...navGroups, investorGroup];
  const allNavCategories = [...navGroups, investorGroup, contactGroup];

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
      {/* Top Utility Bar — Content Master §0 */}
      <div className="hidden border-b border-[#e2e8f0] bg-[#f8fafc] text-[11px] font-mono text-[#44505e] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-1.5 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#0e2a55]">Kalyani Cast Tech Limited</span>
            <span>&middot;</span>
            <span>CIN: L26990DL2012PLC242760</span>
            <span>&middot;</span>
            <span className="rounded bg-[#e2e8f0] px-1.5 py-0.2 text-[#1b4b96] font-bold">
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
              Shivlakha Site (Kachchh, Gujarat)
            </SiteLink>
            <span className="text-gray-300">&middot;</span>
            <SiteLink to="/investor-relations" className="font-semibold text-[#1b4b96] hover:underline">
              Investor Relations &rarr;
            </SiteLink>
          </div>
        </div>
      </div>

      {/* Main Header / Brand Bar */}
      <div className="mx-auto grid min-h-20 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 lg:px-8">
        <SiteLink to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src="/assets/company/Kalyani Cast Tech Logo.jpeg"
            alt="Kalyani Cast Tech Ltd. logo"
            className="h-12 w-12 shrink-0 object-contain"
          />
          <span className="min-w-0 font-display text-sm font-bold leading-tight text-foreground sm:text-lg">
            Kalyani Cast Tech
            <span className="block font-sans text-xs font-medium text-muted-foreground">
              Limited &middot; BSE SME: 544023
            </span>
          </span>
        </SiteLink>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <SiteSearch />
          <ThemeToggle />
          <SiteLink
            to="/investor-relations"
            className="hidden items-center gap-1 text-sm font-semibold text-primary lg:inline-flex"
            onClick={() => setOpen(false)}
          >
            Investor Relations <ArrowUpRight className="h-4 w-4" />
          </SiteLink>
          <SiteLink
            to="/contact"
            className="hidden text-sm font-medium text-foreground lg:block hover:text-primary"
          >
            Contact
          </SiteLink>
          <Button
            asChild
            className="hidden h-10 rounded-md bg-[#1b4b96] px-4 font-semibold text-white shadow-sm hover:bg-[#143a75] sm:inline-flex"
          >
            <SiteLink to="/contact#enquiry-form">
              Business Enquiry <ArrowUpRight className="ml-1 h-4 w-4" />
            </SiteLink>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0 rounded-none xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* Main Navigation (7 items per Section 0) */}
      <div className="border-t border-border bg-white">
        <nav aria-label="Main" className="mx-auto hidden max-w-7xl items-center gap-6 px-8 xl:flex">
          {desktopDropdownGroups.map((g) => (
            <DropdownMenu key={g.to}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-auto rounded-none px-2 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-transparent"
                >
                  {g.label}
                  <ChevronDown className="ml-1 h-3.5 w-3.5 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-72 rounded-lg p-2 shadow-lg border border-border"
              >
                {g.children.map((c) => (
                  <DropdownMenuItem
                    key={c.to}
                    asChild
                    className="rounded-md px-3 py-2 text-xs font-medium cursor-pointer"
                  >
                    <SiteLink to={c.to}>{c.label}</SiteLink>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
          <SiteLink
            to="/contact"
            className="px-2 py-3 text-sm font-medium text-foreground hover:text-primary"
          >
            Contact
          </SiteLink>
        </nav>

        {/* Small screen quick bar */}
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 sm:hidden border-t border-border bg-slate-50">
          <SiteLink
            to="/investor-relations"
            className="text-xs font-semibold text-primary"
            onClick={() => setOpen(false)}
          >
            Investor Relations &rarr;
          </SiteLink>
          <SiteLink
            to="/contact#enquiry-form"
            className="text-xs font-semibold text-[#1b4b96]"
            onClick={() => setOpen(false)}
          >
            Send Enquiry &rarr;
          </SiteLink>
        </div>
      </div>

      {/* Mobile Drawer (375px responsive accordion - 7 categories per Section 0) */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-border bg-background px-5 pb-6 xl:hidden"
        >
          {allNavCategories.map((g) => (
            <details key={g.to} className="border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-sm font-semibold text-foreground">
                {g.label}
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </summary>
              <div className="pb-3 pl-3 space-y-1">
                {g.children.map((c) => (
                  <SiteLink
                    key={c.to}
                    to={c.to}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-xs font-medium text-muted-foreground hover:text-primary"
                  >
                    {c.label}
                  </SiteLink>
                ))}
              </div>
            </details>
          ))}
          <div className="pt-4">
            <Button
              asChild
              className="w-full rounded-md bg-[#1b4b96] py-3 text-sm font-semibold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/contact#enquiry-form" onClick={() => setOpen(false)}>
                Business Enquiry <ArrowUpRight className="ml-1 h-4 w-4" />
              </SiteLink>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
