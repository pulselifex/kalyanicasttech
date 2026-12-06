import { describe, expect, it } from "vitest";
import { SHIVLAKHA_ZONES, getZoneById } from "@/data/shivlakhaZones";

/**
 * Shivlakha master-plan zone model — verified-specification & anti-regression
 * checks against the central 8-zone allowlist (src/data/shivlakhaZones.ts).
 */
describe("Shivlakha master-plan zone model (verified specs)", () => {
  it("exposes exactly 7 selectable zones with the approved ids", () => {
    expect(SHIVLAKHA_ZONES).toHaveLength(7);
    expect(SHIVLAKHA_ZONES.map((z) => z.id)).toEqual([
      "zone-gct",
      "zone-mfg",
      "zone-icd",
      "zone-expansion",
      "zone-foundry",
      "zone-future",
      "zone-utilities",
    ]);
  });

  it("GCT (Zone 02) siding is standardised to 2 × 720 m", () => {
    const gct = getZoneById("zone-gct");
    expect(gct.status).toBe("OPERATIONAL");
    expect(gct.dim).toContain("2 × 720 m");
    expect(gct.dim).not.toContain("700");
    expect(gct.complianceNote).toContain("does not establish regular commercial booking");
  });

  it("ICD (Zone 04) is Under Development with the CBIC LoI disclaimer", () => {
    const icd = getZoneById("zone-icd");
    expect(icd.status).toBe("UNDER_DEVELOPMENT");
    expect(icd.complianceNote).toContain("CBIC Letter of Intent");
    expect(icd.complianceNote.toLowerCase()).toContain("does not constitute final customs");
  });

  it("Zone 01 expansion parcel (60 acres) never claims '1 Lac' or Operational", () => {
    const expansion = getZoneById("zone-expansion");
    expect(expansion.status).toBe("PROPOSED");
    expect(expansion.dim).toContain("60");
    expect(expansion.dim).not.toContain("1 Lac");
    expect(expansion.name).not.toMatch(/1\s*Lac/i);
  });

  it("Zone 03 manufacturing shed is Operational for containers only — wagons stay Under Development", () => {
    const mfg = getZoneById("zone-mfg");
    expect(mfg.status).toBe("OPERATIONAL");
    expect(mfg.complianceNote).toContain("Wagon Manufacturing");
    expect(mfg.complianceNote).toContain("Under Development");
    expect(mfg.complianceNote).toContain("RDSO Stage-I");
    expect(mfg.complianceNote).not.toMatch(/\bROH\b|\bPOH\b/);
  });

  it("utilities (Zone 08) reference 220 kV GETCO — never a megawatt figure", () => {
    const utilities = getZoneById("zone-utilities");
    expect(utilities.status).toBe("SUPPORT");
    expect(utilities.specs.some((s) => s.value.includes("220 kV GETCO"))).toBe(true);
    expect(JSON.stringify(utilities)).not.toMatch(/220\s*MW/i);
  });

  it("every zone carries a non-empty compliance note, stable hash id and polygon", () => {
    for (const z of SHIVLAKHA_ZONES) {
      expect(z.complianceNote.length).toBeGreaterThan(10);
      expect(z.id).toMatch(/^zone-[a-z]+$/);
      expect(z.polygon.length).toBeGreaterThan(0);
    }
  });
});
