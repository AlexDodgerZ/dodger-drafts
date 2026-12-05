# Experiment 019: a need the pool is short of is fed before it is asked for again

**Problem.** Three critics in cycle 008 (C02, C04, C05). "The graveyard theme is built from payoffs, not enablers": in one
draft about forty offered cards wanted mill and five milled; a bundle of three reanimation spells came with nothing to
return; a bundle of three cards that each need a sacrifice outlet held no outlet. The cause is in the weights: a card gets a
boost for *sharing* a need with a card in the pool ("cards that share a need belong together"), and since the readers gave
every card with a graveyard ability a want for mill and discard, thousands of cards share those needs and a few hundred feed
them.

**Change.** `hungryFirst: 1`. A need is hungry when the pool holds more cards asking for it than cards feeding it. A card
that feeds a hungry need gets extra weight. A card that only asks for it again gets nothing for sharing it, and the need does
not count toward "touches two of the pool's themes". Once the pool feeds the need as often as it asks, sharing counts again.

**Measure.** Among offers to a pool with a hungry need: cards that only ask for one, per card that feeds one; and bundles of
three askers. Alex's "sooner rather than later" measure should rise with it.

## Result (300 drafts per drafter; `off-300.txt`, `on-300.txt`, `on-with-018-300.txt`)

| Measure (power / synergy / loyal / random drafter) | Off | On | On, with 018 |
| --- | --- | --- | --- |
| Askers per giver, for needs the pool is short of | 0.88 / 0.74 / 0.70 / 0.74 | 0.57 / 0.51 / 0.52 / 0.53 | 0.59 / 0.52 / 0.49 / 0.51 |
| Bundles of three askers, per draft | 0.78 / 0.53 / 0.63 / 0.62 | 0.41 / 0.42 / 0.45 / 0.42 | 0.47 / 0.34 / 0.36 / 0.39 |
| What a just-taken card points at, on offer within two picks | 78.7 / 79.5 / 82.1 / 80.2% | 82.9 / 82.8 / 83.6 / 81.7% | 81.3 / 82.2 / 85.6 / 84.2% |
| Viable decks | 88.0 / 95.3 / 99.3 / 95.0% | 83.7 / 96.3 / 99.7 / 95.3% | 93.3 / 95.7 / 100 / 96.7% |
| Suggested decks with fewer than 11 creatures | 12.0 / 4.7 / 0.7 / 5.0% | 15.3 / 3.7 / 0.3 / 4.7% | 6.0 / 4.3 / 0 / 3.3% |
| Supported synergy cards in decks (synergy / loyal) | 19.2 / 20.5% | 18.9 / 19.6% | 19.3 / 19.6% |
| Offers continuing the pool's main thread | 87.0 / 83.1 / 83.3 / 84.4% | 85.3 / 83.7 / 83.0 / 83.6% | 84.7 / 85.6 / 84.6 / 83.8% |
| Most-offered card (limit 10% of drafts) | 7.1% | 8.2% | 7.7% |

**Kept, together with experiment 018.** Its own measure moved by a third and Alex's "sooner rather than later" rose two to
four points. Alone it cost the power drafter four points of viable decks, and the reason shows in the next row: what feeds a
hungry need is more often a spell than a creature, so the drafter that ignores themes ended creature-short more often. That
is the gap experiment 018 closes, and with both on the power drafter is at 93%. So the two ship together and 019 is not to be
run without 018.

New guardrail: under 0.7 askers per giver for needs the pool is short of.

Not solved by this: a *theme* bundle for reanimation still holds three reanimation spells (they are what a card asking for
reanimation is fed by). It needs a body worth returning; on the backlog.
