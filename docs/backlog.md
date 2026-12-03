# Backlog

Work the improvement cycle draws from. Add items at the bottom; delete them when done (the cycle report records what was done).

## From Alex's first examples (3 Dec 2026)
- `wincon` is curated and only Grave Titan has it. Targeted pass: cards with raw score 7+ that can win alone (large evasive or resilient threats, planeswalkers that take over, alternate win conditions). Then use it: a pool with no wincon by pick 7 should see them more.
- `tap-ability` has no payoffs yet. Targeted pass: cards that untap your creatures or permanents repeatedly should need `tap-ability` (not one-shot combat tricks).
- `interaction` as a need: crime cards get it by rule. Check other cards that reward targeting or answering the opponent.
- Like-with-like tags (`likeWithLike` in the engine config): review which other tags belong (landfall payoffs, lifegain, tokens?).
- `has:` needs so far come from restricted tutors only. Look for other cards with a precise requirement (e.g. "creature with power 4 or greater", "legendary creature").
- `card:` needs come from "Melds with / Partner with / named". A card with a `card:` need and equal scores probably deserves a gap; review the 150 or so of them.

## Open tag proposals from the full-pool pass
speed, exile, crime (done by rule), flicker (alias of etb), food, steal, saga, auras, land-type counts, colored-spells-cast, outlaw alias, monarch, modal, cast-from-exile, defender, vanilla, blood, time-counters, ring, dice.
`multicolor` means three or more colors and fits badly on mono-color cards that only need a second color.

## Scores
- Sonnet-annotated cards (annotation files `ba*.txt` listed in `data/pool-full/agent_map_sonnet.json`) gave a supported-score gap less often than Opus. Re-check for missing gaps.
- 71 groups of near-identical cards with different scores: `data/pool-full/report.md`.
- 27 cards whose gap waits on an unpromoted tag (`psProposed` in data/cards.json).

## Rules the annotators could not settle
Hoser vs narrow-but-playable, station and saddle, votes and goad in one-on-one, meld back faces.

## Engine
- Color balance: synergy decks lean white, red, black (Alex's dial).
- Culling: `cullAtOrBelow` exists and is off; culls are suggested in batches Alex reviews.

## From the first playtest trial (trial-001, 3 Dec 2026; 4 drafts, 23 complaints, full list in data/playtests/trial-001/triage.md)
- **Offer logic:** the suggested deck splashed a third color with no fixing in the pool (two seeds).
- **Support counted too generously:** lifegain payoffs showed as 75% supported with one weak source; threaten effects count token makers as support although they need a sacrifice outlet (vocabulary gap: `sac-outlet` as distinct from fodder); "leaves the graveyard" payoffs are satisfied by self-mill (vocabulary gap).
- **Needs too broad (use `has:`):** Angelic Aberration (creatures with power or toughness 1 or less), United Battlefront and Kami of Industry (mana value 3 or less).
- **Vocabulary:** count of a basic land type (Corrupt is tagged devotion-B).
- **Cull candidates (need Alex's approval):** Enduring Renewal, Phyrexian Splicer.
- Fixed already: landfall, bounce and morph text rules misfired (landcycling, exile-return effects, foretell/hideaway).

## Tag candidates from the first discovery trial (trial-001, 3 Dec 2026; 30 cards, 3 taggers; data/discovery/trial-001/compare.md)
All three taggers reached these independently. None is adopted yet: each still needs its text rule written and measured.
- **untappers need `tap-ability`** (taggers called it `untap`): gives Alex's tap-ability tag its payoff side. Rule: "untap target creature / all creatures you control / it".
- **`death-trigger`**: "when this dies" creatures as the best fodder for sacrifice needs (today any token counts the same).
- **`steal`** (also `theft`): gain-control effects; child of interaction; threaten-style ones need a sacrifice outlet, which matches the critics' finding.
- **`cost-reduction`**: makes your other spells cheaper or grants improvise/convoke.
- **`graveyard-cast`** (also `self-recursion`): escape, flashback, unearth, disturb, embalm; needs graveyard filling; like with like.
- **`ring`**: "the Ring tempts you"; like with like. **`empower`**: "Empower Jace" cards; like with like.
Reached by two taggers: `library-empty`, `free-cast` (also `cheat`). One tagger each: `mana-sink`, `basic-type-matters`, `alt-win`, `leave-battlefield`, `gift`, `flash-enabler`.
Also from the trial: `has:` cannot express colors or keywords yet (reach, red creature); two taggers called Kitnap and Flamespeaker's Will removal, and Jace, Reality Sculptor and Chromanticore wincons.

## From the first re-score panel (rescore trial-001, 3 Dec 2026; 60 cards, 25 changed, 27 confirmed, 7 contested)
- **Contested (good candidates for an example from Alex):** Chromanticore, Cruel Ultimatum, Warden of the First Tree (how to score cards that need three or more colors, or off-color mana), Blight Pile, Vent Sentinel (defender payoffs), Cauldron Familiar (Food), Memory Worm.
- **Gaps waiting on missing tags** (panelists wanted a gap and had no tag): speed, food, modal spells, opponent's cards in exile, defender, sagas, exhaust, power-up, menace, reach. `has:` cannot express keywords or colors.
- Pattern: plain bodies came down (Savannah Lions 4 to 3, Mesa Unicorn 5 to 3) and build-arounds gained gaps (Lattice Library 3 to 3/6, Sedge Sliver 3 to 3/5), matching Alex's spot-check. 1,131 more Sonnet-annotated cards have build-around wording with equal scores.

## Culls
- Batch 001 (multiplayer, 639 cards) is with Alex for review: https://claude.ai/artifact/8ZVBcbP7q1wMT2RQ8bs7k2. Apply with `cull_batch.py apply 001-multiplayer EDITED.csv` when he is done.
- Score-based batches not yet made (suggest only, he reviews): color-hoser 17, low-confidence-weak 114, vanilla-below-rate 154, score-1-no-upside 2,066. Hold the large one until scores are refined further.

## From the tag health report (data/tag-health.md)
- Is-tags with no use yet: recursion, tap-ability (until untappers need it), combat-trick, attack-trigger, transform, tutor, wincon.
- `sacrifice` and `tokens` are 88% the same cards: sacrifice fodder is computed from tokens; `death-trigger` would separate good fodder from any token.
- Starved creature-type needs: saproling, rigger, rune, spawn, dalek, bobblehead.

