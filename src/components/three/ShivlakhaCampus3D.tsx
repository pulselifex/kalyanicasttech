import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { RotateCcw, X } from "lucide-react";
import type { Campus3DProps, ZoneFilter } from "./types";
import type { ShivlakhaZone, ZoneStatus } from "@/data/shivlakhaZones";

/**
 * ShivlakhaCampus3D — 3D Campus Digital Twin for /shivlakha-rail-logistics.
 *
 * COMPLIANCE (HARD):
 *  - Consumes SHIVLAKHA_ZONES strictly via Campus3DProps (never duplicates data).
 *  - Selecting any zone calls onSelectZone(zone.id) to keep <DossierPanel> + #zone-* hash in sync.
 *  - Redundant status encoding (colour + ✔ / ◐ / ○ glyph + text).
 *  - NO animated trains or moving cranes (static rail infrastructure only).
 *  - Strictly follows verifiedFactsCompliance rules in both code and comments.
 */

const SCALE = 0.024; // 1000×1000 SVG -> 24m × 24m campus plane (-12..+12)

const STATUS_3D_STYLE: Record<
  ZoneStatus,
  { fill: string; border: string; badgeBg: string; height: number }
> = {
  OPERATIONAL: {
    fill: "#0e7c66",
    border: "#10b981",
    badgeBg: "#065f46",
    height: 0.22,
  },
  UNDER_DEVELOPMENT: {
    fill: "#c87d20",
    border: "#f59e0b",
    badgeBg: "#92400e",
    height: 0.16,
  },
  PROPOSED: {
    fill: "#475569",
    border: "#94a3b8",
    badgeBg: "#334155",
    height: 0.08,
  },
  SUPPORT: {
    fill: "#3b526b",
    border: "#64748b",
    badgeBg: "#1e293b",
    height: 0.14,
  },
};

interface ZoneGeometryBox {
  cx: number;
  cz: number;
  w: number;
  d: number;
}

function parsePolygonBox(polygon: string): ZoneGeometryBox {
  const pairs = polygon
    .trim()
    .split(/\s+/)
    .map((pair) => {
      const [xs, ys] = pair.split(",");
      return { x: Number(xs ?? 500), y: Number(ys ?? 500) };
    });

  const minX = Math.min(...pairs.map((p) => p.x));
  const maxX = Math.max(...pairs.map((p) => p.x));
  const minY = Math.min(...pairs.map((p) => p.y));
  const maxY = Math.max(...pairs.map((p) => p.y));

  return {
    cx: ((minX + maxX) / 2 - 500) * SCALE,
    cz: ((minY + maxY) / 2 - 500) * SCALE,
    w: Math.max(1.5, (maxX - minX) * SCALE),
    d: Math.max(1.2, (maxY - minY) * SCALE),
  };
}

function zoneMatchesFilter(z: ShivlakhaZone, filter: ZoneFilter): boolean {
  if (filter === "all") return true;
  if (filter === "operational") return z.status === "OPERATIONAL";
  if (filter === "under-development") return z.status === "UNDER_DEVELOPMENT";
  if (filter === "proposed") return z.status === "PROPOSED";
  if (filter === "support") return z.status === "SUPPORT";
  return true;
}

