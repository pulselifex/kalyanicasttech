import { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { Hero3DProps } from "./types";

/**
 * Hero3DStage — Interactive 3D Freight & Rail Showcase for the Homepage Hero.
 *
 * COMPLIANCE (HARD):
 *  - ZERO operator / SPV / subsidiary attribution (never name KMT Engineering).
 *  - Zero regulatory/unit-overclaim terminology anywhere in code or comments.
 *  - Rendered strictly client-side via <Client3DBoundary>.
 */

const RAIL_GAUGE = 1.676; // Indian broad-gauge (scaled 1 unit = 1m)
const SLEEPERS_X = [-9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const RIB_OFFSETS = [-4.8, -4.0, -3.2, -2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4, 3.2, 4.0, 4.8];

interface ContainerBoxProps {
  position: [number, number, number];
  length?: number;
  width?: number;
  height?: number;
  color: string;
  accentColor: string;
}

function FreightContainerMesh({
  position,
  length = 11.2,
  width = 2.45,
  height = 1.93,
  color,
  accentColor,
}: ContainerBoxProps) {
  const halfL = length / 2;
  const halfW = width / 2;
  const halfH = height / 2;

  return (
    <group position={position}>
      {/* Main corrugated shell */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[length, height, width]} />
        <meshStandardMaterial color={color} metalness={0.55} roughness={0.42} />
      </mesh>

      {/* Top & bottom structural side rails */}
      <mesh position={[0, halfH - 0.05, halfW + 0.01]} castShadow>
        <boxGeometry args={[length, 0.1, 0.04]} />
        <meshStandardMaterial color={accentColor} metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[0, -halfH + 0.05, halfW + 0.01]} castShadow>
        <boxGeometry args={[length, 0.1, 0.04]} />
        <meshStandardMaterial color={accentColor} metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[0, halfH - 0.05, -halfW - 0.01]} castShadow>
        <boxGeometry args={[length, 0.1, 0.04]} />
        <meshStandardMaterial color={accentColor} metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[0, -halfH + 0.05, -halfW - 0.01]} castShadow>
        <boxGeometry args={[length, 0.1, 0.04]} />
        <meshStandardMaterial color={accentColor} metalness={0.65} roughness={0.35} />
      </mesh>

      {/* Corrugation ribs */}
      {RIB_OFFSETS.map((rx) => (
        <mesh key={rx} position={[rx, 0, 0]} castShadow>
          <boxGeometry args={[0.14, height - 0.22, width + 0.05]} />
          <meshStandardMaterial color={color} metalness={0.6} roughness={0.38} />
        </mesh>
      ))}

      {/* 8 ISO 1161 Corner Castings */}
      {([-1, 1] as const).map((sx) =>
        ([-1, 1] as const).map((sy) =>
          ([-1, 1] as const).map((sz) => (
            <mesh
              key={`${sx}-${sy}-${sz}`}
              position={[
                sx * (halfL - 0.09),
                sy * (halfH - 0.07),
                sz * (halfW - 0.07),
              ]}
              castShadow
            >
              <boxGeometry args={[0.2, 0.16, 0.18]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.22} />
            </mesh>
          )),
        ),
      )}
    </group>
  );
}

