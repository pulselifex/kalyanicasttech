import { describe, expect, it } from "vitest";
import { searchPages } from "@/content/search";

describe("Approved content search", () => {
  it("returns the actual ICD page for inland container depot", () => {
    expect(
      searchPages("inland container depot").some(
        (p) => p.url === "/shivlakha-rail-logistics/inland-container-depot",
      ),
    ).toBe(true);
  });
  it("does not fabricate results for absent subjects", () => {
    expect(searchPages("zzunapproved999")).toEqual([]);
  });
});
