# Experiment 008: the suggested deck plays enough creatures

**Problem.** Critic findings in three cycles: the engine's suggested deck benched playable creatures for marginally better spells and
ended with too few bodies. The "viable deck" measure fails exactly those decks, and they were most of its failures.

**Change.** `deckCreatureFloor` (deck builder only; offers are untouched): after the usual pick by score and curve, the best benched
creature that is playable is swapped in for the weakest noncreature until the deck has 11 creatures, or the bench runs out.

## Result (100 drafts per drafter, same seeds; "before" is the off arm of `../007-thread-by-weight/ab-100-second-way.txt`)

| Measure | Floor off | Floor 11 |
| --- | --- | --- |
| Viable decks (power / synergy / loyal / random) | 91 / 95 / 92 / 93% | 99 / 100 / 100 / 99% |
| Deck score | 119.4 / 121.1 / 120.9 / 117.2 | 119.3 / 121.1 / 120.9 / 117.2 |

Deck score did not move, so the swaps cost nothing by the engine's own count. Read the first row with care: a deck counts as
viable when it has 23 playables and 11 creatures, and the floor is that same 11, so the builder now reaches the bar whenever the
pool allows it. What is left in that row is pools that truly lack creatures or playables, which is what it should have been
counting. **Kept.** Not counted as the cycle's offer-logic
change: it does not touch offers.
