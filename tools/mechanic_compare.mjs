// Mechanic sweep: what two readers of the same sheet both said, with how many cards it would reach.
// Usage: node tools/mechanic_compare.mjs RUN  -> data/discovery/RUN/mechanics-compare.md
import fs from "fs";
import { prepareCards, DEFAULT_CONFIG, contributes } from "../engine/engine.js";
const run = process.argv[2], dir = `data/discovery/${run}`;
const raw = JSON.parse(fs.readFileSync("data/cards.json", "utf8"));
const cards = prepareCards(raw.cards || raw, DEFAULT_CONFIG).filter((c) => !c.copyOf && !c.land);
const TY = { Adventure: /— Adventure/, Omen: /— Omen/, Saga: /Saga/, Class: /\bClass\b/, Vehicle: /Vehicle/, Equipment: /Equipment/, Aura: /\bAura\b/, Planeswalker: /Planeswalker/, Battle: /Battle/, Room: /\bRoom\b/, Case: /\bCase\b/, Shrine: /Shrine/, Spacecraft: /Spacecraft/, Background: /Background/ };
const bearers = (m) => m.startsWith("keyword: ") ? cards.filter((c) => (c.keywords || []).includes(m.slice(9))) : m.startsWith("type: ") ? cards.filter((c) => (TY[m.slice(6)] || /$^/).test(c.type || "")) : cards.filter((c) => (c.name || "").includes(" // ") && !/Adventure|Omen/.test(c.type || ""));
const found = new Map(), ideas = [];
for (const f of fs.readdirSync(dir).filter((x) => /^M\d[ab]\.txt$/.test(x))) for (const ln of fs.readFileSync(`${dir}/${f}`, "utf8").split("\n")) {
  const p = ln.split("|").map((x) => x.trim()); if (p.length < 2 || p[1] === "ok") continue;
  if (p[1].startsWith("new:")) { ideas.push(`- ${p[0]} | ${p.slice(1).join(" | ")} (${f.slice(0, 3)})`); continue; }
  const m = p[1].match(/^(is|needs)\+=(.+)$/); if (!m) continue;
  const k = `${p[0]} | ${m[1]} | ${m[2]}`; if (!found.has(k)) found.set(k, []); found.get(k).push({ who: f.slice(0, 3), why: p[2] || "", scope: p[3] || "" });
}
const rows = [...found.entries()].map(([k, v]) => { const [mech, op, tag] = k.split(" | "); const b = bearers(mech); const has = b.filter((c) => (op === "is" ? contributes(c, tag) || c.enables.includes(tag) : c.requires.includes(tag))).length; return { mech, op, tag, v, n: b.length, has, miss: b.length - has }; });
const fmt = (r) => `- **${r.mech}** ${r.op}+=${r.tag}: ${r.n} cards, ${r.has} have it, ${r.miss} would gain it | ${r.v.map((x) => `${x.who}: ${x.why}${x.scope && x.scope !== "all" ? " [" + x.scope + "]" : ""}`).join(" / ")}`;
const both = rows.filter((r) => new Set(r.v.map((x) => x.who)).size >= 2 && r.miss > 0).sort((a, b) => b.miss - a.miss), one = rows.filter((r) => new Set(r.v.map((x) => x.who)).size < 2 && r.miss >= 8).sort((a, b) => b.miss - a.miss);
fs.writeFileSync(`${dir}/mechanics-compare.md`, `# Mechanic sweep: findings\n\n## Both readers (${both.length})\n\n${both.map(fmt).join("\n")}\n\n## One reader, eight cards or more (${one.length})\n\n${one.map(fmt).join("\n")}\n\n## New tag ideas (${ideas.length})\n\n${ideas.join("\n")}\n`);
console.log(rows.length, "distinct findings;", both.length, "from both readers with cards to gain;", one.length, "from one reader on 8+ cards;", ideas.length, "new-tag lines");
