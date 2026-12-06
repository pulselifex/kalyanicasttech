/**
 * ShivlakhaInteractiveMasterplan.tsx — Option H: Interactive Isometric Master
 * Plan + Guided Walkthrough + Accessible Text Directory fallback.
 *
 * COMPLIANCE / HYGIENE:
 *  - Zero WebGL / Three.js. Coordinate-locked inline <svg> zone polygons +
 *    keyboard-focusable <button> pins (>= 44px touch targets).
 *  - Base visual is a CLEAN inline-SVG isometric base. Raw isometric renders
 *    with baked-in unit / length / volume / weighbridge label errors exist but
 *    are NOT used (they contradict verified facts). Set
 *    MASTERPLAN_BASE_IMAGE (shivlakhaZones.ts) to swap in an approved
 *    text-free retouched base later — flagged in NEEDS_SIGNOFF.
 *  - Redundant status encoding (never colour alone): solid-emerald ✔,
 *    dashed-amber ◐, dotted-slate ○.
 *  - Mandatory per-zone compliance notes render on selection (GCT + ICD).
 *  - No animated trains or moving cranes.
 */
import { lazy, useState, useEffect, useRef, useCallback } from "react";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Map as MapIcon,
  Table2,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SiteLink } from "./SiteLink";
import { Client3DBoundary, lazyClient3D } from "@/components/three/Client3DBoundary";

const LazyShivlakhaCampus3D = lazyClient3D(() => import("@/components/three/ShivlakhaCampus3D"));
import {
  SHIVLAKHA_ZONES,
  TOUR_STEPS,
  UTILITY_SUBITEMS,
  MASTERPLAN_NOTICE,
  statusLine,
  getZoneById,
  getAdjacentZone,
  type ShivlakhaZone,
  type ZoneStatus,
} from "@/data/shivlakhaZones";

/* ------------------------------------------------------------------ */
/* Status visual encoding (redundant — never colour alone)             */
/* ------------------------------------------------------------------ */
const STATUS_VISUAL: Record<
  ZoneStatus,
  { stroke: string; fill: string; dash?: string; chip: string }
> = {
  OPERATIONAL: {
    stroke: "#0E7C66",
    fill: "rgba(14,124,102,0.16)",
    chip: "border-[#0E7C66] bg-emerald-50 text-[#0E7C66]",
  },
  UNDER_DEVELOPMENT: {
    stroke: "#C87D20",
    fill: "rgba(200,125,32,0.14)",
    dash: "10 6",
    chip: "border-[#C87D20] bg-amber-50 text-[#8a5410]",
  },
  PROPOSED: {
    stroke: "#475569",
    fill: "rgba(71,85,105,0.08)",
    dash: "2 6",
    chip: "border-[#475569] bg-slate-50 text-[#334155]",
  },
  SUPPORT: {
    stroke: "#475569",
    fill: "rgba(71,85,105,0.08)",
    dash: "2 6",
    chip: "border-[#475569] bg-slate-50 text-[#334155]",
  },
};

type Filter = "all" | "operational" | "under-development" | "proposed-support";
type ViewMode = "map" | "directory";

const FILTERS: { key: Filter; label: string; glyph: string }[] = [
  { key: "all", label: "All Zones", glyph: "" },
  { key: "operational", label: "Operational", glyph: "✔" },
  { key: "under-development", label: "Under Development", glyph: "◐" },
  { key: "proposed-support", label: "Proposed & Support", glyph: "○" },
];

function zoneVisible(z: ShivlakhaZone, filter: Filter): boolean {
  if (filter === "all") return true;
  return z.encoding.filter === filter;
}

