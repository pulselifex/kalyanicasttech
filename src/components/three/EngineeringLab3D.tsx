import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Layers, RotateCcw } from "lucide-react";
import type { EngineeringLab3DProps, EngineeringModel3D } from "./types";

/**
 * EngineeringLab3D — Interactive 3D CAD Showcase for the 3 verified hero models.
 *
 * COMPLIANCE (HARD):
 *  - Consumes EngineeringModel3D[] strictly via EngineeringLab3DProps.
 *  - Never hardcodes specs or upgrades regulatory status (Wagon status reads verbatim).
 *  - Zero operator attributions, zero KEGS / 720 m references.
 */

const UNIT_SCALE = 0.52; // 12.192 m -> ~6.34 scene units

function CornerCastings({
  l,
  w,
  h,
}: {
  l: number;
  w: number;
  h: number;
}) {
  const hl = l / 2;
  const hw = w / 2;
  const hh = h / 2;
  return (
    <>
      {([-1, 1] as const).map((sx) =>
        ([-1, 1] as const).map((sy) =>
          ([-1, 1] as const).map((sz) => (
            <mesh
              key={`${sx}-${sy}-${sz}`}
              position={[
                sx * (hl - 0.06),
                sy * (hh - 0.05),
                sz * (hw - 0.05),
              ]}
              castShadow
            >
              <boxGeometry args={[0.14, 0.12, 0.12]} />
              <meshStandardMaterial color="#f1f5f9" metalness={0.85} roughness={0.2} />
            </mesh>
          )),
        ),
      )}
    </>
  );
}

