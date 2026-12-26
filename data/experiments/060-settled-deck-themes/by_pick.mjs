// By pick: bundles a two-color deck cannot cast (2+ or all 3 nonland cards outside its two colors), and how settled the deck is.
import fs from "fs";
const E = await import(process.env.ENG || new URL("../../../engine/engine.js", import.meta.url).href);
const ovr = process.env.OVR ? JSON.parse(process.env.OVR) : {};
const cfg = { ...E.DEFAULT_CONFIG, ...ovr };
const cards = E.prepareCards(JSON.parse(fs.readFileSync(process.env.CARDS || new URL("../../cards.json", import.meta.url).pathname, "utf8")), cfg);
const N = +process.argv[2] || 100, T = +(process.env.SETTLED || 0.8);
const by = {}; const kinds = {};
for (let d = 0; d < N; d++) { const st = E.createDraft(cards, 7000 + d, ovr, new Set());
  while (!E.isDone(st)) { const pool = st.pool, p = E.profile(pool, cfg), top = p.top; const offer = E.nextOffer(st);
    const non = pool.filter((c) => !c.land), share = non.length ? non.filter((c) => E.fits(c, top)).length / non.length : 0;
    const t3 = E.realThird(p, cfg), ok = t3 ? [...top, t3] : top;
    const settled = top.length === 2 && share >= T; const B = (by[st.pick + 1] ||= { offers: 0, settled: 0, b2: 0, b3: 0, s2: 0, s3: 0, sOffers2: 0, share: 0 });
    B.offers++; B.share += share; if (settled) B.settled++; let any2 = false;
    for (const b of offer.bundles) { const out = b.cards.filter((c) => !c.land && !E.fits(c, ok)).length, nl = b.cards.filter((c) => !c.land).length;
      if (top.length === 2) { if (out >= 2) B.b2++; if (out === nl && nl >= 2) B.b3++; if (settled) { if (out >= 2) { B.s2++; any2 = true; const k = (st.pick + 1) + " " + b.kind + "/" + b.style; kinds[k] = (kinds[k] || 0) + 1; } if (out === nl && nl >= 2) B.s3++; } } }
    if (any2) B.sOffers2++;
    const vals = offer.bundles.map((b) => E.bundleValue(b, pool, st.pick, cfg)); E.pickBundle(st, vals.indexOf(Math.max(...vals))); } }
console.log("pick  avg share in two colors  settled offers  | of settled offers: with a bundle 2+ cards outside  | bundles 2+ outside (settled)  all three outside (settled)");
for (const k of Object.keys(by)) { const B = by[k]; console.log(String(k).padStart(3), (100 * B.share / B.offers).toFixed(0).padStart(8) + "%", (100 * B.settled / B.offers).toFixed(0).padStart(12) + "%", (B.settled ? (100 * B.sOffers2 / B.settled).toFixed(1) : "-").padStart(16) + "%", (B.settled ? (100 * B.s2 / (3 * B.settled)).toFixed(1) : "-").padStart(18) + "%", (B.settled ? (100 * B.s3 / (3 * B.settled)).toFixed(1) : "-").padStart(12) + "%"); }
console.log(Object.entries(kinds).sort().map(([k, v]) => k + ": " + v).join("; "));
