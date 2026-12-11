#!/usr/bin/env node
// Can a drafter who takes a companion follow its rule to the end? (Alex, 11 Dec 2026; experiment 033)
// For every companion, at three points of a draft, the companion is put into the bundle that is taken; from then on the
// drafter takes the bundle with the most cards that follow its rule. Counted: offers with at least one and at least two
// bundles made wholly of such cards, and drafts that end with 23 spells that follow it in two colors. A case where the
// engine would no longer offer the companion (too few picks left to follow it) is counted as closed and not drafted on.
// Usage: node tools/companion_check.mjs [seeds per case, default 10] [overrides.json]
import fs from "node:fs";
import { prepareCards, createDraft, nextOffer, pickBundle, isDone, followsCompanion, companionOpen, fits, bundleValue } from "../engine/engine.js";
const root = new URL("..", import.meta.url).pathname;
const N = +(process.argv[2] || 10), over = process.argv[3] ? JSON.parse(fs.readFileSync(process.argv[3], "utf8")) : {};
const cards = prepareCards(JSON.parse(fs.readFileSync(root + "data/cards.json", "utf8")));
const comps = cards.filter((c) => c.companion);
const pairs = []; for (const a of "WUBRG") for (const b of "WUBRG") if (a < b) pairs.push([a, b]);
const allFollow = (rule, b, pool) => b.cards.every((c) => followsCompanion(rule, c, [...pool, ...b.cards.filter((x) => x !== c)]));
const tot = {};
console.log("companion".padEnd(28), "taken at", " offers with 1+ / 2+ bundles that follow", " drafts ending with 23 spells that follow (avg spells)");
for (const k of comps) for (const at of [0, 3, 6]) {
  let off = 0, one = 0, two = 0, ok = 0, sum = 0, n = 0, closed = 0;
  for (let s = 0; s < N; s++) {
    const st = createDraft(cards, 7000 + s * 13 + at, over);
    while (st.pick < at) { nextOffer(st); pickBundle(st, (s + st.pick) % 3); }
    if (!companionOpen(k.companion, st.pool, st.cfg.picks - st.pick - 1, st.cfg)) { closed++; continue; }
    // The companion comes in the pick's first bundle, in place of its weakest nonland card.
    const o = nextOffer(st), b0 = o.bundles[0], i = b0.cards.map((c, j) => [c.land ? 99 : c.pu, j]).sort((x, y) => x[0] - y[0])[0][1];
    b0.cards = b0.cards.map((c, j) => (j === i ? k : c));
    pickBundle(st, 0);
    while (!isDone(st)) {
      const of = nextOffer(st);
      const cnt = of.bundles.map((b) => b.cards.filter((c) => followsCompanion(k.companion, c, [...st.pool, ...b.cards.filter((x) => x !== c)])).length);
      const whole = of.bundles.filter((b) => allFollow(k.companion, b, st.pool)).length;
      off++; if (whole >= 1) one++; if (whole >= 2) two++;
      const best = Math.max(...cnt);
      pickBundle(st, cnt.map((c, j) => [c, j]).filter((x) => x[0] === best).sort((x, y) => bundleValue(of.bundles[y[1]], st.pool, st.pick, st.cfg) - bundleValue(of.bundles[x[1]], st.pool, st.pick, st.cfg))[0][1]);
    }
    const follow = st.pool.filter((c) => !c.land && c !== k && followsCompanion(k.companion, c, st.pool));
    const deck = Math.max(...pairs.map((pr) => follow.filter((c) => fits(c, pr)).length));
    n++; sum += deck; if (deck >= 23) ok++;
  }
  console.log(k.name.padEnd(28), ("pick " + (at + 1)).padEnd(8), (n ? (100 * one / off).toFixed(0) + "% / " + (100 * two / off).toFixed(0) + "%" : "-").padStart(22), "   ", n ? (100 * ok / n).toFixed(0).padStart(3) + "% (" + (sum / n).toFixed(1) + ")" : "  -", closed ? "  closed in " + closed + " of " + N : "");
  const t = (tot[at] ||= { off: 0, one: 0, two: 0, ok: 0, n: 0, closed: 0 }); t.off += off; t.one += one; t.two += two; t.ok += ok; t.n += n; t.closed += closed;
}
for (const at of [0, 3, 6]) { const t = tot[at]; console.log("ALL".padEnd(28), ("pick " + (at + 1)).padEnd(8), ((100 * t.one / t.off).toFixed(0) + "% / " + (100 * t.two / t.off).toFixed(0) + "%").padStart(22), "   ", (100 * t.ok / t.n).toFixed(0).padStart(3) + "%", "  closed in " + t.closed + " of " + (t.n + t.closed)); }
