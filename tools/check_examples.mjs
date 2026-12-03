// Regression check and agreement report for Alex's examples (data/examples/*.txt).
// Usage: node tools/check_examples.mjs [--json]
// For each example it answers two questions:
//   final:    does the built card carry exactly what Alex said? (must always be yes; exit 1 otherwise)
//   pipeline: would the pipeline have produced it without the example (rules + agent tags)? This is the agreement
//             metric; for split=test examples it is the honest measure of how well the process generalizes.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { prepareCards } from "../engine/engine.js";
const root = new URL("..", import.meta.url).pathname;
const examples = JSON.parse(execFileSync("python3", [root + "tools/examples.py"], { encoding: "utf8", maxBuffer: 1 << 26 }));
const raw = JSON.parse(readFileSync(root + "data/cards.json", "utf8"));
const names = new Set(examples.map((e) => e.name));
// The same list with each example card rolled back to what agents and rules had before the example was applied.
const before = raw.map((c) => (names.has(c.name) && c.exPrev ? { ...c, is: c.exPrev.is, roles: c.exPrev.roles, needs: c.exPrev.needs, pu: c.exPrev.pu, ps: c.exPrev.ps } : c));
const fin = new Map(prepareCards(raw).filter((c) => names.has(c.name)).map((c) => [c.name, c]));
const pre = new Map(prepareCards(before).filter((c) => names.has(c.name)).map((c) => [c.name, c]));
const FACTS = new Set(["spells", "noncreature", "artifacts", "enchantments", "equipment", "vehicles", "cheap-creature", "evasion", "fliers", "high-toughness", "second-spell", "sacrifice"]);
const same = (a, b) => a.length === b.length && [...a].sort().join() === [...b].sort().join();
const tot = { teach: { is: 0, isRule: 0, needs: 0, needsOk: 0 }, test: { is: 0, isRule: 0, needs: 0, needsOk: 0 } };
let failed = 0;
const rows = [];
for (const ex of examples) {
  const f = fin.get(ex.name), p = pre.get(ex.name);
  if (!f) { console.log(`FAIL ${ex.name}: not in the pool`); failed++; continue; }
  const has = (c, t) => c.enables.includes(t) || c.roles.includes(t);
  const t = tot[ex.split === "test" ? "test" : "teach"];
  const isRows = (ex.is || []).map((tag) => ({ tag, how: has(p, tag) ? "pipeline" : has(f, tag) ? "from example" : "MISSING" }));
  for (const r of isRows) { t.is++; if (r.how === "pipeline") t.isRule++; if (r.how === "MISSING") failed++; }
  let needs = "undecided";
  if (ex.needs) {
    t.needs++;
    const okFinal = same(f.requires, ex.needs), okPre = same(p.requires, ex.needs);
    if (okPre) t.needsOk++;
    if (!okFinal) failed++;
    needs = okFinal ? (okPre ? "pipeline" : `from example (pipeline had: ${p.requires.join(", ") || "none"})`) : `MISMATCH (card has: ${f.requires.join(", ") || "none"})`;
  }
  const also = [...f.enables, ...f.roles].filter((x) => !(ex.is || []).includes(x) && !FACTS.has(x));
  rows.push({ name: ex.name, split: ex.split, scores: `${f.pu}/${f.ps}`, is: isRows, needs, needsNow: f.requires, also });
}
if (process.argv.includes("--json")) console.log(JSON.stringify({ rows, tot, failed }, null, 1));
else {
  for (const r of rows) {
    console.log(`${r.name} [${r.split}] ${r.scores}`);
    console.log(`  is:    ${r.is.map((x) => `${x.tag} (${x.how})`).join(", ") || "-"}`);
    console.log(`  needs: ${r.needsNow.join(", ") || "none"} -> ${r.needs}`);
    if (r.also.length) console.log(`  also has (not in the example): ${r.also.join(", ")}`);
  }
  for (const k of ["teach", "test"]) {
    const t = tot[k];
    if (t.is + t.needs) console.log(`${k}: is-tags produced by the pipeline ${t.isRule}/${t.is}; needs matched by the pipeline ${t.needsOk}/${t.needs}`);
  }
  console.log(failed ? `FAILED: ${failed} problem(s)` : `OK: ${rows.length} examples hold`);
}
process.exit(failed ? 1 : 0);
