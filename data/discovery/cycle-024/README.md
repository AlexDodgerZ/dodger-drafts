# Cycle 024 discovery: the mechanic sweep and payoff mining

Alex, 23 Dec 2026: "The changes you made such as Adventure cards counting as cast from exile- that is an excellent
improvement to note, look for more changes like that. I want you to continue focusing on identifying and adding new tags
... If the process I had you follow last time was useful feel free to do that more, or if you can think of a better
approach feel free to try that. Looks like this process only came up with one new tag so maybe there's a better way to
approach it".

## Why a different method

The earlier method (three taggers read 60 sampled cards) finds what a card lacks. The Adventure fix was of another kind:
a fact about a *mechanic* that the tags did not show, true of every card with it. So this cycle asked the question
mechanic by mechanic instead of card by card.

## The mechanic sweep

- `tools/mechanic_sheet.mjs` lists every keyword, card type and structure with four or more cards in the pool (311 of
  them), each with the tags its cards supply and ask for today and three sample cards, split into three sheets.
- Two readers per sheet, each alone, following `docs/mechanic-brief.md`: for each mechanic, a supply tag its rules
  imply, a need the mechanic itself gives a card, or an idea no tag names (only with the cards that would ask for it).
- `tools/mechanic_compare.mjs` put the answers side by side: 420 distinct findings, 258 said by both readers of a
  mechanic, 148 by one reader on eight or more cards, 22 ideas for new tags (`mechanics-compare.md`).

About 75 rules were written from what both readers said, or one said and the rules of the game settle, each true of
every card with the mechanic. They are the "Mechanic sweep (cycle 024)" block of `prepareCards` in `engine/engine.js`,
each with its reason. Examples: a flashback, escape or disturb card is a spell cast from the graveyard and a card
leaving it; cycling puts a card in the graveyard and draws; cascade, discover and madness cast from exile; a Saga is
an enters ability; exploit, devour and casualty are sacrifice outlets; convoke looks for tokens; ninjutsu looks for
evasion and enters abilities; persist looks for +1/+1 counters and undying for -1/-1 counters; evoke, warp and unearth
look for flicker.

## Not adopted, and why

- Already said by an existing need: cards leaving the graveyard, modified creatures, a permanent leaving the
  battlefield (Revolt and Disappear reuse the joined need Void has).
- Too few askers, or askers already covered: copies of spells, crew power, one color, creature types, modal abilities.
- True of some cards only, or a guess about play: a big cycling creature looks for reanimation, a planeswalker for
  proliferate, a Saga or a Morph for flicker, a Vehicle for creatures.
- Station cards looking for proliferate: Alex's own example (H.M.S. Bounty, Unlikely Timeship) lists only the Whale, so
  the rule was taken out.
- Rules that need the mana cost parsed (cost reducers for high costs): backlog.

## Payoff mining

`tools/payoff_mine.mjs` groups the payoff clauses in card text ("whenever you ...", "for each ...", "as long as ...")
and lists the groups whose cards carry no need. Of 3,654 groups, 258 have six or more cards and only 38 groups of five
or more have cards with no need at all: the readers and rules already cover most explicit payoffs. It gave four small
rules (mutate triggers, "attacks and isn't blocked", life-total thresholds, enchantment creatures) and the werewolves'
need for flash. It is a check worth rerunning when sets are added, not a source of vocabulary.

## New tags

- `cast-from-graveyard` (mechanic sweep): a spell you can cast from your graveyard. Asked for by "whenever you cast a
  spell from your graveyard", "from anywhere other than your hand" and "whenever one or more cards leave your graveyard".
- `big-tokens` (mechanic sweep, both readers of Populate): makes a creature token with power 3 or more. Asked for by
  populate and "a copy of target token you control".
- `cheat-into-play` (score panel: all three panelists on Blightsteel Colossus): puts a creature onto the battlefield
  without casting it. Asked for by creatures that cost eight or more with no cheaper way to be cast.

Counts and sample cards are in `docs/cycles/024.md`.
