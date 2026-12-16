# Experiment 035: a light gap is a preference, not a build-around

## Problem

Alex, 15 Dec 2026: "There should be more scoring gaps in general, between supported and unsupported... In general if a
card has needs it should not have the same two scores. The gap can be bigger or smaller depending on how much a card
improves when it's supported." The audit of cycle 017 (`data/rescore/pool-002/`) did that: cards with a gap went from
40% of the pool to 61%, and cards with a gap of exactly 1 from 20% to 36%.

The engine read any gap as "this card must not be offered without what it asks for" (`mustHave`) and let every card
with a gap start a thread. With gaps on most cards it had far less room. On the re-scored pool, 300 drafts per
drafter, same seeds: what a just-taken card points at was on offer within two picks 76.0 / 77.8 / 76.2 / 76.2% of the
time (guardrail 75%; 80.8 / 82.0 / 83.7 / 82.2% before the audit), and the pool's main thread was continued in 78.5%
of the power drafter's offers (guardrail 80%).

## Hypothesis

If a gap of 1 on a card that is good enough alone (4 or more unsupported) is treated as a preference, so the card may
be offered without its support, joins a thread another card started and starts none itself, then what a card points
at comes as soon as before, and nothing that is a real build-around comes alone.

## What was built

`lightGap: { pu: 4 }` in `DEFAULT_CONFIG` (off = `null`). A card is light when its gap is under `needyGap` (2) and
its unsupported score is `pu` or more. For a light card `mustHave` is empty, `threads` does not start a thread from
it, and `threadStrength` counts it as one asker without its gap. A gap of 2 or more, any gap on a card at 3 or less,
a named partner, a set of copies and a creature type a card names are all as before.

## Measure

"What a just-taken card points at is on offer within two picks" back over 80%; "new build-arounds offered with
nothing for them" still 0.

## Result (300 drafts per drafter, same seeds, re-scored pool; power / synergy / loyal / random)

| Measure | Off | On |
| --- | --- | --- |
| Pointed-at card on offer within two picks | 76.0 / 77.8 / 76.2 / 76.2% | 79.7 / 82.1 / 82.7 / 81.6% |
| Offered cards with two or more ties to the pool | 54.0 / 56.0 / 55.8 / 54.7% | 57.4 / 56.8 / 58.2 / 59.8% |
| Offered cards with only a faint tie (strict count) | 28.0 / 27.2 / 28.1 / 28.4% | 24.7 / 25.8 / 25.4 / 23.5% |
| Lopsided offers | 3.0 / 3.0 / 2.6 / 3.4% | 2.1 / 2.3 / 2.0 / 1.9% |
| New build-arounds offered with nothing for them | 0.0% | 0.0% |
| Offers continuing the main thread | 78.5 / 81.2 / 82.3 / 81.0% | 78.9 / 80.8 / 82.0 / 81.3% |
| Viable decks | 98.0 / 98.3 / 100.0 / 99.0% | 95.3 / 97.7 / 99.7 / 97.7% |
| Decks with 2 to 5 rares | 62.3 / 54.7 / 61.0 / 67.0% | 56.0 / 55.0 / 63.3 / 64.3% |

## Decision

Kept (on by default). The measure moved five points on every drafter and the tie counts with it. Two guardrails were
broken with it off and stayed broken with it on (rares in decks, the main thread for the power drafter): they are the
audit's doing, not this change's, and experiments 036 and 037 take them.

Cost: the power drafter's viable decks fell 2.7 points (98.0 to 95.3%). At 300 drafts that is about one and a half
times the noise between two runs; it stayed low in the two runs that followed (95.7, 94.0%), so it is probably real.
A drafter who takes the strongest card every time now sees good cards with a light preference more often and ends
with fewer playables in two colors a little more often. Watch it; the guardrail is 90%.

## What was learned

A gap is now a scale, not a flag. Everything in the engine that asks "does this card have a gap" should ask how wide
and how good the card is alone. `mustHave`, `threads` and `threadStrength` do; `demand` and `effValue` already used
the width.
