import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// CleanSheet v1.0.0 — Offline Node.js / Browser WebAssembly Demo
// Live browser playground: https://renderlabels.com/cleansheet/#playground
const __dirname = dirname(fileURLToPath(import.meta.url));
const samplePath = resolve(__dirname, "../../samples/inputs/kpi_sheet.csv");
const payload = await readFile(samplePath, "utf-8");

console.log(`CleanSheet v1.0.0 WASM Demo | Loaded ${payload.length} bytes`);
console.log("Place cleansheet_wasm.wasm from https://renderlabels.com/cleansheet/cleansheet-sdk-1.0.0.zip to invoke WebAssembly.instantiate() offline.");
