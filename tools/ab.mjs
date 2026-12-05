// A/B harness for offer-logic experiments.
//
//   node tools/ab.mjs sim OVERRIDES.json [N=60]
//       Run the simulator twice on the same seeds (current defaults, then with the overrides) and print every measure side by side.
//       Exit code 1 if the overrides break a guardrail.
//   node tools/ab.mjs offers OVERRIDES.json RUN SEED PICK [SAMPLES=24]
//       Take the pool a playtest critic had before pick PICK (data/playtests/RUN/SEED.json) and deal SAMPLES fresh offers
//       under each configuration, so you can see whether the offer the critic complained about still comes up.
//
// OVERRIDES.json is a partial DEFAULT_CONFIG, e.g. {"latePackageLive": true}.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { createDraft, nextOffer, pickBundle, profile, prepareCards, fits, liveTheme, needyUnsupported, DEFAULT_CONFIG } from "../engine/engine.js";
const root = new URL("..", import.meta.url).pathname;
const [cmd, ovPath, ...rest] = process.argv.slice(2);
if (!["sim", "offers"].includes(cmd) || !ovPath) { console.error("usage: ab.mjs sim OVERRIDES.json [N] | ab.mjs offers OVERRIDES.json RUN SEED PICK [SAMPLES]"); process.exit(2); }
const overrides = JSON.parse(fs.readFileSync(ovPath, "utf8"));

if (cmd === "sim") {
  const N = rest[0] || "60";
  const runSim = (args, json) => { try { execFileSync("node", [root + "engine/sim.mjs", root + "data/cards.json", N, ...args], { env: { ...process.env, SIM_JSON: json }, stdio: "ignore", maxBuffer: 1 << 26 }); } catch {} return JSON.parse(fs.readFileSync(json, "utf8")); };
  const tmp = (n) => `/tmp/ab-${process.pid}-${n}.json`;   // per-process names, so two A/Bs can run side by side
  fs.writeFileSync(tmp("empty"), "{}");
  const a = runSim([tmp("empty")], tmp("a")), b = runSim([ovPath], tmp("b"));
  const pct = (x) => (100 * x).toFixed(1) + "%";
  const rows = [["viable decks", "viable", pct, 1], ["deck score", "score", (x) => x.toFixed(1), 1], ["synergy realized", "synergyRealized", pct, 1], ["2-5 rares", "raresOk", pct, 1],
    ["offers with a fixing land", "offersWithFixLand", pct, 1], ["lands taken per draft", "landsTaken", (x) => x.toFixed(2), 0], ["drafted lands in the deck", "deckLands", (x) => x.toFixed(2), 0], ["late cards outside the two main colors", "lateThird", pct, 0], ["decks with 3+ cards of a third color", "deck3", pct, 0], ["decks with a splash or third color", "splashDecks", pct, 0],
    ["what a card points at, on offer within two picks", "lookMet", pct, 1], ["splash bundles per draft", "splashPerDraft", (x) => x.toFixed(2), 1], ["deck average mana value", "deckMv", (x) => x.toFixed(2), -1], ["decks averaging 2-3 mana", "curveOk", pct, 1], ["deck cards at 2 mana or less", "cheap", (x) => x.toFixed(1), 1], ["deck cards at 5 mana or more", "top", (x) => x.toFixed(1), -1], ["offered cards' average mana value", "offerMv", (x) => x.toFixed(2), -1],
    ["late packages on a theme the pool has", "latePkgLive", pct, 1], ["offers with a bundle in the pool's main color", "colorKept", pct, 1], ["offers with no card in the pool's main color", "colorNone", pct, -1], ["offers continuing the pool's main thread", "mainKept", pct, 1], ["offers continuing a pool thread", "threadKept", pct, 1], ["offers continuing the thread just started", "freshKept", pct, 1], ["new build-arounds offered with nothing for them", "needyAlone", pct, -1], ["late off-color cards that can't be splashed", "lateOffHard", pct, -1], ["lopsided offers", "lopsided", pct, -1], ["late pivots", "latePivot", pct, -1], ["unsupported synergy offers", "needyBad", String, -1], ["failed offers", "failed", String, -1]];
  console.log(`Overrides: ${JSON.stringify(overrides)}   (${N} drafts per bot, same seeds)\n`);
  console.log("measure".padEnd(40), "bot       before     after     change");
  for (const [label, k, fmt, good] of rows) for (const bot of Object.keys(a.bots)) {
    const x = a.bots[bot][k], y = b.bots[bot][k], d = y - x;
    const mark = Math.abs(d) < 1e-9 || !good ? "" : d * good > 0 ? "better" : "worse";
    console.log(label.padEnd(40), bot.padEnd(8), fmt(x).padStart(8), fmt(y).padStart(9), "   ", mark);
  }
  console.log(`\nmost-offered card: ${pct(a.mostOffered)} -> ${pct(b.mostOffered)};  cards ever offered: ${pct(a.offeredShare)} -> ${pct(b.offeredShare)}`);
  console.log(`guardrails before: ${a.broken.length ? "BROKEN " + a.broken.join("; ") : "hold"}\nguardrails after:  ${b.broken.length ? "BROKEN " + b.broken.join("; ") : "hold"}`);
  console.log("\nDifferences of a point or two on 60 drafts are noise; rerun with 150 before reading anything into them.");
  process.exit(b.broken.length ? 1 : 0);
}

