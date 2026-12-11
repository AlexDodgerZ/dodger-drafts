// Usage: node tools/seat_check.mjs   How often a fired land, removal or third-color seat ends with its card in the bundle,
// by the kind of slot it fired in (150 drafts, random picks). Cycle 014 read 69% and 56% for lands; cycle 015, 99% and 98%.
import fs from "node:fs";
const E = await import("../engine/engine.js");
const cards = E.prepareCards(JSON.parse(fs.readFileSync(new URL("../data/cards.json", import.meta.url), "utf8")));
const S = {};
const add = (k, hit) => { (S[k] ||= [0, 0])[0]++; if (hit) S[k][1]++; };
for (let seed = 1; seed <= 150; seed++) {
  const st = E.createDraft(cards, seed * 7919, {});
  const r = E.rng(seed);
  while (!E.isDone(st)) {
    const o = E.nextOffer(st), w = o.why;
    for (const [name, slot] of [["land", w.landSlot], ["removal", w.remSlot], ["third", w.thirdSlot]]) if (slot >= 0) {
      const tp = w.threads.find((x) => x.slot === slot), b = o.bundles[slot];
      const kind = tp ? (tp.weave ? "woven-slot" : "thread-slot") : "ordinary";
      const got = name === "land" ? b.cards.some((c) => c.land && c.roles.includes("fixing")) : name === "removal" ? b.cards.some((c) => c.roles.includes("removal") && !c.paperRem) : b.cards.some((c) => !c.land && w.third && c.colors.includes(w.third));
      add(name + " " + kind + (tp && tp.weave ? (b.weave ? " (built woven)" : b.kind === "thread" ? " (fell back to full thread)" : " (fell back to ordinary)") : ""), !!got);
    }
    E.pickBundle(st, Math.floor(r() * 3));
  }
}
for (const k of Object.keys(S).sort()) console.log(k.padEnd(60), S[k][0], (100 * S[k][1] / S[k][0]).toFixed(0) + "% seated");
