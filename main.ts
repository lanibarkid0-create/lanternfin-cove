// Lanternfin Cove — writes index.html to output dir and exits
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const html = readFileSync(new URL("./index.html", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try { mkdirSync(out, { recursive: true }); writeFileSync(out + "/index.html", html, { mode: 0o644 }); } catch {}
console.log("Lanternfin Cove ready — good luck, angler!");
