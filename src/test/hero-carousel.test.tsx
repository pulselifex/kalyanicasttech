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

  it("ensures each approved container model (Models 1-16) is represented exactly once", () => {
    const containerNames = HERO_CAROUSEL_SLIDES.filter((s) => s.type === "container").map(
      (s) => s.name
    );
    const uniqueContainerNames = new Set(containerNames);
    expect(uniqueContainerNames.size).toBe(16);

    // Verify key models are present
    expect(containerNames).toContain("20 Feet GP Container");
    expect(containerNames).toContain("20 Feet HC Container");
    expect(containerNames).toContain("20 Feet HC Side Access Container");
    expect(containerNames).toContain("40 Feet HC Cotton Bale Container");
    expect(containerNames).toContain("40 Feet Side Access Dwarf Container");
    expect(containerNames).toContain("40 Feet Open Top Coiltainer");
    expect(containerNames).toContain("40 Feet HC Open Top Coiltainer");
    expect(containerNames).toContain("40 Feet Dwarf Open Top Coiltainer");
    expect(containerNames).toContain("40 Feet Universal Container, Openable Top");
    expect(containerNames).toContain("42 Feet HC Open Coiltainer (8′6″ Wide)");
    expect(containerNames).toContain("42 Feet Dwarf Open Top Container");
    expect(containerNames).toContain("42 Feet HC Open Top Coiltainer (8′ Wide)");
    expect(containerNames).toContain("42 Feet HC for Coil and TMT Bars");
    expect(containerNames).toContain("20 Feet Tank Container");
    expect(containerNames).toContain("20 Feet Hopper Container");
    expect(containerNames).toContain("CUBOID Container (Parcel & Automotive Box)");
  });

  it("ensures all 5 approved wagon models are represented", () => {
    const wagonNames = HERO_CAROUSEL_SLIDES.filter((s) => s.type === "wagon").map((s) => s.name);
    expect(wagonNames).toContain("Bi-Level Multi-Deck Auto Car Carrier Wagon");
    expect(wagonNames).toContain("High-Speed Container Flat Wagon (BLC/BLCS)");
    expect(wagonNames).toContain("Next-Generation 25T Axle Load Container Wagon");
    expect(wagonNames).toContain("Roll-On / Roll-Off (Ro-Ro) Intermodal Rail Wagon");
    expect(wagonNames).toContain("Special Application Heavy Coil Freight Wagon");
  });

  it("renders the carousel with initial slide and accessible region", () => {
    render(<HomeHeroCarousel />);
    const region = screen.getByRole("region", {
      name: /Kalyani Cast Tech Container and Wagon Product Showcase/i,
    });
    expect(region).toBeInTheDocument();

    // Initial slide headline
    expect(screen.getByRole("heading", { name: "20 Feet GP Container" })).toBeInTheDocument();
  });

  it("automatically advances slides every 4.5 seconds (4500 ms)", () => {
    render(<HomeHeroCarousel />);

    expect(screen.getByRole("heading", { name: "20 Feet GP Container" })).toBeInTheDocument();

    // Advance timer by 4500 ms
    act(() => {
      vi.advanceTimersByTime(4500);
    });

    // Should now be slide 2: 20 Feet HC Container
    expect(screen.getByRole("heading", { name: "20 Feet HC Container" })).toBeInTheDocument();

    // Advance by another 4500 ms
    act(() => {
      vi.advanceTimersByTime(4500);
    });

    // Should now be slide 3: 20 Feet HC Side Access Container
    expect(screen.getByRole("heading", { name: "20 Feet HC Side Access Container" })).toBeInTheDocument();
  });

  it("supports manual previous and next navigation controls", () => {
    render(<HomeHeroCarousel />);

    const nextBtn = screen.getByRole("button", { name: /Next product slide/i });
    const prevBtn = screen.getByRole("button", { name: /Previous product slide/i });

    // Click next
    fireEvent.click(nextBtn);
    expect(screen.getByRole("heading", { name: "20 Feet HC Container" })).toBeInTheDocument();

    // Click prev back to initial
    fireEvent.click(prevBtn);
    expect(screen.getByRole("heading", { name: "20 Feet GP Container" })).toBeInTheDocument();

    // Click prev wraps to last slide (22)
    fireEvent.click(prevBtn);
    expect(
      screen.getByRole("heading", { name: "Double-Stacked Eco Freight on Western Railway" })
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
    expect(screen.getByRole("heading", { name: "20 Feet GP Container" })).toBeInTheDocument();

    // Mouse leave resumes
    fireEvent.mouseLeave(region);
    act(() => {
      vi.advanceTimersByTime(4500);
    });
    expect(screen.getByRole("heading", { name: "20 Feet HC Container" })).toBeInTheDocument();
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
    expect(screen.getByRole("heading", { name: "20 Feet GP Container" })).toBeInTheDocument();

    // Blur resumes
    fireEvent.blur(region);
    act(() => {
      vi.advanceTimersByTime(4500);
    });
    expect(screen.getByRole("heading", { name: "20 Feet HC Container" })).toBeInTheDocument();
  });

  it("toggles play/pause via dedicated control button", () => {
    render(<HomeHeroCarousel />);
    const pauseBtn = screen.getByRole("button", { name: /Pause automatic carousel rotation/i });

    // Click to pause
    fireEvent.click(pauseBtn);
    act(() => {
      vi.advanceTimersByTime(9000);
    });
    expect(screen.getByRole("heading", { name: "20 Feet GP Container" })).toBeInTheDocument();

    // Click to resume
    const resumeBtn = screen.getByRole("button", { name: /Resume automatic carousel rotation/i });
    fireEvent.click(resumeBtn);
    act(() => {
      vi.advanceTimersByTime(4500);
    });
    expect(screen.getByRole("heading", { name: "20 Feet HC Container" })).toBeInTheDocument();
  });

  it("supports keyboard arrow navigation", () => {
    render(<HomeHeroCarousel />);
    const region = screen.getByRole("region", {
      name: /Kalyani Cast Tech Container and Wagon Product Showcase/i,
    });

    fireEvent.keyDown(region, { key: "ArrowRight" });
    expect(screen.getByRole("heading", { name: "20 Feet HC Container" })).toBeInTheDocument();

    fireEvent.keyDown(region, { key: "ArrowLeft" });
    expect(screen.getByRole("heading", { name: "20 Feet GP Container" })).toBeInTheDocument();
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
    expect(screen.getByRole("heading", { name: "20 Feet GP Container" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Resume automatic carousel rotation/i })
    ).toBeInTheDocument();
  });
});

