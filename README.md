# Dodger Drafts

**Play it:** https://alexdodgerz.github.io/dodger-drafts/

Solo, Arena-style custom draft formats over the whole Magic: The Gathering card pool. The first format is the **3×3 bucket draft**: 12 picks, each a choice between three bundles of three cards, ending in a 36-card pool and a 40-card deck.

An offer engine builds each pick from annotated card data. AI does its work offline (tagging cards, scoring power, tuning the engine in simulation); the website runs only the algorithm, in the browser.

## Layout

| Path | What it is |
| --- | --- |
| `engine/engine.js` | The offer engine and deckbuilder. One ES module, used by both the site and the simulator. |
| `engine/sim.mjs` | Headless simulator: simulated drafters, auto-deckbuilding, metrics. |
| `engine/diag.mjs` | Which bundle types win, and how lopsided offers are, by draft phase. |
| `site/` | The static website. `engine.js` and `cards.json` are generated into it by `npm run build`. |
| `data/cards.json` | The card database the engine reads: Scryfall facts + tags + two power scores per card. |
| `data/test-pool/` | The 500-card test pool: raw picks, seeded tags, and the hand-review annotation files. |
| `data/sims/` | Saved simulation results. |
| `tools/` | Data pipeline (Python 3, no dependencies beyond the standard library). |
| `.github/workflows/pages.yml` | Builds `site/` and deploys it to GitHub Pages on every push to `main`. |

## Common tasks

```sh
npm run sim       # 300 simulated drafts per drafter type against data/cards.json
npm run diag      # bundle-type win rates and lopsided offers by phase
npm run serve     # build site/ and serve it at http://localhost:8000
```

Rebuild the test-pool card database from scratch:

```sh
cd tools
python3 build_subset.py ../data/test-pool/subset_raw.json 500 1      # pick 500 new cards from recent sets
python3 seed_tags.py ../data/test-pool/subset_raw.json ../data/test-pool/subset_seeded.json
python3 merge_ann.py ../data/test-pool/subset_seeded.json ../data/test-pool/annotations /tmp/base.json
python3 add_lands.py /tmp/base.json ../data/cards.json               # add the sets' dual lands
```

`scryfall_bulk.py` downloads Scryfall bulk files (cached daily in `~/.cache/scryfall`). Scryfall serves bulk data as gzipped JSON Lines via `jsonl_download_uri`.

## Annotation format

Files in `data/test-pool/annotations/` have one line per card, keyed by its index in `subset_seeded.json`:

```
<index> <unsupported 1-10> <supported 1-10> [ops...]
```

Ops: `+role` / `-role`, `e:theme` / `-e:theme` (is tags), `p:theme` / `-p:theme` (payoffs), `r:need` (needs tags, e.g. `r:spells`, `r:tribe-elf|goblin`), `x` (unplayable). Later files override earlier ones for the same index.

## Docs

- [Offer engine design](https://claude.ai/artifact/H9TYX4ayD3NG5TLPJNDABN)
- [Tag reference](https://claude.ai/artifact/BUdJfGcttG8uLm3gLY59PN)

## Data and images

Card data and images come from [Scryfall](https://scryfall.com). Per Scryfall's guidelines, card images are shown uncropped and unaltered, and data is cached rather than fetched per visitor. Magic: The Gathering is © Wizards of the Coast; this is unofficial fan content.
