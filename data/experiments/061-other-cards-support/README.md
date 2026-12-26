# Experiment 061: a card is not its own support

**Problem.** Critic C02, cycle 025: "Other Wolves and Werewolves you control get +1/+1" read 20% supported with no other
Wolf in the pool, and Valentina Allegra de Fontaine counted herself as a Villain. The count of what a deck holds for a
need included the card that asks. Counted over the pool: 5,697 cards with a gap gave themselves some support, 363 of them
all of it (one Squadron Hawk was its own second copy, Higure its own Ninja, Ramosian Sergeant its own Rebel to fetch), and
2,503 of them have a gap of two or more.

**Hypothesis.** If a card's support counts only the deck's other cards, a lone payoff is valued at its unsupported score
and the offers that bring its support are unchanged or better.

**Measure.** `supportFraction` of each card in a deck of that card alone (should be 0 unless the need is devotion or the
deck's colors); the simulator's guardrails; "supported at its own level", the share of a deck's gap cards that have what
they ask for, which the same change makes stricter.

**Change.** `otherSupport`. In `supportFraction` and `supportAtOwnLevel`, what the card itself adds to a tag's count is
taken off when the card is in the deck being counted. Devotion keeps the card's own mana symbols (the rules count them)
and `multicolor` counts the deck's colors, so those two are left whole.

## Result (300 drafts per drafter, both runs on the cycle's rules and data with experiments 059 and 060 on)

| Measure (power / synergy / loyal / random drafter) | Off | On |
| --- | --- | --- |
| Cards that count themselves, alone in a deck | 5,697 | 268 (devotion and deck colors) |
| Viable decks | 96.7 / 99.0 / 100 / 99.0% | 98.0 / 98.7 / 99.3 / 98.3% |
| Offers continuing the main thread | 85.2 / 85.1 / 85.9 / 86.0% | 84.3 / 86.3 / 87.4 / 84.8% |
| What a just-taken card points at, within two picks | 77.4 / 76.4 / 78.1 / 75.9% | 75.6 / 76.0 / 76.7 / 75.7% |
| Gap cards in decks that have what they ask for (stricter when on) | 49.0 / 62.2 / 61.2 / 61.0% | 49.3 / 61.6 / 62.2 / 62.8% |
| Lopsided offers | 1.9 / 1.6 / 2.0 / 1.8% | 1.9 / 2.2 / 1.4 / 1.9% |
| Most-offered card (Scrapwork Mutt), share of drafts | 8.4% | 9.8% |
| Guardrails | all 28 hold | all 28 hold |

**Decision: kept.** The count is now what Alex's definition of "supported" says (16 Dec 2026: Kor Duelist with about three
Equipment, a prowess creature with about seven noncreature spells: the other cards), and nothing else moved beyond the
draw. Decks hold what their gap cards ask for as often as before though the bar is higher.

**What was learned.** Self-support was everywhere and mostly small (one card toward a count of four or more); where the
count is one (a tutor's target, a second copy) it made the card look met when it stood alone. The most-offered card read
9.8% in this run and 8.4% in its pair, with 9.8% in the cycle's starting run: it sits near its limit of 10% whatever this
setting is. Turn the rule off with `otherSupport: false`.