const [run, seedArg, pickArg, samplesArg] = rest;
const seed = +seedArg, pick = +pickArg, samples = +(samplesArg || 24);
const state = JSON.parse(fs.readFileSync(`${root}data/playtests/${run}/${seed}.json`, "utf8"));
const cards = prepareCards(JSON.parse(fs.readFileSync(root + "data/cards.json", "utf8")));
const base = createDraft(cards, seed);
if (state.offered && state.offered.length >= pick - 1) {
  // Rebuild the critic's actual pool from the recorded card names (survives engine and data changes).
  const byName = new Map(cards.map((c) => [c.name, c]));
  state.picks.slice(0, pick - 1).forEach((i, n) => { for (const b of state.offered[n]) for (const name of b) { const c = byName.get(name); if (c) base.seen.add(c.id); } for (const name of state.offered[n][i]) if (byName.has(name)) base.pool.push(byName.get(name)); });
} else {
  console.log("(this playtest predates recorded offers: the pool below is a replay under the current engine and may differ from the critic's)");
  for (const i of state.picks.slice(0, pick - 1)) { nextOffer(base); pickBundle(base, i); }
}
const p = profile(base.pool);
console.log(`Pool before pick ${pick} of seed ${seed} (${base.pool.length} cards, colors ${p.top.join("") || "open"}, live themes: ${[...p.themes].join(", ") || "none"})\n`);
for (const [name, cfg] of [["current defaults", {}], ["with overrides", overrides]]) {
  const stat = { bundles: 0, pkg: 0, pkgLive: 0, off: 0, needy: 0, styles: {}, failed: 0 };
  const shown = [];
  for (let s = 0; s < samples; s++) {
    const st = createDraft(cards, seed * 1000 + s, cfg);
    st.pool = base.pool.slice(); st.pick = pick - 1; st.seen = new Set(base.seen);
    let offer;
    try { offer = nextOffer(st); } catch { stat.failed++; continue; }
    for (const b of offer.bundles) {
      stat.bundles++; stat.styles[b.style] = (stat.styles[b.style] || 0) + 1;
      if (b.style === "package") { stat.pkg++; if (liveTheme(b.theme, p)) stat.pkgLive++; }
      if (p.top.length === 2) stat.off += b.cards.filter((c) => !fits(c, p.top)).length;
      stat.needy += needyUnsupported(b.cards, base.pool).length;
    }
    if (s < 4) shown.push(offer.bundles.map((b, k) => `   ${"ABC"[k]} ${b.style}${b.theme ? "(" + b.theme + ")" : ""}: ${b.cards.map((c) => c.name).join("; ")}`).join("\n"));
  }
  console.log(`== ${name}: ${samples - stat.failed} offers`);
  console.log(`   bundle styles: ${Object.entries(stat.styles).map(([k, v]) => `${k} ${v}`).join(", ")}`);
  console.log(`   package bundles built on a theme the pool already has: ${stat.pkgLive}/${stat.pkg}`);
  console.log(`   off-color cards per bundle: ${(stat.off / Math.max(1, stat.bundles)).toFixed(2)};  synergy cards without support: ${stat.needy};  failed offers: ${stat.failed}`);
  console.log(shown.join("\n   --\n") + "\n");
}
