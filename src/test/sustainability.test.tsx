import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SustainabilityPage } from "@/routes/sustainability";
import { SUSTAINABILITY_PILLARS } from "@/data/sustainability";

/**
 * /sustainability page tests — all 4 pillars render, the mandatory
 * modal-shift benchmark methodology disclaimer is present, and no fabricated
 * company-level GHG inventory or banned terminology appears.
 */
describe("Sustainability page (/sustainability)", () => {
  it("renders the approved H1 and a sustainability landmark", () => {
    render(<SustainabilityPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Lower-carbon freight/i }),
    ).toBeInTheDocument();
  });

  it("renders all 4 pillars with their titles", () => {
    render(<SustainabilityPage />);
    expect(SUSTAINABILITY_PILLARS).toHaveLength(4);
    for (const pillar of SUSTAINABILITY_PILLARS) {
      const el = screen.getByTestId(`pillar-${pillar.id}`);
      expect(el).toBeInTheDocument();
      expect(within(el).getByText(pillar.title)).toBeInTheDocument();
    }
  });

  it("pillar 01 covers rail modal shift with the 2 × 720 m KEGS siding", () => {
    render(<SustainabilityPage />);
    const modal = screen.getByTestId("pillar-modal-shift");
    expect(modal.textContent).toContain("2 × 720 m");
    expect(modal.textContent).toContain("KEGS");
  });

  it("pillar 02 references the 40' Dwarf container and 25 kV OHE", () => {
    render(<SustainabilityPage />);
    const payload = screen.getByTestId("pillar-payload-engineering");
    expect(payload.textContent).toContain("Dwarf");
    expect(payload.textContent).toContain("25 kV OHE");
  });

  it("pillar 03 shows the SS-304 salt container verified weights", () => {
    render(<SustainabilityPage />);
    const longevity = screen.getByTestId("pillar-asset-longevity");
    expect(longevity.textContent).toContain("SS-304");
    expect(longevity.textContent).toContain("2.6 MT / 30.5 MT / 27.9 MT");
    expect(longevity.textContent).toContain("Jindal Stainless");
  });

  it("pillar 04 frames IceBattery as a strategic MoU, not an active fleet", () => {
    render(<SustainabilityPage />);
    const cold = screen.getByTestId("pillar-clean-cold-chain");
    expect(cold.textContent).toContain("IceBattery");
    expect(cold.textContent).toContain("8 Sept 2026");
    expect(cold.textContent).toContain("Innovation Thru Energy");
    expect(cold.textContent).toMatch(/not an active commercial refrigerated fleet/i);
  });

  it("displays the mandatory modal-shift benchmark methodology disclaimer", () => {
    render(<SustainabilityPage />);
    const note = screen.getByTestId("benchmark-note");
    expect(note).toBeInTheDocument();
    expect(note.textContent).toContain(
      "Industry modal-shift benchmark for reference only",
    );
    expect(note.textContent).toContain(
      "does not represent an audited company-level Scope 1, 2, or 3 GHG inventory",
    );
  });

  it("makes no fabricated company-level GHG-savings claim", () => {
    render(<SustainabilityPage />);
    const body = document.body.textContent ?? "";
    // No invented audited inventory figures
    expect(body).not.toMatch(/\b\d[\d,]*\s*(tonnes?|t)\s*(of\s*)?CO2e?\b/i);
    expect(body).not.toMatch(/we (saved|reduced|cut)\s+\d/i);
  });

  it("passes local banned-term checks (no ROH/POH/220MW/1 Lac/700m)", () => {
    render(<SustainabilityPage />);
    const body = document.body.textContent ?? "";
    expect(body).not.toMatch(/\bROH\b/);
    expect(body).not.toMatch(/\bPOH\b/);
    expect(body).not.toMatch(/220\s*MW/i);
    expect(body).not.toMatch(/1\s*Lac/i);
    expect(body).not.toMatch(/700\s*m/i);
  });

  it("links to investor relations for listed-company governance", () => {
    render(<SustainabilityPage />);
    expect(screen.getByRole("link", { name: /Investor Relations/i })).toBeInTheDocument();
    expect(screen.getByText(/BSE SME-listed/i)).toBeInTheDocument();
  });
});
