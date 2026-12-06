#!/usr/bin/env node
/**
 * Patch three.js so it can be `require()`d from a CommonJS Node process.
 *
 * WHY: three v0.187+ is ESM-only. Its `build/three.cjs` is a deprecated shim whose
 * entire body is `module.exports = require('./three.module.js')`. In Node's CJS
 * loader, `require()` of an `.js`-as-ESM file throws `ERR_REQUIRE_ESM`. The Netlify
 * SSR function is CJS, and its function packager resolves the bare `three` specifier
 * straight from node_modules (it does NOT honour our Vite `resolve.alias`), so any
 * static `import * as THREE from "three"` reachable in the server graph crashes every
 * route with HTTP 502.
 *
 * FIX: overwrite `three.cjs` with a CJS-safe stub that does NOT require the ESM
 * build. The 3D scenes are 100% client-only (rendered inside <Client3DBoundary>,
 * whose SSR branch returns null), so the server never touches real three — an empty
 * stub is safe. The client bundle uses the real ESM `three` via Vite and is unaffected
 * by this node_modules patch.
 *
 * Run automatically via the `postinstall` npm lifecycle hook.
 */
const fs = require("fs");
const path = require("path");

// The script lives in <repoRoot>/scripts/, so the repo root is one level up.
// npm runs lifecycle scripts with cwd = package root, but resolve robustly from
// __dirname so it works regardless of cwd.
const repoRoot = path.resolve(__dirname, "..");

// Collect every installed copy of three (top-level + nested under transitive deps),
// because the function packager may resolve any of them. Deduplicate.
const targets = [];
const searchRoots = [path.join(repoRoot, "node_modules")];
while (searchRoots.length) {
  const dir = searchRoots.pop();
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    continue;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "three") {
        targets.push(path.join(full, "build", "three.cjs"));
      } else if (e.name === "@react-three" || e.name.startsWith("@")) {
        // scoped package dir - descend one more level
        searchRoots.push(full);
      } else {
        // transitive dep that may itself contain a nested node_modules
        const nested = path.join(full, "node_modules");
        if (fs.existsSync(nested)) searchRoots.push(nested);
      }
    }
  }
}

const STUB = `/**
 * CJS-safe stub (patched by scripts/patch-three-cjs.cjs).
 *
 * The upstream three.cjs is a deprecated shim: module.exports = require('./three.module.js').
 * In Node's CJS loader that require() of an ESM file throws ERR_REQUIRE_ESM, crashing the
 * CJS Netlify SSR function (HTTP 502 on every route). The 3D scenes are client-only, so the
 * server never needs real three - this stub makes require('three') safe and side-effect free.
 * The browser bundle loads the real ESM three via Vite and is unaffected.
 */
process.emitWarning(
  'require("three") returned a CJS-safe stub (see scripts/patch-three-cjs.cjs). ' +
  'three is ESM-only; the SSR server must not use it at runtime.',
  { type: 'DeprecationWarning', code: 'THREE_CJS_STUB' }
);
module.exports = {};
`;

let patched = 0;
for (const target of targets) {
  try {
    if (fs.existsSync(target)) {
      fs.writeFileSync(target, STUB, "utf8");
      patched++;
      console.log("[patch-three-cjs] patched:", path.relative(repoRoot, target));
    }
  } catch (err) {
    console.warn("[patch-three-cjs] could not patch", target, ":", err && err.message);
  }
}
if (patched === 0) {
  console.log("[patch-three-cjs] no three/build/three.cjs found (three not installed?) - nothing to do");
} else {
  console.log("[patch-three-cjs] done -", patched, "file(s) patched to CJS-safe stub");
}

