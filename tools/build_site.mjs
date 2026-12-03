// Build the static site: copy the engine and a slim card list into site/.
// Usage: node tools/build_site.mjs [cards.json]
import fs from "node:fs";
const src = process.argv[2] || "data/cards.json";
const cards = JSON.parse(fs.readFileSync(src, "utf8"));
const slim = cards.map(({ set, ...c }) => c);
fs.copyFileSync("engine/engine.js", "site/engine.js");
fs.writeFileSync("site/cards.json", "[\n" + slim.map((c) => JSON.stringify(c)).join(",\n") + "\n]\n");
console.log(`site/ built: ${slim.length} cards, ${slim.filter((c) => c.image).length} with images`);
