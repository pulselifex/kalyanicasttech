import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { Button } from "@/components/ui/button";
import {
  TestTube,
  ShieldCheck,
  Award,
  CheckCircle2,
  FileCheck,
  Scale,
  Microscope,
  Cpu,
  Layers,
  ArrowRight,
  Download,
  AlertTriangle,
} from "lucide-react";

export const Route = createFileRoute("/manufacturing/testing-quality")({
  head: () => pageHead("/manufacturing/testing-quality"),
  component: QualityTestingPage,
});

const testingLabs = [
  {
    name: "ISO 1496 Series-1 Test Rig",
    badge: "Structural Rigidity",
    desc: "Full-scale container structural test frame for corner-post stacking loads (up to 96,012 kg per post), top and bottom lifting forces, and transverse racking integrity.",
    icon: Scale,
  },
  {
    name: "Floor-Strength Wheel Load Tester",
    badge: "Floor Load Ratings",
    desc: "Tests floor deflection and dynamic load resistance under standard fork-lift axle and wheel loads up to 7,260 kg (16,006 lb) across steel, timber and FRP flooring.",
    icon: Layers,
  },
  {
    name: "Optical Emission Spectrograph",
    badge: "Chemical Analysis",
    desc: "Computerised multi-channel spectrometer for fast heat-by-heat chemical composition verification across steel, SG iron and alloy melts prior to pouring.",
    icon: Cpu,
  },
  {
    name: "40-Tonne Universal Testing Machine",
    badge: "Mechanical Lab",
    desc: "Calibrated 400 kN UTM for tensile strength, yield strength and percentage elongation testing of specimen test bars cast alongside container components.",
    icon: TestTube,
  },
  {
    name: "-45°C Sub-Zero Charpy Impact Tester",
    badge: "Sub-Zero Impact",
    desc: "Low-temperature conditioning bath and Charpy V-notch impact tester verifying low-temperature fracture toughness down to -45°C for railway casting grades.",
    icon: Microscope,
  },
  {
    name: "Non-Destructive Testing (USFD / MPI / DP)",
    badge: "NDT Inspection",
    desc: "Ultrasonic Flaw Detection (USFD), Magnetic Particle Inspection (MPI), and Dye Penetrant (DP) testing conducted by ASNT/ISNT Level-II certified technicians.",
    icon: ShieldCheck,
  },
  {
    name: "Industrial Radiography Facility",
    badge: "Internal Integrity",
    desc: "Gamma-ray and X-ray radiographic inspection verifying internal volumetric soundness, shrinkage freedom, and gas cavity absence in critical rail casting sections.",
    icon: Award,
  },
  {
    name: "Water-Tightness & Paint DFT Testing",
    badge: "Weather Proofing",
    desc: "High-pressure multi-nozzle water spray curtain testing (ISO 1496) and electromagnetic digital dry film thickness (DFT) gauges verifying paint longevity.",
    icon: CheckCircle2,
  },
];

const certificates = [
  {
    title: "ISO 9001:2015 Quality Management System Certificate",
    issuer: "Approved QMS Certification Body",
    scope: "Design, manufacture and supply of freight containers and ferrous castings.",
    docUrl: "/documents/resources/ISO-9001-2015-Certificate.pdf",
    notes: "Covers established quality management processes at Rewari works.",
  },
  {
    title: "Lloyd's Register Approval",
    issuer: "Lloyd's Register (LR Rules for Materials)",
    scope:
      "Specifically scoped to manufacture of container corner fittings under LR Rules for Materials, Chapter 4, Section 9 — not the foundry as a whole.",
    docUrl: "/documents/resources/Lloyds-Register-Corner-Casting-Approval.pdf",
    notes:
      "Specifically scoped to manufacture of container corner fittings under LR Rules for Materials, Chapter 4, Section 9 — not the foundry as a whole.",
  },
  {
    title: "IRS Certificate of Capacity (Report No. DLH21X014)",
    issuer: "Indian Register of Shipping",
    scope:
      "Annual production capacity of at least 1,000 ISO containers (Report No. DLH21X014 dated 24 June 2021).",
    docUrl: "/documents/resources/IRS-Capacity-Certificate-DLH21X014.pdf",
    notes:
      "Assessed under ISO 1496:2013 and International Convention for Safe Containers (CSC 1972) for 20' HC End Open 34T.",
  },
  {
    title: "IRS Competent Manufacturer Certification",
    issuer: "Indian Register of Shipping",
    scope: "Competent manufacturer certification for container fabrication within assessed scope.",
    docUrl: "/documents/resources/IRS-Competent-Manufacturer-Certificate.pdf",
    notes: "Applicable within its stated product scope and survey validity.",
  },
  {
    title: "IS 12117:1996 (Reaffirmed 2007) Class A Ferrous Foundry",
    issuer: "Bureau of Indian Standards / Industrial Assessment",
    scope: "Class A Ferrous Foundry compliance for steel, SG iron and graded iron castings.",
    docUrl: "/documents/resources/IS-12117-Class-A-Foundry-Certificate.pdf",
    notes: "Supplying railway rolling stock, power, mining and cement sectors.",
  },
];

function QualityTestingPage() {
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
        {/* Testing & NDT Lab Visual Grid (Section 7.1 & 7.2)            */}
        {/* ============================================================ */}
        <div id="lab-grid" className="mt-14 scroll-mt-28">
          <div className="mb-8">
            <p className="eyebrow text-[#1b4b96]">Section 7.1 &middot; Laboratory &amp; Rigs</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101820]">
              Testing &amp; NDT Laboratory Equipment
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44505e]">
              Physical structural testing on our full-scale container rig, combined with chemical,
              mechanical and non-destructive testing for castings and fabricated frames:
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {testingLabs.map((lab, idx) => {
              const Icon = lab.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-white p-6 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-[#f1f4f8] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#1b4b96]">
                        {lab.badge}
                      </span>
                      <Icon className="h-5 w-5 text-[#44505e]" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold text-[#101820]">
                      {lab.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#44505e]">{lab.desc}</p>
                  </div>
                </div>
              );
            })}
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
        {/* Approvals & Certificate Cards (Section 7.3)                  */}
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
                className="flex flex-col justify-between rounded-xl border border-[#d9dfe6] bg-white p-6 shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#f1f4f8] px-3 py-1 font-mono text-[10px] font-bold text-[#1b4b96]">
                      {cert.issuer}
                    </span>
                    <Award className="h-5 w-5 text-[#1b4b96]" />
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-[#101820]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#44505e]">{cert.scope}</p>
                  <p className="mt-3 border-t border-[#f1f4f8] pt-2 text-[11px] text-[#44505e] italic">
                    Note: {cert.notes}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#d9dfe6] pt-4">
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="w-full rounded-md border-[#d9dfe6] text-xs font-semibold text-[#1b4b96] hover:border-[#1b4b96] hover:bg-[#1b4b96] hover:text-white"
                  >
                    <SiteLink to="/resources/quality-certifications">
                      View Certificate Scope &rarr;
                    </SiteLink>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
