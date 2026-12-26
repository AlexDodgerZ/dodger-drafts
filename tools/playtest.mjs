// Blind playtest harness: draft a seed from card text alone, then reveal what the engine believed.
//
//   node tools/playtest.mjs start  SEED [--run NAME]          print pick 1 (card text only: no scores, tags or bundle kinds)
//   node tools/playtest.mjs pick   SEED A|B|C [--run NAME] [--why "reason"]   take a bundle, print the next pick
//   node tools/playtest.mjs show   SEED [--run NAME]          print the current pick again
//   node tools/playtest.mjs reveal SEED [--run NAME]          after the draft: every offer with the engine's scores, tags, bundle kinds and its own choice
//   node tools/playtest.mjs log    "v1.SEED.VER~..."          decode a draft log from a site feedback issue (what the player was offered and took)
//
// State lives in data/playtests/<run>/<seed>.json (just the list of picks; the engine is deterministic for a seed).
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { createDraft, nextOffer, pickBundle, isDone, profile, effValue, supportFraction, buildDeck, bundleValue, prepareCards, duplicateOf as E_duplicateOf } from "../engine/engine.js";

const root = new URL("..", import.meta.url).pathname;
const args = process.argv.slice(2);
const opt = (name, d) => { const i = args.indexOf("--" + name); return i >= 0 ? args.splice(i, 2)[1] : d; };
const run = opt("run", "adhoc"), why = opt("why", "");
const [cmd, a1, a2] = args;
if (!cmd || !a1) { console.error("usage: playtest.mjs start|pick|show|reveal|bench SEED [A|B|C | 'Card; Card'] [--run NAME] [--why TEXT]  |  playtest.mjs log LOGSTRING"); process.exit(2); }

// Preparing 30,000 cards takes half a minute, and a critic calls this tool some thirty times: keep the prepared list
// beside the data, keyed by the card file and the engine, and reuse it while neither has changed.
function loadCards() {
  const src = root + "data/cards.json", eng = root + "engine/engine.js", cache = root + "data/.prepared.json";
  const key = [src, eng].map((f) => { const st = fs.statSync(f); return st.mtimeMs + ":" + st.size; }).join("|");
  try { const c = JSON.parse(fs.readFileSync(cache, "utf8")); if (c.key === key) return prepareCards(c.cards); } catch {}
  const list = prepareCards(JSON.parse(fs.readFileSync(src, "utf8")));
  try { fs.writeFileSync(cache + "." + process.pid, JSON.stringify({ key, cards: list })); fs.renameSync(cache + "." + process.pid, cache); } catch {}
  return list;
}
const cards = loadCards();
const one = (s) => (s || "").replace(/\n/g, " / ");
const line = (c) => `${c.name} ${c.cost || ""} — ${c.type}${c.pt && c.pt[0] != null ? ` — ${c.pt[0]}/${c.pt[1]}` : ""} [${c.rarity}]${c.offc ? " | off-color cost: " + c.offc.join("") : ""}${c.dup ? " | a second copy" : ""}`;
const blind = (c, k) => `  ${k}. ${line(c)}\n     ${one(c.text) || "(no rules text)"}`;
const tags = (c) => `${c.pu}${c.ps > c.pu ? "→" + c.ps : ""} | is: ${c.enables.join(", ") || "-"} | roles: ${c.roles.join(", ") || "-"} | needs: ${c.requires.join(", ") || "-"}`;

