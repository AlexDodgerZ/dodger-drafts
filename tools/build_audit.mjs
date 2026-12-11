// Build site/audit.json: where every card's scores and tags came from, for the audit page (site/audit.html).
// Alex, 11 Dec 2026: "I want to have some auditability into the card scores in an easy to browse way ... look up any card
// easily and check its tags, its scores, any other logic the engine has when assigning that card ... maybe a short blurb
// on why the card was scored that way."
//
// The page reads the cards themselves from site/cards.json and asks site/engine.js who supplies what, so it always shows
// what the drafter is running. This file adds only what the engine does not keep: the record of who set each score and
// tag, and why. Nothing here is written by a model at build time; every reason is one somebody recorded in the repo:
//   data/pool-full/annotations/b*.txt   first scores, with the annotator's comment (agent names in agent_map_all.json)
//   data/overrides/*.txt                Alex's own scores
//   data/fixes/*.txt                    cycle fixes: panels, critics, audits, each with its reason
//   data/examples/*.txt                 Alex's tagging examples and his reasoning
//   data/needs/read.txt                 what a reader said the card looks for, and why
//   data/culls/keep.txt                 cards Alex spared from a cull
//
// Called by tools/build_site.mjs with the cards it has already prepared. Alone:  node tools/build_audit.mjs [cards.json]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { contributes, familyOf, tagWords, DEFAULT_CONFIG } from "../engine/engine.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const read = (f) => fs.readFileSync(P(f), "utf8");
const exists = (f) => fs.existsSync(P(f));
const lines = (f) => read(f).split("\n");
const txtFiles = (dir, re = /\.txt$/) => (exists(dir) ? fs.readdirSync(P(dir)).filter((f) => re.test(f)).sort() : []);
const stem = (f) => f.replace(/\.txt$/, "");

// A list of tags split on commas, where a card: name may itself hold a comma ("card:Pako,_Arcane_Retriever").
function tagList(v) {
  const out = [];
  for (const t of v.split(",")) { if (t.startsWith("_") && out.length && out[out.length - 1].startsWith("card:")) out[out.length - 1] += "," + t; else if (t) out.push(t); }
  return out;
}

// ---- The records ----

// First scores: one line per card index in new_seeded.json; a later file's line replaces an earlier one (tools/merge_ann.py).
function loadAnnotations() {
  const by = new Map(); // index -> [{ f, pu, ps, ops, n }]
  for (const f of txtFiles("data/pool-full/annotations", /^b.*\.txt$/)) {
    for (const raw of lines("data/pool-full/annotations/" + f)) {
      const at = raw.indexOf("#");
      const line = (at < 0 ? raw : raw.slice(0, at)).trim();
      if (!line) continue;
      const p = line.split(/\s+/);
      const ev = { f: stem(f), pu: +p[1], ps: +p[2], ops: p.slice(3) };
      const note = at < 0 ? "" : raw.slice(at + 1).trim();
      if (note) ev.n = note;
      if (!by.has(+p[0])) by.set(+p[0], []);
      by.get(+p[0]).push(ev);
    }
  }
  return by;
}

