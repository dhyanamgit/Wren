// Bundles the headless MCP server into one file: node dist/wren-mcp.mjs <project.json>
import { createRequire } from "node:module";
const esbuild = createRequire("/opt/sd-artifact/node_modules/")("esbuild");
await esbuild.build({ entryPoints: [new URL("./node/cli.ts", import.meta.url).pathname], bundle: true, platform: "node", format: "esm", target: "node20", outfile: new URL("./dist/wren-mcp.mjs", import.meta.url).pathname, banner: { js: "#!/usr/bin/env node" }, logLevel: "error", nodePaths: (process.env.NB_NODE_PATHS ?? "/opt/sd-artifact/node_modules").split(":") });
console.log("dist/wren-mcp.mjs");
