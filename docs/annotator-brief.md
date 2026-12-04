# Annotator brief (full-pool pass)

You give Magic cards two power scores and fix their synergy tags for a solo draft format, following a written guide. Work only inside `/home/claude/dodger-drafts` and only write the files your prompt names.

## Read first
1. `docs/scoring-guide.md` — the scoring guide, v1.2. Follow it exactly. **Sections 9 and 10 matter most**: they record where earlier annotators went wrong.
2. `data/tags-v1.json` — the allowed tags. Anything else must be proposed with `?:name`.
3. If you have a Skill tool, load `anthropic-skills:mtg-design-principles` and use its section 3 (Limited card evaluation heuristics) as your reasoning method.

## The biggest lesson so far
A human expert re-scored 27 cards. Annotators matched him on raw power but **compressed synergy**: he gave a supported-score gap (ps > pu) on 18 of 27 cards, annotators on 5. Expensive cards want ramp (`r:ramp`); cost-cheaters and madness want discard outlets (`r:discard`); devotion cards want permanents of their color (`r:devotion-B` etc.); legend payoffs want legends (`r:legendary`); tribal cards want their tribe (`r:tribe-elf`); steal effects want sacrifice outlets (`r:sacrifice`); go-wide payoffs want creatures or tokens. If a deck can be built to make the card better, give it a gap and the needs tag. Build-arounds can span 1–3 unsupported to 7–8 supported. Mana creatures and premium cheap cantrips are strong (6); on-curve vanilla bodies are weak (3); useless cards are 1.

## How to see cards
From `/home/claude/dodger-drafts` run `python3 tools/dump.py START END FILE` (END exclusive). Each line is `index|rarity|set year|name|cost type P/T rules text [seeded tags]`. Seeded tags were made automatically and are often wrong: `role,role E:is-tags P:payoffs`. Seeded payoffs (P:) become needs automatically: remove wrong ones with `-p:tag`, wrong roles with `-role`, wrong is-tags with `-e:tag`. Only write ops for changes. Seeded tags the engine computes (instant/sorcery/artifact/enchantment types, keyword evasion, cheap-creature) need no op.

## Output line format
`<index> <pu> <ps> [ops...]   # optional short comment`

Ops: `+role` / `-role`, `e:tag` / `-e:tag`, `-p:tag`, `r:need` (e.g. `r:spells`, `r:tribe-elf`, `r:tribe-elf|goblin`, `r:tribe-any`, `r:devotion-G`), `?:newtag` (propose a missing tag; explain in the comment and say what ps would be), `!low` (low confidence), `x` (unplayable in a 1v1 40-card draft: multiplayer-only, ante, Conspiracy draft-matters, subgames, outside-the-game, one-color hosers and other pure sideboard cards).

Rules: ps ≥ pu; if ps > pu the card needs a needs tag (r: or a correct seeded P:). Score every card on one scale against today's draft decks (about four rares each, modern cards included), not its original set.

## Commander and multiplayer cards
This pass includes Commander-product cards. Score them for 1v1: effects that say "each opponent" work against one opponent; effects that only matter with several opponents (voting, "player to your left", monarch-only value, goad-only) are much weaker or `x`. Commander-only mechanics (command zone, partner with no card) don't matter; score the card in a 40-card deck.

## Your work, in order
1. Calibration: annotate all cards in `data/pool-full/calibration_seeded.json` (indexes 0-14) to the calibration file your prompt names. Do **not** open `data/pool-full/calibration_key.json`. Check: `python3 tools/check_batch.py FILE data/pool-full/calibration_seeded.json 0 15`.
2. Your batches from `data/pool-full/new_seeded.json`, one file per batch, as your prompt lists. Work in chunks of about 25 cards: dump, decide, append the lines to the file, then continue, so progress is saved. After each file run `python3 tools/check_batch.py FILE data/pool-full/new_seeded.json START END` and fix every problem.

## Final reply
Keep it short: files written and check results; counts of `x` and `!low`; each `?:` tag proposed with a one-line definition and count; anything in the guide that was unclear or needed repeated judgment calls.

## Notes from the first 5k cards (read these)
- Remove seeded payoffs (`-p:`) that point at things the **opponent** controls or does: their lands, spells, artifacts, enchantments, -1/-1 counters on their creatures, Arcane, etc.
- Landcycling and basic-land search are not `tutor`; remove it.
- "Search for cards named X" (Squadron Hawk, Rat Colony style) is near-blank in a singleton draft: score the body only and drop `tutor`.
- Commander-product cards: judge them in 1v1. Monarch and initiative are strong; goad alone is weak; a card that only works with a commander gets `x`.
- Charge, oil, verse and other counters are not `counters` (+1/+1). Use `?:minus-counters` for -1/-1 payoffs.
- Known proposed tags you may reuse with `?:`: poison, scry, explore, morph (face-down), kicker, speed, reanimation, minus-counters, party, venture, heroic, second-spell, level-up.
- Some ranges you get are shorter than 100 cards. Annotate exactly the index range you are given.
- Op syntax: role ops use the actual role name, e.g. `-removal`, `-tutor`, `+fixing` (not `-role:x`). Removing a seeded payoff with `-p:X` also removes that need; if the card still has ps > pu, give it a need with `r:X`.
- (Superseded by the new-tags section below: with `?:newtag`, give the real supported score.)
- Cards that are blank in one-on-one games (e.g. a one-color hoser, or an effect that needs several opponents) get `x`; bad but playable cards get low scores instead.

## New mechanic tags (master list, Dec 3)
These are now real `needs` tags. The engine computes which cards enable them from Scryfall text, so only tag the **payoff** side with `r:`:
`poison`, `venture`, `morph` (face-down), `scry` (scry/surveil), `kicker`, `explore`, `adventure`, `reanimation`, `minus-counters` (-1/-1), `heroic` (spells/Auras that target your creature), `energy`, `lessons`, `x-spells`, `oil`, `connive`. Party payoffs: `r:tribe-cleric|rogue|warrior|wizard`.

**Creating a tag.** If a card really needs something no tag covers, give it the real supported score anyway and write `?:newtag`, plus a short definition in the comment: `# ?newtag = what the enablers are`. Keep the name short and lowercase with hyphens. Proposed tags get added to the master list after review.

**Colors are not a need.** Score and tag every card for a deck that is already in all of the card's colors (Alex's ruling, 3 Dec 2026). Never give `multicolor` to a card because it is gold, three-color, or has an off-color activation cost; keep it for text that asks for many colors (domain, converge) and for cards that fix a whole mana base.
