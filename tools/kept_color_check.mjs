// Experiment 059: a drafter who tidies the main deck (benches every card outside the two colors) but keeps one card of
// another color, the way Alex kept Deathleaper (site note of 24 Dec 2026). Usage: node tools/kept_color_check.mjs [drafts]
// with OVR='{"heldColors":null}' for the engine without the rule. Same seeds either way.
import fs from "fs";
const E = await import(process.env.ENG || new URL("../engine/engine.js", import.meta.url).href);
const ovr = process.env.OVR ? JSON.parse(process.env.OVR) : {};
const cfg = { ...E.DEFAULT_CONFIG, ...ovr };
const cards = E.prepareCards(JSON.parse(fs.readFileSync(process.env.CARDS || new URL("../data/cards.json", import.meta.url).pathname, "utf8")), cfg);
const N = +process.argv[2] || 150, lo = +process.argv[3] || 0, KEEP = process.env.KEEP !== "0";
const fx = (c, x) => (c.roles || []).includes("fixing") && (c.fix !== undefined ? c.fix.includes(x) : c.land ? c.colors.includes(x) : !!c.fixAny);
const R = { drafts: 0, kept: 0, offers: 0, src: 0, col: 0, either: 0, both: 0, colCards: 0, nonland: 0, out: 0, tookSrc: 0, tookCol: 0, endSrc2: 0, endSrc1: 0, fedDrafts: 0, allOffers: 0, allNon: 0, allOut: 0, pickSum: 0 };
const sig = [];
for (let d = lo; d < lo + N; d++) {
  const st = E.createDraft(cards, 7000 + d, ovr, new Set()); let keeper = null, X = [], had = false, fed = false; R.drafts++;
  while (!E.isDone(st)) {
    const main = E.mainDeck(st), top = E.profile(main, cfg).top;
    const offer = E.nextOffer(st); const all = offer.bundles.flatMap((b) => b.cards);
    sig.push(all.map((c) => c.id).join(","));
    if (top.length === 2 && st.pick >= 3) { R.allOffers++; for (const c of all) if (!c.land) { R.allNon++; if (!E.fits(c, [...top, ...X])) R.allOut++; } }
    const live = keeper && top.length === 2 && X.length && X.every((x) => !top.includes(x)) && main.includes(keeper);
    const need = live && X.some((x) => main.filter((c) => fx(c, x)).length < 2);
    if (live) {
      if (!had) { had = true; R.kept++; R.pickSum += st.pick + 1; }
      const s = all.some((c) => X.some((x) => fx(c, x))), g = all.filter((c) => !c.land && c !== keeper && c.colors.some((x) => X.includes(x)) && E.fits(c, [...top, ...X]));
      R.offers++; if (s) R.src++; if (g.length) R.col++; if (s || g.length) R.either++; if (s && g.length) R.both++; R.colCards += g.length; if (s || g.length) fed = true;
      for (const c of all) if (!c.land) { R.nonland++; if (!E.fits(c, [...top, ...X])) R.out++; }
    }
    const vals = offer.bundles.map((b) => E.bundleValue(b, main, st.pick, cfg)); const k = vals.indexOf(Math.max(...vals));
    if (live) { if (offer.bundles[k].cards.some((c) => X.some((x) => fx(c, x)))) R.tookSrc++; if (offer.bundles[k].cards.some((c) => !c.land && c.colors.some((x) => X.includes(x)))) R.tookCol++; }
    E.pickBundle(st, k);
    if (!process.env.NOBENCH && st.pick >= 3) { const top2 = E.profile(st.pool, cfg).top;
      if (top2.length === 2) { const off = st.pool.filter((c) => !c.land && !E.fits(c, top2));
        if (KEEP && (!keeper || E.fits(keeper, top2))) { keeper = off.filter((c) => c.ps >= 5 && c.colors.length < 3).sort((a, b) => b.ps - a.ps)[0] || null; X = keeper ? keeper.colors.filter((x) => !top2.includes(x)) : []; }
        st.bench = new Set(off.filter((c) => c !== keeper).map((c) => c.id)); } }
  }
  if (had) { const n = Math.max(...X.map((x) => st.pool.filter((c) => fx(c, x)).length)); if (n >= 2) R.endSrc2++; if (n >= 1) R.endSrc1++; if (fed) R.fedDrafts++; }
}
const pct = (a, b) => (b ? (100 * a / b).toFixed(1) + "%" : "-");
console.log(`drafts ${R.drafts}, kept a card outside the two colors in ${R.kept} (first at pick ${(R.pickSum / (R.kept || 1)).toFixed(1)}); offers while it was kept ${R.offers}`);
console.log(`  offers with a way to make its color ${pct(R.src, R.offers)}, with a card of its color ${pct(R.col, R.offers)}, either ${pct(R.either, R.offers)}, both ${pct(R.both, R.offers)}; cards of its color per offer ${(R.colCards / (R.offers || 1)).toFixed(2)}`);
console.log(`  nonland cards on those offers outside the two colors and the kept one ${pct(R.out, R.nonland)}; the picker took a source ${pct(R.tookSrc, R.offers)}, a card of the color ${pct(R.tookCol, R.offers)}`);
console.log(`  drafts ending with 1+ source ${pct(R.endSrc1, R.kept)}, 2+ ${pct(R.endSrc2, R.kept)}; all offers from pick 4: nonland cards outside the deck's colors ${pct(R.allOut, R.allNon)}`);
if (process.env.SIG) fs.writeFileSync(process.env.SIG, sig.join("\n"));
