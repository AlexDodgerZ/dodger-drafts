# Experiment 006: don't push me off my colors early

**Problem.** Alex, flag issue #3 (seed 989058, pick 2): "having zero blue cards after just picking three is not ideal". Pick 3 of the
same draft had nothing in his colors except one land.

**What was wrong.** Picks 2 and 3 were three "open" bundles each: any colors, drawn fresh. The first bundle a player takes is three
cards of (usually) one or two colors, and nothing made the next offers remember that.

**Hypothesis.** If one of the three bundles at picks 2 and 3 were a "plan" bundle (built in the colors the pool leans to), the player
would always have a way to stay, while the other two bundles stay open for changing course.

**Measures (new in the sim).** Offers with no card in the pool's main color; offers with a bundle of at least two cards in it.

**Risk.** Less variety early; players locked in sooner. Late pivots and lopsided offers watch for that.

## Result (100 drafts per drafter, `ab-100.txt`)

| Measure | Before | After |
| --- | --- | --- |
| Offers with no card in the pool's main color | 3.8-5.6% | 1.1-1.8% |
| Offers with a bundle in the pool's main color | 79.0-82.5% | 82.9-86.5% |
| Viable decks | 89-96% | 91-98% |
| Deck score | 117.4-120.9 | 117.5-121.5 |
| Lopsided offers | 1.3-1.6% | 1.3-2.3% |
| Late pivots | 0-0.1% | 0-0.1% |

**Kept**: the phase table in `DEFAULT_CONFIG` now reads `plan, open, open` for picks 2 and 3. A guardrail was added: fewer than 3% of
offers have no card in the pool's main color.