// Alex's score files: card name | unsupported supported | needs. The comment lines at the top say what the file is.
function loadOverrides(about = {}) {
  const by = new Map();
  for (const f of txtFiles("data/overrides")) {
    // The comment lines at the top of the file say where its numbers came from; the page shows them beside the score.
    about[stem(f)] = lines("data/overrides/" + f).filter((l) => l.startsWith("#") && !/^#\s*(Format|Applied after)\b/.test(l)).map((l) => l.replace(/^#\s*/, "")).join(" ").replace(/\s*Format: .*$/, "").trim();
    for (const raw of lines("data/overrides/" + f)) {
      const line = raw.split("#")[0].trim();
      if (!line) continue;
      const [name, scores, needs = ""] = line.split("|").map((x) => x.trim());
      const [pu, ps] = scores.split(/\s+/).map(Number);
      by.set(name, { f: stem(f), pu, ps, needs: needs.split(/\s+/).filter(Boolean) });
    }
  }
  return by;
}

// Cycle fixes: Card Name | ops | reason. Applied in file order; never to a card Alex scored himself (tools/apply_rules.py).
function loadFixes() {
  const by = new Map();
  for (const f of txtFiles("data/fixes")) {
    for (const raw of lines("data/fixes/" + f)) {
      const line = raw.split("#")[0].trim();
      if (!line) continue;
      const p = line.split(" | ").map((x) => x.trim());
      if (p.length < 2) continue;
      if (!by.has(p[0])) by.set(p[0], []);
      by.get(p[0]).push({ f: stem(f), ops: p[1].split(/\s+/).filter(Boolean), n: p.slice(2).join(" | ") });
    }
  }
  return by;
}

function loadExamples() {
  const by = new Map();
  for (const f of txtFiles("data/examples")) {
    let cur = null, field = null;
    for (const line of lines("data/examples/" + f)) {
      if (line.startsWith("#")) continue;
      if (line.startsWith("== ")) { cur = { why: "", split: "teach" }; by.set(line.slice(3).trim(), cur); field = null; continue; }
      if (!cur || !line.trim()) continue;
      const m = line.match(/^(is|needs|pu|ps|split|why):\s*(.*)$/);
      if (m) { field = m[1]; cur[field] = m[2].trim(); } else if (field === "why") cur.why += " " + line.trim();
    }
  }
  return by;
}

// The needs reading pass: Name | need: a, b | want: c | why: cycle-004/A024: the reader's reason
function loadReads() {
  const by = new Map();
  if (!exists("data/needs/read.txt")) return by;
  for (const line of lines("data/needs/read.txt")) {
    if (!line.trim() || line.startsWith("#")) continue;
    const p = line.split(" | ").map((x) => x.trim());
    const why = p.find((x) => x.toLowerCase().startsWith("why:"));
    if (!why) continue;
    const m = why.slice(4).trim().match(/^(\S+?):\s*(.*)$/);
    by.set(p[0].replace(/^"(.*)"$/, "$1"), m ? { by: m[1], n: m[2] } : { n: why.slice(4).trim() });
  }
  return by;
}

function loadKeep() {
  const by = new Map();
  if (!exists("data/culls/keep.txt")) return by;
  for (const line of lines("data/culls/keep.txt")) {
    if (!line.trim() || line.startsWith("#")) continue;
    const [name, ...why] = line.split(" | ");
    by.set(name.trim(), why.join(" | ").trim());
  }
  return by;
}

// What playtest critics wrote, in full (data/playtests/RUN/*.findings.jsonl). A panel's fix line quotes the finding that
// queued the card, clipped to 90 characters; the page shows the whole of it.
function loadFindings() {
  const by = new Map();
  if (!exists("data/playtests")) return by;
  for (const run of fs.readdirSync(P("data/playtests")).sort()) {
    const dir = "data/playtests/" + run;
    if (!fs.statSync(P(dir)).isDirectory()) continue;
    for (const f of fs.readdirSync(P(dir)).filter((x) => x.endsWith(".findings.jsonl"))) {
      for (const line of lines(dir + "/" + f)) {
        if (!line.trim()) continue;
        let x; try { x = JSON.parse(line); } catch { continue; }
        for (const name of x.cards || []) { if (!by.has(name)) by.set(name, []); by.get(name).push({ run, critic: x.critic, seed: x.seed, pick: x.pick, claim: String(x.claim || "") }); }
      }
    }
  }
  return by;
}

// Cards a whole-pool audit read and left as they were, with the auditor's reason (tools/pool_audit.py apply):
// data/rescore/RUN/confirmed.txt, "Card | pu ps | why", headed "# as of: <the fix file the audit wrote>".
function loadConfirmed() {
  const by = new Map();
  if (!exists("data/rescore")) return by;
  for (const run of fs.readdirSync(P("data/rescore")).sort()) {
    const f = "data/rescore/" + run + "/confirmed.txt";
    if (!exists(f)) continue;
    let asOf = "";
    for (const line of lines(f)) {
      const m = line.match(/^# as of: (\S+)/);
      if (m) { asOf = m[1]; continue; }
      if (!line.trim() || line.startsWith("#")) continue;
      const p = line.split(" | ");
      const sc = (p[1] || "").trim().split(/\s+/).map(Number);
      if (p.length < 3 || sc.length < 2) continue;
      if (!by.has(p[0])) by.set(p[0], []);
      by.get(p[0]).push({ k: "c", f: run, asOf, pu: sc[0], ps: sc[1], n: p.slice(2).join(" | ").trim() });
    }
  }
  return by;
}

// The scoring guide's own table of what each score means (docs/scoring-guide.md, section 1).
function loadScale() {
  const out = {};
  if (!exists("docs/scoring-guide.md")) return out;
  for (const line of lines("docs/scoring-guide.md")) {
    const m = line.match(/^\|\s*(\d+)\s*\|([^|]+)\|([^|]+)\|\s*$/);
    if (m && !out[m[1]]) out[m[1]] = [m[2].trim(), m[3].trim()];
  }
  return out;
}

// ---- The build ----

export function buildAudit(raw, prepared, shortId, meta = {}) {
  const vocab = JSON.parse(read("data/tags-v1.json"));
  const seededPath = "data/pool-full/new_seeded.json";
  const seeded = exists(seededPath) ? JSON.parse(read(seededPath)) : [];
  const seedById = new Map(seeded.map((s, i) => [s.oracle_id || s.id, { s, i }]));
  const agents = {};
  for (const f of ["data/pool-full/agent_map_all.json", "data/pool-full/agent_map.json"]) if (exists(f)) Object.assign(agents, JSON.parse(read(f)));
  const files = {};
  const ann = loadAnnotations(), overrides = loadOverrides(files), fixes = loadFixes(), examples = loadExamples(), reads = loadReads(), keep = loadKeep(), findings = loadFindings(), confirmed = loadConfirmed();
  const rawById = new Map(raw.map((c) => [c.id, c]));
  const originals = prepared.filter((c) => !c.copyOf);
  const cards = {};
  const stats = { cards: originals.length, chainOff: 0 };

  for (const c of originals) {
    const r = rawById.get(c.id) || c;
    const seed = seedById.get(c.id);
    const d = {};

    // -- The score's history, in the order the pipeline applies it --
    const h = [];
    const annEvents = seed ? ann.get(seed.i) || [] : [];
    for (const e of annEvents) h.push({ k: "a", f: e.f, by: agents[e.f + ".txt"] || "", pu: e.pu, ps: e.ps, ...(e.ops.length ? { ops: e.ops.join(" ") } : {}), ...(e.n ? { n: e.n } : {}) });
    if (!annEvents.length && r.src === "auto-land") h.push({ k: "l", n: "Multicolor land, scored by the land rule in the scoring guide (tapped dual 3, untapped or nearly so 4, real upside 4 to 5)." });
    const ov = overrides.get(c.name);
    if (ov) h.push({ k: "o", f: ov.f, pu: ov.pu, ps: ov.ps, ...(ov.needs.length ? { needs: ov.needs.join(" ") } : {}) });
    const fx = fixes.get(c.name) || [];
    // A card Alex scored himself is never changed by a cycle fix: the fix is on file but was skipped.
    for (const e of fx) {
      const ev = { k: "f", f: e.f, ops: e.ops.join(" "), ...(e.n ? { n: e.n } : {}), ...(r.reviewed && !String(r.reviewed).startsWith("example:") ? { skip: 1 } : {}) };
      const q = (e.n || "").match(/queued because: critic (C\d+): (.+)$/s);
      if (q) {
        const hit = (findings.get(c.name) || []).filter((x) => x.critic === q[1] && x.claim.startsWith(q[2].trim())).pop(); // the latest run that says it
        if (hit && hit.claim.length > q[2].trim().length) { ev.full = hit.claim; ev.at = [hit.run, hit.seed, hit.pick]; stats.full = (stats.full || 0) + 1; }
      }
      h.push(ev);
    }
    // An audit that left the card alone goes where it happened: before the first fix made after it.
    for (const cf of confirmed.get(c.name) || []) {
      const at = h.findIndex((e) => e.k === "f" && cf.asOf && e.f > cf.asOf);
      h.splice(at < 0 ? h.length : at, 0, cf);
    }
    const ex = examples.get(c.name);
    if (ex) h.push({ k: "x", ...(ex.pu ? { pu: +ex.pu } : {}), ...(ex.ps ? { ps: +ex.ps } : {}), is: ex.is || "", needs: ex.needs || "", split: ex.split, n: ex.why.trim() });
    // Does the record add up to the card's scores? Follow it: last annotation, Alex's file, fixes in order, his example.
    let pu = annEvents.length ? annEvents[annEvents.length - 1].pu : null, ps = annEvents.length ? annEvents[annEvents.length - 1].ps : null;
    if (ov) { pu = ov.pu; ps = ov.ps; }
    else for (const e of fx) for (const op of e.ops) { const m = op.match(/^(pu|ps)=(\d+)$/); if (m) { if (m[1] === "pu") pu = +m[2]; else ps = +m[2]; } }
    if (ex && ex.pu) pu = +ex.pu;
    if (ex && ex.ps) ps = +ex.ps;
    if (pu !== null && (pu !== c.pu || ps !== c.ps)) {
      // The remaining steps are the pipeline's own rules (tools/merge_ann.py, tools/apply_rules.py): a gap with no need
      // left under it is closed, "needs ramp" is read from mana value, a card is scored in a deck of its own colors.
      const last = annEvents.length ? annEvents[annEvents.length - 1].ops : [];
      const closed = c.ps === c.pu && ps > pu;
      const why = !ov && last.some((o) => o.startsWith("?:")) && c.pu === pu && c.ps > ps ? "promoted"       // merge_ann: a proposed tag since adopted
        : closed && c.pu === pu && last.includes("r:ramp") && c.cmc >= 5 && !c.requires.includes("ramp") ? "ramp" // apply_rules 1
        : closed && c.pu === ps && last.includes("r:multicolor") && !c.requires.includes("multicolor") ? "colors" // apply_rules 1c
        : closed && c.pu === pu ? "nogap"                                                                       // no need left under the gap
        : "other";
      h.push({ k: "r", pu: c.pu, ps: c.ps, from: [pu, ps], why });
      stats.chainOff++; stats[why] = (stats[why] || 0) + 1;
      if (why === "other") (stats.others ||= []).push(c.name);
    }
    d.h = h;

    // -- Where each tag came from --
    const annOps = new Set(annEvents.flatMap((e) => e.ops));
    const fixSet = (key, t) => { let f = null; for (const e of fx) for (const op of e.ops) { const m = op.match(/^(needs|is|roles)(\+=|=)(.+)$/); if (m && m[1] === key && tagList(m[3]).includes(t)) f = e.f; } return f; };
    const exIs = ex && ex.is ? ex.is.split(",").map((x) => x.trim().toLowerCase()) : [];
    const exHas = (t) => exIs.includes(t) || exIs.some((x) => vocab.aliases && vocab.aliases[x] === t);
    const st = seed ? seed.s.tags || {} : {};
    const origin = (key, t) => {
      if (r.example && key !== "needs" && exHas(t)) return "x";
      const f = fixSet(key, t);
      if (f) return "f:" + f;
      if (key === "is") return annOps.has("e:" + t) ? "a" : (st.enables || []).includes(t) ? "s" : "d";
      if (key === "roles") return annOps.has("+" + t) ? "a" : (st.roles || []).includes(t) ? "s" : "d";
      return "d";
    };
    const it = {}, rt = {}, nt = {};
    for (const t of r.is || []) if (c.enables.includes(t)) it[t] = origin("is", t);
    for (const t of r.roles || []) if (c.roles.includes(t)) rt[t] = origin("roles", t);
    for (const t of c.requires) {
      if ((r.needs || []).includes(t)) {
        if (r.example) nt[t] = "x";
        else if (ov && ov.needs.includes(t)) nt[t] = "o";
        else { const f = fixSet("needs", t); nt[t] = f ? "f:" + f : annOps.has("r:" + t) || annOps.has("p:" + t) || annOps.has("?:" + t) ? "a" : (st.payoffs || []).includes(t) ? "s" : "d"; }
      } else if ((r.rneeds || []).includes(t)) nt[t] = "rn";
      else if ((r.rwants || []).includes(t)) nt[t] = "rw";
      // anything else was added, or swapped in, by a text rule in the engine: the page shows it as such
    }
    if (Object.keys(it).length) d.it = it;
    if (Object.keys(rt).length) d.rt = rt;
    if (Object.keys(nt).length) d.nt = nt;
    // What the data said and the engine took off or swapped for something else.
    const gone = {};
    const gi = (r.is || []).filter((t) => !c.enables.includes(t)), gr = (r.roles || []).filter((t) => !c.roles.includes(t));
    const gn = [...new Set([...(r.needs || []), ...(r.rneeds || []), ...(r.rwants || [])])].filter((t) => !c.requires.includes(t))
      .map((t) => [t, (r.noneed || []).includes(t) ? "h" : "e", (r.needs || []).includes(t) ? "d" : (r.rneeds || []).includes(t) ? "rn" : "rw"]);
    if (gi.length) gone.is = gi;
    if (gr.length) gone.roles = gr;
    if (gn.length) gone.needs = gn;
    if (Object.keys(gone).length) d.gone = gone;
    if (r.noneed && r.noneed.length) d.off = r.noneed;

    const rd = reads.get(c.name);
    if (rd && !r.example) d.rd = rd;
    if (keep.has(c.name)) d.keep = keep.get(c.name);
    if (r.low) d.low = 1;
    if (r.proposed && r.proposed.length) d.prop = r.proposed;
    if (r.psProposed) d.psP = r.psProposed;
    cards[shortId(c)] = d;
  }

  // -- Every need on any card: how many ask for it (as a need the score rests on, or as a want) and how many supply it --
  const needs = {};
  for (const c of originals) {
    const gap = c.ps > c.pu ? new Set(c.gapNeeds || c.requires) : new Set();
    for (const t of c.requires) { const n = (needs[t] ||= [0, 0, 0, 0]); if (gap.has(t)) n[0]++; else n[1]++; }
  }
  const lightOf = (c, t) => (c.light || []).includes(t);
  for (const t of Object.keys(needs)) for (const c of originals) if (contributes(c, t)) { needs[t][2]++; if (lightOf(c, t)) needs[t][3]++; }
  // -- Every is-tag and role: how many cards carry it --
  const supply = {};
  for (const c of originals) {
    for (const t of c.enables) { const n = (supply[t] ||= [0, 0]); n[0]++; if (lightOf(c, t)) n[1]++; }
    for (const t of c.roles) { const n = (supply["role:" + t] ||= [0, 0]); n[0]++; }
  }
  const all = new Set([...Object.keys(vocab.is), ...Object.keys(vocab.needs), ...Object.keys(vocab.roles), ...Object.keys(supply).filter((t) => !t.startsWith("role:")), ...Object.keys(needs)]);
  const words = {}, family = {};
  for (const t of all) { words[t] = tagWords(t); const f = familyOf(t); if (f !== t || [...all].some((x) => x !== t && familyOf(x) === t)) family[t] = f; }

  const out = {
    v: 1, sha: meta.sha || "dev", built: meta.built || new Date().toISOString().slice(0, 10),
    scale: loadScale(), files,
    vocab: { is: vocab.is, roles: vocab.roles, needs: vocab.needs, computed: vocab.computed, computedIs: vocab.computedIs, computedRoles: vocab.computedRoles, parents: vocab.parents, aliases: vocab.aliases, origins: vocab.origins, words, family },
    like: DEFAULT_CONFIG.likeWithLike, needs, supply, cards,
  };
  fs.writeFileSync(P("site/audit.json"), JSON.stringify(out));
  return stats;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { prepareCards } = await import("../engine/engine.js");
  const raw = JSON.parse(fs.readFileSync(process.argv[2] || P("data/cards.json"), "utf8"));
  const prepared = prepareCards(raw);
  let len = 10;
  const originals = prepared.filter((c) => !c.copyOf);
  while (new Set(originals.map((c) => c.id.slice(0, len))).size < originals.length) len += 2;
  const stats = buildAudit(raw, prepared, (c) => c.id.split("_")[0].slice(0, len));
  console.log(`site/audit.json built: ${stats.cards} cards, ${(fs.statSync(P("site/audit.json")).size / 1024).toFixed(0)} KB; ${stats.chainOff} cards whose scores were last moved by a pipeline rule`);
  if (process.env.AUDIT_DEBUG) console.log(JSON.stringify({ ...stats, others: (stats.others || []).slice(0, 40) }));
}
