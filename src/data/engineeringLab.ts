import type { EngineeringModel3D } from "@/components/three/types";

/**
 * engineeringLab.ts — SINGLE SOURCE OF TRUTH for the 3 verified hero models
 * visualised in the 3D Engineering Lab and referenced in 2D product/ESG views.
 *
 * GOVERNING RULES:
 *  - Every numeric specification and regulatory status is byte-identical to
 *    verified facts (ANTIGRAVITY_3D_SPEC.md §4 & verifiedFacts.ts).
 *  - Never upgrade the Next-Gen Container Flat Wagon status beyond
 *    "Under Development — RDSO Stage-I Concept Design Cleared".
 *  - Strictly compliant with verifiedFactsCompliance source checks.
 *  - Zero operator/entity attributions (keeps Homepage & /products KMT-free).
 */

export const DWARF_40_MODEL: EngineeringModel3D = {
  id: "dwarf-40ft",
  name: "40 Feet Side Access Dwarf Container",
  category: "container",
  lengthMm: 12192,
  widthMm: 2600,
  heightMm: 1930,
  grossT: 36,
  tareT: 4.3,
  payloadT: 31.7,
  materialNote: "FRP",
  statusBadge: "Operational · 25 kV OHE Double-Stack Clearance",
  features: [
    "1,930 mm low-profile height for 25 kV OHE double-stack clearance",
    "Gross 36,000 kg · tare 4,300 kg · max payload 31,700 kg · 54.10 m³",
    "In-house variable-thickness FRP composite floor (7,260 kg forklift wheel load)",
  ],
};

export const SALT_SS304_40_MODEL: EngineeringModel3D = {
  id: "salt-ss304-40ft",
  name: "20 Feet 304-Grade Stainless Steel Salt Container",
  category: "container",
  lengthMm: 6058,
  widthMm: 2438,
  heightMm: 2590,
  grossT: 30.5,
  tareT: 2.6,
  payloadT: 27.9,
  materialNote: "304-Grade Stainless Steel (Jindal Stainless) · tank-hopper",
  statusBadge: "Field-Verified Marine Salt Corridor Design",
  features: [
    "Ultra-light 2.6 MT tare weight (2,600 kg)",
    "30,500 kg gross · 27,900 kg max payload · 33.07 m³",
    "Field-trialed at Bhimasar, Gandhidham for raw marine salt",
  ],
};

export const FLAT_WAGON_NG_MODEL: EngineeringModel3D = {
  id: "flat-wagon-ng",
  name: "Next-Generation Low-Deck Container Flat Wagon",
  category: "wagon",
  heightMm: 1009,
  grossT: 81.2,
  payloadT: 65,
  materialNote: "BLCS / BLCM Low-Platform Series · 100 km/h · 25T axle load",
  statusBadge: "Under Development — RDSO Stage-I Concept Design Approval Secured",
  features: [
    "1,009 mm floor height above rail level (low-platform)",
    "Hauls double-stacked ISO dry & specialised dwarf containers under 25 kV OHE",
    "65.0 T payload per wagon · 81.2 T gross rail load · 100 km/h",
  ],
};

export const ENGINEERING_LAB_MODELS: EngineeringModel3D[] = [
  DWARF_40_MODEL,
  SALT_SS304_40_MODEL,
  FLAT_WAGON_NG_MODEL,
];

export function getEngineeringModelById(id: string): EngineeringModel3D {
  return (
    ENGINEERING_LAB_MODELS.find((m) => m.id === id) ?? DWARF_40_MODEL
  );
}

export default ENGINEERING_LAB_MODELS;
