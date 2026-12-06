import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import {
  Mail,
  Phone,
  ArrowRight,
  Box,
  Cog,
  Train,
  ShieldCheck,
  Thermometer,
  Weight,
  FileText,
  Users,
  ClipboardCheck,
  Handshake,
  Building2,
  MapPin,
  Inbox,
} from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () => pageHead("/careers"),
  component: CareersPage,
});

const RECRUITMENT_EMAIL = "careers@kalyanicasttech.com";
const RECRUITMENT_PHONE = "+91-9650891119";

/** Engineering proof points that define how we build (approved culture copy). */
const engineeringProof = [
  {
    icon: Box,
    title: "ISO 1496 Series-1 containers",
    desc: "Intermodal boxes engineered and validated to the international series-1 standard.",
  },
  {
    icon: Weight,
    title: "40-tonne universal testing machine",
    desc: "Structural validation on an in-house universal testing machine before dispatch.",
  },
  {
    icon: Thermometer,
    title: "−45 °C impact testing",
    desc: "Low-temperature impact verification for cold-climate and rail duty cycles.",
  },
  {
    icon: ShieldCheck,
    title: "IRS & Lloyd's Register certified",
    desc: "Manufacturing certified to Indian Railways Standards and Lloyd's Register.",
  },
];

/** Where our people work. */
const locations = [
  {
    icon: Building2,
    name: "Rewari Manufacturing Works",
    detail: "Village Mamaria Thethar, Tehsil Khol, District Rewari, Haryana – 123101",
    tag: "Container & casting manufacturing",
  },
  {
    icon: Train,
    name: "Shivlakha Rail & Logistics Platform",
    detail: "Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat – 370145",
    tag: "Gati Shakti Terminal & logistics",
  },
  {
    icon: MapPin,
    name: "Registered Office",
    detail: "B-144, Second Floor, DDA Shed, Phase-1, Okhla Industrial Area Phase-1, New Delhi – 110020",
    tag: "Corporate & statutory",
  },
];

/** Hiring process outline (4 stages). */
const hiringProcess = [
  {
    step: "01",
    icon: FileText,
    title: "Application review",
    desc: "Our recruitment desk reviews every profile against the role's technical and safety requirements.",
  },
  {
    step: "02",
    icon: Users,
    title: "Technical & domain interview",
    desc: "A structured conversation on engineering fundamentals, quality standards and relevant duty cycles.",
  },
  {
    step: "03",
    icon: ClipboardCheck,
    title: "Plant / site assessment",
    desc: "Where applicable, a facility walk-through and practical evaluation at Rewari or Shivlakha.",
  },
  {
    step: "04",
    icon: Handshake,
    title: "Offer & onboarding",
    desc: "Selected candidates receive a formal offer followed by a structured safety-first induction.",
  },
];

