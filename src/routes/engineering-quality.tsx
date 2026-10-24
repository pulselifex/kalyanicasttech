import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Layers,
  FlaskConical,
  Scale,
  Activity,
  FileCheck2,
} from "lucide-react";

export const Route = createFileRoute("/engineering-quality")({
  head: () => pageHead("/engineering-quality"),
  component: EngineeringQualityPage,
});

const testingLabs = [
  {
    num: "01",
    name: "ISO 1496 Series-1 Test Rig",
    badge: "Structural Rigidity",
    desc: "Full-scale container structural test frame for corner-post stacking loads (up to 96,012 kg per post), top and bottom lifting forces, and transverse racking integrity.",
  },
  {
    num: "02",
    name: "Floor-Strength Wheel Load Tester",
    badge: "Floor Load Ratings",
    desc: "Tests floor deflection and dynamic load resistance under standard fork-lift axle and wheel loads up to 7,260 kg (16,006 lb) across steel, timber and FRP flooring.",
  },
  {
    num: "03",
    name: "Optical Emission Spectrograph",
    badge: "Chemical Analysis",
    desc: "Computerised multi-channel spectrometer for fast heat-by-heat chemical composition verification across steel, SG iron and alloy melts prior to pouring.",
  },
  {
    num: "04",
    name: "40-Tonne Universal Testing Machine",
    badge: "Mechanical Lab",
    desc: "Calibrated 400 kN UTM for tensile strength, yield strength and percentage elongation testing of specimen test bars cast alongside container components.",
  },
  {
    num: "05",
    name: "-45°C Sub-Zero Charpy Impact Tester",
    badge: "Sub-Zero Impact",
    desc: "Low-temperature conditioning bath and Charpy V-notch impact tester verifying low-temperature fracture toughness down to -45°C for railway casting grades.",
  },
  {
    num: "06",
    name: "Non-Destructive Testing (USFD / MPI / DP)",
    badge: "NDT Inspection",
    desc: "Ultrasonic Flaw Detection (USFD), Magnetic Particle Inspection (MPI), and Dye Penetrant (DP) testing conducted by ASNT/ISNT Level-II certified technicians.",
  },
  {
    num: "07",
    name: "Industrial Radiography Facility",
    badge: "Internal Integrity",
    desc: "Gamma-ray and X-ray radiographic inspection verifying internal volumetric soundness, shrinkage freedom, and gas cavity absence in critical rail casting sections.",
  },
  {
    num: "08",
    name: "Water-Tightness & Paint DFT Testing",
    badge: "Weather Proofing",
    desc: "High-pressure multi-nozzle water spray curtain testing (ISO 1496) and electromagnetic digital dry film thickness (DFT) gauges verifying paint longevity.",
  },
];

const certificates = [
  {
    title: "IRS Certificate of Capacity (Report No. DLH21X014)",
    issuer: "Indian Register of Shipping",
    scope:
      "Annual production capacity of at least 1,000 ISO containers (Report No. DLH21X014 dated 24 June 2021).",
    notes:
      "Assessed under ISO 1496:2013 and International Convention for Safe Containers (CSC 1972) for 20' HC End Open 34T.",
    preview: "/documents/approvals/Certificate-of-Capacity-1.jpg",
    docLink: "/documents/approvals/Certificate-of-Capacity.pdf",
    caption: "IRS Report No. DLH21X014 · ≥1,000 ISO Containers/Year Assessed Capacity",
  },
  {
    title: "IRS Competent Manufacturer Certification",
    issuer: "Indian Register of Shipping",
    scope: "Competent manufacturer certification for container fabrication within assessed scope.",
    notes: "Applicable within its stated product scope and survey validity.",
    preview: "/documents/approvals/Competent-Manufacturer-1.jpg",
    docLink: "/documents/approvals/Competent-Manufacturer.pdf",
    caption: "Indian Register of Shipping · Competent Manufacturer Certification",
  },
  {
    title: "Lloyd's Register Approval for Corner Fittings",
    issuer: "Lloyd's Register (LR Rules for Materials)",
    scope:
      "Specifically scoped to manufacture of container corner fittings under LR Rules for Materials, Chapter 4, Section 9 — not the foundry as a whole.",
    notes:
      "Specifically scoped to manufacture of container corner fittings under LR Rules for Materials, Chapter 4, Section 9.",
    preview: "/documents/approvals/Foundry-Approval-from-LR-1.jpg",
    docLink: "/documents/approvals/Foundry-Approval-from-LR.pdf",
    caption: "Lloyd's Register Approval · Container Corner Fittings (LR Rules Ch 4 Sec 9)",
  },
  {
    title: "ISO 9001:2015 Quality Management System Certificate",
    issuer: "Approved QMS Certification Body",
    scope: "Design, manufacture and supply of freight containers and ferrous castings.",
    notes: "Covers established quality management processes at Rewari works.",
    preview: "/documents/approvals/7.1.jpg",
    docLink: "/documents/approvals/7.1.jpg",
    caption: "ISO 9001:2015 QMS Certificate · Rewari Container & Foundry Works",
  },
  {
    title: "IS 12117:1996 (Reaffirmed 2007) Class A Ferrous Foundry",
    issuer: "Bureau of Indian Standards / Industrial Assessment",
    scope: "Class A Ferrous Foundry compliance for steel, SG iron and graded iron castings.",
    notes: "Supplying railway rolling stock, power, mining and cement sectors.",
    preview: "/documents/approvals/Picture1.jpg",
    docLink: "/documents/approvals/Picture1.jpg",
    caption: "IS 12117:1996 Class A Foundry · Steel, SG Iron & Graded Castings",
  },
];

