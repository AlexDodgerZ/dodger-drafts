# Experiment 028: the thread woven into several bundles

## Problem

Alex, 10 Dec 2026: "it's awesome that you can consistently see packs that fit with the theme established in the first
choice. But I think maybe what's happening is a bit too often is this: Let's say I first pick three infect cards. Basically
every set of offerings I get from then on is: one pack that has three infect/poison cards, and two others that focus on
different things. What I want is sometimes maybe we have 2-3 packs that have 1 or 2 infect cards and then have cards that
pull at a different synergy thread. For instance ... one of the packs is Stinging Hivemaster + a couple sacrifice cards, or
Plague Myr + Myr Battlesphere, or Skithiryx, the Blight Dragon + Caustic Exhale. You can still sometimes have three cards all
from a single synergy but just mix it up more. The end state decks we target for might want like 2-4 different synergy
threads".

New measures in `engine/sim.mjs` say the same. Of the offers made to a pool with a main thread, 67-70% held a bundle of
three thread cards and 15-16% had the thread spread over two or three bundles with no bundle of three. Of the bundles
holding one or two thread cards, 55-57% also held a pair of cards joined by some other tag.

## Hypothesis

If about half the time the thread's slot is built as a woven bundle, and one or two more bundles of the offer are woven
too, the thread arrives spread out about a third of the time and the partly-on-thread bundles hold a real second synergy,
without costing the thread its place or the deck its quality.

A woven bundle starts from one thread card and reads that card's own data for a second link: something it asks for that is
not the thread (Stinging Hivemaster asks for a sacrifice outlet), something it supplies that another card asks for (Plague
Myr is a Myr for Myr Battlesphere), or its creature type (Skithiryx is a Dragon for Caustic Exhale). The partner is drawn
from that link; the third card is a second thread card (form W1) or a second card on the new link (form W2). The offer
avoids two woven bundles that use the same second link, and remembers the last four links so the same one does not return
every pick. A woven bundle in an ordinary slot still carries that slot's land, removal or third-color card in its third seat.

Setting: `threadWeave: { rate, three, both }`: how often the offer weaves, how often into all three bundles instead of
two, how often the second woven bundle keeps two thread cards.

## Measure

Offers with the thread spread over two or three bundles: from 15% to 25% or more. Offers with a bundle of three thread
cards: from about 68% to under 60%, and not to zero. Partly-on-thread bundles holding a second synergy: up. Guardrails
hold, above all "80%+ of offers continue the pool's main thread", viable decks, deck score.

## Risk

- Woven bundles take ordinary slots, and the seats (land, removal, third color) live in ordinary slots.
- A bundle of two half-ideas may be worth less than a bundle of one whole idea.

## How to turn it off

`threadWeave: null` in `DEFAULT_CONFIG` (and `thirdSeat: 0.5`, its value before this experiment).

## Result

300 drafts per drafter (power / synergy / loyal / random), the same engine and data with the setting off and on.

| Measure | Off | On, first build | On, seats carried | On, seats carried, `thirdSeat` 0.7 |
| --- | --- | --- | --- | --- |
| Offers with a bundle of three thread cards | 67 / 68 / 70 / 70% | 52 / 56 / 54 / 57% | 52 / 57 / 56 / 55% | 53 / 57 / 56 / 54% |
| Offers with the thread spread, no bundle of three | 16 / 14 / 16 / 15% | 34 / 29 / 29 / 29% | 34 / 28 / 29 / 29% | 32 / 28 / 30 / 29% |
| Partly-on-thread bundles with a second synergy | 57 / 55 / 58 / 56% | 72 / 70 / 71 / 71% | 72 / 70 / 73 / 70% | 72 / 70 / 72 / 70% |
| Offers continuing the main thread (80%+) | 81 / 82 / 83 / 83% | 83 / 83 / 82 / 83% | 83 / 84 / 84 / 83% | 83 / 83 / 84 / 82% |
| Viable decks | 91 / 98 / 100 / 97% | 92 / 97 / 99 / 97% | 93 / 98 / 100 / 96% | 92 / 97 / 100 / 97% |
| Deck score | 118.3 / 120.5 / 120.7 / 117.6 | 118.2 / 120.4 / 120.6 / 117.5 | 118.7 / 120.2 / 120.8 / 117.4 | 118.2 / 120.8 / 120.4 / 116.7 |
| Late offers with no card of a three-card third color (under 55%) | 40 / 44 / 48 / 46% | 52 / 53 / 57 / 56% | 52 / 53 / 53 / 50% | 44 / 45 / 41 / 44% |
| Drafts with a fixing land in two or fewer offers (under 6%) | 2 / 3 / 2 / 1% | 5 / 5 / 3 / 4% | 4 / 5 / 4 / 2% | 4 / 0 / 3 / 2% |
| What a just-taken card points at, on offer within two picks (75%+) | 83 / 83 / 84 / 84% | 80 / 81 / 83 / 80% | 82 / 80 / 83 / 82% | 82 / 83 / 82 / 83% |

