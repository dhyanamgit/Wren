// Bundles Wren Connect into one file: node dist/wren-connect.mjs   (reads .env + env vars)
import { createRequire } from "node:module";
const esbuild = createRequire("/opt/sd-artifact/node_modules/")("esbuild");
const d = new Date();
const BUILD = Number(process.env.WREN_BUILD ?? `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}${String(d.getUTCHours()).padStart(2, "0")}${String(d.getUTCMinutes()).padStart(2, "0")}`);
await esbuild.build({ define: { __WREN_BUILD__: String(BUILD) }, entryPoints: [new URL("./src/main.ts", import.meta.url).pathname], bundle: true, platform: "node", format: "esm", target: "node20", outfile: process.env.WREN_OUT ?? new URL("./dist/wren-connect.mjs", import.meta.url).pathname, banner: { js: "#!/usr/bin/env node" }, logLevel: "error", nodePaths: (process.env.NB_NODE_PATHS ?? "/opt/sd-artifact/node_modules").split(":") });
console.log(`dist/wren-connect.mjs (build ${BUILD})`);
