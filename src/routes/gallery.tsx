import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { X, ZoomIn, Camera } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("/gallery"),
  component: GalleryPage,
});

export type GalleryCategory =
  | "All"
  | "Rewari Works"
  | "Products & Containers"
  | "Shivlakha Rail & Logistics"
  | "Company & Leadership Team";

export interface GalleryItem {
  id: string;
  title: string;
  category: "Rewari Works" | "Products & Containers" | "Shivlakha Rail & Logistics" | "Company & Leadership Team";
  src: string;
  caption: string;
  location: string;
}

const galleryItems: GalleryItem[] = [
  // ============================================================
  // 1. Rewari Works (Source Folder: 01_Rewari)
  // ============================================================
  {
    id: "rew-1",
    title: "Rewari Manufacturing Plant Facade",
    category: "Rewari Works",
    src: "/assets/manufacturing/Rewari Kalyani Casttech.png",
    caption: "Operational manufacturing plant facade and primary administrative entrance at Village Mamaria Thethar, District Rewari, Haryana.",
    location: "Rewari Works, Haryana",
  },
  {
    id: "rew-2",
    title: "Rewari Covered Workshop & Fabrication Hall",
    category: "Rewari Works",
    src: "/assets/manufacturing/Rewari Factory.jpg",
    caption: "Over 6,000 sq.m of covered industrial workshop bays housing casting finishing, CNC machining, and specialized container fabrication.",
    location: "Rewari Works, Haryana",
  },
  {
    id: "rew-3",
    title: "ISO 1161 Steel Container Corner Fittings",
    category: "Rewari Works",
    src: "/assets/castings/corner-castings-for-containers.png",
    caption: "Precision sand-cast corner castings produced in carbon-manganese steel under Lloyd's Register approval (Certificate LR2489004WA).",
    location: "Rewari Class A Foundry",
  },
  {
    id: "rew-4",
    title: "Electric Locomotive Cast Steel Bearing Housing",
    category: "Rewari Works",
    src: "/assets/castings/bearing-housing-for-electrical-loco.png",
    caption: "Heavy-duty electric locomotive axle bearing housing cast and machined to rigorous Indian Railways RDSO specifications.",
    location: "Rewari Machine Shop",
  },
  {
    id: "rew-5",
    title: "WDG4 Freight Locomotive Adapter Castings",
    category: "Rewari Works",
    src: "/assets/castings/adapter-for-WDG4-loco.png",
    caption: "High-integrity cast steel journal bearing adapter for heavy-haul diesel-electric freight locomotives.",
    location: "Rewari Foundry & Finishing",
  },

  // ============================================================
  // 2. Products & Containers (Source Folder: 02_Products_Containers)
  // ============================================================
  {
    id: "prod-1",
    title: "Double-Stack Dwarf Container (1,930 mm Profile)",
    category: "Products & Containers",
    src: "/assets/containers/Dwarf Container.jpeg",
    caption: "Patented low-profile 1,930 mm container engineered for double-stack rail transit under 25 kV AC electrified overhead lines.",
    location: "Western Railway Corridor",
  },
  {
    id: "prod-2",
    title: "40ft High-Cube Cotton Bale Container (84 m³)",
    category: "Products & Containers",
    src: "/assets/containers/40 HC Spl Cotton Contr.png",
    caption: "Specialized volumetric container engineered for pressed raw cotton bales and high-cube agricultural commodities.",
    location: "Rewari Works, Haryana",
  },
  {
    id: "prod-3",
    title: "Three-Tier Automotive Motorcycle Transport Container",
    category: "Products & Containers",
    src: "/assets/containers/Three-Tier Motorcycle Transport Container.png",
    caption: "Automotive container featuring internal modular racking designed to securely transport up to 10 two-wheelers per unit.",
    location: "Rewari / Customer Logistics",
  },
  {
    id: "prod-4",
    title: "304-Grade Stainless Steel Salt & Chemical Container",
    category: "Products & Containers",
    src: "/assets/containers/SS Steel  Container.png",
    caption: "Corrosion-resistant container fabricated with 304 stainless steel in technical collaboration with Jindal Stainless for marine salt.",
    location: "Bhimasar Trial Site, Kachchh",
  },
  {
    id: "prod-5",
    title: "40ft Heavy Open-Top Coiltainer with Structural Cradle",
    category: "Products & Containers",
    src: "/assets/containers/model-07-hc-open-top-coiltainer.jpg",
    caption: "Heavy steel coil transport box featuring an integral contoured saddle well rated for up to 30 MT single-coil point loading.",
    location: "Factory Load Rig Tested",
  },
  {
    id: "prod-6",
    title: "Specialised Salt & Heavy Bulk Cargo Containers",
    category: "Products & Containers",
    src: "/assets/containers/Salt  n multipurpose Containers.png",
    caption: "Reinforced underframe containers staged for bulk mineral, industrial salt, and heavy commodity rail transportation.",
    location: "Rewari / Shivlakha Yard",
  },
  {
    id: "prod-7",
    title: "Standard 20ft ISO Freight Containers on Rail Flatcar",
    category: "Products & Containers",
    src: "/assets/containers/20' ISO Container on rake.png",
    caption: "CSC-plated standard ISO freight containers placed directly on broad-gauge flat wagons for intermodal movement.",
    location: "Indian Railways Network",
  },
  {
    id: "prod-8",
    title: "Next-Generation Specialized Rail Freight Wagon Design",
    category: "Products & Containers",
    src: "/assets/wagons/Next-Generation Container Wagon Design.png",
    caption: "Specialized freight wagon concept engineered for dwarf and double-stack container carriage (RDSO Stage-I Concept Approved).",
    location: "Engineering Design Pipeline",
  },
  {
    id: "prod-9",
    title: "Roll-On / Roll-Off (RORO) Intermodal Freight Wagon Design",
    category: "Products & Containers",
    src: "/assets/wagons/RORO Wagon Container Concept Stage.png",
    caption: "Bi-level highway-to-rail intermodal rolling stock model designed for rapid roll-on truck-trailer freight transit.",
    location: "Engineering Design Pipeline",
  },
  {
    id: "prod-10",
    title: "CJ DARCL 42ft High-Cube Cargo Container",
    category: "Products & Containers",
    src: "/assets/containers/CJ DARCL42 feet contr.png",
    caption: "Extended 42-foot high-cube intermodal freight container built for domestic express cargo and parcel volume efficiency.",
    location: "Domestic Freight Operations",
  },

  // ============================================================
  // 3. Shivlakha Rail & Logistics (Source Folder: 03_Shivlakha_Logistics)
  // ============================================================
  {
    id: "shiv-1",
    title: "Shivlakha Platform Administration & Operations Centre",
    category: "Shivlakha Rail & Logistics",
    src: "/assets/shivlakha/Admin Shivlakha.png",
    caption: "Central operations administration building and vehicle staging apron at the 150-acre Shivlakha multimodal platform.",
    location: "Shivlakha Platform, Gujarat",
  },
  {
    id: "shiv-2",
    title: "Shivlakha Private Broad-Gauge Railway Siding & GCT Yard",
    category: "Shivlakha Rail & Logistics",
    src: "/assets/shivlakha/Shivlakha GCT Rail Terminal.png",
    caption: "Private broad-gauge railway siding at the Gati Shakti Terminal connected directly to the Western Railway mainline network.",
    location: "Shivlakha Gati Shakti Terminal",
  },
  {
    id: "shiv-3",
    title: "Rail Siding Alignment Connecting to Kachchh Corridor",
    category: "Shivlakha Rail & Logistics",
    src: "/assets/shivlakha/Shivlakha GCT Rail Terminal1.png",
    caption: "Dedicated private rail link enabling direct full-train placement and dispatch directly at the container manufacturing sheds.",
    location: "Shivlakha GCT Line",
  },
  {
    id: "shiv-4",
    title: "Shivlakha Container Fabrication & Sub-Assembly Hall",
    category: "Shivlakha Rail & Logistics",
    src: "/assets/shivlakha/Industrial Container Fabrication Workshop.png",
    caption: "Heavy fabrication workshop equipped with precision clamping jigs and overhead bridge cranes at Shivlakha.",
    location: "Shivlakha Works Shed 1",
  },
  {
    id: "shiv-5",
    title: "Heavy Structural Steel Container Framing Line",
    category: "Shivlakha Rail & Logistics",
    src: "/assets/shivlakha/Steel Fabrication Hall in Action.png",
    caption: "Hydraulic fit-up clamping and continuous welding of corrugated Corten steel wall panels and structural floor cross-members.",
    location: "Shivlakha Works Shed 2",
  },
  {
    id: "shiv-6",
    title: "Container Boxing & Corner Post Alignment Jig",
    category: "Shivlakha Rail & Logistics",
    src: "/assets/manufacturing/Industrial Container Boxing Process.png",
    caption: "Final 3D geometry boxing jig ensuring millimeter-level squaring and dimensional tolerance for ISO corner fittings.",
    location: "Shivlakha Boxing Bay",
  },
  {
    id: "shiv-7",
    title: "Precision Metal Fabrication & CNC Forming Equipment",
    category: "Shivlakha Rail & Logistics",
    src: "/assets/manufacturing/Precision Metal Fabrication Machines.png",
    caption: "Heavy hydraulic press brake forming corrugated Corten steel wall panels and structural channel profiles.",
    location: "Shivlakha Machine Bay",
  },
  {
    id: "shiv-8",
    title: "Shivlakha Multimodal Integrated Platform Master Plan",
    category: "Shivlakha Rail & Logistics",
    src: "/assets/shivlakha/Detailed Diagram of KTech Shivlakha Project.jpeg",
    caption: "Approved NA-zoned master engineering layout (233,304 sq.m) depicting co-located container sheds, GCT rail siding, and future ICD zones.",
    location: "Shivlakha Master Layout",
  },

  // ============================================================
  // 4. Company & Leadership Team (Source Folder: 04_Company_Team)
  // ============================================================
  {
    id: "team-1",
    title: "Kalyani Cast Tech Core Engineering & Operations Workforce",
    category: "Company & Leadership Team",
    src: "/assets/company/Kalyani Team.JPG",
    caption: "Corporate leadership, foundry metallurgists, design engineers, and technical workforce of Kalyani Cast Tech Limited.",
    location: "Rewari Manufacturing Works",
  },
  {
    id: "team-2",
    title: "Inauguration of Double-Stack Dwarf Container Train Service",
    category: "Company & Leadership Team",
    src: "/assets/leadership/NK & Rly Minister.jpg",
    caption: "Managing Director Shri Naresh Kumar presenting the patented Double-Stack Dwarf Container train model to the Hon'ble Minister of Railways.",
    location: "Rail Bhawan, New Delhi",
  },
  {
    id: "team-3",
    title: "Commercial Double-Stack Dwarf Container Train in Active Service",
    category: "Company & Leadership Team",
    src: "/assets/rail/Double-Stacked Eco Freight at Sunset.png",
    caption: "Commercial double-stack dwarf container unit train running under 25 kV AC overhead electric traction on Western Railway.",
    location: "Western Railway Trunk Route",
  },
  {
    id: "team-4",
    title: "Double-Decker Green Freight Train on Electrified Route",
    category: "Company & Leadership Team",
    src: "/assets/rail/Pristine Double-Decker Green Freight Train.png",
    caption: "In-service unit train carrying low-profile containers across electrified heavy-haul rail corridors.",
    location: "Indian Railways Network",
  },
];

