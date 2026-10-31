import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content/site";
import { SiteLink } from "@/components/site/SiteLink";
import { Button } from "@/components/ui/button";
import { X, ZoomIn, ArrowRight, Eye, Camera } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("/gallery"),
  component: GalleryPage,
});

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Manufacturing Facilities"
    | "Container Products"
    | "Manufacturing Processes"
    | "Engineering & Innovation"
    | "Foundry and Corner Castings"
    | "Shivlakha Integrated Platform"
    | "Events and Milestones";
  src: string;
  caption: string;
  location: string;
}

const galleryItems: GalleryItem[] = [
  // 1. Manufacturing Facilities
  {
    id: "fac-1",
    title: "Rewari Works Plant Facade",
    category: "Manufacturing Facilities",
    src: "/assets/manufacturing/Rewari Kalyani Casttech.jpeg",
    caption: "5-acre operational manufacturing plant facade at Village Mamaria Thethar, District Rewari, Haryana.",
    location: "Rewari Works, Haryana",
  },
  {
    id: "fac-2",
    title: "Rewari Factory Fabrication Hall",
    category: "Manufacturing Facilities",
    src: "/assets/manufacturing/Rewari Factory.jpg",
    caption: ">6,000 sq.m covered workshop space across 4 specialized fabrication, machining, and painting sheds.",
    location: "Rewari Works, Haryana",
  },
  {
    id: "fac-3",
    title: "Shivlakha Administration Building & Yard",
    category: "Manufacturing Facilities",
    src: "/assets/shivlakha/Admin Shivlakha.jpeg",
    caption: "Central operations administration building and container handling apron at the 114-acre Shivlakha platform.",
    location: "Shivlakha, Gujarat",
  },

  // 2. Container Products
  {
    id: "prod-1",
    title: "Specialised Salt & Multipurpose Containers",
    category: "Container Products",
    src: "/assets/containers/Salt  n multipurpose Containers.png",
    caption: "Heavy-duty bulk cargo containers in the assembly yard, engineered with reinforced underframes.",
    location: "Rewari / Shivlakha",
  },
  {
    id: "prod-2",
    title: "Double-Stack Dwarf Container",
    category: "Container Products",
    src: "/assets/containers/Dwarf Container.jpeg",
    caption: "Pioneering 1,930 mm height low-profile container engineered for double-stack movement under 25 kV AC OHE wires.",
    location: "Indian Railways Network",
  },
  {
    id: "prod-3",
    title: "Standard 20ft & 40ft ISO Freight Containers",
    category: "Container Products",
    src: "/assets/containers/ISO Container.png",
    caption: "Standard ISO dry freight container built to ISO 1496 Series-1 specifications with 9-high stacking rigidity.",
    location: "Rewari Works, Haryana",
  },
  {
    id: "prod-4",
    title: "Special 40ft High-Cube Cotton Bale Container (84 m³)",
    category: "Container Products",
    src: "/assets/containers/40 HC Spl Cotton Contr.png",
    caption: "High-cube container with 84 Cu.m volume capacity engineered specifically for 34 MT pressed cotton bales.",
    location: "Rewari Works, Haryana",
  },
  {
    id: "prod-5",
    title: "Three-Tier Motorcycle Transport Container",
    category: "Container Products",
    src: "/assets/containers/Three-Tier Motorcycle Transport Container.png",
    caption: "Automotive logistics container fitted with modular internal racking for secure two-wheeler distribution.",
    location: "Rewari Works, Haryana",
  },
  {
    id: "prod-6",
    title: "Domestic Bulk Salt Containers in Stacking Yard",
    category: "Container Products",
    src: "/assets/containers/Domestic Salt Containers.jpeg",
    caption: "Heavy-duty bulk containers engineered for chemical and marine salt transport across Gujarat rail corridors.",
    location: "Shivlakha Yard, Gujarat",
  },

  // 3. Manufacturing Processes
  {
    id: "proc-1",
    title: "Steel Fabrication Hall in Active Assembly",
    category: "Manufacturing Processes",
    src: "/assets/manufacturing/Steel Fabrication Hall in Action.jpeg",
    caption: "Active container base frame jig line and side wall fit-up under hydraulic clamping.",
    location: "Rewari Works Shed 2",
  },
  {
    id: "proc-2",
    title: "Industrial Container Boxing & Welding Process",
    category: "Manufacturing Processes",
    src: "/assets/manufacturing/Industrial Container Boxing Process.jpeg",
    caption: "Sub-assembly fit-up and certified MIG welding on main corner posts and header rails.",
    location: "Rewari Works Shed 3",
  },
  {
    id: "proc-3",
    title: "Precision Metal Fabrication & CNC Stamping",
    category: "Manufacturing Processes",
    src: "/assets/manufacturing/Precision Metal Fabrication Machines.jpeg",
    caption: "Heavy hydraulic press brake forming corrugated Corten steel wall panels and structural channel profiles.",
    location: "Rewari Works, Haryana",
  },
  {
    id: "proc-4",
    title: "Containers Exiting Enclosed Paint Booth",
    category: "Manufacturing Processes",
    src: "/assets/manufacturing/Contrs Coming Out from Paint Booth.jpg",
    caption: "Finished containers emerging after zinc-rich primer and polyurethane weather-resistant top coating.",
    location: "Rewari Works Shed 4",
  },

  // 4. Engineering & Innovation
  {
    id: "inn-1",
    title: "304-Grade Stainless Steel Salt Container",
    category: "Engineering & Innovation",
    src: "/assets/containers/SS Steel  Container.png",
    caption: "Stainless steel corrosion-resistant container engineered with Jindal Stainless for bulk marine salt (2.6 MT tare).",
    location: "Bhimasar Trial Site, Kachchh",
  },
  {
    id: "inn-2",
    title: "Next-Generation Rolling Stock Wagon Concept",
    category: "Engineering & Innovation",
    src: "/assets/containers/Next-Generation Container Wagon Design.png",
    caption: "Low-platform railway container flat wagon secured RDSO Stage-I Concept Approval on 26 October 2026.",
    location: "Shivlakha Works Pipeline",
  },
  {
    id: "inn-3",
    title: "40ft Heavy Open-Top Coiltainer with Internal Well",
    category: "Engineering & Innovation",
    src: "/assets/containers/model-07-hc-open-top-coiltainer.jpg",
    caption: "Engineered heavy-duty coiltainer with built-in cradles rated for 36 MT lift and 71 MT chassis load.",
    location: "Rewari Works Rig Tested",
  },

  // 5. Foundry and Corner Castings
  {
    id: "cast-1",
    title: "ISO 1161 Container Corner Castings",
    category: "Foundry and Corner Castings",
    src: "/assets/castings/corner-castings-for-containers.png",
    caption: "Lloyd's Register approved container corner castings (Certificate LR2489004WA) in carbon-manganese steel.",
    location: "Rewari Class A Foundry",
  },
  {
    id: "cast-2",
    title: "Railway Locomotive Cast Bearing Housing",
    category: "Foundry and Corner Castings",
    src: "/assets/castings/bearing-housing-for-electrical-loco.png",
    caption: "Machined cast steel axle bearing housing produced for Indian Railways electrical locomotives.",
    location: "Rewari Foundry Machine Shop",
  },
  {
    id: "cast-3",
    title: "WDG4 Freight Locomotive Adapter Castings",
    category: "Foundry and Corner Castings",
    src: "/assets/castings/adapter-for-WDG4-loco.png",
    caption: "High-integrity structural steel adapter casting for heavy freight diesel-electric locomotives.",
    location: "Rewari Foundry Machine Shop",
  },

  // 6. Shivlakha Integrated Platform
  {
    id: "shiv-1",
    title: "Shivlakha 720 m Broad-Gauge Rail Siding",
    category: "Shivlakha Integrated Platform",
    src: "/assets/shivlakha/Shivlakha GCT Rail Terminal.jpeg",
    caption: "Full-rake 720 m × 30 m broad-gauge private rail siding connected directly to Western Railway mainline (Code: KEGS).",
    location: "Shivlakha GCT, Kachchh",
  },
  {
    id: "shiv-2",
    title: "Private Broad-Gauge Railway Track & Siding Line",
    category: "Shivlakha Integrated Platform",
    src: "/assets/shivlakha/Shivlakha GCT Rail Terminal1.png",
    caption: "Track alignment connecting the container fabrication hall directly to Indian Railways mainline at Chitrod.",
    location: "Shivlakha GCT, Kachchh",
  },
  {
    id: "shiv-3",
    title: "Shivlakha Terminal Operations Apron",
    category: "Shivlakha Integrated Platform",
    src: "/assets/shivlakha/Admin Shivlakha.png",
    caption: "Heavy concrete container staging yard alongside the broad-gauge siding for direct rake placement.",
    location: "Shivlakha GCT, Kachchh",
  },
  {
    id: "shiv-4",
    title: "Shivlakha 114-Acre Isometric Master Site Plan",
    category: "Shivlakha Integrated Platform",
    src: "/assets/shivlakha/shivlakha-isometric-masterplan.jpg",
    caption: "Approved NA-zoned master plan (233,304 sq.m) showing co-located manufacturing, GCT siding, ICD, and wagon shops.",
    location: "Shivlakha Master Plan",
  },

  // 7. Events and Milestones
  {
    id: "ev-1",
    title: "Commercial Rake Inauguration by Railway Minister",
    category: "Events and Milestones",
    src: "/assets/company/NK & Rly Minister.jpg",
    caption: "First commercial rake flagged off at Shivlakha GCT on 15 September 2026 by Hon'ble Minister of Railways Shri Ashwini Vaishnaw.",
    location: "Shivlakha GCT, Gujarat",
  },
  {
    id: "ev-2",
    title: "Double-Stack Dwarf Container Train Service",
    category: "Events and Milestones",
    src: "/assets/rail/Double-Stacked Eco Freight at Sunset.jpeg",
    caption: "First commercial double-stack dwarf container freight service operating under electrified wires (July 2018).",
    location: "Western Railway Corridor",
  },
  {
    id: "ev-3",
    title: "Kalyani Cast Tech Core Engineering Team",
    category: "Events and Milestones",
    src: "/assets/company/Kalyani Team.JPG",
    caption: "Technical leadership and engineering staff at Rewari Manufacturing Works.",
    location: "Rewari Works, Haryana",
  },
];

