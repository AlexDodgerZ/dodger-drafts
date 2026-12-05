# Experiment 017: the main theme is not skipped twice

**Problem.** Critic C02, cycle 007, seed 451663: nine Equipment cards in the pool by pick 6, and no Equipment bundle from pick
7 to pick 11. The first theme seat goes to a thread drawn by weight (strength cubed). Equipment had 95%, 84%, 70% and 49% of
the weight on those picks as the pool's other themes grew, and lost the draw every time: about a one-in-a-thousand run, but
exactly the thing "the main thread gets the slot" is meant to stop.

**Change.** `mainNoSkip`: when the pool's strongest thread loses the draw for the first seat, it gets that seat for certain
on the next pick.

## Result (150 drafts per drafter, same seeds; `off-150.txt`, `on-150.txt`)

| Measure (power / synergy / loyal / random drafter) | Off | On |
| --- | --- | --- |
| Offers continuing the pool's main thread | 85.4 / 83.0 / 83.6 / 84.7% | 87.2 / 88.5 / 87.3 / 88.1% |
| Viable decks | 92.7 / 98.0 / 100 / 98.0% | 84.7 / 96.0 / 98.0 / 94.7% |
| Supported synergy cards in decks (synergy / loyal) | 19.6 / 20.6% | 18.4 / 18.2% |
| What a just-taken card points at, on offer within two picks | 78.6 / 80.8 / 82.9 / 79.8% | 79.4 / 79.2 / 80.9 / 78.7% |
| Deck score | 116.5 / 118.9 / 118.3 / 115.7 | 116.7 / 119.1 / 118.9 / 115.0 |

**Not kept, for now.** Its own measure moved three to five points. But viable decks came out lower for all four drafters
(two to eight points) and supported synergy cards lower for both drafters that follow themes. I cannot name a reason a rule
this small would cost decks, and the power drafter's viable rate has ranged from 87% to 93% across this cycle's runs of the
same engine, so some or all of it is the draw. The rule is to keep a change only when nothing else got worse, and this
evidence does not show that. The setting stays in the engine, off. Next: run both arms at 300 drafts.
