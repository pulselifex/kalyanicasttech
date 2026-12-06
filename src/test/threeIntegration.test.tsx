import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ENGINEERING_LAB_MODELS } from "@/data/engineeringLab";
import { EngineeringLabSection } from "@/components/three/EngineeringLabSection";
import { HomeIntegratedHero } from "@/components/site/HomeIntegratedHero";
import { ShivlakhaInteractiveMasterplan } from "@/components/site/ShivlakhaInteractiveMasterplan";

describe("3D Integration & Verified Engineering Lab Contract", () => {
  it("centralises the 3 verified hero models in src/data/engineeringLab.ts", () => {
    expect(ENGINEERING_LAB_MODELS).toHaveLength(3);

    const dwarf = ENGINEERING_LAB_MODELS.find((m) => m.id === "dwarf-40ft");
    const salt = ENGINEERING_LAB_MODELS.find((m) => m.id === "salt-ss304-40ft");
    const wagon = ENGINEERING_LAB_MODELS.find((m) => m.id === "flat-wagon-ng");

    expect(dwarf).toBeDefined();
    expect(dwarf?.heightMm).toBe(1930);
    expect(dwarf?.grossT).toBe(36);
    expect(dwarf?.payloadT).toBe(31.7);
    expect(dwarf?.materialNote).toContain("FRP");

    expect(salt).toBeDefined();
    expect(salt?.grossT).toBe(30.5);
    expect(salt?.tareT).toBe(2.6);
    expect(salt?.payloadT).toBe(27.9);
    expect(salt?.materialNote).toContain("304-Grade Stainless Steel");

    expect(wagon).toBeDefined();
    expect(wagon?.heightMm).toBe(1009);
    expect(wagon?.payloadT).toBe(65);
    expect(wagon?.statusBadge).toBe(
      "Under Development — RDSO Stage-I Concept Design Approval Secured",
    );
  });

  it("mounts EngineeringLabSection inside Client3DBoundary and switches all 3 verified models", () => {
    render(<EngineeringLabSection />);

    expect(screen.getByTestId("engineering-lab-3d-boundary")).toBeInTheDocument();
    const dossier = screen.getByTestId("engineering-lab-dossier");
    expect(dossier).toHaveTextContent("40 Feet Side Access Dwarf Container");
    expect(dossier).toHaveTextContent("1,930 mm");

    fireEvent.click(screen.getByTestId("lab-tab-salt-ss304-40ft"));
    expect(dossier).toHaveTextContent(
      "20 Feet 304-Grade Stainless Steel Salt Container",
    );
    expect(dossier).toHaveTextContent("2.6 MT");

    fireEvent.click(screen.getByTestId("lab-tab-flat-wagon-ng"));
    expect(dossier).toHaveTextContent(
      "Next-Generation Low-Deck Container Flat Wagon",
    );
    expect(
      within(dossier).getByTestId("engineering-lab-status-badge"),
    ).toHaveTextContent(
      "Under Development — RDSO Stage-I Concept Design Approval Secured",
    );
  });

  it("mounts Homepage hero 3D stage inside Client3DBoundary with zero KMT attribution", () => {
    const { container } = render(<HomeIntegratedHero />);
    expect(screen.getByTestId("hero-3d-boundary")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "3D View" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "2D Plan" })).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/KMT Engineering/i);
  });

  it("mounts Shivlakha 3D Campus Digital Twin inside Client3DBoundary with 3D View | 2D Plan | Text Directory switcher", () => {
    render(<ShivlakhaInteractiveMasterplan />);
    expect(screen.getByTestId("shivlakha-3d-boundary")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "3D View" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "2D Plan" })).toBeInTheDocument();
    expect(screen.getByTestId("view-directory")).toBeInTheDocument();
  });
});
