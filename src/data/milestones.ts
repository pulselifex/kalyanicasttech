/**
 * milestones.ts — Verified, chronological executive milestones for the
 * Shivlakha platform and corporate/regulatory achievements.
 *
 * RULES:
 *  - Only publish dates verified in the existing repo or BSE/stock-exchange
 *    records. Items with `needsConfirmation: true` have a conflicting or
 *    unverified date and MUST be confirmed before final publication.
 *  - Regulatory wording follows verifiedFacts.ts FACILITY_STATUS exactly:
 *    the ICD has a CBIC Letter of Intent (LoI); the wagon design has RDSO
 *    Stage-I concept design approval only.
 */

export type MilestoneTone = "operational" | "regulatory" | "under-development";

export interface Milestone {
  /** Display date. ISO-ish long form for consistency. */
  date: string;
  /** Sort key (ISO date or ISO range start) so the timeline orders correctly. */
  sortDate: string;
  title: string;
  authority: string;
  desc: string;
  tone: MilestoneTone;
  /** Short approved status label. */
  status: string;
  /** true → date conflicts with another repo record; confirm before publishing. */
  needsConfirmation?: boolean;
  confirmationNote?: string;
}

export const MILESTONES: Milestone[] = [
  {
    date: "20 August 2026",
    sortDate: "2026-08-20",
    title: "First Container Trial Train at Shivlakha GCT",
    authority: "Western Railway · Shivlakha Gati Shakti Terminal (KEGS)",
    desc: "First container trial train operated at the Shivlakha Gati Shakti Cargo Terminal, validating the private rail siding and paved wharf for container rake handling.",
    tone: "operational",
    status: "Trial Train Operated",
    needsConfirmation: true,
    confirmationNote:
      "Date to confirm: directive states 20 Aug 2026 (first container trial train); the repo's legacy ledger separately lists 19 August 2026 as 'Terminal Registration & Railway Integration'. Confirm whether these are two distinct events or one date to correct.",
  },
  {
    date: "10–11 September 2026",
    sortDate: "2026-09-10",
    title: "CBIC Letter of Intent (LoI) for the Gujarat ICD",
    authority:
      "Central Board of Indirect Taxes and Customs (CBIC), Ministry of Finance",
    desc: "CBIC Letter of Intent (LoI) received for the 30-acre Customs Inland Container Depot at Shivlakha. This is a Letter of Intent — the facility is under development toward a management target of Q1 FY 2027–28 and is not yet a bonded ICD in service.",
    tone: "regulatory",
    status: "CBIC LoI Received · Under Development",
  },
  {
    date: "15 September 2026",
    sortDate: "2026-09-15",
    title: "GCT Inauguration, Bulk Salt Container Train Flag-Off & ICD Foundation Stone",
    authority: "Hon'ble Minister of Railways Shri Ashwini Vaishnaw",
    desc: "Formal inauguration of the Shivlakha Gati Shakti Terminal infrastructure, flag-off of a bulk salt container train, and laying of the foundation stone for the 30-acre Customs Inland Container Depot.",
    tone: "operational",
    status: "GCT Infrastructure Ready",
  },
  {
    date: "27 October 2026",
    sortDate: "2026-10-27",
    title: "RDSO Stage-I Concept Design Approval — New Wagon Design",
    authority: "RDSO, Ministry of Railways",
    desc: "Stage-I concept design approval granted by the Research Designs and Standards Organisation (RDSO) for the new wagon design. This is Stage-I only — subsequent approval levels and full commercial certification/production are not yet complete (management target Q4 FY 2026–27).",
    tone: "regulatory",
    status: "RDSO Stage-I Approved",
  },
];

/**
 * Legacy dwarf-container rail innovations. Kept separate because their exact
 * flag-off dates are NOT verified in the current repo/BSE records and must be
 * confirmed before being rendered as dated milestones.
 */
export const LEGACY_DWARF_INNOVATIONS: {
  title: string;
  detail: string;
  needsConfirmation: boolean;
}[] = [
  {
    title: "Commercial double-stack dwarf container operations on Western Railway (since July 2018)",
    detail:
      "Patented 1,930 mm low-profile container architecture engineered to run double-stacked under 25 kV AC overhead electric equipment.",
    needsConfirmation: true,
  },
  {
    title: "Dwarf container train flag-offs (JNPT, Kanpur) & ministerial launches",
    detail:
      "Series of dwarf-container train flag-off events and launches documented in legacy site media. Exact dates to be verified against records.",
    needsConfirmation: true,
  },
];

export default { MILESTONES, LEGACY_DWARF_INNOVATIONS };
