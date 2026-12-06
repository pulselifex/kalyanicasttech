/**
 * shivlakhaZones.ts — ALLOWLIST-DRIVEN zone data model for the Interactive
 * Shivlakha Master Plan (Option H).
 *
 * GOVERNING RULES (enforced by src/test/shivlakhaInteractiveMasterplan.test.tsx
 * and src/test/verifiedFactsCompliance.test.ts):
 *  1. Zone classifications are EXACT. Do NOT swap Zone 01 and Zone 03.
 *  2. Zero overclaiming. Status wording matches verifiedFacts.ts FACILITY_STATUS.
 *  3. Each principal zone carries a MANDATORY disclaimer that MUST render
 *     whenever that zone is selected (gctDisclaimer / icdDisclaimer).
 *  4. No invented throughput, tariff, or SLA numbers. No "1 Lac Containers".
 *  5. No animated trains or moving cranes on the map.
 */

export type ZoneStatus = "OPERATIONAL" | "UNDER_DEVELOPMENT" | "PROPOSED" | "SUPPORT";

export interface ZoneStatusEncoding {
  /** Text badge (never colour alone). */
  badge: string;
  /** Status glyph. */
  glyph: "✔" | "◐" | "○";
  /** Border style key. */
  border: "solid-emerald" | "dashed-amber" | "dotted-slate";
  /** Filter pill this zone belongs to. */
  filter: "operational" | "under-development" | "proposed-support";
}

export interface ShivlakhaZone {
  id: string; // stable id, also the URL hash: #<id>
  num: string; // "01".."08"
  name: string;
  shortName: string; // chip / quick-jump label
  status: ZoneStatus;
  encoding: ZoneStatusEncoding;
  dim: string; // dimension / footprint badge
  headline: string;
  description: string;
  specs: { label: string; value: string }[];
  /**
   * Mandatory compliance note rendered whenever this zone is selected.
   * Present on every zone; especially strict on gct (02) and icd (04).
   */
  complianceNote: string;
  /** Polygon points on the 1000×1000 vector base (x,y x,y ...). */
  polygon: string;
  /** Pin / badge anchor (viewBox 1000×1000). */
  pin: { x: number; y: number };
}

/* ------------------------------------------------------------------ */
/* Status encoding (redundant — never colour alone)                    */
/* ------------------------------------------------------------------ */
export const STATUS_ENCODING: Record<ZoneStatus, ZoneStatusEncoding> = {
  OPERATIONAL: {
    badge: "Operational",
    glyph: "✔",
    border: "solid-emerald",
    filter: "operational",
  },
  UNDER_DEVELOPMENT: {
    badge: "Under Development",
    glyph: "◐",
    border: "dashed-amber",
    filter: "under-development",
  },
  PROPOSED: {
    badge: "Proposed",
    glyph: "○",
    border: "dotted-slate",
    filter: "proposed-support",
  },
  SUPPORT: {
    badge: "Support",
    glyph: "○",
    border: "dotted-slate",
    filter: "proposed-support",
  },
};

/** Full status line, e.g. "○ Proposed — Land Available for Future Development". */
export function statusLine(z: ShivlakhaZone): string {
  switch (z.status) {
    case "OPERATIONAL":
      return "✔ Operational";
    case "UNDER_DEVELOPMENT":
      return "◐ Under Development";
    case "PROPOSED":
      return "○ Proposed — Land Available for Future Development";
    case "SUPPORT":
      return "○ Support — Campus Utilities & Access";
  }
}

