// Tag discovery: agents tag cards from scratch the way Alex does (card facts + rules text + knowledge of the game),
// free to invent tags, and their answers are compared with what the pipeline has.
//
//   node tools/discover.mjs sheet RUN [N=60] [--add NAMES.txt]   write data/discovery/RUN/sheet.md (cards shown without their current tags)
//   node tools/discover.mjs compare RUN                           read data/discovery/RUN/T*.txt, write compare.md and compare.json
//
// Tagger answer files use the examples format plus "new:" lines for invented tags (see docs/tagger-brief.md).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { prepareCards, rng } from "../engine/engine.js";

const root = new URL("..", import.meta.url).pathname;
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf("--" + name); return i >= 0 ? args.splice(i, 2)[1] : null; };
const addFile = opt("add");
const [cmd, run, nArg] = args;
if (!["sheet", "compare"].includes(cmd) || !run) { console.error("usage: discover.mjs sheet RUN [N] [--add NAMES.txt] | discover.mjs compare RUN"); process.exit(2); }
const dir = path.join(root, "data/discovery", run);
const vocab = JSON.parse(fs.readFileSync(root + "data/tags-v1.json", "utf8"));
const alias = (t) => vocab.aliases[t] || t;
const examples = JSON.parse(execFileSync("python3", [root + "tools/examples.py"], { encoding: "utf8", maxBuffer: 1 << 26 }));
const cards = prepareCards(JSON.parse(fs.readFileSync(root + "data/cards.json", "utf8")));
const byName = new Map(cards.map((c) => [c.name, c]));
// Tags that only restate the type line or a keyword: not interesting to compare.
const FACTS = new Set(["spells", "noncreature", "artifacts", "enchantments", "equipment", "vehicles", "cheap-creature", "evasion", "fliers", "high-toughness", "second-spell", "planeswalkers", "x-spells"]);
const line = (c) => `${c.cost || "(no cost)"} — ${c.type}${c.pt && c.pt[0] != null ? ` — ${c.pt[0]}/${c.pt[1]}` : ""} — ${c.rarity}`;
const pipelineIs = (c) => [...c.enables, ...c.roles].filter((t) => !FACTS.has(t));

if (cmd === "sheet") {
  const N = +(nArg || 60);
  let seed = 0; for (const ch of run) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const r = rng(seed);
  const pickFrom = (list, k, out) => { const a = list.filter((c) => !out.has(c)); for (let i = 0; i < k && a.length; i++) out.add(a.splice(Math.floor(r() * a.length), 1)[0]); };
  const chosen = new Set();
  // 1. Alex's held-out examples, unmarked: they calibrate each tagger against him.
  for (const e of examples) if (e.split === "test" && byName.has(e.name)) chosen.add(byName.get(e.name));
  const held = chosen.size;
  // 2. Cards the lead wants looked at (flagged cards, critic vocabulary findings).
  if (addFile) for (const n of fs.readFileSync(addFile, "utf8").split("\n").map((x) => x.trim()).filter(Boolean)) if (byName.has(n)) chosen.add(byName.get(n));
  const pool = cards.filter((c) => !c.land && !c.example && c.pu >= 2);
  // 3. Half of the rest: wordy cards the pipeline says little about (most likely to hide an unnamed idea).
  const thin = pool.filter((c) => (c.text || "").length > 140 && pipelineIs(c).filter((t) => t !== "interaction" && t !== "etb").length <= 1 && c.requires.length === 0);
  pickFrom(thin, Math.ceil((N - chosen.size) / 2), chosen);
  // 4. The other half: a plain random sample, so ordinary cards get a second opinion too.
  pickFrom(pool, N - chosen.size, chosen);
  const list = [...chosen].sort(() => r() - 0.5);
  const teach = examples.filter((e) => e.split !== "test");
  const defs = (o, skip = () => false) => Object.entries(o).filter(([k]) => !skip(k)).map(([k, v]) => `- \`${k}\`: ${v}`);
  const L = [`# Tagging sheet: ${run}`, "", "Read `docs/tagger-brief.md` first. Tag every card below. The cards' current tags are deliberately not shown.", "",
    "## How Alex tags (his examples and reasoning)", ""];
  for (const e of teach) L.push(`== ${e.name}`, `is: ${(e.is || []).join(", ") || "-"}`, `needs: ${e.needs === null ? "?" : e.needs.join(", ") || "-"}`, `why: ${e.why}`, "");
  L.push("## Tags that already exist (use these names when the idea is the same)", "", "**Is-tags and roles**", ...defs({ ...vocab.is, ...vocab.roles }), "",
    "**Needs** (also: `tribe-<type>` or `tribe-<a>|<b>`, `devotion-<color>`, `card:Card_Name`, `has:type+mv<=N`)", ...defs(vocab.needs, (k) => k in vocab.is), "",
    "**Parents**: " + Object.entries(vocab.parents).map(([k, v]) => `${k} → ${v}`).join(", "), "", `## Cards (${list.length})`, "");
  for (const c of list) L.push(`== ${c.name}`, line(c), (c.text || "(no rules text)").replace(/\n/g, " / "), "");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "sheet.md"), L.join("\n"));
  fs.writeFileSync(path.join(dir, "cards.json"), JSON.stringify(list.map((c) => c.name)));
  console.log(`${list.length} cards (${held} of Alex's held-out examples, ${list.filter((c) => thin.includes(c)).length} thinly tagged) -> data/discovery/${run}/sheet.md`);
  process.exit(0);
}

