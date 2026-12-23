// Payoff mining (cycle 024): the clauses by which cards ask for something ("whenever you ...", "as long as ...",
// "for each ..."), grouped by wording, with how many of the cards in each group have no need at all today.
// A group that is large and mostly without a need is a need the pipeline does not see.
// Usage: node tools/payoff_mine.mjs OUT.md [minCards]
import fs from "fs";
import { prepareCards, DEFAULT_CONFIG } from "../engine/engine.js";
const raw = JSON.parse(fs.readFileSync("data/cards.json", "utf8"));
const cards = prepareCards(raw.cards || raw, DEFAULT_CONFIG).filter((c) => !c.copyOf && !c.land);
const min = +process.argv[3] || 6;
const norm = (s, c) => s.toLowerCase()
  .replace(new RegExp(c.name.split(" // ")[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&").toLowerCase(), "g"), "~").replace(/\bthis (creature|artifact|enchantment|permanent|spell|card|land|vehicle|equipment|aura|saga)\b/g, "~")
  .replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|x|\d+)\b/g, "N").replace(/\{[^}]+\}/g, "{M}").replace(/\b(white|blue|black|red|green)\b/g, "COLOR")
  .replace(/\b(a|an|the|another|other|target|that|those|these|each|one or more|N or more|up to N|your|their|its)\b/g, " ").replace(/\s+/g, " ").trim();
const groups = new Map();
const add = (kind, key, c, clause) => { const k = kind + ": " + key; if (!groups.has(k)) groups.set(k, { cards: new Map() }); const g = groups.get(k); if (!g.cards.has(c.id)) g.cards.set(c.id, [c, clause]); };
for (const c of cards) {
  const text = (c.text || "").replace(/\([^)]*\)/g, "");
  for (const s of text.split(/[.\n]/)) {
    let m;
    const res = [["whenever", /\bwhenever ([^,]{6,90}),/gi], ["as long as", /\bas long as ([^,]{6,80})(,|$)/gi], ["if", /\bif (you(?:'ve| have| control| cast| attacked| gained| lost| sacrificed| discarded| drew| put)[^,]{4,80})(,|$)/gi], ["for each", /\bfor each ([^,]{4,70})(,|$)/gi], ["number of", /\b(?:equal to|where x is) the (?:number|total (?:power|toughness|mana value)) of ([^,]{4,70})(,|$)/gi], ["beginning", /\bat the beginning of [^,]{3,40}, if ([^,]{6,80}),/gi]];
    for (const [kind, re] of res) while ((m = re.exec(s))) { const key = norm(m[1], c); if (/^~ (enters|dies|attacks|blocks|becomes|deals|is |leaves)|^~$/.test(key) && !/\band\b/.test(key)) continue; add(kind, key.split(" ").slice(0, 7).join(" "), c, m[0].trim()); }
  }
}
const rows = [...groups.entries()].map(([k, g]) => { const v = [...g.cards.values()], bare = v.filter(([c]) => !c.requires.length), flat = v.filter(([c]) => c.ps === c.pu); return { k, n: v.length, bare: bare.length, flat: flat.length, v, score: bare.length }; }).filter((r) => r.n >= min).sort((a, b) => b.score - a.score || b.n - a.n);
const needOf = (v) => { const m = new Map(); for (const [c] of v) for (const t of c.requires) m.set(t, (m.get(t) || 0) + 1); return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([t, n]) => `${t} ${n}`).join(", ") || "-"; };
const out = rows.slice(0, 400).map((r) => `### ${r.k}\n${r.n} cards, ${r.bare} with no need, ${r.flat} with equal scores | needs held: ${needOf(r.v)}\n` + r.v.filter(([c]) => !c.requires.length).concat(r.v.filter(([c]) => c.requires.length)).slice(0, 4).map(([c, cl]) => `- ${c.name} (${c.pu}/${c.ps}${c.requires.length ? "; " + c.requires.slice(0, 3).join(",") : ""}): ${cl.slice(0, 150)}`).join("\n"));
fs.writeFileSync(process.argv[2], `# Payoff clauses, by how many of their cards have no need\n\n${out.join("\n\n")}\n`);
console.log(groups.size, "clause groups;", rows.length, "with", min, "cards or more;", rows.filter((r) => r.bare >= 5).length, "with five or more cards that have no need");
