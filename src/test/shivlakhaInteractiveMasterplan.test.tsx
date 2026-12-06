import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { ShivlakhaInteractiveMasterplan } from "@/components/site/ShivlakhaInteractiveMasterplan";

/**
 * Option H master-plan regression suite. Covers the prior zone-click defect
 * (dossier must update on every principal-zone selection), mandatory GCT/ICD
 * disclaimers, status encodings, filters, 5-step tour, text directory and
 * URL-hash deep linking.
 */

function dossier() {
  return screen.getByTestId("dossier");
}

function selectZone(id: string) {
  fireEvent.click(screen.getByTestId(`pin-${id}`));
}

beforeEach(() => {
  window.location.hash = "";
});

afterEach(() => {
  window.location.hash = "";
});

describe("ShivlakhaInteractiveMasterplan — dossier selection", () => {
  it("defaults to the GCT (Zone 02) dossier with Operational status", () => {
    render(<ShivlakhaInteractiveMasterplan />);
    expect(within(dossier()).getByTestId("dossier-status")).toHaveTextContent("Operational");
    expect(within(dossier()).getByTestId("dossier-title")).toHaveTextContent(/Gati Shakti/i);
  });

  it("updates the dossier for EVERY principal zone pin click (regression: zone-click defect)", () => {
    render(<ShivlakhaInteractiveMasterplan />);

    selectZone("zone-expansion");
    expect(within(dossier()).getByTestId("dossier-title")).toHaveTextContent(/Expansion/i);

    selectZone("zone-mfg");
    expect(within(dossier()).getByTestId("dossier-title")).toHaveTextContent(/Manufacturing/i);

    selectZone("zone-icd");
    expect(within(dossier()).getByTestId("dossier-title")).toHaveTextContent(/Inland Container/i);

    selectZone("zone-gct");
    expect(within(dossier()).getByTestId("dossier-title")).toHaveTextContent(/Gati Shakti/i);

    selectZone("zone-utilities");
    expect(within(dossier()).getByTestId("dossier-title")).toHaveTextContent(/Utilities/i);

    selectZone("zone-foundry");
    expect(within(dossier()).getByTestId("dossier-title")).toHaveTextContent(/Foundry/i);

    selectZone("zone-future");
    expect(within(dossier()).getByTestId("dossier-title")).toHaveTextContent(/Future/i);
  });
});

describe("ShivlakhaInteractiveMasterplan — zone status compliance", () => {
  it("Zone 01 expansion renders Proposed and NEVER Operational or '1 Lac'", () => {
    render(<ShivlakhaInteractiveMasterplan />);
    selectZone("zone-expansion");
    expect(within(dossier()).getByTestId("dossier-status")).toHaveTextContent("Proposed");
    expect(dossier().textContent).not.toMatch(/1\s*Lac/i);
    expect(within(dossier()).getByTestId("dossier-status").textContent).not.toContain(
      "Operational",
    );
  });

  it("Zone 03 manufacturing shows Operational AND wagons Under Development (RDSO Stage-I)", () => {
    render(<ShivlakhaInteractiveMasterplan />);
    selectZone("zone-mfg");
    expect(within(dossier()).getByTestId("dossier-status")).toHaveTextContent("Operational");
    const note = within(dossier()).getByTestId("dossier-compliance").textContent ?? "";
    expect(note).toContain("Wagon Manufacturing");
    expect(note).toContain("Under Development");
    expect(note).toContain("RDSO Stage-I");
    expect(note).not.toMatch(/\bROH\b|\bPOH\b/);
  });

  it("Zone 02 GCT ALWAYS renders the mandatory commercial-booking/tariff/SLA disclaimer", () => {
    render(<ShivlakhaInteractiveMasterplan />);
    selectZone("zone-gct");
    const note = within(dossier()).getByTestId("dossier-compliance").textContent ?? "";
    expect(note).toContain("does not establish regular commercial booking");
    expect(note).toContain("scheduled train movement");
    expect(note).toContain("published tariffs");
  });

  it("Zone 04 ICD ALWAYS renders the mandatory CBIC LoI / under-development disclaimer", () => {
    render(<ShivlakhaInteractiveMasterplan />);
    selectZone("zone-icd");
    expect(within(dossier()).getByTestId("dossier-status")).toHaveTextContent("Under Development");
    const note = within(dossier()).getByTestId("dossier-compliance").textContent ?? "";
    expect(note).toContain("CBIC Letter of Intent");
    expect(note.toLowerCase()).toContain("does not constitute final customs");
  });
});

