// Read a text rule's results the way a reviewer should: random cards that have the tag, and near-misses that don't.
// Usage: node tools/rule_sample.mjs TAG "near-miss regex" [N=30] [--need]
//   TAG            an is-tag or role (or, with --need, a need)
//   near-miss regex  words a card with the tag would probably contain, e.g. "untap" or "dies|sacrifice"
import fs from "node:fs";
import { prepareCards, rng } from "../engine/engine.js";
const args = process.argv.slice(2);
const need = args.includes("--need"); if (need) args.splice(args.indexOf("--need"), 1);
const [tag, pattern, nArg] = args;
if (!tag || !pattern) { console.error('usage: rule_sample.mjs TAG "near-miss regex" [N] [--need]'); process.exit(2); }
const N = +(nArg || 30);
const cards = prepareCards(JSON.parse(fs.readFileSync(new URL("../data/cards.json", import.meta.url), "utf8")));
const has = (c) => (need ? c.requires.includes(tag) : c.enables.includes(tag) || c.roles.includes(tag));
const re = new RegExp(pattern, "i");
const hit = cards.filter(has), miss = cards.filter((c) => !has(c) && re.test(c.text || ""));
const r = rng(Date.now() % 1e9);
const sample = (list) => { const a = list.slice(), o = []; while (o.length < N && a.length) o.push(a.splice(Math.floor(r() * a.length), 1)[0]); return o; };
const show = (c) => `- ${c.name} — ${c.type}: ${(c.text || "").replace(/\n/g, " / ").slice(0, 260)}`;
console.log(`${tag}: ${hit.length} cards have it; ${miss.length} cards match /${pattern}/ without it.\n\n## Have the tag (${Math.min(N, hit.length)} at random): is each one right?\n`);
console.log(sample(hit).map(show).join("\n"));
console.log(`\n## Near-misses (${Math.min(N, miss.length)} at random): should any of these have it?\n`);
console.log(sample(miss).map(show).join("\n"));
