# Experiment 058: no whole bundle three offers running, whichever theme

**Alex, 19 Dec 2026.** "One whole bundle of a theme right after you start is okay sometimes, shouldn't happen all the
time. Definitely shouldn't have a whole bundle of a theme 3+ picks in a row".

**Problem.** Experiment 049 stops one theme from filling a whole bundle three offers running, and by that count the
simulator reads 0 to 0.7% of drafts. Critics still report the run, in two cycles:

- cycle 024, C06, a blue-black deck: a whole bundle at picks 10, 11 and 12, all labelled graveyard; by the engine's test
  they are graveyard, Zombies, graveyard;
- cycle 024, C04, a Humans deck: Soldiers at pick 6, Humans at 7, two Humans and a Soldier payoff at 8;
- cycle 025, C06: discard at picks 2, 3 and 4 under the labels toolkit, madness and discard;
- cycle 025, C02: madness and discard alternating from pick 2 to 7.

To the player these are one deck's theme coming whole every time. To the engine they are different families, so no
family runs three times.

**Measure, new in `engine/sim.mjs`.** Drafts with three offers running that each hold a bundle wholly of one of the
deck's themes, whichever theme. On the cycle's starting engine: 51 to 67% of drafts.

**Hypothesis.** If, after two offers running that each held such a bundle, the third holds none (its theme bundles come
woven with a second theme), the run disappears and the deck's main thread is still continued.

**Change.** `wholeRun.any`. With it, two offers running with a whole bundle of any of the deck's families ban every
family for the next one: the thread plan weaves those bundles, the balancer penalises a set that still holds one, and a
chosen bundle that is still whole is opened up the way experiment 049 does.

**Result, 300 drafts a drafter** (power / synergy / loyal / random), the same engine and data, setting off and on:

| Measure | Off | On |
| --- | --- | --- |
| Drafts with a whole bundle of any theme three offers running | 54.0 / 67.0 / 65.0 / 65.3% | 0.0 / 0.7 / 1.3 / 1.0% |
| ... of the same theme (experiment 049's count) | 0.0 / 0.0 / 0.0 / 0.3% | 0.0 / 0.3 / 0.7 / 1.0% |
| Offers that hold a whole bundle | 44.7 / 51.3 / 51.1 / 51.9% | 42.2 / 45.2 / 44.4 / 43.8% |
| Offers continuing the main thread | 84.1 / 85.0 / 85.9 / 85.9% | 85.4 / 86.5 / 86.0 / 86.6% |
| Offers continuing a thread just started | 91.9 / 92.3 / 93.1 / 92.2% | 93.1 / 92.6 / 93.6 / 92.9% |
| Late offers continuing the second theme | 65.5 / 68.0 / 66.6 / 64.9% | 68.0 / 65.6 / 65.3 / 65.5% |
| Offered cards tied to the deck two ways or more | 64.3 / 66.1 / 66.0 / 67.6% | 64.2 / 66.3 / 65.0 / 66.3% |
| Viable decks | 95.0 / 97.7 / 99.3 / 99.3% | 95.0 / 98.3 / 99.3 / 98.3% |
| Lopsided offers (limit 3%) | 2.1 / 1.9 / 1.8 / 1.9% | 2.2 / 2.7 / 2.2 / 2.6% |
| Most-offered card, share of drafts (limit 10%) | 9.1% | 9.7% |
| Guardrails | all 27 | all 27 |

What it costs: about six offers in a hundred lose their whole bundle (the theme comes as two cards with a third from
another theme), lopsided offers rise by about half a point, and the most-offered card comes nearer its limit.

The cycle's final engine and data, both ways (runs F and F58): the run falls from 52.7 / 68.0 / 63.3 / 64.3% of drafts
to 0.3 / 0.3 / 1.0 / 1.7%; offers continuing the main thread 84.5 / 87.3 / 86.5 / 86.1% against 83.4 / 86.1 / 86.7 /
84.7%; lopsided offers 1.5 / 1.9 / 1.6 / 2.1% against 2.1 / 2.4 / 2.6 / 2.4%; and the most-offered card (Scrapwork
Mutt) goes from 9.8% of drafts to 10.0%, which is the limit: the guardrail "most-offered card in under 10% of drafts"
breaks.

**Decision.** Not shipped: off by default. It does what it is meant to and the run is gone, but a change that breaks a
guardrail does not ship, and whether a run across different themes of one deck is the pattern Alex meant is his to say
(asked in `docs/cycles/025.md`). If he says yes, the most-offered card has to come down first: Scrapwork Mutt is tied
to so many themes (artifacts, discard, graveyard, unearth) that it is dealt in one draft in ten either way.

**To turn it on or off.** `wholeRun: { startRate: 0.5, run: 1, any: true }` (`overrides.json` in this folder) or `any: false`.

**Closed, 25 Dec 2026.** Asked whether a run across different themes of one deck (graveyard, Zombies, graveyard) is the
pattern he does not want, Alex said: "No that pattern is good, we should have some amount of that". The setting stays
off, critics no longer report such a run, and the simulator keeps printing the figure for reference.
