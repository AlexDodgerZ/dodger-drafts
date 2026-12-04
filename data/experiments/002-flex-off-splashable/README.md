# Experiment 002: the outside card in a late flex bundle must be splashable

**Problem.** Critic C02 (cycle-001) was offered "flex" bundles at pick 9 whose off-color card had two off-color pips and so could
never be splashed: Prison Term {1}{W}{W} to a blue-red pool (seed 283353) and Goblin Dark-Dwellers {3}{R}{R} to a white-black pool
(seed 425360). C04 saw late bundles pulling toward new colors as well (seed 669868, picks 7, 8 and 11). Alex's principle: late picks
flex or splash, they don't pivot.

**Hypothesis.** If, from pick 6 on, a flex bundle's off-color card had to have a single off-color pip, late bundles would stop
offering cards a two-color deck cannot cast.

**Measure.** New in `engine/sim.mjs`: of the off-color cards in late bundles, the share that cannot be splashed. Should fall.

**Risk.** Fewer strong off-color cards to choose from; flex bundles could get weaker or change which rares show up.

**Change.** `flexOffSplashable` in `DEFAULT_CONFIG` (off by default); `overrides.json` turns it on.

## Result (150 drafts per bot, same seeds; the 100-draft run agreed)

| Measure | Before | After |
| --- | --- | --- |
| Late off-color cards that can't be splashed | 10-11% | 0.3-0.6% |
| Synergy drafter: decks with 2-5 rares | 78.7% | 64.7% |
| Power drafter: viable decks | 90.0% | 84.0% |
| Synergy drafter: viable decks | 94.0% | 94.7% |
| Late pivots | 1.7-2.0% | 1.3-1.9% |
| Most-offered card | 9.2% | 7.2% |
| Guardrails | hold | hold |

## Decision: not kept (setting stays off)

The measure moved as predicted, but two other measures got clearly worse in both runs: synergy decks with 2-5 rares fell 14 points
(close to the 60% guardrail) and the power drafter's viable decks fell 6 points.

## What was learned

- About one in ten late off-color cards today is uncastable for the deck, so the complaint is real and measurable now.
- Restricting the outside card changes which rares reach synergy drafters and makes the power drafter's decks worse, probably
  because the splashable cards that remain are taken and then played as a third color (synergy decks went from 4.5 to 4.9 rares each). Next attempt: keep the outside card but
  lower its value to the bots and the suggested deck unless the pool has fixing, or replace the outside card with an on-color
  card when no splashable one is strong enough, and look at rares per deck before and after.