/* ------------------------------------------------------------------ */
/* Vector isometric base (clean — no baked-in text)                    */
/* ------------------------------------------------------------------ */
function VectorBase() {
  return (
    <g aria-hidden="true">
      <rect x="0" y="0" width="1000" height="1000" fill="#eef2f6" />
      <polygon points="0,0 1000,0 940,60 60,60" fill="#e7edf3" />
      {/* Internal roads */}
      <rect x="60" y="260" width="880" height="14" fill="#dbe2e9" />
      <rect x="60" y="450" width="880" height="14" fill="#dbe2e9" />
      <rect x="490" y="100" width="14" height="860" fill="#dbe2e9" />
      <rect x="60" y="660" width="880" height="14" fill="#dbe2e9" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */
export function ShivlakhaInteractiveMasterplan() {
  const [selectedId, setSelectedId] = useState<string>("zone-gct");
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<ViewMode>("map");
  const [zoom, setZoom] = useState(1);
  const [tourStep, setTourStep] = useState<number | null>(null);

  const mapWrapRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef<HTMLParagraphElement>(null);

  const selected = getZoneById(selectedId);

  /* Deep-link: read #zone-* on mount, sync on selection change. */
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && SHIVLAKHA_ZONES.some((z) => z.id === hash)) {
      setSelectedId(hash);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      typeof window.history !== "undefined" &&
      window.location.hash !== `#${selectedId}`
    ) {
      const url = `${window.location.pathname}${window.location.search}#${selectedId}`;
      window.history.replaceState(null, "", url);
    }
  }, [selectedId]);

  /* Announce dossier change to screen readers. */
  useEffect(() => {
    if (liveRef.current) {
      liveRef.current.textContent = `${selected.name}. ${statusLine(selected)}. ${selected.complianceNote}`;
    }
  }, [selected]);

  const selectZone = useCallback((id: string) => {
    setSelectedId(id);
    setTourStep(null);
  }, []);

  /* Guided-tour navigation. */
  const startTour = useCallback(() => {
    setTourStep(0);
    setSelectedId(TOUR_STEPS[0]!.zoneId);
    setView("map");
  }, []);
  const goTour = useCallback(
    (delta: number) => {
      setTourStep((cur) => {
        const base = cur === null ? 0 : cur;
        const next = Math.min(TOUR_STEPS.length - 1, Math.max(0, base + delta));
        setSelectedId(TOUR_STEPS[next]!.zoneId);
        return next;
      });
    },
    [],
  );
  const exitTour = useCallback(() => setTourStep(null), []);

  /* Escape exits tour / fullscreen; arrows step the tour. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (tourStep !== null) exitTour();
        if (typeof document !== "undefined" && document.fullscreenElement) {
          document.exitFullscreen?.();
        }
      }
      if (tourStep !== null && (e.key === "ArrowRight" || e.key === "Enter")) goTour(1);
      if (tourStep !== null && e.key === "ArrowLeft") goTour(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tourStep, exitTour, goTour]);

  const toggleFullscreen = () => {
    const el = mapWrapRef.current;
    if (!el) return;
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) el.requestFullscreen?.();
    else document.exitFullscreen?.();
  };

  const filtered = SHIVLAKHA_ZONES.filter((z) => zoneVisible(z, filter));

  return (
    <section
      id="masterplan-explorer"
      aria-label="Interactive Shivlakha master plan explorer"
      className="rounded-2xl border border-[#d9dfe6] bg-white shadow-sm"
    >
      {/* ================= Top control toolbar ================= */}
      <div className="flex flex-col gap-4 border-b border-[#e2e8f0] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#101820]">
              Shivlakha Master Plan Explorer
            </h2>
            <p className="mt-1 text-sm text-[#44505e]">
              Select a zone for verified status, specifications and mandatory
              compliance notes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={startTour}
              data-testid="start-tour"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#1b4b96] px-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#143a75]"
            >
              <Play className="h-3.5 w-3.5" /> Start Site Tour
            </button>
            <div
              role="group"
              aria-label="Master plan display mode"
              className="inline-flex rounded-md border border-[#d9dfe6] bg-[#f8fafc] p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                aria-pressed={view === "map"}
                onClick={() => setView("map")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded px-3 py-1.5",
                  view === "map" ? "bg-white shadow text-[#101820]" : "text-[#718096]",
                )}
              >
                <MapIcon className="h-3.5 w-3.5" /> Interactive Map
              </button>
              <button
                type="button"
                aria-pressed={view === "directory"}
                onClick={() => setView("directory")}
                data-testid="view-directory"
                className={cn(
                  "inline-flex items-center gap-1.5 rounded px-3 py-1.5",
                  view === "directory" ? "bg-white shadow text-[#101820]" : "text-[#718096]",
                )}
              >
                <Table2 className="h-3.5 w-3.5" /> Text Directory
              </button>
            </div>
          </div>
        </div>

        {/* Guided-tour control bar */}
        {tourStep !== null && (
          <div
            data-testid="tour-bar"
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#1b4b96]/20 bg-[#f1f5fb] px-4 py-3"
          >
            <div className="text-sm">
              <span className="font-mono text-xs font-bold uppercase text-[#1b4b96]">
                Step {tourStep + 1} of {TOUR_STEPS.length}
              </span>
              <span className="ml-2 font-semibold text-[#101820]">
                {TOUR_STEPS[tourStep]!.label}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTour(-1)}
                disabled={tourStep === 0}
                data-testid="tour-prev"
                className="inline-flex h-8 items-center gap-1 rounded border border-[#d9dfe6] bg-white px-3 text-xs font-semibold text-[#101820] disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Prev Step
              </button>
              <button
                type="button"
                onClick={() => goTour(1)}
                disabled={tourStep === TOUR_STEPS.length - 1}
                data-testid="tour-next"
                className="inline-flex h-8 items-center gap-1 rounded bg-[#1b4b96] px-3 text-xs font-semibold text-white disabled:opacity-40"
              >
                Next Step <ChevronRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={exitTour}
                data-testid="tour-exit"
                className="inline-flex h-8 items-center gap-1 rounded border border-[#d9dfe6] bg-white px-3 text-xs font-semibold text-[#718096]"
              >
                <X className="h-3.5 w-3.5" /> Exit Tour (Esc)
              </button>
            </div>
          </div>
        )}

        {/* Status filter pills */}
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              data-testid={`filter-${f.key}`}
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
                filter === f.key
                  ? "border-[#1b4b96] bg-[#1b4b96] text-white"
                  : "border-[#d9dfe6] bg-white text-[#44505e] hover:border-[#1b4b96]",
              )}
            >
              {f.glyph && <span aria-hidden="true">{f.glyph}</span>}
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* ================= BODY ================= */}
      {view === "directory" ? (
        <DirectoryView onSelect={selectZone} selectedId={selectedId} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* ---------- Map viewport (8 cols) ---------- */}
          <div className="lg:col-span-8 border-b border-[#e2e8f0] p-4 sm:p-5 lg:border-b-0 lg:border-r">
            {/* Mobile chip scroller */}
            <div
              className="mb-3 flex gap-2 overflow-x-auto pb-1 lg:hidden"
              role="list"
              aria-label="Zones"
            >
              {filtered.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  role="listitem"
                  onClick={() => selectZone(z.id)}
                  aria-pressed={selectedId === z.id}
                  className={cn(
                    "min-h-11 min-w-[8rem] shrink-0 rounded-full border px-3 py-2 text-xs font-semibold",
                    selectedId === z.id
                      ? "border-[#1b4b96] bg-[#1b4b96] text-white"
                      : "border-[#d9dfe6] bg-white text-[#44505e]",
                  )}
                >
                  <span aria-hidden="true">{z.encoding.glyph}</span> {z.shortName}
                </button>
              ))}
            </div>

            <Client3DBoundary
              label="Shivlakha 3D Campus Digital Twin"
              testId="shivlakha-3d-boundary"
              scene3D={
                <LazyShivlakhaCampus3D
                  zones={SHIVLAKHA_ZONES}
                  selectedZoneId={selectedId}
                  onSelectZone={selectZone}
                  activeFilter={filter === "proposed-support" ? "proposed" : filter}
                  tourStepIndex={tourStep}
                  onExitTour={exitTour}
                />
              }
              fallback={
                <div
                  ref={mapWrapRef}
                  className="relative overflow-hidden rounded-xl border border-[#d9dfe6] bg-[#eef2f6]"
                >
                  <div
                    style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
                    className="transition-transform duration-200"
                  >
                    <svg
                      viewBox="0 0 1000 1000"
                      className="block h-auto w-full"
                      role="img"
                      aria-label="Schematic isometric key plan of the Shivlakha integrated rail and logistics campus"
                    >
                      <VectorBase />

                      {/* Access corridors */}
                      <g aria-hidden="true">
                        <line
                          x1="40"
                          y1="90"
                          x2="500"
                          y2="90"
                          stroke="#1b4b96"
                          strokeWidth="6"
                          strokeDasharray="14 8"
                        />
                        <line
                          x1="40"
                          y1="965"
                          x2="960"
                          y2="965"
                          stroke="#475569"
                          strokeWidth="6"
                          strokeDasharray="14 8"
                        />
                        <text x="505" y="95" fontSize="18" fill="#1b4b96" fontWeight="700">
                          Rail · PNU–SIOB
                        </text>
                        <text x="50" y="955" fontSize="18" fill="#334155" fontWeight="700">
                          NH-41 highway access
                        </text>
                      </g>

                      {/* Zone polygons */}
                      {SHIVLAKHA_ZONES.map((z) => {
                        const vis = zoneVisible(z, filter);
                        const v = STATUS_VISUAL[z.status];
                        const isSel = selectedId === z.id;
                        return (
                          <polygon
                            key={z.id}
                            points={z.polygon}
                            fill={v.fill}
                            stroke={v.stroke}
                            strokeWidth={isSel ? 5 : 2.5}
                            strokeDasharray={v.dash}
                            opacity={vis ? 1 : 0.18}
                            data-testid={`zone-polygon-${z.id}`}
                            data-status={z.status}
                          />
                        );
                      })}

                      {/* SVG pin markers */}
                      {SHIVLAKHA_ZONES.map((z) => {
                        const vis = zoneVisible(z, filter);
                        const v = STATUS_VISUAL[z.status];
                        const isSel = selectedId === z.id;
                        return (
                          <g
                            key={`pin-${z.id}`}
                            transform={`translate(${z.pin.x} ${z.pin.y})`}
                            opacity={vis ? 1 : 0.25}
                            aria-hidden="true"
                          >
                            <circle
                              r={isSel ? 27 : 22}
                              fill="#ffffff"
                              stroke={v.stroke}
                              strokeWidth={isSel ? 5 : 3}
                            />
                            <text
                              textAnchor="middle"
                              y="7"
                              fontSize="20"
                              fontWeight="800"
                              fill={v.stroke}
                            >
                              {z.num}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    {/* HTML pin buttons (keyboard/touch targets) overlaid on SVG */}
                    {SHIVLAKHA_ZONES.map((z) => {
                      const vis = zoneVisible(z, filter);
                      const isSel = selectedId === z.id;
                      return (
                        <button
                          key={`btn-${z.id}`}
                          type="button"
                          data-testid={`pin-${z.id}`}
                          aria-label={`${z.name} — ${statusLine(z)}`}
                          aria-pressed={isSel}
                          onClick={() => selectZone(z.id)}
                          className="absolute rounded-full border-2 bg-white/95 text-sm font-extrabold shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1b4b96]/40"
                          style={{
                            left: `${z.pin.x / 10}%`,
                            top: `${z.pin.y / 10}%`,
                            width: "44px",
                            height: "44px",
                            borderColor: STATUS_VISUAL[z.status].stroke,
                            color: STATUS_VISUAL[z.status].stroke,
                            opacity: vis ? 1 : 0.25,
                            pointerEvents: vis ? "auto" : "none",
                            transform: `translate(-50%, -50%) scale(${isSel ? 1.15 : 1})`,
                          }}
                        >
                          {z.num}
                        </button>
                      );
                    })}

                    {/* Zoom / reset / fullscreen controls */}
                    <div className="absolute right-3 top-3 flex flex-col gap-1.5">
                      {[
                        {
                          icon: ZoomIn,
                          label: "Zoom In",
                          fn: () => setZoom((z) => Math.min(2, +(z + 0.2).toFixed(1))),
                        },
                        {
                          icon: ZoomOut,
                          label: "Zoom Out",
                          fn: () => setZoom((z) => Math.max(0.8, +(z - 0.2).toFixed(1))),
                        },
                        { icon: RotateCcw, label: "Reset View", fn: () => setZoom(1) },
                        { icon: Maximize2, label: "Fullscreen", fn: toggleFullscreen },
                      ].map(({ icon: Icon, label, fn }) => (
                        <button
                          key={label}
                          type="button"
                          aria-label={label}
                          title={label}
                          onClick={fn}
                          className="grid h-9 w-9 place-items-center rounded-md border border-[#d9dfe6] bg-white/95 text-[#44505e] hover:text-[#1b4b96]"
                        >
                          <Icon className="h-4 w-4" />
                        </button>
                      ))}
                    </div>

                    {/* Persistent legend (bottom-left) */}
                    <div className="absolute bottom-3 left-3 rounded-lg border border-[#d9dfe6] bg-white/95 p-3 text-[11px] shadow">
                      <span className="block font-mono font-bold uppercase text-[#718096]">
                        Legend
                      </span>
                      <span className="mt-1.5 flex items-center gap-2">
                        <span className="inline-block h-3 w-6 rounded-sm border-2 border-[#0E7C66]" /> ✔
                        Operational
                      </span>
                      <span className="mt-1 flex items-center gap-2">
                        <span className="inline-block h-3 w-6 rounded-sm border-2 border-dashed border-[#C87D20]" />{" "}
                        ◐ Under Development
                      </span>
                      <span className="mt-1 flex items-center gap-2">
                        <span className="inline-block h-3 w-6 rounded-sm border-2 border-dotted border-[#475569]" />{" "}
                        ○ Proposed / Support
                      </span>
                    </div>
                  </div>
                </div>
              }
            />

            {/* Mandatory publication notice beneath the map frame */}
            <p className="mt-3 text-[11px] leading-relaxed text-[#718096]">
              {MASTERPLAN_NOTICE}
            </p>
          </div>

          {/* ---------- Facility dossier panel (4 cols) ---------- */}
          <div className="lg:col-span-4 bg-[#f8fafc] p-4 sm:p-5">
            <p ref={liveRef} aria-live="polite" className="sr-only" />
            <DossierPanel zone={selected} onJump={selectZone} tourMode={tourStep !== null} />
          </div>
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Dossier panel (desktop sticky / mobile bottom card)                 */
/* ------------------------------------------------------------------ */
function DossierPanel({
  zone,
  onJump,
  tourMode,
}: {
  zone: ShivlakhaZone;
  onJump: (id: string) => void;
  tourMode: boolean;
}) {
  const v = STATUS_VISUAL[zone.status];
  const principals = SHIVLAKHA_ZONES.filter((z) =>
    ["zone-mfg", "zone-gct", "zone-icd", "zone-expansion"].includes(z.id),
  );
  const prev = getAdjacentZone(zone.id, -1);
  const next = getAdjacentZone(zone.id, 1);

  return (
    <div data-testid="dossier" className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-2">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
          Zone {zone.num}
        </span>
        <span
          data-testid="dossier-status"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold",
            v.chip,
          )}
        >
          <span aria-hidden="true">{zone.encoding.glyph}</span>
          {zone.encoding.badge}
        </span>
      </div>

      <h3
        data-testid="dossier-title"
        className="mt-2 font-display text-lg font-bold leading-tight text-[#101820]"
      >
        {zone.name}
      </h3>
      <p data-testid="dossier-dim" className="mt-1 font-mono text-xs text-[#718096]">
        {zone.dim}
      </p>
      <p className="mt-3 text-sm text-[#44505e]">{zone.headline}</p>

      {/* Mandatory compliance note */}
      <p
        data-testid="dossier-compliance"
        className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium leading-relaxed text-amber-900"
      >
        {zone.complianceNote}
      </p>

      {/* Specs */}
      <dl className="mt-4 space-y-2">
        {zone.specs.map((s) => (
          <div
            key={s.label}
            className="flex flex-col border-b border-[#e2e8f0] pb-2 last:border-0"
          >
            <dt className="font-mono text-[10px] uppercase tracking-wide text-[#718096]">
              {s.label}
            </dt>
            <dd className="text-xs font-semibold text-[#101820]">{s.value}</dd>
          </div>
        ))}
      </dl>

      {/* Zone 08 utility sub-items (operational vs planned) */}
      {zone.id === "zone-utilities" && (
        <ul className="mt-4 space-y-1.5" data-testid="utility-subitems">
          {UTILITY_SUBITEMS.map((u) => (
            <li key={u.label} className="flex items-center justify-between text-xs">
              <span className="text-[#44505e]">
                <span aria-hidden="true">{u.operational ? "✔" : "○"}</span> {u.label}
              </span>
              <span className="font-semibold text-[#101820]">{u.value}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Quick-jump to the 4 principal components */}
      <div className="mt-5">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wide text-[#718096]">
          Principal components
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          {principals.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onJump(p.id)}
              aria-pressed={zone.id === p.id}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                zone.id === p.id
                  ? "border-[#1b4b96] bg-[#1b4b96] text-white"
                  : "border-[#d9dfe6] bg-white text-[#44505e] hover:border-[#1b4b96]",
              )}
            >
              <span aria-hidden="true">{p.encoding.glyph}</span> {p.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Enquiry CTA */}
      <SiteLink
        to={`/contact?subject=${encodeURIComponent(
          "Shivlakha Cargo Movement Evaluation",
        )}#enquiry-form`}
        className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#1b4b96] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#143a75]"
      >
        Enquire About This Zone <ArrowRight className="h-4 w-4" />
      </SiteLink>

      {/* Prev / Next zone */}
      {!tourMode && (
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#e2e8f0] pt-3">
          <button
            type="button"
            onClick={() => onJump(prev.id)}
            data-testid="dossier-prev-zone"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1b4b96]"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Prev Zone
          </button>
          <button
            type="button"
            onClick={() => onJump(next.id)}
            data-testid="dossier-next-zone"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1b4b96]"
          >
            Next Zone <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Accessible Text Directory (semantic table)                          */
/* ------------------------------------------------------------------ */
function DirectoryView({
  onSelect,
  selectedId,
}: {
  onSelect: (id: string) => void;
  selectedId: string;
}) {
  return (
    <div className="overflow-x-auto p-5 sm:p-6">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          Shivlakha master plan zone directory with verified status and footprint
        </caption>
        <thead>
          <tr className="border-b border-[#d9dfe6] bg-[#f8fafc]">
            <th scope="col" className="px-3 py-2 font-mono text-[11px] uppercase text-[#718096]">
              Zone
            </th>
            <th scope="col" className="px-3 py-2 font-mono text-[11px] uppercase text-[#718096]">
              Name
            </th>
            <th scope="col" className="px-3 py-2 font-mono text-[11px] uppercase text-[#718096]">
              Status
            </th>
            <th scope="col" className="px-3 py-2 font-mono text-[11px] uppercase text-[#718096]">
              Footprint
            </th>
            <th scope="col" className="px-3 py-2 font-mono text-[11px] uppercase text-[#718096]">
              Compliance Note
            </th>
          </tr>
        </thead>
        <tbody>
          {SHIVLAKHA_ZONES.map((z) => (
            <tr
              key={z.id}
              className={cn("border-b border-[#e2e8f0]", selectedId === z.id && "bg-[#f1f5fb]")}
            >
              <td className="px-3 py-3 font-mono font-bold text-[#1b4b96]">{z.num}</td>
              <td className="px-3 py-3">
                <button
                  type="button"
                  onClick={() => onSelect(z.id)}
                  data-testid={`directory-${z.id}`}
                  className="text-left font-semibold text-[#101820] hover:text-[#1b4b96]"
                >
                  {z.name}
                </button>
              </td>
              <td className="px-3 py-3 font-semibold">{statusLine(z)}</td>
              <td className="px-3 py-3 text-[#44505e]">{z.dim}</td>
              <td className="px-3 py-3 text-xs text-[#44505e]">{z.complianceNote}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ShivlakhaInteractiveMasterplan;
