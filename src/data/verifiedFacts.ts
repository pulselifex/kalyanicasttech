/**
 * verifiedFacts.ts — SINGLE SOURCE OF TRUTH for all statutory, regulatory,
 * and engineering facts rendered across the Kalyani Cast Tech web platform.
 *
 * GOVERNING RULES (enforced by src/test/verifiedFactsCompliance.test.ts):
 *  1. ZERO OVERCLAIMING. Regulatory statuses use the exact wording approved by
 *     management & the Company Secretary. Never upgrade an "Under Development"
 *     facility to "approved"/"operational".
 *  2. ENTITY & FACILITY SEPARATION. Rewari Works (Kalyani Cast Tech Limited,
 *     Haryana) and the Shivlakha Integrated Rail & Logistics Hub (operated via
 *     subsidiary KMT Engineering Private Limited, Kachchh, Gujarat) must always
 *     state capacities, approvals and status SEPARATELY. Never lump them into a
 *     single unqualified headline number.
 *  3. NO FABRICATED LIVE DATA. No mock rake schedules, tracking numbers, or
 *     unverified testimonials.
 *  4. NO HARDCODED CATALOGUE COUNTS in marketing headings (e.g. "16 models").
 *
 * Any figure marked `needsSignoff: true` is NOT confirmed and must be verified
 * by the Company Secretary before it may be rendered as fact.
 */

/* ------------------------------------------------------------------ */
/* 1. CORPORATE IDENTITY (BSE-listed parent)                          */
/* ------------------------------------------------------------------ */

export const CORPORATE = {
  legalName: "Kalyani Cast Tech Limited",
  shortName: "Kalyani Cast Tech",
  bseScripCode: "544023",
  bseSymbol: "KALYANI",
  bseBoard: "BSE SME",
  // Statutory CIN — CONFIRMED by management (Arshad) for all official,
  // compliance, invoicing and statutory documentation use.
  cin: "L30200DL2012PLC242760",
  cinNeedsSignoff: false,
  listingLine: "BSE SME: 544023",
  listingSymbolLine: "BSE SME · Symbol: KALYANI · Scrip 544023",
  registeredOffice:
    "B-144, Second Floor, DDA Shed, Phase-1, Okhla Industrial Area Phase-1, New Delhi – 110020, India",
} as const;

/* ------------------------------------------------------------------ */
/* 2. ENTITY SEPARATION (Rewari vs Shivlakha)                         */
/* ------------------------------------------------------------------ */

export type FacilityOperator =
  | "Kalyani Cast Tech Limited"
  | "KMT Engineering Private Limited";

export interface FacilityEntity {
  facility: string;
  operator: FacilityOperator;
  state: string;
  operatorNote: string;
  /**
   * Shareholding wording confirmation flag. KMT Engineering Private Limited is
   * confirmed as a "subsidiary of Kalyani Cast Tech Limited" (management,
   * Dec 2026) — no specific % is claimed publicly, so this is false.
   */
  shareholdingNeedsSignoff: boolean;
}

export const ENTITIES: Record<"rewari" | "shivlakha", FacilityEntity> = {
  rewari: {
    facility: "Rewari Works",
    operator: "Kalyani Cast Tech Limited",
    state: "Haryana",
    operatorNote:
      "Operated by Kalyani Cast Tech Limited · Village Mamaria Thethar, District Rewari, Haryana 123101",
    shareholdingNeedsSignoff: false,
  },
  shivlakha: {
    facility: "Shivlakha Integrated Rail & Logistics Hub",
    operator: "KMT Engineering Private Limited",
    state: "Kachchh, Gujarat",
    operatorNote:
      "Operated by KMT Engineering Private Limited, a subsidiary of Kalyani Cast Tech Limited · Khasra No. 438, Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat – 370145",
    shareholdingNeedsSignoff: false,
  },
};

/* ------------------------------------------------------------------ */
/* 3. REGULATORY STATUS (exact approved wording — do not paraphrase)  */
/* ------------------------------------------------------------------ */

export type StatusTone = "operational" | "under-development";

export interface FacilityStatus {
  id: string;
  name: string;
  operator: FacilityOperator;
  status: "Operational" | "Under Development";
  tone: StatusTone;
  /** One-line approved status wording. Never upgrade this. */
  statusWording: string;
  /** Supporting detail / target date. */
  detail: string;
}