export function EngineeringQualityPage() {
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
            <SiteLink to="/manufacturing" className="hover:text-amber-300">
              Manufacturing &amp; Quality
            </SiteLink>
            <span>/</span>
            <span className="text-amber-300">Engineering, Testing &amp; Quality</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            ISO 1496 Series-1 Test Rig &middot; Metallurgical &amp; NDT Laboratory
          </div>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Engineering, Testing &amp; Quality
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            In-house 3D CAD design, metallurgical testing, non-destructive inspection and full-scale
            ISO 1496 Series-1 load validation at Rewari, Haryana.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <a href="#lab-grid">
                Testing Equipment Grid <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
            >
              <a href="#certificates">Approvals &amp; Certificates</a>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* ============================================================ */}
        {/* Section 7.1 Three Core Quality & Engineering Pillars         */}
        {/* ============================================================ */}
        <div id="lab-grid" className="mt-14 scroll-mt-28">
          <div className="mb-8">
            <p className="eyebrow text-[#1b4b96]">Section 7.1 &middot; Structural &amp; Metallurgy</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              In-House Testing Infrastructure &amp; Quality Pillars
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Rigorous physical testing across full-scale container frames, floor load ratings,
              and metallurgical spectroscopy at our Rewari works:
            </p>
          </div>

          {/* 3 Pillar Cards: Verified Inspection Photo + Spec Card + Lab Grid Card */}
          <div className="grid gap-6 lg:grid-cols-3 mb-10">
            {/* Card 1: Shop-Floor Inspection Photo */}
            <div className="flex flex-col overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm">
              <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                <img
                  src="/assets/manufacturing/Container Welding Process after Boxing.jpg"
                  alt="Shop-Floor Container Welding & Quality Inspection at Rewari Works"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="border-t border-[#d9dfe6] bg-[#0a1f3d] px-3.5 py-2 text-[10px] font-mono font-medium text-white/90">
                CONTAINER WELDING &amp; STRUCTURAL INSPECTION: Certified MIG welding, seam inspection &amp; ISO 1496 verification protocol &middot; Rewari Works
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#1b4b96]">
                    <Cpu className="h-4 w-4" />
                    <span>STRUCTURAL VALIDATION</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-[#101820]">
                    ISO 1496 Series-1 Testing &amp; Shop-Floor Quality Inspection
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#44505e]">
                    Precision jig alignment, dimensional verification, and physical load testing
                    protocol at Rewari works. Full-scale test rig applies vertical compression forces
                    up to 96,012 kg per corner post, top/bottom lifting forces, and transverse
                    racking deflection measurements.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Floor Strength Technical Spec Card (No Mismatched Photo) */}
            <div className="flex flex-col justify-between rounded-xl border border-[#b8c9e5] bg-gradient-to-br from-[#ebf3fe] via-white to-white p-6 shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#1b4b96]">
                    <Layers className="h-4 w-4" />
                    <span>ISO 1496-1 &sect;6.8 SPECIFICATION</span>
                  </div>
                  <span className="rounded bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                    7,260 kg Tested
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-[#101820]">
                  Floor Strength &amp; Forklift Axle Load Testing
                </h3>
                <p className="mt-1 text-xs text-[#44505e] leading-relaxed">
                  Rigorous dynamic wheel load validation ensuring zero permanent structural
                  deflection under heavy industrial forklift operations:
                </p>

                <div className="mt-4 space-y-2.5 rounded-lg border border-[#d9dfe6] bg-white p-3.5 text-xs">
                  <div className="flex justify-between border-b border-[#f1f4f8] pb-1.5">
                    <span className="text-[#44505e]">Certified Axle Load:</span>
                    <span className="font-mono font-bold text-[#101820]">7,260 kg (16,006 lb)</span>
                  </div>
                  <div className="flex justify-between border-b border-[#f1f4f8] pb-1.5">
                    <span className="text-[#44505e]">Wheel Contact Area:</span>
                    <span className="font-mono font-bold text-[#101820]">142 cm² (22 sq.in)</span>
                  </div>
                  <div className="flex justify-between border-b border-[#f1f4f8] pb-1.5">
                    <span className="text-[#44505e]">Wheel Load / Tyre:</span>
                    <span className="font-mono font-bold text-[#101820]">2,730 kg per wheel</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#44505e]">Deflection Limit:</span>
                    <span className="font-mono font-bold text-emerald-700">Zero Permanent Set</span>
                  </div>
                </div>

                <div className="mt-4 rounded bg-[#f8fafc] border border-[#e2e8f0] p-3 text-[11px] text-[#44505e] leading-relaxed">
                  <strong className="text-[#101820]">Flooring Configurations:</strong> Tested across
                  heavy-duty steel checker plate, laminated hardwood timber, and proprietary FRP
                  composite boards (saving ~400 kg per container while meeting ISO forklift limits).
                </div>
              </div>
            </div>

            {/* Card 3: Metallurgy & NDT Laboratory Suite Grid (No Scanned Certificate as Lab Photo) */}
            <div className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-[#0e2a55] p-6 text-white shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-300">
                    <FlaskConical className="h-4 w-4" />
                    <span>FOUNDRY METALLURGY &amp; NDT</span>
                  </div>
                  <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-white/90">
                    Rewari Works
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  Metallurgy &amp; NDT Testing Laboratory
                </h3>
                <p className="mt-1 text-xs text-white/80 leading-relaxed">
                  Complete calibrated laboratory bench for chemical verification, mechanical stress
                  analysis, and non-destructive examination:
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
                  <div className="rounded border border-white/15 bg-white/5 p-2">
                    <span className="font-bold text-amber-300 block">Spectrograph</span>
                    <span className="text-white/70 text-[10px]">Multi-channel optical emission</span>
                  </div>
                  <div className="rounded border border-white/15 bg-white/5 p-2">
                    <span className="font-bold text-amber-300 block">40-Tonne UTM</span>
                    <span className="text-white/70 text-[10px]">400 kN tensile &amp; yield</span>
                  </div>
                  <div className="rounded border border-white/15 bg-white/5 p-2">
                    <span className="font-bold text-amber-300 block">-45°C Impact</span>
                    <span className="text-white/70 text-[10px]">Sub-zero Charpy V-notch</span>
                  </div>
                  <div className="rounded border border-white/15 bg-white/5 p-2">
                    <span className="font-bold text-amber-300 block">NDT Suite</span>
                    <span className="text-white/70 text-[10px]">USFD, MPI &amp; Dye Penetrant</span>
                  </div>
                  <div className="rounded border border-white/15 bg-white/5 p-2">
                    <span className="font-bold text-amber-300 block">Radiography</span>
                    <span className="text-white/70 text-[10px]">X-Ray &amp; Gamma internal check</span>
                  </div>
                  <div className="rounded border border-white/15 bg-white/5 p-2">
                    <span className="font-bold text-amber-300 block">Sand Lab</span>
                    <span className="text-white/70 text-[10px]">Automated mould sand testing</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/15 text-[11px] font-mono text-white/70">
                Staffed by ASNT/ISNT Level-II Certified NDT Technicians
              </div>
            </div>
          </div>

          {/* 8-Equipment Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {testingLabs.map((lab) => (
              <div
                key={lab.num}
                className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-white p-5 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#1b4b96]">LAB {lab.num}</span>
                    <span className="rounded bg-[#f1f4f8] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#44505e]">
                      {lab.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-[#101820]">
                    {lab.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#44505e]">{lab.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* Testing is Not Certification (Section 7.4)                   */}
        {/* ============================================================ */}
        <div className="mt-16 rounded-xl border border-[#b8c9e5] bg-[#ebf3fe] p-6 shadow-sm flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-[#1b4b96] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-[#101820] leading-relaxed">
            <strong>Testing is Not Automatic Certification:</strong> Test equipment, inspection
            methods, test results and formal certification are separate things. A test facility does
            not establish certification for every product built in it, and a certificate applies
            only within its stated scope, product and validity. Tell us the specific product and
            application you are evaluating, and we will confirm which test report or certificate
            applies.
          </div>
        </div>

        {/* ============================================================ */}
        {/* Approvals & Certificate Cards (3:4 Previews)                 */}
        {/* ============================================================ */}
        <div id="certificates" className="mt-16 scroll-mt-28">
          <div className="mb-8">
            <p className="eyebrow text-[#1b4b96]">
              Section 7.3 &middot; Third-Party Certifications
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              Approvals &amp; Classification Certificates
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Official third-party certifications from the Indian Register of Shipping, Lloyd&apos;s
              Register, Bureau of Indian Standards, and ISO 9001:2015 registries:
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
              >
                <div>
                  {/* Clean 3:4 Preview Container */}
                  <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100 flex items-center justify-center p-3 border-b border-[#d9dfe6]">
                    <img
                      src={cert.preview}
                      alt={cert.title}
                      className="h-full w-full object-contain rounded transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="border-b border-[#d9dfe6] bg-[#0a1f3d] px-3.5 py-2 text-[10px] font-mono font-medium text-white/90">
                    {cert.caption}
                  </div>
                  <div className="p-5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1b4b96]">
                      {cert.issuer}
                    </span>
                    <h3 className="mt-1 font-display text-sm font-bold text-[#101820]">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#44505e]">{cert.scope}</p>
                    <p className="mt-2 text-[11px] text-[#44505e] italic">
                      Note: {cert.notes}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <a
                    href={cert.docLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#d9dfe6] bg-white py-2 text-xs font-semibold text-[#1b4b96] hover:border-[#1b4b96] hover:bg-[#1b4b96] hover:text-white transition-all"
                  >
                    View Official Document &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
