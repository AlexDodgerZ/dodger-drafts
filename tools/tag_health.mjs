// Health report for the tag vocabulary: who supplies each tag, who needs it, and what looks wrong.
// Usage: node tools/tag_health.mjs [OUT.md]      (default: prints a summary and writes data/tag-health.md)
import fs from "node:fs";
import { prepareCards, contributes, DEFAULT_CONFIG, PARENTS } from "../engine/engine.js";
const root = new URL("..", import.meta.url).pathname;
const out = process.argv[2] || root + "data/tag-health.md";
const vocab = JSON.parse(fs.readFileSync(root + "data/tags-v1.json", "utf8"));
const raw = JSON.parse(fs.readFileSync(root + "data/cards.json", "utf8"));
const all = prepareCards(raw);
const cards = all.filter((c) => !c.land);
const N = cards.length;
const COLORS = ["W", "U", "B", "R", "G"];
// Roles and tags the engine uses directly for deck-building jobs (see profile / needWeight in engine.js).
const JOBS = new Set(["removal", "fixing", "ramp", "card-advantage", "burn", "cheap-creature", "evasion"]);
const isCount = {}, needCount = {}, gapCount = {};
for (const c of cards) {
  for (const t of new Set([...c.enables, ...c.roles])) (isCount[t] ||= []).push(c);
  for (const t of c.requires) { (needCount[t] ||= []).push(c); if (c.ps > c.pu) gapCount[t] = (gapCount[t] || 0) + 1; }
}
const sources = (t) => (/^(tribe-|card:|has:)/.test(t) ? all : cards).filter((c) => contributes(c, t)); // lands count for subtype and exact needs
const perColor = (list) => COLORS.map((k) => list.filter((c) => c.colors.includes(k)).length);
const children = (t) => Object.entries(PARENTS).filter(([, p]) => p === t).map(([c]) => c);
const L = ["# Tag health", "", `${N} nonland cards. Sources = cards that satisfy a need for the tag (as the engine counts them). Payoffs = cards that need it.`, ""];
const sec = (title, lines) => { L.push(`## ${title}`, "", ...(lines.length ? lines : ["- none"]), ""); };

// 1. Needs: every need must have sources, in every color where its payoffs live.
const needRows = [], starved = [], dead = [];
for (const [t, pay] of Object.entries(needCount).sort((a, b) => b[1].length - a[1].length)) {
  const src = sources(t);
  const structured = /^(card:|has:)/.test(t);
  const pc = perColor(src);
  if (!structured && !t.startsWith("tribe-") && !t.startsWith("devotion-")) needRows.push(`| \`${t}\` | ${pay.length} | ${gapCount[t] || 0} | ${src.length} | ${pc.join(" / ")} |`);
  if (src.length === 0) dead.push(`- \`${t}\`: needed by ${pay.slice(0, 4).map((c) => c.name).join("; ")}${pay.length > 4 ? ` (+${pay.length - 4})` : ""}, no card in the pool satisfies it`);
  else if (!structured && src.length < (t.startsWith("tribe-") ? 8 : 15) && (gapCount[t] || 0) > 0) starved.push(`- \`${t}\`: ${src.length} sources for ${pay.length} payoffs (${gapCount[t]} with a score gap): ${pay.slice(0, 3).map((c) => c.name).join("; ")}`);
}
sec("Needs with no source at all (the payoff can never be supported)", dead);
sec("Needs with too few sources to draft around (under 15, or under 8 for a creature type)", starved);

// 2. Is-tags: does the engine use each one?
const likes = new Set(Object.keys(DEFAULT_CONFIG.likeWithLike));
// A tag can also be asked for inside a joined need (has:creature+deathtouch): count the cards asking through one.
const hasCount = {};
for (const [t, pay] of Object.entries(needCount)) if (t.startsWith("has:")) for (const term of t.slice(4).split("+")) for (const alt of term.replace(/^not:/, "").split("|")) hasCount[alt] = (hasCount[alt] || 0) + pay.length;
const unused = [], broad = [], tiny = [];
for (const [t, list] of Object.entries(isCount).sort((a, b) => b[1].length - a[1].length)) {
  const uses = [needCount[t] ? `needed by ${needCount[t].length}` : "", hasCount[t] ? `asked for in joined needs by ${hasCount[t]}` : "", likes.has(t) ? "like-with-like" : "", JOBS.has(t) ? "deck job" : "", PARENTS[t] ? `child of ${PARENTS[t]}` : "", children(t).length ? "parent" : ""].filter(Boolean);
  if (!uses.length) unused.push(`- \`${t}\` (${list.length} cards): nothing needs it and the engine doesn't group or count it`);
  if (list.length > N * 0.25) broad.push(`- \`${t}\`: ${list.length} cards (${(100 * list.length / N).toFixed(0)}% of the pool)`);
  if (list.length < 10 && !/^(wincon)$/.test(t)) tiny.push(`- \`${t}\`: ${list.length} cards`);
}
sec("Is-tags and roles the engine has no use for yet (find them a use, or drop them)", unused);
sec("Very broad is-tags (over a quarter of the pool; fine as support, weak as a theme)", broad);
sec("Very small is-tags (under 10 cards)", tiny);

// 3. Near-duplicates: two tags carried by almost the same cards.
const names = Object.keys(isCount).filter((t) => isCount[t].length >= 20 && !PARENTS[t] && !children(t).length);
const sets = Object.fromEntries(names.map((t) => [t, new Set(isCount[t].map((c) => c.id))]));
const dup = [];
for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) {
  const a = sets[names[i]], b = sets[names[j]];
  let inter = 0; for (const x of a) if (b.has(x)) inter++;
  const jac = inter / (a.size + b.size - inter);
  if (jac >= 0.7) dup.push(`- \`${names[i]}\` and \`${names[j]}\`: ${(100 * jac).toFixed(0)}% the same cards`);
}
sec("Possible duplicate tags", dup);

// 4. Waiting proposals.
const prop = {}, parked = {};
for (const c of raw) { for (const t of c.proposed || []) (prop[t] ||= []).push(c.name); if (c.psProposed) for (const t of c.proposed || ["?"]) (parked[t] ||= []).push(c.name); }
sec("Annotator proposals not in the vocabulary (count, samples)", Object.entries(prop).sort((a, b) => b[1].length - a[1].length).map(([t, v]) => `- \`${t}\` × ${v.length}${parked[t] ? ` (${parked[t].length} with a score gap waiting on it)` : ""}: ${v.slice(0, 4).join("; ")}`));
sec("Tags in the vocabulary that no card carries or needs", [...new Set([...Object.keys(vocab.is), ...Object.keys(vocab.needs)])].filter((t) => !isCount[t] && !needCount[t] && !["lands"].includes(t)).map((t) => `- \`${t}\``));

L.push("## All plain needs", "", "| Need | Payoffs | With a gap | Sources | Sources by color (W / U / B / R / G) |", "| --- | --- | --- | --- | --- |", ...needRows, "");
fs.writeFileSync(out, L.join("\n"));
console.log(`tag health -> ${out.replace(root, "")}: ${dead.length} needs with no source, ${starved.length} starved needs, ${unused.length} unused is-tags, ${dup.length} possible duplicates, ${Object.keys(prop).length} open proposals`);
