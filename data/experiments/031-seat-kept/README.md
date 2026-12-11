# Experiment 031: a seat that fired is kept, and the thread is woven nine times in ten

## Problem

Alex, 10 Dec 2026: "Maybe a little more weaving? Like 60-40." Cycle 014 raised the weave rate from 0.5 to 0.75 and
stopped there: at 0.8 too many drafts saw a fixing land in two or fewer offers. The land, removal and third-color seats
each put one card into an ordinary bundle by swapping out its weakest card, and the swap fails when that card is holding
up a build-around. A fired land seat ended with a fixing land in 69% of ordinary bundles and 56% of woven ones. Cycle 014
covered the loss by firing the seats more often (`landPace` and `thirdSeat` up).

## Hypothesis

Each slot builds about ten candidate bundles and the offer is the most even-valued combination. If, for a slot with a
seat, only the candidates that hold the seat's card are kept (`seatKept`), and the slot goes on building until it has a
full set of them, a fired seat is nearly always honored. Then the paces can come back down and the weave rate can go up.

## Measure

Fired seats that end with their card; drafts that see a fixing land in two or fewer offers (limit 6%); offers with a
fixing land about where they were (35%); offers with no removal for a pool that has none (limit 25%); the thread as a
bundle of three in about 40% of its offers; lopsided offers (limit 3%).

## Result

300 drafts per drafter (power / synergy / loyal / random), each step on top of the last, experiment 030's settings on.

| | before | seats kept | + paces back | + weave 0.9 |
| --- | --- | --- | --- | --- |
| Drafts with a fixing land in two or fewer offers | 3.0 / 3.7 / 3.3 / 2.3% | 0 / 0 / 0 / 0% | 0.7 / 2.0 / 1.0 / 1.0% | 1.7 / 1.3 / 0.3 / 1.0% |
| Offers with a fixing land | 34.5 / 33.8 / 35.0 / 35.4% | 42.7 / 42.2 / 42.4 / 41.2% | 35.8 / 34.8 / 35.7 / 35.0% | 36.7 / 35.7 / 35.1 / 36.2% |
| Offers 3 to 6 with no removal for a pool with none | 6.7 / 23.6 / 23.1 / 15.9% | 4.2 / 4.1 / 13.0 / 4.2% | 0 / 7.4 / 7.4 / 7.8% | 0 / 2.4 / 2.9 / 2.7% |
| A bundle of three of the main thread | 43.2 / 48.1 / 49.7 / 47.9% | 42.6 / 48.2 / 48.3 / 49.0% | 45.5 / 49.8 / 49.6 / 49.5% | 41.7 / 44.5 / 44.9 / 44.4% |
| Thread spread, no bundle of three | 42.7 / 37.5 / 36.0 / 37.9% | 41.9 / 38.4 / 37.3 / 37.1% | 39.9 / 36.4 / 38.4 / 38.1% | 43.6 / 41.0 / 41.4 / 41.7% |
| Lopsided offers | 1.5 / 2.1 / 2.1 / 2.0% | 3.6 / 2.7 / 2.4 / 3.2% | 3.2 / 2.8 / 2.1 / 2.5% | 2.9 / 3.0 / 2.3 / 3.1% |

Keeping only the candidates that hold the seat left some slots with two or three candidates to balance the offer with,
and lopsided offers rose from 2% to 3%, breaking that guardrail in the last column. The slot now builds until ten of its
candidates hold the seat (or forty attempts): lopsided offers went back to about 2% (1.6 / 2.3 / 1.8 / 2.3% in the final
run).

Seats on the engine that ships (150 drafts): a fired land seat ends with a fixing land in 99% of ordinary bundles and
98% of woven ones; removal 100%; third color 100% and 88%.

Paces: `landPace` `[0.2, 0.42, 0.7, 1]` to `[0.12, 0.28, 0.5, 0.8]`, `thirdSeat` 0.85 to 0.7. `threadWeave.rate` 0.75
to 0.9.

## Decision

Kept. With cycle 014's settings on this cycle's data the thread came as a bundle of three in 43.9 / 49.4 / 49.4 / 47.0%
of its offers and spread in 41.2 / 36.2 / 36.7 / 39.1%; now 38.7 / 44.1 / 45.1 / 42.6% and 45.7 / 41.0 / 41.5 / 41.2%.
Counted by tag family, a bundle of three of the thread's family is on offer in 48-53% of offers (was 53-56%).

That is his 60-40 by tag for one drafter and close for the others; by family it is about half and half. What is left is
not the weave rate: a thread that has just started still gets two whole bundles, and an ordinary bundle in a deep pool
is often three cards of the pool's family anyway.

## Addendum: what was really holding the weaving back

Five critics, drafting on the engine above, counted the main theme as a bundle of three in 53 offers and spread in 34:
six in ten whole, the reverse of what he asked. `tools/thread_check.mjs` (new) showed why the rate had so little effect.
Of offers to a pool with a thread:

| How the offer planned its thread slots | before | after |
| --- | --- | --- |
| two slots, none woven (a newly started thread has the second) | 50.2% | 20.7% |
| two slots, the main thread woven beside a newly started one | - | 31.2% |
| woven in two or three slots | 41.1% | 40.4% |
| one slot, not woven | 8.7% | 7.7% |
| an offer with a bundle of three of the main thread, by tag / by family | 56.8% / 54.0% | 30.4% / 38.2% |

Half of all offers held a thread that had "just started", and the rule was: then nothing is woven. So many cards look
for something that a pool starts a new thread about every other pick. Now a newly started thread still gets a whole
bundle of its own, and the main thread comes woven beside it (`threadWeave.withFresh: 0.8`, the chance).

Three things came with it:

- A woven bundle that is the thread's only bundle has to hold two of its cards after every swap, or it is not offered.
  Without this, offers continuing the main thread fell to 79.6-81.3% (guardrail 80%); with it, 81.7-84.7%.
- The rule that a thread bundle brings a creature to a pool short of them (experiment 018) now covers woven bundles:
  bare ones had reached 5.6% for one drafter (guardrail 5%); now 0.3-1.4%.
- Experiment 030's last change (the woven tie weighed by how specific it is).

Final run, 300 drafts per drafter (power / synergy / loyal / random), against cycle 014's final run:

| | cycle 014 | cycle 015 |
| --- | --- | --- |
| A bundle of three of the main thread | 42.5 / 50.5 / 48.3 / 46.7% | 24.6 / 24.8 / 26.0 / 24.7% |
| Thread spread, no bundle of three | 41.3 / 37.9 / 37.1 / 37.8% | 56.6 / 54.8 / 53.2 / 55.4% |
| A bundle of three of the thread's family | 51.7 / 56.9 / 56.8 / 53.5% | 35.7 / 34.9 / 35.3 / 34.9% |
| Offers continuing the main thread | 81.4 / 85.2 / 82.4 / 82.5% | 82.2 / 82.3 / 81.7 / 84.7% |
| Viable decks | 97.0 / 98.7 / 100 / 97.0% | 98.7 / 99.0 / 99.3 / 99.0% |

By family that is his 60-40 (about 65-35). By tag it is past it; the critics' count ran about fifteen points above the
simulator's, so by eye it should land near 40% whole. The guardrail is now spread in 40%+ of the thread's offers and a
bundle of three in under 40%. Critics count again next cycle.
