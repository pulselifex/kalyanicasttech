/**
 * Sprint 1 component tests — TerminalStatusBoard & MilestonesTimeline.
 *
 * Verifies:
 *  - Distinct, status-explicit facility badges (GCT Operational vs ICD/Wagon
 *    Under Development), never collapsed into one claim.
 *  - Operational parameters render the verified facts (KEGS, 2 × 720 m, 100 MT).
 *  - The CTO dual-asset value block presents TXR + KEGS Base Depot Nomination
 *    and the ROH/POH scope exclusion.
 *  - The GCT scope note is present and collapsible.
 *  - Quick-action bar exposes Business Enquiry and marks Partner/TOS as Phase 2.
 *  - ZERO fabricated live data (no mock rake schedules, trip numbers, ETAs,
 *    or tracking IDs).
 */
import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { routeTree } from "../routeTree.gen";
import { TerminalStatusBoard } from "../components/site/TerminalStatusBoard";
import { MilestonesTimeline } from "../components/site/MilestonesTimeline";

// SiteLink degrades to a plain <a> when no router context is present
// (useRouter({ warn: false }) returns undefined), so components render fine
// without a RouterProvider — matching the existing page-test pattern.
// routeTree is imported to keep a compile-time link to the route tree.
void routeTree;

function renderBoard(ui: React.ReactElement) {
  return render(ui);
}

describe("TerminalStatusBoard", () => {
  beforeEach(() => cleanup());

  it("shows GCT as Operational and ICD + Wagon as Under Development (distinct)", () => {
    renderBoard(<TerminalStatusBoard />);
    // Distinct status wording, not a single merged claim
    expect(screen.getAllByText(/Operational/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Under Development/i).length).toBeGreaterThan(0);
    // Named facilities present
    expect(screen.getByText(/Gati Shakti Cargo Terminal/i)).toBeDefined();
    expect(screen.getByText(/30-Acre Customs Inland Container Depot/i)).toBeDefined();
    expect(screen.getByText(/Railway Wagon Manufacturing/i)).toBeDefined();
  });

  it("renders verified operational parameters (KEGS, 2 × 720 m, 100 MT)", () => {
    renderBoard(<TerminalStatusBoard />);
    // KEGS / PNU–SIOB appear in header + parameter tiles + GCT detail → use getAllByText
    expect(screen.getAllByText("KEGS").length).toBeGreaterThan(0);
    expect(screen.getAllByText(/PNU–SIOB/).length).toBeGreaterThan(0);
    expect(screen.getByText(/2 × 720/)).toBeDefined();
    expect(screen.getByText(/100 MT/)).toBeDefined();
    expect(screen.getByText(/NH-41/)).toBeDefined();
  });

  it("CTO value block presents TXR + KEGS Base Depot Nomination, never ROH/POH", () => {
    renderBoard(<TerminalStatusBoard />);
    expect(screen.getByText("TXR — Train Examination")).toBeDefined();
    expect(screen.getByText("KEGS Base Depot Nomination")).toBeDefined();
    expect(
      screen.getByText(/running and periodic overhaul workshop services are not offered/i),
    ).toBeDefined();
    // board must not contain the banned words anywhere
    const boardText = screen.getByLabelText(/terminal operations and readiness board/i).textContent ?? "";
    expect(boardText).not.toMatch(/\bROH\b/);
    expect(boardText).not.toMatch(/\bPOH\b/);
  });

  it("GCT scope note is collapsible and states no fixed schedules/tariffs/SLAs", () => {
    renderBoard(<TerminalStatusBoard />);
    const toggle = screen.getByRole("button", { name: /GCT operational scope/i });
    fireEvent.click(toggle);
    expect(screen.getByText(/does not establish regular commercial/i)).toBeDefined();
    expect(screen.getByText(/not an Indian Railways/i)).toBeDefined();
  });

  it("exposes Business Enquiry quick action and marks Partner/TOS Portal as Phase 2", () => {
    renderBoard(<TerminalStatusBoard />);
    expect(screen.getByText("Business Enquiry")).toBeDefined();
    expect(screen.getByText(/Partner \/ TOS Portal/)).toBeDefined();
    expect(screen.getAllByText(/Phase 2/i).length).toBeGreaterThan(0);
  });

  it("contains NO fabricated live data (no trip/ETA/tracking/schedule)", () => {
    renderBoard(<TerminalStatusBoard />);
    const boardText =
      screen.getByLabelText(/terminal operations and readiness board/i).textContent ?? "";
    // No fabricated operational-data markers. (Note: the board deliberately says
    // "No live rake schedule is published" — that disclaimer is allowed.)
    expect(boardText).not.toMatch(/\bTRIP\b|Live Tracking|Booking Reference|\bETA\b/);
  });

  it("compact mode hides the full parameter grid and CTO block, keeps badges", () => {
    renderBoard(<TerminalStatusBoard compact />);
    expect(screen.queryByText(/TXR — Train Examination/i)).toBeNull();
    expect(screen.queryByText("Operational Parameters")).toBeNull();
    expect(screen.getByText(/Gati Shakti Cargo Terminal/i)).toBeDefined();
  });
});

describe("MilestonesTimeline", () => {
  beforeEach(() => cleanup());

  it("renders a chronological executive timeline with dated milestones", () => {
    renderBoard(<MilestonesTimeline />);
    expect(screen.getByText(/Milestones & Proofs/i)).toBeDefined();
    expect(screen.getByText(/20 August 2026/)).toBeDefined();
    expect(screen.getByText(/27 October 2026/)).toBeDefined();
  });

  it("flags pending-confirmation dates rather than publishing them silently", () => {
    renderBoard(<MilestonesTimeline />);
    // The 20 Aug trial-train item carries an explicit "Date to confirm" note.
    expect(screen.getAllByText(/date to confirm/i).length).toBeGreaterThan(0);
  });

  it("respects the `limit` prop for home teaser use", () => {
    renderBoard(<MilestonesTimeline limit={2} />);
    // Each milestone renders as an <li>; limit=2 → exactly 2 cards.
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("timeline contains no ROH/POH claims", () => {
    renderBoard(<MilestonesTimeline />);
    const text = screen.getByLabelText(/Milestones and proofs/i).textContent ?? "";
    expect(text).not.toMatch(/\bROH\b|\bPOH\b/);
  });
});
