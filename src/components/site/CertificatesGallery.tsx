import { useState } from "react";
import {
  Award,
  ShieldCheck,
  FileCheck2,
  Download,
  ZoomIn,
  X,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  code: string;
  authority: string;
  refStandard: string;
  verifiedScope: string;
  validity: string;
  scope: string;
  notes: string;
  thumbnail: string;
  highRes: string;
  pdfUrl?: string;
}

export const VERIFIED_CERTIFICATES: CertificateItem[] = [
  {
    id: "irs-capacity",
    title: "Certificate of Capacity (Report DLH21X014)",
    issuer: "Indian Register of Shipping (IRS)",
    code: "Report No. DLH21X014",
    authority: "Indian Register of Shipping (IRS)",
    refStandard: "Report DLH21X014 · ISO 1496:2013 & CSC 1972",
    verifiedScope: "Annual capacity ≥1,000 ISO freight containers (20ft High Cube 34T).",
    validity: "Assessed & Approved",
    scope: "Annual capacity to manufacture ≥1,000 ISO freight containers (20ft High Cube End Open 34T as per ISO 1496:2013 and CSC 1972).",
    notes: "Official statutory capacity assessment verifying manufacturing facilities, tooling, assembly jigs, and testing rigs at Rewari Works.",
    thumbnail: "/documents/approvals/Certificate-of-Capacity-1.jpg",
    highRes: "/documents/approvals/Certificate-of-Capacity-1.jpg",
    pdfUrl: "/documents/approvals/Certificate-of-Capacity.pdf",
  },
  {
    id: "irs-competent",
    title: "Competent Manufacturer Certification",
    issuer: "Indian Register of Shipping (IRS)",
    code: "Competency Assessment",
    authority: "Indian Register of Shipping (IRS)",
    refStandard: "Competency Assessment · CSC 1972 Convention",
    verifiedScope: "Competency approval for container fabrication, welding & QA.",
    validity: "Approved Manufacturer",
    scope: "Competency certification for container manufacturing covering structural fabrication, certified welding, surface protection, and quality assurance.",
    notes: "Assessed under IRS Rules and International Convention for Safe Containers (CSC 1972).",
    thumbnail: "/documents/approvals/Competent-Manufacturer-1.jpg",
    highRes: "/documents/approvals/Competent-Manufacturer-1.jpg",
    pdfUrl: "/documents/approvals/Competent-Manufacturer.pdf",
  },
  {
    id: "lr-foundry",
    title: "Foundry Approval for Container Corner Castings",
    issuer: "Lloyd's Register (LR Rules for Materials)",
    code: "LR2489004WA / Chapter 4 Section 9",
    authority: "Lloyd's Register",
    refStandard: "LR2489004WA · LR Rules for Materials Ch. 4 Sec. 9",
    verifiedScope: "Approved manufacture of ISO 1161 container corner castings.",
    validity: "Certified Scope (2024–2027)",
    scope: "Manufacture of container corner castings in accordance with Lloyd's Register Rules for Materials (ISO 1161 & proprietary dwarf container fittings).",
    notes: "Specifically scoped to container corner fittings cast in annealed killed carbon-manganese steel up to 18.00 kg piece weight. Certificate LR2489004WA valid to 30 June 2027.",
    thumbnail: "/documents/approvals/LR-Foundry-Approval-2024-Page-1.png",
    highRes: "/documents/approvals/LR-Foundry-Approval-2024-Page-1.png",
    pdfUrl: "/documents/approvals/LR-Foundry-Approval-2024-Page-1.png",
  },
  {
    id: "is-12117",
    title: "IS 12117:1996 Class A Ferrous Foundry",
    issuer: "Bureau of Indian Standards / Industrial Quality Audit",
    code: "IS 12117:1996 Class A Classification",
    authority: "Bureau of Indian Standards",
    refStandard: "IS 12117:1996 · Class A Foundry Accreditation",
    verifiedScope: "Class A classification for cast steel & SG iron (20–2,000 kg).",
    validity: "Under Document Update",
    scope: "Comprehensive foundry classification for cast steel, SG ductile iron, and graded grey iron castings from 20 kg to 2,000 kg single pours.",
    notes: "Certificate documentation is being updated. Please contact the company for current approved documentation.",
    thumbnail: "",
    highRes: "",
  },
  {
    id: "iso-9001",
    title: "ISO 9001:2015 Quality Management System",
    issuer: "Accredited QMS Certification Authority",
    code: "ISO 9001:2015 Standard",
    authority: "Accredited Certification Authority",
    refStandard: "ISO 9001:2015 · Quality Management System",
    verifiedScope: "Design, manufacture & testing of freight containers & castings.",
    validity: "Under Document Update",
    scope: "Design, manufacture, testing, and supply of standard & specialised freight containers, railway rolling-stock fabrications, and ferrous castings.",
    notes: "Certificate documentation is being updated. Please contact the company for current approved documentation.",
    thumbnail: "",
    highRes: "",
  },
];

