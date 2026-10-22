import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  Building2,
  FileText,
  Users,
  Award,
  Download,
  Phone,
  Mail,
  Scale,
  Calendar,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Landmark,
} from "lucide-react";

export const Route = createFileRoute("/investors/")({
  head: () => pageHead("/investors"),
  component: InvestorRelationsPage,
});

const committees = [
  {
    name: "Audit Committee",
    chairperson: "Mr. Sanjeev Negi, Independent Director",
    members: [
      "Mr. Kumar Sharat Chandra, Independent Director",
      "Mr. Naresh Kumar, Managing Director",
    ],
    mandate:
      "Oversees financial reporting, internal controls, statutory and internal audit processes.",
  },
  {
    name: "Stakeholders Relationship Committee",
    chairperson: "Mr. Kumar Sharat Chandra, Independent Director",
    members: [
      "Mr. Sanjeev Negi, Independent Director",
      "Mrs. Jayashree Kumar, Whole-Time Director",
    ],
    mandate:
      "Addresses shareholder grievances, transfer/transmission of shares, and stakeholder services.",
  },
  {
    name: "Nomination & Remuneration Committee",
    chairperson: "Mr. Sanjeev Negi, Independent Director",
    members: [
      "Mr. Kumar Sharat Chandra, Independent Director",
      "Mr. Devender Kumar Yadav, Non-Executive Director",
    ],
    mandate:
      "Formulates criteria for determining qualifications, positive attributes and director remuneration.",
  },
  {
    name: "Corporate Social Responsibility (CSR) Committee",
    chairperson: "Mr. Sanjeev Negi, Independent Director",
    members: ["Mr. Naresh Kumar, Managing Director", "Mrs. Jayashree Kumar, Whole-Time Director"],
    mandate:
      "Formulates and monitors the Corporate Social Responsibility policy and community expenditure.",
  },
  {
    name: "Internal Complaints Committee (POSH)",
    chairperson: "Mrs. Jayashree Kumar, Whole-Time Director",
    members: [
      "Mrs. Sangita Sinha, External Member",
      "Mr. Devender Kumar Yadav, Non-Executive Director",
      "Mr. Amit Kumar, Chief Financial Officer",
    ],
    mandate: "Ensures prevention and redressal of workplace harassment per the POSH Act, 2013.",
  },
];

