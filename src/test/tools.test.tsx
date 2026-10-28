import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// Mock SiteLink so router context is not required
vi.mock("@/components/site/SiteLink", () => ({
  SiteLink: ({ to, children, ...props }: any) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

import { CargoMatcher, COMMODITIES } from "@/components/site/CargoMatcher";
import { RakeCalculator } from "@/components/site/RakeCalculator";
import { MASTERPLAN_ZONES } from "@/components/site/ShivlakhaInteractiveMasterplan";

describe("Interactive Commercial Tools & Siding Specifications", () => {
  describe("CargoMatcher Component", () => {
    it("renders commodity selector options", () => {
      render(<CargoMatcher />);
      expect(screen.getAllByText(/Cotton Bales & Textiles/i).length).toBeGreaterThan(0);
      expect(screen.getAllByText(/Hot-Rolled Steel Coils/i).length).toBeGreaterThan(0);
      expect(screen.getAllByText(/Industrial Salt & Marine Chemicals/i).length).toBeGreaterThan(0);
    });

    it("displays appropriate technical recommendation when commodity is switched", () => {
      render(<CargoMatcher />);
      const steelBtn = screen.getByRole("button", { name: /Hot-Rolled Steel Coils/i });
      fireEvent.click(steelBtn);

      expect(screen.getByText(/40ft Heavy Open-Top Coiltainer/i)).toBeInTheDocument();
      expect(screen.getByText(/75,000 kg Payload & 71 MT Chassis Rating/i)).toBeInTheDocument();
    });

    it("provides 8 comprehensive verified commodity profiles", () => {
      expect(COMMODITIES.length).toBe(8);
      COMMODITIES.forEach((comm) => {
        expect(comm.name).toBeTruthy();
        expect(comm.matchedName).toBeTruthy();
        expect(comm.maxPayload).toBeTruthy();
      });
    });
  });

  describe("RakeCalculator Component", () => {
    it("renders with default rake configuration (1 Rake, 45 Wagons)", () => {
      render(<RakeCalculator />);
      expect(screen.getByText(/Rail Rake & Payload Calculator/i)).toBeInTheDocument();
      expect(screen.getAllByText(/45 BLC/i).length).toBeGreaterThan(0);
    });

    it("updates total container capacity when wagon count changes", () => {
      render(<RakeCalculator />);
      const wagons15Btn = screen.getByRole("button", { name: /15 Wagons/i });
      fireEvent.click(wagons15Btn);

      expect(screen.getByText(/15 Wagons \/ Rake/i)).toBeInTheDocument();
    });
  });

  describe("Shivlakha Verified 720 m × 30 m Siding Specifications", () => {
    it("confirms North Platform siding length is 720 m × 30 m", () => {
      const northPlatform = MASTERPLAN_ZONES.find((z) => z.id === "zone-01");
      expect(northPlatform).toBeDefined();
      expect(northPlatform?.dimBadge).toBe("720 m (L) × 30 m (W)");
    });

    it("confirms South Platform siding length is 720 m × 20 m", () => {
      const southPlatform = MASTERPLAN_ZONES.find((z) => z.id === "zone-02");
      expect(southPlatform).toBeDefined();
      expect(southPlatform?.dimBadge).toBe("720 m (L) × 20 m (W)");
    });

    it("confirms Zone 06 container factory envelope has no unverified '1 Lac' capacity claims", () => {
      const containerFactory = MASTERPLAN_ZONES.find((z) => z.id === "zone-06");
      expect(containerFactory).toBeDefined();
      expect(containerFactory?.dimBadge).not.toContain("1 Lac");
      expect(containerFactory?.dimBadge).toContain("60-Acre Master Plan Envelope");
    });
  });
});
