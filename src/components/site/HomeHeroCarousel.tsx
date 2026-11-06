import { useState, useEffect, useCallback, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight,
  Package,
  Train,
  Award,
} from "lucide-react";
import { SiteLink } from "./SiteLink";

export interface HeroCarouselSlide {
  id: string;
  type: "container" | "wagon" | "banner";
  name: string;
  category: string;
  badge: string;
  src: string;
  alt: string;
  caption: string;
  link: string;
}

/**
 * Approved Homepage Hero Carousel Slides:
 * - Exactly 16 distinct approved container types.
 *   (Container 17 is specifications-only; gap documented per management instructions).
 * - 5 authentic wagon manufacturing / product designs.
 * - 1 approved national rail freight banner.
 * Total: 22 authentic slides.
 */
export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  // --- 16 Distinct Approved Container Types (Direct Technical Designations) ---
  {
    id: "cont-01",
    type: "container",
    name: "20 Feet GP Container",
    category: "Standard ISO Container",
    badge: "30.5T Gross · ISO 1496 Series-1",
    src: "/assets/containers/20' ISO Container on rake.png",
    alt: "20 Feet GP Standard ISO Container on Rail Rake",
    caption: "ISO 1496 Series-1 general purpose dry freight container (28,250 kg max payload)",
    link: "/products-applications#catalogue",
  },
  {
    id: "cont-02",
    type: "container",
    name: "20 Feet HC Container",
    category: "Standard ISO Container",
    badge: "IRS DLH21X014 Certified · High Cube",
    src: "/assets/containers/DSC_1608.JPG.jpeg",
    alt: "20 Feet HC End Open Container",
    caption: "High-cube volumetric unit with IRS capacity certification (34,050 kg max payload)",
    link: "/products-applications#catalogue",
  },
  {
    id: "cont-03",
    type: "container",
    name: "20 Feet HC Side Access Container",
    category: "Specialised Container",
    badge: "Side Access · 1,510 mm Clear Opening",
    src: "/assets/containers/container-2.jpg",
    alt: "20 Feet HC Side Access Container",
    caption: "Dual-access container designed for rapid forklift loading in tight manufacturing bays",
    link: "/products-applications#catalogue",
  },
  {
    id: "cont-04",
    type: "container",
    name: "40 Feet HC Cotton Bale Container",
    category: "High-Cube Agricultural",
    badge: "84 Cu.m High-Cube Capacity",
    src: "/assets/containers/Relink Logistics Cotton Loading Showcase.png",
    alt: "40 Feet High Cube Cotton Bale Container (84 Cu.m)",
    caption: "Specialized internal height envelope for compressed cotton bales & agricultural cargo",
    link: "/products-applications#catalogue",
  },
  {
    id: "cont-05",
    type: "container",
    name: "40 Feet Side Access Dwarf Container",
    category: "Dwarf Low-Clearance",
    badge: "1,930 mm Dwarf · OHE Double-Stack",
    src: "/assets/containers/Dwarf Container.jpg",
    alt: "40 Feet Side Access Dwarf Container",
    caption: "1,930 mm low profile for double-stack transit under electrified overhead wires",
    link: "/products-applications#dwarf",
  },
  {
    id: "cont-06",
    type: "container",
    name: "40 Feet Open Top Coiltainer",
    category: "Heavy Coil Cargo",
    badge: "75T Payload · Cradle Well Design",
    src: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
    alt: "40 Feet Open Top Coiltainer",
    caption: "Heavy-duty open top with integrated structural cradle well for steel coils",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-07",
    type: "container",
    name: "40 Feet HC Open Top Coiltainer",
    category: "Heavy Metallurgy",
    badge: "80T Gross Rating · Open Top",
    src: "/assets/containers/model-07-hc-open-top-coiltainer.jpg",
    alt: "40 Feet HC Open Top Coiltainer",
    caption: "High-cube open top with 1,510 mm side doors for overhead crane coil loading",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-08",
    type: "container",
    name: "40 Feet Dwarf Open Top Coiltainer",
    category: "Dwarf Low-Clearance",
    badge: "73T Gross · Low-Height Dwarf Open Top",
    src: "/assets/containers/Salt  n multipurpose Containers.png",
    alt: "40 Feet Dwarf Open Top Coiltainer",
    caption: "Low-height open top with removable roof bow & tarpaulin for mineral & coil transport",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-09",
    type: "container",
    name: "40 Feet Universal Container, Openable Top",
    category: "Multi-Commodity Freight",
    badge: "Universal Openable Top · Removable Bows",
    src: "/assets/containers/model-09-universal-openable-top.png",
    alt: "40 Feet Universal Container, Openable Top",
    caption: "Universal openable roof and side doors enabling direct overhead crane loading",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-10",
    type: "container",
    name: "42 Feet HC Open Coiltainer (8′6″ Wide)",
    category: "Wide-Body Coiltainer",
    badge: "2,600 mm Wide-Body · 12m TMT Freight",
    src: "/assets/containers/model-10-42ft-hc-open-coiltainer-8-5w.jpg",
    alt: "42 Feet HC Open Coiltainer (8'6\" Wide)",
    caption: "Wide-body heavy coiltainer engineered to transport 12-meter TMT bar bundles",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-11",
    type: "container",
    name: "42 Feet Dwarf Open Top Container",
    category: "Dwarf Low-Clearance",
    badge: "68T Gross · Timber & Industrial Coils",
    src: "/assets/containers/40' Dwarf Container Wooden log.png",
    alt: "42 Feet Dwarf Open Top Container for Timber Logistics",
    caption: "Low-profile dwarf open top container built for heavy timber and industrial coils",
    link: "/products-applications#dwarf",
  },
  {
    id: "cont-12",
    type: "container",
    name: "42 Feet HC Open Top Coiltainer (8′ Wide)",
    category: "Heavy Coil Cargo",
    badge: "71 MT Chassis Rating · 42' High Cube",
    src: "/assets/containers/CJ DARCL42 feet contr.png",
    alt: "42 Feet HC Open Top Coiltainer (8' Wide)",
    caption: "Extended 42' length with 1,510 mm longitudinal side access for express steel freight",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-13",
    type: "container",
    name: "42 Feet HC for Coil and TMT Bars",
    category: "Specialized Steel Cargo",
    badge: "62.8T Max Payload · Rebar & Coil",
    src: "/assets/containers/model-13-42ft-hc-coil-tmt.jpg",
    alt: "42 Feet HC for Coil and TMT Bars",
    caption: "Purpose-designed for 12-meter TMT rebar bundles and concentrated hot-rolled coils",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-14",
    type: "container",
    name: "20 Feet Tank Container",
    category: "Liquid Bulk Logistics",
    badge: "31.00 m³ Vessel · ISO Cylindrical Tank",
    src: "/assets/containers/model-14-20ft-tank-container.jpg",
    alt: "20 Feet ISO Cylindrical Tank Container",
    caption: "Cylindrical ISO tank container for liquid chemicals and bulk liquid commodities",
    link: "/products-applications#tank-hopper",
  },
  {
    id: "cont-15",
    type: "container",
    name: "20 Feet Hopper Container",
    category: "Bulk Gravity Discharge",
    badge: "37.00 m³ Bulk Capacity · Gravity Discharge",
    src: "/assets/containers/model-15-20ft-hopper-container.jpg",
    alt: "20 Feet Bulk Hopper Container",
    caption: "Top hatch loading and bottom gravity discharge for cement, clinker, salt, and grains",
    link: "/products-applications#tank-hopper",
  },
  {
    id: "cont-16",
    type: "container",
    name: "CUBOID Container (Parcel & Automotive Box)",
    category: "Modular Rail Box",
    badge: "Modular Parcel Unit · 6 per BLC Wagon",
    src: "/assets/containers/Three-Tier Motorcycle Transport Container.png",
    alt: "CUBOID Container (Parcel, Two-Wheeler & Three-Wheeler Box)",
    caption: "Modular parcel box: carries 10 motorbikes per unit or 675 MT parcels per 45-wagon rake",
    link: "/products-applications#cuboid",
  },

  // --- 5 Authentic Wagon Manufacturing & Rolling Stock Designs ---
  {
    id: "wagon-01",
    type: "wagon",
    name: "Bi-Level Multi-Deck Auto Car Carrier Wagon",
    category: "Railway Rolling Stock",
    badge: "9 Car Capacity · Bi-Level Ramp",
    src: "/assets/wagons/Car Carrier 9 Car.png",
    alt: "Bi-Level Multi-Deck Auto Car Carrier Railway Wagon",
    caption: "High-capacity multi-deck automotive carrier wagon with automated roll-on roll-off tie-downs",
    link: "/facilities#shivlakha",
  },
  {
    id: "wagon-02",
    type: "wagon",
    name: "High-Speed Container Flat Wagon (BLC/BLCS)",
    category: "Railway Rolling Stock",
    badge: "Low Deck Platform · 100 km/h",
    src: "/assets/wagons/New Container Wagon.png",
    alt: "New Generation Low-Platform Container Flat Wagon",
    caption: "Low deck height container flat wagon engineered for double-stack transit under 25 kV OHE",
    link: "/facilities#shivlakha",
  },
  {
    id: "wagon-03",
    type: "wagon",
    name: "Next-Generation 25T Axle Load Container Wagon",
    category: "Rolling Stock Development",
    badge: "25T Axle Load · RDSO Stage-I",
    src: "/assets/wagons/Next-Generation Container Wagon Design.png",
    alt: "Next-Generation Heavy Freight Container Wagon 3D Render",
    caption: "High axle-load heavy freight container wagon rated for 25T axle load operations",
    link: "/our-journey",
  },
  {
    id: "wagon-04",
    type: "wagon",
    name: "Roll-On / Roll-Off (Ro-Ro) Intermodal Rail Wagon",
    category: "Rolling Stock Development",
    badge: "Intermodal Truck-on-Rail",
    src: "/assets/wagons/RORO Wagon Container.png",
    alt: "Roll-On Roll-Off Intermodal Rail Wagon",
    caption: "Direct roll-on roll-off loading for heavy commercial trucks and loaded road trailers",
    link: "/facilities#shivlakha",
  },
  {
    id: "wagon-05",
    type: "wagon",
    name: "Special Application Heavy Coil Freight Wagon",
    category: "Heavy Freight Wagon",
    badge: "Tailored Saddle Cradles",
    src: "/assets/wagons/Special Wagon Design3.png",
    alt: "Special Application Heavy Coil & Heavy Steel Freight Wagon",
    caption: "Reinforced underframe and contoured floor cradles for concentrated steel coil transport",
    link: "/facilities#shivlakha",
  },

  // --- 1 Approved National Rail Freight Banner ---
  {
    id: "banner-01",
    type: "banner",
    name: "Double-Stacked Eco Freight on Western Railway",
    category: "Rail Freight Heritage",
    badge: "Commercial Operation · July 2018",
    src: "/assets/rail/Double-Stacked Eco Freight at Sunset.png",
    alt: "Double-Stacked Container Freight Train on Western Railway",
    caption: "Pioneer commercial double-stack dwarf container unit train running under electrified OHE wires",
    link: "/our-journey",
  },
];

