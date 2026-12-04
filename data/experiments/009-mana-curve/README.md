# Experiment 009: a good curve should be easy to end up with

**Problem.** Alex, 4 Dec 2026: "As I draft, I notice I end up with a higher than average mana curve if I don't pay attention to
it. I would like the draft to be a little more mana curve-aware… (average cost of a really good limited deck is usually somewhere
between 2 and 3). Don't need to go overboard with this."

**What was wrong.** The offers drew cards at the rate the whole card pool has them. The pool's nonland cards average 3.4 mana, and
the stronger a card is scored the more it costs (cards scored 7 or more average 4.5), so bundles built around strong cards ran
expensive. The engine's own curve target for a deck averaged 3.4 as well. And the deck builder picked by score alone, so it played
the expensive cards and benched cheap ones (critic C07, cycle 004: two pools with 12 and 15 cards at one or two mana got suggested
builds averaging 3.3). Simulated drafters, who ignore the curve the way Alex describes, ended at 3.45-3.5; one deck in thirty
averaged between 2 and 3.

**Change.** Three small levers, all in `DEFAULT_CONFIG`:
- `mvWeight`: how often a nonland card is drawn, by mana value: 1.2 at one, 1.3 at two, 1.1 at three, 0.92 at four, 0.75 at five,
  0.6 at six, 0.5 at seven or more.
- `curveTarget` for a 23-spell deck: 2.5 / 7.5 / 6 / 4 / 2 / 1 (was 1.5 / 5.5 / 4.5 / 4 / 2.5 / 2). It already steered offers in
  the player's colors toward the buckets the pool is short of.
- Deck builder: `deckLean` 0.15 (a card counts 0.15 more per mana under three, less per mana over) and `deckTopCap` 4 (a fifth card
  at five mana or more counts one point less).

**Measures (new in the sim).** Average mana value of the suggested deck, of the pool, of everything offered; share of decks that
average between 2 and 3; deck cards at two or less and at five or more.

## Result (100 drafts per drafter, same seeds, `ab-100.txt`)

| Measure | Before | After |
| --- | --- | --- |
| Deck average mana value | 3.47-3.51 | 2.98-3.03 |
| Decks averaging between 2 and 3 | 1-6% | 47-55% |
| Offered cards' average mana value | 3.33-3.35 | 2.98-3.03 |
| Deck cards at 2 mana or less | 7.2-7.4 | 9.7-10.0 |
| Deck cards at 5 mana or more | 5.5-6.1 | 3.1-3.4 |
| Viable decks | 97-100% | 97-100% |
| Deck score | 118.8-122.4 | 116.0-119.2 |
| Decks with 2-5 rares | 72-80% | 79-90% |

All guardrails hold. Deck score falls about three points, and that is by construction: the score adds up card ratings, and the
expensive cards are the highly rated ones. It is not a sign of worse decks.

A stronger setting was tried first in a scratch copy (`ab-80-stronger-scratch.txt`: weights 1.25 / 1.35 / 1.1 / 0.9 / 0.7 / 0.55 /
0.45, lean 0.2): decks averaged 2.93-2.99 and 55-70% landed between 2 and 3. The milder one was **kept**, because he asked not to
go overboard: a drafter who ignores the curve now lands at about 3.0, and one who minds it can go lower.

**If it feels too cheap or not cheap enough:** `mvWeight` is the dial. The stronger row above is one step further.
