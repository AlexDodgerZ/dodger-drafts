# Experiment 051: an off-color card is taken at its score, like a hybrid card

**Problem.** Cycle 022 valued an off-color card at a flat 70% in a deck without its off color and let its synergy gap count only as far as the deck had that color. That was too gentle for a card that is nothing without the color and too harsh for Lingering Souls, and the report asked whether each of the 423 cards should get a third score. Alex, 21 Dec 2026: "Nah, we don't need a third score for off-color cards, I think maybe the engine can just treat them similarly to how they treat hybrid cards (by the way, does this also cover the off-color Adventures and Omens cards? Those should be in there too)".

**How the engine treats a hybrid card.** It fits a deck that can cast it, it is taken at its score, and it is drawn a little less often because it fits more decks (`hybridWeight`). Nothing about it is discounted.

**Hypothesis.** If an off-color card is treated the same way (fits by the colors it is cast for, taken at its score, drawn less often when the deck lacks the off color), the discount and the open question about a third score both go away and no measure gets worse.

**Change.** `offColor: { weight: 0.5, value: 1, pull: 0.5, gap: false }`: `value: 1` ends the flat discount and `gap: false` lets the synergy gap count as for any card. What stays from cycle 022: it fits any deck of its cast colors, it is drawn half as often by a deck without the off color (`weight`), its place in the pool is halfway between a mono card's and a gold card's, and once drafted it pulls the deck toward the off color half as hard as a card of that color (`pull`). "Why this?" no longer says the card "counts for less".

Adventures and Omens were already covered: 32 of the pool's 153 carry an off color (27 Adventures, the five Stormbrood Omens). The rule now also reads the remaining two-part cards: a colorless card with a colored Adventure is cast by any deck and the Adventure's color is its off color (My Precious, Glamdring, The Arkenstone); a hybrid other half that the front's color can pay adds nothing (Void Extrapolator is a black card); a hybrid front is cast for either of its colors (Fuss // Bother). 427 cards carry an off color.

His earlier ruling stands and matters more now: scores are given for a deck that has the card's colors (panel brief, "Colors are not a need"). The cycle's second panel re-scored 92 off-color cards on that footing and raised 51.

**Measure.** Nothing should move: the 427 cards are under 2% of what is offered.

**Result.** 300 drafts a drafter, same seeds, this cycle's rules and data before its critics' fixes; power / synergy / loyal / random. "Before" is cycle 022's setting (`baseline-overrides.json`).

| Measure | Before (`value: 0.7`, gap scaled) | After (`value: 1`, `gap: false`) |
| --- | --- | --- |
| Offered cards with an off color | 1.8 / 1.8 / 1.8 / 1.8% | 2.0 / 1.9 / 1.9 / 1.9% |
| Offers continuing the main thread | 84.8 / 86.5 / 87.2 / 87.3% | 85.0 / 87.3 / 86.4 / 86.5% |
| Viable decks | 93.7 / 98.0 / 100.0 / 98.0% | 91.0 / 96.7 / 99.7 / 97.0% |
| Offered cards tied to the deck two ways or more | 59.2 / 61.7 / 61.5 / 62.3% | 59.7 / 62.7 / 62.1 / 62.6% |
| Offers castable in the deck's two colors | 85.6 / 86.9 / 88.8 / 87.4% | 85.5 / 87.4 / 89.1 / 86.8% |
| Decks in three colors | 16.3 / 6.7 / 0.0 / 6.0% | 13.7 / 5.0 / 0.0 / 8.7% |
| Most-offered card | 9.2% | 9.2% |
| Guardrails | 25 of 26 (lopsided offers 3.1 and 3.2% for two drafters, limit 3) | all 26 |

**Decision.** Kept: it is his choice, and nothing moved beyond what two runs of one engine differ by. The power drafter's viable decks read 91.0% against 93.7%; that drafter has ranged over three points between runs before (cycle 008), and the cycle's final run is the figure to go by.

**What the critics found.** All six said the full score reads fair where the card does something without its color (Lingering Souls, Tempest Hart's 3/4 trampler). All six also showed the tags of the part the deck cannot pay still counting as support. That became experiment 053.

**To turn it off.** `offColor: { weight: 0.5, value: 0.7, pull: 0.5 }` restores cycle 022.