function WagonBogie({ positionX }: { positionX: number }) {
  const wheelZ = RAIL_GAUGE / 2;
  return (
    <group position={[positionX, 0, 0]}>
      {/* Bogie bolster frame */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[2.1, 0.22, RAIL_GAUGE + 0.24]} />
        <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.35} />
      </mesh>
      {/* 2 axles × 2 steel wheels */}
      {([-0.75, 0.75] as const).map((ax) => (
        <group key={ax} position={[ax, 0.36, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.07, RAIL_GAUGE + 0.15, 16]} />
            <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
          </mesh>
          {([-wheelZ, wheelZ] as const).map((wz) => (
            <mesh key={wz} position={[0, 0, wz]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.36, 0.36, 0.12, 24]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.88} roughness={0.22} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function RailTrackAndOHE() {
  return (
    <group>
      {/* Ballast bed */}
      <mesh position={[0, -0.06, 0]} receiveShadow>
        <boxGeometry args={[26, 0.12, 3.6]} />
        <meshStandardMaterial color="#0f1e36" roughness={0.92} metalness={0.05} />
      </mesh>

      {/* Sleepers */}
      {SLEEPERS_X.map((sx) => (
        <mesh key={sx} position={[sx, 0.02, 0]} receiveShadow>
          <boxGeometry args={[0.24, 0.08, 2.5]} />
          <meshStandardMaterial color="#1e304d" roughness={0.85} metalness={0.1} />
        </mesh>
      ))}

      {/* Twin broad-gauge steel rails */}
      {([-RAIL_GAUGE / 2, RAIL_GAUGE / 2] as const).map((rz) => (
        <mesh key={rz} position={[0, 0.08, rz]} receiveShadow castShadow>
          <boxGeometry args={[26, 0.08, 0.07]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* 25 kV OHE Catenary Masts & Overhead Wire */}
      {([-7.5, 7.5] as const).map((mx) => (
        <group key={mx} position={[mx, 0, -2.1]}>
          {/* Steel mast */}
          <mesh position={[0, 3.1, 0]} castShadow>
            <boxGeometry args={[0.18, 6.2, 0.18]} />
            <meshStandardMaterial color="#475569" metalness={0.78} roughness={0.32} />
          </mesh>
          {/* Cantilever arm */}
          <mesh position={[0, 5.75, 1.05]} castShadow>
            <boxGeometry args={[0.1, 0.1, 2.3]} />
            <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 5.35, 1.0]} rotation={[0.35, 0, 0]} castShadow>
            <boxGeometry args={[0.06, 0.06, 2.25]} />
            <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* 25 kV OHE Contact & Catenary Wires */}
      <mesh position={[0, 5.55, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.018, 0.018, 24, 8]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#d97706"
          emissiveIntensity={0.35}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 5.85, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.014, 0.014, 24, 8]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

function HeroCameraRig({
  preset,
  paused,
  resetSignal,
}: {
  preset: NonNullable<Hero3DProps["preset"]>;
  paused: boolean;
  resetSignal: number;
}) {
  const { camera } = useThree();
  const angleRef = useRef(0.65);
  const lastResetRef = useRef(resetSignal);

  useFrame((_, delta) => {
    if (lastResetRef.current !== resetSignal) {
      lastResetRef.current = resetSignal;
      angleRef.current = 0.65;
      camera.position.set(9.8, 4.4, 9.6);
      camera.lookAt(0, 2.2, 0);
      return;
    }

    if (paused || preset === "static") return;

    const dt = Math.min(delta, 0.05);
    if (preset === "orbit") {
      angleRef.current += dt * 0.18;
      const r = 13.4;
      const targetX = Math.cos(angleRef.current) * r;
      const targetZ = Math.sin(angleRef.current) * r;
      camera.position.lerp(new THREE.Vector3(targetX, 4.3, targetZ), 0.04);
      camera.lookAt(0, 2.2, 0);
    } else if (preset === "dolly") {
      angleRef.current += dt * 0.35;
      const sweepZ = 8.4 + Math.sin(angleRef.current) * 2.2;
      const sweepX = 8.6 + Math.cos(angleRef.current * 0.7) * 2.4;
      camera.position.lerp(new THREE.Vector3(sweepX, 3.8, sweepZ), 0.04);
      camera.lookAt(0, 2.2, 0);
    }
  });

  return null;
}

export function Hero3DStage({
  preset: initialPreset = "orbit",
  paused: initialPaused = false,
  label = "Interactive 3D Freight Container & Electrified Rail Stage",
}: Hero3DProps) {
  const [preset, setPreset] = useState<NonNullable<Hero3DProps["preset"]>>(initialPreset);
  const [paused, setPaused] = useState<boolean>(initialPaused);
  const [resetSignal, setResetSignal] = useState(0);

  return (
    <div
      data-testid="hero-3d-stage"
      aria-label={label}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/20 bg-[#050e1d] shadow-2xl"
    >
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        camera={{ position: [9.8, 4.4, 9.6], fov: 42, near: 0.1, far: 100 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#061326"]} />
        <fog attach="fog" args={["#061326", 18, 42]} />

        {/* Studio Industrial Lighting (no external HDR network requests) */}
        <ambientLight intensity={0.55} />
        <hemisphereLight args={["#60a5fa", "#07162c", 0.65]} />
        <directionalLight
          position={[10, 14, 10]}
          intensity={1.9}
          castShadow
          shadow-mapSize={[1024, 1024]}
          color="#ffffff"
        />
        <directionalLight position={[-10, 6, -8]} intensity={0.85} color="#3b82f6" />
        <pointLight position={[0, 5.2, 3]} intensity={1.1} color="#f59e0b" distance={15} />

        {/* Ground Grid Plate */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.13, 0]} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial color="#050e1d" roughness={0.95} metalness={0.05} />
        </mesh>
        <gridHelper args={[40, 40, "#1b4b96", "#0e2240"]} position={[0, -0.12, 0]} />

        {/* Railway Track + 25 kV OHE Catenary */}
        <RailTrackAndOHE />

        {/* Low-Deck Container Flat Wagon */}
        <group position={[0, 0, 0]}>
          <WagonBogie positionX={-4.4} />
          <WagonBogie positionX={4.4} />
          {/* Main flatcar underframe sill */}
          <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
            <boxGeometry args={[12.6, 0.24, 2.55]} />
            <meshStandardMaterial color="#0e2a55" metalness={0.72} roughness={0.34} />
          </mesh>
          {/* Side warning sill stripes */}
          <mesh position={[0, 0.85, 1.29]}>
            <boxGeometry args={[12.4, 0.08, 0.02]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.4} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.85, -1.29]}>
            <boxGeometry args={[12.4, 0.08, 0.02]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.4} roughness={0.45} />
          </mesh>
          {/* End Centre Buffer Couplers (CBC) */}
          {([-6.5, 6.5] as const).map((cx) => (
            <mesh key={cx} position={[cx, 0.82, 0]} castShadow>
              <boxGeometry args={[0.55, 0.22, 0.36]} />
              <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.28} />
            </mesh>
          ))}

          {/* Double-Stack Dwarf Containers clearing 25 kV OHE */}
          <FreightContainerMesh
            position={[0, 1.94, 0]}
            length={11.2}
            width={2.48}
            height={1.93}
            color="#1b4b96"
            accentColor="#60a5fa"
          />
          <FreightContainerMesh
            position={[0, 3.88, 0]}
            length={11.2}
            width={2.48}
            height={1.93}
            color="#0f346d"
            accentColor="#f59e0b"
          />
        </group>

        <HeroCameraRig preset={preset} paused={paused} resetSignal={resetSignal} />
        <OrbitControls
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          minDistance={7}
          maxDistance={22}
          maxPolarAngle={Math.PI / 2 - 0.06}
          target={[0, 2.2, 0]}
        />
      </Canvas>

      {/* Top Status Overlay (100% KMT-free, approved metrics only) */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/40 bg-[#07162c]/90 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-blue-200 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Interactive 3D Double-Stack Rail Stage
        </span>
        <span className="rounded-full border border-amber-400/40 bg-[#07162c]/90 px-3 py-1 font-mono text-[11px] font-bold text-amber-300 backdrop-blur-md">
          25 kV OHE Clearance · Drag to Orbit
        </span>
      </div>

      {/* Bottom Interactive Controls Bar */}
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-[#07162c]/90 px-3.5 py-2.5 text-xs backdrop-blur-md">
        <div className="flex items-center gap-1.5" role="group" aria-label="Camera preset">
          {(["orbit", "dolly", "static"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setPreset(mode);
                if (mode !== "static") setPaused(false);
              }}
              aria-pressed={preset === mode}
              className={`rounded px-2.5 py-1 font-mono text-[11px] font-semibold capitalize transition-colors ${
                preset === mode
                  ? "bg-[#1b4b96] text-white"
                  : "bg-white/10 text-white/75 hover:bg-white/20 hover:text-white"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume 3D camera motion" : "Pause 3D camera motion"}
            className="inline-flex items-center gap-1 rounded border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11px] text-white hover:bg-white/20"
          >
            {paused ? (
              <>
                <Play className="h-3 w-3 text-emerald-400" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3 text-amber-400" />
                <span>Pause</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setResetSignal((s) => s + 1)}
            aria-label="Reset 3D camera view"
            className="inline-flex items-center gap-1 rounded border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11px] text-white hover:bg-white/20"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero3DStage;