const filingCategories = [
  {
    num: "1",
    name: "Financial Results",
    desc: "Audited annual accounts, limited review reports and quarterly financial disclosures.",
    items: [
      "Audited Financial Results for FY 2023-24",
      "Audited Financial Results for FY 2024-25",
      "Half-Yearly Financial Results for FY 2025-26",
      "Statutory Auditors' Report by M/s Goel Mintri & Associates",
    ],
    link: "/investors/financial-information",
  },
  {
    num: "2",
    name: "Annual Reports & Returns",
    desc: "Comprehensive annual reports, directors' reports and Form MGT-7 statutory returns.",
    items: [
      "12th Annual General Meeting Report",
      "13th Annual General Meeting Report",
      "Annual Return Form MGT-7",
      "Secretarial Audit Report by M/s Ankur Singh & Associates",
    ],
    link: "/investors/financial-information",
  },
  {
    num: "3",
    name: "Board Meetings & Publications",
    desc: "Prior intimations, board meeting outcomes, and statutory newspaper advertisements.",
    items: [
      "Prior Intimations of Board Meetings",
      "Board Meeting Outcomes under Regulation 30",
      "Newspaper Publication Notices (English & Hindi)",
      "Trading Window Closure Intimations",
    ],
    link: "/investors/meetings-presentations",
  },
  {
    num: "4",
    name: "Shareholding & Capital Audit",
    desc: "Quarterly shareholding patterns under Reg 31 and reconciliation of share capital audit.",
    items: [
      "Shareholding Pattern - March 2024",
      "Shareholding Pattern - September 2024",
      "Regulation 76 Share Capital Audit Reports",
      "Regulation 74(5) DP Confirmation Certificates",
    ],
    link: "/investors/shareholder-information",
  },
  {
    num: "5",
    name: "Meetings & Corporate Actions",
    desc: "AGM notices, scrutinizer reports, voting results, and preferential allotment filings.",
    items: [
      "Notice of Annual General Meeting",
      "Scrutinizer's Report on Remote E-Voting",
      "Voting Results under Regulation 44",
      "Corporate Action Intimations",
    ],
    link: "/investors/ipo-corporate-actions",
  },
  {
    num: "6",
    name: "Investor Meets & Presentations",
    desc: "Corporate investor presentations, earnings call transcripts, and analyst briefings.",
    items: [
      "Investor Corporate Presentation",
      "Earnings Conference Call Audio & Transcripts",
      "Investor Grievance Reports under Reg 13(3)",
    ],
    link: "/investors/meetings-presentations",
  },
  {
    num: "7",
    name: "Offer Documents & Charter",
    desc: "Prospectus, Articles of Association, and constitutional corporate instruments.",
    items: [
      "Prospectus / Red Herring Prospectus (BSE SME)",
      "Draft Red Herring Prospectus (DRHP)",
      "Articles of Association (AOA) & MOA",
    ],
    link: "/investors/ipo-corporate-actions",
  },
  {
    num: "8",
    name: "Governance Policies (19 Policies)",
    desc: "Mandatory corporate governance codes and SEBI LODR statutory compliance charters.",
    items: [
      "Code of Conduct for Directors & Senior Management",
      "Policy on Materiality of Related Party Transactions",
      "Whistle Blower Policy & Vigil Mechanism",
      "Policy for Determination of Material Events",
    ],
    link: "/investors/corporate-governance",
  },
];

const governancePolicies = [
  "Code of Conduct for Board of Directors and Senior Management",
  "Code of Conduct for Prevention of Insider Trading (PIT)",
  "Policy on Determination of Materiality for Disclosure of Events",
  "Policy on Materiality of Related Party Transactions & Dealing with RPTs",
  "Whistle Blower Policy and Vigil Mechanism",
  "Nomination and Remuneration Policy for Directors and KMP",
  "Corporate Social Responsibility (CSR) Policy",
  "Policy on Preservation of Documents and Archival Policy",
  "Policy for Determining Material Subsidiaries",
  "Board Diversity Policy",
  "Familiarisation Programme for Independent Directors",
  "Terms and Conditions of Appointment of Independent Directors",
  "Criteria for Making Payments to Non-Executive Directors",
  "Internal Complaints Committee (POSH) Charter",
  "Dividend Distribution Policy",
  "Risk Management Policy & Assessment Framework",
  "Policy on Identification of Material Litigation and Outstanding Dues",
  "Code of Practices and Procedures for Fair Disclosure of UPSI",
  "Investor Grievance Redressal Mechanism Policy",
];

