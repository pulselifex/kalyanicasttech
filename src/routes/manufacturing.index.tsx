import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { Button } from "@/components/ui/button";
import { ArrowRight, Factory, Boxes, Lightbulb, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/manufacturing/")({
  head: () => pageHead("/manufacturing"),
  component: ManufacturingLandingPage,
});

const manufacturingDestinations = [
  {
    num: "01",
    title: "Manufacturing Facilities",
    headline: "Two plants. One engineering standard.",
    desc: "Our two distinct manufacturing hubs: Rewari Works (Haryana) for ferrous foundry and container assembly, and Shivlakha Platform (Gujarat) for high-capacity container manufacturing and rail logistics.",
    link: "/facilities",
    linkText: "Explore Operating Facilities",
    icon: Factory,
    photo: "/assets/manufacturing/Rewari Kalyani Casttech.png",
    stat: "Rewari & Shivlakha",
    statLabel: "Dual-Plant Infrastructure",
  },
  {
    num: "02",
    title: "Capabilities & Products",
    headline: "The cargo picks the container. We engineer it.",
    desc: "A data-driven portfolio spanning Standard ISO boxes, High-Cube containers, Double-Stack Dwarf units, heavy-duty Open-Top Coiltainers, special freight wagons (under development), and ISO 1161 corner castings.",
    link: "/products-applications",
    linkText: "View Products Portfolio",
    icon: Boxes,
    photo: "/assets/containers/Salt  n multipurpose Containers.png",
    stat: "Containers, Wagons & Castings",
    statLabel: "Multi-Modal Cargo Hardware",
  },
  {
    num: "03",
    title: "Engineering Innovation",
    headline: "Problem-solving hardware for Indian freight.",
    desc: "Application-specific developments including India's first commercial double-stack dwarf container, 304-grade stainless steel salt boxes, 12.5 m³ CUBOID parcel boxes, and RDSO concept-approved wagons.",
    link: "/innovation",
    linkText: "Explore Innovations",
    icon: Lightbulb,
    photo: "/assets/containers/Dwarf Container.jpeg",
    stat: "Commercial & Development",
    statLabel: "Product Development & Innovation",
  },
  {
    num: "04",
    title: "Engineering & Quality",
    headline: "From design to testing — engineering under one roof.",
    desc: "In-house 3D CAD design, optical emission spectrography, NDT flaw detection, and full-scale ISO 1496 Series-1 physical test rig verifying 9-high stacking compressive loads up to 96,012 kg.",
    link: "/engineering-quality",
    linkText: "Review Quality Rig & Testing",
    icon: ShieldCheck,
    photo: "/assets/castings/corner-castings-for-containers.png",
    stat: "ISO 1496 & Lloyd's Register",
    statLabel: "Structural Testing & Quality Validation",
  },
];

export function ManufacturingLandingPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-24">
      {/* ============================================================ */}
      {/* Hero Banner                                                  */}
      {/* ============================================================ */}
      <div className="relative overflow-hidden bg-[#0e2a55] px-5 py-16 text-white sm:py-20 lg:px-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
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
            <span className="text-amber-300">Manufacturing</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Manufacturing Ecosystem · Dual Plants &amp; Integrated Rail Platform
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Integrated Heavy Manufacturing &amp; Engineering
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            Kalyani Cast Tech combines heavy structural container fabrication, an IS 12117 Class A
            ferrous foundry, full-scale ISO load-testing, and direct broad-gauge rail connectivity.
            Explore our four core manufacturing destinations below.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75]"
            >
              <SiteLink to="/facilities">
                View Facilities <ArrowRight className="ml-2 h-4 w-4" />
              </SiteLink>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
            >
              <SiteLink to="/products-applications">
                Browse Products
              </SiteLink>
            </Button>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 4 Image-Led Navigation Destination Cards                     */}
      {/* ============================================================ */}
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow text-[#1b4b96]">Manufacturing Destinations</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#101820] sm:text-4xl">
            Explore Our Manufacturing Operations
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#44505e]">
            Select a section to inspect detailed facility layouts, product specifications, engineering
            innovations, or quality test procedures.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {manufacturingDestinations.map((dest) => {
            const Icon = dest.icon;
            return (
              <div
                key={dest.num}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d9dfe6] bg-white shadow-sm transition-all hover:border-[#1b4b96] hover:shadow-md"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                      src={dest.photo}
                      alt={dest.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/60 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur-xs">
                      {dest.num} · {dest.title}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                      {dest.statLabel}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#101820] group-hover:text-[#1b4b96]">
                      {dest.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-slate-700 italic">
                      &ldquo;{dest.headline}&rdquo;
                    </p>
                    <p className="mt-3 text-sm sm:text-base text-[#44505e] leading-relaxed">
                      {dest.desc}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#f1f4f8] bg-[#f8fafc] px-6 py-4 sm:px-8 flex items-center justify-between">
                  <SiteLink
                    to={dest.link}
                    className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#1b4b96] group-hover:text-[#143a75]"
                  >
                    {dest.linkText} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </SiteLink>
                  <span className="font-mono text-sm font-semibold text-[#556579]">{dest.stat}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Manufacturing Enquiry CTA */}
        <div className="mt-16 rounded-2xl border border-[#b8c9e5] bg-[#0e2a55] p-8 text-white sm:p-10 shadow-lg">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                Direct Engineering Collaboration
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold">
                Discuss Your Technical Specifications with Our Engineering Desk
              </h3>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/90 leading-relaxed">
                Whether you need custom container dimensional alterations, high-volume ISO fleets, or
                certified railway castings, our engineering team works directly from physical cargo parameters.
              </p>
            </div>
            <div className="shrink-0">
              <Button
                asChild
                className="h-11 rounded-md bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-white hover:text-[#0e2a55]"
              >
                <SiteLink to="/contact#enquiry-form">
                  Submit Technical Requirement &rarr;
                </SiteLink>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
