// The supplier test: does what the engine would bring for a need match what the reader meant?
//
// Alex, 16 Dec 2026, on Loki, God of Mischief (tagged as needing enters abilities): "Loki needs *any* ability, not
// necessarily an ETB, that targets. For instance, Elvish Visionary does not synergize with Loki. Flametongue Kavu does.
// Blinding Mage does. Llanowar Elves does not." Two cards that pass and two near-misses that fail are a test any need can
// be put to. Readers write them (docs/needs-brief.md, "The supplier test"); this tool runs them against the engine.
//
//   node tools/need_check.mjs card "Card Name"       what the card asks for, in words, with how many cards supply each
//                                                    need and a sample of them: read it the way Alex read Loki's
//   node tools/need_check.mjs test "need" --yes "A; B" --no "C; D"     put one need to the test by hand
//   node tools/need_check.mjs run RUN                reader answers in data/needs/RUN/ (A*.txt, R*.txt) with yes:/no: fields
//                                                    -> data/needs/RUN/check.md: needs that leak, needs that miss, ideas to resolve
//   node tools/need_check.mjs ideas                  every idea readers have written: resolved, cannot be said, or not looked at;
//                                                    and resolved expressions with too few suppliers -> data/needs/ideas.md
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { prepareCards, contributes, tagWords, needParts, rng } from "../engine/engine.js";

const root = new URL("..", import.meta.url).pathname;
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf("--" + name); return i >= 0 ? args.splice(i, 2)[1] : null; };
const yesArg = opt("yes"), noArg = opt("no");
const [cmd, arg] = args;
const cards = prepareCards(JSON.parse(fs.readFileSync(root + "data/cards.json", "utf8"))).filter((c) => !c.copyOf);
const byName = new Map(); for (const c of cards) { byName.set(c.name.toLowerCase(), c); byName.set(c.name.split(" // ")[0].toLowerCase(), c); }
const find = (n) => byName.get(n.trim().toLowerCase());
const supplies = (c, exprs) => exprs.some((t) => contributes(c, t));
const suppliers = new Map();
const count = (t) => { if (!suppliers.has(t)) suppliers.set(t, cards.filter((c) => !c.land && contributes(c, t))); return suppliers.get(t); };
const words = (t) => { try { return tagWords(t); } catch { return t; } };
const short = (c) => `${c.name} (${(c.text || "").replace(/\([^)]*\)/g, "").replace(/\n/g, " / ").trim().slice(0, 90)})`;
// What an idea resolves to: the idea map and the pattern table in tools/needs_apply.py.
let IDEAS = null;
const ideas = () => (IDEAS ||= JSON.parse(execFileSync("python3", [root + "tools/needs_apply.py", "--ideas"], { maxBuffer: 1 << 26 }).toString()));
const resolve = (t) => {
  if (!t.startsWith("?")) return [t];
  const k = t.slice(1).trim().toLowerCase(), all = ideas();
  if (all[k]) return all[k].to;
  // An idea no earlier reader wrote: ask the map directly.
  const out = execFileSync("python3", ["-c", `import sys,json; sys.path.insert(0, ${JSON.stringify(root + "tools")}); import needs_apply as n; print(json.dumps(n.resolve(sys.argv[1])))`, t]).toString();
  return JSON.parse(out);
};
// One need against its yes and no cards. A "leak" is a near-miss the engine would bring; a "miss" is a card that passes
// the reader's test and the engine would not bring.
function test(exprs, yes, no) {
  const leak = [], miss = [], unknown = [];
  for (const n of yes) { const c = find(n); if (!c) unknown.push(n); else if (!supplies(c, exprs)) miss.push(c.name); }
  for (const n of no) { const c = find(n); if (!c) unknown.push(n); else if (supplies(c, exprs)) leak.push(c.name); }
  return { leak, miss, unknown };
}
const list = (s) => (s || "").split(/;\s*/).map((x) => x.trim()).filter((x) => x && x !== "-");