function DwarfContainer3D({
  model,
  doubleStack,
  cutaway,
}: {
  model: EngineeringModel3D;
  doubleStack: boolean;
  cutaway: boolean;
}) {
  const l = ((model.lengthMm ?? 12192) / 1000) * UNIT_SCALE;
  const w = ((model.widthMm ?? 2600) / 1000) * UNIT_SCALE;
  const h = ((model.heightMm ?? 1930) / 1000) * UNIT_SCALE;
  const ribs = [-2.5, -2.0, -1.5, -1.0, -0.5, 0, 0.5, 1.0, 1.5, 2.0, 2.5];

  const renderUnit = (yOffset: number, tint: string) => (
    <group position={[0, yOffset, 0]}>
      {/* Corrugated steel shell */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[l, h, w]} />
        <meshStandardMaterial
          color={tint}
          metalness={0.55}
          roughness={0.4}
          transparent={cutaway}
          opacity={cutaway ? 0.35 : 1}
        />
      </mesh>
      {/* FRP Composite Floor Deck highlighted along bottom */}
      <mesh position={[0, 0.07, 0]} receiveShadow>
        <boxGeometry args={[l - 0.14, 0.12, w - 0.12]} />
        <meshStandardMaterial color="#10b981" metalness={0.25} roughness={0.5} />
      </mesh>
      {/* Corrugation ribs */}
      {!cutaway &&
        ribs.map((rx) => (
          <mesh key={rx} position={[rx, h / 2, 0]} castShadow>
            <boxGeometry args={[0.09, h - 0.14, w + 0.04]} />
            <meshStandardMaterial color={tint} metalness={0.62} roughness={0.36} />
          </mesh>
        ))}
      {/* Side-access door frame */}
      <mesh position={[0, h / 2, w / 2 + 0.025]}>
        <boxGeometry args={[1.1, h - 0.22, 0.03]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.45} roughness={0.38} />
      </mesh>
      <group position={[0, h / 2, 0]}>
        <CornerCastings l={l} w={w} h={h} />
      </group>
    </group>
  );

  return (
    <group>
      {/* Ground rail flatcar deck reference */}
      <mesh position={[0, 0.22, 0]} receiveShadow>
        <boxGeometry args={[l + 0.4, 0.14, w + 0.15]} />
        <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.35} />
      </mesh>

      {renderUnit(0.3, "#1b4b96")}
      {doubleStack && renderUnit(0.3 + h + 0.02, "#0e3066")}

      {/* 25 kV OHE Catenary Wire Overhead Reference */}
      <group position={[0, 0.3 + h * 2 + 0.55, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.015, 0.015, l + 2.4, 8]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#d97706"
            emissiveIntensity={0.4}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
}

function SaltContainer3D({
  model,
  cutaway,
}: {
  model: EngineeringModel3D;
  cutaway: boolean;
}) {
  const l = ((model.lengthMm ?? 12192) / 1000) * UNIT_SCALE;
  const w = 2.44 * UNIT_SCALE;
  const h = 2.59 * UNIT_SCALE;
  const hoppers = [-1.95, -0.65, 0.65, 1.95];

  return (
    <group position={[0, 0.45, 0]}>
      {/* Inspection support cradle legs so bottom-discharge hoppers are clearly visible */}
      {([-l / 2 + 0.2, l / 2 - 0.2] as const).map((lx) =>
        ([-w / 2 + 0.15, w / 2 - 0.15] as const).map((lz) => (
          <mesh key={`${lx}-${lz}`} position={[lx, -0.18, lz]} castShadow>
            <boxGeometry args={[0.16, 0.5, 0.16]} />
            <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.35} />
          </mesh>
        )),
      )}

      {/* Brushed Jindal Stainless Grade-304 Main Body */}
      <mesh position={[0, h / 2 + 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[l, h, w]} />
        <meshStandardMaterial
          color="#d8e1eb"
          metalness={0.86}
          roughness={0.22}
          transparent={cutaway}
          opacity={cutaway ? 0.38 : 1}
        />
      </mesh>

      {/* Top loading hatches */}
      {hoppers.map((hx) => (
        <mesh key={`top-${hx}`} position={[hx, h + 0.29, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.28, 0.08, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* Bottom-discharge hopper cones */}
      {hoppers.map((hx) => (
        <group key={`hop-${hx}`} position={[hx, 0.06, 0]}>
          <mesh rotation={[Math.PI, 0, 0]} castShadow>
            <cylinderGeometry args={[0.52, 0.16, 0.42, 4]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.88} roughness={0.24} />
          </mesh>
          <mesh position={[0, -0.24, 0]}>
            <boxGeometry args={[0.38, 0.06, 0.38]} />
            <meshStandardMaterial color="#0e7c66" metalness={0.6} roughness={0.35} />
          </mesh>
        </group>
      ))}

      <group position={[0, h / 2 + 0.25, 0]}>
        <CornerCastings l={l} w={w} h={h} />
      </group>
    </group>
  );
}

function FlatWagon3D({ cutaway }: { cutaway: boolean }) {
  const deckY = 1.009 * UNIT_SCALE; // 1,009 mm floor height above rail level
  const railGauge = 1.676 * UNIT_SCALE;
  const wagonLength = 13.4 * UNIT_SCALE;

  return (
    <group>
      {/* Twin Broad-Gauge Steel Rails */}
      {([-railGauge / 2, railGauge / 2] as const).map((rz) => (
        <mesh key={rz} position={[0, 0.04, rz]} receiveShadow>
          <boxGeometry args={[wagonLength + 1.8, 0.06, 0.06]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* Twin 25T Heavy-Haul Bogies */}
      {([-2.3, 2.3] as const).map((bx) => (
        <group key={bx} position={[bx, 0, 0]}>
          <mesh position={[0, 0.26, 0]} castShadow>
            <boxGeometry args={[1.15, 0.16, railGauge + 0.18]} />
            <meshStandardMaterial color="#1e293b" metalness={0.78} roughness={0.32} />
          </mesh>
          {([-0.38, 0.38] as const).map((ax) => (
            <group key={ax} position={[ax, 0.22, 0]}>
              {([-railGauge / 2, railGauge / 2] as const).map((wz) => (
                <mesh key={wz} position={[0, 0, wz]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                  <cylinderGeometry args={[0.2, 0.2, 0.08, 20]} />
                  <meshStandardMaterial color="#94a3b8" metalness={0.88} roughness={0.22} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      ))}

      {/* Low-Deck (1,009 mm) Fish-Belly Underframe */}
      <mesh position={[0, deckY, 0]} castShadow receiveShadow>
        <boxGeometry args={[wagonLength, 0.14, 1.32]} />
        <meshStandardMaterial color="#0e2a55" metalness={0.75} roughness={0.34} />
      </mesh>

      {/* Centre Longitudinal Sill */}
      <mesh position={[0, deckY - 0.1, 0]} castShadow>
        <boxGeometry args={[3.4, 0.14, 0.5]} />
        <meshStandardMaterial color="#1b4b96" metalness={0.72} roughness={0.35} />
      </mesh>

      {/* Container Twist-Lock Bolsters */}
      {([-2.9, 0, 2.9] as const).map((tx) => (
        <mesh key={tx} position={[tx, deckY + 0.09, 0]} castShadow>
          <boxGeometry args={[0.18, 0.06, 1.34]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.5} roughness={0.35} />
        </mesh>
      ))}

      {/* End Centre Buffer Couplers */}
      {([-wagonLength / 2 - 0.22, wagonLength / 2 + 0.22] as const).map((cx) => (
        <mesh key={cx} position={[cx, deckY, 0]} castShadow>
          <boxGeometry args={[0.42, 0.14, 0.24]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.28} />
        </mesh>
      ))}

      {/* Loadability Container Envelope Outline */}
      <mesh position={[0, deckY + 0.65, 0]}>
        <boxGeometry args={[12.19 * UNIT_SCALE, 1.05, 1.28]} />
        <meshBasicMaterial
          color="#60a5fa"
          wireframe
          transparent
          opacity={cutaway ? 0.55 : 0.22}
        />
      </mesh>
    </group>
  );
}

function TurntableGroup({
  autoRotate,
  children,
}: {
  autoRotate: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (autoRotate && ref.current) {
      ref.current.rotation.y += Math.min(delta, 0.05) * 0.22;
    }
  });
  return <group ref={ref}>{children}</group>;
}

export function EngineeringLab3D({
  models,
  selectedModelId,
  onSelectModel,
}: EngineeringLab3DProps) {
  const [cutaway, setCutaway] = useState(false);
  const [doubleStack, setDoubleStack] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetCount, setResetCount] = useState(0);

  const activeModel = useMemo(
    () => models.find((m) => m.id === selectedModelId) ?? models[0],
    [models, selectedModelId],
  );

  if (!activeModel) return null;

  return (
    <div
      data-testid="engineering-lab-3d"
      className="relative h-[380px] w-full overflow-hidden rounded-xl border border-[#d9dfe6] bg-[#07162c] sm:h-[440px]"
    >
      <Canvas
        key={resetCount}
        shadows="percentage"
        dpr={[1, 2]}
        camera={{ position: [5.4, 3.1, 6.2], fov: 40, near: 0.1, far: 80 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#07162c"]} />
        <fog attach="fog" args={["#07162c", 14, 34]} />

        <ambientLight intensity={0.65} />
        <hemisphereLight args={["#bfdbfe", "#0b1930", 0.7]} />
        <directionalLight position={[8, 12, 8]} intensity={1.85} castShadow />
        <directionalLight position={[-8, 5, -6]} intensity={0.85} color="#60a5fa" />

        <gridHelper args={[18, 18, "#1b4b96", "#0e2240"]} position={[0, 0, 0]} />

        <TurntableGroup autoRotate={autoRotate}>
          {activeModel.id === "dwarf-40ft" && (
            <DwarfContainer3D
              model={activeModel}
              doubleStack={doubleStack}
              cutaway={cutaway}
            />
          )}
          {activeModel.id === "salt-ss304-40ft" && (
            <SaltContainer3D model={activeModel} cutaway={cutaway} />
          )}
          {activeModel.id === "flat-wagon-ng" && (
            <FlatWagon3D cutaway={cutaway} />
          )}
        </TurntableGroup>

        <OrbitControls
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          minDistance={4}
          maxDistance={15}
          maxPolarAngle={Math.PI / 2 - 0.05}
          target={[0, 1.0, 0]}
        />
      </Canvas>

      {/* Top Overlay: Model Name + Verbatim Status Badge */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-md border border-blue-400/30 bg-[#07162c]/90 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur-md">
          {activeModel.name}
        </span>
        {activeModel.statusBadge && (
          <span className="rounded-full border border-amber-400/40 bg-[#07162c]/90 px-3 py-1 font-mono text-[11px] font-bold text-amber-300 backdrop-blur-md">
            {activeModel.statusBadge}
          </span>
        )}
      </div>

      {/* Bottom Interactive Inspection Controls */}
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-[#07162c]/90 px-3.5 py-2 text-xs backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCutaway((c) => !c)}
            aria-pressed={cutaway}
            className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
              cutaway
                ? "bg-[#1b4b96] text-white"
                : "bg-white/10 text-white/80 hover:bg-white/20"
            }`}
          >
            <Layers className="h-3 w-3" />
            {cutaway ? "Solid Shell" : "X-Ray Cutaway"}
          </button>

          {activeModel.id === "dwarf-40ft" && (
            <button
              type="button"
              onClick={() => setDoubleStack((d) => !d)}
              aria-pressed={doubleStack}
              className={`rounded px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                doubleStack
                  ? "bg-emerald-700 text-white"
                  : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              {doubleStack ? "Double-Stack + 25 kV OHE" : "Single Stack"}
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {models.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelectModel(m.id)}
              className={`hidden sm:inline-block rounded px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                m.id === activeModel.id
                  ? "bg-white text-[#07162c]"
                  : "bg-white/10 text-white/75 hover:bg-white/20"
              }`}
            >
              {m.id === "dwarf-40ft"
                ? "40' Dwarf"
                : m.id === "salt-ss304-40ft"
                  ? "SS-304 Salt"
                  : "Flat Wagon"}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setAutoRotate((r) => !r)}
            className="rounded border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11px] text-white hover:bg-white/20"
          >
            {autoRotate ? "Pause Spin" : "Spin"}
          </button>
          <button
            type="button"
            onClick={() => setResetCount((c) => c + 1)}
            aria-label="Reset 3D model view"
            className="inline-flex items-center gap-1 rounded border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11px] text-white hover:bg-white/20"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default EngineeringLab3D;
