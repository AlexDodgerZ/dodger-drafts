// Pairing audit: is what the engine pairs a card with really what a player would look for?
// For a sample of cards that look for something, the sheet shows each want and two cards the engine says supply it.
// Auditors (agents reading the card text, each alone) judge every pair and say what the card's tags miss.
//
//   node tools/pair_audit.mjs sheet RUN [OWN=50] [SHARED=20] [AUDITORS=3] [--cards PREV]   -> data/audit/RUN/sheet-A1.md ... (+ key.json)
//   node tools/pair_audit.mjs compare RUN [--against PREV]                                 -> data/audit/RUN/compare.md
//
// Measuring a change (since cycle 007). Two audits of different cards differ by about four points from the draw alone, so
// "before" and "after" on fresh samples cannot show a fix worth three. Instead: every other card of an audit is held out.
// compare.md lists verdicts in detail only for the other half (the half you read and fix from) and gives the held-out half
// as numbers only. After the fixes, `sheet RUNb --cards RUN` puts the same cards on new sheets with what the engine brings
// for them now, and `compare RUNb --against RUN` reports the held-out half before and after. Do not open the auditors'
// answer files for held-out cards: a rule written to fix a card you saw teaches the sample, not the engine.
//
// Answers go in data/audit/RUN/A1.txt:   P012a | Y | reason     (one line per pair: Y yes, W weak, N no)
//                                        C012 | wrong: tag, tag or - | missing: plain words or -
import fs from "node:fs";
import { prepareCards, contributes, fits, rng, supplyWeight } from "../engine/engine.js";
const root = new URL("..", import.meta.url).pathname;
const argv = process.argv.slice(2);
const flag = (name) => { const i = argv.indexOf(name); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const fromRun = flag("--cards"), against = flag("--against");
const [cmd, run, ...rest] = argv;
const heldOut = (cid) => +cid.slice(1) % 2 === 1; // C001, C003, ...: numbers only, never read in detail
if (!["sheet", "compare"].includes(cmd) || !run) { console.error("usage: pair_audit.mjs sheet RUN [OWN] [SHARED] [AUDITORS] | compare RUN"); process.exit(2); }
const dir = root + "data/audit/" + run + "/";
fs.mkdirSync(dir, { recursive: true });
const GENERIC = new Set(["creatures", "lands", "ramp", "card-draw", "burn", "legendary", "multicolor", "big-creatures"]);

// A fixed number in (0, 1) for a string (FNV-1a).
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) + 0.5) / 4294967296; }

