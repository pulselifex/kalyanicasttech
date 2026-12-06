import { lazy, useState } from "react";
import { Box, CheckCircle2, TrainFront } from "lucide-react";
import { ENGINEERING_LAB_MODELS } from "@/data/engineeringLab";
import type { EngineeringModel3D } from "./types";
import { Client3DBoundary, lazyClient3D } from "./Client3DBoundary";

const LazyEngineeringLab3D = lazyClient3D(() => import("./EngineeringLab3D"));

function EngineeringLab2DFallback({ model }: { model: EngineeringModel3D }) {
  return (
    <div
      data-testid={`engineering-lab-2d-${model.id}`}
      className="flex h-[380px] flex-col justify-between rounded-xl border border-[#d9dfe6] bg-[#07162c] p-6 text-white sm:h-[440px]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 font-mono text-xs font-bold text-blue-200">
          {model.category === "wagon" ? (
            <TrainFront className="h-3.5 w-3.5 text-amber-400" />
          ) : (
            <Box className="h-3.5 w-3.5 text-blue-300" />
          )}
          2D Engineering Schematic Summary
        </span>
        {model.statusBadge && (
          <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-bold text-amber-200">
            {model.statusBadge}
          </span>
        )}
      </div>

      <div className="my-auto space-y-4">
        <h4 className="font-display text-2xl font-bold text-white">
          {model.name}
        </h4>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 font-mono text-xs">
          {model.heightMm !== undefined && (
            <div className="rounded-lg border border-white/15 bg-white/5 p-3">
              <span className="block text-[10px] uppercase text-blue-200">
                {model.category === "wagon" ? "Deck Height" : "External Height"}
              </span>
              <span className="mt-0.5 block font-bold text-white">
                {model.heightMm.toLocaleString("en-US")} mm
              </span>
            </div>
          )}
          {model.grossT !== undefined && (
            <div className="rounded-lg border border-white/15 bg-white/5 p-3">
              <span className="block text-[10px] uppercase text-blue-200">
                Gross Weight
              </span>
              <span className="mt-0.5 block font-bold text-white">
                {model.grossT} MT
              </span>
            </div>
          )}
          {model.tareT !== undefined && (
            <div className="rounded-lg border border-white/15 bg-white/5 p-3">
              <span className="block text-[10px] uppercase text-blue-200">
                Tare Weight
              </span>
              <span className="mt-0.5 block font-bold text-white">
                {model.tareT} MT
              </span>
            </div>
          )}
          {model.payloadT !== undefined && (
            <div className="rounded-lg border border-white/15 bg-white/5 p-3">
              <span className="block text-[10px] uppercase text-blue-200">
                {model.category === "wagon" ? "Loadability" : "Payload"}
              </span>
              <span className="mt-0.5 block font-bold text-amber-300">
                {model.payloadT} MT
              </span>
            </div>
          )}
        </div>
      </div>

      <p className="border-t border-white/15 pt-3 font-mono text-xs text-blue-200/90">
        {model.materialNote}
      </p>
    </div>
  );
}

/**
 * EngineeringLabSection — Shared interactive 3D Engineering Lab mount for
 * `/` (Homepage Section 4) and `/products-applications`.
 *
 * Drives both 3D viewport and verified 2D spec readout from the single source
 * `ENGINEERING_LAB_MODELS` (`src/data/engineeringLab.ts`).
 */