/* ------------------------------------------------------------------ */
/* Zones — EXACT approved classifications (do NOT reorder/swap)        */
/* ------------------------------------------------------------------ */
export const SHIVLAKHA_ZONES: ShivlakhaZone[] = [
  {
    id: "zone-gct",
    num: "02",
    name: "Gati Shakti Cargo Terminal (GCT — Station Code: KEGS)",
    shortName: "GCT · KEGS",
    status: "OPERATIONAL",
    encoding: STATUS_ENCODING.OPERATIONAL,
    dim: "2 × 720 m railway siding",
    headline: "Operational private rail-linked cargo terminal on the Western Railway",
    description:
      "Gati Shakti Cargo Terminal (GCT / PFT), Station Code KEGS, on the Western Railway PNU–SIOB section. Dual 2 × 720 m railway siding lines flanked by North and South paved handling platforms, connected to the Mundra–Kandla broad-gauge corridor.",
    specs: [
      { label: "Station Code", value: "KEGS (Western Railway · PNU–SIOB)" },
      { label: "Rail Siding", value: "2 × 720 m dual lines" },
      { label: "Platforms", value: "North & South paved handling platforms" },
      { label: "Status", value: "✔ Operational" },
    ],
    complianceNote:
      "GCT Operational status does not establish regular commercial booking availability, scheduled train movement, published tariffs, or fixed service levels.",
    polygon: "60,120 470,120 470,250 60,250",
    pin: { x: 265, y: 185 },
  },
  {
    id: "zone-mfg",
    num: "03",
    name: "Wagon & Container Manufacturing Shed (220 m × 45 m) & 5-Acre Maintenance Shed",
    shortName: "Mfg Shed · 220×45 m",
    status: "OPERATIONAL",
    encoding: STATUS_ENCODING.OPERATIONAL,
    dim: "220 m × 45 m shed · 5-acre maintenance shed",
    headline: "Active container manufacturing with internal broad-gauge rail spur",
    description:
      "Active container manufacturing at Shivlakha (10,000 TEUs/year installed capacity) in the 220 m × 45 m shed, with a direct internal broad-gauge rail spur and an adjacent 5-acre maintenance shed. Railway Wagon Manufacturing is Under Development (RDSO Stage-I concept design cleared 27 October 2026; management target Q4 FY 2026–27) — commercial wagon rollout is not active today.",
    specs: [
      { label: "Shed Dimensions", value: "220 m × 45 m" },
      { label: "Installed Capacity", value: "10,000 TEUs/year (containers)" },
      { label: "Rail Spur", value: "Direct internal broad-gauge spur" },
      { label: "Maintenance Shed", value: "Adjacent 5-acre shed" },
      { label: "Wagon Manufacturing", value: "◐ Under Development — RDSO Stage-I (27 Oct 2026); target Q4 FY 2026–27" },
    ],
    complianceNote:
      "Container manufacturing is Operational. Railway Wagon Manufacturing is Under Development (RDSO Stage-I concept design approval, 27 October 2026; management target Q4 FY 2026–27). Commercial wagon rollout is not active today.",
    polygon: "60,290 470,290 470,430 60,430",
    pin: { x: 265, y: 360 },
  },
  {
    id: "zone-icd",
    num: "04",
    name: "Inland Container Depot (ICD — 30 Acres)",
    shortName: "ICD · 30 Acres",
    status: "UNDER_DEVELOPMENT",
    encoding: STATUS_ENCODING.UNDER_DEVELOPMENT,
    dim: "30-acre Customs-bonded plot",
    headline: "30-acre Customs Inland Container Depot — under development",
    description:
      "30-acre Customs-bonded Inland Container Depot (ICD) plot. CBIC Letter of Intent (LoI) received 10 September 2026; management target Q1 FY 2027–28 (statutory window up to September 2027). Not yet a bonded ICD in service.",
    specs: [
      { label: "Footprint", value: "30 acres" },
      { label: "Statutory Status", value: "CBIC Letter of Intent (LoI), 10 Sep 2026" },
      { label: "Management Target", value: "Q1 FY 2027–28 (window to Sep 2027)" },
      { label: "Status", value: "◐ Under Development" },
    ],
    complianceNote:
      "Under development. CBIC Letter of Intent does not constitute final customs commissioning or active bonded EXIM clearance. Do not combine domestic GCT activity with bonded ICD services.",
    polygon: "510,120 940,120 940,430 510,430",
    pin: { x: 725, y: 275 },
  },
  {
    id: "zone-expansion",
    num: "01",
    name: "Container Manufacturing Expansion Parcel (60 Acres)",
    shortName: "Expansion · 60 Acres",
    status: "PROPOSED",
    encoding: STATUS_ENCODING.PROPOSED,
    dim: "60-acre expansion parcel",
    headline: "Land available for future phased container manufacturing capacity",
    description:
      "60-acre on-campus expansion land parcel reserved for future phased container manufacturing capacity, subject to board approvals and Government CMAS guidelines. No installed or operational throughput is claimed for this parcel.",
    specs: [
      { label: "Footprint", value: "60 acres" },
      { label: "Status", value: "○ Proposed — Land Available for Future Development" },
      { label: "Subject To", value: "Board approvals & Government CMAS guidelines" },
    ],
    complianceNote:
      "Proposed expansion parcel. Land available for future development, subject to board approvals and Government CMAS guidelines. No installed or operational capacity is claimed.",
    polygon: "60,470 470,470 470,640 60,640",
    pin: { x: 265, y: 555 },
  },
  {
    id: "zone-foundry",
    num: "06",
    name: "Proposed Steel Foundry / Factory (12 Acres)",
    shortName: "Steel Foundry · 12 Acres",
    status: "PROPOSED",
    encoding: STATUS_ENCODING.PROPOSED,
    dim: "12-acre proposed parcel",
    headline: "Proposed backward-integrated steel foundry parcel — status to be confirmed",
    description:
      "12-acre parcel earmarked for a proposed steel foundry / factory. Status to be confirmed. Ferrous castings and container corner fittings are currently supplied from the operational Lloyd's Register–approved foundry at Rewari Works, Haryana.",
    specs: [
      { label: "Footprint", value: "12 acres" },
      { label: "Status", value: "○ Proposed — Status to be Confirmed" },
      { label: "Current Castings Source", value: "Rewari Works, Haryana (Operational)" },
    ],
    complianceNote:
      "Proposed parcel — status to be confirmed. No foundry is operational at Shivlakha today; castings are supplied from Rewari Works.",
    polygon: "510,470 940,470 940,640 510,640",
    pin: { x: 725, y: 555 },
  },
  {
    id: "zone-future",
    num: "07",
    name: "Future Development Area",
    shortName: "Future Development",
    status: "PROPOSED",
    encoding: STATUS_ENCODING.PROPOSED,
    dim: "Reserved land parcel",
    headline: "Land available for future development",
    description:
      "Reserved campus land parcel held for future development as the Shivlakha ecosystem scales. Land available for future development; no committed use or timeline is claimed.",
    specs: [
      { label: "Status", value: "○ Proposed — Land Available for Future Development" },
      { label: "Use", value: "Reserved for future campus development" },
    ],
    complianceNote:
      "Proposed future development area. Land available for future development; no committed use or timeline is claimed.",
    polygon: "510,680 940,680 940,830 510,830",
    pin: { x: 725, y: 755 },
  },
  {
    id: "zone-utilities",
    num: "08",
    name: "Campus Utilities & Access Infrastructure",
    shortName: "Utilities & Access",
    status: "SUPPORT",
    encoding: STATUS_ENCODING.SUPPORT,
    dim: "Campus infrastructure",
    headline: "Operational campus utilities and direct highway / rail access",
    description:
      "Campus utilities and access infrastructure, with operational sub-items distinguished clearly: 100 MT operational road weighbridge; 10 m internal roads and direct NH-41 highway access; 220 kV GETCO substation; 3-acre residential complex; and the on-campus water retention pond and green belt.",
    specs: [
      { label: "Weighbridge", value: "100 MT operational road weighbridge" },
      { label: "Roads & Access", value: "10 m internal roads · direct NH-41 access" },
      { label: "Power", value: "220 kV GETCO substation" },
      { label: "Residential", value: "3-acre residential complex" },
      { label: "Stewardship", value: "Water retention pond & green belt" },
    ],
    complianceNote:
      "Support infrastructure. Substation is stated as 220 kV (voltage), never as a power (MW) rating. Weighbridge is a 100 MT operational road weighbridge.",
    polygon: "60,680 470,680 470,940 60,940",
    pin: { x: 265, y: 810 },
  },
];

