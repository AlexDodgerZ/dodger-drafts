// Needs reading pass: agents read each card's rules text and reason out what would make it better (docs/needs-brief.md),
// the way Alex asked (4 Dec 2026). Their answers become wants and needs the offers follow.
//
//   node tools/needs_pass.mjs count                          how many cards have text worth reading, and how many the pipeline gives no need
//   node tools/needs_pass.mjs pilot RUN [N=200]              one shared sheet (data/needs/RUN/sheet-pilot.md) for several readers: measures agreement
//   node tools/needs_pass.mjs sheets RUN [PER=300] [--only FILE]   sheets of cards not read yet (data/needs/RUN/sheet-001.md ...)
//   node tools/needs_pass.mjs compare RUN                    pilot: readers against each other and against the pipeline -> compare.md
//   node tools/needs_pass.mjs merge RUN [RUN ...]            answers -> data/needs/read.txt (one line per card) and a summary
//
// Answer lines: Card Name | need: tag, tag | want: tag | why: text      (files data/needs/RUN/R*.txt or A*.txt)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { prepareCards, rng } from "../engine/engine.js";

const root = new URL("..", import.meta.url).pathname;
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf("--" + name); return i >= 0 ? args.splice(i, 2)[1] : null; };
const only = opt("only");
const [cmd, run, nArg] = args;
const vocab = JSON.parse(fs.readFileSync(root + "data/tags-v1.json", "utf8"));
const alias = (t) => vocab.aliases[t] || t;
const cards = prepareCards(JSON.parse(fs.readFileSync(root + "data/cards.json", "utf8"))).filter((c) => !c.copyOf);
const byName = new Map(cards.map((c) => [c.name, c]));
const READ = root + "data/needs/read.txt";
const KNOWN = new Set([...Object.keys(vocab.needs), ...Object.keys(vocab.is), ...Object.keys(vocab.roles), ...(vocab.computedIs || [])]);
const valid = (t) => KNOWN.has(t) || /^tribe-[a-z|' -]+$/.test(t) || /^card:.+/.test(t) || /^has:.+/.test(t) || /^devotion-[WUBRG]$/.test(t);

// Text worth reading: something beyond keywords and reminder text. A vanilla or keyword-only creature points at nothing.
export function worthReading(c) {
  if (c.land && !/\bwhenever\b|\bfor each\b|\bsacrifice\b/i.test(c.text || "")) return false;
  // A line of keywords has no sentence in it ("Flying, trample", "Cycling {2}", "Protection from red").
  return (c.text || "").replace(/\([^)]*\)/g, "").split("\n").some((l) => /[.:]/.test(l));
}
const line = (c) => `${c.cost || "(no cost)"} — ${c.type}${c.pt && c.pt[0] != null ? ` — ${c.pt[0]}/${c.pt[1]}` : ""} — ${c.rarity}`;
const entry = (c) => `## ${c.name}\n${line(c)}\n${(c.text || "").trim()}\n`;
const header = () => {
  const tags = { ...vocab.is, ...vocab.needs };
  return `# Needs reading sheet\n\nRead docs/needs-brief.md first. One answer line per card, in this order:\n\n    Card Name | need: tag, tag | want: tag, tag | n: 1, 3, 5 or 7 | test: what the other card must be or do | yes: Card; Card | no: Card; Card | why: a short clause\n\n## Tags the engine can match\n\n${Object.entries(tags).map(([k, v]) => `- \`${k}\`: ${String(v).replace(/\s+/g, " ").slice(0, 150)}`).join("\n")}\n- \`tribe-<type>\`, \`card:Exact_Name\`, \`has:type+mv<=N\`, \`devotion-W/U/B/R/G\`; anything else after a question mark: \`?plain words\`\n\n# Cards\n\n`;
};
function alreadyRead() {
  const m = new Map();
  if (fs.existsSync(READ)) for (const l of fs.readFileSync(READ, "utf8").split("\n")) { const p = parseLine(l); if (p) m.set(p.name, p); }
  return m;
}
export function parseLine(l) {
  if (!l.trim() || l.startsWith("#")) return null;
  const parts = l.split(" | ").map((x) => x.trim());
  if (parts.length < 3) return null;
  const list = (s, key) => {
    const m = s.match(new RegExp("^" + key + ":\\s*(.*)$", "i")); if (!m) return null;
    const out = [];
    for (const x of m[1].split(",").map((y) => y.trim()).filter((y) => y && y !== "-")) { if (x.startsWith("_") && out.length && out[out.length - 1].startsWith("card:")) out[out.length - 1] += "," + x; else out.push(x); }   // card names with a comma
    return out;
  };
  const need = list(parts[1], "need"), want = list(parts[2], "want");
  if (!need || !want) return null;
  const norm = (ts) => ts.map((t) => (t.startsWith("?") ? t : alias(t.replace(/^`|`$/g, ""))));
  // The supplier test (docs/needs-brief.md): optional test:, yes: and no: fields between the tags and the reason.
  const rest = parts.slice(3), field = (k) => { const i = rest.findIndex((x) => x.toLowerCase().startsWith(k + ":")); return i < 0 ? "" : rest.splice(i, 1)[0].slice(k.length + 1).trim(); };
  const test = field("test"), yes = field("yes"), no = field("no"), lv = field("n");
  return { name: parts[0].replace(/^\*\*|\*\*$/g, ""), need: norm(need), want: norm(want), n: /^[1357]$/.test(lv) ? lv : "", test, yes, no, why: (rest.join(" | ") || "").replace(/^why:\s*/i, "") };
}
const readAnswers = (dir, prefix) => fs.readdirSync(dir).filter((f) => new RegExp("^" + prefix + "\\d*\\w*\\.txt$").test(f)).sort()
  .map((f) => ({ id: f.replace(".txt", ""), rows: fs.readFileSync(path.join(dir, f), "utf8").split("\n").map(parseLine).filter(Boolean) }));