if (cmd === "sheet") {
  const OWN = +(rest[0] || 50), SHARED = +(rest[1] || 20), K = +(rest[2] || 3);
  const cards = prepareCards(JSON.parse(fs.readFileSync(root + "data/cards.json", "utf8"))).filter((c) => !c.copyOf && !c.land);
  const V = JSON.parse(fs.readFileSync(root + "data/tags-v1.json", "utf8"));
  const r = rng(run.split("").reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7) >>> 0);
  const pick = (l) => l[Math.floor(r() * l.length)];
  const wantsOf = (c) => c.requires.filter((t) => !GENERIC.has(t) && !t.startsWith("devotion-"));
  const pool = cards.filter((c) => wantsOf(c).length && c.pu >= 2);
  // Stratify by tag so rare wants are seen too: draw a tag (weight sqrt of its cards), then a card that has it.
  const byTag = {};
  const kind = (t) => (t.startsWith("tribe-") ? "tribe-*" : t.startsWith("card:") ? "card:*" : t.startsWith("has:") ? "has:*" : t);
  for (const c of pool) for (const t of wantsOf(c)) (byTag[kind(t)] ||= []).push(c);
  const tags = Object.keys(byTag), tw = tags.map((t) => Math.sqrt(byTag[t].length));
  const total = tw.reduce((a, b) => a + b, 0);
  const drawTag = () => { let x = r() * total; for (let i = 0; i < tags.length; i++) { x -= tw[i]; if (x <= 0) return tags[i]; } return tags[tags.length - 1]; };
  const chosen = new Map();
  if (fromRun) {
    // The same cards as an earlier audit, in the same order (so the same auditors and the same held-out half), with
    // whatever each card looks for now and suppliers drawn afresh.
    const prev = JSON.parse(fs.readFileSync(root + "data/audit/" + fromRun + "/key.json", "utf8"));
    const byName = new Map(cards.map((c) => [c.name, c]));
    for (const k of Object.values(prev.cards)) { const c = byName.get(k.card); const p0 = Object.values(k.pairs)[0]; if (c) chosen.set(c.id, { c, lead: k.lead ?? (p0 ? kind(p0.tag) : null), was: k.wants }); } // the same lead want as before, so the same pairs unless the engine changed them
  }
  while (!fromRun && chosen.size < SHARED + OWN * K) { const t = drawTag(); const c = pick(byTag[t]); if (!chosen.has(c.id)) chosen.set(c.id, { c, lead: t }); }
  const sup = new Map();
  const suppliers = (t) => { if (!sup.has(t)) sup.set(t, cards.filter((x) => x.pu >= 2 && contributes(x, t))); return sup.get(t); };
  const W = { common: 1, uncommon: 0.75, rare: 0.3, mythic: 0.13 };
  const face = (c) => `**${c.name}** ${c.cost || ""} — ${c.type}${c.pt && c.pt[0] != null ? " " + c.pt.join("/") : ""}\n> ${(c.text || "").replace(/\n/g, "\n> ")}`;
  const key = {}, blocks = [];
  let n = 0;
  for (const { c, lead } of chosen.values()) {
    n++;
    const id = String(n).padStart(3, "0");
    // The tag the card was drawn for, then up to two more of its wants.
    const ws = wantsOf(c);
    const first = ws.find((t) => kind(t) === lead);
    // Which wants, and which suppliers for each, are fixed by the card and not by the run (cycle 010: with a fresh draw
    // each time, 6 of 298 held-out pairs were the same before and after, and the measure moved nine points on an engine
    // that had changed for under one card of the sample). A stable draw changes a pair only when the engine does.
    const rest = ws.filter((t) => t !== first).sort((a, b) => hash(c.id + "|" + a) - hash(c.id + "|" + b));
    const list = first ? [first, ...rest.slice(0, 2)] : rest.slice(0, 3); // a lead want the engine has since dropped gives its place to the next
    let out = `### C${id}\n${face(c)}\n\nThe engine says it looks for: ${ws.length ? ws.map((t) => "`" + t + "`").join(", ") : "nothing"}\n`;
    key["C" + id] = { card: c.name, lead, wants: ws, pairs: {} };
    list.forEach((t, i) => {
      // Two suppliers the way an offer would find them: the card's own colors first, commoner cards more often.
      const all = suppliers(t).filter((x) => x.id !== c.id);
      const near = all.filter((x) => t.startsWith("card:") || !c.colors.length || !x.colors.length || x.colors.some((y) => c.colors.includes(y)));
      const from = near.length >= 2 ? near : all;
      // Weighted without replacement, stable: each supplier's key is u^(1/w) with u fixed by (card, tag, supplier); the two
      // largest keys win. Commoner cards more often, light suppliers as rarely as the offers bring them.
      const got = from.map((x) => [x, Math.pow(hash(c.id + "|" + t + "|" + x.id), 1 / Math.max(1e-6, (W[x.rarity] ?? 1) * supplyWeight(x, t)))]).sort((a, b) => b[1] - a[1]).slice(0, 2).map((x) => x[0]);
      got.forEach((x, j) => {
        const pid = "P" + id + "abcdef"[i * 2 + j];
        key["C" + id].pairs[pid] = { tag: t, supplier: x.name };
        out += `\n**${pid}** — for \`${t}\` the engine would bring:\n${face(x)}\n`;
      });
      if (!got.length) out += `\n(no card in the pool supplies \`${t}\`)\n`;
    });
    blocks.push(out);
  }
  const defs = Object.entries({ ...V.is, ...V.needs }).map(([t, d]) => `- \`${t}\`: ${d}`).join("\n");
  const head = (a) => `# Pairing audit ${run}, auditor ${a}\n\nRead docs/audit-brief.md first. Write your answers to data/audit/${run}/${a}.txt.\n\n## What the tags mean\n${defs}\n- \`tribe-x\`: creatures of that type (changelings and makers of such tokens count). \`has:...\`: any card matching every condition. \`card:Name\`: that card.\n\n## Cards\n\n`;
  for (let a = 1; a <= K; a++) {
    const mine = [...blocks.slice(0, SHARED), ...blocks.slice(SHARED + (a - 1) * OWN, SHARED + a * OWN)];
    fs.writeFileSync(dir + `sheet-A${a}.md`, head("A" + a) + mine.join("\n---\n\n"));
  }
  fs.writeFileSync(dir + "key.json", JSON.stringify({ shared: SHARED, own: OWN, auditors: K, cards: key }, null, 1));
  if (fromRun) {
    // With a stable draw most pairs are the same as in the earlier audit and keep their verdict. One auditor needs only the
    // cards with a pair that changed: sheet-changed.md (its answers go to A1.txt as usual).
    const prev = JSON.parse(fs.readFileSync(root + "data/audit/" + fromRun + "/key.json", "utf8")).cards, old = new Set();
    for (const k of Object.values(prev)) for (const p of Object.values(k.pairs)) old.add(k.card + "|" + p.tag + "|" + p.supplier);
    const changed = Object.entries(key).filter(([, k]) => Object.values(k.pairs).some((p) => !old.has(k.card + "|" + p.tag + "|" + p.supplier))).map(([cid]) => cid);
    const ids = Object.keys(key);
    fs.writeFileSync(dir + "sheet-changed.md", head("A1") + changed.map((cid) => blocks[ids.indexOf(cid)]).join("\n---\n\n"));
    console.log(`${changed.length} cards have a pair that changed since ${fromRun} -> ${dir}sheet-changed.md`);
  }
  console.log(`${chosen.size} cards, ${Object.values(key).reduce((a, k) => a + Object.keys(k.pairs).length, 0)} pairs -> ${dir}sheet-A1..A${K}.md`);
}

