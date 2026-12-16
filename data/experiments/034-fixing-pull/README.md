# Experiment 034: a card that asks for fixing brings fixing lands

## Problem

Alex, 15 Dec 2026, notes on Conclave Cavalier, Rite of the Moth and Liesa, Forgotten Archangel: a gold card with
three or more colored mana symbols should have a fixing need. The need exists now (854 cards ask, 1,744 supply), but
lands reach an offer through the land seat, which did not know about it: offers to a pool holding such a card held a
fixing land 34% of the time, the same as any offer (36%).

## Hypothesis

If the land seat fires more often while the pool holds a card that asks for fixing, the player who took Liesa sees a
land for her sooner, and nothing else moves, because the seat already picks a land the pool can use.

## What was built

`fixingPull: { mult: 1.6 }` (off = `null`): the land seat's chance is multiplied by 1.6, capped at 0.95, while the
pool holds a card whose needs include `fixing`. "Why this?" says so on the land's bundle. The simulator counts offers
to such pools and how many hold a fixing land.

## Result

First run, on the scores as they were before the audit of this cycle: the measure moved (35% to 43%), and "2 to 5
rares in 60% of the synergy drafter's decks" fell to 59.7%, under its line. Fixing lands are often rare, and decks
were already at the top of the band. Not decided then.

Second run, on the final card data with experiments 035 to 037 in (300 drafts per drafter, same seeds; power /
synergy / loyal / random):

| Measure | Off | On |
| --- | --- | --- |
| Offers to a pool with a fixing-asker that hold a fixing land | 34.1 / 35.1 / 33.6 / 34.0% | 42.8 / 42.6 / 42.9 / 44.3% |
| All offers with a fixing land | 36.3 / 36.5 / 35.8 / 35.4% | 38.2 / 37.8 / 38.3 / 37.0% |
| Drafted lands played, per deck | 1.63 / 1.11 / 1.25 / 1.26 | 1.88 / 1.13 / 1.30 / 1.46 |
| Decks with 2 to 5 rares | 73.0 / 75.3 / 77.7 / 82.7% | 75.7 / 74.3 / 78.3 / 83.0% |
| Viable decks | 94.0 / 98.0 / 99.3 / 98.7% | 96.3 / 96.0 / 99.0 / 98.3% |
| Offers continuing the main thread | 87.2 / 87.0 / 87.0 / 87.6% | 84.9 / 87.1 / 88.8 / 87.6% |
| Guardrails | all 26 hold | all 26 hold |

## Decision

Kept. A fixing land comes in 43% of offers to a pool that holds a card asking for it, from 34%, and with the rare
brake of experiment 036 the rare band holds. Turn it off with `fixingPull: null`.

## What was learned

A need that lands supply does nothing until a seat reads it: lands do not come through the weights that bring other
suppliers. And a change that brings rare lands needs the rare band checked.
