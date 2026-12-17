# Experiment 041: a three-color card opens its third color

**Problem.** Alex, 17 Dec 2026 (issue 13, seed 364048): "I feel like the system is consolidating to two colors too often. It should identify when I might want to build a three color deck (for instance, one or more three color cards being picked is a good indicator)". And issue 14, seed 295969, pick 11: "I kinda wanted to play a more 5 color deck this draft and by this point the pool seems to have assumed that I'm only black-white or mostly black-white. I think it should give me options to branch out across more colors especially if I've picked strong cards of multiple colors (I got multiple three color cards early on in this draft)". Critics C02, C05 and C07 saw the same: after a three-color card nothing invited its third color. Replaying his black-white pool sixty times at pick 11: 12% of the nonland cards on offer were outside black and white.

The engine counted a pool's colors from the share of its cards in each, so a three-color card added a third of a card to its third color, and a third color needed three cards of its own before it had a seat.

**Hypothesis.** If the colors of a three-color card the pool holds, outside the pool's two main colors, count as colors the pool is in, and one bundle of each offer carries a card of one of them, then a player who took a three-color card will see its third color in most offers, without the pool's two main colors being offered less.

**Measure.** New in `engine/sim.mjs`, "Three-color cards in the pool": of offers to a pool that holds a nonland card of three or more colors, the share holding a card in one of its colors outside the pool's two main ones, such cards per offer, and offers with a land for it. Watched: late pivots, offers with no card in the main color, viable decks, decks of three colors.

**Risk.** A drafter who wants two colors gets a bundle they cannot use; support for the pool's own themes is crowded out.

**Change.** Setting `wideColors: { from, rate }`. `profile` records for each color outside the main two which three-color cards of the pool carry it; `realThird` returns the strongest of them as the pool's third color (so the third-color bundle, its land and the fixing seat work for it); from pick `from` the third-color seat puts one card of such a color into an ordinary bundle at `rate`. The "Why this?" panel says "You hold X, which is partly <color>, so one bundle carries a <color> card".

**Result.** 300 drafts a drafter, same seeds, the cycle's final data, experiments 039 and 040 (first form) on in both.

| Measure (power / synergy / loyal / random) | Off | On (`from: 2, rate: 1`) |
| --- | --- | --- |
| Offers holding a card in a three-color card's third color | 44.3 / 39.0 / 24.0 / 41.2% | 93.6 / 94.8 / 94.7 / 94.1% |
| Such cards per offer | 0.70 / 0.57 / 0.37 / 0.63 | 1.32 / 1.31 / 1.26 / 1.27 |
| Offers with a land for it | 24.4 / 22.9 / 19.2 / 20.9% | 28.6 / 28.7 / 30.2 / 27.2% |
| Suggested decks of three colors | 10.0 / 3.3 / 0.0 / 4.7% | 13.7 / 4.3 / 0.0 / 6.0% |
| Late pivots (under 5%) | 0.1 / 0.3 / 0.0 / 0.2% | 0.4 / 0.2 / 0.1 / 0.2% |
| Offers with no card in the main color (under 3%) | 0.5 / 0.2 / 0.3 / 0.3% | 0.5 / 0.4 / 0.1 / 0.3% |
| Viable decks | 95.3 / 97.7 / 99.0 / 96.7% | 94.0 / 97.7 / 99.0 / 99.0% |
| What a just-taken card points at, on offer within two picks (75%+) | 79.5 / 81.7 / 82.2 / 81.5% | 77.9 / 78.7 / 81.6 / 79.8% |
| Deck cards with a gap whose needs the deck meets in full | 45.4 / 62.7 / 63.4 / 60.1% | 48.7 / 59.6 / 62.4 / 57.8% |
| Guardrails | all 26 | all 26 |

**Decision.** Kept at `from: 2, rate: 1`: the option is in nearly every offer once a three-color card is taken, and the drafter who never takes it (the loyal one) ends with the same decks. How often is a matter of feel and is asked of Alex; `rate: 0.5` would put it in roughly two offers in three (arithmetic from the two columns, not a run).

**What it cost.** The bundle that carries the third color is one that would have carried something for the pool's themes: what a just-taken card points at arrives within two picks two points less often, and the synergy drafter's deck cards are fully supported three points less often (62.7 to 59.6%).

**What was learned.** The suggested deck still ends in two colors nine times in ten for a drafter who takes the third color when offered (13.7% of the power drafter's decks have three). Offering the color is half of "build a three color deck"; the deck builder's rule for a third color is the other half and is on the backlog.
