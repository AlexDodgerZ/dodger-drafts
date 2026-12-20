// Replay a note Alex filed on the site against today's engine.
//
//   node tools/replay_note.mjs "<log string>" PICK [--why "Card A; Card B; Card C"] [--n 60] [--cfg overrides.json] [--theme TAG]
//
// The log gives the pool as it stood (use the log whose number of picks is one less than the note's pick; PICK is the
// note's pick, 1-based, and only the first PICK-1 picks of the log are used). The tool then
//   --why   builds a bundle of the named cards and prints what "Why this?" would say for each against that pool, and
//   --n     deals N offers from that pool on N seeds and counts what the note complained about: how many bundles are all
//           one theme (--theme TAG counts cards that supply or ask for TAG; without it the pool's main thread is used),
//           which colors the offered cards are, and how many bundles reach outside the pool's two main colors.
// One replay shows an offer; sixty show whether the complaint would come back.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const E = await import(path.join(root, "engine/engine.js"));
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf("--" + k); return i >= 0 ? args[i + 1] : d; };
const log = args[0], notePick = +args[1], N = +opt("n", 60), whyNames = opt("why", ""), themeArg = opt("theme", "");
const cfgOver = opt("cfg", "") ? JSON.parse(fs.readFileSync(opt("cfg"), "utf8")) : {};
if (!log || !notePick) { console.error('usage: replay_note.mjs "<log>" PICK [--why "A; B; C"] [--n 60] [--cfg file] [--theme TAG]'); process.exit(2); }
const cards = E.prepareCards(JSON.parse(fs.readFileSync(path.join(root, "data/cards.json"), "utf8")));
const byId = (id) => cards.find((c) => c.id.startsWith(id)) || (/_\d+$/.test(id) ? ((b) => b && E.duplicateOf(b))(cards.find((c) => c.id.startsWith(id.replace(/_\d+$/, "")))) : undefined), byName = (n) => cards.find((c) => c.name === n) || cards.find((c) => c.name.split(" // ")[0] === n);
const parts = log.replace(/`/g, "").split("~"), seed = +parts[0].split(".")[1];
const pool = [], poolBefore = [];
// Since 18 Dec 2026 the sideboard steers offers. What was benched when the flagged offer was dealt is on that pick (".b.<ids>")
// if it was taken later, or in the "B" part if it was still on the table when the note was written.
const pickParts = parts.slice(1).filter((p) => !/^[SB]/.test(p)), tableB = parts.find((p) => p.startsWith("B"));
const benchIds = pickParts[notePick - 1] && pickParts[notePick - 1].split(".").includes("b") ? pickParts[notePick - 1].split(".").slice(pickParts[notePick - 1].split(".").indexOf("b") + 1)
  : pickParts.length === notePick - 1 && tableB ? tableB.split(".").slice(1) : [];
pickParts.slice(0, notePick - 1).forEach((p, n, all) => {
  const [head, ...ids] = p.split("."), chosen = +head[0];
  if (n === all.length - 1) poolBefore.push(...pool);
  for (const id of ids.slice(chosen * 3, chosen * 3 + 3)) { const c = byId(id); if (c) pool.push(c); else console.log("  (a logged card is no longer in the pool: " + id + ")"); }
});
const bench = new Set(benchIds.map((id) => (byId(id) || {}).id).filter(Boolean)), deck = bench.size ? pool.filter((c) => !bench.has(c.id)) : pool;
if (bench.size) console.log("In the sideboard when this offer was dealt (not steering it; colors and thread below are the main deck's): " + pool.filter((c) => bench.has(c.id)).map((c) => c.name).join("; "));
const p = E.profile(deck);
console.log(`Seed ${seed}, pool before pick ${notePick}: ${pool.length} cards, colors ${p.top.join("")} (active ${p.active.join("")}; value by color ${Object.entries(p.color).filter(([, v]) => v).map(([k, v]) => k + " " + v.toFixed(0)).join(", ")})`);
console.log("  " + pool.map((c) => `${c.name} [${c.colors.join("") || "C"}]`).join("; "));
const fresh = (s) => { const st = E.createDraft(cards, s, cfgOver); st.pool = pool.slice(); st.bench = new Set(bench); st.pick = notePick - 1; st.seen = new Set(pool.map((c) => c.id)); if (poolBefore.length) st.threadsSeen = new Set(E.threads(poolBefore)); return st; };
const main = themeArg || E.mainThread(deck);
console.log("  main thread: " + (main ? `${main} (${E.tagWords(main)})` : "none"));
if (whyNames) {
  const st = fresh(seed); E.nextOffer(st);
  const bc = whyNames.split(/;\s*/).map(byName).filter(Boolean);
  const offer = { pick: notePick - 1, bundles: [{ cards: bc, style: "toolkit", kind: "plain" }], why: { threads: [], nods: [] } };
  const ex = E.explainOffer(st, offer);
  console.log("\nWhy this? for " + bc.map((c) => c.name).join(", "));
  for (const c of ex.bundles[0].cards) console.log(" - " + c.name + "\n     " + JSON.stringify(c).slice(0, 1400));
}
if (N > 0) {
  const inTheme = (c) => main && (E.contributes(c, main) || c.requires.includes(main));
  let bundles = 0, allTheme = 0, twoTheme = 0, oneTheme = 0, offersAllThree = 0, offersWithFull = 0, off = 0, offBundles = 0, cardsN = 0, colN = {};
  const styles = {};
  for (let s = 1; s <= N; s++) {
    const st = fresh(seed * 131 + s), o = E.nextOffer(st); let full = 0;
    for (const b of o.bundles) {
      bundles++; styles[b.style] = (styles[b.style] || 0) + 1;
      const k = b.cards.filter(inTheme).length; if (k === 3) { allTheme++; full++; } else if (k === 2) twoTheme++; else if (k === 1) oneTheme++;
      let reach = false;
      for (const c of b.cards) { if (c.land) continue; cardsN++; for (const col of c.colors) colN[col] = (colN[col] || 0) + 1; if (c.colors.length && !c.colors.every((x) => p.top.includes(x))) { off++; reach = true; } }
      if (reach) offBundles++;
    }
    if (full) offersWithFull++; if (full === 3) offersAllThree++;
  }
  console.log(`\n${N} offers from this pool:`);
  console.log(`  bundles by style: ${Object.entries(styles).map(([k, v]) => k + " " + v).join(", ")}`);
  if (main) console.log(`  bundles with three / two / one card of the thread "${main}": ${allTheme} / ${twoTheme} / ${oneTheme} of ${bundles}; offers holding a three-card bundle of it: ${offersWithFull} of ${N}`);
  console.log(`  nonland cards outside the pool's two main colors (${p.top.join("")}): ${off} of ${cardsN} (${(100 * off / cardsN).toFixed(0)}%); bundles holding one: ${offBundles} of ${bundles}; cards by color: ${Object.entries(colN).map(([k, v]) => k + " " + v).join(", ")}`);
}
