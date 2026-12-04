# Backlog

Work the improvement cycle draws from. Add items at the bottom; delete them when done (the cycle report records what was done).

## Done in cycle 004
Alex's answers applied (batch 004 cut, graveyard effects, no automatic deck). Every card with rules text read for needs and wants (`data/needs/read.txt`); experiments 009 (curve) and 010 (sooner rather than later) kept; guardrails are 15; tags `auras`, `cycling`, `treasure`, `defender`, `gold`.

## Next
- **Supported synergy cards in decks fell two cycles running** (synergy drafter 23.2% -> 21.3% -> 20.3%; loyal 24.4% -> 20.5% in cycle 004) with no guardrail on it. Find the cause before another offer change: run the sim with one setting off at a time (`deckLean`, `deckTopCap`, `mvWeight`, `specificFirst`, `deckCreatureFloor`, `threadByWeight`). Alex cares about themes, so this is the first thing to do.
- **448 cards a reader says need something, with equal scores**: the panel gave a gap to 44 of 60 sampled. Queue 120 a cycle (list: cards with `rneeds` and `ps == pu` in `data/cards.json`), or all at once if Alex says so (asked in the cycle 004 report).
- **Splash and flex bundles have nearly vanished** (critic C05, cycle 004: one of each in 480 offers): the thread slot gives up those seats first and the pool almost always has a thread. Asked Alex whether he misses them.
- **Treasure makers as fixing**: 145 of 330 carry the role. Asked Alex. A rule either way would make the deck builder's splash consistent.
- **Speed**: an offer takes about 70 ms (was 41) and the first about 1.1 s (was 0.5 s) now that 16,750 cards carry wants. Limit is 100 ms. Look at `themeCards` and the index build.
- **Unread cards**: cards added to the pool after cycle 004 have no reading. `node tools/needs_pass.mjs count` shows how many; the needs-reader skill covers them.
- **Reader ideas without a tag** (`data/needs/ideas.json`): untap effects (23), colorless creatures and spells (36), emptying your hand (25), differently named lands (18), Clue makers (11), deathtouch creatures (9), modal spells (9), high mana value cards (9).
- **Rules left from cycle 004 critics**: reanimation spells want big creatures (116 cards; check what readers gave them first); "Blight N" without reminder text is not `minus-counters`; a list after "named" reads only the first name (Kaldra); Gift tokens for the opponent count as yours; enters triggers worded "if you cast it" count for blink (38 cards); `colorless-mana` on cards that only sacrifice Scions (Deathless Behemoth); Compulsive Research tagged `opp-discard`.
- **One build-around can flood a draft**: four all-Equipment bundles, no creatures, in picks 5-7 after one Equipment card (C04 seed 156140). A thread bundle should carry bodies when the pool is short of them.
- **Deck builder**: splashes at most two cards and without checking fixing; `splashColor` counts a hybrid pip as its first color.
- **Needs for a keyword**: `defender` is a tag now. Menace creatures (Sonorous Howlbonder) still have none.
- Critic C02 was stopped by Opus safeguards in cycle 004 (false positive); 12 drafts were played, not 14.
- **Main-thread slot costs to watch** (experiment 007): the power drafter's viable decks, about 3 points; decks with 2-5 rares moved around between runs (75-91%), so measure at 150 drafts before reading anything into it.
- **A permanent of another color** as a need (Dark Temper, critic C02 cycle 003): no tag.
- `tools/discover.mjs compare` splits `card:` names that contain commas and shows the tail as a tag (`_the_thrice-called`). Panelists also drop commas from `card:` names; say how to write them in `docs/panel-brief.md`.
- A drawback death trigger still counts as `death-trigger` for sacrifice pairing (Hypnox: sacrificing it refunds the opponent).
- **Held-out examples** (Abiding Grace, Luxknight Breacher): the pipeline has all 3 is-tags and neither card's full set of needs (it lacked "a one-mana creature" for Abiding Grace and `tokens` for Luxknight Breacher). They go on the next discovery sheet unmarked.
- **Thread slot costs to watch** (experiment 004): lopsided offers 0.7% -> 1.6%; pivot, flex and splash bundles are the ones that give way while a thread is live. If critics miss splash bundles, move `splash` later in the give-up order.
- Offer findings from cycle-002 critics: picks 4-6 with one bundle in the pool's colors (C02 seed 225007); no fixing offered after a splash was taken (C05 seed 768020, picks 9-12); graveyard packages with almost nothing that fills the graveyard (C06 seed 930605, C03 seed 966521); `lifegain` support ignores the amount a card needs (Angelic Accord, C01 seed 620106); a pick of three weak artifact bundles (C04 seed 167714, pick 8).
- Tag candidates after cycle 002: `exert` (three taggers; tiny), `modified`, `fog`, `tap-outlet` (two taggers each), a need for cheap evasive attackers (ninjutsu; C02), `gold` (multicolored-spell payoffs such as General Ferrous Rokiric; C05), `day-night`, `evoke`, `cost-reducer` (one each). Panel wants with no tag: defender, menace, Gates, modal spells, discover, exhaust, power-up, colorless spells, casting from outside the hand.
- Panel brief questions still open: sideboard text (Wormhole Warp). (Settled by Alex: basic-land counts are devotion, {C} is a need, copies of a self-named card exist.)
- Rule leftovers: Auras that grant {C} to the opponent's permanent still get `colorless-mana` (Imprisoned in the Moon); Persistent Marshstalker counts as supported by a graveyard alone though most of its gap is Rats (averaging needs hides the important one).

