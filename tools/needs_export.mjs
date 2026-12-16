#!/usr/bin/env node
// What the engine thinks each card asks for, for sheets that agents read (tools/pool_audit.py): every need with the
// text rules applied, which of them a score gap would rest on, and joined needs in words.
// Writes data/.needs-engine.json (not committed): { name: { gap: [...], want: [...], words: { need: "in words" } } }
import fs from "node:fs";
import { prepareCards, tagWords } from "../engine/engine.js";
const root = new URL("..", import.meta.url).pathname;
const cards = prepareCards(JSON.parse(fs.readFileSync(root + "data/cards.json", "utf8")));
const out = {};
for (const c of cards) {
  if (c.copyOf) continue;
  const gap = c.gapNeeds || c.requires, want = c.requires.filter((t) => !gap.includes(t)), words = {};
  for (const t of c.requires) if (t.startsWith("has:")) words[t] = tagWords(t);
  out[c.name] = { gap, want, words };
}
fs.writeFileSync(root + "data/.needs-engine.json", JSON.stringify(out));
console.log(Object.keys(out).length, "cards -> data/.needs-engine.json");
