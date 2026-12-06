# Experiment 020: removal in the pool's colors early

**Problem.** Critics in cycles 006 and 008 (five of them): "UR saw only bounce from pick 2 to 5", "UB saw one conditional
kill spell between picks 2 and 11 while five came off-color". The weights leaned toward removal only from pick 5, and only
while the pool had fewer than three.

**Change.** `removalEarly: { from: 2, boost: 2 }`. From the second pick, a pool with no removal yet gives extra weight to a
removal spell it can cast. The pick-5 lean stays as it was.

**Measure.** Offers 3 to 6 shown to a pool that has no removal: how many hold none the pool's two main colors can cast.

## Result (300 drafts per drafter; `off-300.txt`, `on-with-021-300.txt`; run together with experiment 021)

| Measure (power / synergy / loyal / random drafter) | Off | On | On, second run (experiment 022's arm) |
| --- | --- | --- | --- |
| Offers 3-6 to a pool with no removal that hold none it can cast | 47 / 45 / 35 / 33% | 33 / 19 / 12 / 16% | 23 / 31 / 30 / 13% |
| Drafts with four such offers running (picks 2-8) | 6.7 / 5.3 / 3.0 / 4.3% | 5.0 / 6.0 / 4.0 / 2.0% | 4.7 / 3.3 / 4.3 / 3.7% |
| Viable decks | 89.7 / 96.3 / 99.3 / 96.3% | 90.3 / 98.0 / 99.7 / 98.7% | 90.7 / 98.0 / 99.7 / 98.3% |
| Offers continuing the pool's main thread | 84.1 / 84.5 / 83.5 / 84.8% | 82.7 / 84.3 / 82.6 / 83.3% | 82.8 / 82.8 / 84.6 / 83.8% |

**Kept.** The dry offers fell from about 40% to about 22% across the two runs that had it on; the measure is noisy (few pools
have no removal at pick 4, so each drafter's figure moves ten points between runs), but all eight on-figures are below their
off-figures. The main thread is continued about a point less often (guardrail 80%). Long droughts barely moved: four dry
offers in a row still happen in about 4% of drafts.

It does not make removal certain. This cycle's critics drafted with it on: a green pool saw no green removal from pick 2
to 5 (green has little), a green-blue pool saw a fight spell and an Aura while black removal came off-color. Colors with
little removal need more than a weight: a seat, as lands have. On the backlog.

The arm with this experiment alone was lost (the machine killed it for memory), so it was judged together with 021, and
again in 022's arm. The two do not touch the same weights.