// What the pipeline already says the card looks for, wants included.
const pipeline = (c) => new Set(c.requires);
// Tags that mean nearly the same for a reader: any of these counts as the pipeline having it.
const NEAR = [["graveyard", "mill", "discard"], ["tokens", "creatures", "sacrifice"], ["counters", "proliferate"], ["artifacts", "equipment", "vehicles"], ["spells", "second-spell"]];
const covered = (t, have) => have.has(t) || NEAR.some((g) => g.includes(t) && g.some((x) => have.has(x)))
  || (t.startsWith("tribe-") && [...have].some((h) => h.startsWith("tribe-") && h.slice(6).split("|").some((k) => t.slice(6).split("|").includes(k))));

if (cmd === "count") {
  const w = cards.filter(worthReading);
  const none = w.filter((c) => !c.requires.length);
  console.log(`${cards.length} cards; ${w.length} have text worth reading; of those ${none.length} carry no need or want in the pipeline (${(100 * none.length / w.length).toFixed(0)}%)`);
  console.log(`already read: ${alreadyRead().size}`);
} else if (cmd === "pilot") {
  const N = +(nArg || 200), dir = path.join(root, "data/needs", run); fs.mkdirSync(dir, { recursive: true });
  let seed = 0; for (const ch of run) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const onlyNames = only ? new Set(fs.readFileSync(only, "utf8").split("\n").map((x) => x.trim()).filter(Boolean)) : null;
  const r = rng(seed), pool = cards.filter((c) => worthReading(c) && (!onlyNames || onlyNames.has(c.name))), chosen = new Set();
  const examples = JSON.parse(execFileSync("python3", [root + "tools/examples.py"], { encoding: "utf8", maxBuffer: 1 << 26 }));
  for (const e of examples) if (e.split === "test" && byName.has(e.name)) chosen.add(byName.get(e.name));   // Alex's held-out cards, unmarked
  while (chosen.size < N) chosen.add(pool[Math.floor(r() * pool.length)]);
  const list = [...chosen].sort(() => r() - 0.5);
  fs.writeFileSync(path.join(dir, "sheet-pilot.md"), header() + list.map(entry).join("\n"));
  fs.writeFileSync(path.join(dir, "pilot.json"), JSON.stringify(list.map((c) => c.name)));
  console.log(`${list.length} cards -> data/needs/${run}/sheet-pilot.md`);
} else if (cmd === "sheets") {
  const PER = +(nArg || 300), dir = path.join(root, "data/needs", run); fs.mkdirSync(dir, { recursive: true });
  const done = alreadyRead();
  let list = cards.filter((c) => worthReading(c) && !done.has(c.name));
  if (only) { const names = new Set(fs.readFileSync(only, "utf8").split("\n").map((x) => x.trim()).filter(Boolean)); list = list.filter((c) => names.has(c.name)); }
  // Shuffle so every sheet is a mix of eras and kinds, and one bad reader does not spoil one whole set.
  let seed = 7; for (const ch of run) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const r = rng(seed); list = list.map((c) => [r(), c]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  let n = 0;
  for (let i = 0; i < list.length; i += PER) {
    const id = String(++n).padStart(3, "0");
    fs.writeFileSync(path.join(dir, `sheet-${id}.md`), header() + list.slice(i, i + PER).map(entry).join("\n"));
  }
  console.log(`${list.length} cards -> ${n} sheets of up to ${PER} in data/needs/${run}/ (answers go to A001.txt, A002.txt, ...)`);
} else if (cmd === "compare") {
  const dir = path.join(root, "data/needs", run);
  const readers = readAnswers(dir, "R");
  const names = JSON.parse(fs.readFileSync(path.join(dir, "pilot.json"), "utf8"));
  const out = [`# Needs pilot ${run}: ${readers.length} readers, ${names.length} cards`, ""];
  const all = (row) => [...row.need, ...row.want].filter((t) => !t.startsWith("?"));
  const by = readers.map((r) => new Map(r.rows.map((x) => [x.name, x])));
  for (const [i, r] of readers.entries()) {
    const some = r.rows.filter((x) => all(x).length).length, bad = r.rows.flatMap(all).filter((t) => !valid(t));
    out.push(`- ${r.id}: ${r.rows.length} lines, ${some} cards with a need or want (${(100 * some / Math.max(1, r.rows.length)).toFixed(0)}%), ${r.rows.filter((x) => x.need.length).length} with a need; unknown tags: ${[...new Set(bad)].slice(0, 12).join(", ") || "none"}`);
  }
  // Agreement: for each card, tags two or more readers gave (need or want), against the pipeline.
  let cardsWithAgreed = 0, agreedTags = 0, missing = 0, pipeOnly = 0, bothNone = 0, strongFlat = 0;
  const missTags = {}, rowsOut = [], ideas = {};
  for (const n of names) {
    const c = byName.get(n); if (!c) continue;
    const votes = {}, needVotes = {};
    by.forEach((m) => { const row = m.get(n); if (!row) return; for (const t of new Set(all(row))) votes[t] = (votes[t] || 0) + 1; for (const t of new Set(row.need)) needVotes[t] = (needVotes[t] || 0) + 1; for (const t of [...row.need, ...row.want]) if (t.startsWith("?")) (ideas[t.slice(1).toLowerCase()] ||= new Set()).add(n); });
    const agreed = Object.keys(votes).filter((t) => votes[t] >= 2 && valid(t));
    const have = pipeline(c);
    const miss = agreed.filter((t) => !covered(t, have));
    if (agreed.length) cardsWithAgreed++; else if (!have.size) bothNone++;
    agreedTags += agreed.length; missing += miss.length;
    for (const t of miss) missTags[t.replace(/^(tribe|card|has):.*|^tribe-.*/, (m) => m.split(/[-:]/)[0])] = (missTags[t.replace(/^(tribe|card|has):.*|^tribe-.*/, (m) => m.split(/[-:]/)[0])] || 0) + 1;
    const extra = [...have].filter((t) => !Object.keys(votes).some((v) => covered(t, new Set([v])) || covered(v, new Set([t]))));
    pipeOnly += extra.length;
    const strong = Object.keys(needVotes).filter((t) => needVotes[t] >= 2);
    if (strong.length && c.ps <= c.pu) strongFlat++;
    if (miss.length || extra.length || (strong.length && c.ps <= c.pu)) rowsOut.push(`- **${n}** (${c.pu}${c.ps > c.pu ? "→" + c.ps : ""}) readers agree: ${agreed.join(", ") || "-"}${strong.length ? ` [need: ${strong.join(", ")}]` : ""} | pipeline: ${[...have].join(", ") || "-"}${miss.length ? ` | MISSING: ${miss.join(", ")}` : ""}${extra.length ? ` | pipeline only: ${extra.join(", ")}` : ""}\n  ${(c.text || "").replace(/\n/g, " / ").slice(0, 200)}`);
  }
  out.push("", `Cards where two or more readers agree on at least one tag: ${cardsWithAgreed} of ${names.length} (${(100 * cardsWithAgreed / names.length).toFixed(0)}%).`,
    `Agreed tags: ${agreedTags}; of those the pipeline lacks ${missing} (${(100 * missing / Math.max(1, agreedTags)).toFixed(0)}%).`,
    `Pipeline needs no reader gave: ${pipeOnly}. Cards nobody and nothing gives a need: ${bothNone}.`,
    `Cards two readers call a need (not just a want) whose two scores are equal: ${strongFlat}.`,
    "", "Missing tags by kind: " + Object.entries(missTags).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(", "),
    "", "Ideas with no tag (after a question mark), by number of cards: " + Object.entries(ideas).sort((a, b) => b[1].size - a[1].size).slice(0, 40).map(([k, v]) => `${k} (${v.size})`).join("; "),
    "", "## Cards where readers and pipeline differ", "", ...rowsOut);
  fs.writeFileSync(path.join(dir, "compare.md"), out.join("\n") + "\n");
  console.log(out.slice(0, 14).join("\n"));
} else if (cmd === "merge") {
  const runs = args.slice(1);
  const done = alreadyRead();
  let added = 0, lines = 0, unknown = {}, ideas = {};
  for (const rn of runs) {
    const dir = path.join(root, "data/needs", rn);
    // Pilot cards: keep what two or more readers agree on. Full-pass sheets: one reader each, taken as given.
    const pilot = readAnswers(dir, "R");
    if (pilot.length) {
      const names = new Set(pilot.flatMap((r) => r.rows.map((x) => x.name)));
      for (const n of names) {
        if (!byName.has(n) || done.has(n)) continue;
        const nv = {}, wv = {}; let why = "";
        for (const r of pilot) { const row = r.rows.find((x) => x.name === n); if (!row) continue; why ||= row.why; for (const t of new Set(row.need)) { nv[t] = (nv[t] || 0) + 1; wv[t] = (wv[t] || 0) + 1; } for (const t of new Set(row.want)) wv[t] = (wv[t] || 0) + 1; }
        const need = Object.keys(nv).filter((t) => nv[t] >= 2), want = Object.keys(wv).filter((t) => wv[t] >= 2 && !need.includes(t));
        // The support level two readers agree on, and the supplier test of the first reader whose first tag is the merged first tag.
        const lv = {}; for (const r of pilot) { const row = r.rows.find((x) => x.name === n); if (row && row.n) lv[row.n] = (lv[row.n] || 0) + 1; }
        const nn = Object.keys(lv).find((k) => lv[k] >= 2) || "", first = [...need, ...want][0];
        const tr = first && pilot.map((r) => r.rows.find((x) => x.name === n)).find((row) => row && row.test && [...row.need, ...row.want][0] === first);
        done.set(n, { name: n, need, want, n: nn, test: tr ? tr.test : "", yes: tr ? tr.yes : "", no: tr ? tr.no : "", why: `${rn} pilot, ${pilot.length} readers: ${why}` }); added++;
      }
    }
    for (const a of readAnswers(dir, "A")) for (const row of a.rows) {
      lines++;
      if (!byName.has(row.name) || done.has(row.name)) continue;
      done.set(row.name, { ...row, why: `${rn}/${a.id}: ${row.why}` }); added++;
    }
  }
  const outLines = ["# What a reader, going by the rules text alone, says each card looks for (tools/needs_pass.mjs; brief in docs/needs-brief.md).", "# need = clearly worse without it; want = fine alone, but the text points at it. Tags after a question mark have no tag yet.", "# Applied by tools/apply_rules.py: valid tags become the card's `wants`; Alex's own examples are never touched."];
  for (const [n, p] of [...done].sort((a, b) => a[0].localeCompare(b[0]))) {
    for (const t of [...p.need, ...p.want]) { if (t.startsWith("?")) (ideas[t.slice(1).toLowerCase()] ||= []).push(n); else if (!valid(t)) (unknown[t] ||= []).push(n); }
    const tst = (p.n ? ` | n: ${p.n}` : "") + (p.test || p.yes || p.no ? ` | test: ${p.test || "-"} | yes: ${p.yes || "-"} | no: ${p.no || "-"}` : "");
    outLines.push(`${n} | need: ${p.need.join(", ") || "-"} | want: ${p.want.join(", ") || "-"}${tst} | why: ${p.why}`);
  }
  fs.mkdirSync(path.dirname(READ), { recursive: true });
  fs.writeFileSync(READ, outLines.join("\n") + "\n");
  fs.writeFileSync(root + "data/needs/ideas.json", JSON.stringify({ ideas: Object.fromEntries(Object.entries(ideas).sort((a, b) => b[1].length - a[1].length)), unknown: Object.fromEntries(Object.entries(unknown).sort((a, b) => b[1].length - a[1].length)) }, null, 1));
  console.log(`${added} cards added (${lines} answer lines read); ${done.size} cards read in all -> data/needs/read.txt`);
  console.log("tags not in the vocabulary:", Object.entries(unknown).sort((a, b) => b[1].length - a[1].length).slice(0, 25).map(([k, v]) => `${k} (${v.length})`).join(", ") || "none");
  console.log("ideas with no tag:", Object.entries(ideas).sort((a, b) => b[1].length - a[1].length).slice(0, 30).map(([k, v]) => `${k} (${v.length})`).join("; ") || "none");
} else { console.error("usage: needs_pass.mjs count | pilot RUN [N] | sheets RUN [PER] [--only FILE] | compare RUN | merge RUN [RUN ...]"); process.exit(2); }
