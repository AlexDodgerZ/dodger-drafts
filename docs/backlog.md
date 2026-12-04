# Backlog

Work the improvement cycle draws from. Add items at the bottom; delete them when done (the cycle report records what was done).

## First for the next cycle: Alex's two offer principles (3 Dec 2026)
Both are stated in `docs/improvement-process.md`, both have measures in the sim, and both are far from target. His flags: issue #1 (seed 178941, pick 2: nothing continued the party after Multiclass Baldric; Perimeter Enforcer came with no Detective) and issue #2 (Nemesis Phoenix: cull).
- **Keep the thread going** (42% of offers continue a thread just started; target 90%). Idea: while the pool has a live thread, reserve one bundle slot for a package on it, and two slots on the pick right after it starts. Check that an alternation need such as Baldric's `tribe-cleric|rogue|warrior|wizard` is treated as a thread and finds its creatures.
- **A build-around never comes alone** (a third of fresh build-arounds have nothing for them; target under 5%). Idea: `needyGap` 2 -> 1 and require an in-bundle supporter whenever the pool has none, in every bundle style (the flagged bundle was a "spike"); a card that can't be given a supporter is swapped out.
- These two do not count against the one-experiment budget, but each runs as its own experiment, one after the other.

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