export function HomeHeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const totalSlides = HERO_CAROUSEL_SLIDES.length;

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mediaQuery.matches) {
        setIsPlaying(false);
      }
      const handleChange = (e: MediaQueryListEvent) => {
        if (e.matches) setIsPlaying(false);
      };
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  // 4.5-second automatic rotation interval (WP-5B.19)
  useEffect(() => {
    if (!isPlaying || isHovered || isFocused) return;

    const timer = setInterval(() => {
      goToNext();
    }, 4500);

    return () => clearInterval(timer);
  }, [isPlaying, isHovered, isFocused, goToNext]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToNext();
    }
  };

  // Touch navigation
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      goToNext();
    } else if (distance < -50) {
      goToPrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const currentSlide = HERO_CAROUSEL_SLIDES[currentIndex];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Kalyani Cast Tech Container and Wagon Product Showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden rounded-2xl border border-white/20 bg-slate-950 shadow-2xl backdrop-blur-md outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
    >
      {/* Screen reader live region */}
      <div className="sr-only" aria-live="polite">
        Slide {currentIndex + 1} of {totalSlides}: {currentSlide.name} ({currentSlide.category})
      </div>

      {/* Slide Image Container with Fixed Aspect Ratio (16/10) to eliminate CLS */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
        {HERO_CAROUSEL_SLIDES.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${totalSlides}: ${slide.name}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* Subtle Gradient Overlays for Text Contrast without Obscuring Images */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07162c]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#07162c]/40 via-transparent to-transparent pointer-events-none" />

              {/* Floating Top Category Badge */}
              <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-2 rounded-full border border-blue-400/40 bg-[#07162c]/90 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-blue-300 backdrop-blur-md shadow-md">
                {slide.type === "container" ? (
                  <Package className="h-3 w-3 text-blue-400" />
                ) : slide.type === "wagon" ? (
                  <Train className="h-3 w-3 text-amber-400" />
                ) : (
                  <Award className="h-3 w-3 text-emerald-400" />
                )}
                <span>{slide.category}</span>
              </div>

              {/* Floating Engineering Metric Badge */}
              <div className="absolute top-3.5 right-3.5 z-20 hidden xs:flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-[#07162c]/90 px-3 py-1 font-mono text-[11px] font-bold text-amber-300 backdrop-blur-md shadow-md">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span>{slide.badge}</span>
              </div>
            </div>
          );
        })}

        {/* Previous / Next Manual Navigation Controls */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous product slide"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#07162c]/80 text-white backdrop-blur-md shadow-lg transition-all hover:bg-white hover:text-[#07162c] focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={goToNext}
          aria-label="Next product slide"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#07162c]/80 text-white backdrop-blur-md shadow-lg transition-all hover:bg-white hover:text-[#07162c] focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Dynamic Industrial Caption Bar with Product Title & CTA */}
        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/15 bg-[#07162c]/95 px-4 py-3 backdrop-blur-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-xs">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-white text-sm truncate font-display">
                {currentSlide.name}
              </h2>
              <span className="hidden sm:inline text-white/40 font-mono">·</span>
              <span className="hidden sm:inline text-amber-300 font-mono text-[11px]">
                {currentSlide.badge}
              </span>
            </div>
            <p className="mt-0.5 text-white/75 text-[11px] leading-tight line-clamp-1 font-mono">
              {currentSlide.caption}
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            {/* Direct Product Link CTA */}
            <SiteLink
              to={currentSlide.link}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-300 hover:text-white transition-colors"
            >
              <span>Explore</span>
              <ArrowRight className="h-3 w-3" />
            </SiteLink>

            {/* Play/Pause Control Button */}
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause automatic carousel rotation" : "Resume automatic carousel rotation"}
              title={isPlaying ? "Pause rotation (every 4.5s)" : "Resume rotation"}
              className="inline-flex items-center gap-1 rounded-md border border-white/20 bg-white/10 px-2 py-1 text-[11px] font-mono text-white/90 hover:bg-white/20 transition-all cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3 w-3 text-amber-400" />
                  <span className="hidden md:inline">4.5s Auto</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 text-emerald-400" />
                  <span className="hidden md:inline">Paused</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Progress Indicators & Slide Counter Bar */}
      <div className="flex items-center justify-between border-t border-white/10 bg-[#050e1d] px-4 py-2 text-[11px] font-mono text-white/70">
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-[70%] scrollbar-none">
          {HERO_CAROUSEL_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}: ${slide.name}`}
              className={`h-1.5 transition-all rounded-full cursor-pointer ${
                index === currentIndex
                  ? "w-6 bg-blue-400"
                  : "w-1.5 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <div className="font-semibold text-white/80 shrink-0">
          <span>{String(currentIndex + 1).padStart(2, "0")}</span>
          <span className="text-white/40"> / </span>
          <span>{String(totalSlides).padStart(2, "0")}</span>
        </div>
      </div>
    </div>
  );
}