## From Alex's first examples (3 Dec 2026)
- `wincon` is curated and only Grave Titan has it. Targeted pass: cards with raw score 7+ that can win alone (large evasive or resilient threats, planeswalkers that take over, alternate win conditions). Then use it: a pool with no wincon by pick 7 should see them more.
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
- 19 cards whose gap waits on an unpromoted tag (`psProposed` in data/cards.json).

## Rules the annotators could not settle
Hoser vs narrow-but-playable, station and saddle, votes and goad in one-on-one, meld back faces.

## Engine
- Color balance: synergy decks lean white, red, black (Alex's dial).
- Culling: `cullAtOrBelow` exists and is off; culls are suggested in batches Alex reviews.

## From the first playtest trial (trial-001)
- **Support counted too generously:** lifegain payoffs showed as 75% supported with one weak source; "leaves the graveyard" payoffs are satisfied by self-mill (vocabulary gap). (Threaten effects now need `sac-outlet`.)
- **Needs too broad (use `has:`):** Angelic Aberration (creatures with power or toughness 1 or less), United Battlefront and Kami of Industry (mana value 3 or less).
- **Vocabulary:** count of a basic land type (Corrupt is tagged devotion-B).

## Tag candidates still open (after cycle 001)
Adopted in cycle 001: steal, sac-outlet, graveyard-cast (renamed graveyard-ability, Alex's word), mana-sink, speed. From Alex's Beetle example: evasion-granting, saboteur, buff (nothing wants `buff` yet). untappers now need tap-ability; opp-discard became a need.
- **A color want**: Belligerent Hatchling and Dream Thief want spells of a color; Ivy Seer wants green cards in hand. (The 282 cards that carried `multicolor` only for their own colors were settled by Alex's ruling on 3 Dec 2026.)
- `death-trigger`, `cost-reduction` (three taggers in trial-001; not seen in cycle-001). `death-trigger` would separate good sacrifice fodder from any token.
- `domain` (two taggers; critics' "count of a basic land type"), `drain` (two taggers), `cheat-into-play` / `free-entry` (three taggers under two names; Satoru-style "wasn't cast" payoffs), `flicker` as a source tag (critic C04: Preston, the Vanisher has nothing to ask for; today `flicker` is an alias of the `etb` need).
- One tagger each: `anthem`, `alpha-strike`, `opp-draw`, `hand-size`, `library-empty`, `free-cast`, `basic-type-matters`, `alt-win`, `gift`, `flash-enabler`. `ring`, `empower`: like with like, small.
- Needs the panel described in words: defender and menace creatures (`has:` cannot express keywords), cards that exile the opponent's cards (processors), food makers, Gates, modal spells, party types, swamp count, mutate, discover, power-up, exhaust, instant-speed spells (Faerie Tauntings, critic C04).
- `has:` cannot express colors or keywords yet. There is no way to write an anti-synergy (Katabatic Winds in a deck of fliers).

## Offer experiments to try next (one per cycle)
- **Fixers are worth more the more colors the pool plays** (Alex, Chromatic Lantern): computed like ramp and top end, with no tag. Today the engine only pairs them; their value does not rise.
- **Mana sinks as top end**: `mana-sink` (664 cards) is computed but offers don't use it yet. Hypothesis: counting a sink like a six-drop in the ramp pairing gives ramp decks something to spend mana on.
- **Follow-up for an early tribal or mechanic package**: critic C06 took Faeries at pick 1 (seed 990644) and saw one more Faerie in eleven picks; Slivers at pick 1 (seed 197994) and none until pick 9; poison at pick 2 and support only at picks 11-12.
- **Suggested deck splashes without fixing**: seed 990644 (Alela, with Golden Egg benched), and two seeds in trial-001.
- **Late off-color cards** (experiment 002, not kept): one in ten can't be splashed. See its README for the next idea.
- Removal drought in the deck's colors through the middle picks (C02 seed 425360, picks 5-8); late bundles of three unrelated colors (C04 seed 669868, picks 7 and 11); a "spells package" padded with an unrelated card (C04 seed 189748, pick 2).

## Rules and cards left from cycle 001
- `card:` needs fire on riders nobody assembles (Sift Through Sands). Tribal sacrifice outlets ("Sacrifice an Elemental:") and outlets worded as effects are not `sac-outlet`. Steal abilities granted in quotes (Chamber of Manipulation) are missed.
- Discard outlets tagged as needing discard: ten left after the panel (Kris Mage, Glint-Horn Buccaneer, Chase Stein and others confirmed as they are); H.M.S. Bounty wants a Whale (starved tribe); Scaldkin.
- After Alex's own-colors ruling, 75 cards lost `multicolor` but keep another need and a gap; their unsupported score may still be marked down for color. Queue them for the panel (three-color cards with needs such as spells, graveyard, ramp).
- Chromatic Lantern and the eleven other whole-base fixers (Prismatic Omen, Chromatic Orrery, Joiner Adept, Dryad of the Ilysian Grove) now want `multicolor` but are scored flat (Lantern 3/3): queue them for the panel so the gap Alex described exists.
- Watch: the synergy drafter's viable decks went from 98.7% to about 94% in cycle 001 (guardrail is 85%). Three ablations at 150 drafts (without the outlet need, without the new like-with-like tags, without the threaten and second-spell need changes) all stayed at 93-95%, so no single change explains it.
- Three of six playtest critics were stopped by Opus safeguards (false positives) in cycle 001; one of four in trial-001. Six drafts were played instead of twelve.

## From the first re-score panel (rescore trial-001, 3 Dec 2026; 60 cards, 25 changed, 27 confirmed, 7 contested)
- **Contested (good candidates for an example from Alex):** Chromanticore, Cruel Ultimatum, Warden of the First Tree (how to score cards that need three or more colors, or off-color mana), Blight Pile, Vent Sentinel (defender payoffs), Cauldron Familiar (Food), Memory Worm.
- **Gaps waiting on missing tags** (panelists wanted a gap and had no tag): speed, food, modal spells, opponent's cards in exile, defender, sagas, exhaust, power-up, menace, reach. `has:` cannot express keywords or colors.
- Pattern: plain bodies came down (Savannah Lions 4 to 3, Mesa Unicorn 5 to 3) and build-arounds gained gaps (Lattice Library 3 to 3/6, Sedge Sliver 3 to 3/5), matching Alex's spot-check. 1,131 more Sonnet-annotated cards have build-around wording with equal scores.

## Culls
- Batch 001 (multiplayer) applied 2026-12-03: 476 culled, 37 spared (all 37 were opponent-scaling cards from multiplayer products that play fine one-on-one). Pool 30,699. Guardrails hold.
- Score-based batches not yet made (suggest only, he reviews): color-hoser 17, low-confidence-weak 114, vanilla-below-rate 154, score-1-no-upside 2,066. Hold the large one until scores are refined further.

## From the tag health report (data/tag-health.md)
- Is-tags with no use yet: recursion, tap-ability (until untappers need it), combat-trick, attack-trigger, transform, tutor, wincon.
- `sacrifice` and `tokens` are 88% the same cards: sacrifice fodder is computed from tokens; `death-trigger` would separate good fodder from any token.
- Starved creature-type needs: saproling, rigger, rune, spawn, dalek, bobblehead.

