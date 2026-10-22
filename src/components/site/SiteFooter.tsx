import { navGroups, investorGroup } from "@/content/site";
import { SITE_CONFIG } from "@/content/site-config";
import { SiteLink } from "./SiteLink";
import { Youtube, Linkedin, MapPin, Phone, Mail, Building2, Globe } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0e2a55] text-white">
      {/* Main Footer Container */}
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Corporate Summary Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="inline-block rounded-md bg-white p-2 shadow-sm">
                <img
                  src="/assets/company/Kalyani Cast Tech Logo.jpeg"
                  alt="Kalyani Cast Tech Ltd. logo"
                  className="h-12 w-12 object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">{SITE_CONFIG.legalName}</p>
                <p className="font-display text-xs font-semibold text-[#5b8def]">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-xs leading-relaxed text-white/75">
              {SITE_CONFIG.supportingLine}
            </p>

            <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-mono">
              <span className="rounded bg-white/10 px-2.5 py-1 text-white/90">
                BSE SME: {SITE_CONFIG.bseCode}
              </span>
              <span className="rounded bg-white/10 px-2.5 py-1 text-white/90">
                CIN: {SITE_CONFIG.cin}
              </span>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-xs font-medium text-white/70">Follow us:</span>
              {SITE_CONFIG.socialLinks?.youtubeUrl && (
                <a
                  href={SITE_CONFIG.socialLinks.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-red-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label={SITE_CONFIG.socialLinks.youtubeLabel}
                  title={SITE_CONFIG.socialLinks.youtubeLabel}
                >
                  <Youtube className="h-4 w-4" />
                </a>
              )}
              {SITE_CONFIG.socialLinks?.linkedinUrl ? (
                <a
                  href={SITE_CONFIG.socialLinks.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label={SITE_CONFIG.socialLinks.linkedinLabel}
                  title={SITE_CONFIG.socialLinks.linkedinLabel}
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              ) : (
                <span
                  className="inline-flex h-8 w-8 cursor-help items-center justify-center rounded-full bg-white/5 text-white/40 hover:text-white/60"
                  aria-label="Kalyani Cast Tech on LinkedIn (Profile pending management URL)"
                  title="Kalyani Cast Tech on LinkedIn (Official profile pending management URL)"
                >
                  <Linkedin className="h-4 w-4" />
                </span>
              )}
            </div>
          </div>

          {/* Quick Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {/* Column 1 */}
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                Company &amp; Works
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <SiteLink to="/company" className="text-white/75 hover:text-white">
                    About Kalyani Cast Tech
                  </SiteLink>
                </li>
                <li>
                  <SiteLink to="/company/leadership" className="text-white/75 hover:text-white">
                    Board &amp; Leadership
                  </SiteLink>
                </li>
                <li>
                  <SiteLink to="/company/our-journey" className="text-white/75 hover:text-white">
                    Milestones &amp; Journey
                  </SiteLink>
                </li>
                <li>
                  <SiteLink to="/manufacturing" className="text-white/75 hover:text-white">
                    Rewari Plant Works
                  </SiteLink>
                </li>
                <li>
                  <SiteLink
                    to="/manufacturing/testing-quality"
                    className="text-white/75 hover:text-white"
                  >
                    Quality &amp; Testing Rig
                  </SiteLink>
                </li>
                <li>
                  <SiteLink
                    to="/manufacturing/facilities-locations"
                    className="text-white/75 hover:text-white"
                  >
                    Facilities &amp; Locations
                  </SiteLink>
                </li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                Containers &amp; Logistics
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <SiteLink to="/containers-solutions" className="text-white/75 hover:text-white">
                    All Container Models
                  </SiteLink>
                </li>
                <li>
                  <SiteLink
                    to="/containers-solutions/standard-containers"
                    className="text-white/75 hover:text-white"
                  >
                    Standard ISO Series
                  </SiteLink>
                </li>
                <li>
                  <SiteLink
                    to="/containers-solutions/specialised-containers"
                    className="text-white/75 hover:text-white"
                  >
                    Dwarf &amp; Coiltainers
                  </SiteLink>
                </li>
                <li>
                  <SiteLink
                    to="/containers-solutions/rail-parcel-vehicle"
                    className="text-white/75 hover:text-white"
                  >
                    CUBOID Parcel Boxes
                  </SiteLink>
                </li>
                <li>
                  <SiteLink
                    to="/shivlakha-rail-logistics"
                    className="text-white/75 hover:text-white"
                  >
                    Shivlakha Rail Platform
                  </SiteLink>
                </li>
                <li>
                  <SiteLink
                    to="/shivlakha-rail-logistics/gati-shakti-terminal"
                    className="text-white/75 hover:text-white"
                  >
                    Gati Shakti Terminal (GCT)
                  </SiteLink>
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                Governance &amp; Trust
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <SiteLink to="/investors" className="text-white/75 hover:text-white">
                    Investor Overview
                  </SiteLink>
                </li>
                <li>
                  <SiteLink
                    to="/investors/corporate-governance"
                    className="text-white/75 hover:text-white"
                  >
                    Committees &amp; Policies
                  </SiteLink>
                </li>
                <li>
                  <SiteLink
                    to="/investors/financial-information"
                    className="text-white/75 hover:text-white"
                  >
                    Financial Results
                  </SiteLink>
                </li>
                <li>
                  <SiteLink
                    to="/investors/stock-exchange-disclosures"
                    className="text-white/75 hover:text-white"
                  >
                    BSE Filings &amp; Reg 46
                  </SiteLink>
                </li>
                <li>
                  <SiteLink
                    to="/resources/quality-certifications"
                    className="text-white/75 hover:text-white"
                  >
                    Certifications &amp; Approvals
                  </SiteLink>
                </li>
                <li>
                  <SiteLink to="/contact" className="text-white/75 hover:text-white">
                    Contact &amp; Enquiry
                  </SiteLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 6 Official Address Blocks per Content Master §0 */}
        <div className="mt-14 border-t border-white/10 pt-10">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300 mb-6">
            Official Operating &amp; Registered Locations (6 Verified Address Blocks)
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* 1. Registered Office */}
            <div className="rounded-lg border border-white/15 bg-white/5 p-4 text-xs leading-relaxed text-white/80">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <Building2 className="h-4 w-4 shrink-0" />
                <span>1. Registered Office</span>
              </div>
              <p className="mt-2 text-white/95">{SITE_CONFIG.registeredOffice.address}</p>
              <p className="mt-2 text-white/70">
                <span className="text-white/90">Tel:</span> {SITE_CONFIG.registeredOffice.telephone}
              </p>
              <p className="text-white/70">
                <span className="text-white/90">Email:</span>{" "}
                <a
                  href={`mailto:${SITE_CONFIG.registeredOffice.email}`}
                  className="underline hover:text-white"
                >
                  {SITE_CONFIG.registeredOffice.email}
                </a>
              </p>
            </div>

            {/* 2. Rewari Manufacturing Works */}
            <div className="rounded-lg border border-white/15 bg-white/5 p-4 text-xs leading-relaxed text-white/80">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>2. Manufacturing Works (Rewari)</span>
              </div>
              <p className="mt-2 text-white/95">{SITE_CONFIG.manufacturingWorks.location}</p>
              <p className="mt-2 text-white/70">
                <span className="text-white/90">Tel:</span>{" "}
                {SITE_CONFIG.manufacturingWorks.telephone}
              </p>
              <p className="text-white/70">
                <span className="text-white/90">Facility:</span> 5 Acres &middot; Class A Foundry
                &amp; ISO 1496 Rig
              </p>
            </div>

            {/* 3. Shivlakha Site */}
            <div className="rounded-lg border border-white/15 bg-white/5 p-4 text-xs leading-relaxed text-white/80">
              <div className="flex items-center gap-2 font-bold text-emerald-400">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>3. Shivlakha Site (Kachchh)</span>
              </div>
              <p className="mt-2 text-white/95">{SITE_CONFIG.logisticsHub.location}</p>
              <p className="mt-2 text-white/70">
                <span className="text-white/90">Terminal:</span>{" "}
                <a
                  href={`mailto:${SITE_CONFIG.logisticsHub.emails[0]}`}
                  className="underline hover:text-white"
                >
                  {SITE_CONFIG.logisticsHub.emails[0]}
                </a>
              </p>
              <p className="text-white/70">
                <span className="text-white/90">Cargo:</span>{" "}
                <a
                  href={`mailto:${SITE_CONFIG.logisticsHub.emails[1]}`}
                  className="underline hover:text-white"
                >
                  {SITE_CONFIG.logisticsHub.emails[1]}
                </a>
              </p>
            </div>

            {/* 4. Kolkata Regional Office */}
            <div className="rounded-lg border border-white/15 bg-white/5 p-4 text-xs leading-relaxed text-white/80">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <Building2 className="h-4 w-4 shrink-0" />
                <span>4. Kolkata Regional Office</span>
              </div>
              <p className="mt-2 text-white/95">{SITE_CONFIG.regionalOffices?.kolkata}</p>
              <p className="mt-2 text-white/70">
                Regional commercial and eastern railway liaison representation.
              </p>
            </div>

            {/* 5. Canada Associate */}
            <div className="rounded-lg border border-white/15 bg-white/5 p-4 text-xs leading-relaxed text-white/80">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <Globe className="h-4 w-4 shrink-0" />
                <span>5. Canada Associate (Global)</span>
              </div>
              <p className="mt-2 text-white/95">{SITE_CONFIG.regionalOffices?.canadaAssociate}</p>
              <p className="mt-2 text-white/70">
                International business development and overseas marketing liaison.
              </p>
            </div>

            {/* 6. Investor Grievance & Compliance */}
            <div className="rounded-lg border border-white/15 bg-white/5 p-4 text-xs leading-relaxed text-white/80">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <Phone className="h-4 w-4 shrink-0" />
                <span>6. Investor Grievance Redressal</span>
              </div>
              <p className="mt-2 font-semibold text-white/95">
                {SITE_CONFIG.investorRelations.complianceOfficer}
              </p>
              <p className="text-white/80">{SITE_CONFIG.investorRelations.address}</p>
              <p className="mt-1 text-white/70">
                <span className="text-white/90">Tel:</span>{" "}
                {SITE_CONFIG.investorRelations.telephone} |{" "}
                <span className="text-white/90">Email:</span>{" "}
                <a
                  href={`mailto:${SITE_CONFIG.investorRelations.email}`}
                  className="underline hover:text-white"
                >
                  {SITE_CONFIG.investorRelations.email}
                </a>
              </p>
              <p className="text-[11px] text-white/60 mt-1">
                RTA: {SITE_CONFIG.registrarAndTransferAgent?.name} (Tel:{" "}
                {SITE_CONFIG.registrarAndTransferAgent?.telephone})
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/15 bg-[#0a1f3d]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-white/60 sm:flex-row lg:px-8">
          <span>
            &copy; {new Date().getFullYear()} Kalyani Cast Tech Limited. All rights reserved.
          </span>
          <span className="flex flex-wrap gap-x-6 gap-y-2">
            <SiteLink to="/contact" className="hover:text-white">
              Contact
            </SiteLink>
            <SiteLink to="/business-enquiry" className="hover:text-white">
              Business Enquiry
            </SiteLink>
            <SiteLink to="/investors" className="hover:text-white">
              Investor Relations
            </SiteLink>
            <SiteLink to="/resources/quality-certifications" className="hover:text-white">
              Certifications
            </SiteLink>
            <SiteLink to="/investors/corporate-governance" className="hover:text-white">
              Statutory Governance
            </SiteLink>
          </span>
        </div>
      </div>
    </footer>
  );
}