// One audit's verdicts: per pair, the verdict most auditors gave (the harsher one on a tie), so a card three auditors saw
// counts once, like every other card.
function readRun(name) {
  const d = root + "data/audit/" + name + "/";
  const key = JSON.parse(fs.readFileSync(d + "key.json", "utf8"));
  const files = fs.readdirSync(d).filter((f) => /^A\d+\.txt$/.test(f));
  const pairs = {}, cardNotes = {};
  for (const f of files) for (const l of fs.readFileSync(d + f, "utf8").split("\n")) {
    const p = l.split(" | ").map((x) => x.trim());
    if (/^P\d+[a-f]$/.test(p[0]) && /^[YWN]$/i.test(p[1] || "")) (pairs[p[0]] ||= []).push({ a: f.slice(0, -4), v: p[1].toUpperCase(), why: p[2] || "" });
    else if (/^C\d+$/.test(p[0])) (cardNotes[p[0]] ||= []).push({ a: f.slice(0, -4), wrong: (p[1] || "").replace(/^wrong:\s*/i, ""), missing: (p[2] || "").replace(/^missing:\s*/i, "") });
  }
  const verdict = (vs) => { const n = { Y: 0, W: 0, N: 0 }; for (const v of vs) n[v.v]++; return ["N", "W", "Y"].sort((a, b) => n[b] - n[a] || "NWY".indexOf(a) - "NWY".indexOf(b))[0]; };
  const tally = (keep) => {
    const t = { Y: 0, W: 0, N: 0, cards: 0, wrong: 0 };
    for (const [cid, k] of Object.entries(key.cards)) {
      if (!keep(cid)) continue;
      t.cards++;
      if ((cardNotes[cid] || []).some((x) => x.wrong && x.wrong !== "-")) t.wrong++;
      for (const pid of Object.keys(k.pairs)) if (pairs[pid]) t[verdict(pairs[pid])]++;
    }
    return t;
  };
  return { key, files, pairs, cardNotes, verdict, tally };
}
const pctLine = (t) => { const n = t.Y + t.W + t.N; return `${(100 * t.Y / n).toFixed(1)}% yes, ${(100 * t.W / n).toFixed(1)}% weak, ${(100 * t.N / n).toFixed(1)}% no (${n} pairs on ${t.cards} cards; ${t.wrong} cards with a want called wrong)`; };

