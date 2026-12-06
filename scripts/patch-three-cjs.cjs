#!/usr/bin/env node
/**
 * Patch the react-three ecosystem so it can be imported from the CJS Netlify SSR
 * function without crashing.
 *
 * WHY: three v0.187+ is ESM-only. Its build/three.cjs is a deprecated shim whose body
 * is module.exports = require('./three.module.js'). In Node's CJS loader, require() of
 * an ESM file throws ERR_REQUIRE_ESM. The Netlify SSR function is CJS and its packager
 * resolves the bare three / @react-three specifiers straight from node_modules (it does
 * NOT honour our Vite resolve.alias), so any static import reachable in the server graph
 * crashes every route with HTTP 502.
 *
 * Two failure modes we must both handle:
 *   1. ERR_REQUIRE_ESM / "X is not a constructor" - the packages execute browser-only
 *      module-load code (maath does new THREE.Vector2() at load).
 *   2. "Named export 'Canvas' not found" - Node's ESM-CJS interop uses cjs-module-lexer
 *      to statically detect named exports. A Proxy stub HIDES them, so
 *      import { Canvas } from "@react-three/fiber" throws SyntaxError.
 *
 * FIX: overwrite the CJS entry of each client-only 3D package with a stub that defines
 * the named exports the server bundle imports as EXPLICIT module.exports properties
 * (so cjs-module-lexer finds them) PLUS a Proxy fallback for anything else. The 3D
 * scenes are 100% client-only (inside <Client3DBoundary>, SSR returns null), so the
 * server never needs real behaviour. The browser bundle loads real ESM via Vite.
 *
 * Run automatically via the `postinstall` npm lifecycle hook.
 */
const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..");

// Named exports the server bundle actually imports (verified from the deployed bundle).
// Extra names are harmless; missing ones cause "Named export not found" SyntaxError.
const NAMED = {
  three: ["Vector2", "Vector3", "Color", "REVISION"],
  "@react-three/fiber": ["Canvas", "useFrame", "useThree"],
  "@react-three/drei": ["Html", "OrbitControls"],
  maath: [],
};

// Build a CJS stub string with EXPLICIT named exports (lexer-visible) + Proxy fallback.
function buildStub(names) {
  const lines = [];
  lines.push("/**");
  lines.push(" * CJS-safe stub (patched by scripts/patch-three-cjs.cjs).");
  lines.push(" * This package is client-only (react-three ecosystem). The Netlify SSR server must");
  lines.push(" * never execute its real module-load code (it requires ESM three / does browser work).");
  lines.push(" * Named exports are defined explicitly so Node ESM-CJS interop (cjs-module-lexer) can");
  lines.push(" * see them; a Proxy fallback covers any other property. The browser bundle loads the");
  lines.push(" * real ESM package via Vite and is unaffected.");
  lines.push(" */");
  lines.push("const __noop = function __noop() {};");
  lines.push("__noop.prototype = Object.create(null);");
  lines.push("const __target = { __esModule: false };");
  for (const n of names) {
    lines.push(`exports[${JSON.stringify(n)}] = __noop;`);
    lines.push(`__target[${JSON.stringify(n)}] = __noop;`);
  }
  lines.push("module.exports = new Proxy(__target, {");
  lines.push("  get(_t, key) {");
  lines.push("    if (key === '__esModule') return false;");
  lines.push("    if (typeof key === 'symbol') return undefined;");
  lines.push("    if (key in __target) return __target[key];");
  lines.push("    __target[key] = __noop;");
  lines.push("    return __noop;");
  lines.push("  },");
  lines.push("  set() { return true; },");
  lines.push("});");
  return lines.join("\n") + "\n";
}

function pkgDir(name) {
  return path.join(repoRoot, "node_modules", ...name.split("/"));
}

function cjsEntry(name) {
  const dir = pkgDir(name);
  let main = "index.cjs.js";
  try {
    const pj = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
    if (typeof pj.main === "string") main = pj.main;
  } catch {}
  return path.join(dir, main);
}

function safeWrite(target, content) {
  try {
    if (fs.existsSync(target)) {
      fs.writeFileSync(target, content, "utf8");
      return true;
    }
  } catch (err) {
    console.warn("[patch-r3f] could not write", target, ":", err && err.message);
  }
  return false;
}

let patched = 0;

// Packages with explicit named exports.
for (const name of Object.keys(NAMED)) {
  const entry = cjsEntry(name);
  const stub = buildStub(NAMED[name]);
  if (safeWrite(entry, stub)) {
    patched++;
    console.log("[patch-r3f] stubbed:", name, "->", path.relative(repoRoot, entry));
  } else {
    console.warn("[patch-r3f] entry not found for", name, "- skipping");
  }
}

// Also patch every nested three copy (transitive deps may resolve their own).
function walkNodeModules(root, out) {
  let entries;
  try {
    entries = fs.readdirSync(root, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    if (!e.isDirectory()) continue;
    const full = path.join(root, e.name);
    if (e.name === "node_modules" || e.name.startsWith("@")) {
      walkNodeModules(full, out);
    } else {
      const nested = path.join(full, "node_modules");
      if (fs.existsSync(nested)) walkNodeModules(nested, out);
    }
  }
}
const threeTargets = [];
walkNodeModules(path.join(repoRoot, "node_modules"), threeTargets);
// top-level three is already handled above via cjsEntry; patch nested copies here.
for (const t of threeTargets) {
  if (t.includes("node_modules" + path.sep + "three" + path.sep) && !t.startsWith(path.join(repoRoot, "node_modules", "three"))) {
    if (safeWrite(t, buildStub(NAMED.three))) {
      patched++;
      console.log("[patch-r3f] nested three stub:", path.relative(repoRoot, t));
    }
  }
}

console.log("[patch-r3f] done -", patched, "file(s) patched");
