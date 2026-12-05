# Experiment 018: a theme bundle brings a body when the pool is short of creatures

**Problem.** Critics in cycles 005 and 007 (C04 seed 156140: four all-Equipment bundles and no creature in picks 5 to 7; C03
cycle 007: six creatures at pick 7, and two of three bundles at pick 9 held none). A theme whose cards are not creatures
(Equipment, Auras, Shrines) fills its bundle with them whatever the pool lacks.

**Change.** `threadBodies: { rate: 1.1, boost: 3 }`. A pool is short when it holds fewer than 1.1 creatures a pick (pick 4
on). Then a theme bundle weighs the theme's creatures three times as heavily, and a theme bundle that still has no creature
gives its third seat to a creature in its colors (one that asks for the theme, when there is one). Two of the three cards
stay on the theme.

## Result (150 drafts per drafter; `off-150.txt`, `on-150.txt`; engine as of the middle of cycle 008)

| Measure (power / synergy / loyal / random drafter) | Off | On |
| --- | --- | --- |
| Theme bundles with no creature, when the pool is short | 38.7 / 33.7 / 24.4 / 39.9% | 0.6 / 0 / 0 / 0% |
| Pools that end with fewer than 13 creatures | 10.7 / 3.3 / 2.7 / 2.0% | 1.3 / 0.7 / 2.0 / 0.7% |
| Suggested decks with fewer than 11 creatures | 13.3 / 7.3 / 1.3 / 6.0% | 6.7 / 4.0 / 0.7 / 10.0% |
| Viable decks | 86.0 / 92.7 / 98.7 / 93.3% | 92.7 / 96.0 / 99.3 / 90.0% |
| Offers continuing the pool's main thread | 85.4 / 83.6 / 82.1 / 84.6% | 82.6 / 86.1 / 83.8 / 85.3% |
| Supported synergy cards in decks (synergy / loyal) | 17.7 / 19.1% | 19.3 / 19.8% |
| Guardrails | all 17 hold | all 17 hold |

## Confirmed at 300 drafts, on the cycle's final engine (`off-300.txt`, `on-300.txt`)

| Measure (power / synergy / loyal / random drafter) | Off | On |
| --- | --- | --- |
| Theme bundles with no creature, when the pool is short | 35.2 / 32.0 / 28.8 / 32.6% | 1.0 / 0 / 0.4 / 0% |
| Pools that end with fewer than 13 creatures | 6.3 / 1.3 / 1.0 / 1.3% | 1.0 / 0.7 / 0.7 / 0.7% |
| Suggested decks with fewer than 11 creatures | 12.0 / 4.7 / 0.7 / 5.0% | 5.3 / 2.7 / 0 / 3.7% |
| Viable decks | 88.0 / 95.3 / 99.3 / 95.0% | 94.7 / 97.3 / 99.7 / 96.0% |
| Offers continuing the pool's main thread | 87.0 / 83.1 / 83.3 / 84.4% | 84.0 / 84.5 / 86.2 / 86.3% |
| What a just-taken card points at, on offer within two picks | 78.7 / 79.5 / 82.1 / 80.2% | 80.8 / 81.6 / 82.6 / 80.1% |
| Supported synergy cards in decks (synergy / loyal) | 19.2 / 20.5% | 19.8 / 19.4% |

**Kept.** Bare theme bundles for a creature-short pool are gone, pools that end short of creatures fell from 6% to 1% for the
power drafter, and its viable decks rose seven points. One of this cycle's critic drafts was short of creatures (five at pick 5, among Shrines
and enchantments; the bodies came a pick late), so a player meets this now and then; when they do, the theme bundle now
has a body in it. It also
carries experiment 019, which alone left the power drafter creature-short more often.

New guardrail: under 5% of theme bundles without a creature when the pool is short of them.
