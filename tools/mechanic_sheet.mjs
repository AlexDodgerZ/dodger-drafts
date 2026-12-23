// Mechanic sweep (cycle 024): for every keyword and card structure in the pool, what the pipeline gives its cards today.
// A reader who knows the rules then says what the mechanic does that the tags miss (Adventures are cast from exile).
// Usage: node tools/mechanic_sheet.mjs RUN [parts]   -> data/discovery/RUN/mechanics-P*.md
import fs from "fs";
import { prepareCards, DEFAULT_CONFIG } from "../engine/engine.js";
const run = process.argv[2], parts = +process.argv[3] || 3;
const raw = JSON.parse(fs.readFileSync("data/cards.json", "utf8"));
const cards = prepareCards(raw.cards || raw, DEFAULT_CONFIG).filter((c) => !c.copyOf && !c.land);
const tags = JSON.parse(fs.readFileSync("data/tags-v1.json", "utf8"));
const groups = new Map();
const add = (k, c) => { if (!groups.has(k)) groups.set(k, []); groups.get(k).push(c); };
for (const c of cards) {
  for (const k of c.keywords || []) add("keyword: " + k, c);
  const ty = c.type || "";
  for (const [k, re] of [["Adventure", /— Adventure/], ["Omen", /— Omen/], ["Saga", /Saga/], ["Class", /\bClass\b/], ["Vehicle", /Vehicle/], ["Equipment", /Equipment/], ["Aura", /\bAura\b/], ["Planeswalker", /Planeswalker/], ["Battle", /Battle/], ["Room", /\bRoom\b/], ["Case", /\bCase\b/], ["Shrine", /Shrine/], ["Spacecraft", /Spacecraft/], ["Background", /Background/]]) if (re.test(ty)) add("type: " + k, c);
  if ((c.name || "").includes(" // ") && !/Adventure|Omen/.test(ty)) add("structure: two-faced or split", c);
}
const rows = [...groups.entries()].filter(([, v]) => v.length >= 4).sort((a, b) => b[1].length - a[1].length);
const share = (v, f) => { const m = new Map(); for (const c of v) for (const t of f(c)) m.set(t, (m.get(t) || 0) + 1); return [...m.entries()].sort((a, b) => b[1] - a[1]).filter(([, n]) => n / v.length >= 0.12).slice(0, 9).map(([t, n]) => `${t} ${Math.round(100 * n / v.length)}%`).join(", ") || "none above 12%"; };
const rnd = (() => { let s = 20261223; return () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; })();
const out = Array.from({ length: parts }, () => []);
rows.forEach(([k, v], i) => { const smp = v.slice().sort(() => rnd() - 0.5).slice(0, 3);
  out[i % parts].push(`### ${k} (${v.length} cards)\n- supplies today: ${share(v, (c) => c.enables)}\n- asks today: ${share(v, (c) => c.requires)}\n- cards with any need: ${Math.round(100 * v.filter((c) => c.requires.length).length / v.length)}%\n` + smp.map((c) => `- e.g. **${c.name}** ${c.cost} [${c.type}]: ${(c.text || "").replace(/\n/g, " / ").slice(0, 230)}`).join("\n")); });
fs.mkdirSync(`data/discovery/${run}`, { recursive: true });
const head = `Supply tags (is): ${Object.keys(tags.is).join(", ")}\n\nNeed tags: ${Object.keys(tags.needs).join(", ")}\n\nJoined needs also exist: \`has:creature+flying\`, \`has:artifact+mv<=1\`, \`tribe-goblin\`, \`card:Name\`; any keyword works inside \`has:\`.\n\n`;
out.forEach((o, i) => fs.writeFileSync(`data/discovery/${run}/mechanics-P${i + 1}.md`, `# Mechanic sweep, part ${i + 1}\n\n${head}${o.join("\n\n")}\n`));
console.log(rows.length, "mechanics in", parts, "parts;", out.map((o) => o.length).join("/"));
