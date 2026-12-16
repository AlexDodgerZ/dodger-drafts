# Experiment 037: the thread seat favors the strongest thread more sharply

## Problem

Alex's principle: an offer continues the pool's thread, and the main one in 80% of offers or more. After the audit of
cycle 017 the power drafter's offers continued the main thread 78.5% of the time (82.3% before), and experiments 035
and 036 did not change that (78.9, 78.7%). Gaps are on 61% of cards now, so a pool holds more threads, and more of
them of like strength. The thread seat is dealt by weight, strength cubed: three threads at 3, 3 and 4 gave the
strongest the seat 54% of the time.

## Hypothesis

If the weight is strength to the fifth power, the strongest thread gets the seat about two times in three in that
case, the main thread is continued in over 80% of offers for every drafter, and second threads still get offers
because a thread that has just started keeps its own seat and woven bundles carry a second synergy.

## What was built

`threadPow` in `DEFAULT_CONFIG` (was a fixed 3; 5 in this experiment). One line in `nextOffer`.

## Result (300 drafts per drafter, same seeds, experiments 035 and 036 on in both)

| Measure | 3 | 5 |
| --- | --- | --- |
| Offers continuing the main thread | 78.7 / 81.9 / 80.3 / 82.0% | 87.2 / 87.0 / 87.0 / 87.6% |
| Offers continuing a thread that has just started | 93.3 / 94.8 / 94.6 / 93.9% | 94.1 / 93.8 / 94.8 / 92.3% |
| Offers with a whole bundle of the main thread's family | 35.2 / 39.2 / 37.1 / 35.2% | 36.3 / 38.8 / 36.5 / 38.2% |
| All three bundles of one family | 0.8 / 0.9 / 1.0 / 0.8% | 1.0 / 0.6 / 0.6 / 1.0% |
| Pointed-at card on offer within two picks | 79.2 / 79.1 / 80.6 / 81.1% | 80.4 / 80.2 / 82.3 / 81.0% |
| Offered cards with two or more ties to the pool | 58.0 / 59.2 / 57.3 / 59.0% | 56.2 / 56.7 / 58.5 / 57.7% |
| Viable decks | 95.7 / 98.7 / 99.7 / 98.7% | 94.0 / 98.0 / 99.3 / 98.7% |
| Guardrails | main thread broken | all 26 hold |

## Decision

Kept. The main thread is continued in 87% of offers for every drafter, five points over where the cycle began, and
the measures of sameness (a whole bundle of one family, all three bundles of one family) did not move.

Read beside the critics: four of the five in cycle 017, playing with this setting, said their main theme came as a
whole bundle too often and sometimes in all three bundles (sacrifice, graveyard, -1/-1 counters). They said the same
in cycles 015 and 016 at 3, and the simulator's count of it is unchanged, so this dial is not the cause; but it
does nothing for it either. That item stays first in the backlog.

## What was learned

More gaps mean more threads, and a seat dealt by weight thins out as threads multiply. The measure to watch after any
change that adds threads is the main thread for the power drafter, who commits latest.
