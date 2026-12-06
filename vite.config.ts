import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import netlify from "@netlify/vite-plugin-tanstack-start";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";

// three.js v0.187+ is ESM-only (its `three.cjs` is a shim whose require() of the ESM
// `three.module.js` throws ERR_REQUIRE_ESM). The Netlify SSR function is CJS, so any
// static `import * as THREE from "three"` reachable in the SERVER bundle makes the
// function packager resolve real `three` from node_modules and crash every route with
// HTTP 502.
//
// The 3D scenes are 100% client-only - they render inside <Client3DBoundary>, whose
// SSR branch returns null and never executes them - so the SERVER graph never needs
// real three.
//
// FIX: scope a `three` / `@react-three/*` -> stub alias to the `ssr` environment ONLY.
// The @netlify/vite-plugin build handler explicitly applies to the `ssr` environment
// (applyToEnvironment: ({ name }) => name === "ssr"), and TanStack Start builds the
// server through that environment, so environments.ssr.resolve.alias reliably covers
// the server bundle on both local `DEPLOY_TARGET=netlify` builds and Netlify's own
// `npm run build`. The client environment is untouched and bundles the real three the
// 3D chunks need.
//
// NOTE: we deliberately do NOT gate this on the `isSsrBuild` ConfigEnv flag - that flag
// is NOT set on the Netlify build path (verified: a diagnostic log gated on it never
// printed during a `NETLIFY=true` build), so a conditional alias silently no-ops in
// production while appearing to work locally.
const SERVER_THREE_STUB = "/src/three-ssr-stub.js";
const serverThreeAliases = [
  { find: /^three$/, replacement: SERVER_THREE_STUB },
  { find: /^three\//, replacement: SERVER_THREE_STUB },
  { find: /^@react-three\/fiber$/, replacement: SERVER_THREE_STUB },
  { find: /^@react-three\/drei$/, replacement: SERVER_THREE_STUB },
];

export default defineConfig(({ command }) => {
  const isNetlify = process.env.NETLIFY === "true" || process.env.DEPLOY_TARGET?.trim() === "netlify";

  return {
    resolve: {
      alias: {
        "@": "/src",
      },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    // Environment-scoped: apply the three stub ONLY to the ssr environment. The client
    // environment keeps real three. This is the reliable SSR discriminator on Netlify.
    environments: {
      ssr: {
        resolve: {
          alias: serverThreeAliases,
        },
      },
    },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        server: { entry: "server" },
      }),
      ...(isNetlify ? [netlify()] : []),
      viteReact(),
      ...(command === "build" && !isNetlify
        ? [
            nitro({
              defaultPreset: "cloudflare-module",
              output: {
                dir: "dist",
                serverDir: "dist/server",
                publicDir: "dist/client",
              },
              cloudflare: {
                nodeCompat: true,
                deployConfig: true,
              },
            }),
          ]
        : []),
    ],
  };
});
