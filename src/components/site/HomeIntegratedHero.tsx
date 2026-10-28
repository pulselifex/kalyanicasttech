import { useState, useEffect, useCallback, useRef } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Package,
  Train,
  Factory,
  Layers,
  ChevronRight,
  ShieldCheck,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./SiteLink";

interface CapabilityPillar {
  id: string;
  tabLabel: string;
  badge: string;
  badgeColor: string;
  title: string;
  sub: string;
  image: string;
  alt: string;
  specs: { label: string; value: string }[];
  ctaText: string;
  ctaLink: string;
}

const pillars: CapabilityPillar[] = [
  {
    id: "containers",
    tabLabel: "Special & ISO Containers",
    badge: "16 Configurations · 6,000 Annual Capacity",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40",
    title: "Freight Containers Engineered Around Physical Cargo",
    sub: "Rewari Manufacturing Works · 5 Acres · Full-Scale Physical Test Rig",
    image: "/assets/containers/Salt  n multipurpose Containers.png",
    alt: "Kalyani Cast Tech specialized freight containers in assembly yard",
    specs: [
      { label: "Standard Dry", value: "20' & 40' ISO Standard & High-Cube (36.5T M.G.W.)" },
      { label: "Dwarf Double-Stack", value: "40' & 42' Dwarf (2,600 × 1,930 mm) · 71T Payload" },
      { label: "Coiltainers", value: "Heavy Open-Top with Integrated Steel Saddles" },
      { label: "Specialised", value: "CUBOID 12.5 m³, Tanks, Hoppers & Vehicle Transporters" },
    ],
    ctaText: "Explore 16 Container Models",
    ctaLink: "/products-applications",
  },
  {
    id: "shivlakha",
    tabLabel: "GCT Rail Terminal",
    badge: "Active Broad-Gauge Siding · Kachchh",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-400/40",
    title: "Gati Shakti Cargo Terminal (GCT) & Rail Logistics",
    sub: "Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat – 370145, India",
    image: "/assets/shivlakha/Shivlakha GCT Rail Terminal.png",
    alt: "Kalyani Cast Tech active broad-gauge rail siding at Shivlakha platform",
    specs: [
      { label: "Dual Rail Siding", value: "720 m Broad-Gauge Handling Length (Direct IR mainline)" },
      { label: "North Platform", value: "720 m (L) × 30 m (W) Container Staging Wharf" },
      { label: "Rail Mainline Junction", value: "7.33 km from Chitrod Junction on the Mundra–Kandla–Palanpur Corridor" },
      { label: "Port Corridors", value: "Approx. 68 km to Deendayal (Kandla) Port · Approx. 132 km to Mundra Port" },
    ],
    ctaText: "Explore Shivlakha Platform & Siding",
    ctaLink: "/shivlakha-rail-logistics",
  },
  {
    id: "foundry",
    tabLabel: "Class A Foundry",
    badge: "IS 12117 Class A · Lloyd's Register",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-400/40",
    title: "Ferrous Foundry & Rolling-Stock Metallurgy",
    sub: "Rewari Foundry Division · 2,000 kg & 1,000 kg Induction Furnaces",
    image: "/assets/castings/corner-castings-for-containers.png",
    alt: "Container corner castings cast in-house to ISO 1161",
    specs: [
      { label: "Corner Castings", value: "ISO 1161 Approved by Lloyd's Register & IRS" },
      { label: "Single Pour Weight", value: "20 kg to 2,000 kg Machined Ferrous Castings" },
      { label: "Locomotive Gear", value: "WDG4/WAP7 Motor Adapters, Axle Boxes, Brake Shoes" },
      { label: "Testing Rig", value: "Full-Scale ISO 1496 Series-1 Structural Test Rig" },
    ],
    ctaText: "Foundry & Quality Standards",
    ctaLink: "/manufacturing",
  },
  {
    id: "wagons",
    tabLabel: "Wagons & Multi-Modal",
    badge: "Phased Expansion Pipeline",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-400/40",
    title: "Railway Wagons & Integrated Inland Container Depot (ICD)",
    sub: "Shivlakha Rail & Logistics Platform Expansion",
    image: "/assets/wagons/Efficient Car Carrier Wagon Infographic.png",
    alt: "Kalyani Cast Tech next-generation railway wagon portfolio",
    specs: [
      { label: "Car Carriers", value: "Bi-Level Auto Wagon for High-Volume OEM Movement" },
      { label: "Container Flats", value: "Next-Gen BLCS Rakes for ISO & Dwarf Double-Stack" },
      { label: "Roll-on / Roll-off", value: "Truck-on-Train Ro-Ro Rakes for Highway Decongestion" },
      { label: "Inland Depot (ICD)", value: "Integrated Customs Bonded Area & South 720m Platform" },
    ],
    ctaText: "Review Railway Wagon Range",
    ctaLink: "/products-applications#wagons",
  },
];

