import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import netlify from "@netlify/vite-plugin-tanstack-start";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";

const SSR_STUB_ID = "\0ssr-stub-empty";

export default defineConfig(({ command, ...rest }) => {
  const isNetlify = process.env.NETLIFY === "true" || process.env.DEPLOY_TARGET?.trim() === "netlify";
  const isSsrBuild = (rest as { isSsrBuild?: boolean }).isSsrBuild === true;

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
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        server: { entry: "server" },
      }),
      ...(isNetlify ? [netlify()] : []),
      viteReact(),
      // three.js v0.187+ is ESM-only (no usable CJS). The Netlify SSR function is
      // CJS, so a static `import * as THREE from "three"` anywhere in the server
      // bundle makes require() throw ERR_REQUIRE_ESM -> HTTP 502 on every route.
      // The 3D scenes are 100% client-only (lazy + SSR-stubbed in
      // Client3DBoundary.tsx), so on the SERVER build only, alias the whole
      // react-three ecosystem to an empty module. Client build is untouched.
      ...(isSsrBuild
        ? [
            {
              name: "ssr-stub-react-three",
              enforce: "pre" as const,
              resolveId(id: string) {
                if (id === "three" || id.startsWith("three/")) return SSR_STUB_ID;
                if (id === "@react-three/fiber") return SSR_STUB_ID;
                if (id === "@react-three/drei") return SSR_STUB_ID;
                return null;
              },
              load(id: string) {
                if (id === SSR_STUB_ID) {
                  return "export default {};\nexport const Canvas = () => null;\n";
                }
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
