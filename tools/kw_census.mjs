// Keyword census: for every Scryfall keyword and every ability word in the pool, how many cards carry it and what those
// cards look for. A keyword whose cards mostly share a want, with a minority lacking it, is a rule waiting to be written;
// a keyword whose cards look for nothing is either fine (flying) or a hole (exploit wants something to sacrifice).
//   node tools/kw_census.mjs [MIN=8] > data/needs/kw-census.md
import fs from "node:fs";
import { prepareCards } from "../engine/engine.js";
const root = new URL("..", import.meta.url).pathname;
const cards = prepareCards(JSON.parse(fs.readFileSync(root + "data/cards.json", "utf8"))).filter((c) => !c.copyOf);
const MIN = +(process.argv[2] || 8);
const groups = new Map();
const put = (k, c) => { if (!groups.has(k)) groups.set(k, []); groups.get(k).push(c); };
for (const c of cards) {
  for (const k of c.keywords || []) put("kw:" + k, c);
  for (const m of (c.text || "").matchAll(/(?:^|\n)([A-Z][A-Za-z' ]{2,24}) — /g)) put("aw:" + m[1], c);
}
const norm = (t) => (t.startsWith("tribe-") ? "tribe-*" : t.startsWith("card:") ? "card:*" : t.startsWith("devotion-") ? "devotion-*" : t);
const rows = [];
for (const [k, list] of groups) {
  if (list.length < MIN) continue;
  const n = {};
  for (const c of list) for (const t of new Set(c.requires.map(norm))) n[t] = (n[t] || 0) + 1;
  const top = Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const any = list.filter((c) => c.requires.length).length;
  rows.push({ k, n: list.length, any, top });
}
rows.sort((a, b) => b.n - a.n);
console.log("# Keyword census\n\nkeyword or ability word | cards | look for something | most common wants (share of the cards)\n--- | --- | --- | ---");
for (const r of rows) console.log(`${r.k} | ${r.n} | ${Math.round(100 * r.any / r.n)}% | ${r.top.map(([t, v]) => `${t} ${Math.round(100 * v / r.n)}%`).join(", ")}`);
