# Dodger Drafts

**Play it:** https://alexdodgerz.github.io/dodger-drafts/ · **Audit the card scores:** https://alexdodgerz.github.io/dodger-drafts/audit.html

Solo, Arena-style custom draft formats over the whole Magic: The Gathering card pool. The first format is the **3×3 bucket draft**: 12 picks, each a choice between three bundles of three cards, ending in a 36-card pool and a 40-card deck.

An offer engine builds each pick from annotated card data. AI does its work offline (tagging cards, scoring power, tuning the engine in simulation); the website runs only the algorithm, in the browser.

## Layout

| Path | What it is |
| --- | --- |
| `engine/engine.js` | The offer engine and deckbuilder. One ES module, used by both the site and the simulator. |
| `engine/sim.mjs` | Headless simulator: simulated drafters, auto-deckbuilding, metrics. |
| `engine/diag.mjs` | Which bundle types win, and how lopsided offers are, by draft phase. |
| `site/` | The static website. `engine.js`, `cards.json` and `audit.json` are generated into it by `npm run build`. |
| `site/audit.html` | The card audit: any card's scores, tags, who set them and why; every card at a score; every tag. `tools/build_audit.mjs` builds its paper trail. |
| `data/cards.json` | The card database: Scryfall facts plus judgment data (two power scores, roles, "is" and "needs" tags). Computed tags are derived by `prepareCards()` in the engine. |
| `data/tags-v1.json` | Tag vocabulary v1: allowed "is" tags, roles and needs, plus the rules for computed tags. |
| `docs/scoring-guide.md` | How to give a card its two power scores. Annotators (people and agents) follow it. |
| `data/test-pool/` | The 500-card test pool: raw picks, seeded tags, the hand-review annotation files, and its card database. |
| `data/pool-full/` | The full pool: every playable paper card (seeded cards, annotation files `b*.txt` from Opus/Sonnet agents, rule cull `bz_rules.txt`, agent maps, calibration set and key, `report.md`). Multicolor lands in `lands.json`. |
| `data/pool-3k/` | (Earlier pass) The all-eras pool (2,293 cards from 1993-2024 + 120 multicolor lands): seeded cards, agent annotation files, calibration set and key, consistency report. |
| `data/overrides/` | Human score overrides (`Card name | pu ps | needs`), applied after every merge so annotation passes never overwrite them. |
| `data/sims/` | Saved simulation results. |
| `tools/` | Data pipeline (Python 3, no dependencies beyond the standard library). |
| `.github/workflows/pages.yml` | Builds `site/` and deploys it to GitHub Pages on every push to `main`. |

## Common tasks

```sh
npm run sim       # 300 simulated drafts per drafter type against data/cards.json
npm run diag      # bundle-type win rates and lopsided offers by phase
npm run serve     # build site/ and serve it at http://localhost:8000
```

Rebuild `data/cards.json` (test pool + all-eras pool) after annotations change:

```sh
sh tools/assemble_full.sh
python3 tools/check_pool.py /tmp/full_new.json data/pool-full/annotations data/pool-full/calibration_key.json data/pool-full/agent_map_all.json data/pool-full/report.md
```

Check one annotation file: `python3 tools/check_batch.py FILE SEEDED.json START END`.

Rebuild the test-pool card database from scratch:

```sh
cd tools
python3 build_subset.py ../data/test-pool/subset_raw.json 500 1      # pick 500 new cards from recent sets
python3 seed_tags.py ../data/test-pool/subset_raw.json ../data/test-pool/subset_seeded.json
python3 merge_ann.py ../data/test-pool/subset_seeded.json ../data/test-pool/annotations /tmp/base.json   # validates against data/tags-v1.json
python3 add_lands.py /tmp/base.json /tmp/lands.json                  # add the sets' dual lands
python3 add_facts.py /tmp/lands.json ../data/cards.json              # mana produced + keywords from Scryfall
```

`scryfall_bulk.py` downloads Scryfall bulk files (cached daily in `~/.cache/scryfall`). Scryfall serves bulk data as gzipped JSON Lines via `jsonl_download_uri`.

## Engine performance

