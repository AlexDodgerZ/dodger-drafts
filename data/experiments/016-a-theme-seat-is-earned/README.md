# Experiment 016: a theme seat is earned

**Problem.** Third cycle running, critics report a whole theme bundle spent on a want the pool barely holds: a Human rider on
the back face of Harvest Hand (scores 3/3), "creature with mana value 2 or less" from Dawn Evangel's recursion clause, a bundle
of Gates for Saruli Gatekeepers (2/3), Birds for a Sidequest (3/4). Four of five critics in cycle 006. Any card with a
one-point gap, and any card that names a tribe even with equal scores, started a thread, and a thread that has just started
gets the second theme seat.

**Hypothesis.** A want like that is answered well enough by one card in an ordinary bundle (the nod of experiment 010 does this
within two picks). A theme bundle of its own should wait until the pool shows the player is following it.

**Change.** `threadMin` 2.5: a thread gets a theme seat only when its strength in the pool is 2.5 or more. Strength is 1 for a
card that asks, plus its gap, plus half a point for every card that feeds it. So a build-around with a gap of two or more
earns the seat at once (as before: two seats on the pick after it is taken); a one-point gap or a bare tribe mention earns it
when a second card joins. Sets of copies are not affected. The simulator's "thread" measures use the same test.

**Measure (new).** Theme bundles per draft spent on a want with strength under 2.5.

## Result (150 drafts per drafter, same seeds; `off-150.txt`, `on-150.txt`)

| Measure (power / synergy / loyal / random drafter) | Off | On |
| --- | --- | --- |
| Theme bundles spent on a want the pool barely holds, per draft | 0.93 / 0.79 / 0.74 / 0.71 | 0 |
| Theme bundles per draft | 13.4 / 15.5 / 15.7 / 15.4 | 13.1 / 15.0 / 14.9 / 15.1 |
| What a just-taken card points at, on offer within two picks | 81.7 / 82.9 / 83.0 / 80.7% | 80.2 / 79.6 / 81.7 / 80.2% |
| Offers continuing the pool's main thread | 84.0 / 85.4 / 82.8 / 82.5% | 84.9 / 85.1 / 84.1 / 83.1% |
| A thread just started is continued in the next offer | 94.7 / 97.6 / 99.4 / 96.6% | 97.6 / 97.8 / 98.6 / 97.7% |
| Viable decks | 87 / 98 / 99 / 97% | 87 / 98 / 97 / 99% |
| Deck score | 117.4 / 118.8 / 118.9 / 115.9 | 117.3 / 119.1 / 118.5 / 115.7 |

**Kept.** The bundles the critics complained of are gone: about one theme bundle in twenty. The seat goes back to an ordinary
bundle for the deck. The cost is about a point and a half on "what a card points at arrives within two picks" (limit 75%):
those wants are now met by one card, not three, and a little less often. Nothing else moved beyond noise; all guardrails hold.