export function EngineeringLabSection({ className = "" }: { className?: string }) {
  const [selectedModelId, setSelectedModelId] = useState<string>(
    ENGINEERING_LAB_MODELS[0]!.id,
  );
  const selectedModel =
    ENGINEERING_LAB_MODELS.find((m) => m.id === selectedModelId) ??
    ENGINEERING_LAB_MODELS[0]!;

  return (
    <div
      id="engineering-lab"
      data-testid="engineering-lab-section"
      className={`rounded-2xl border border-[#b8c9e5] bg-white p-6 sm:p-8 shadow-sm ${className}`}
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#e2e8f0] pb-5 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1b4b96]">
            Interactive 3D Engineering Lab
          </span>
          <h3 className="mt-1.5 font-display text-2xl font-bold text-[#101820]">
            Verified Container &amp; Rolling-Stock Geometry
          </h3>
          <p className="mt-1.5 max-w-2xl text-sm text-[#44505e]">
            Inspect dimensional profiles, tare/payload envelopes, and design clearances synced directly to verified engineering records.
          </p>
        </div>

        {/* Shared Model Switcher */}
        <div
          role="tablist"
          aria-label="Engineering Lab hero models"
          className="flex flex-wrap gap-2"
        >
          {ENGINEERING_LAB_MODELS.map((model) => {
            const active = model.id === selectedModel.id;
            return (
              <button
                key={model.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`lab-tab-${model.id}`}
                onClick={() => setSelectedModelId(model.id)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "border-[#1b4b96] bg-[#1b4b96] text-white shadow-xs"
                    : "border-[#d9dfe6] bg-[#f8fafc] text-[#44505e] hover:border-[#1b4b96] hover:text-[#101820]"
                }`}
              >
                {model.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <Client3DBoundary
            label={`${selectedModel.name} 3D Engineering Lab`}
            testId="engineering-lab-3d-boundary"
            scene3D={
              <LazyEngineeringLab3D
                models={ENGINEERING_LAB_MODELS}
                selectedModelId={selectedModel.id}
                onSelectModel={setSelectedModelId}
              />
            }
            fallback={<EngineeringLab2DFallback model={selectedModel} />}
          />
        </div>

        {/* Verified Technical Dossier Panel */}
        <div
          data-testid="engineering-lab-dossier"
          className="lg:col-span-4 rounded-xl border border-[#d9dfe6] bg-[#f8fafc] p-5 space-y-4"
        >
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1b4b96]">
              {selectedModel.category === "wagon"
                ? "Rolling-Stock Engineering"
                : "Specialised Container"}
            </span>
            <h4 className="mt-1 font-display text-lg font-bold text-[#101820]">
              {selectedModel.name}
            </h4>
            {selectedModel.statusBadge && (
              <span
                data-testid="engineering-lab-status-badge"
                className={`mt-2 inline-block rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                  selectedModel.category === "wagon"
                    ? "border-amber-300 bg-amber-50 text-amber-900"
                    : "border-emerald-300 bg-emerald-50 text-emerald-800"
                }`}
              >
                {selectedModel.statusBadge}
              </span>
            )}
          </div>

          <dl className="grid grid-cols-2 gap-2.5 text-xs font-mono">
            {selectedModel.lengthMm !== undefined && (
              <div className="rounded-lg border border-[#e2e8f0] bg-white p-2.5">
                <dt className="text-[10px] uppercase text-[#718096]">Length</dt>
                <dd className="font-bold text-[#101820]">
                  {selectedModel.lengthMm.toLocaleString("en-US")} mm
                </dd>
              </div>
            )}
            {selectedModel.widthMm !== undefined && (
              <div className="rounded-lg border border-[#e2e8f0] bg-white p-2.5">
                <dt className="text-[10px] uppercase text-[#718096]">Width</dt>
                <dd className="font-bold text-[#101820]">
                  {selectedModel.widthMm.toLocaleString("en-US")} mm
                </dd>
              </div>
            )}
            {selectedModel.heightMm !== undefined && (
              <div className="rounded-lg border border-[#e2e8f0] bg-white p-2.5">
                <dt className="text-[10px] uppercase text-[#718096]">
                  {selectedModel.category === "wagon" ? "Deck Height" : "Height"}
                </dt>
                <dd className="font-bold text-[#101820]">
                  {selectedModel.heightMm.toLocaleString("en-US")} mm
                </dd>
              </div>
            )}
            {selectedModel.grossT !== undefined && (
              <div className="rounded-lg border border-[#e2e8f0] bg-white p-2.5">
                <dt className="text-[10px] uppercase text-[#718096]">Gross</dt>
                <dd className="font-bold text-[#101820]">
                  {selectedModel.grossT} MT
                </dd>
              </div>
            )}
            {selectedModel.tareT !== undefined && (
              <div className="rounded-lg border border-[#e2e8f0] bg-white p-2.5">
                <dt className="text-[10px] uppercase text-[#718096]">Tare</dt>
                <dd className="font-bold text-[#101820]">
                  {selectedModel.tareT} MT
                </dd>
              </div>
            )}
            {selectedModel.payloadT !== undefined && (
              <div className="rounded-lg border border-[#e2e8f0] bg-white p-2.5">
                <dt className="text-[10px] uppercase text-[#718096]">
                  {selectedModel.category === "wagon" ? "Loadability" : "Payload"}
                </dt>
                <dd className="font-bold text-[#1b4b96]">
                  {selectedModel.payloadT} MT
                </dd>
              </div>
            )}
          </dl>

          {selectedModel.materialNote && (
            <div className="rounded-lg border border-[#e2e8f0] bg-white p-3 text-xs">
              <span className="block font-mono text-[10px] font-bold uppercase text-[#718096]">
                Construction &amp; Parameters
              </span>
              <span className="mt-1 block font-semibold text-[#101820]">
                {selectedModel.materialNote}
              </span>
            </div>
          )}

          <ul className="space-y-2 border-t border-[#e2e8f0] pt-3 text-xs text-[#44505e]">
            {selectedModel.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default EngineeringLabSection;