if (cmd === "compare") {
  const R = readRun(run);
  const { key, files, pairs, cardNotes } = R;
  const kind = (t) => (t.startsWith("tribe-") ? "tribe-*" : t.startsWith("card:") ? "card:*" : t.startsWith("has:") ? "has:*" : t);
  const all = R.tally(() => true), dev = R.tally((c) => !heldOut(c)), held = R.tally(heldOut);
  let out = `# Pairing audit ${run}\n\n${files.length} auditors. Per pair (a pair several auditors judged counts once):\n\n- all cards: **${pctLine(all)}**\n- the half read in detail below: ${pctLine(dev)}\n- the held-out half (numbers only; the measure of change): ${pctLine(held)}\n`;
  if (against) {
    const P = readRun(against);
    // A pair that is the same in both audits keeps its earlier verdicts, so only what the engine changed can move the number.
    const prevBy = new Map(); let same = 0, total = 0;
    for (const [cid, k] of Object.entries(P.key.cards)) for (const [pid, pr] of Object.entries(k.pairs)) prevBy.set(k.card + "|" + pr.tag + "|" + pr.supplier, P.pairs[pid]);
    for (const [cid, k] of Object.entries(key.cards)) for (const [pid, pr] of Object.entries(k.pairs)) { if (heldOut(cid)) total++; const old = prevBy.get(k.card + "|" + pr.tag + "|" + pr.supplier); if (old) { pairs[pid] = old; if (heldOut(cid)) same++; } }
    out += `\n## Held-out cards, before and after\n\nThe same cards in ${against} and ${run}, with what the engine brought for them each time. ${same} of ${total} held-out pairs are the same in both and keep their earlier verdict.\n\n- before (${against}): ${pctLine(P.tally(heldOut))}\n- after (${run}): ${pctLine(R.tally(heldOut))}\n`;
  }
  // Everything below is the read half only.
  const byTag = {}, bad = [];
  let agreeN = 0, agree = 0;
  for (const [cid, k] of Object.entries(key.cards)) for (const [pid, pr] of Object.entries(k.pairs)) {
    const vs = pairs[pid] || [];
    if (!vs.length) continue;
    if (vs.length >= 2) { agreeN++; if (vs.every((v) => v.v === vs[0].v)) agree++; }
    if (heldOut(cid)) continue;
    (byTag[kind(pr.tag)] ||= { Y: 0, W: 0, N: 0 })[R.verdict(vs)]++;
    if (vs.some((v) => v.v === "N")) bad.push(`- \`${pr.tag}\`: **${k.card}** with **${pr.supplier}** — ${vs.map((v) => `${v.a} ${v.v}: ${v.why}`).join(" / ")}`);
  }
  out += `\nPairs two or more auditors judged: ${agreeN}, same verdict on ${agree} (${(100 * agree / Math.max(1, agreeN)).toFixed(0)}%).\n\n## By tag, read half (worst first)\n\ntag | pairs | yes | weak | no\n--- | --- | --- | --- | ---\n`;
  for (const [t, v] of Object.entries(byTag).sort((a, b) => (a[1].Y / (a[1].Y + a[1].W + a[1].N)) - (b[1].Y / (b[1].Y + b[1].W + b[1].N)))) { const s = v.Y + v.W + v.N; out += `${t} | ${s} | ${Math.round(100 * v.Y / s)}% | ${Math.round(100 * v.W / s)}% | ${Math.round(100 * v.N / s)}%\n`; }
  out += `\n## Pairs an auditor said no to (read half)\n\n${bad.join("\n")}\n\n## Wants an auditor called wrong (read half)\n\n`;
  for (const [cid, ns] of Object.entries(cardNotes)) if (!heldOut(cid)) for (const x of ns) if (x.wrong && x.wrong !== "-") out += `- **${key.cards[cid]?.card}** (has ${key.cards[cid]?.wants.join(", ")}): ${x.a} says wrong: ${x.wrong}\n`;
  out += `\n## What auditors say is missing (read half)\n\n`;
  for (const [cid, ns] of Object.entries(cardNotes)) if (!heldOut(cid)) for (const x of ns) if (x.missing && x.missing !== "-") out += `- **${key.cards[cid]?.card}** (has ${key.cards[cid]?.wants.join(", ")}): ${x.a}: ${x.missing}\n`;
  fs.writeFileSync(dir + "compare.md", out);
  const sh = (t) => { const n = t.Y + t.W + t.N; return { pairs: n, yes: t.Y / n, weak: t.W / n, no: t.N / n, cards: t.cards, wrongCards: t.wrong }; };
  fs.writeFileSync(dir + "summary.json", JSON.stringify({ all: sh(all), read: sh(dev), heldOut: sh(held), agreePairs: agreeN, agree: agree / Math.max(1, agreeN) }));
  console.log(out.split("\n").slice(0, 12).join("\n"));
}
