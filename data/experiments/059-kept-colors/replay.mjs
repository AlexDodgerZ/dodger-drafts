// Replay Alex's note (issue 25, seed 454894 pick 10): his main deck as it stood, sixty fresh offers.
import fs from "fs";
const E = await import(process.env.ENG || new URL("../../../engine/engine.js", import.meta.url).href);
const ovr = process.env.OVR ? JSON.parse(process.env.OVR) : {};
const cfg = { ...E.DEFAULT_CONFIG, ...ovr };
const cards = E.prepareCards(JSON.parse(fs.readFileSync(process.env.CARDS || new URL("../../cards.json", import.meta.url).pathname, "utf8")), cfg);
const log = fs.readFileSync(new URL("./alex-seed-454894.log.txt", import.meta.url).pathname, "utf8").trim();
const parts = log.split("~"); const seed = +parts[0].split(".")[1];
const find = (id) => cards.find((c) => c.id.startsWith(id));
const pool = [], seen = new Set(); let bench = [];
for (const p of parts.slice(1)) {
  if (p.startsWith("B")) { bench = p.split(".").slice(1).map(find).filter(Boolean); continue; }
  if (p.startsWith("S")) continue;
  const [head, ...ids] = p.split("."); const bi = ids.indexOf("b"); if (bi >= 0) ids.splice(bi);
  ids.forEach((id, i) => { const c = find(id); if (!c) { console.log("missing", id); return; } seen.add(c.id); if (Math.floor(i / 3) === +head[0]) pool.push(c); });
}
const benchIds = new Set(bench.map((c) => c.id));
const deck = pool.filter((c) => !benchIds.has(c.id));
const p = E.profile(deck, cfg);
const fx = (c, x) => (c.roles || []).includes("fixing") && (c.fix !== undefined ? c.fix.includes(x) : c.land ? c.colors.includes(x) : !!c.fixAny);
console.log("pool", pool.length, "bench", bench.length, "top", p.top.join(""), "wide", JSON.stringify(p.wide), "offWant", JSON.stringify(p.offWant), "held", JSON.stringify(p.held || null), "realThird", E.realThird(p, cfg));
console.log("main deck:", deck.map((c) => c.name + "[" + c.colors.join("") + "]").join("; "));
const N = +process.argv[2] || 60, X = "G"; let src = 0, col = 0, both = 0, any = 0; const shown = [];
for (let i = 0; i < N; i++) {
  const st = E.createDraft(cards, 9000 + i, ovr, new Set());
  st.pool = pool.slice(); st.pick = 9; st.bench = new Set(benchIds); st.seen = new Set(seen);
  if (E.seatThreads) try { st.threadsSeen = new Set(E.seatThreads(deck.slice(0, -3), cfg, true)); } catch (e) {}
  const o = E.nextOffer(st); const all = o.bundles.flatMap((b) => b.cards);
  const s = all.some((c) => fx(c, X)), g = all.some((c) => !c.land && c.colors.includes(X) && E.fits(c, [...p.top, X]));
  if (s) src++; if (g) col++; if (s && g) both++; if (s || g) any++;
  if (i < 4) shown.push(o.bundles.map((b) => b.cards.map((c) => c.name + (c.land ? "(land " + (c.fix ?? c.colors.join("")) + ")" : "[" + c.colors.join("") + "]")).join(", ")).join("  |  "));
}
console.log(`of ${N} offers: a way to make green ${src}, a green card castable with green added ${col}, both ${both}, either ${any}`);
shown.forEach((s) => console.log("  " + s));
