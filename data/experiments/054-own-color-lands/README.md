# Experiment 054: a land for both of a two-color deck's colors

**Alex, 23 Dec 2026.** "Yes, two-color decks should see dual lands or fixing lands in their colors (could be a dual
land or something like Evolving Wilds, City of Brass, etc)". It answers the question the critics of cycle 023 raised: a
green-blue and a red-white deck went twelve picks without a dual land in their colors.

**What counts.** By his words: a fixing land that makes both of the deck's colors, or any color (`ownLandFor`). 600 fixing
lands are in the pool; 129 make any color; a pair has about 180 to 190 that count.

**Where it stood.** Counting his way, the principle was nearly met before any change. Counting only dual lands for the
pair, it was not:

| 40 drafts, a drafter that takes the best bundle | Rule off | Rule on |
| --- | --- | --- |
| Drafts with no land for both colors or any color | 0 | 0 |
| Drafts with two or more | 39 | 40 |
| Offers holding one, a draft | 3.02 | 3.17 |
| Counting only dual lands of the pair: drafts with none | 5 | 2 |
| ... drafts with two or more | 17 | 22 |
| ... offers holding one, a draft | 1.48 | 1.77 |

**Hypothesis.** If the land seat is called when a two-color deck has seen no such land by its sixth offer, or fewer than
two by its tenth, and then takes only a land that counts, every two-color draft sees two, at no cost to the other seats.

**Change.** `ownLands: { first: 5, second: 9 }`. `nextOffer` keeps a count of offers that held a land for the pair
(`state.ownLand`); when the count is short at those picks the land seat fires whatever its roll said, and the seat's
land must pass `ownLandFor`. "Why this?" says "the land seat: a land for both of your colors".

**Result, 300 drafts a drafter** (power / synergy / loyal / random; the engine and data of this cycle, rule off and on):

| Measure | Rule off | Rule on |
| --- | --- | --- |
| Two-color drafts offered at least one such land | 99.7 / 98.7 / 100 / 99.0% | 100 / 100 / 100 / 100% |
| ... at least two | 92.3 / 93.0 / 98.3 / 92.7% | 100 / 100 / 100 / 100% |
| Offers holding one, a draft | 2.98 / 3.04 / 3.36 / 3.06 | 3.24 / 3.27 / 3.38 / 3.31 |
| Offers holding any fixing land | 37.0 / 37.7 / 36.8 / 37.3% | 38.2 / 38.0 / 38.0 / 38.3% |
| Offers holding a land for a three-color card's third color | 28.6 / 29.9 / 26.5 / 29.5% | 28.8 / 28.6 / 28.5 / 28.8% |
| Viable decks | 96.3 / 97.0 / 99.7 / 97.3% | 97.0 / 98.3 / 99.7 / 98.0% |
| Offers continuing the main thread | 84.1 / 86.4 / 85.1 / 87.4% | 86.1 / 87.0 / 87.7 / 85.9% |

The pair ran before the cycle's last fixes and the balance setting of experiment 056. The cycle's final run reads the
same: 100% and 100% for every drafter, 3.16 / 3.18 / 3.39 / 3.26 offers a draft. It is a guardrail in `engine/sim.mjs`
from this cycle on (a land for both colors in 97% of two-color drafts or more).

**What the critics saw** (cycle 024, six critics, twelve drafts, rule on). Every two-color draft was offered a land that
counts. C03's black-green deck saw duals at picks 3 and 8. C05's black-red deck saw Evolving Wilds at pick 6 and Myriad
Landscape at pick 10 and "no black-red dual in twelve offers, only a blue-black one": met by his definition, and the
kind of draft the dual-only row above counts.

**Decision.** Kept. It is a floor, not more lands: about six drafts in a hundred that would have seen fewer than two now
see two. Whether a deck should also see a *dual* for its pair, and not only Evolving Wilds, is asked of Alex in the
cycle report; `ownLandFor` is the one place that would change.

**To turn it off.** `ownLands: null` (`off.json` in this folder).
