import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import {
  HomeHeroCarousel,
  HERO_CAROUSEL_SLIDES,
} from "@/components/site/HomeHeroCarousel";

describe("HomeHeroCarousel Component (WP-5B.13 Workstream A)", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // Default matchMedia for prefers-reduced-motion: false
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("contains exactly 22 approved slides (16 distinct container types, 5 wagons, 1 banner)", () => {
    expect(HERO_CAROUSEL_SLIDES).toHaveLength(22);

    const containerSlides = HERO_CAROUSEL_SLIDES.filter((s) => s.type === "container");
    const wagonSlides = HERO_CAROUSEL_SLIDES.filter((s) => s.type === "wagon");
    const bannerSlides = HERO_CAROUSEL_SLIDES.filter((s) => s.type === "banner");

    expect(containerSlides).toHaveLength(16);
    expect(wagonSlides).toHaveLength(5);
    expect(bannerSlides).toHaveLength(1);
  });

  it("ensures container slides use approved generic categories without unverified model claims", () => {
    const containerSlides = HERO_CAROUSEL_SLIDES.filter((s) => s.type === "container");
    expect(containerSlides).toHaveLength(16);

    const allowedCategories = [
      "Freight Container",
      "Specialised Freight Container",
      "Industrial Freight Container",
      "Tank Container",
      "Bulk Freight Container",
    ];

    containerSlides.forEach((slide) => {
      expect(allowedCategories).toContain(slide.name);
      expect(allowedCategories).toContain(slide.category);
      // Ensure unverified technical ratings and dimensions are stripped
      expect(slide.name).not.toMatch(/\b(GP|HC|Coiltainer|Model \d+|CUBOID)\b/i);
      expect(slide.badge).not.toMatch(/\b(\d+T|\d+ MT|\d+ mm|\d+ Cu\.m|\d+ m³)\b/i);
    });
  });

  it("ensures all 5 approved wagon models use the Railway Wagon Concept generic designation", () => {
    const wagonSlides = HERO_CAROUSEL_SLIDES.filter((s) => s.type === "wagon");
    expect(wagonSlides).toHaveLength(5);
    wagonSlides.forEach((slide) => {
      expect(slide.name).toBe("Railway Wagon Concept");
      expect(slide.category).toBe("Railway Equipment");
      expect(slide.badge).toBe("Wagon Concept");
      expect(slide.caption).toBe("Heavy freight rail wagon design under engineering evaluation");
    });
  });

  it("renders the carousel with initial slide and accessible region", () => {
    render(<HomeHeroCarousel />);
    const region = screen.getByRole("region", {
      name: /Kalyani Cast Tech Container and Wagon Product Showcase/i,
    });
    expect(region).toBeInTheDocument();

    // Initial slide headline & live region
    expect(screen.getByRole("heading", { name: "Freight Container" })).toBeInTheDocument();
    expect(screen.getByText(/Slide 1 of 22/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Intermodal freight container engineered for containerized rail and road transit/i)
    ).toBeInTheDocument();
  });

  it("automatically advances slides every 4.5 seconds (4500 ms)", () => {
    render(<HomeHeroCarousel />);

    expect(screen.getByText(/Slide 1 of 22/i)).toBeInTheDocument();

    // Advance timer by 4500 ms
    act(() => {
      vi.advanceTimersByTime(4500);
    });

    // Should now be slide 2
    expect(screen.getByText(/Slide 2 of 22/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Standard dry freight container manufactured for intermodal logistics/i)
    ).toBeInTheDocument();

    // Advance by another 4500 ms
    act(() => {
      vi.advanceTimersByTime(4500);
    });

    // Should now be slide 3
    expect(screen.getByText(/Slide 3 of 22/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Freight container configured with side access for industrial cargo handling/i)
    ).toBeInTheDocument();
  });

  it("supports manual previous and next navigation controls", () => {
    render(<HomeHeroCarousel />);

    const nextBtn = screen.getByRole("button", { name: /Next product slide/i });
    const prevBtn = screen.getByRole("button", { name: /Previous product slide/i });

    // Click next
    fireEvent.click(nextBtn);
    expect(screen.getByText(/Slide 2 of 22/i)).toBeInTheDocument();

    // Click prev back to initial
    fireEvent.click(prevBtn);
    expect(screen.getByText(/Slide 1 of 22/i)).toBeInTheDocument();

    // Click prev wraps to last slide (22)
    fireEvent.click(prevBtn);
    expect(screen.getByText(/Slide 22 of 22/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Rail Freight Heritage" })
    ).toBeInTheDocument();
  });

  it("pauses on hover and resumes when hover ends", () => {
    render(<HomeHeroCarousel />);
    const region = screen.getByRole("region", {
      name: /Kalyani Cast Tech Container and Wagon Product Showcase/i,
    });

    // Hover pauses
    fireEvent.mouseEnter(region);
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    // Should still be slide 1
    expect(screen.getByText(/Slide 1 of 22/i)).toBeInTheDocument();

    // Mouse leave resumes
    fireEvent.mouseLeave(region);
    act(() => {
      vi.advanceTimersByTime(4500);
    });
    expect(screen.getByText(/Slide 2 of 22/i)).toBeInTheDocument();
  });

  it("pauses on focus and resumes on blur", () => {
    render(<HomeHeroCarousel />);
    const region = screen.getByRole("region", {
      name: /Kalyani Cast Tech Container and Wagon Product Showcase/i,
    });

    // Focus pauses
    fireEvent.focus(region);
    act(() => {
      vi.advanceTimersByTime(9000);
    });
    expect(screen.getByText(/Slide 1 of 22/i)).toBeInTheDocument();

    // Blur resumes
    fireEvent.blur(region);
    act(() => {
      vi.advanceTimersByTime(4500);
    });
    expect(screen.getByText(/Slide 2 of 22/i)).toBeInTheDocument();
  });

  it("toggles play/pause via dedicated control button", () => {
    render(<HomeHeroCarousel />);
    const pauseBtn = screen.getByRole("button", { name: /Pause slideshow/i });

    // Click to pause
    fireEvent.click(pauseBtn);
    act(() => {
      vi.advanceTimersByTime(9000);
    });
    expect(screen.getByText(/Slide 1 of 22/i)).toBeInTheDocument();

    // Click to resume
    const resumeBtn = screen.getByRole("button", { name: /Resume slideshow/i });
    fireEvent.click(resumeBtn);
    act(() => {
      vi.advanceTimersByTime(4500);
    });
    expect(screen.getByText(/Slide 2 of 22/i)).toBeInTheDocument();
  });

  it("supports keyboard arrow navigation", () => {
    render(<HomeHeroCarousel />);
    const region = screen.getByRole("region", {
      name: /Kalyani Cast Tech Container and Wagon Product Showcase/i,
    });

    fireEvent.keyDown(region, { key: "ArrowRight" });
    expect(screen.getByText(/Slide 2 of 22/i)).toBeInTheDocument();

    fireEvent.keyDown(region, { key: "ArrowLeft" });
    expect(screen.getByText(/Slide 1 of 22/i)).toBeInTheDocument();
  });

  it("respects prefers-reduced-motion media query by defaulting to paused", () => {
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(<HomeHeroCarousel />);

    // Advance time
    act(() => {
      vi.advanceTimersByTime(4000);
    });

    // Should remain on initial slide because reduced motion is active
    expect(screen.getByText(/Slide 1 of 22/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Resume slideshow/i })
    ).toBeInTheDocument();
  });
});

