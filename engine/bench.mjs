import fs from "node:fs";
// Usage: node engine/bench.mjs [scale=1]   (offer speed; scale replicates the card list)
const [enginePath, scale] = ["./engine.js", +(process.argv[2] || 1)];
const { prepareCards, createDraft, nextOffer, pickBundle, isDone, bundleValue } = await import(enginePath);
const base = JSON.parse(fs.readFileSync(new URL("../data/cards.json", import.meta.url)));
let raw = [];
for (let k = 0; k < scale; k++) raw.push(...base.map((c) => ({ ...c, id: c.id + "#" + k })));
const cards = prepareCards(raw);
const t0 = Date.now(); let offers = 0, first = 0;
for (let d = 0; d < 10; d++) {
  const st = createDraft(cards, 4000 + d);
  while (!isDone(st)) {
    const a = Date.now(); const o = nextOffer(st); if (offers === 0) first = Date.now() - a; offers++;
    const v = o.bundles.map((b) => bundleValue(b, st.pool, st.pick)); pickBundle(st, v.indexOf(Math.max(...v)));
  }
}
console.log(`${cards.length} cards: ${((Date.now() - t0) / offers).toFixed(1)} ms per offer on average (first offer incl. index build: ${first} ms), ${offers} offers`);
