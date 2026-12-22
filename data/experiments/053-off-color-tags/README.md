# Experiment 053: what an off-color card supplies only through its off color does not count without it

**Problem.** All six critics of cycle 023 (and three of cycle 022) reported the same thing in different drafts: an off-color card was dealt as a card of a theme, or counted as support, through the part of it the deck could not pay for.
- Tempest Hart in a `discard` bundle for black-green: its discard and draw come from the blue Adventure (C02).
- Kheru Dreadmaw in a sac-outlet bundle for black-red: its only sacrifice text costs {1}{G} (C06).
- Juniper Order Rootweaver in a counters bundle for red-white: the counter comes "if it was kicked" with {G} (C03).
- Tracker's Instincts at 100% support in green-white through "Flashback {2}{U}" (C04).
- Nacatl Hunt-Pride as evasion support through "{R}, {T}" without red (C05).
- Start // Finish and Warhost's Frenzy at 100% support in red-green through their black parts (C01).

Experiment 051 made this plainer: with no discount, the tags were all that was wrong.

**Hypothesis.** If each off-color card is read a second time with its off-color part taken out, and a deck without that color sees only the tags from that second reading, such cards stop being dealt for themes they cannot serve and stop counting as support, and nothing else moves.

**Change.** Setting `offColor.tags` (true).
- `stripOff`: the card without the other half or face, without an ability or keyword whose cost holds the off color, and without the sentences that depend on it ("if {B} was spent", "if it was kicked", "as long as you control a Forest").
- `prepareCards` reads that text too and keeps what the card still supplies (`baseEn`, `baseRoles`, `baseMakes`). 356 of the 427 off-color cards supply something only through the off-color part.
- For a deck settled on two colors that lacks a card's off color (and has no three-color card of it), `contributes` answers from those base tags, `profile` counts the deck's own such cards by them, and the lists of a theme's cards leave out a card that is in the theme only through the muted part. The card can still be offered as a card; it is not offered as that theme's card.
- "Why this?" adds what does not count ("without that color it does not count here for ...").

**Measure.** Off-color cards dealt in a theme's bundle to a deck without the color, whose only tie to that theme comes from the off-color part.

**Result.** 300 drafts a drafter, same seeds, the cycle's final data; power / synergy / loyal / random.

| Measure | Off | On |
| --- | --- | --- |
| Such cards (count in 3,600 offers a drafter) | 52 / 33 / 21 / 29 | 5 / 11 / 10 / 12 |
| As a share of off-color cards in a theme's bundle for a deck without the color | 24.3 / 19.0 / 14.3 / 16.5% | 3.4 / 7.5 / 6.1 / 7.6% |
| Offers continuing the main thread | 84.7 / 85.3 / 86.9 / 86.1% | 84.5 / 84.0 / 86.1 / 84.9% |
| Offered cards tied to the deck two ways or more | 59.4 / 61.8 / 62.7 / 62.1% | 60.0 / 63.7 / 60.5 / 62.2% |
| Viable decks | 95.3 / 99.3 / 99.7 / 97.7% | 94.7 / 98.7 / 99.7 / 98.7% |
| Most-offered card | 8.5% | 8.3% |
| Guardrails | all 26 | all 26 |

The cards left are in the bundle for another reason (a seat, the bundle's third card) and happen to carry the theme's tag in their muted part.

**Decision.** Kept.

**What is not covered.** A card with a hybrid cost and a colored ability carries no off color (Rakdos Guildmage's {3}{R} tokens in black-green, Torrent of Souls' "if {B} was spent" in blue-red: critics C02 and C04), so nothing of it is muted. A card that asks for either of two colors ("a blue or red permanent") is not an off-color card. Needs that come only from the off-color part still stand.

**To turn it off.** `offColor.tags: false` (`overrides-off.json`).