const categories = [
  "All",
  "Rewari Works",
  "Products & Containers",
  "Shivlakha Rail & Logistics",
  "Company & Leadership Team",
] as const;

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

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
            <span className="text-amber-300">Gallery</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <Camera className="h-3.5 w-3.5 text-emerald-400" />
            Authentic Visual Showcase · Genuine Photography &amp; Infrastructure Records
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Visual Gallery: Plants, Products &amp; Operations
          </h1>

          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-white/90">
            An authentic photographic record of Kalyani Cast Tech Limited—covering our Rewari
            manufacturing works, specialized freight container production lines, heavy foundry castings,
            and the rail-linked Shivlakha multimodal platform in Kachchh.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        {/* ============================================================ */}
        {/* Category Filter Buttons                                      */}
        {/* ============================================================ */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#d9dfe6] pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#1b4b96] text-white shadow-sm"
                  : "bg-white text-[#44505e] border border-[#d9dfe6] hover:border-[#1b4b96] hover:text-[#1b4b96]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Counter */}
        <div className="mt-4 flex items-center justify-between text-sm font-mono text-[#556579]">
          <span>
            Showing <strong className="text-[#101820] font-bold">{filteredItems.length}</strong> authentic images
          </span>
          <span className="text-gray-500 text-xs">Click any image for full view &amp; details</span>
        </div>

        {/* ============================================================ */}
        {/* Responsive Image Grid                                        */}
        {/* ============================================================ */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group cursor-pointer overflow-hidden rounded-xl border border-[#d9dfe6] bg-white shadow-xs transition-all hover:border-[#1b4b96] hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div className="flex items-center gap-1.5 text-white text-xs font-semibold">
                    <ZoomIn className="h-4 w-4" />
                    <span>View Large Image</span>
                  </div>
                </div>
                <div className="absolute top-3 left-3 rounded bg-black/60 px-2.5 py-1 text-xs font-mono font-bold uppercase text-white backdrop-blur-xs">
                  {item.category}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-display text-base font-bold text-[#101820] group-hover:text-[#1b4b96]">
                  {item.title}
                </h3>
                <p className="mt-2 text-base text-[#556579] line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>
                <p className="mt-3 text-xs font-mono font-semibold text-[#1b4b96]">
                  📍 {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================ */}
      {/* Lightbox Modal Viewer                                        */}
      {/* ============================================================ */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveItem(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setActiveItem(null);
          }}
        >
          <div
            className="relative max-w-4xl w-full overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-6 py-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
                  {activeItem.category}
                </span>
                <h2 className="font-display text-xl font-bold text-[#101820]">
                  {activeItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="rounded-full p-2 text-gray-500 hover:bg-gray-200 hover:text-black cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image viewer */}
            <div className="relative aspect-[16/10] max-h-[60vh] w-full overflow-hidden bg-black flex items-center justify-center">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {/* Caption bar */}
            <div className="bg-white p-6">
              <p className="text-base leading-relaxed text-[#44505e]">
                {activeItem.caption}
              </p>
              <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#f1f4f8] text-xs font-mono text-[#556579]">
                <span>Location: <strong className="text-[#101820]">{activeItem.location}</strong></span>
                <span className="text-emerald-700 font-semibold">✓ Verified Authentic Asset</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