/** Zone 08 operational sub-items (rendered as a distinct checklist). */
export const UTILITY_SUBITEMS: { label: string; value: string; operational: boolean }[] = [
  { label: "Road Weighbridge", value: "100 MT", operational: true },
  { label: "Internal Roads", value: "10 m wide", operational: true },
  { label: "Highway Access", value: "Direct NH-41", operational: true },
  { label: "GETCO Substation", value: "220 kV", operational: true },
  { label: "Residential Complex", value: "3 acres", operational: false },
  { label: "Pond & Landscaping", value: "Retention pond & green belt", operational: false },
];

/* ------------------------------------------------------------------ */
/* Access corridors (rendered as connecting lines, not selectable)     */
/* ------------------------------------------------------------------ */
export const ACCESS_CORRIDORS = {
  rail: {
    label: "Rail corridor — Western Railway (PNU–SIOB) via Chitrod Jn (7.33 km)",
    points: "40,90 500,90",
  },
  highway: {
    label: "Highway corridor — direct NH-41 access",
    points: "40,965 960,965",
  },
} as const;

/** Ordered 6-step guided tour (executive narrative). */
export const TOUR_STEPS: { zoneId: string; label: string }[] = [
  { zoneId: "zone-utilities", label: "NH-41 & Rail Corridor Access" },
  { zoneId: "zone-mfg", label: "Manufacturing Complex (Operational + Wagon Dev)" },
  { zoneId: "zone-gct", label: "GCT Rail Terminal (KEGS — Operational)" },
  { zoneId: "zone-icd", label: "Customs ICD (30 Acres — Under Development)" },
  { zoneId: "zone-expansion", label: "Expansion Parcels (Proposed)" },
  { zoneId: "zone-foundry", label: "Steel Foundry & Future Parcels (Proposed)" },
];