export function HomeIntegratedHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % pillars.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(nextSlide, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide]);

  const activePillar = pillars[activeIdx];

  return (
    <section className="relative overflow-hidden bg-[#07162c] text-white">
      {/* Background Subtle Gradient & Grid Pattern */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 40%, rgba(27,75,150,0.35) 0%, rgba(7,22,44,0.95) 70%, #050e1d 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* ========================================================== */}
          {/* LEFT AUTHORITY COLUMN (7 Cols on LG)                      */}
          {/* ========================================================== */}
          <div className="lg:col-span-6 xl:col-span-7">
            {/* Statutory Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>BSE SME: 544023 · Incorporated 2012 · Rewari (Haryana) &amp; Shivlakha (Gujarat)</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl">
              Engineering Solutions{" "}
              <br />
              <span className="text-[#5b8def]">for Cargo Movement</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              We manufacture standard and special-application freight containers, produce ferrous
              castings for rail and industry, and operate a rail-linked cargo platform with broad-gauge
              sidings at Shivlakha in Kachchh, Gujarat.
            </p>

            {/* 3 Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-lg bg-[#1b4b96] px-6 text-xs sm:text-sm font-bold text-white shadow-lg transition-all hover:bg-[#143a75] hover:shadow-xl hover:-translate-y-0.5"
              >
                <SiteLink to="/products-applications">
                  Explore 16 Container Models <ArrowRight className="ml-2 h-4 w-4" />
                </SiteLink>
              </Button>
              <Button
                asChild
                size="lg"
                className="h-12 rounded-lg border border-white/30 bg-white/10 px-6 text-xs sm:text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white hover:text-[#07162c]"
              >
                <SiteLink to="/shivlakha-rail-logistics">
                  Explore Shivlakha Rail Platform
                </SiteLink>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="h-12 rounded-lg text-xs sm:text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white"
              >
                <SiteLink to="/contact#enquiry-form">
                  Send a Business Enquiry &rarr;
                </SiteLink>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-white/15 pt-6 sm:grid-cols-4 text-[11px] text-white/75">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Rewari Works (5 Acres)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>720m BG Rail Siding</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>IS 12117 Class A Foundry</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>IRS &amp; Lloyd&apos;s Approved</span>
              </div>
            </div>
          </div>

          {/* ========================================================== */}
          {/* RIGHT INTERACTIVE 4-PILLAR VISUAL STAGE (5/6 Cols)        */}
          {/* ========================================================== */}
          <div
            className="lg:col-span-6 xl:col-span-5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/5 shadow-2xl backdrop-blur-md">
              {/* Pillar Switcher Navigation Bar */}
              <div className="grid grid-cols-4 border-b border-white/15 bg-[#0a1f3d]/90 text-[11px] font-mono">
                {pillars.map((p, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setActiveIdx(idx)}
                      className={`relative flex flex-col items-center justify-center px-2 py-3 text-center transition-all ${
                        isActive
                          ? "bg-[#1b4b96] font-bold text-white shadow-inner"
                          : "text-white/70 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="truncate w-full">{p.tabLabel}</span>
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Pillar Image Stage */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
                <img
                  key={activePillar.id}
                  src={activePillar.image}
                  alt={activePillar.alt}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07162c] via-[#07162c]/40 to-transparent" />

                {/* Badge Overlay */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`inline-block rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${activePillar.badgeColor}`}
                  >
                    {activePillar.badge}
                  </span>
                </div>
              </div>

              {/* Pillar Information Details */}
              <div className="p-5 sm:p-6 bg-[#07162c]/90 border-t border-white/10">
                <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                  {activePillar.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#5b8def]">{activePillar.sub}</p>

                {/* Technical Specs List */}
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
                  {activePillar.specs.map((spec, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded bg-white/5 border border-white/10 p-2.5 backdrop-blur-sm"
                    >
                      <span className="block font-mono text-[10px] font-bold uppercase text-white/50">
                        {spec.label}
                      </span>
                      <span className="mt-0.5 block font-medium text-white/90 leading-tight">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Strip */}
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <SiteLink
                    to={activePillar.ctaLink}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 hover:underline"
                  >
                    <span>{activePillar.ctaText}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </SiteLink>

                  <div className="flex items-center gap-1.5">
                    {pillars.map((_, i) => (
                      <button
                        key={i}
                        aria-label={`Switch to pillar ${i + 1}`}
                        onClick={() => setActiveIdx(i)}
                        className={`h-1.5 rounded-full transition-all ${
                          i === activeIdx ? "w-6 bg-emerald-400" : "w-2 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick-Link Navigation Strip */}
      <div className="border-t border-white/15 bg-[#050e1d]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
          <SiteLink
            to="/products-applications"
            className="flex items-center gap-3 px-5 py-3.5 text-xs font-semibold text-white/80 hover:bg-white/5 hover:text-white"
          >
            <Package className="h-4 w-4 text-[#5b8def]" />
            <span>Containers &amp; Wagons</span>
          </SiteLink>
          <SiteLink
            to="/manufacturing"
            className="flex items-center gap-3 px-5 py-3.5 text-xs font-semibold text-white/80 hover:bg-white/5 hover:text-white"
          >
            <Award className="h-4 w-4 text-[#5b8def]" />
            <span>Rewari Plant Works</span>
          </SiteLink>
          <SiteLink
            to="/shivlakha-rail-logistics"
            className="flex items-center gap-3 px-5 py-3.5 text-xs font-semibold text-white/80 hover:bg-white/5 hover:text-white"
          >
            <Train className="h-4 w-4 text-amber-400" />
            <span>Shivlakha GCT Platform</span>
          </SiteLink>
          <SiteLink
            to="/investor-relations"
            className="flex items-center gap-3 px-5 py-3.5 text-xs font-semibold text-white/80 hover:bg-white/5 hover:text-white"
          >
            <ShieldCheck className="h-4 w-4 text-[#5b8def]" />
            <span>BSE Disclosures</span>
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
