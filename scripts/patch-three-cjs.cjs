#!/usr/bin/env node
/**
 * Patch the react-three ecosystem so it can be `require()`d from a CommonJS Node
 * process without crashing the Netlify SSR function.
 *
 * WHY: three v0.187+ is ESM-only. Its `build/three.cjs` is a deprecated shim whose body
 * is `module.exports = require('./three.module.js')`. In Node's CJS loader, require() of
 * an ESM file throws ERR_REQUIRE_ESM. The Netlify SSR function is CJS and its function
 * packager resolves the bare `three` specifier straight from node_modules (it does NOT
 * honour our Vite `resolve.alias`), so any static `import * as THREE from "three"`
 * reachable in the server graph crashes every route with HTTP 502.
 *
 * Worse, the whole react-three ecosystem is intertwined: @react-three/drei pulls in
 * maath, which does `const THREE = require('three'); ... new THREE.Vector2()` at MODULE
 * LOAD. So stubbing three with an empty object just relocates the crash to
 * "THREE.Vector2 is not a constructor".
 *   - three        -> a Proxy returning a no-op constructor for ANY property, so
 *                     `new THREE.Anything()` and `THREE.REVISION` never throw.
 *   - maath        -> empty module (its functions are only called client-side).
 *   - @react-three/fiber, @react-three/drei -> Proxy no-op (Canvas, useFrame, etc.).
 * The 3D scenes are 100% client-only (rendered inside <Client3DBoundary>, whose SSR
 * branch returns null), so the server never needs real behaviour from any of these.
 * The browser bundle loads the real ESM packages via Vite and is unaffected.
 *
 * Run automatically via the `postinstall` npm lifecycle hook (Netlify runs it on every
 * fresh `npm install` before `npm run build`).
 */
const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..");

// A Proxy that returns a no-op constructor for ANY property access. Safe for
// `new THREE.X()`, `THREE.X()` and `THREE.X` reads. Cached per-key so identity is stable.
function makeNoopProxy(tag) {
  const cache = Object.create(null);
  const noop = function noopCtor() {};
  noop.prototype = Object.create(null);
  return new Proxy(
    { __esModule: false, __patched: tag },
    {
      get(_t, key) {
        if (key === "__esModule") return false;
        if (key === "__patched") return tag;
        if (typeof key === "symbol") return undefined;
        if (!(key in cache)) cache[key] = noop;
        return cache[key];
      },
      set() {
        return true;
      },
    }
  );
}

// Overwrite a file with content, never throwing (a failed patch must not break install).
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

// Locate the package dir for a given name under repoRoot/node_modules (top-level only;
// the Netlify function packager resolves bare specifiers to the top-level install).
function pkgDir(name) {
  return path.join(repoRoot, "node_modules", ...name.split("/"));
}

// Resolve a package's CJS main entry from its package.json (falls back to index.cjs.js).
function cjsEntry(name) {
  const dir = pkgDir(name);
  let main = "index.cjs.js";
  try {
    const pj = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
    if (typeof pj.main === "string") main = pj.main;
  } catch {}
  return path.join(dir, main);
}

const THREE_PROXY_STUB = `/**
 * CJS-safe three stub (patched by scripts/patch-three-cjs.cjs).
 * Upstream three.cjs is a deprecated shim: module.exports = require('./three.module.js'),
 * which throws ERR_REQUIRE_ESM in Node's CJS loader and crashes the Netlify SSR function.
 * The 3D scenes are client-only, so the server only needs require('three') to not throw.
 * This Proxy returns a no-op constructor for any property, so transitive deps like maath
 * that construct THREE.Vector2 at module load don't crash. The browser uses real ESM three.
 */
module.exports = new Proxy(function(){}, {
  get(_t, key) {
    if (key === '__esModule') return false;
    if (typeof key === 'symbol') return undefined;
    const f = function noopCtor() {};
    f.prototype = Object.create(null);
    return f;
  },
  set() { return true; },
});
`;

const EMPTY_STUB = `/**
 * CJS-safe stub (patched by scripts/patch-three-cjs.cjs).
 * This package is client-only (react-three ecosystem); the Netlify SSR server must never
 * execute its real module-load code (it requires ESM three and does browser-only work).
 * The browser bundle loads the real ESM package via Vite and is unaffected.
 */
module.exports = new Proxy(function(){}, {
  get(_t, key) {
    if (key === '__esModule') return false;
    if (typeof key === 'symbol') return undefined;
    const f = function noop() {};
    f.prototype = Object.create(null);
    return f;
  },
  set() { return true; },
});
`;

let patched = 0;

// 1) three -> Proxy stub (every installed copy, top-level + nested).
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
    if (e.name === "three") {
      out.push(path.join(full, "build", "three.cjs"));
    } else if (e.name === "node_modules") {
      walkNodeModules(full, out);
    } else if (e.name.startsWith("@")) {
      walkNodeModules(full, out);
    } else {
      const nested = path.join(full, "node_modules");
      if (fs.existsSync(nested)) walkNodeModules(nested, out);
    }
  }
}
const threeTargets = [];
walkNodeModules(path.join(repoRoot, "node_modules"), threeTargets);
for (const t of threeTargets) {
  if (safeWrite(t, THREE_PROXY_STUB)) {
    patched++;
    console.log("[patch-r3f] three stub:", path.relative(repoRoot, t));
  }
}

// 2) maath, @react-three/fiber, @react-three/drei -> empty Proxy stubs at their CJS main.
for (const name of ["maath", "@react-three/fiber", "@react-three/drei"]) {
  const entry = cjsEntry(name);
  if (safeWrite(entry, EMPTY_STUB)) {
    patched++;
    console.log("[patch-r3f] stub:", name, "->", path.relative(repoRoot, entry));
  } else {
    console.warn("[patch-r3f] entry not found for", name, "- skipping");
  }
}

console.log("[patch-r3f] done -", patched, "file(s) patched");