const categories = [
  "All",
  "Manufacturing Facilities",
  "Container Products",
  "Manufacturing Processes",
  "Engineering & Innovation",
  "Foundry and Corner Castings",
  "Shivlakha Integrated Platform",
  "Events and Milestones",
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

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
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
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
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
        <div className="mt-4 flex items-center justify-between text-xs font-mono text-[#556579]">
          <span>
            Showing <strong className="text-[#101820]">{filteredItems.length}</strong> authentic images
          </span>
          <span className="text-gray-400">Click any image for full view &amp; details</span>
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
                  <div className="flex items-center gap-1.5 text-white text-xs font-medium">
                    <ZoomIn className="h-4 w-4" />
                    <span>View Large Image</span>
                  </div>
                </div>
                <div className="absolute top-3 left-3 rounded bg-black/60 px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-white backdrop-blur-xs">
                  {item.category}
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-display text-sm font-bold text-[#101820] group-hover:text-[#1b4b96]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[#556579] line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>
                <p className="mt-2 text-[11px] font-mono text-[#1b4b96]">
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
            <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-6 py-3.5">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1b4b96]">
                  {activeItem.category}
                </span>
                <h2 className="font-display text-lg font-bold text-[#101820]">
                  {activeItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="rounded-full p-1.5 text-gray-500 hover:bg-gray-200 hover:text-black cursor-pointer"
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
              <p className="text-sm leading-relaxed text-[#44505e]">
                {activeItem.caption}
              </p>
              <div className="mt-3 flex items-center justify-between pt-3 border-t border-[#f1f4f8] text-xs font-mono text-[#556579]">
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

