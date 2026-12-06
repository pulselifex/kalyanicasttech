/**
 * Compliance Gate — banned-term source scan (Sprint 1).
 *
 * Scans every first-party source file (src/**, excluding node_modules and
 * tests themselves) for regulatory-banned or unit-incorrect phrases.
 *
 * IMPORTANT scope notes:
 *  - Banned-term regexes use word boundaries so common English substrings do
 *    not trigger false positives (e.g. "Prohibition" does NOT match /\bROH\b/).
 *  - `150 bales/rake` is banned as a MARKETING HEADING; the engineering
 *    `RakeCalculator` legitimately compares 150 vs 168 bales for physics and
 *    is explicitly whitelisted below.
 *  - `16 models` (and fixed model counts) are banned in marketing copy.
 *
 * This is a SOURCE-level gate that prevents these phrases from re-entering the
 * codebase. It complements (not replaces) route-level render assertions.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it, expect } from "vitest";

// Whitelists — files that legitimately reference a banned literal in a
// non-marketing context. Keys MUST be forward-slash "src/..." paths to match
// the output of rel(). Document the reason for each entry.
const WHITELIST_FILES = new Set([
  // verifiedFacts.ts is the DEFINITION file: it must declare the banned-term
  // patterns (ROH/POH/220 MW/16 models/700 m) for the render-level gate.
  "src/data/verifiedFacts.ts",
  // RakeCalculator uses 150/168 bales for physics comparison (not a headline).
  "src/components/site/RakeCalculator.tsx",
  // The compliance test itself must reference the banned literals.
  "src/test/verifiedFactsCompliance.test.ts",
  // terminalStatusBoard.test.tsx asserts the ABSENCE of ROH/POH, so it names them.
  "src/test/terminalStatusBoard.test.tsx",
  // sustainability.test.tsx asserts the ABSENCE of ROH/POH/220 MW/700 m/1 Lac.
  "src/test/sustainability.test.tsx",
]);

// files that must NOT be scanned (test definitions of the banned terms).
const SKIP_DIRS = new Set(["node_modules", "dist", "build", ".git", "coverage"]);

interface BannedRule {
  label: string;
  pattern: RegExp;
  files?: RegExp; // only apply to matching file paths
}

const BANNED: BannedRule[] = [
  // ROH / POH — full rake overhaul / periodic overhaul. Directive bans these;
  // CTO scope is strictly TXR. Word boundaries avoid "Prohibition" false positive.
  { label: "ROH", pattern: /\bROH\b/ },
  { label: "POH", pattern: /\bPOH\b/ },
  // Wrong unit for the GETCO substation — must be 220 kV, never 220 MW.
  { label: "220 MW", pattern: /220\s*MW/i },
  // "CBIC-approved ICD" overclaims statutory bonded status.
  { label: "CBIC-approved ICD", pattern: /CBIC[- ]approved ICD/i },
  // Marketing heading with a fixed model count.
  { label: "16 models", pattern: /16\s+models?/i },
  // Non-standard siding length; standard is 2 x 720 m.
  { label: "700 m siding", pattern: /700\s*m\b/ },
  // Fixed catalogue counts in copy (defensive).
  { label: "150 bales/rake", pattern: /150\s+bales\s*\/\s*rake/i },
];

function* walk(dir: string): Generator<string> {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) yield* walk(full);
    else if (/\.(ts|tsx|js|jsx)$/.test(entry)) yield full;
  }
}

function rel(p: string): string {
  // normalise to forward-slash src/... for stable whitelist comparison
  const norm = p.replace(/\\/g, "/");
  const i = norm.indexOf("src/");
  return i >= 0 ? norm.slice(i) : norm;
}

function scanAll(): { file: string; label: string; match: string }[] {
  // __dirname is src/test → parent is the src/ root.
  const root = join(__dirname, "..");
  const violations: { file: string; label: string; match: string }[] = [];
  for (const file of walk(root)) {
    if (WHITELIST_FILES.has(rel(file))) continue;
    const text = readFileSync(file, "utf-8");
    for (const rule of BANNED) {
      const m = text.match(rule.pattern);
      if (m) violations.push({ file: rel(file), label: rule.label, match: m[0] });
    }
  }
  return violations;
}

describe("compliance: banned regulatory/unit terms", () => {
  it("contains no ROH, POH, 220 MW, CBIC-approved ICD, 16 models or 700 m anywhere in src/", () => {
    const violations = scanAll();
    expect(
      violations,
      `Banned terms found in source:\n` +
        violations
          .map((v) => `  - [${v.label}] ${v.file} → "${v.match}"`)
          .join("\n"),
    ).toEqual([]);
  });
});

describe("compliance: verifiedFacts.ts integrity", () => {
  it("BANNED_TERMS includes ROH, POH, 220 MW, CBIC-approved and 150 bales/rake", async () => {
    const { BANNED_TERMS } = await import("../data/verifiedFacts");
    const joined = BANNED_TERMS.map((b) => b.term).join("|");
    for (const t of ["ROH", "POH", "220 MW", "CBIC-approved", "150 bales/rake"]) {
      expect(joined).toContain(t);
    }
  });

  it("keeps CIN and KMT shareholding OUT of NEEDS_SIGNOFF (now confirmed, never guessed)", async () => {
    const { NEEDS_SIGNOFF, CORPORATE } = await import("../data/verifiedFacts");
    // CIN and shareholding are RESOLVED — they must no longer be pending sign-off.
    expect(NEEDS_SIGNOFF.some((n) => /CIN/i.test(n.issue))).toBe(false);
    expect(NEEDS_SIGNOFF.some((n) => /shareholding/i.test(n.issue))).toBe(false);
    // Confirmed statutory CIN is locked and no longer flagged.
    expect(CORPORATE.cin).toBe("L30200DL2012PLC242760");
    expect(CORPORATE.cinNeedsSignoff).toBe(false);
    // Every remaining open sign-off item still uses an approved action verb.
    for (const n of NEEDS_SIGNOFF) {
      expect(n.issue.length).toBeGreaterThan(0);
      expect(n.action).toMatch(/confirm|locate|provide|verify/i);
    }
  });

  it("states GCT Operational and ICD + Wagon Under Development as distinct statuses", async () => {
    const { FACILITY_STATUS } = await import("../data/verifiedFacts");
    const gct = FACILITY_STATUS.find((f) => f.id === "gct");
    const icd = FACILITY_STATUS.find((f) => f.id === "icd");
    const wagon = FACILITY_STATUS.find((f) => f.id === "wagon");
    expect(gct?.status).toBe("Operational");
    expect(icd?.status).toBe("Under Development");
    expect(wagon?.status).toBe("Under Development");
  });

  it("includes the mandatory GCT scope note (no fixed schedules/tariffs/SLAs)", async () => {
    const { GCT_SCOPE_NOTE } = await import("../data/verifiedFacts");
    expect(GCT_SCOPE_NOTE).toMatch(/does not establish regular commercial/i);
    expect(GCT_SCOPE_NOTE).toMatch(/not an Indian Railways/i);
  });

  it("hero metrics use only the four verified, legally clean figures", async () => {
    const { HERO_METRICS } = await import("../data/verifiedFacts");
    expect(HERO_METRICS.map((m) => m.value)).toEqual([
      "150-Acre",
      "2 × 720 m",
      "IRS & Lloyd's Register",
      "BSE SME: 544023",
    ]);
    // station code present on the siding metric
    expect(HERO_METRICS[1]?.sublabel).toMatch(/KEGS/);
  });

  it("CTO scope mentions TXR but never names the overhaul acronyms", async () => {
    const { CTO_VALUE } = await import("../data/verifiedFacts");
    expect(CTO_VALUE.points.some((p) => p.title.includes("TXR"))).toBe(true);
    expect(JSON.stringify(CTO_VALUE)).not.toMatch(/\bROH\b|\bPOH\b/);
  });
});