if (cmd === "log") {
  const parts = a1.replace(/`/g, "").split("~");
  const [, seed, ver] = parts[0].split(".");
  const find = (id) => cards.find((c) => c.id.startsWith(id)) || (/_\d+$/.test(id) && cards.find((c) => c.id.startsWith(id.replace(/_\d+$/, ""))) ? E_duplicateOf(cards.find((c) => c.id.startsWith(id.replace(/_\d+$/, "")))) : null) || { name: "?" + id, pu: 0, ps: 0, enables: [], roles: [], requires: [], cost: "", type: "?", rarity: "?" };
  const STYLE = { s: "spike", p: "package", t: "toolkit", f: "flex", x: "splash", 3: "tri", o: "?" };
  console.log(`Draft log: seed ${seed}, site version ${ver}. Tags and scores shown are today's, not necessarily the version the player saw.`);
  const pool = [];
  parts.slice(1).forEach((p, n) => {
    if (p.startsWith("B")) { const out = p.split(".").slice(1).map((id) => find(id).name); console.log(`\nOffer on the table when the log was saved: dealt with ${out.length} card(s) in the sideboard, which did not steer it: ${out.join("; ")}`); return; }
    if (p.startsWith("S")) { const out = p.split(".").slice(1).map((id) => find(id).name); console.log(`\nSideboarded by the player (${out.length}): ${out.join("; ") || "none recorded"}`); return; }
    const [head, ...ids] = p.split(".");
    const chosen = +head[0];
    // Since 18 Dec 2026 the sideboard steers offers: a pick ends ".b.<ids>" when cards were benched as its offer was dealt.
    const bi = ids.indexOf("b"), benched = bi >= 0 ? ids.splice(bi).slice(1).map((id) => find(id).name) : [];
    console.log(`\nPick ${n + 1} — took ${"ABC"[chosen]}` + (benched.length ? `   (dealt for the main deck; in the sideboard then: ${benched.join("; ")})` : ""));
    for (let b = 0; b < 3; b++) {
      console.log(` Bundle ${"ABC"[b]} (${STYLE[head[1 + b]] || "?"})${b === chosen ? "  <= taken" : ""}`);
      // ids contain one hyphen each, so they were split on "." intact
      ids.slice(b * 3, b * 3 + 3).forEach((id) => { const c = find(id); console.log(`   ${line(c)}\n      ${tags(c)}`); if (b === chosen) pool.push(c); });
    }
  });
  process.exit(0);
}

const seed = +a1;
const dir = path.join(root, "data/playtests", run);
const file = path.join(dir, seed + ".json");
let version = "dev";
try { version = execSync("git rev-parse --short HEAD", { cwd: root, encoding: "utf8" }).trim(); } catch {}
try { if (execSync("git status --porcelain engine data/cards.json", { cwd: root, encoding: "utf8" }).trim()) version += "+edited"; } catch {} // uncommitted engine or data changes also change the offers
let state = { seed, version, picks: [], why: [], offered: [] };
if (cmd === "start") { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(file, JSON.stringify(state)); }
else if (fs.existsSync(file)) state = JSON.parse(fs.readFileSync(file, "utf8"));
else { console.error(`no playtest for seed ${seed} in run "${run}": use start first`); process.exit(2); }

if (cmd === "pick") {
  const i = "ABC".indexOf((a2 || "").toUpperCase());
  if (i < 0) { console.error("pick needs A, B or C"); process.exit(2); }
  if (state.picks.length >= 12) { console.error("draft is already complete: use reveal"); process.exit(2); }
  state.picks.push(i); state.why.push(why);
}

// The sideboard (cycle 026; Alex drafts this way on the site): `bench SEED "Card; Card"` names the cards of the pool that sit
// in the sideboard from the next offer on, until bench is called again ("" brings everything back). The offer on the table
// is dealt again for the main deck that is left.
if (cmd === "bench") {
  if (state.picks.length >= 12) { console.error("draft is already complete"); process.exit(2); }
  (state.bench ||= {})[state.picks.length] = (a2 || "").split(";").map((x) => x.trim()).filter(Boolean);
  fs.writeFileSync(file, JSON.stringify(state));
}
let curBench = [];
const applyBench = (st, n) => {
  if (state.bench && state.bench[n]) curBench = state.bench[n];
  const unknown = curBench.filter((x) => !st.pool.some((c) => c.name === x || c.name.split(" // ")[0] === x));
  if (unknown.length && n === state.picks.length) console.log(`NOTE: not in your pool, so not benched: ${unknown.join("; ")}`);
  st.bench = new Set(st.pool.filter((c) => curBench.includes(c.name) || curBench.includes(c.name.split(" // ")[0])).map((c) => c.id));
};

// Replay the draft up to the current pick. The engine is deterministic for a seed, but only for one version of the engine
// and card data, so each pick also records the card names that were actually offered; a mismatch means the version changed.
const st = createDraft(cards, seed);
const seen = [];
let drift = false;
state.offered ||= [];
state.picks.forEach((i, n) => {
  applyBench(st, n);
  const offer = nextOffer(st);
  const names = offer.bundles.map((b) => b.cards.map((c) => c.name));
  if (state.offered[n]) { if (JSON.stringify(state.offered[n]) !== JSON.stringify(names)) drift = true; }
  else state.offered[n] = names;
  seen.push({ offer, chosen: i, pool: st.pool.slice() }); pickBundle(st, i);
});
if (cmd === "pick") fs.writeFileSync(file, JSON.stringify(state));
if (drift) console.log(`NOTE: the engine or card data changed since this draft was made (drafted on ${state.version || "an earlier version"}, now ${version}). What follows is a replay under the current version and differs from what the critic saw; the cards actually offered are in ${path.relative(root, file)} ("offered").\n`);

function printPool() {
  if (!st.pool.length) return;
  console.log(`\nYour pool (${st.pool.length}):`);
  for (const c of st.pool.slice().sort((x, y) => x.cmc - y.cmc)) console.log(`  ${line(c)}`);
}

if (cmd === "reveal") {
  seen.forEach(({ offer, chosen, pool }, n) => {
    const vals = offer.bundles.map((b) => bundleValue(b, pool, n));
    const pw = offer.bundles.map((b) => bundleValue(b, pool, n, undefined, true));
    const best = (v) => "ABC"[v.indexOf(Math.max(...v))];
    console.log(`\nPick ${n + 1} — you took ${"ABC"[chosen]}${state.why[n] ? ` ("${state.why[n]}")` : ""}; engine's synergy drafter takes ${best(vals)}, its power drafter ${best(pw)}`);
    offer.bundles.forEach((b, k) => {
      console.log(` Bundle ${"ABC"[k]}: ${b.kind}/${b.style}${b.theme ? ` theme=${b.theme}` : ""}${b.splash ? ` off-color=${b.splash}` : ""} colors=${b.colors.join("")} value=${vals[k].toFixed(0)}`);
      const p = profile(pool.concat(b.cards));
      for (const c of b.cards) console.log(`   ${line(c)}\n      ${tags(c)}${c.ps > c.pu ? ` | support if taken ${(100 * supportFraction(c, p)).toFixed(0)}%` : ""}`);
    });
  });
  if (isDone(st)) {
    const d = buildDeck(st.pool);
    const p = profile(d.cards);
    console.log(`\nEngine's build: ${d.colors.join("")}${d.splash ? " splash " + d.splash : ""} — ${d.viable ? "viable" : "NOT viable"}, ${d.creatures} creatures, ${d.rares} rares, score ${d.score.toFixed(0)}`);
    for (const c of d.cards) console.log(`  ${effValue(c, p).toFixed(1)}  ${line(c)}${c.ps > c.pu ? `  (gap ${c.pu}→${c.ps}, supported ${(100 * supportFraction(c, p)).toFixed(0)}%)` : ""}`);
    const bench = st.pool.filter((c) => !d.cards.includes(c) && !d.lands.includes(c));
    console.log(`Bench (${bench.length}): ${bench.map((c) => c.name).join("; ")}`);
  } else console.log(`\n(draft not finished: ${state.picks.length} of 12 picks made)`);
} else if (isDone(st)) {
  printPool();
  console.log(`\nDraft complete. Write your blind notes first, then run: node tools/playtest.mjs reveal ${seed} --run ${run}`);
} else {
  applyBench(st, state.picks.length);
  const offer = nextOffer(st);
  console.log(`Seed ${seed} — pick ${st.pick + 1} of 12. Take one bundle of three cards.` + (st.bench.size ? ` (Dealt for your main deck; in the sideboard: ${st.pool.filter((c) => st.bench.has(c.id)).map((c) => c.name).join("; ")})` : ""));
  offer.bundles.forEach((b, k) => { console.log(`\nBundle ${"ABC"[k]}`); b.cards.forEach((c, j) => console.log(blind(c, j + 1))); });
  printPool();
  console.log(`\nNext: node tools/playtest.mjs pick ${seed} A|B|C --run ${run} --why "one line"`);
}