if (cmd === "card") {
  const c = find(arg || "");
  if (!c) { console.error("no such card: " + arg); process.exit(2); }
  console.log(`${c.name} — ${c.cost || ""} ${c.type} — ${c.pu}/${c.ps}\n${(c.text || "").trim()}\n`);
  const gap = new Set(c.gapNeeds || []), r = rng(7);
  if (!c.requires.length) console.log("Asks for nothing.");
  for (const t of c.requires) {
    const sup = count(t), heavy = sup.filter((x) => !(x.light || []).includes(t));
    const pick = (a, n) => { const b = a.slice(), o = []; while (o.length < n && b.length) o.push(b.splice(Math.floor(r() * b.length), 1)[0]); return o; };
    console.log(`- ${t}${gap.has(t) ? " (the gap rests on it)" : ""}: ${words(t)}`);
    const parts = needParts(t); if (parts && parts.length) console.log(`    a card meets it when it is: ${parts.join("; ")}`);
    console.log(`    ${sup.length} cards supply it${heavy.length < sup.length ? ` (${sup.length - heavy.length} of them lightly)` : ""}. Eight at random:`);
    for (const x of pick(heavy.length >= 8 ? heavy : sup, 8)) console.log("      " + short(x));
  }
  const read = fs.existsSync(root + "data/needs/read.txt") ? fs.readFileSync(root + "data/needs/read.txt", "utf8").split("\n").find((l) => l.startsWith(c.name + " | ")) : null;
  if (read) console.log("\nThe reader wrote: " + read.slice(c.name.length + 3));
} else if (cmd === "test") {
  const exprs = resolve(arg || "");
  if (!exprs) { console.log(`"${arg}" is an idea nobody has resolved: add a line to data/needs/idea-map.txt`); process.exit(1); }
  if (!exprs.length) { console.log(`"${arg}" is marked as not sayable yet in data/needs/idea-map.txt`); process.exit(1); }
  const res = test(exprs, list(yesArg), list(noArg));
  console.log(`${arg} -> ${exprs.join(", ")}: ${exprs.map((t) => count(t).length).join(" + ")} suppliers`);
  console.log(res.leak.length ? `LEAK: the engine would bring ${res.leak.join("; ")}` : "no leak: every near-miss is left out");
  console.log(res.miss.length ? `MISS: the engine would not bring ${res.miss.join("; ")}` : "no miss: every card that passes is brought");
  if (res.unknown.length) console.log(`not in the pool: ${res.unknown.join("; ")}`);
  process.exit(res.leak.length || res.miss.length ? 1 : 0);
} else if (cmd === "run") {
  const dir = path.join(root, "data/needs", arg || "");
  const rows = [];
  for (const f of fs.readdirSync(dir).filter((x) => /^[AR]\d*\w*\.txt$/.test(x)).sort()) for (const l of fs.readFileSync(path.join(dir, f), "utf8").split("\n")) {
    if (!l.trim() || l.startsWith("#")) continue;
    const p = l.split(" | ").map((x) => x.trim()); if (p.length < 3) continue;
    const field = (k) => { const x = p.find((y) => y.toLowerCase().startsWith(k + ":")); return x ? x.slice(k.length + 1).trim() : ""; };
    const tags = [...list(field("need").replace(/,\s*/g, "; ")), ...list(field("want").replace(/,\s*/g, "; "))];
    if (!tags.length) continue;
    rows.push({ file: f, name: p[0], tag: tags[0], tags, test: field("test"), yes: list(field("yes")), no: list(field("no")) });
  }
  const byTag = {}, pending = [], untested = [];
  let tested = 0, clean = 0, unknown = 0, named = 0, finalN = 0, finalClean = 0; const finalFail = {};
  for (const r of rows) {
    const narrow = !/^(tribe-|card:)/.test(r.tag);
    if (!r.yes.length && !r.no.length) { if (narrow) untested.push(r); continue; }
    const exprs = resolve(r.tag);
    if (!exprs || !exprs.length) { pending.push({ ...r, known: !!exprs }); continue; }
    const res = test(exprs, r.yes, r.no); tested++; named += r.yes.length + r.no.length; unknown += res.unknown.length;
    // A card that passes is not missed when another tag on the same line brings it ("mill, discard" for Merfolk Looter),
    // and a near-miss the engine itself marks as a light supplier (one small mill, a one-shot sacrifice) is not a leak.
    const others = r.tags.slice(1).flatMap((t) => resolve(t) || []);
    res.miss = res.miss.filter((n) => !supplies(find(n), others));
    res.leak = res.leak.filter((n) => !exprs.every((t) => (find(n).light || []).includes(t)));
    // The same test on the card as the engine ends up with it (text rules may have swapped the reader's tag for a narrower one).
    const card = find(r.name);
    if (card) { finalN++; const req = card.requires || []; const m2 = r.yes.map(find).filter((c) => c && !supplies(c, req)), l2 = r.no.map(find).filter((c) => c && req.some((t) => !others.includes(t) && contributes(c, t) && !(c.light || []).includes(t))); if (!m2.length && !l2.length) finalClean++; for (const c of m2) finalFail[`miss ${c.name} (reader's tag ${r.tag})`] = (finalFail[`miss ${c.name} (reader's tag ${r.tag})`] || 0) + 1; for (const c of l2) for (const t of req) if (!others.includes(t) && contributes(c, t) && !(c.light || []).includes(t)) finalFail[`leak ${c.name} through ${t}`] = (finalFail[`leak ${c.name} through ${t}`] || 0) + 1; }
    const g = (byTag[exprs.join(", ")] ||= { rows: 0, leak: [], miss: [] }); g.rows++;
    if (!res.leak.length && !res.miss.length) clean++;
    for (const n of res.leak) g.leak.push(`${n} (for ${r.name}: ${r.test || "no test written"})`);
    for (const n of res.miss) g.miss.push(`${n} (for ${r.name}: ${r.test || "no test written"})`);
  }
  const L = [`# Supplier test: ${arg}`, "", `${rows.length} cards with a need or want; ${tested} put to the test (${named} cards named, ${unknown} not in the pool).`,
    `**${clean} of ${tested} pass** (${tested ? (100 * clean / tested).toFixed(0) : 0}%): the engine brings every card the reader said passes and none of the near-misses.`, "",
    `On the cards as the engine ends up with them (every need the card carries, after the text rules): **${finalClean} of ${finalN}** (${finalN ? (100 * finalClean / finalN).toFixed(0) : 0}%) bring every card that passes and no near-miss.`, "",
    "A **leak** is a near-miss the engine would bring: the need is too broad for this card, or the tag's rule is too loose. A **miss** is a card that passes the reader's test and the engine would not bring: the need is too narrow or wrong, or the tag's rule lacks a case. Fix the need on the card when one card is off; fix the rule when a tag leaks or misses for many.", "",
    "## By need, most failures first", ""];
  for (const [t, g] of Object.entries(byTag).filter(([, g]) => g.leak.length || g.miss.length).sort((a, b) => (b[1].leak.length + b[1].miss.length) - (a[1].leak.length + a[1].miss.length))) {
    L.push(`### \`${t}\` (${g.rows} cards tested; ${g.leak.length} leaks, ${g.miss.length} misses)`, ...g.leak.slice(0, 12).map((x) => "- leak: " + x), ...g.miss.slice(0, 12).map((x) => "- miss: " + x), "");
  }
  L.push("## On the cards as they end up: the commonest failures", "", ...Object.entries(finalFail).sort((x, y) => y[1] - x[1]).slice(0, 40).map(([k, n]) => `- ${n}: ${k}`), "");
  L.push("## Ideas to resolve (a reader wrote an idea, with its test)", "", "Each needs a line in `data/needs/idea-map.txt`: an expression that passes the test below, a property tag when several wait on the same thing, or `-` with the reason.", "");
  for (const r of pending) L.push(`- **${r.name}**: \`${r.tag}\`${r.known ? " (marked not sayable yet)" : ""}. Test: ${r.test || "-"}. Passes: ${r.yes.join("; ") || "-"}. Fails: ${r.no.join("; ") || "-"}.`);
  L.push("", `## Narrow needs with no test written (${untested.length})`, "", ...untested.slice(0, 40).map((r) => `- ${r.name}: \`${r.tag}\``));
  fs.writeFileSync(path.join(dir, "check.md"), L.join("\n") + "\n");
  console.log(`on the cards as they end up: ${finalClean} of ${finalN}`);
  console.log(`${tested} needs tested, ${clean} pass; ${pending.length} ideas to resolve; ${untested.length} narrow needs with no test -> data/needs/${arg}/check.md`);
} else if (cmd === "ideas") {
  const all = ideas(), L = ["# Readers' ideas: what became of each", ""];
  const ent = Object.entries(all), sum = (f) => ent.filter(f).reduce((n, [, v]) => n + v.cards.length, 0);
  const thin = [];
  for (const [k, v] of ent) if (v.to && v.to.length) { const n = Math.max(...v.to.map((t) => count(t).length)); if (n < 3) thin.push(`- \`${k}\` -> \`${v.to.join(", ")}\`: ${n} suppliers (${v.cards.slice(0, 3).join("; ")})`); }
  L.push(`${ent.length} ideas on ${sum(() => true)} cards. Resolved to something the engine can match: ${sum(([, v]) => v.to && v.to.length)} cards. Known and not sayable yet: ${sum(([, v]) => v.to && !v.to.length)} cards. Not looked at: ${sum(([, v]) => !v.to)} cards.`, "",
    "## Not looked at (add a line to data/needs/idea-map.txt)", "", ...ent.filter(([, v]) => !v.to).map(([k, v]) => `- ${k} (${v.cards.length}): ${v.cards.slice(0, 3).join("; ")}`), "",
    "## Resolved, but fewer than three cards supply it (the expression is wrong, or the pool cannot support the card)", "", ...thin, "",
    "## Not sayable yet (each is a property the supply side lacks)", "", ...ent.filter(([, v]) => v.to && !v.to.length).map(([k, v]) => `- ${k} (${v.cards.length}): ${v.cards.slice(0, 3).join("; ")}`));
  fs.writeFileSync(root + "data/needs/ideas.md", L.join("\n") + "\n");
  console.log(L[2]); console.log(`${thin.length} resolved expressions have fewer than three suppliers -> data/needs/ideas.md`);
} else { console.error('usage: need_check.mjs card "Name" | test "need" --yes "A; B" --no "C; D" | run RUN | ideas'); process.exit(2); }
