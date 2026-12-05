# Experiment 012: splashes are offered occasionally

**Problem.** Critic C05 (cycle 004) measured one splash bundle in 480 offers. The late templates still name a splash bundle, but
whenever the pool has a thread, which is nearly always, the thread took that seat first (experiment 004 gives up off-plan seats
before on-plan ones). Alex, 4 Dec 2026: "having splashes offered occasionally is good, doesn't need to be that often."

**Change.** `splashKeep` 0.5: half the time the splash bundle keeps its seat and the thread takes the next one in line.
(Treasure, Gold and Lander makers count as fixing since this cycle, so there are more fixers to build a splash bundle from.)

**Measure (new in the sim).** Splash bundles per draft.

## Result (100 drafts per drafter, same seeds, `ab-100.txt`)

| Measure | Off | On |
| --- | --- | --- |
| Splash bundles per draft | 0.00-0.04 | 0.46-0.69 |
| Offers continuing the pool's main thread | 86-89% | 84-89% |
| Late pivots | 0-0.1% | 0.4-0.6% |
| Late off-color cards that cannot be splashed | 0-1.2% | 0.9-2.7% |
| Deck score | 116.5-119.7 | 115.6-119.8 |

**Kept.** A splash bundle now turns up in about one draft in two. The main-thread measure gives up two or three points for two of
the drafters and stays above its 80% guardrail. If "occasionally" should mean rarer or more, `splashKeep` is the dial.

**After the critics (same cycle).** Three critics were offered splash bundles whose off-color card was not worth splashing.
`splashMinPu` 6: the off-color card must score 6 or more unsupported, or no splash bundle is built for that seat.

**The dial, on the cycle's final data (150 drafts per drafter).** The power drafter, who takes the strongest bundle whatever its
color, takes the splash card and ends short of playables in its own colors:

| `splashKeep` | Splash bundles per draft | Power drafter's viable decks | Others' viable decks |
| --- | --- | --- | --- |
| 0 | 0.01-0.03 | 94.0% | 98.7-100% |
| 0.25 | 0.27-0.31 | 93.3% | 96.7-100% |
| 0.5 | 0.54-0.66 | 88.7% (92.7% in an earlier run) | 97.3-100% |

**Shipped at 0.25**: a splash bundle in about one draft in three, at no measurable cost. Alex's words were "occasionally... doesn't
need to be that often". All 16 guardrails hold (`final-150-keep-0.25.txt`). Still open: none arrive before pick 7.
