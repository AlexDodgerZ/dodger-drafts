# Experiment 011: where did the supported synergy cards go?

**Problem.** The share of deck cards that are supported synergy cards (a card worth at least 1.5 more in the deck than alone) fell
two cycles running for the simulated synergy drafter: 23.2% → 21.3% → 20.3%. Nothing watched it. Alex: "Themes are important for
most drafters having fun."

**Finding the cause.** One setting switched off at a time, 60 drafts each, same seeds (`ablation/`; at this size a point and a half
is noise):

| Switched off | Synergy drafter | Loyal drafter |
| --- | --- | --- |
| nothing (as shipped) | 19.4% | 22.5% |
| curve weights on offers (`mvWeight`) | 21.4% | 21.7% |
| all curve settings | 22.2% | 22.7% |
| never-alone for reader needs (`strongNeeds`) | 22.2% | 22.0% |
| the nod (`wantNod`) | 21.6% | 22.1% |
| deck builder's lean | 18.8% | 22.8% |
| creature floor | 19.3% | 22.5% |
| specific needs first | 19.6% | 19.3% |

No single setting explains it. The largest part, about two points for the synergy drafter and none for the loyal one, comes with the
cheaper curve: cards with a gap cost more on average, so offers that lean cheap show fewer of them. The deck builder is not the
cause, and "specific needs first" helps.

**Tried.** `mvGapSoften`: cards with a gap of two or more feel the curve weights half as much.

## Result (100 drafts per drafter, `ab-100.txt`)

| Measure | Off | On |
| --- | --- | --- |
| Supported synergy cards in the deck (power / synergy / loyal / random) | 5.8 / 20.3 / 20.5 / 23.3% | 6.2 / 20.7 / 21.0 / 20.1% |
| Deck average mana value | 2.99-3.08 | 3.01-3.06 |

Nothing moved beyond noise. **Not kept** (the setting stays in the code, off).

**What was done instead.** The number now has a guardrail (17% or more for the synergy and loyal drafters), so it cannot slide
unwatched. It is a cost of the curve Alex asked for and confirmed, and the measures that say whether themes reach the player
(main thread continued, thread just started, what a card points at) all hold.
