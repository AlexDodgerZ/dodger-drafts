# Experiment 033: a companion's rule can be followed

## Problem

Alex, 11 Dec 2026, on the eleven companion cards: "The companions should be included. The engine does need to be aware
that companions have very strict deckbuilding requirements, so if a drafter gets a companion, the engine needs to make
sure it is possible for the drafter to follow the companion's requirement if they want to."

The engine treated a companion as a plain card (his flag #9 on Lutri, Pauper Otter: "synergy card without support").
Counted with `tools/companion_check.mjs` (new): each companion put into the bundle taken at pick 1, 4 or 7, the drafter
then taking the bundle with the most cards that follow its rule. Half the drafts ended without 23 spells in two colors
that follow the rule, and for the strict ones (odd or even costs, permanents at 2 or less, commons only) nearly all did.

## Hypothesis

If a companion is offered only while its rule can still be followed, and from then on two bundles of every offer are
made wholly of cards that follow it, a drafter who wants the companion can always finish a deck for it, and a drafter
who does not is left one bundle that goes elsewhere.

## What was built

- `prepareCards` keeps the rule's own sentence on the card (`companion`); `followsCompanion(rule, card, pool)` reads it:
  creature types (Kaheera), no repeated mana symbol (Jegantha), mana value 3 or more (Keruga), odd (Obosh), even
  (Gyruda), one shared card type, taken as the pool's commonest (Umori), commons only (Lutri, Pauper Otter), permanents
  at 2 or less (Lurrus), permanents with an activated ability (Zirda; `act` on the card, mana abilities and equip, crew
  and cycling count), different names (Lutri, the Spellchaser: only extra copies of a self-named card break it).
  Yorion's rule is a deck size, so every card follows it.
- **Open**: the pool's nonland cards that follow the rule, plus three for every pick to come, reach 24
  (`companions.need`). A bundle that would bring a companion that is not open is not built.
- **The companion's own bundle** and, once it is in the pool, **two bundles of each offer** (`companions.bundles`; the
  slots nearest the pool's colors) are mended: a card that breaks the rule gives its place to one of the same kind, as
  near in cost as the rule allows and no rarer, unless that breaks a thread, a pair or a seat. Among a slot's
  candidates, those that follow the rule whole are the ones offered.
- "Why this?" says what the rule is, how many of the pool's cards follow it, and which bundles keep to it.

## Measure

Drafts that end with 23 spells in two colors that follow the rule; offers with at least one and at least two bundles
that follow it whole. Everything else unchanged when no companion is involved.

## Result

Ten drafts for each companion at each point (110 a row), `node tools/companion_check.mjs 10`.

| Companion taken at | off | on |
| --- | --- | --- |
| Pick 1: offers with 1+ / 2+ bundles that follow | 54% / 31% | 98% / 88% |
| Pick 1: drafts ending with a deck that follows | 55% | 99% |
| Pick 4: offers with 1+ / 2+ | 57% / 33% | 99% / 88% |
| Pick 4: drafts ending with a deck that follows | 46% | 93% |
| Pick 7, where still open (75 of 110): offers with 1+ / 2+ | 64% / 42% | 97% / 88% |
| Pick 7, where still open: drafts ending with a deck that follows | 49% | 83% |

By companion with the setting on, taken at pick 1 / pick 4: Kaheera 100 / 80%, Jegantha 100 / 100, Keruga 100 / 100,
Obosh 100 / 70, Gyruda 100 / 90, Umori 90 / 100, Lutri, Pauper Otter 100 / 100, Lurrus 100 / 90, Zirda 100 / 90; Yorion
and Lutri, the Spellchaser always. Off, the strict ones read 0 to 50%. At pick 7 a companion is closed in a third of
drafts (Kaheera and the Pauper Otter in seven or eight of ten) and is not offered there.

Offers with no companion in any candidate bundle are the same card for card (40 drafts side by side: 404 of 414 offers
identical; the ten that differ follow a candidate bundle that held a companion).

## Risks

- A drafter following a strict companion chooses between two bundles a pick, not three.
- The misses at pick 4 are color: the count that opens a companion ignores which colors the following cards are in.
- The suggested deck does not build around a companion: it picks the best 23 as before.
- Yorion asks for a 60-card deck, which 36 drafted cards cannot fill well. Nothing is done for it.
- Zirda's test reads activated abilities from the text; an ability a card grants itself in quotes is missed.

## Decision

Kept, on by default: `companions: { need: 24, bundles: 2 }`. `{"companions": null}` turns it off.
