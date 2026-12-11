# Experiment 032: a weak card needs a reason

## Problem

Alex, 11 Dec 2026: "Weak cards can get offered, but ONLY when the synergy within a bucket or with the existing deck is
high. So for instance, you can offer Grizzly Bears, but there should be a reason to offer it instead of a 2 drop with
abilities. Don't offer a card like Grizzly Bears unless there's something that specifically works with it like Savage
Swipe."

Counted on the engine as the cycle began: 28% of offered nonland cards are worth 3 or less to the pool (the unsupported
score plus as much of the gap as the pool supports). About one in seven of those (4% of all offered cards) had nothing
that specifically works with it, in the bundle or the pool, and one bundle in ten held such a card.

## Hypothesis

If a weak card with no specific tie gives its place to a card of the same kind and about the same cost, and offers are
chosen among bundles with no such card left, weak cards arrive only with their reason and nothing else moves.

## What counts

- **Weak**: nonland, worth 3 or less to this pool (`weakNeedsReason.at`). Grizzly Bears is 2; the pool audit left 13,100
  of 25,245 nonland cards at 3 or less alone, so this is the low half of the pool, not a fringe.
- **A reason**: a bundle-mate or a pool card asks for what the weak card is, or the other way round, through a named
  type, a named card, an exact condition (Savage Swipe: a creature with power 2), or a tag at most 3,200 cards supply
  (`spec` 0.25). "Any noncreature spell" and "any creature" are not reasons.
- **A weak card that itself asks for something by name** (a gap need, a named card, a type) needs that very thing, from
  a source that really does it. This second version (R2) came from the critics, who drafted on the first (R1): Bride's
  Gown came with no Groom's Finery, PuPu UFO with no Town, Riverfall Mimic with no blue-red spell, each let through
  because some other card liked its type; Infectious Bite's single poison counter counted as support for poison.
- Left alone: lands, the card a land, removal or third-color seat brought, and a nod.

The swap (`buildBundle`): same creature-ness, within one mana value, in the bundle's colors, not itself bare, no rarer
than the card it replaces, and undone if it breaks the bundle's thread, pair or color rules. `nextOffer` then prefers
candidates with no bare card. "Why this?" names the reason when a weak card has no other sentence.

## Measure

Offered cards that are weak with nothing that specifically works with them (target under 1%; new guardrail). Nothing
else worse: viable decks, deck score, rares, thread, lands, removal, lopsided offers, most-offered card.

## Result

300 drafts per drafter (power / synergy / loyal / random), the cycle's final cards, rule off against rule on.

| | off | on |
| --- | --- | --- |
| Offered cards worth 3 or less to the pool | 28.5 / 28.6 / 28.2 / 27.8% | 25.0 / 24.4 / 25.0 / 24.5% |
| Weak with nothing that specifically works with them | 4.3 / 3.8 / 3.6 / 3.8% | 0.0 / 0.0 / 0.0 / 0.0% |
| The same, cards at 2 or less | 0.7 / 0.6 / 0.5 / 0.5% | 0.0% |
| Bundles holding such a card | 10.9 / 9.7 / 9.3 / 9.8% | 0.0% |
| Viable decks | 94.0 / 99.3 / 100 / 98.7% | 95.7 / 97.3 / 100 / 98.7% |
| Deck score | 110.4 / 112.3 / 112.0 / 109.7 | 110.6 / 113.1 / 112.8 / 110.2 |
| Decks with 2 to 5 rares | 70.0 / 62.7 / 65.0 / 69.0% | 71.0 / 63.0 / 70.0 / 71.7% |
| Offers continuing the main thread | 80.7 / 83.0 / 83.4 / 81.5% | 81.2 / 82.7 / 82.4 / 82.3% |
| Offers with a fixing land | 36.9 / 35.9 / 35.9 / 36.0% | 37.1 / 35.5 / 35.1 / 36.2% |
| Lopsided offers | 1.0 / 1.1 / 0.9 / 0.7% | 1.0 / 1.1 / 0.8 / 1.2% |
| Most-offered card (limit 10% of drafts) | 8.6% | 9.3% |
| Different cards ever offered | 76.3% of the pool | 73.6% |
| Offer speed, same hour | 128 ms | 140 ms |

Two things on the way there. R1 at 300 drafts held every guardrail, with the synergy drafter's decks with 2 to 5 rares
down from 66.7% to 60.3%. R2 without a rarity rule on the swap broke that guardrail (56.7% against 62.7% off): one swap
in eight put a rare in a common's place and one in twenty the reverse. With the swap held to the replaced card's rarity
the measure is back where it was (63.0%) and all 26 guardrails hold.

Where the reasons come from, 16 drafts on the shipped engine: of 418 weak cards offered, 163 ask for something a
bundle-mate supplies, 127 are what a bundle-mate asks for, 69 are what a pool card asks for, 57 ask for something the
pool has. By tag: a creature type 65, artifacts 46, graveyard 39, tokens 32, death triggers 28, graveyard abilities 22.

Critics (five, ten drafts, on R1): about 17 notes of praise for weak cards that came with their reason and about 12
complaints, nearly all of the kind R2 answers.

## Risks

- The loosest reason that passes is a broad tag met from the pool: an artifact for a pool with one card that asks for
  artifacts. Whether that is "specifically works with it" is Alex's call; `spec` 0.5 would stop artifacts, graveyard
  and tokens counting unless the weak card itself asks for them.
- A quarter of offered cards are still weak by score. The rule changes which ones, not how many.
- The most-offered card rose to 9.3% of drafts (limit 10%).
- 12 ms an offer.
- 2.7% fewer different cards are ever offered: the weak cards nothing asks for.

## Decision

Kept, on by default (`weakNeedsReason: { at: 3, spec: 0.25 }`), with the guardrail "under 1% of offered cards are weak
with nothing that specifically works with them".