export function CertificatesGallery({
  className = "",
  showHeading = true,
}: {
  className?: string;
  showHeading?: boolean;
}) {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  return (
    <section id="certificates-gallery" className={`scroll-mt-28 ${className}`}>
      {showHeading && (
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end border-b border-[#d9dfe6] pb-5">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
              Statutory Approvals &middot; Audited Compliance
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#101820] sm:text-3xl">
              Visual Trust &amp; Approvals Gallery
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#44505e] max-w-2xl leading-relaxed">
              Statutory classification certifications, foundry accreditations, and IRS / Lloyd&apos;s Register compliance records. Select any certificate scan to review official registration seals and assessed capacity reports.
            </p>
          </div>
          <div className="rounded-md bg-emerald-50 border border-emerald-300 px-3 py-1 font-mono text-[11px] font-bold text-emerald-800 shrink-0">
            🟢 IRS &middot; Lloyd&apos;s Register &middot; BIS &middot; ISO Certified
          </div>
        </div>
      )}

      {/* 5-Column Portrait (3:4) Thumbnails Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {VERIFIED_CERTIFICATES.map((cert) => (
          <div
            key={cert.id}
            data-testid={`cert-card-${cert.id}`}
            className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-lg"
          >
            <div>
              {/* 3:4 Aspect Ratio Portrait Container */}
              {cert.thumbnail ? (
                <div
                  className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 cursor-pointer"
                  onClick={() => setActiveCert(cert)}
                >
                  <img
                    src={cert.thumbnail}
                    alt={`${cert.title} scan thumbnail`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#0e2a55]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0e2a55]/90 px-3 py-1.5 font-mono text-[11px] font-bold text-white backdrop-blur-sm shadow-md">
                      <ZoomIn className="h-3.5 w-3.5 text-amber-300" /> Click to Zoom
                    </span>
                  </div>
                  <div className="absolute top-2 left-2 rounded bg-[#0e2a55]/90 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    {cert.validity}
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-50 flex flex-col items-center justify-center p-5 text-center border-b border-[#e2e8f0]">
                  <ShieldCheck className="h-10 w-10 text-[#1b4b96]/50 mb-3" />
                  <span className="font-mono text-xs font-bold text-[#101820] uppercase tracking-wider">
                    {cert.code}
                  </span>
                  <p className="mt-2 text-xs text-[#44505e] leading-relaxed">
                    Certificate documentation is being updated. Please contact the company for current approved documentation.
                  </p>
                  <div className="mt-3 rounded bg-amber-50 border border-amber-300 px-2.5 py-1 font-mono text-[10px] font-semibold text-amber-800">
                    Under Document Update
                  </div>
                </div>
              )}

              {/* Title & 3-Row Scannable Metadata Block */}
              <div className="p-4 flex flex-col justify-between flex-1">
                <h3 className="font-display text-[15px] font-bold text-[#101820] leading-snug">
                  {cert.title}
                </h3>

                <div className="mt-3 space-y-2.5 border-t border-[#e2e8f0] pt-2.5 text-sm">
                  <div>
                    <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                      Authority
                    </span>
                    <span className="text-sm font-semibold text-[#101820] leading-tight block">
                      {cert.authority}
                    </span>
                  </div>

                  <div>
                    <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                      Ref / Standard
                    </span>
                    <span className="font-mono text-xs font-medium text-[#44505e] leading-tight block">
                      {cert.refStandard}
                    </span>
                  </div>

                  <div>
                    <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                      Verified Scope
                    </span>
                    <span className="text-sm font-medium text-[#44505e] leading-snug line-clamp-2 block">
                      {cert.verifiedScope}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="border-t border-[#e2e8f0] bg-[#f8fafc] p-3 flex items-center justify-between gap-2">
              {cert.thumbnail ? (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1b4b96] hover:underline cursor-pointer"
                  >
                    <ZoomIn className="h-4 w-4" /> Inspect Scan
                  </button>
                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded bg-white px-2.5 py-1 text-xs font-semibold text-[#101820] border border-[#d9dfe6] shadow-xs hover:border-[#1b4b96] hover:text-[#1b4b96]"
                      title="Download / View Document"
                    >
                      <Download className="h-3.5 w-3.5 text-[#1b4b96]" />
                      <span>View Document</span>
                    </a>
                  )}
                </>
              ) : (
                <a
                  href="mailto:info@kalyanicasttech.com?subject=Certificate%20Documentation%20Enquiry"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1b4b96] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Contact for Copy
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Zoom Modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="relative flex max-h-[92vh] max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#d9dfe6] bg-[#0e2a55] px-6 py-4 text-white">
              <div>
                <span className="font-mono text-xs font-bold text-amber-300">
                  {activeCert.issuer} &middot; {activeCert.code}
                </span>
                <h3 className="font-display text-base font-bold text-white sm:text-lg">
                  {activeCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close lightbox"
                className="rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto">
              {/* Full Image Preview */}
              <div className="md:col-span-7 bg-slate-950 p-4 flex items-center justify-center">
                <img
                  src={activeCert.highRes}
                  alt={activeCert.title}
                  className="max-h-[65vh] w-auto rounded object-contain shadow-md"
                />
              </div>

              {/* Verified Details Panel */}
              <div className="md:col-span-5 p-6 flex flex-col justify-between bg-[#f8fafc]">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-mono text-[11px] font-bold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    Verified Statutory Record
                  </div>

                  <h4 className="mt-4 font-display text-sm font-bold text-[#101820]">
                    Approved Scope &amp; Capacity
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#44505e]">
                    {activeCert.scope}
                  </p>

                  <h4 className="mt-4 font-display text-sm font-bold text-[#101820]">
                    Audit Notes &amp; Standards
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#44505e]">
                    {activeCert.notes}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#d9dfe6] flex flex-wrap gap-3">
                  {activeCert.pdfUrl && (
                    <Button
                      asChild
                      className="h-10 rounded-md bg-[#1b4b96] px-4 text-xs font-bold text-white hover:bg-[#143a75]"
                    >
                      <a
                        href={activeCert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Download className="mr-1.5 h-3.5 w-3.5" />
                        Download Full Document
                      </a>
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setActiveCert(null)}
                    className="h-10 rounded-md border-[#d9dfe6] px-4 text-xs font-semibold text-[#101820]"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

