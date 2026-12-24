import fs from "fs";
import * as E from "../engine/engine.js";
const src = fs.readFileSync("tools/mechanic_compare.mjs", "utf8");
const TYm = /const TY = (\{[\s\S]*?\});/.exec(src); const TY = TYm ? eval("(" + TYm[1] + ")") : {};
const cards = E.prepareCards(JSON.parse(fs.readFileSync("data/cards.json", "utf8")), E.DEFAULT_CONFIG).filter((c) => !c.copyOf);
const bearers = (m) => m.startsWith("keyword: ") ? cards.filter((c) => (c.keywords || []).includes(m.slice(9))) : m.startsWith("type: ") ? cards.filter((c) => (TY[m.slice(6)] || /$^/).test(c.type || "")) : [];
const rd = (f) => new Map(fs.readFileSync(f, "utf8").split("\n").map((l) => l.split(" | ")).filter((p) => /^V\d+/.test(p[0])).map((p) => [p[0].trim(), [p[1].trim(), (p[2] || "").trim()]]));
const w1 = rd("data/discovery/cycle-025/W1.txt"), w2 = rd("data/discovery/cycle-025/W2.txt");
const rows = fs.readFileSync("data/discovery/cycle-025/single-sheet.md", "utf8").split("\n").map((l) => l.split(" | ")).filter((p) => /^V\d+/.test(p[0]));
const tally = {}; const out = [];
for (const p of rows) { const id = p[0], mech = p[1], [op, tag] = p[2].split("+="), a = (w1.get(id) || ["-"])[0], b = (w2.get(id) || ["-"])[0]; const k = [a, b].sort().join(""); tally[k] = (tally[k] || 0) + 1;
  const bs = bearers(mech), miss = bs.filter((c) => !(op === "is" ? c.enables : c.requires).includes(tag)).length;
  out.push({ id, mech, op, tag, a, b, n: bs.length, miss, why: p[4], r1: (w1.get(id) || [, ""])[1], r2: (w2.get(id) || [, ""])[1] }); }
console.log("verdict pairs:", JSON.stringify(tally));
const good = out.filter((r) => "YL".includes(r.a) && "YL".includes(r.b) && r.miss >= 4).sort((x, y) => y.miss - x.miss);
console.log("both Y or L, still missing on 4+ cards:", good.length);
for (const r of good) console.log(`${r.id} ${r.a}${r.b} ${r.mech} ${r.op}+=${r.tag} | missing ${r.miss} of ${r.n} | ${r.why.slice(0, 150)}`);
fs.writeFileSync("data/discovery/cycle-025/single-compare.json", JSON.stringify(out, null, 1));