/** Master-plan publication notice (rendered beneath the map frame). */
export const MASTERPLAN_NOTICE =
  "Master plan & readiness note: schematic key plan for orientation only — not a survey drawing. Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat. Zone statuses follow the company's verified regulatory position; development targets are management estimates, not commitments.";

/**
 * Swap-in hook for a retouched, text-free isometric base image. When null the
 * clean vector base renders. To switch to a photographic base, set this to the
 * optimised (WebP/AVIF, <350 KB) image URL once a text-free retouched master
 * plan is approved — see NEEDS_SIGNOFF in verifiedFacts.ts.
 */
export const MASTERPLAN_BASE_IMAGE: string | null = null;

/** Convenience lookup. */
export function getZone(id: string): ShivlakhaZone | undefined {
  return SHIVLAKHA_ZONES.find((z) => z.id === id);
}

/**
 * Strict-mode-safe lookup that ALWAYS returns a zone (falls back to the first).
 * Use in components to satisfy noUncheckedIndexedAccess without assertions.
 */
export function getZoneById(id: string): ShivlakhaZone {
  return (SHIVLAKHA_ZONES.find((z) => z.id === id) ?? SHIVLAKHA_ZONES[0]) as ShivlakhaZone;
}

/** Zone navigation neighbour (wraps around), guaranteed non-undefined. */
export function getAdjacentZone(id: string, delta: number): ShivlakhaZone {
  const idx = SHIVLAKHA_ZONES.findIndex((z) => z.id === id);
  const base = idx === -1 ? 0 : idx;
  const next = (base + delta + SHIVLAKHA_ZONES.length) % SHIVLAKHA_ZONES.length;
  return SHIVLAKHA_ZONES[next] as ShivlakhaZone;
}

export default SHIVLAKHA_ZONES;
