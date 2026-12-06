import { HERO_METRICS } from "@/data/verifiedFacts";

/**
 * VerifiedStatsStrip — the ONLY approved headline metric band.
 * Reads exclusively from verifiedFacts HERO_METRICS (single source of truth).
 * These are the legally clean metrics approved by management; do not add
 * unqualified capacity/capability numbers here.
 */
export function VerifiedStatsStrip({ className = "" }: { className?: string }) {
  return (
    <section
      id="verified-stats"
      aria-label="Verified corporate metrics"
      className={`bg-[#f8fafc] py-10 border-b border-[#d9dfe6] ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`flex flex-col ${
                idx !== 0 ? "lg:border-l lg:border-[#d9dfe6] lg:pl-8" : ""
              }`}
            >
              <span className="font-mono text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1b4b96] break-words">
                {metric.value}
              </span>
              <h3 className="mt-2 font-display text-sm sm:text-base font-bold text-[#101820]">
                {metric.label}
              </h3>
              {metric.sublabel && (
                <span className="mt-0.5 font-mono text-[11px] sm:text-xs text-[#718096]">
                  {metric.sublabel}
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="mt-6 text-[11px] text-[#718096]">
          Metrics are entity- and facility-specific. Rewari Works (Kalyani Cast Tech
          Limited, Haryana) and the Shivlakha Integrated Rail &amp; Logistics Hub
          (Kachchh, Gujarat) are reported separately.
        </p>
      </div>
    </section>
  );
}

export default VerifiedStatsStrip;
