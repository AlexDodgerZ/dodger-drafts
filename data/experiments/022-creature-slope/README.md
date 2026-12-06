# Experiment 022: lean harder toward creatures when the pool is behind

**Problem.** After each of the last two cycles' rule changes the power drafter's viable decks came out lower (91% to 88%,
94% to 90%), and the decks that fail have fewer than eleven creatures.

**Change tried.** `creatureSlope: 0.14` (from 0.08): how hard every bundle leans toward creatures when the pool is behind
its target of fifteen.

## Result (300 drafts per drafter; `off-300.txt`, `on-300.txt`; both with experiments 020 and 021 on)

| Measure (power / synergy / loyal / random drafter) | Off | On |
| --- | --- | --- |
| Pools that end with fewer than 13 creatures | 2.7 / 0.7 / 0.7 / 0.7% | 0.7 / 0.3 / 0.3 / 0% |
| Suggested decks with fewer than 11 creatures | 9.0 / 1.7 / 0.3 / 1.3% | 9.0 / 2.0 / 0.3 / 1.7% |
| Viable decks | 90.3 / 98.0 / 99.7 / 98.7% | 90.7 / 98.0 / 99.7 / 98.3% |

**Not kept.** It gave the pools more creatures and the decks no more. So the power drafter's short decks are not for want
of creatures on offer: 97% of its pools hold thirteen or more. That drafter takes the strongest bundle whatever its color,
its creatures end up spread over three or four colors, and a two-color deck cannot play them. That is the drafter, not the
offers; the setting stays at 0.08. What this leaves open is why the figure moved after rule changes at all; it may be the
draw (two points either way at 300 drafts), and the three drafters that follow a plan did not move.
