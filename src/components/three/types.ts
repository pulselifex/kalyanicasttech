import type { ShivlakhaZone } from "@/data/shivlakhaZones";

/**
 * 3D Integration Contracts — Kalyani Cast Tech × Antigravity
 * ==========================================================
 *
 * Antigravity MUST render its Three.js / R3F scenes against these typed props.
 * These are CONTRACTS, not data: no display text, engineering spec, or entity
 * name may be hardcoded inside any 3D component. All content is injected via
 * these props from the verified data layer (`src/data/*`) or from the same
 * verified component data the 2D site already renders.
 *
 * WHY: this is a BSE-listed issuer (BSE SME: 544023). Every number and status
 * shown in 3D must be byte-identical to the audited 2D site. Hardcoding a spec
 * inside a shader/geometry helper bypasses the compliance test gate — don't.
 */

/* ------------------------------------------------------------------ */
/* 1. Shivlakha Campus Digital Twin                                    */
/* ------------------------------------------------------------------ */

/**
 * Filter chip id, mirroring the 2D interactive master plan's filter set.
 * Keep in sync with the filter pills rendered by ShivlakhaInteractiveMasterplan.
 */
export type ZoneFilter = "all" | "operational" | "under-development" | "proposed" | "support";

/**
 * Props for the `/shivlakha` 3D campus scene.
 *
 * DATA SOURCE (mandatory): `zones` MUST be the `SHIVLAKHA_ZONES` array imported
 * from `src/data/shivlakhaZones.ts`. Antigravity must NOT define its own zone
 * list, dimensions, statuses, or compliance notes. The 2D compile-time guard
 * `_Campus3DZoneContract` below fails the build if the zone shape drifts.
 *
 * INTERACTION CONTRACT: selecting a building in WebGL MUST call `onSelectZone`
 * with the SAME `zone.id` the 2D map uses, so that:
 *   - the shared <DossierPanel> (currently inline in
 *     ShivlakhaInteractiveMasterplan.tsx) shows the identical dossier, and
 *   - the URL hash updates to `#<zone.id>` exactly as the 2D map does today.
 * Do not create a parallel selection state.
 */
export interface Campus3DProps {
  zones: ShivlakhaZone[];
  selectedZoneId: string | null;
  onSelectZone: (zoneId: string) => void;
  activeFilter: ZoneFilter;
  /** Index into TOUR_STEPS, or null when the guided tour is inactive. */
  tourStepIndex: number | null;
  onExitTour: () => void;
}

/**
 * Compile-time guard: the 2D zone data must satisfy the 3D campus contract.
 * At the mount site, pass `zones={SHIVLAKHA_ZONES}` (imported from
 * `@/data/shivlakhaZones`). If `Campus3DProps["zones"]` and the real
 * `SHIVLAKHA_ZONES` element type ever diverge, `tsc` fails at that mount —
 * surfacing the drift in CI instead of letting the 3D scene render stale labels.
 */
export type _Campus3DZoneContract = Campus3DProps["zones"];

/* ------------------------------------------------------------------ */
/* 2. Engineering Lab — 3 hero models                                  */
/* ------------------------------------------------------------------ */

/**
 * The three verified hero models the 3D Engineering Lab must visualise.
 * Field values are supplied by the caller from VERIFIED data — Antigravity must
 * not inline them. Where a value is not present in a `src/data/*` module yet,
 * centralise it there first (see ANTIGRAVITY_3D_SPEC.md §Engineering Lab) and
 * consume it — do not copy numbers into the 3D component.
 */
export interface EngineeringModel3D {
  /** Stable id, e.g. "dwarf-40ft" | "salt-ss304-40ft" | "flat-wagon-ng". */
  id: string;
  /** Display name, e.g. "40' Dwarf Container". */
  name: string;
  /** Category grouping for the lab switcher. */
  category: "container" | "wagon";
  /** Overall external length (mm), if applicable. */
  lengthMm?: number;
  /** Overall external width (mm), if applicable. */
  widthMm?: number;
  /** Overall external height (mm), if applicable. */
  heightMm?: number;
  /** Maximum gross (loaded) mass in metric tonnes. */
  grossT?: number;
  /** Tare (empty) mass in metric tonnes. */
  tareT?: number;
  /** Maximum payload in metric tonnes. */
  payloadT?: number;
  /** Floor / material construction note, e.g. "FRP floor", "SS-304". */
  materialNote?: string;
  /**
   * Regulatory / development status badge. MUST be passed through verbatim from
   * verified data. For the Next-Gen Flat Wagon this is:
   * "Under Development — RDSO Stage-I Concept Design Cleared".
   * Never present it as approved or regulatory-cleared beyond the
   * Stage-I concept-design stage.
   */
  statusBadge?: string;
  /** Short feature bullets rendered beside the model. */
  features: string[];
}

export interface EngineeringLab3DProps {
  models: EngineeringModel3D[];
  /** Currently focused model id. */
  selectedModelId: string;
  onSelectModel: (modelId: string) => void;
}

/* ------------------------------------------------------------------ */
/* 3. Homepage 3D Hero Stage                                           */
/* ------------------------------------------------------------------ */

/**
 * Props for the Homepage 3D hero stage.
 *
 * MANAGEMENT CLARIFICATION 1 (HARD CONSTRAINT):
 * `Hero3DProps` MUST NOT carry, and the Homepage 3D Hero Stage MUST NOT render,
 * any operator / SPV / subsidiary attribution. `KMT Engineering` is reserved
 * EXCLUSIVELY for the `/shivlakha` page introduction and is NEVER named on the
 * homepage, footer, navigation, about, or journey pages. Do not add an
 * `operator`, `entity`, `subsidiary`, `spv`, or `operatorNote` field here —
 * `homepage-hero`, `site-footer`, `navigation-mega-menu`, `about-page`,
 * `journey-page`, and `facilities-page` tests assert its absence.
 *
 * Approved hero metrics (exactly, if shown): `150-Acre`, `2 × 720 m` (+ Station
 * Code `KEGS`), `IRS & Lloyd's Register`, `BSE SME: 544023` (Symbol `KALYANI`).
 */
export interface Hero3DProps {
  /** Cinematic camera choreography preset. */
  preset?: "orbit" | "dolly" | "static";
  /** Disable auto-animation regardless of reduced-motion (user toggled pause). */
  paused?: boolean;
  /** Accessible label for the hero canvas region. */
  label?: string;
}

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

/** View-mode union for the /shivlakha "3D View | 2D Plan | Text Directory" switcher. */
export type CampusViewMode = "3d" | "2d" | "text";

/** Emitted when the 3D scene requests the accessible text directory. */
export interface CampusViewModeProps {
  viewMode: CampusViewMode;
  onViewModeChange: (mode: CampusViewMode) => void;
}
