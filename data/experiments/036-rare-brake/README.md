# Experiment 036: the rare brake

## Problem

Alex, 15 Dec 2026, asked the audit to move uncommons, rares and mythics up ("Rarity shouldn't correspond directly to
power of course but there's generally a correlation"). It did: rares 3.84 to 4.01 alone and 4.67 to 5.14 supported,
mythics 5.13 to 5.38 and 5.94 to 6.52. Offers weigh cards by their scores, so rares came more often and decks drifted
past five of them: 5.4 / 5.5 / 5.2 / 5.1 rares a deck, and 2 to 5 rares in 56.0 / 55.0 / 63.3 / 64.3% of decks
(guardrail: 60% for the synergy drafter; 70.0 / 66.7 / 65.3 / 70.0% before the audit).

## Hypothesis

The engine already slows rares once the pool's plan holds four (weight times 0.4). If it starts a step earlier and
holds harder at four, decks come back inside 2 to 5 without rares disappearing from early offers.

## What was built

`rareBrake: { at: 3, mult: 0.6, hard: 0.2 }` (off = `null`, which is the old single step of 0.4 at four): a rare's
weight is multiplied by 0.6 once the plan holds three rares and by 0.2 once it holds four.

## Result (300 drafts per drafter, same seeds, experiment 035 on in both)

| Measure | Off | On |
| --- | --- | --- |
| Rares per deck | 5.4 / 5.5 / 5.2 / 5.1 | 4.8 / 4.6 / 4.5 / 4.6 |
| Decks with 2 to 5 rares | 56.0 / 55.0 / 63.3 / 64.3% | 70.7 / 77.7 / 79.0 / 76.0% |
| Deck score | 117.5 / 119.2 / 118.6 / 115.0 | 116.8 / 117.1 / 117.6 / 114.9 |
| Viable decks | 95.3 / 97.7 / 99.7 / 97.7% | 95.7 / 98.7 / 99.7 / 98.7% |
| Pointed-at card on offer within two picks | 79.7 / 82.1 / 82.7 / 81.6% | 79.2 / 79.1 / 80.6 / 81.1% |

## Decision

Kept. Decks hold about four and a half rares, as before the audit, and more of them sit inside the band than before
it. Deck score gives back about a point of the six the audit added, which is the rares not taken. "Pointed-at card"
slipped a point or two on two drafters and is still over its line.

## What was learned

Any pool-wide move of scores by rarity moves how often each rarity is offered. The rare band is the dial that holds
it; check it first after an audit.
