# Experiment 027: lands at an even pace

## Problem

Alex, 4 Dec 2026: "I basically never get offered lands. Can we up the offering rate for lands, particularly fixing lands?
That's important too." Since experiment 013 a fixing land is in about a third of offers. That is the average. Critics keep
meeting the tails:

- Cycle 011, critics C02 and C05: two land offers in twelve picks, none at picks 2 and 3.
- Cycle 009, critic C05: no land in picks 1 to 8, then three in a row.

The land seat is a coin flip at every offer (`landSeat: 0.4`), so the spread is what coin flips give. New measures
(`engine/sim.mjs`, cycle 012), baseline at 300 drafts: 12-18% of drafts see a fixing land in two or fewer offers.

## Hypothesis

If the seat's chance goes by how long ago a fixing land was last on offer (`landPace: [0.15, 0.35, 0.6, 0.9]` for zero, one,
two, and three or more offers since), the average stays where it is and the dry drafts and the runs of three go away.

## Measure

Drafts with two or fewer offers holding a fixing land: from about 15% to under 5%. Drafts with five offers running that hold
none, and with three running that each hold one: both down. Offers with a fixing land overall: within two points of now
(guardrail 20%).

## Risk

- The pace is easier to predict: a land right after a land becomes rare.
- If the average drifts up, lands take seats from playables (lands taken per draft, deck score).

## How to turn it off

`landPace: null` in `DEFAULT_CONFIG`.

## Result

300 drafts per drafter, the engine after experiment 026 with `landPace` off and on (power / synergy / loyal / random).

| Measure | Off | On |
| --- | --- | --- |
| Drafts with a fixing land in two or fewer offers | 14.3 / 16.7 / 19.0 / 13.3% | 2.3 / 2.3 / 1.7 / 1.7% |
| Drafts with five offers running that hold none | 38.7 / 45.3 / 42.3 / 36.0% | 6.7 / 9.0 / 7.7 / 6.0% |
| Drafts with three offers running that each hold one | 27.3 / 28.7 / 27.7 / 27.3% | 15.7 / 10.0 / 7.7 / 11.3% |
| Offers with a fixing land | 35.4 / 34.6 / 34.5 / 35.9% | 38.4 / 35.9 / 35.6 / 36.6% |
| Drafts that never saw a land for the pool's own pair | 8.3 / 10.3 / 5.3 / 3.7% | 2.0 / 2.3 / 0.3 / 1.7% |
| Fixing lands taken per draft | 1.68 / 1.33 / 1.45 / 1.47 | 1.85 / 1.41 / 1.40 / 1.64 |
| Viable decks | 91.0 / 96.0 / 99.3 / 95.7% | 93.0 / 95.0 / 100 / 95.3% |
| Deck score | 118.1 / 120.6 / 120.6 / 117.2 | 118.8 / 120.3 / 120.4 / 117.0 |
| Guardrails | all hold | all hold |

## Decision

Kept. `landPace: [0.15, 0.35, 0.6, 0.9]`. The dry drafts are gone (one draft in six to one in fifty), the long gaps fell
by five sixths, and the average moved up by one to three points. New guardrail: under 6% of drafts see a fixing land in two
or fewer offers.

## What was learned

- The complaint was the coin, not the rate. A third of offers is enough when it is every third offer.
- Fewer drafts end without ever seeing a land for their own two colors, which nothing here aimed at: an even pace gives the
  land for the pair more chances once the pair exists.
- Three land offers in a row still happen in about one draft in ten (a three-color bundle or a third-color bundle can bring
  a land outside the seat).