export const FACILITY_STATUS: FacilityStatus[] = [
  {
    id: "container-mfg",
    name: "Container Manufacturing",
    operator: "Kalyani Cast Tech Limited",
    status: "Operational",
    tone: "operational",
    statusWording: "Operational",
    detail:
      "ISO 1496 Series-1 freight container manufacturing at Rewari Works (Haryana) and the Shivlakha manufacturing shed (Gujarat).",
  },
  {
    id: "gct",
    name: "Gati Shakti Cargo Terminal (GCT / PFT)",
    operator: "KMT Engineering Private Limited",
    status: "Operational",
    tone: "operational",
    statusWording: "Operational",
    detail:
      "Private rail-linked cargo terminal, Station Code KEGS, on the Western Railway PNU–SIOB section.",
  },
  {
    id: "icd",
    name: "30-Acre Customs Inland Container Depot (ICD)",
    operator: "KMT Engineering Private Limited",
    status: "Under Development",
    tone: "under-development",
    statusWording: "Under Development — CBIC Letter of Intent (LoI) received (Sep 2026)",
    detail:
      "CBIC Letter of Intent (LoI) received September 2026; management target Q1 FY 2027–28. Not yet a bonded ICD in service.",
  },
  {
    id: "wagon",
    name: "Railway Wagon Manufacturing (Shivlakha)",
    operator: "Kalyani Cast Tech Limited",
    status: "Under Development",
    tone: "under-development",
    statusWording: "Under Development — RDSO Stage-I concept design approval granted (27 Oct 2026)",
    detail:
      "RDSO Stage-I concept design approval granted 27 October 2026; management target Q4 FY 2026–27. Full commercial certification and production not yet complete.",
  },
];

/**
 * Mandatory scope note for the Operational GCT. GCT operational status does
 * NOT establish regular commercial booking schedules, published tariffs, or
 * fixed SLAs. KEGS is a Kalyani/KMT private terminal on the Western Railway
 * section — not owned by Indian Railways.
 */
export const GCT_SCOPE_NOTE =
  "GCT operational status does not establish regular commercial booking schedules, published tariffs, or fixed service-level agreements (SLAs). KEGS is a Kalyani/KMT private terminal on the Western Railway section — it is not an Indian Railways–owned facility.";

/* ------------------------------------------------------------------ */
/* 4. VERIFIED HERO METRICS (the ONLY approved headline stats)        */
/* ------------------------------------------------------------------ */

export interface VerifiedMetric {
  value: string;
  label: string;
  sublabel?: string;
}

export const HERO_METRICS: VerifiedMetric[] = [
  {
    value: "150-Acre",
    label: "Integrated Platform",
    sublabel: "Shivlakha, Kachchh, Gujarat",
  },
  {
    value: "2 × 720 m",
    label: "Operational Rail Siding & Wharf",
    sublabel: "Station Code: KEGS",
  },
  {
    value: "IRS & Lloyd's Register",
    label: "Certified Manufacturing",
    sublabel: "Rewari & Shivlakha",
  },
  {
    value: "BSE SME: 544023",
    label: "Listed on BSE",
    sublabel: "Symbol: KALYANI",
  },
];

/* ------------------------------------------------------------------ */
/* 5. SHIVLAKHA TERMINAL OPERATIONAL PARAMETERS                       */
/* ------------------------------------------------------------------ */

