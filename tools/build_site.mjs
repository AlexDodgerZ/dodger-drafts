// Build the static site into site/: the engine, a compact card list, and rules text loaded only as a fallback.
// Usage: node tools/build_site.mjs [cards.json]
import fs from "node:fs";
import { execSync } from "node:child_process";
import { prepareCards } from "../engine/engine.js";
import { buildAudit } from "./build_audit.mjs";
const src = process.argv[2] || "data/cards.json";
const raw = JSON.parse(fs.readFileSync(src, "utf8"));
const cards = prepareCards(raw);
// Short ids: the first 10 characters of the Scryfall oracle id, lengthened if two collide.
let len = 10;
const originals = cards.filter((c) => !c.copyOf);
while (new Set(originals.map((c) => c.id.slice(0, len))).size < originals.length) len += 2;
const shortId = (c) => { const [base, copy] = c.id.split("_"); return base.slice(0, len) + (copy ? "_" + copy : ""); }; // copies of self-named cards keep their _2, _3 suffix
const images = fs.existsSync("data/images.json") ? JSON.parse(fs.readFileSync("data/images.json", "utf8")) : {};
// Cards with a picture on their back (tools/card_backs.py): the site shows both faces side by side.
const backs = new Set(fs.existsSync("data/backs.json") ? JSON.parse(fs.readFileSync("data/backs.json", "utf8")) : []);
const keep = ["name", "cost", "cmc", "colors", "type", "subtypes", "rarity", "pt", "pu", "ps", "roles", "enables", "requires", "land", "creature", "fixAny", "gapNeeds", "changeling", "makes", "light", "copies", "copyOf", "pairWith", "hybrid", "strong", "two", "fix", "keywords", "paperRem", "companion", "act", "supn", "supk", "riders", "offc", "baseEn", "baseRoles", "baseMakes", "alt", "hyBase"];
const slim = cards.map((c) => {
  const o = { id: shortId(c) };
  for (const k of keep) if (c[k] !== undefined && c[k] !== null && !(Array.isArray(c[k]) && c[k].length === 0) && c[k] !== false) o[k] = c[k];
  for (const k of ["subtypes", "roles", "enables", "requires", "colors"]) o[k] ??= [];
  o.land ??= false; o.creature ??= false;
  if (o.gapNeeds && o.gapNeeds.length === o.requires.length) delete o.gapNeeds; // same as requires: the engine falls back to it
  // The picture: the card's basic printing in its original set, or a modern-border reprint of an old-border card
  // (Alex, 8 Dec 2026; data/images.json from tools/original_images.py). Cards not listed there keep the picture they came with.
  const pic = images[c.id.split("_")[0]];
  if (backs.has(c.id.split("_")[0])) o.back = 1;
  if (pic) o.img = pic;
  else if (c.image) o.img = c.image.replace(/^https:\/\/cards\.scryfall\.io\/normal\//, "").replace(/\?.*$/, "");
  return o;
});
const text = Object.fromEntries(originals.map((c) => [shortId(c), c.text || ""]));
fs.copyFileSync("engine/engine.js", "site/engine.js");
fs.writeFileSync("site/cards.json", "[\n" + slim.map((c) => JSON.stringify(c)).join(",\n") + "\n]\n");
fs.writeFileSync("site/cards-text.json", JSON.stringify(text));
// Version stamp shown on the site and attached to feedback, so a flagged draft can be matched to the data it ran on.
let sha = "dev";
try { sha = execSync("git rev-parse --short HEAD", { encoding: "utf8" }).trim(); } catch {}
const built = new Date().toISOString().slice(0, 10);
fs.writeFileSync("site/version.json", JSON.stringify({ sha, built, cards: slim.length }));
// The audit page (site/audit.html) reads the same cards.json and engine.js, plus the record of who set each score and tag.
buildAudit(raw, cards, shortId, { sha, built });
const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + " KB";
console.log(`site/ built: ${slim.length} cards; cards.json ${kb("site/cards.json")}, cards-text.json ${kb("site/cards-text.json")}, audit.json ${kb("site/audit.json")}`);