// ---------- compare ----------
const files = fs.readdirSync(dir).filter((f) => /^T.*\.txt$/.test(f)).sort();
if (!files.length) { console.error(`no tagger files (T*.txt) in data/discovery/${run}`); process.exit(2); }
const sheetCards = JSON.parse(fs.readFileSync(path.join(dir, "cards.json"), "utf8"));
const tagList = (v) => (v.trim() === "?" ? null : /^(-|none)?$/i.test(v.trim()) ? [] : v.split(",").map((t) => alias(t.trim().toLowerCase().startsWith("card:") || t.trim().startsWith("has:") ? t.trim() : t.trim().toLowerCase())).filter(Boolean));
const taggers = {};   // id -> { card -> { is, needs, why } }
const fresh = {};     // new tag -> { taggers:Set, cards:Set, defs:[] }
const problems = [];
for (const f of files) {
  const id = f.replace(/\.txt$/, "");
  const T = (taggers[id] = {});
  let cur = null;
  for (const raw of fs.readFileSync(path.join(dir, f), "utf8").split("\n")) {
    if (raw.startsWith("== ")) { const name = raw.slice(3).trim(); if (!byName.has(name)) { problems.push(`${f}: unknown card "${name}"`); cur = null; } else cur = T[name] = { is: [], needs: [], why: "" }; continue; }
    if (!cur) continue;
    const m = raw.match(/^(is|needs|new|why):\s*(.*)$/);
    if (!m) continue;
    if (m[1] === "is" || m[1] === "needs") cur[m[1]] = tagList(m[2]) || [];
    else if (m[1] === "why") cur.why = m[2];
    else { const d = m[2].match(/^([a-z0-9:+<>=|_-]+)\s*=\s*(.*)$/i); if (d) { const t = d[1].toLowerCase(); (fresh[t] ||= { taggers: new Set(), cards: new Set(), defs: [] }); fresh[t].defs.push(`${id}: ${d[2]}`); } else problems.push(`${f}: can't read "new: ${m[2].slice(0, 50)}"`); }
  }
}
const known = new Set([...Object.keys(vocab.is), ...Object.keys(vocab.roles), ...Object.keys(vocab.needs), ...(vocab.computedRoles || [])]);
const isKnown = (t) => known.has(t) || /^(tribe-|devotion-|card:|has:)/.test(t);
const ids = Object.keys(taggers);
const missIs = {}, missNeed = {}, extraNeed = {};
for (const name of sheetCards) {
  const c = byName.get(name);
  const have = new Set(pipelineIs(c)), need = new Set(c.requires);
  const votesIs = {}, votesNeed = {};
  for (const id of ids) {
    const a = taggers[id][name];
    if (!a) continue;
    for (const t of new Set(a.is)) { if (!isKnown(t)) { (fresh[t] ||= { taggers: new Set(), cards: new Set(), defs: [] }); fresh[t].taggers.add(id); fresh[t].cards.add(name); } else if (!FACTS.has(t)) (votesIs[t] ||= []).push(id); }
    for (const t of new Set(a.needs)) { if (!isKnown(t)) { (fresh[t] ||= { taggers: new Set(), cards: new Set(), defs: [] }); fresh[t].taggers.add(id); fresh[t].cards.add(name + " (needs)"); } else (votesNeed[t] ||= []).push(id); }
  }
  for (const [t, v] of Object.entries(votesIs)) if (v.length >= 2 && !have.has(t)) (missIs[t] ||= []).push(name);
  for (const [t, v] of Object.entries(votesNeed)) if (v.length >= 2 && !need.has(t)) (missNeed[t] ||= []).push(name);
  const answered = ids.filter((id) => taggers[id][name]);
  for (const t of need) if (answered.length >= 2 && !answered.some((id) => taggers[id][name].needs.includes(t))) (extraNeed[t] ||= []).push(name);
}
// Calibration: how close each tagger came to Alex on his held-out examples.
const held = examples.filter((e) => e.split === "test" && sheetCards.includes(e.name));
const cal = ids.map((id) => {
  let isHit = 0, isAll = 0, needOk = 0, needAll = 0;
  for (const e of held) {
    const a = taggers[id][e.name]; if (!a) continue;
    for (const t of e.is || []) { isAll++; if (a.is.includes(t)) isHit++; }
    if (e.needs) { needAll++; if ([...a.needs].sort().join() === [...e.needs].sort().join()) needOk++; }
  }
  return { id, isHit, isAll, needOk, needAll };
});
const L = [`# Tag discovery: ${run}`, "", `${sheetCards.length} cards, ${ids.length} taggers (${ids.join(", ")}).`, ""];
if (problems.length) L.push("## Problems in tagger files", "", ...problems.map((p) => `- ${p}`), "");
L.push("## Calibration against Alex's held-out examples", "");
L.push(held.length ? cal.map((c) => `- ${c.id}: ${c.isHit}/${c.isAll} of his is-tags, ${c.needOk}/${c.needAll} needs matched exactly`).join("\n") : "- none on this sheet (Alex has no `split: test` examples yet), so tagger quality is unmeasured this run");
const cands = Object.entries(fresh).sort((a, b) => b[1].taggers.size - a[1].taggers.size || b[1].cards.size - a[1].cards.size);
L.push("", "## New tags the taggers invented", "", "Names differ between taggers: merge the ones that mean the same thing before counting who agrees.", "");
for (const [t, v] of cands) L.push(`- \`${t}\` — ${v.taggers.size} tagger(s), ${v.cards.size} card(s): ${[...v.cards].slice(0, 6).join("; ")}`, ...v.defs.map((d) => `  - ${d}`));
if (!cands.length) L.push("- none");
const sec = (title, o) => { L.push("", `## ${title}`, ""); const e = Object.entries(o).sort((a, b) => b[1].length - a[1].length); L.push(...(e.length ? e.map(([t, v]) => `- \`${t}\` (${v.length}): ${v.slice(0, 8).join("; ")}`) : ["- none"])); };
sec("Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)", missIs);
sec("Needs two or more taggers gave that the pipeline lacks", missNeed);
sec("Needs the pipeline has that no tagger gave (possibly wrong)", extraNeed);
fs.writeFileSync(path.join(dir, "compare.md"), L.join("\n") + "\n");
fs.writeFileSync(path.join(dir, "compare.json"), JSON.stringify({ run, taggers: ids, calibration: cal, newTags: cands.map(([t, v]) => ({ tag: t, taggers: [...v.taggers], cards: [...v.cards], defs: v.defs })), missIs, missNeed, extraNeed }, null, 1));
console.log(`${run}: ${cands.length} invented tags (${cands.filter(([, v]) => v.taggers.size >= 2).length} by 2+ taggers under the same name), ${Object.keys(missIs).length} existing is-tags and ${Object.keys(missNeed).length} needs the pipeline may be missing -> data/discovery/${run}/compare.md`);