export function CareersPage() {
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
            <span className="text-amber-300">Careers</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            Engineering · Manufacturing · Rail Logistics
          </div>

          <p className="mt-4 text-xs font-mono font-bold uppercase tracking-widest text-[#5b8def]">
            Careers at Kalyani Cast Tech
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Build a career in freight engineering.
          </h1>

          <p className="mt-5 max-w-4xl text-base leading-relaxed text-white/80 sm:text-lg">
            Kalyani Cast Tech designs and manufactures freight containers and precision castings,
            and is developing rail-linked logistics infrastructure at Shivlakha, Gujarat. We hire
            people who take pride in building to certified standards.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* ============================================================ */}
        {/* How we build — culture & engineering proof                   */}
        {/* ============================================================ */}
        <div className="mt-14">
          <p className="eyebrow text-[#1b4b96]">How we build</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
            Engineering standards our teams stand behind
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#44505e]">
            Quality is not a department at Kalyani Cast Tech — it is how the product is engineered
            from the first drawing to the dispatch gate. Join a team measured against certified,
            testable standards.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringProof.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col border border-[#d9dfe6] bg-white p-6 transition-all hover:border-[#1b4b96]"
                >
                  <div className="flex h-10 w-10 items-center justify-center bg-[#0e2a55] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#101820]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44505e]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* Open positions — talent-pool placeholder (upgrades later)    */}
        {/* ============================================================ */}
        <div
          id="open-positions"
          className="mt-16 scroll-mt-28 border border-[#d9dfe6] bg-white p-6 sm:p-8"
        >
          <p className="eyebrow text-[#1b4b96]">Open positions</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
            No current openings — join our talent pool
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#44505e]">
            We are not listing specific vacancies right now. When roles open across container
            manufacturing, precision castings, quality, and rail &amp; logistics at Rewari or
            Shivlakha, they will be published here. In the meantime, send us your profile and we
            will keep it on file for the next relevant opening.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="border border-[#b8c9e5] bg-[#ebf3fe] p-5">
              <div className="flex items-center gap-2 text-[#1b4b96]">
                <Inbox className="h-5 w-5" />
                <h3 className="font-display text-lg font-bold text-[#101820]">
                  Submit your profile
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#44505e]">
                Email your CV and a short note on your discipline and preferred location to our
                recruitment desk. Mention the function you are strongest in.
              </p>
              <a
                href={`mailto:${RECRUITMENT_EMAIL}?subject=Career%20Enquiry%20%E2%80%94%20Talent%20Pool`}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#1b4b96] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#143a75]"
              >
                <Mail className="h-4 w-4" />
                {RECRUITMENT_EMAIL}
              </a>
              <p className="mt-3 text-sm text-[#44505e]">
                <Phone className="mr-1 inline h-4 w-4 align-[-2px] text-[#1b4b96]" />
                Recruitment desk:{" "}
                <a
                  href={`tel:${RECRUITMENT_PHONE.replace(/[^0-9+]/g, "")}`}
                  className="font-semibold text-[#1b4b96] hover:underline"
                >
                  {RECRUITMENT_PHONE}
                </a>
              </p>
            </div>

            <div className="border border-[#d9dfe6] bg-white p-5">
              <h3 className="font-display text-lg font-bold text-[#101820]">
                Functions we hire for
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#44505e]">
                {[
                  "Container design & structural engineering",
                  "Precision casting & foundry operations",
                  "Quality assurance, testing & certification",
                  "Rail & logistics operations (Shivlakha)",
                  "Production planning, maintenance & safety",
                ].map((fn) => (
                  <li key={fn} className="flex items-start gap-2">
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#1b4b96]" />
                    <span>{fn}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-[#f1f4f8] pt-3 text-xs text-[#44505e]">
                Kalyani Cast Tech Limited is an equal-opportunity employer. We shortlist on merit,
                capability and certified-skill fit.
              </p>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* Hiring process                                               */}
        {/* ============================================================ */}
        <div className="mt-16">
          <p className="eyebrow text-[#1b4b96]">Hiring process</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
            What to expect after you apply
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {hiringProcess.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="flex flex-col border border-[#d9dfe6] bg-white p-6 transition-all hover:border-[#1b4b96]"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-2xl font-extrabold text-[#1b4b96]">
                      {step.step}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center bg-[#0e2a55] text-white">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#101820]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44505e]">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* Where you'll work                                            */}
        {/* ============================================================ */}
        <div className="mt-16">
          <p className="eyebrow text-[#1b4b96]">Where you&apos;ll work</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#101820] sm:text-3xl">
            Rewari, Shivlakha &amp; New Delhi
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {locations.map((loc) => {
              const Icon = loc.icon;
              return (
                <div
                  key={loc.name}
                  className="flex flex-col border border-[#d9dfe6] bg-white p-6 transition-all hover:border-[#1b4b96]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center bg-[#0e2a55] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#101820]">
                      {loc.name}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#44505e]">{loc.detail}</p>
                  <span className="mt-4 border border-border bg-[#f1f4f8] px-2.5 py-0.5 font-mono text-xs font-bold text-[#1b4b96]">
                    {loc.tag}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* CTA back to business                                         */}
        {/* ============================================================ */}
        <div className="mt-16 border-l-4 border-[#1b4b96] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#101820]">
                Curious about what we engineer?
              </h2>
              <p className="mt-1 text-sm text-[#44505e]">
                Explore our certified manufacturing and the Shivlakha rail-linked platform.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <SiteLink
                to="/manufacturing"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1b4b96] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#143a75]"
              >
                Explore Manufacturing <ArrowRight className="h-4 w-4" />
              </SiteLink>
              <SiteLink
                to="/shivlakha-rail-logistics"
                className="inline-flex items-center gap-2 rounded-lg border border-[#1b4b96] px-5 py-2.5 text-sm font-bold text-[#1b4b96] transition-colors hover:bg-[#ebf3fe]"
              >
                Discover Shivlakha
              </SiteLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
