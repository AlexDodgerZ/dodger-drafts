# Experiment 029: pickier offers, cards with several real ties preferred

## Problem

Alex, 10 Dec 2026: "can we have the decisionmaking be a little bit more picky about what offers to make? For instance
I've noticed you might get a sentence that's like 'Noncreature spell for X'. Well there are a lot of noncreature spells, so
potentially we could up the percentage of cards that ought to be multi-threaded. It's totally okay to offer cards that can
potentially expand into new threads too, that's fine." And: "I also want to make sure that many different potential threads
are being tracked simultaneously and the engine notes as many potential points of synergy with what's already in the pool as
possible."

The engine did count ties, but every tie counted the same. A card got the same boost for feeding a need whether the need
was "a sacrifice outlet" (about 420 cards supply one) or "a noncreature spell" (thousands do).

A new measure, the link score, says how a card is tied to a pool: for each thing a pool card asks for that the card
supplies, as much as the tag is specific (800 divided by the number of cards that supply it, between 0.15 and 1) and the
supply is strong (a small one-off source counts 0.4); plus 1 for each thing the card asks for that the pool supplies well,
0.5 if only a little. Before the change, of the nonland cards offered from the fourth offer on, 40-44% scored 2 or more
(tied in at least two real ways), 31-32% scored 1 to 2, 20% had only a faint tie, and 5-8% had none.

## Hypothesis

If feeding a need counts for as much as the tag is specific, and a card gets more weight for each real tie past the first
(up to two more), more of what is offered is tied to the pool in several ways and less of it only by something broad,
without hurting decks or variety much.

Setting: `pickyLinks: { floor, multi }`. `floor` is the least a broad tie can count (as a share of a specific one); `multi`
is the extra weight per real tie past the first.

## Measure

Cards with two or more real ties: up by five points or more. Cards with only a faint tie: down. Guardrails hold; watch the
most-offered card (limit 10% of drafts) and how many different cards are offered at all, because preferring well-connected
cards concentrates offers.

## How to turn it off

`pickyLinks: null` in `DEFAULT_CONFIG`.

## Result

300 drafts per drafter (power / synergy / loyal / random), same engine and data.

| Measure | Off | `{0.3, 0.35}` | `{0.2, 0.6}` (with more weaving) |
| --- | --- | --- | --- |
| Offered cards with two or more real ties | 40 / 42 / 44 / 43% | 49 / 50 / 52 / 51% | 54 / 57 / 56 / 55% |
| With one | 32 / 32 / 31 / 31% | 28 / 28 / 27 / 27% | 26 / 25 / 26 / 27% |
| With only a faint tie | 20 / 20 / 20 / 20% | 17 / 17 / 17 / 17% | 14 / 14 / 15 / 15% |
| With none | 8 / 6 / 5 / 6% | 7 / 5 / 4 / 5% | 6 / 4 / 4 / 4% |
| Viable decks | 94 / 98 / 100 / 97% | 94 / 97 / 99 / 97% | 94 / 100 / 100 / 99% |
| Deck score | 118.6 / 120.5 / 120.0 / 117.1 | 118.4 / 120.9 / 120.3 / 117.7 | 118.2 / 120.4 / 120.2 / 116.9 |
| Different cards offered at least once (of 26,686 with copies) | 20,901 | 20,546 | 20,166 |
| Different cards that made a deck | 10,036 | 9,778 | 9,471 |
| Most-offered card (limit 10% of drafts) | 8.0% | 8.6% | 9.7% |

The stronger setting buys five more points of well-tied cards at the cost of 6% of the cards that ever make a deck and a
most-offered card at the edge of its limit.

## Decision

Kept at `{ floor: 0.3, multi: 0.35 }`: "a little bit more picky". Half of what is offered from the fourth offer on is now
tied into the pool two ways or more (it was about 42%), and one card in six has only a faint tie (it was one in five). New
guardrail: 45% or more with two real ties, under 19% with only a faint one.

The same link score is what "Why this?" now lists, card by card, so what the engine weighs and what it says are one thing.

Not done: the score reads ties from tags, so it is only as right as the tags. A tie the tags do not know (a creature with
power 1 for a card that wants small creatures) counts nothing, and a tie they overstate counts in full.
