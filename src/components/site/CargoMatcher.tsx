import { useState } from "react";
import {
  Boxes,
  Train,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Scale,
  Maximize2,
  Sparkles,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./SiteLink";

export interface CommodityOption {
  id: string;
  name: string;
  iconName: string;
  recommendedMode: string;
  matchedModelId: number;
  matchedName: string;
  matchedCategory: string;
  image: string;
  externalDim: string;
  internalDim: string;
  maxPayload: string;
  cubicCapacity: string;
  grossWeight: string;
  roiCallout: string;
  roiSub: string;
  operatingFeatures: string[];
  enquiryParam: string;
}

export const COMMODITIES: CommodityOption[] = [
  {
    id: "steel-coils",
    name: "Hot-Rolled Steel Coils & TMT Bars",
    iconName: "Layers",
    recommendedMode: "Heavy 71 MT Chassis / EOT Crane Loading",
    matchedModelId: 6,
    matchedName: "40ft Heavy Open-Top Coiltainer (Model 06)",
    matchedCategory: "Heavy Metallurgy Freight",
    image: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
    externalDim: "12,192 +0/-10 × 2,438 +0/-5 × 2,591 +0/-5 mm (40' × 8' × 8.5')",
    internalDim: "12,084 +0/-10 × 2,347 +0/-5 × 2,152 +0/-5 mm",
    maxPayload: "75,000 kg / 165,347 lb (Rated for 71 MT chassis)",
    cubicCapacity: "61.03 m³ / 2,155 cu.ft",
    grossWeight: "80,000 kg / 176,369 lb",
    roiCallout: "75,000 kg Payload & 71 MT Chassis Rating",
    roiSub: "Integrated transversal V-shaped cradles support coil placement without external wooden dunnage, designed for overhead EOT crane loading.",
    operatingFeatures: [
      "88,888 kg stacking load test per corner post",
      "Operational ratings: Lift-On/Lift-Off 36 MT · Chassis operation 71 MT",
      "Removable roof bows with all-weather tarpaulin tie-downs",
      "Tested to ISO 1496 Series-1 structural test protocol",
    ],
    enquiryParam: "Hot-Rolled Steel Coils & TMT Bars (Model 06 Coiltainer)",
  },
  {
    id: "industrial-salt",
    name: "Industrial Salt & Marine Chemicals",
    iconName: "Boxes",
    recommendedMode: "Stainless Steel Anti-Corrosion / Bulk Top-Loading",
    matchedModelId: 8,
    matchedName: "20ft SS Salt Container (2.6 MT Tare) & 40ft Dwarf Open-Top",
    matchedCategory: "Corrosion-Resistant Bulk & Coastal Cargo",
    image: "/assets/containers/Salt  n multipurpose Containers.png",
    externalDim: "6,058 × 2,438 × 2,590 mm (20' SS) / 12,192 × 2,600 × 1,930 mm (40' Dwarf)",
    internalDim: "5,900 × 2,346 × 2,389 mm (20') / 12,032 × 2,488 × 1,650 mm (40')",
    maxPayload: "27,900 kg (20' SS · 2.6 MT Tare) / 67,000 kg (40' Dwarf)",
    cubicCapacity: "33.07 m³ (20' SS) / 49.40 m³ (40' Dwarf)",
    grossWeight: "30,500 kg (20' SS) / 73,000 kg (40' Dwarf)",
    roiCallout: "2.6 MT Tare Weight · 304-Grade Stainless Steel · Anti-Corrosion",
    roiSub: "Developed in collaboration with Jindal Stainless and trialed at Bhimasar, Gandhidham. 304-grade stainless body eliminates corrosion from raw marine salt, maintaining 2.6 MT tare weight (2,600 kg) with ISO 1496 Series-1, CSC 1972, IRS, and Lloyd's Register certification.",
    operatingFeatures: [
      "304-Grade stainless steel shell preventing corrosive marine salt degradation",
      "Ultra-light 2.6 MT tare weight (2,600 kg) maximizing payload per wagon",
      "Field-trialed at Bhimasar, Gandhidham with bulk salt producers",
      "Statutory approvals: ISO 1496 Series-1, CSC 1972, IRS & Lloyd's Register",
    ],
    enquiryParam: "20ft SS Salt Container (2.6 MT Tare) & Model 08 Dwarf",
  },
  {
    id: "cotton-bales",
    name: "Cotton Bales & Textiles",
    iconName: "Boxes",
    recommendedMode: "High-Cube Volume Maximization",
    matchedModelId: 4,
    matchedName: "40ft High Cube Cotton Bale Container (Model 04)",
    matchedCategory: "Volumetric Agricultural Cargo",
    image: "/assets/containers/Relink Logistics Cotton Loading Showcase.png",
    externalDim: "12,192 +0/-10 × 2,438 +0/-5 × 2,896 +0/-5 mm (40' × 8' × 9.5')",
    internalDim: "12,027 +0/-10 × 2,350 +0/-5 × 2,692 +0/-5 mm",
    maxPayload: "35,300 kg / 77,823 lb",
    cubicCapacity: "76.09 m³ (Standard ISO) / up to 84.00 m³ (Cotton bale configuration)",
    grossWeight: "40,000 kg / 88,185 lb",
    roiCallout: "Volumetric High-Cube Packing Configuration",
    roiSub: "High-cube internal clearance engineered to fit compressed cotton bales with full 2,594 mm door opening height for forklift stuffing.",
    operatingFeatures: [
      "76.09 m³ standard ISO volume (up to 84.00 m³ specialized bale packing)",
      "Engineered floor load rating of 7,260 kg (16,006 lb) for forklift stuffing",
      "Full 2,594 mm door opening height for efficient bale stacking",
      "IRS DLH21X014 capacity certification baseline",
    ],
    enquiryParam: "Cotton Bales & Volumetric Cargo (Model 04)",
  },
  {
    id: "auto-two-wheelers",
    name: "Two-Wheelers, Three-Wheelers & Parcels",
    iconName: "Train",
    recommendedMode: "Full BLC Wagon Rake (45 Wagons)",
    matchedModelId: 16,
    matchedName: "CUBOID 12.5 m³ Modular Parcel Box (Model 16)",
    matchedCategory: "Automotive & Parcel Rail Cargo",
    image: "/assets/containers/Three-Tier Motorcycle Transport Container.png",
    externalDim: "2,750 × 2,400 × 2,100 mm",
    internalDim: "2,600 × 2,280 × 1,950 mm",
    maxPayload: "2,500 kg per box (15,000 kg per BLC wagon / 6 boxes)",
    cubicCapacity: "12.50 m³ per unit (75.0 m³ per BLC wagon)",
    grossWeight: "3,500 kg per box",
    roiCallout: "2,160 Motorbikes or 810 Three-Wheelers per 45-Wagon Rake",
    roiSub: "6 CUBOID boxes lock securely onto 1 standard BLC flat wagon. Modular multi-tier ramps eliminate wooden crating and transit scratching.",
    operatingFeatures: [
      "Transports 8–10 motorbikes or 3 three-wheelers per CUBOID box",
      "Roll-on wheel chocks and high-tensile ratchet lashing points",
      "Fast 5-minute forklift loading onto standard railway BLC flats",
      "Lockable tamper-evident steel enclosure for high-value parcel freight",
    ],
    enquiryParam: "CUBOID Automotive & Parcel Boxes (Model 16)",
  },
  {
    id: "ceramics-tiles",
    name: "Ceramics & Vitrified Tiles",
    iconName: "Layers",
    recommendedMode: "Electrified Double-Stack Rail (Low OHE Clearance)",
    matchedModelId: 5,
    matchedName: "40ft Side-Access Dwarf Container (Model 05)",
    matchedCategory: "Double-Stack Intermodal Range",
    image: "/assets/containers/SS Steel  Container.png",
    externalDim: "12,192 × 2,600 × 1,930 mm (40' × 8.5' × 6.3')",
    internalDim: "12,032 × 2,488 × 1,810 mm",
    maxPayload: "31,700 kg / 69,886 lb",
    cubicCapacity: "54.10 m³ / 1,911 cu.ft",
    grossWeight: "36,000 kg / 79,366 lb",
    roiCallout: "~400 kg Lighter FRP Floor + Double-Stack OHE Clearance",
    roiSub: "Proprietary in-house FRP composite floor saves ~400 kg tare weight for heavier palletised tile payloads; 1,510 mm longitudinal side doors permit rapid side-forklift stuffing.",
    operatingFeatures: [
      "1,930 mm height clears electrified 25kV OHE wires in double-stack rakes",
      "2,600 mm wide-body interior fits two standard Euro/Indian pallets side-by-side",
      "7,260 kg floor strength tested for heavy electric forklift axle loads",
      "Continuous stainless steel internal lashing points",
    ],
    enquiryParam: "Ceramics & Vitrified Tiles (Model 05 Dwarf)",
  },
  {
    id: "cement-flyash",
    name: "Bulk Cement, Flyash & Clinker",
    iconName: "Boxes",
    recommendedMode: "Top-Loading / Bottom-Discharge Bulk",
    matchedModelId: 15,
    matchedName: "20ft Bulk Hopper Container with Discharge Hatch (Model 15)",
    matchedCategory: "Dry Bulk Hopper Range",
    image: "/assets/containers/model-15-20ft-hopper-container.jpg",
    externalDim: "6,058 × 2,438 × 2,896 mm (20' × 8' × 9'6\")",
    internalDim: "5,898 × 2,352 × 2,698 mm",
    maxPayload: "32,700 kg / 72,091 lb",
    cubicCapacity: "37.00 m³ / 1,307 cu.ft",
    grossWeight: "36,500 kg / 80,469 lb",
    roiCallout: "Rapid Gravity Discharge (<15 Mins / Container)",
    roiSub: "473 × 2,730 mm top roof hatch and bottom slide gate discharge eliminate costly rotary tippler cranes and manual bagging for flyash and cement.",
    operatingFeatures: [
      "Steep internal hopper slope angles ensuring zero material retention",
      "Airtight top hatch seals prevent airborne dust during high-speed transit",
      "Compatible with conventional BLC flat rakes and road trailers",
      "Heavy-duty locking gate mechanisms with safety padlock brackets",
    ],
    enquiryParam: "Bulk Cement, Flyash & Clinker (Model 15 Hopper)",
  },
  {
    id: "liquid-chemicals",
    name: "Liquid Chemicals",
    iconName: "Boxes",
    recommendedMode: "Full BLC Wagon Rake (45 Wagons)",
    matchedModelId: 14,
    matchedName: "20ft ISO Cylindrical Tank Container (Model 14)",
    matchedCategory: "Intermodal Liquid Logistics",
    image: "/assets/containers/model-14-20ft-tank-container.jpg",
    externalDim: "6,058 × 2,438 × 2,591 mm (20' × 8' × 8'6\")",
    internalDim: "Cylindrical Vessel Inner Dia: 2,400 mm",
    maxPayload: "32,400 kg / 71,430 lb",
    cubicCapacity: "31.00 m³ / 8,189 US Gallons",
    grossWeight: "36,600 kg / 80,689 lb",
    roiCallout: "31,000-Litre Stainless Vessel & Steam Heat Channels",
    roiSub: "Cylindrical stainless steel vessel mounted in an ISO external structural framework, enabling intermodal transfer between ship, rail, and road without re-pumping.",
    operatingFeatures: [
      "High-grade SS 316L / 304 tank shell with external thermal insulation",
      "Steam heating channel jackets and bottom discharge butterfly valves",
      "Top inspection manhole with pressure-vacuum relief assemblies",
      "Calibrated to IMDG, ADR, and ISO 1496-3 requirements",
    ],
    enquiryParam: "Liquid Chemicals & Tank Containers (Model 14)",
  },
  {
    id: "rail-castings",
    name: "Railway Rolling-Stock Castings",
    iconName: "Layers",
    recommendedMode: "Heavy 71 MT Chassis / EOT Crane Loading",
    matchedModelId: 1,
    matchedName: "Rewari Class A Foundry Components & Standard Containers",
    matchedCategory: "Cast Metallurgy & Component Range",
    image: "/assets/castings/corner-castings-for-containers.png",
    externalDim: "20 kg to 2,000 kg Piece Weight Castings",
    internalDim: "Machined to RDSO (Rolling Stock) & DIN 17182 Tolerances",
    maxPayload: "IS 12117:1996 Class A / Lloyd's Register Certified",
    cubicCapacity: "High-Tensile Cast Steel & SG Ductile Iron",
    grossWeight: "ISO 1161 & Proprietary Dwarf Corner Fittings",
    roiCallout: "Backward-Integrated Foundry: 20 kg to 2,000 kg Castings",
    roiSub: "In-house 2,000 kg induction melting, computerized heat treatment, and Lloyd's Register approved corner fittings guarantee zero supply-chain delays for rolling stock builders.",
    operatingFeatures: [
      "WDG4 locomotive bogie adapters and electric loco bearing housings",
      "Graded cast-iron brake blocks and coach buffer plungers",
      "Container corner fittings approved to ISO 1161 by Lloyd's Register",
      "Chemical spectrograph and -45°C sub-zero Charpy impact testing",
    ],
    enquiryParam: "Railway Castings & Foundry Components",
  },
];

export const OPERATING_MODES = [
  "Electrified Double-Stack Rail (Low OHE Clearance)",
  "Heavy 71 MT Chassis / EOT Crane Loading",
  "High-Cube Volume Maximization",
  "Full BLC Wagon Rake (45 Wagons)",
  "Top-Loading / Bottom-Discharge Bulk",
];

export function CargoMatcher({ className = "" }: { className?: string }) {
  const [selectedCommodityId, setSelectedCommodityId] = useState<string>("steel-coils");
  const [selectedMode, setSelectedMode] = useState<string>(
    "Heavy 71 MT Chassis / EOT Crane Loading",
  );

  const matched =
    COMMODITIES.find((c) => c.id === selectedCommodityId) || COMMODITIES[0];

  function handleCommoditySelect(com: CommodityOption) {
    setSelectedCommodityId(com.id);
    setSelectedMode(com.recommendedMode);
  }

  return (
    <section
      id="cargo-matcher"
      data-testid="cargo-matcher-tool"
      className={`scroll-mt-28 rounded-2xl border border-[#b8c9e5] bg-gradient-to-b from-[#0e2a55] via-[#0a1f3d] to-[#07162c] p-6 sm:p-10 text-white shadow-xl ${className}`}
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end border-b border-white/15 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
              Interactive B2B Engineering Selector
            </span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl lg:text-4xl text-white">
            Cargo-to-Container &amp; Wagon Matcher
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-white/80 max-w-2xl leading-relaxed">
            Select your physical freight commodity and operating corridor mode to receive an instant
            hardware recommendation, structural load specifications, and volumetric ROI metrics.
          </p>
        </div>
        <div className="rounded-lg bg-white/10 border border-white/20 px-3.5 py-1.5 font-mono text-xs font-semibold text-amber-300 shrink-0">
          Step 1 of 3: Interactive Configuration
        </div>
      </div>

      {/* Step 1: Select Commodity */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-3">
          <label className="block font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
            Step 1: Select Physical Freight Commodity
          </label>
          <span className="text-xs text-white/60 font-mono hidden sm:inline">
            Click commodity card to view tailored hardware &amp; specs
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {COMMODITIES.map((c) => {
            const isSelected = c.id === selectedCommodityId;
            return (
              <button
                key={c.id}
                type="button"
                data-testid={`commodity-btn-${c.id}`}
                onClick={() => handleCommoditySelect(c)}
                className={`group relative flex min-h-[88px] items-center gap-3.5 rounded-xl p-3.5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#1b4b96] border-2 border-emerald-400 text-white shadow-xl ring-2 ring-emerald-400/40"
                    : "bg-white/5 border border-white/20 text-white/85 hover:bg-white/10 hover:border-white/40 hover:text-white"
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isSelected
                      ? "bg-emerald-500 text-white shadow-md"
                      : "bg-white/10 text-white/70 group-hover:bg-white/20 group-hover:text-white"
                  }`}
                >
                  <Boxes className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[15px] font-bold leading-snug text-white">
                    {c.name}
                  </span>
                  <span
                    className={`mt-1 block font-mono text-xs font-medium truncate ${
                      isSelected ? "text-emerald-300" : "text-white/60"
                    }`}
                  >
                    {c.matchedCategory}
                  </span>
                </div>
                {isSelected && (
                  <span className="absolute top-2.5 right-2.5 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Select Operating / Route Mode */}
      <div className="mt-8">
        <label className="block font-mono text-xs font-bold uppercase tracking-wider text-amber-300 mb-3">
          Step 2: Select Operating Corridor &amp; Handling Mode
        </label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {OPERATING_MODES.map((mode) => {
            const isSelected = mode === selectedMode;
            return (
              <button
                key={mode}
                type="button"
                data-testid={`mode-btn-${mode.replace(/\s+/g, "-").toLowerCase()}`}
                onClick={() => setSelectedMode(mode)}
                className={`group relative flex min-h-[88px] flex-col justify-between rounded-xl p-3.5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#143a75] border-2 border-emerald-400 text-white shadow-xl ring-2 ring-emerald-400/40"
                    : "bg-white/5 border border-white/20 text-white/85 hover:bg-white/10 hover:border-white/40 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-md ${
                      isSelected ? "bg-emerald-500 text-white" : "bg-white/10 text-white/60"
                    }`}
                  >
                    <Train className="h-4 w-4" />
                  </div>
                  {isSelected && (
                    <span className="rounded bg-emerald-500/25 border border-emerald-400/60 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                      Selected
                    </span>
                  )}
                </div>
                <span className="mt-2 text-[15px] font-bold leading-snug text-white">
                  {mode}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Matched KCT Hardware Output Card */}
      <div className="mt-8 rounded-xl border border-emerald-500/40 bg-white/5 p-6 backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-white/15 pb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 font-mono text-xs font-bold text-white">
              ✓
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
              Step 3: Matched KCT Hardware Solution
            </span>
          </div>
          <span className="rounded bg-white/10 px-3 py-1 font-mono text-[11px] font-bold text-amber-300">
            {matched.matchedCategory}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Hardware Photograph & Badge */}
          <div className="lg:col-span-5 flex flex-col overflow-hidden rounded-xl border border-white/20 bg-slate-900 shadow-md">
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
              <img
                src={matched.image}
                alt={matched.matchedName}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute top-2.5 left-2.5 rounded bg-[#0e2a55]/95 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300 backdrop-blur-sm">
                Approved KCT Configuration
              </div>
            </div>
            <div className="bg-[#07162c] px-4 py-2 text-xs font-mono text-white/80 border-t border-white/10 flex items-center justify-between">
              <span>{matched.matchedName}</span>
              <span className="text-amber-400 font-bold">{matched.grossWeight}</span>
            </div>
          </div>

          {/* Technical Specs & ROI Callout */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Technical Capability Callout Banner */}
              <div className="rounded-lg border border-amber-400/30 bg-amber-500/10 p-3.5 text-amber-200">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-amber-300">
                  <TrendingUp className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>Key Engineering Highlight: {matched.roiCallout}</span>
                </div>
                <p className="mt-1 text-xs text-white/90 leading-relaxed">
                  {matched.roiSub}
                </p>
              </div>

              {/* Preliminary Matching Engineering Notice */}
              <div className="mt-3 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-mono text-white/70 leading-relaxed">
                <strong className="text-amber-300 font-sans font-semibold">Preliminary Engineering Match:</strong> Automated recommendation is an indicative preliminary fit for initial feasibility review. Final equipment selection requires detailed review of loading method, cargo density, axle loads, and route clearances.
              </div>

              {/* 4-Cell Engineering Specification Grid */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-white/10 p-3 border border-white/10">
                  <span className="block font-mono text-xs text-white/70 uppercase">
                    External Dimensions
                  </span>
                  <span className="mt-0.5 block font-mono font-bold text-white text-sm">
                    {matched.externalDim}
                  </span>
                </div>

                <div className="rounded-lg bg-white/10 p-3 border border-white/10">
                  <span className="block font-mono text-xs text-white/70 uppercase">
                    Internal Dimensions
                  </span>
                  <span className="mt-0.5 block font-mono font-bold text-white text-sm">
                    {matched.internalDim}
                  </span>
                </div>

                <div className="rounded-lg bg-white/10 p-3 border border-white/10">
                  <span className="block font-mono text-xs text-white/70 uppercase">
                    Maximum Payload
                  </span>
                  <span className="mt-0.5 block font-mono font-bold text-emerald-400 text-sm">
                    {matched.maxPayload}
                  </span>
                </div>

                <div className="rounded-lg bg-white/10 p-3 border border-white/10">
                  <span className="block font-mono text-xs text-white/70 uppercase">
                    Cubic Capacity
                  </span>
                  <span className="mt-0.5 block font-mono font-bold text-amber-300 text-sm">
                    {matched.cubicCapacity}
                  </span>
                </div>
              </div>

              {/* Operating Features */}
              <div className="mt-5">
                <span className="font-mono text-xs font-bold uppercase tracking-wide text-white/80 block mb-2">
                  Structural &amp; Operational Features:
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-white/90">
                  {matched.operatingFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-sm leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-white/15">
              <Button
                asChild
                className="h-11 rounded-lg bg-[#1b4b96] px-6 text-sm font-bold text-white hover:bg-[#143a75] shadow-md transition-all hover:shadow-lg"
              >
                <SiteLink
                  to={`/contact?subject=${encodeURIComponent(
                    `Commercial Enquiry: ${matched.enquiryParam}`,
                  )}#enquiry-form`}
                >
                  Enquire for {matched.name} &rarr;
                </SiteLink>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-lg border-white/30 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white hover:text-[#0e2a55] transition-all"
              >
                <a href="#catalogue">
                  Inspect in Full Catalogue
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

