import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HomeIntegratedHero } from "@/components/site/HomeIntegratedHero";

/**
 * Homepage hero corporate-film block — the KEGS Shivlakha introduction video
 * must be click-to-play with a poster frame and preload="none" so the 720p file
 * is never fetched until the user opens the player. No autoplay.
 */
describe("HomeIntegratedHero corporate film (click-to-play)", () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query.includes("prefers-reduced-motion"),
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
    vi.restoreAllMocks();
  });

  it("renders a film trigger that is closed by default (no video mounted, nothing fetched)", () => {
    render(<HomeIntegratedHero />);
    expect(
      screen.getByTestId("hero-corporate-film-trigger"),
    ).toBeInTheDocument();
    // The dialog and the video element are NOT in the DOM until opened.
    expect(screen.queryByTestId("hero-corporate-film-modal")).not.toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens a click-to-play dialog with poster + preload none on the video", () => {
    render(<HomeIntegratedHero />);
    fireEvent.click(screen.getByTestId("hero-corporate-film-trigger"));

    const dialog = screen.getByTestId("hero-corporate-film-modal");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("role", "dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");

    const video = dialog.querySelector("video");
    expect(video).not.toBeNull();
    expect(video).toHaveAttribute("preload", "none");
    expect(video).toHaveAttribute("poster", "/assets/videos/kegs-shivlakha-corp-intro-poster.jpg");
    // No autoplay attribute — playback is user-initiated only.
    expect(video).not.toHaveAttribute("autoplay");
    const source = video?.querySelector("source");
    expect(source).toHaveAttribute("src", "/assets/videos/kegs-shivlakha-corp-intro.mp4");
  });

  it("closes the dialog from the close button and removes the video from the DOM", () => {
    render(<HomeIntegratedHero />);
    fireEvent.click(screen.getByTestId("hero-corporate-film-trigger"));
    expect(screen.getByTestId("hero-corporate-film-modal")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /close film/i }));
    expect(screen.queryByTestId("hero-corporate-film-modal")).not.toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