The first build broke the third-color guardrail: woven bundles took the slots the seats use. Letting a woven bundle in an
ordinary slot carry the slot's seat brought it back inside the limit but ten points worse than before, on a rate Alex had
just called fine ("I think the third color card rate is fine for now"). Raising the seat's chance from every second offer
to seven in ten put it back where it was. (The last column was run after this cycle's tag rules went in, so its other rows
differ from the third column by the data as well.)

## Decision

Kept, with `threadWeave: { rate: 0.5, three: 0.25, both: 0.5 }` and `thirdSeat: 0.7`. The thread comes spread over two or
three bundles in about three offers in ten (it was about one in seven), a bundle of three thread cards in a little over
half (it was two thirds), and nothing else moved outside the noise. New guardrail: spread in 22%+ of the main thread's
offers, a bundle of three in under 62%.

What it does not do yet: the second link is whatever the lead card's tags give, weighted toward links the pool already
has, so it is only as good as the tags. A weak link (a broad one such as "instants and sorceries") makes a bundle that
reads as one thread card and two strangers.

## Addendum, cycle 014

Alex, 10 Dec 2026: "Maybe a little more weaving? Like 60-40", and "I don't think there needs to be a hard cap. You don't
always need to have a thread that's completely about something else."

- `threadWeave.rate` 0.5 -> 0.75. No cap on how many bundles the thread may touch.
- Tags of one family are one thread (`FAMILIES`, `familyOf` in the engine; setting `threadFamilies`): a woven bundle's
  second link has to be outside the thread's family, and a "fresh" bundle is fresh by family. Before this a sacrifice
  thread was "woven" with death triggers and counted as two synergies.
- When every slot is woven, the first woven bundle carries the seats (land, removal, third color). Without this a rate
  of 0.8 broke the guardrail on drafts that see a fixing land in two or fewer offers (8% for the random drafter).
  A fired land seat still ends with a fixing land in only 69% of ordinary bundles and 56% of woven ones, so
  `landPace` went to `[0.2, 0.42, 0.7, 1]` and `thirdSeat` to 0.85 to make up for it. Mending the swap itself is on
  the backlog and comes before any further rise in the rate.

300 drafts per drafter (power / synergy / loyal / random), cycle 013's final engine against cycle 014's:

| Measure | Cycle 013 | Cycle 014 |
| --- | --- | --- |
| Thread spread over two or three bundles, no bundle of three | 33.4 / 29.4 / 29.4 / 28.3% | 41.3 / 37.9 / 37.1 / 37.8% |
| A bundle of three of the main thread | 51.8 / 55.3 / 55.1 / 56.2% | 42.5 / 50.5 / 48.3 / 46.7% |
| Partly-on-thread bundles that hold a second synergy | about 71% | 79-80% |
| Drafts that see a fixing land in two or fewer offers | 3.3 / 4.0 / 0.7 / 4.0% | 2.7 / 5.3 / 1.7 / 2.7% |

By family the picture is less woven than by tag: a bundle of three cards of the main thread's family is on offer in
52-57% of offers, two such bundles in 11-13%. That is about 45-55, not yet the 60-40 he asked for.
