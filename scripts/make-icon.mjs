// Writes the Wren app icon at a size (copies the pre-rendered PNG from assets/brand). Usage: node scripts/make-icon.mjs out.png 512 [--square]
// The master artwork is assets/brand/wren.svg (rounded tile), wren-square.svg (full-bleed) and wren-mark.svg (bird only).
import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const [out, sizeArg = "512", flag] = process.argv.slice(2);
const N = Number(sizeArg);
const dir = join(here, "../assets/brand/png");
const prefix = flag === "--square" ? "maskable-" : "icon-";
const sizes = readdirSync(dir).filter((f) => f.startsWith(prefix)).map((f) => Number(f.slice(prefix.length, -4))).filter(Boolean).sort((a, b) => a - b);
const pick = sizes.find((s) => s >= N) ?? sizes.at(-1);
const src = join(dir, `${prefix}${pick}.png`);
if (!existsSync(src)) throw new Error(`No icon for ${N}px`);
mkdirSync(dirname(out), { recursive: true });
copyFileSync(src, out);
console.log(`icon ${pick}px${pick !== N ? ` (for ${N}px)` : ""} -> ${out}`);