/** Static zone-specific industrial structures (no animated trains/cranes). */
function ZoneStructures({
  zone,
  box,
  opacity,
}: {
  zone: ShivlakhaZone;
  box: ZoneGeometryBox;
  opacity: number;
}) {
  const transparent = opacity < 1;

  switch (zone.id) {
    case "zone-gct": {
      // Operational GCT: 2 × 720 m rail siding + paved wharf + static container stacks
      return (
        <group position={[box.cx, 0.22, box.cz]}>
          {/* North & South reinforced paved handling platforms */}
          <mesh position={[0, 0.04, -box.d * 0.26]} receiveShadow castShadow>
            <boxGeometry args={[box.w * 0.9, 0.08, box.d * 0.28]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.8} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, 0.04, box.d * 0.26]} receiveShadow castShadow>
            <boxGeometry args={[box.w * 0.9, 0.08, box.d * 0.28]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.8} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* Dual broad-gauge siding lines */}
          {([-0.24, 0.24] as const).map((tz) => (
            <mesh key={tz} position={[0, 0.05, tz]} receiveShadow>
              <boxGeometry args={[box.w * 0.94, 0.05, 0.22]} />
              <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.3} transparent={transparent} opacity={opacity} />
            </mesh>
          ))}
          {/* Static container stacks */}
          {([-3.0, -1.6, 0.4, 2.2] as const).map((cx, i) => (
            <mesh key={cx} position={[cx, 0.24, -box.d * 0.26]} castShadow>
              <boxGeometry args={[1.1, 0.34, 0.42]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#1b4b96" : "#0e7c66"}
                metalness={0.4}
                roughness={0.45}
                transparent={transparent}
                opacity={opacity}
              />
            </mesh>
          ))}
        </group>
      );
    }

    case "zone-mfg": {
      // Operational Mfg Shed (220 m × 45 m proportions) + 5-acre maintenance bay + internal spur
      return (
        <group position={[box.cx, 0.22, box.cz]}>
          {/* Main manufacturing shed */}
          <mesh position={[-box.w * 0.12, 0.46, 0]} castShadow receiveShadow>
            <boxGeometry args={[box.w * 0.56, 0.92, box.d * 0.52]} />
            <meshStandardMaterial color="#1b4b96" metalness={0.5} roughness={0.38} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* Ridge skylight */}
          <mesh position={[-box.w * 0.12, 0.96, 0]} castShadow>
            <boxGeometry args={[box.w * 0.5, 0.12, box.d * 0.16]} />
            <meshStandardMaterial color="#93c5fd" metalness={0.2} roughness={0.25} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* Adjacent 5-acre maintenance shed */}
          <mesh position={[box.w * 0.3, 0.34, 0.15]} castShadow receiveShadow>
            <boxGeometry args={[box.w * 0.22, 0.68, box.d * 0.42]} />
            <meshStandardMaterial color="#0e2a55" metalness={0.5} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* Internal rail spur line */}
          <mesh position={[0, 0.03, -box.d * 0.38]}>
            <boxGeometry args={[box.w * 0.88, 0.04, 0.18]} />
            <meshStandardMaterial color="#64748b" metalness={0.75} roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>
      );
    }

    case "zone-icd": {
      // Under-development 30-acre ICD parcel (graded slabs + customs gate frame)
      return (
        <group position={[box.cx, 0.16, box.cz]}>
          {/* Graded yard pads */}
          {([-1.8, 1.8] as const).map((offsetZ) => (
            <mesh key={offsetZ} position={[0, 0.03, offsetZ]} receiveShadow>
              <boxGeometry args={[box.w * 0.78, 0.06, box.d * 0.26]} />
              <meshStandardMaterial color="#f59e0b" transparent opacity={opacity * 0.28} roughness={0.7} />
            </mesh>
          ))}
          {/* Customs administration building outline (under development wireframe accent) */}
          <mesh position={[-box.w * 0.24, 0.32, 0]} castShadow>
            <boxGeometry args={[1.6, 0.6, 1.4]} />
            <meshStandardMaterial
              color="#d97706"
              transparent
              opacity={opacity * 0.65}
              roughness={0.45}
            />
          </mesh>
          <mesh position={[-box.w * 0.24, 0.32, 0]}>
            <boxGeometry args={[1.64, 0.64, 1.44]} />
            <meshBasicMaterial color="#b45309" wireframe transparent opacity={opacity * 0.8} />
          </mesh>
        </group>
      );
    }

    case "zone-utilities": {
      // Utilities & Access: 220 kV substation, 100 MT weighbridge, 3-acre residential, retention pond
      return (
        <group position={[box.cx, 0.14, box.cz]}>
          {/* 220 kV GETCO Substation */}
          <group position={[-box.w * 0.28, 0.22, -box.d * 0.2]}>
            <mesh castShadow>
              <boxGeometry args={[1.2, 0.44, 0.9]} />
              <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.35} transparent={transparent} opacity={opacity} />
            </mesh>
            {([-0.32, 0.32] as const).map((tx) => (
              <mesh key={tx} position={[tx, 0.34, 0]} castShadow>
                <cylinderGeometry args={[0.12, 0.12, 0.32, 12]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.25} transparent={transparent} opacity={opacity} />
              </mesh>
            ))}
          </group>
          {/* 100 MT Road Weighbridge near NH-41 */}
          <mesh position={[box.w * 0.26, 0.08, box.d * 0.3]} castShadow>
            <boxGeometry args={[1.8, 0.14, 0.55]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 3-acre residential complex */}
          <mesh position={[-box.w * 0.26, 0.28, box.d * 0.22]} castShadow>
            <boxGeometry args={[1.5, 0.56, 1.1]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.65} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* Water retention pond & green belt */}
          <mesh position={[box.w * 0.22, 0.03, -box.d * 0.18]} receiveShadow>
            <boxGeometry args={[1.8, 0.05, 1.2]} />
            <meshStandardMaterial color="#0284c7" metalness={0.35} roughness={0.18} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>
      );
    }

    default: {
      // Proposed parcels (60-acre expansion, 12-acre foundry, future development area)
      return (
        <group position={[box.cx, 0.08, box.cz]}>
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[box.w * 0.88, 0.04, box.d * 0.82]} />
            <meshBasicMaterial color="#64748b" wireframe transparent opacity={opacity * 0.5} />
          </mesh>
        </group>
      );
    }
  }
}

