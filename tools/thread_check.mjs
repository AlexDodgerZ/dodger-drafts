// Usage: node tools/thread_check.mjs   Where bundles of three of the main thread come from: how the offer planned its thread
// slots (whole, woven, how many) and which kind of slot each whole bundle sat in (120 drafts, highest-value picks).
// Run it before turning a weave setting: in cycle 015 the rate was not what held weaving back, a rule further up was.
import fs from "node:fs";
const E = await import("../engine/engine.js");
const cards = E.prepareCards(JSON.parse(fs.readFileSync(new URL("../data/cards.json", import.meta.url), "utf8")));
const S = {}; const add = (k) => { S[k] = (S[k] || 0) + 1; };
let offers = 0;
for (let seed = 1; seed <= 120; seed++) {
  const st = E.createDraft(cards, seed * 7919, {});
  while (!E.isDone(st)) {
    const o = E.nextOffer(st), w = o.why;
    if (w.threads.length) {
      offers++;
      const main = w.threads[0];
      const nW = w.threads.filter((x) => x.weave).length, nT = w.threads.length;
      add(`plan: ${nT} thread slot(s), ${nW} woven`);
      const fam = E.familyOf(main.theme);
      let full = 0, fullFam = 0;
      for (let i = 0; i < 3; i++) {
        const b = o.bundles[i], tp = w.threads.find((x) => x.slot === i);
        const on = b.cards.filter((c) => E.contributes(c, main.theme) || c.requires.includes(main.theme)).length;
        const onF = b.cards.filter((c) => [...c.enables, ...c.requires].some((t) => E.familyOf(t) === fam)).length;
        if (on === 3) { full++; add("full bundle in a slot that was: " + (tp ? (tp.weave ? (b.weave ? "woven, built woven" : b.kind === "thread" ? "woven, FELL BACK to whole thread" : "woven, fell back to ordinary") : "whole thread by plan") : "ordinary (" + b.style + ")")); }
        if (onF === 3) fullFam++;
      }
      add(full ? "offer has a bundle of three (tag)" : "offer has none (tag)");
      add(fullFam ? "offer has a bundle of three (family)" : "offer has none (family)");
    }
    const v = o.bundles.map((b) => E.bundleValue(b, st.pool, st.pick)); E.pickBundle(st, v.indexOf(Math.max(...v)));
  }
}
console.log("offers with a thread:", offers);
for (const k of Object.keys(S).sort()) console.log(k.padEnd(64), S[k], (100 * S[k] / offers).toFixed(1) + "%");
