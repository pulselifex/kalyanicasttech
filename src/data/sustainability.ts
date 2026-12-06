/**
 * sustainability.ts — SEBI-safe, zero-greenwashing ESG content model for the
 * /sustainability route. Every claim is grounded in verifiedFacts.ts or a
 * cited public benchmark. No company-specific GHG inventory is asserted.
 *
 * COMPLIANCE GUARDRAILS:
 *  - The rail-vs-road efficiency figure is an INDUSTRY MODAL-SHIFT BENCHMARK
 *    only. It is NOT an audited Kalyani Scope 1/2/3 GHG inventory. The
 *    BENCHMARK_METHODOLOGY_NOTE must render wherever the benchmark appears.
 *  - No fabricated tonnes-of-CO2-saved, no invented throughput/tariff/SLA.
 *  - Container M&R is structural repair & maintenance only; wagon
 *    rolling-stock overhaul-type maintenance programmes are not offered.
 *  - IceBattery® is a strategic MoU, not an active commercial fleet claim.
 */

import { SALT_SS304_40_MODEL } from "./engineeringLab";

/* ------------------------------------------------------------------ */
/* Benchmark citation & mandatory methodology note                     */
/* ------------------------------------------------------------------ */
export const BENCHMARK_SOURCE = {
  citation:
    "Indian Railways electrified broad-gauge freight versus road trucking — industry modal-shift benchmark.",
  sources: ["Indian Railways ( electrification & freight data )", "NITI Aayog", "IEA — The Future of Rail"],
  figure: "Rail freight is typically ~3–5× more energy-efficient per tonne-km than long-haul road trucking on electrified routes.",
} as const;

export const BENCHMARK_METHODOLOGY_NOTE =
  "Industry modal-shift benchmark for reference only; does not represent an audited company-level Scope 1, 2, or 3 GHG inventory.";

/* ------------------------------------------------------------------ */
/* Pillar model                                                        */
/* ------------------------------------------------------------------ */
export interface SustainabilityPillar {
  id: string;
  num: string;
  title: string;
  shortTitle: string;
  icon: "train" | "box" | "shield" | "leaf";
  summary: string;
  points: { label: string; value: string }[];
  complianceNote?: string;
}

export const SUSTAINABILITY_PILLARS: SustainabilityPillar[] = [
  {
    id: "modal-shift",
    num: "01",
    title: "Modal Shift to Electric Rail Freight",
    shortTitle: "Rail Modal Shift",
    icon: "train",
    summary:
      "Shivlakha's direct 2 × 720 m broad-gauge rail siding (Station Code: KEGS, Western Railway PNU–SIOB) lets bulk and containerised cargo move from long-haul highway trucks onto Indian Railways' electrified network — a structural shift in fuel, congestion and emissions intensity per tonne moved.",
    points: [
      { label: "Rail access", value: "2 × 720 m private siding · KEGS" },
      { label: "Traction", value: "Electrified broad-gauge (25 kV OHE)" },
      { label: "Section", value: "Western Railway · PNU–SIOB" },
      { label: "Efficiency", value: BENCHMARK_SOURCE.figure },
    ],
    complianceNote:
      "GCT operational status does not establish regular commercial booking availability, scheduled train movement, published tariffs, or fixed service levels. The rail-vs-road efficiency figure is an industry modal-shift benchmark, not an audited Kalyani GHG inventory.",
  },
  {
    id: "payload-engineering",
    num: "02",
    title: "High-Payload & Double-Stack Container Engineering",
    shortTitle: "Payload Engineering",
    icon: "box",
    summary:
      "Kalyani's 40' Dwarf containers (FRP floor, optimised cubic capacity for 25 kV OHE double-stack operation) and Super High-Cube containers move more cargo per rake — improving energy efficiency per tonne of freight moved.",
    points: [
      { label: "40' Dwarf container", value: "FRP floor · double-stack under 25 kV OHE" },
      { label: "Super High-Cube", value: "Maximised cubic capacity per rake" },
      { label: "Design goal", value: "More cargo per rake → lower energy per tonne-km" },
    ],
  },
  {
    id: "asset-longevity",
    num: "03",
    title: "Corrosion Resistance & Asset Longevity",
    shortTitle: "Asset Longevity",
    icon: "shield",
    summary:
      "The SS-304 Stainless Steel Bulk Salt Container — co-developed with Jindal Stainless — uses a bottom-discharge design that eliminates corrosion, tarpaulin waste and cargo spillage, extending working asset life. Co-located container structural M&R further extends container life on campus.",
    points: [
      { label: "SS-304 Bulk Salt Container", value: "Co-developed with Jindal Stainless" },
      {
        label: "Tare / Gross / Payload",
        value: `${SALT_SS304_40_MODEL.tareT} MT / ${SALT_SS304_40_MODEL.grossT} MT / ${SALT_SS304_40_MODEL.payloadT} MT`,
      },
      { label: "Discharge", value: "Bottom-discharge — no tarpaulin, no spillage" },
      { label: "Lifecycle", value: "On-campus container structural M&R" },
    ],
    complianceNote:
      "Container M&R scope is structural repair & maintenance only. Wagon rolling-stock maintenance programmes are not offered.",
  },
  {
    id: "clean-cold-chain",
    num: "04",
    title: "Clean Cold-Chain & Campus Stewardship",
    shortTitle: "Cold-Chain & Campus",
    icon: "leaf",
    summary:
      "A verified 8 September 2026 MoU with Innovation Thru Energy (ITE Japan) covers IceBattery® passive refrigerated container technology — a strategic clean-tech partnership aimed at reducing diesel reefer genset reliance. Campus stewardship includes an on-campus water retention pond, green belt and enclosed handling.",
    points: [
      { label: "IceBattery® MoU", value: "8 Sept 2026 · Innovation Thru Energy (ITE Japan)" },
      { label: "Objective", value: "Reduce diesel reefer genset reliance" },
      { label: "Campus", value: "Water retention pond · green belt · enclosed handling" },
      { label: "Governance", value: "BSE SME: 544023 · Symbol: KALYANI" },
    ],
    complianceNote:
      "The ITE Japan agreement is a strategic clean-tech MoU, not an active commercial refrigerated fleet. IceBattery® is a trademark of Innovation Thru Energy.",
  },
];

/* ------------------------------------------------------------------ */
/* Governance strip                                                    */
/* ------------------------------------------------------------------ */
export const GOVERNANCE_NOTE =
  "As a BSE SME-listed company (Scrip Code: 544023 · Symbol: KALYANI), Kalyani Cast Tech Limited reports through regulated disclosure channels. Sustainability statements on this page are limited to verified operational facts and cited public benchmarks.";