function CampusCorridors() {
  const railZ = (90 - 500) * SCALE;
  const highwayZ = (965 - 500) * SCALE;

  return (
    <group>
      {/* Campus Ground Base Slab */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[26, 0.1, 26]} />
        <meshStandardMaterial color="#e7edf3" roughness={0.92} />
      </mesh>

      {/* Internal Paved Campus Road Network matching SVG base */}
      <mesh position={[0, 0.01, (267 - 500) * SCALE]} receiveShadow>
        <boxGeometry args={[21.5, 0.02, 0.45]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.01, (457 - 500) * SCALE]} receiveShadow>
        <boxGeometry args={[21.5, 0.02, 0.45]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.01, (667 - 500) * SCALE]} receiveShadow>
        <boxGeometry args={[21.5, 0.02, 0.45]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
      </mesh>
      <mesh position={[(497 - 500) * SCALE, 0.01, 0.4]} receiveShadow>
        <boxGeometry args={[0.45, 0.02, 21]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
      </mesh>

      {/* North Broad-Gauge Rail Corridor (Western Railway PNU–SIOB) */}
      <mesh position={[-5.4, 0.03, railZ]} receiveShadow>
        <boxGeometry args={[12.5, 0.06, 0.7]} />
        <meshStandardMaterial color="#1b4b96" metalness={0.45} roughness={0.4} />
      </mesh>

      {/* South Highway Corridor (NH-41) */}
      <mesh position={[0, 0.03, highwayZ]} receiveShadow>
        <boxGeometry args={[23, 0.06, 0.85]} />
        <meshStandardMaterial color="#334155" roughness={0.75} />
      </mesh>
    </group>
  );
}

function CampusCameraController({
  selectedBox,
  tourActive,
  resetSignal,
}: {
  selectedBox: ZoneGeometryBox | null;
  tourActive: boolean;
  resetSignal: number;
}) {
  const { camera } = useThree();
  const lastResetRef = useRef(resetSignal);

  useFrame(() => {
    if (lastResetRef.current !== resetSignal) {
      lastResetRef.current = resetSignal;
      camera.position.lerp(new THREE.Vector3(16, 15, 17), 0.25);
      camera.lookAt(0, 0, 0);
      return;
    }

    if (tourActive && selectedBox) {
      const targetPos = new THREE.Vector3(
        selectedBox.cx + 7.5,
        8.2,
        selectedBox.cz + 8.5,
      );
      camera.position.lerp(targetPos, 0.05);
      camera.lookAt(selectedBox.cx, 0.4, selectedBox.cz);
    }
  });

  return null;
}

