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
  // --- 16 Container Slides (Generic Category Descriptions per WP-5B.23A Policy) ---
  {
    id: "cont-01",
    type: "container",
    name: "Freight Container",
    category: "Freight Container",
    badge: "Freight Container",
    src: "/assets/containers/product-20ft-gp-container-01.png",
    alt: "Standard freight container on rail rake",
    caption: "Intermodal freight container engineered for containerized rail and road transit",
    link: "/products-applications#catalogue",
  },
  {
    id: "cont-02",
    type: "container",
    name: "Freight Container",
    category: "Freight Container",
    badge: "Freight Container",
    src: "/assets/containers/product-20ft-hc-end-open-01.jpg",
    alt: "Dry freight container in factory yard",
    caption: "Standard dry freight container manufactured for intermodal logistics",
    link: "/products-applications#catalogue",
  },
  {
    id: "cont-03",
    type: "container",
    name: "Specialised Freight Container",
    category: "Specialised Freight Container",
    badge: "Specialised Freight Container",
    src: "/assets/containers/product-20ft-hc-side-access-01.jpg",
    alt: "Specialised freight container with side access doors",
    caption: "Freight container configured with side access for industrial cargo handling",
    link: "/products-applications#catalogue",
  },
  {
    id: "cont-04",
    type: "container",
    name: "Industrial Freight Container",
    category: "Industrial Freight Container",
    badge: "Industrial Freight Container",
    src: "/assets/containers/product-40ft-hc-high-volume-01.png",
    alt: "Freight container during cargo loading",
    caption: "High-capacity freight container for volumetric and agricultural commodity transport",
    link: "/products-applications#catalogue",
  },
  {
    id: "cont-05",
    type: "container",
    name: "Specialised Freight Container",
    category: "Specialised Freight Container",
    badge: "Specialised Freight Container",
    src: "/assets/containers/product-40ft-dwarf-side-access-01.png",
    alt: "Specialised low-profile freight container",
    caption: "Low-profile freight container designed for electrified rail corridors",
    link: "/products-applications#dwarf",
  },
  {
    id: "cont-06",
    type: "container",
    name: "Industrial Freight Container",
    category: "Industrial Freight Container",
    badge: "Industrial Freight Container",
    src: "/assets/containers/product-40ft-open-top-coiltainer-01.jpeg",
    alt: "Industrial freight container in yard",
    caption: "Heavy-duty industrial container engineered for heavy cargo and bulk commodities",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-07",
    type: "container",
    name: "Industrial Freight Container",
    category: "Industrial Freight Container",
    badge: "Industrial Freight Container",
    src: "/assets/containers/product-40ft-hc-open-top-coiltainer-01.jpg",
    alt: "Open-top freight container with tarpaulin cover",
    caption: "Open-top industrial container facilitating overhead crane loading of heavy goods",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-08",
    type: "container",
    name: "Industrial Freight Container",
    category: "Industrial Freight Container",
    badge: "Industrial Freight Container",
    src: "/assets/containers/product-40ft-dwarf-open-top-coiltainer-01.png",
    alt: "Industrial freight container with side corrugated panels",
    caption: "Multi-commodity industrial container for mineral and general freight handling",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-09",
    type: "container",
    name: "Industrial Freight Container",
    category: "Industrial Freight Container",
    badge: "Industrial Freight Container",
    src: "/assets/containers/product-40ft-universal-openable-top-01.png",
    alt: "Industrial freight container with openable roof",
    caption: "Industrial container featuring openable roof sections for direct crane loading",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-10",
    type: "container",
    name: "Industrial Freight Container",
    category: "Industrial Freight Container",
    badge: "Industrial Freight Container",
    src: "/assets/containers/product-42ft-hc-open-coiltainer-8-5w-01.jpg",
    alt: "Extended length open-top freight container",
    caption: "Extended freight container engineered for long-length steel and structural products",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-11",
    type: "container",
    name: "Specialised Freight Container",
    category: "Specialised Freight Container",
    badge: "Specialised Freight Container",
    src: "/assets/containers/product-42ft-dwarf-open-top-timber-01.png",
    alt: "Dwarf container loaded on railway wagon",
    caption: "Specialised container designed for raw material transport and industrial logistics",
    link: "/products-applications#dwarf",
  },
  {
    id: "cont-12",
    type: "container",
    name: "Industrial Freight Container",
    category: "Industrial Freight Container",
    badge: "Industrial Freight Container",
    src: "/assets/containers/product-42ft-hc-cj-darcl-01.png",
    alt: "Industrial freight container with side access",
    caption: "Heavy industrial container with longitudinal side access for steel logistics",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-13",
    type: "container",
    name: "Industrial Freight Container",
    category: "Industrial Freight Container",
    badge: "Industrial Freight Container",
    src: "/assets/containers/product-42ft-hc-coil-tmt-01.jpg",
    alt: "Open-top steel freight container with side framing",
    caption: "Industrial container built for hot-rolled steel and reinforced metallurgical products",
    link: "/products-applications#coiltainers",
  },
  {
    id: "cont-14",
    type: "container",
    name: "Tank Container",
    category: "Tank Container",
    badge: "Tank Container",
    src: "/assets/containers/product-20ft-tank-container-01.jpg",
    alt: "ISO tank container in structural frame",
    caption: "Cylindrical tank container built for liquid commodities and bulk materials",
    link: "/products-applications#tank-hopper",
  },
  {
    id: "cont-15",
    type: "container",
    name: "Bulk Freight Container",
    category: "Bulk Freight Container",
    badge: "Bulk Freight Container",
    src: "/assets/containers/product-20ft-hopper-container-01.jpg",
    alt: "Hopper container with bottom discharge valves",
    caption: "Gravity-discharge container engineered for free-flowing bulk materials and grains",
    link: "/products-applications#tank-hopper",
  },
  {
    id: "cont-16",
    type: "container",
    name: "Specialised Freight Container",
    category: "Specialised Freight Container",
    badge: "Specialised Freight Container",
    src: "/assets/containers/product-cuboid-modular-parcel-box-01.png",
    alt: "Enclosed multi-tier freight container",
    caption: "Modular freight container engineered for parcel logistics and multi-tier transport",
    link: "/products-applications#cuboid",
  },

  // --- 5 Authentic Wagon Manufacturing & Rolling Stock Designs (Generic Category Descriptions) ---
  {
    id: "wagon-01",
    type: "wagon",
    name: "Railway Wagon Concept",
    category: "Railway Equipment",
    badge: "Wagon Concept",
    src: "/assets/wagons/Car Carrier 9 Car.png",
    alt: "Bi-level multi-deck auto car carrier wagon design",
    caption: "Heavy freight rail wagon design under engineering evaluation",
    link: "/facilities#shivlakha",
  },
  {
    id: "wagon-02",
    type: "wagon",
    name: "Railway Wagon Concept",
    category: "Railway Equipment",
    badge: "Wagon Concept",
    src: "/assets/wagons/New Container Wagon.png",
    alt: "Container flat wagon design",
    caption: "Heavy freight rail wagon design under engineering evaluation",
    link: "/facilities#shivlakha",
  },
  {
    id: "wagon-03",
    type: "wagon",
    name: "Railway Wagon Concept",
    category: "Railway Equipment",
    badge: "Wagon Concept",
    src: "/assets/wagons/Next-Generation Container Wagon Design.png",
    alt: "New wagon design concept visualization",
    caption: "Heavy freight rail wagon design under engineering evaluation",
    link: "/our-journey",
  },
  {
    id: "wagon-04",
    type: "wagon",
    name: "Railway Wagon Concept",
    category: "Railway Equipment",
    badge: "Wagon Concept",
    src: "/assets/wagons/RORO Wagon Container.png",
    alt: "Roll-on roll-off container wagon design",
    caption: "Heavy freight rail wagon design under engineering evaluation",
    link: "/facilities#shivlakha",
  },
  {
    id: "wagon-05",
    type: "wagon",
    name: "Railway Wagon Concept",
    category: "Railway Equipment",
    badge: "Wagon Concept",
    src: "/assets/wagons/Special Wagon Design3.png",
    alt: "Specialised railway freight wagon design",
    caption: "Heavy freight rail wagon design under engineering evaluation",
    link: "/facilities#shivlakha",
  },

  // --- 1 Approved National Rail Freight Banner ---
  {
    id: "banner-01",
    type: "banner",
    name: "Rail Freight Heritage",
    category: "Rail Freight Heritage",
    badge: "Commercial Double-Stack Dwarf Container Run — July 2018",
    src: "/assets/rail/Double-Stacked Eco Freight at Sunset.png",
    alt: "Double-stacked intermodal container train on Western Railway",
    caption: "Pioneer double-stack container unit train in commercial service on Western Railway",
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
              aria-label={isPlaying ? "Pause slideshow" : "Resume slideshow"}
              title={isPlaying ? "Pause slideshow" : "Resume slideshow"}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-2 py-1 text-[11px] font-mono text-white/90 hover:bg-white/20 transition-all cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3 w-3 text-amber-400" />
                  <span className="hidden md:inline">Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 text-emerald-400" />
                  <span className="hidden md:inline">Resume</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Progress Indicators Bar */}
      <div className="flex items-center justify-center border-t border-white/10 bg-[#050e1d] px-4 py-2 text-[11px] font-mono text-white/70">
        <div className="flex items-center justify-center gap-1.5 overflow-x-auto py-1 max-w-full scrollbar-none">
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
      </div>
    </div>
  );
}