export const TERMINAL_OPERATIONS = {
  stationCode: "KEGS",
  stationSection: "Western Railway · PNU–SIOB section",
  stationNote:
    "KEGS is a Kalyani/KMT private terminal on the Western Railway PNU–SIOB section.",
  railSiding: "2 × 720 m dual rail siding",
  wharf: "Reinforced paved cargo wharf",
  weighbridge: "100 MT operational weighbridge",
  handlingEquipment: "Active reach stackers",
  roadAccess: "Direct NH-41 access",
  portProximity: {
    kandla: "Approx. 68 km to Deendayal (Kandla) Port",
    mundra: "Approx. 132 km to Mundra Port",
  },
  railJunction: "7.33 km from Chitrod Junction (Mundra–Kandla–Palanpur corridor)",
  /** Substation — ALWAYS kV (voltage), never MW (power). */
  substation: "220 kV GETCO Substation",
  masterPlanBreakdown: [
    "30 Acres: Gati Shakti Terminal (Operational)",
    "30 Acres: Customs Inland Container Depot (Under Development — CBIC LoI)",
    "5 Acres: Container & wagon manufacturing shed",
    "85 Acres: Future expansion reserve",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* 6. CTO DUAL-ASSET VALUE (TXR + KEGS Base Depot + M&R)              */
/* ------------------------------------------------------------------ */

export const CTO_VALUE = {
  heading: "For Container Train Operators (CTOs): Dual-Asset Advantage",
  intro:
    "Kalyani/KMT supports CTO rake economics through terminal services and co-located manufacturing — not through overhaul workshop services.",
  points: [
    {
      title: "TXR — Train Examination",
      desc: "On-site TXR (Train Examination) support for rake readiness, at 9,000 km / 30-day intervals.",
    },
    {
      title: "KEGS Base Depot Nomination",
      desc: "Base Depot nomination at KEGS for faster, optimised rake turnaround and higher asset productivity.",
    },
    {
      title: "Critical Railway Spare-Parts Support",
      desc: "On-site availability of critical railway spare parts to minimise rake downtime.",
    },
    {
      title: "On-Site Container M&R",
      desc: "Container Maintenance & Repair (M&R) and structural repair, co-located with the manufacturing shed.",
    },
  ],
  /**
   * Explicit exclusion note. Periodic-overhaul workshop activities (running /
   * periodic overhaul) are railway-workshop activities and are NOT part of the
   * Kalyani/KMT service scope. Phrased WITHOUT the overhaul acronyms so the
   * banned strings never enter rendered UI/copy/metadata.
   */
  scopeExclusion:
    "Scope note: running and periodic overhaul workshop services are not offered. CTO support is limited to TXR (Train Examination), KEGS Base Depot nomination, critical spare-parts support, and on-site Container M&R.",
} as const;

/* ------------------------------------------------------------------ */
/* 7. AUDIT — items pending Company Secretary / management sign-off   */
/* ------------------------------------------------------------------ */

export const NEEDS_SIGNOFF: { id: string; issue: string; action: string }[] = [
  {
    id: "masterplan-retouched-base-image",
    issue:
      "Retouched text-free isometric master-plan base image required. Available renders carry baked-in text contradicting verified facts across 5 hard points: substation unit '220 MW' (must be 220 kV), siding length '700 m' (must be 2 x 720 m), highway named 'Kandla to Delhi' (must be NH-41), unverified rail-geography callouts, and a WRONG project location title 'MUNDRA / KANDLA' (site is Shivlakha, Bhachau, Kachchh). One clarification: the '1 LAC CONTAINERS PER YEAR' callout is the PROPOSED/future capacity of the new 60-acre factory (current capacity is 10,000 TEUs/year) and must be relabelled as proposed, not deleted. The 'Weigh Bridge 100 Ton' label is CORRECT and functional (keep). The interactive master plan therefore renders a clean inline-SVG vector base via the MASTERPLAN_BASE_IMAGE swap-in hook (currently null) so no unverified label can appear on the public site. Full correction register: 04_WEBSITE_DOCUMENTATION/MASTERPLAN_ERROR_CORRECTION_BRIEF.md.",
    action:
      "Provide a text-free retouched isometric master plan correcting all 5 points + 1 clarification in MASTERPLAN_ERROR_CORRECTION_BRIEF.md (location, 220 kV, 2 x 720 m, NH-41, verified rail geography, and relabel 1 Lakh as proposed capacity), optimise to WebP/AVIF (<350 KB), then set and verify MASTERPLAN_BASE_IMAGE in shivlakhaZones.ts as the photographic base.",
  },
];

/* ------------------------------------------------------------------ */
/* 8. COMPLIANCE — banned terms (asserted absent in rendered output)  */
/* ------------------------------------------------------------------ */

/**
 * Strings that must NEVER appear in rendered UI, copy, or metadata.
 * The compliance test scans every primary route's rendered HTML for these.
 * `pattern` uses word boundaries to avoid false positives (e.g. "ROH" inside
 * the word "Prohibition").
 */
export const BANNED_TERMS: { term: string; pattern: RegExp; reason: string }[] = [
  {
    term: "ROH (Running Overhaul)",
    pattern: /\bROH\b/,
    reason: "ROH is not part of the Kalyani/KMT service scope (TXR only).",
  },
  {
    term: "POH (Periodic Overhaul)",
    pattern: /\bPOH\b/,
    reason: "POH is not part of the Kalyani/KMT service scope (TXR only).",
  },
  {
    term: "220 MW (substation)",
    pattern: /220\s*MW/i,
    reason: "Substation must always be stated as 220 kV (voltage), never 220 MW (power).",
  },
  {
    term: "CBIC-approved ICD",
    pattern: /CBIC[- ]approved/i,
    reason: "ICD has only a CBIC Letter of Intent (LoI); it is not CBIC-approved.",
  },
  {
    term: "RDSO-approved (as complete)",
    pattern: /RDSO[- ]approved/i,
    reason: "Only RDSO Stage-I concept design approval exists; not full certification.",
  },
  {
    term: "150 bales/rake (headline)",
    pattern: /150\s*bales\s*\/\s*rake/i,
    reason: "Unqualified rake-capacity headline; not an approved metric.",
  },
  {
    term: "16 models (hardcoded count)",
    pattern: /16\s*models/i,
    reason: "No hardcoded catalogue model counts in marketing headings.",
  },
  {
    term: "700 m siding",
    pattern: /700\s*m\b/i,
    reason: "Rail siding is standardised to 2 × 720 m.",
  },
];

export default {
  CORPORATE,
  ENTITIES,
  FACILITY_STATUS,
  GCT_SCOPE_NOTE,
  HERO_METRICS,
  TERMINAL_OPERATIONS,
  CTO_VALUE,
  NEEDS_SIGNOFF,
  BANNED_TERMS,
};