export function ShivlakhaCampus3D({
  zones,
  selectedZoneId,
  onSelectZone,
  activeFilter,
  tourStepIndex,
  onExitTour,
}: Campus3DProps) {
  const [hoveredZoneId, setHoveredZoneId] = useState<string | null>(null);
  const [resetSignal, setResetSignal] = useState(0);

  const zoneBoxes = useMemo(
    () =>
      zones.map((z) => ({
        zone: z,
        box: parsePolygonBox(z.polygon),
      })),
    [zones],
  );

  const selectedEntry = useMemo(
    () => zoneBoxes.find((entry) => entry.zone.id === selectedZoneId) ?? null,
    [zoneBoxes, selectedZoneId],
  );

  return (
    <div
      data-testid="shivlakha-3d-campus"
      className="relative h-[460px] w-full overflow-hidden rounded-xl border border-[#d9dfe6] bg-[#eef2f6] sm:h-[540px]"
    >
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        camera={{ position: [16, 15, 17], fov: 42, near: 0.1, far: 150 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#e6edf4"]} />
        <fog attach="fog" args={["#e6edf4", 32, 68]} />

        <ambientLight intensity={0.75} />
        <hemisphereLight args={["#ffffff", "#cbd5e1", 0.7]} />
        <directionalLight
          position={[16, 24, 14]}
          intensity={1.55}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />

        <CampusCorridors />

        {zoneBoxes.map(({ zone, box }) => {
          const isVisible = zoneMatchesFilter(zone, activeFilter);
          const isSelected = selectedZoneId === zone.id;
          const isHovered = hoveredZoneId === zone.id;
          const style = STATUS_3D_STYLE[zone.status];
          const opacity = isVisible ? 1 : 0.22;

          return (
            <group key={zone.id}>
              {/* Clickable Zone Parcel Pad */}
              <mesh
                position={[box.cx, style.height / 2, box.cz]}
                receiveShadow
                castShadow
                onClick={(e) => {
                  e.stopPropagation();
                  if (isVisible) onSelectZone(zone.id);
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  if (isVisible) {
                    setHoveredZoneId(zone.id);
                    document.body.style.cursor = "pointer";
                  }
                }}
                onPointerOut={() => {
                  setHoveredZoneId(null);
                  document.body.style.cursor = "auto";
                }}
              >
                <boxGeometry args={[box.w, style.height, box.d]} />
                <meshStandardMaterial
                  color={isSelected || isHovered ? style.border : style.fill}
                  roughness={0.72}
                  metalness={0.12}
                  transparent
                  opacity={isVisible ? (isSelected ? 0.55 : 0.34) : 0.14}
                />
              </mesh>

              {/* Selection / Status Border Rim */}
              <mesh position={[box.cx, style.height + 0.02, box.cz]}>
                <boxGeometry args={[box.w + 0.08, 0.04, box.d + 0.08]} />
                <meshBasicMaterial
                  color={isSelected ? "#1b4b96" : style.border}
                  wireframe
                  transparent
                  opacity={isVisible ? (isSelected ? 1 : 0.65) : 0.2}
                />
              </mesh>

              {/* Zone Industrial Structures */}
              <ZoneStructures zone={zone} box={box} opacity={opacity} />

              {/* Accessible Interactive 3D Pin Badge synced to SHIVLAKHA_ZONES */}
              <Html
                position={[box.cx, style.height + 0.95, box.cz]}
                center
                distanceFactor={24}
                zIndexRange={[10, 0]}
              >
                <button
                  type="button"
                  data-testid={`3d-pin-${zone.id}`}
                  aria-label={`${zone.name} — ${zone.encoding.glyph} ${zone.encoding.badge}`}
                  aria-pressed={isSelected}
                  disabled={!isVisible}
                  onClick={() => onSelectZone(zone.id)}
                  style={{
                    borderColor: isSelected ? "#1b4b96" : style.border,
                    backgroundColor: isSelected ? "#1b4b96" : "#ffffff",
                    color: isSelected ? "#ffffff" : style.badgeBg,
                    opacity: isVisible ? 1 : 0.3,
                  }}
                  className="flex h-8 min-w-8 items-center justify-center gap-1 rounded-full border-2 px-2 text-xs font-extrabold shadow-md transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4b96]"
                >
                  <span aria-hidden="true">{zone.encoding.glyph}</span>
                  <span>{zone.num}</span>
                </button>
              </Html>
            </group>
          );
        })}

        <CampusCameraController
          selectedBox={selectedEntry?.box ?? null}
          tourActive={tourStepIndex !== null}
          resetSignal={resetSignal}
        />
        <OrbitControls
          enableDamping
          dampingFactor={0.08}
          minDistance={8}
          maxDistance={34}
          maxPolarAngle={Math.PI / 2 - 0.08}
          target={
            selectedEntry && tourStepIndex !== null
              ? [selectedEntry.box.cx, 0, selectedEntry.box.cz]
              : [0, 0, 0]
          }
        />
      </Canvas>

      {/* Top-Right Controls: Reset View & Tour Exit if active */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
        {tourStepIndex !== null && (
          <button
            type="button"
            onClick={onExitTour}
            className="inline-flex items-center gap-1 rounded-md border border-[#d9dfe6] bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-[#101820] shadow-sm hover:border-[#1b4b96]"
          >
            <X className="h-3.5 w-3.5" /> Exit Tour
          </button>
        )}
        <button
          type="button"
          onClick={() => setResetSignal((s) => s + 1)}
          aria-label="Reset 3D campus camera"
          className="inline-flex items-center gap-1 rounded-md border border-[#d9dfe6] bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-[#44505e] shadow-sm hover:text-[#1b4b96]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset Camera
        </button>
      </div>

      {/* Redundant Status Legend Overlay (bottom-left) */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-lg border border-[#d9dfe6] bg-white/95 p-3 text-[11px] shadow">
        <span className="block font-mono font-bold uppercase text-[#718096]">
          3D Digital Twin Legend
        </span>
        <span className="mt-1.5 flex items-center gap-2 text-[#101820]">
          <span className="inline-block h-3 w-5 rounded-sm border-2 border-[#0E7C66] bg-[#0e7c66]/20" />{" "}
          ✔ Operational
        </span>
        <span className="mt-1 flex items-center gap-2 text-[#101820]">
          <span className="inline-block h-3 w-5 rounded-sm border-2 border-dashed border-[#C87D20] bg-[#c87d20]/20" />{" "}
          ◐ Under Development
        </span>
        <span className="mt-1 flex items-center gap-2 text-[#101820]">
          <span className="inline-block h-3 w-5 rounded-sm border-2 border-dotted border-[#475569] bg-[#475569]/15" />{" "}
          ○ Proposed / Support
        </span>
      </div>
    </div>
  );
}

export default ShivlakhaCampus3D;
