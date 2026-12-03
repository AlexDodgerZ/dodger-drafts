import fs from "node:fs";
import { createDraft, nextOffer, pickBundle, isDone, profile, effValue, fits, bundleValue, prepareCards } from "./engine.js";
const cards = prepareCards(JSON.parse(fs.readFileSync(process.argv[2] || "data/cards.json", "utf8")));
const score = (b, pool, pick) => bundleValue(b, pool, pick);
const win = {}, seen = {}, lop = {}, phaseLop = {};
let cheapOffered = 0, offersLate = 0;
for (let d = 0; d < 150; d++) {
  const st = createDraft(cards, 77000 + d);
  while (!isDone(st)) {
    const o = nextOffer(st);
    const v = o.bundles.map((b) => score(b, st.pool, st.pick));
    const mx = Math.max(...v); const e = v.map((x) => Math.exp((x - mx) / 4)); const s = e.reduce((a, b) => a + b);
    const best = v.indexOf(mx); const share = e[best] / s;
    const ph = st.pick < 3 ? "1-3" : st.pick < 6 ? "4-6" : st.pick < 9 ? "7-9" : "10-12";
    phaseLop[ph] ??= [0, 0]; phaseLop[ph][1]++; if (share > 0.6) phaseLop[ph][0]++;
    for (const b of o.bundles) { const k = b.kind + "/" + b.style; seen[k] = (seen[k] || 0) + 1; }
    const k = o.bundles[best].kind + "/" + o.bundles[best].style; win[k] = (win[k] || 0) + 1;
    if (share > 0.6) lop[k] = (lop[k] || 0) + 1;
    if (st.pick >= 3) { offersLate++; cheapOffered += o.bundles.flatMap((b) => b.cards).filter((c) => c.creature && c.cmc <= 2 && fits(c, profile(st.pool).top)).length; }
    pickBundle(st, best);
  }
}
console.log("lopsided by phase:", Object.entries(phaseLop).map(([k, [a, n]]) => `${k}: ${(100 * a / n).toFixed(0)}%`).join("  "));
console.log("kind/style        offered   best-rate   lopsided-wins");
for (const k of Object.keys(seen).sort()) console.log(k.padEnd(18), String(seen[k]).padStart(7), ((100 * (win[k] || 0)) / seen[k]).toFixed(0).padStart(9) + "%", String(lop[k] || 0).padStart(10));
console.log("on-plan 2-drop creatures offered per offer (picks 4+):", (cheapOffered / offersLate).toFixed(2));