describe("ShivlakhaInteractiveMasterplan — toolbar controls", () => {
  it("toggles status filter pills via aria-pressed", () => {
    render(<ShivlakhaInteractiveMasterplan />);
    const op = screen.getByTestId("filter-operational");
    expect(op).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(op);
    expect(op).toHaveAttribute("aria-pressed", "true");
    // a non-matching zone pin is de-activated (pointer-events none, dimmed)
    const expansionPin = screen.getByTestId("pin-zone-expansion");
    expect(expansionPin).toHaveStyle({ pointerEvents: "none" });
  });

  it("runs the guided tour: start → next → prev → escape exits", () => {
    render(<ShivlakhaInteractiveMasterplan />);
    expect(screen.queryByTestId("tour-bar")).not.toBeInTheDocument();

    fireEvent.click(screen.getByTestId("start-tour"));
    expect(screen.getByTestId("tour-bar")).toBeInTheDocument();
    expect(screen.getByTestId("tour-bar")).toHaveTextContent("Step 1 of 6");

    fireEvent.click(screen.getByTestId("tour-next"));
    expect(screen.getByTestId("tour-bar")).toHaveTextContent("Step 2 of 6");
    // tour step 2 = manufacturing complex
    expect(within(dossier()).getByTestId("dossier-title")).toHaveTextContent(/Manufacturing/i);

    fireEvent.click(screen.getByTestId("tour-prev"));
    expect(screen.getByTestId("tour-bar")).toHaveTextContent("Step 1 of 6");

    fireEvent.click(screen.getByTestId("tour-exit"));
    expect(screen.queryByTestId("tour-bar")).not.toBeInTheDocument();
  });

  it("Escape key exits an active tour", () => {
    render(<ShivlakhaInteractiveMasterplan />);
    fireEvent.click(screen.getByTestId("start-tour"));
    expect(screen.getByTestId("tour-bar")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByTestId("tour-bar")).not.toBeInTheDocument();
  });
});

describe("ShivlakhaInteractiveMasterplan — accessible text directory", () => {
  it("toggles to a semantic table directory listing all 7 zones with status", () => {
    render(<ShivlakhaInteractiveMasterplan />);
    fireEvent.click(screen.getByTestId("view-directory"));
    const table = screen.getByRole("table");
    expect(table).toBeInTheDocument();
    // all 7 zone rows present
    for (const id of [
      "zone-gct",
      "zone-mfg",
      "zone-icd",
      "zone-expansion",
      "zone-foundry",
      "zone-future",
      "zone-utilities",
    ]) {
      expect(screen.getByTestId(`directory-${id}`)).toBeInTheDocument();
    }
    // selecting from the directory updates the underlying selection
    fireEvent.click(screen.getByTestId("directory-zone-icd"));
    // switch back to map — ICD is now the active dossier
    fireEvent.click(screen.getByRole("button", { name: /Interactive Map/i }));
    expect(within(dossier()).getByTestId("dossier-title")).toHaveTextContent(/Inland Container/i);
  });
});

describe("ShivlakhaInteractiveMasterplan — deep linking", () => {
  it("selects the zone from the URL hash on mount (#zone-icd)", () => {
    window.location.hash = "#zone-icd";
    render(<ShivlakhaInteractiveMasterplan />);
    expect(within(dossier()).getByTestId("dossier-title")).toHaveTextContent(/Inland Container/i);
    expect(within(dossier()).getByTestId("dossier-status")).toHaveTextContent("Under Development");
  });

  it("syncs the URL hash when a zone is selected", () => {
    render(<ShivlakhaInteractiveMasterplan />);
    selectZone("zone-mfg");
    expect(window.location.hash).toBe("#zone-mfg");
  });

  it("ignores an unknown hash and falls back to the default GCT zone", () => {
    window.location.hash = "#zone-does-not-exist";
    render(<ShivlakhaInteractiveMasterplan />);
    expect(within(dossier()).getByTestId("dossier-title")).toHaveTextContent(/Gati Shakti/i);
  });
});
