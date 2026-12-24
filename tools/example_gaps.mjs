import fs from "fs";
import * as E from "../engine/engine.js";
const raw = JSON.parse(fs.readFileSync(new URL("../data/cards.json", import.meta.url), "utf8"));
const txt = fs.readFileSync(new URL("../data/examples/alex.txt", import.meta.url), "utf8");
const ex = {}; let cur = null;
for (const ln of txt.split("\n")) { const m = /^== (.+)$/.exec(ln); if (m) { cur = ex[m[1].trim()] = {}; continue; } const k = /^(is|needs|split): (.*)$/.exec(ln); if (k && cur) cur[k[1]] = k[2].split(",").map((x) => x.trim()).filter((x) => x && x !== "-" && x !== "?"); }
const names = new Set(Object.keys(ex));
const withEx = E.prepareCards(raw, E.DEFAULT_CONFIG), noEx = E.prepareCards(raw.map((c) => (names.has(c.name) ? { ...c, example: false } : c)), E.DEFAULT_CONFIG);
const flagKey = Object.keys(raw.find((c) => names.has(c.name))).filter((k) => /exam/i.test(k)); console.log("example flag field(s):", flagKey.join(","));
for (const n of names) { const a = withEx.find((c) => c.name === n), b = noEx.find((c) => c.name === n); if (!a) { console.log(n, "NOT IN POOL"); continue; }
  const e = ex[n]; const addN = b.requires.filter((t) => !(e.needs || []).includes(t) && !a.requires.includes(t)), addI = b.enables.filter((t) => !a.enables.includes(t));
  console.log(`${n} | his needs: ${(e.needs || []).join(", ") || "-"} | engine has: ${a.requires.join(", ") || "-"} | rules alone would add needs: ${addN.join(", ") || "-"} | supply tags rules alone would add: ${addI.join(", ") || "-"}`); }
