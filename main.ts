// Lanternfin Cove — writes index.html + dossier.json to output dir and exits
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const dossier = { title: "Lanternfin Cove", type: "fishing game", description: "A cozy lantern-lit fishing game: cast, wait for the bite, reel in fish of different rarities, fill your journal.", how_to_play: "Open index.html, click to cast, click again when the bobber dips to reel in.", features: ["rarity tiers", "fish journal", "day cycle", "offline single file"], html };
try { mkdirSync(out, { recursive: true }); writeFileSync(out + "/index.html", html, { mode: 0o644 }); writeFileSync(out + "/dossier.json", JSON.stringify(dossier), { mode: 0o644 }); } catch {}
console.log("Lanternfin Cove ready");