export function InvestorRelationsPage() {
  const [activeTab, setActiveTab] = useState<string>("filings");

  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-24">
      {/* ============================================================ */}
      {/* Hero Banner                                                  */}
      {/* ============================================================ */}
      <div className="relative overflow-hidden bg-[#0e2a55] px-5 py-16 text-white sm:py-20 lg:px-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative mx-auto max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-2 text-xs font-mono text-white/70"
          >
            <SiteLink to="/" className="hover:text-amber-300">
              Home
            </SiteLink>
            <span>/</span>
            <span className="text-amber-300">Investor Relations</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            BSE SME: 544023 &middot; CIN: L26990DL2012PLC242760
          </div>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Investor Relations
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            Official financial documents, stock-exchange disclosures, corporate governance policies,
            committee charters and statutory shareholder contacts.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <a href="#committees">
                Board Committees <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
            >
              <a href="#filings-register">SEBI Reg 46 Disclosures</a>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* ============================================================ */}
        {/* Corporate Listing Card & Contacts Side-by-Side               */}
        {/* ============================================================ */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Corporate Details */}
          <div className="rounded-xl border border-[#d9dfe6] bg-white p-7 shadow-sm lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
              <Landmark className="h-4 w-4" />
              Corporate Identity &amp; Statutory Auditors
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#101820]">
              Kalyani Cast Tech Limited
            </h2>
            <p className="mt-1 text-xs text-[#44505e]">
              Listed on BSE SME Platform (Scrip Code: 544023)
            </p>

            <div className="mt-6 space-y-3 divide-y divide-[#f1f4f8] text-xs">
              <div className="flex justify-between py-2">
                <span className="font-semibold text-[#101820]">CIN:</span>
                <span className="font-mono text-[#44505e]">L26990DL2012PLC242760</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-semibold text-[#101820]">BSE SME Scrip Code:</span>
                <span className="font-mono font-bold text-[#1b4b96]">544023</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-semibold text-[#101820]">Registered Office:</span>
                <span className="max-w-xs text-right text-[#44505e]">
                  B-144, 2nd Floor, DDA Shed, Okhla Phase-1, New Delhi – 110020
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-semibold text-[#101820]">Statutory Auditors:</span>
                <span className="text-[#44505e]">M/s Goel Mintri &amp; Associates</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-semibold text-[#101820]">Secretarial Auditors:</span>
                <span className="text-[#44505e]">
                  M/s Ankur Singh &amp; Associates (Company Secretaries)
                </span>
              </div>
            </div>
          </div>

          {/* Investor Grievance & RTA */}
          <div className="rounded-xl border border-[#d9dfe6] bg-white p-7 shadow-sm lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                <ShieldCheck className="h-4 w-4" />
                Shareholder Redressal &amp; RTA Desk
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#101820]">
                Investor Contact Channels
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 text-xs">
                {/* Compliance Officer */}
                <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-4">
                  <span className="font-bold text-[#0e2a55] block">
                    Company Secretary &amp; Compliance Officer
                  </span>
                  <p className="mt-1 font-semibold text-[#101820]">Mr. Pankaj Kumar</p>
                  <p className="mt-1 text-[#44505e]">
                    PT – 62/9, Ground Floor, Kalkaji Extension, New Delhi – 110019
                  </p>
                  <p className="mt-2 text-[#44505e]">
                    Tel: <span className="font-mono">+91-9711735302 / +91-8816984205</span>
                  </p>
                  <p className="mt-1">
                    Email:{" "}
                    <a
                      href="mailto:cs@kalyanicasttech.com"
                      className="font-semibold text-[#1b4b96] underline hover:text-[#0e2a55]"
                    >
                      cs@kalyanicasttech.com
                    </a>
                  </p>
                </div>

                {/* RTA */}
                <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-4">
                  <span className="font-bold text-[#0e2a55] block">
                    Registrar &amp; Transfer Agent (RTA)
                  </span>
                  <p className="mt-1 font-semibold text-[#101820]">Bigshare Services Pvt. Ltd.</p>
                  <p className="mt-0.5 text-[11px] font-mono text-[#1b4b96]">
                    SEBI Reg: INR000001385
                  </p>
                  <p className="mt-1 text-[#44505e]">
                    Pinnacle Business Park, Mahakali Caves Road, Andheri (E), Mumbai – 400093
                  </p>
                  <p className="mt-2 text-[#44505e]">
                    Tel: <span className="font-mono">+91-22-6263-8200</span>
                  </p>
                  <p className="mt-1">
                    Email:{" "}
                    <a
                      href="mailto:info@bigshareonline.com"
                      className="font-semibold text-[#1b4b96] underline hover:text-[#0e2a55]"
                    >
                      info@bigshareonline.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 border-t border-[#f1f4f8] pt-3 text-[11px] text-[#44505e]">
              Grievance lodging is also available on SEBI SCORES portal (
              <a
                href="https://scores.gov.in"
                target="_blank"
                rel="noreferrer"
                className="underline text-[#1b4b96]"
              >
                scores.gov.in
              </a>
              ).
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 5 Board Committee Tables (#committees)                       */}
        {/* ============================================================ */}
        <div id="committees" className="mt-16 scroll-mt-28">
          <div className="mb-8">
            <p className="eyebrow text-[#1b4b96]">Section 10.3 &middot; Board Committee Charters</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              Statutory Board Committees
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Committees established under the Companies Act, 2013 and SEBI (Listing Obligations and
              Disclosure Requirements) Regulations, 2015.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {committees.map((c, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-white p-6 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1b4b96] font-mono text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#101820]">{c.name}</h3>
                  </div>

                  <div className="mt-4 rounded-lg bg-[#f8fafc] border border-[#e2e8f0] p-3 text-xs">
                    <span className="font-semibold text-amber-800 block text-[11px] uppercase tracking-wide">
                      Chairperson
                    </span>
                    <p className="mt-1 font-bold text-[#101820]">{c.chairperson}</p>
                  </div>

                  <div className="mt-4 text-xs">
                    <span className="font-semibold text-[#44505e] block mb-1.5">
                      Committee Members:
                    </span>
                    <ul className="space-y-1.5 text-[#101820]">
                      {c.members.map((m, mIdx) => (
                        <li key={mIdx} className="flex items-start gap-1.5">
                          <span className="text-[#1b4b96] font-bold">&bull;</span>
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#f1f4f8] pt-3 text-[11px] leading-relaxed text-[#44505e]">
                  {c.mandate}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 8-Category SEBI LODR Regulation 46 Register (#filings-register) */}
        {/* ============================================================ */}
        <div id="filings-register" className="mt-20 scroll-mt-28">
          <div className="mb-8">
            <p className="eyebrow text-[#1b4b96]">
              Section 10.4 &middot; Regulation 46 Disclosure Register
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              8-Category Statutory Filing Directory
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Statutory records arranged under Regulation 46 of SEBI (LODR) Regulations, 2015. All
              disclosures map directly to authoritative filings submitted to the Bombay Stock
              Exchange.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filingCategories.map((cat) => (
              <div
                key={cat.num}
                className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-white p-5 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#1b4b96]">
                      Cat 0{cat.num}
                    </span>
                    <FileText className="h-4 w-4 text-[#44505e]" />
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-[#101820]">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#44505e] leading-relaxed">{cat.desc}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#f1f4f8] pt-3 text-[11px] text-[#44505e]">
                    {cat.items.map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-1">
                        <span className="text-[#1b4b96]">&rsaquo;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[#d9dfe6] pt-3">
                  <SiteLink
                    to={cat.link}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b4b96] hover:underline"
                  >
                    View Category Documents &rarr;
                  </SiteLink>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 19 Governance Policies Directory                             */}
        {/* ============================================================ */}
        <div className="mt-16 rounded-xl border border-[#d9dfe6] bg-white p-8 shadow-sm">
          <div className="border-b border-[#d9dfe6] pb-5">
            <p className="eyebrow text-[#1b4b96]">Corporate Policies &middot; Section 10.5</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#101820]">
              19 Governance Policies &amp; Statutory Codes
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#44505e] sm:text-sm">
              Adopted by the Board of Directors of Kalyani Cast Tech Limited in accordance with the
              Companies Act, 2013 and SEBI regulations.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {governancePolicies.map((policy, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-3 text-xs"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1b4b96] font-mono text-[10px] font-bold text-white">
                  {idx + 1}
                </span>
                <span className="text-[#101820] font-medium leading-snug">{policy}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4 border-t border-[#d9dfe6] pt-5">
            <Button
              asChild
              className="h-10 rounded-md bg-[#1b4b96] px-5 text-xs font-semibold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/investors/corporate-governance">
                Download Signed Policy PDF Copies &rarr;
              </SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-10 rounded-md border-[#d9dfe6] px-5 text-xs font-semibold text-[#101820]"
            >
              <SiteLink to="/investors/stock-exchange-disclosures">
                Browse BSE SME Disclosures
              </SiteLink>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
