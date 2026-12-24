# Experiment 057: an off-color card asks for its color, and which colors a deck stands for

**Alex, 23 Dec 2026**, asked whether an off-color card's supported score should count in a deck that cannot pay the
off-color part: "I think the supported score can be irrespective of whether the deck is in the main colors, think of it
instead as the engine can read 'hey, I should give them the ability to pay the off color cost.' Let's say I'm
green-white and I have Lingering Souls. The engine could offer the deck Godless Shrine, or it could offer Sylvan
Caryatid or some other way of producing any color of mana. Or even just Lay of the Land to let the drafter grab a Swamp".

And, asked whether the land for a two-color deck should be a dual of its pair: "It should be within the colors that are
currently represented in the maindeck. This includes off colors but not always hybrids. So like if I have Kitchen Finks
and the rest of my cards are red and green, my deck isn't currently going to care much about producing white mana. But I
will care if that card is Travel Preparations instead".

**Where it stood.** The score already counted (experiment 051). Nothing brought the mana: a deck holding such a card
and nothing that makes its color saw a card that makes it in 38 to 46% of its offers, by chance. A hybrid card counted
for both its colors, so Kitchen Finks made white look like a red-green deck's third color.

**Change.**
- `p.offWant`: the off colors of a two-color deck's main-deck cards that are not one of its two.
- `offColor.fix: { rate: 0.7, tries: 3 }`: while the deck holds such a card and nothing that makes the color, the land
  seat is called at 70% of offers for a way to make it, until three offers have carried one (then the drafter has said
  no). What counts, in his words: a land that makes the color beside one of the deck's two (weighted most), an
  any-color land, a creature or artifact the deck can cast that makes it, a spell that fetches a basic land.
- `ownLandFor(c, top, extra)`: a land that makes one of the deck's colors and an off color (or the third color of a
  three-color card) is a land for the deck. Lands that make both colors, or any color, count as before.
- `hybridOwn`: a hybrid card that one of the deck's two colors casts counts for the colors it shares with them only.
- "Why this?" says: "you hold Lingering Souls, which needs black mana to use in full, so one bundle carries a way to
  make it".

His three cards, checked: Kitchen Finks in red-green adds no white (before, its whole score counted as white too); Travel Preparations in
red-green asks for white; Lingering Souls in green-white asks for black.

**A fault found on the way.** "Basic land" anywhere in a card's text made it a source of every color, so the fifteen
lands that only name basic lands (Canopy Vista: "unless you control two or more basic lands") counted as any-color
lands, and so in last cycle's count of lands for a deck's colors. They make their two colors now. 22 cards lost the mark.

**Measure.** Of the drafts where a two-color deck holds an off-color card and nothing that makes its color: the share of
its offers that hold a card that does; the share of such drafts offered one; the share that took one.

**Result, 300 drafts a drafter** (power / synergy / loyal / random). Before is the cycle's starting engine; after is
this change alone on the same data (run X1).

| Measure | Before | After |
| --- | --- | --- |
| Drafts where the deck held such a card and nothing making its color | 13.0 / 17.3 / 11.0 / 13.3% | 14.3 / 11.3 / 17.0 / 10.7% |
| Offers to such a deck that hold a way to make the color | 43.6 / 38.0 / 44.8 / 45.5% | 85.7 / 79.8 / 70.3 / 78.5% |
| Such drafts offered one at all | 89.7 / 86.5 / 93.9 / 100% | 95.3 / 100 / 100 / 100% |
| Such drafts where the drafter took one | 76.9 / 57.7 / 57.6 / 72.5% | 88.4 / 73.5 / 74.5 / 90.6% |
| Offers holding any fixing land | 38.7 / 38.1 / 37.0 / 38.0% | 39.4 / 37.7 / 37.3 / 37.5% |
| Viable decks | 92.3 / 98.3 / 99.7 / 98.7% | 94.7 / 97.7 / 99.7 / 97.7% |
| Offers continuing the main thread | 85.9 / 85.7 / 84.6 / 85.8% | 85.8 / 85.9 / 85.9 / 85.6% |
| Lopsided offers | 1.8 / 2.2 / 1.8 / 2.0% | 1.9 / 1.7 / 1.4 / 2.0% |
| Pools with a third color in them (hybrid cards no longer make one) | 59.1 / 50.3 / 20.4 / 54.4% | 52.4 / 39.4 / 15.1 / 43.4% |
| Guardrails | all 27 | all 27 |

In a test of 40 drafts of a green-white deck holding Lingering Souls, each over its next four offers: a black source in
79% of offers with the rule and 56% without; every draft was offered one within four offers (37 of 40 without).

**After the critics** (cycle 025, six critics, twelve drafts). Four took an off-color card on purpose. Three saw a way to
pay at the next pick or in the same bundle (Claim // Fame came with Cinder Barrens; Archangel of Wrath's kicker had
payers at picks 4, 5, 7, 10 and 12; Vikya's red ability at 4, 5, 11 and 12). One did not: Strangling Soot (flashback
{5}{R}) in blue-black at pick 8, nothing that makes red until pick 12, because the deck already held one land that
picks a color as it enters. So the rule now wants two things that make the color in the deck (`sources: 2`) before it
stops. A second fault: a red-green deck with a five-color ability was shown lands for one of its colors and an off
color and never a red-green one, because those had been counted toward the floor of experiment 054. The floor counts
only a land for both main colors or any color again; off colors have this rule.

The cycle's final run: offers to such a deck that hold a way to make the color 76.5 / 84.0 / 68.4 / 83.3%; such drafts
offered one 98.1 / 100 / 92.9 / 100%; took one 87.0 / 82.7 / 61.9 / 84.8%.

**Decision.** Kept. The land seat's overall rate did not rise: the seat is aimed, not added.

**Not done.** His answer says the deck should be given "the ability to pay". It does not say the card should be offered
more often to decks without the color, and it is not: `offColor.weight` stays 0.5.

**To turn it off.** `offColor.fix: null` and `hybridOwn: false` (`off.json` in this folder).
