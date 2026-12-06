/**
 * Server-only stub for the react-three ecosystem.
 *
 * three.js v0.187+ is ESM-only (its `three.cjs` is a 631-byte shim whose require()
 * of the ESM `three.module.js` throws ERR_REQUIRE_ESM). The Netlify SSR function is
 * CJS, so a static `import * as THREE from "three"` anywhere reachable in the server
 * bundle crashes every route with HTTP 502.
 *
 * The 3D scenes are 100% client-only — they lazy-load inside <Client3DBoundary>,
 * whose SSR branch returns null and never executes the scene code on the server.
 * So on the SERVER build, aliasing three/@react-three/fiber/@react-three/drei to
 * this empty module is safe. The CLIENT build must NEVER use this alias (it needs
 * the real three) — it is wired only via `resolve.alias` conditioned on the SSR
 * build in vite.config.ts.
 */
export default {};
export const Canvas = () => null;