The engine precomputes, once per card list, weighted indexes per color pair, color, theme and subtype (`buildIndex`). Each offer draws a ~450-card shortlist per color pair in O(log n) per card and corrects each card's weight for its chance of being drawn, so offers behave the same as sampling the full pool. Benchmark (`/tmp/bench.mjs`-style, 10 drafts): about 18 ms per offer at 3,000 cards and 31 ms at 30,000. The site ships a compact `cards.json` (computed tags precomputed, no rules text) and loads `cards-text.json` only if card images fail. `cullAtOrBelow` in the engine config removes useless cards from offers (off by default).

## Annotation format

Files in `data/test-pool/annotations/` have one line per card, keyed by its index in `subset_seeded.json`:

```
<index> <unsupported 1-10> <supported 1-10> [ops...]   # optional comment
```

| Op | Meaning |
| --- | --- |
| `+role` / `-role` | add or remove a role |
| `e:tag` / `-e:tag` | add or remove an "is" tag |
| `r:tag` | add a needs tag (`r:spells`, `r:tribe-elf\|goblin`) |
| `?:tag` | propose a tag not yet in `data/tags-v1.json` (explain in the comment) |
| `!low` | low confidence; flag for a person |
| `x` | unplayable in this format |

Later files override earlier ones for the same index. See `docs/scoring-guide.md` for how to score. `merge_ann.py` rejects scores out of range, supported below unsupported, and a score gap with no needs tag; it warns on tags outside the vocabulary.

## Docs

- [Offer engine design](https://claude.ai/artifact/H9TYX4ayD3NG5TLPJNDABN)
- [Tag reference](https://claude.ai/artifact/BUdJfGcttG8uLm3gLY59PN)
- [Scoring guide (review copy)](https://claude.ai/artifact/N9TptmEBGCnxAChJMCd9tN); the repo copy is `docs/scoring-guide.md`

## Data and images

Card data and images come from [Scryfall](https://scryfall.com). Per Scryfall's guidelines, card images are shown uncropped and unaltered, and data is cached rather than fetched per visitor. Magic: The Gathering is © Wizards of the Coast; this is unofficial fan content.

## Improving it

`docs/improvement-process.md` describes the loop that refines card data and offer logic: Alex's examples (`data/examples/`) and site flags (GitHub issues titled `[flag]`), blind agent playtests (`tools/playtest.mjs`), triage, cycle fixes (`data/fixes/`), checks and a report per cycle (`docs/cycles/`). The skills that run it are in `skills/` (cycle, teach-by-example, playtest-critic, tag-steward, score-reconciler, pool-culler, offer-experiment).

| Tool | What it does |
| --- | --- |
| `tools/check_examples.mjs` | Do Alex's examples hold, and how much would the pipeline have produced without them? |
| `tools/playtest.mjs` | Draft a seed from card text alone (`start`, `pick`), then `reveal` the engine's view; `log` decodes a draft log from a site flag. |
| `tools/discover.mjs` | Tag discovery: a blind tagging sheet for agents (`sheet`), then what they invented and where they disagree with the pipeline (`compare`). |
| `tools/feedback.py` | Pull site flags from GitHub issues. |
| `tools/triage.py RUN` | Merge critic findings and flags into one worklist. |
| `tools/rescore_queue.py`, `rescore_sheet.py`, `rescore_apply.py` | Re-scoring: queue suspect cards by evidence, build a comparison sheet with scores hidden, apply what a three-agent panel agrees on. |
| `tools/pool_audit.py` | Whole-pool score audit: blind sheets for auditors using the mtg-design-principles skill, a second read where they differ, the middle of three votes applied (`docs/pool-audit-brief.md`, `docs/cycles/pool-audit-001.md`). |
| `tools/tag_health.mjs`, `rule_sample.mjs` | Vocabulary health report; random matches and near-misses for checking a text rule. |
| `tools/cull_report.py`, `cull_rules.py` | Cull categories and what each would remove (applied only when approved in `data/culls/`). |
| `tools/ab.mjs` | A/B an offer-logic change: the simulator on the same seeds, and fresh offers for a playtest pool. |
| `tools/apply_rules.py` | Data rules, cycle fixes and examples, applied on every rebuild. |
| `engine/sim.mjs` | Simulated drafts; prints the guardrails every change must stay inside. |
