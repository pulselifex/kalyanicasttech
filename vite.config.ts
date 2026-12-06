import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import netlify from "@netlify/vite-plugin-tanstack-start";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";

const SSR_STUB_ID = "\0ssr-stub-empty";

export default defineConfig(({ command, isSsrBuild }) => {
  const isNetlify = process.env.NETLIFY === "true" || process.env.DEPLOY_TARGET?.trim() === "netlify";

  // three.js v0.187+ is ESM-only (its three.cjs is a shim whose require() of the
  // ESM module throws ERR_REQUIRE_ESM). The Netlify SSR function is CJS, so any
  // static `import * as THREE from "three"` reachable in the SERVER bundle crashes
  // every route with HTTP 502. The 3D scenes are 100% client-only — they render
  // inside <Client3DBoundary>, whose SSR branch returns null and never executes
  // them — so nothing in the SERVER graph needs real three.
  // During the SSR build pass ONLY (isSsrBuild===true), alias the whole react-three
  // ecosystem to an empty stub so three is never bundled server-side. The CLIENT
  // pass (isSsrBuild===false) skips this and bundles the real three the 3D chunks
  // need. We use BOTH a resolve.alias and a plugin: resolve.alias covers bundling,
  // the plugin is a belt-and-braces backstop.
  const reactThreeAliases = isSsrBuild
    ? [
        { find: /^three$/, replacement: "/src/three-ssr-stub.js" },
        { find: /^three\//, replacement: "/src/three-ssr-stub.js" },
        { find: /^@react-three\/fiber$/, replacement: "/src/three-ssr-stub.js" },
        { find: /^@react-three\/drei$/, replacement: "/src/three-ssr-stub.js" },
      ]
    : [];

  return {
    resolve: {
      alias: [
        { find: "@", replacement: "/src" },
        ...reactThreeAliases,
      ],
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        server: { entry: "server" },
      }),
      ...(isNetlify ? [netlify()] : []),
      viteReact(),
      ...(isSsrBuild
        ? [
            {
              name: "ssr-stub-react-three",
              enforce: "pre" as const,
              resolveId(id: string) {
                if (id === "three" || id.startsWith("three/")) return "/src/three-ssr-stub.js";
                if (id === "@react-three/fiber") return "/src/three-ssr-stub.js";
                if (id === "@react-three/drei") return "/src/three-ssr-stub.js";
                return null;
              },
            },
          ]
        : []),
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
