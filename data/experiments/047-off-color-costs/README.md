# Experiment 047: off-color costs sit between mono and gold

**Problem.** Alex, 19 Dec 2026: "consider off-color costs and abilities. So for example, Norman Osborn is currently counted as a mono blue card. But in order to take full advantage of the card you need to be Grixis. Another example is Lingering Souls. These are less restrictive than a gold card because even if you don't find black mana you can still use Lingering Souls to some extent, but those requirements should be considered. They should be treated as somewhere in between mono color and gold."

The engine read a card's colors two ways and both were wrong for these cards. Lingering Souls ({2}{W}, flashback {1}{B}) had Scryfall's color identity, white and black, and was a gold card: never offered to a white deck without black. Norman Osborn ({1}{U}, {1}{U}{B}{R} to transform) had been cut down to its cost by an older rule for three-color identities, and was a plain blue card whose need for black and red nothing knew about.

**Hypothesis.** If a card is cast for the colors of its cost and carries the other colors its text asks for as *off colors*, fits any deck of its cast colors, and counts for less in a deck without the off colors, then these cards reach the decks that can use part of them and are valued for what that deck gets, without anything else moving.

**Change.** Setting `offColor: { weight, value, pull }`; `prepareCards` gives such a card `offc`.
- Off colors are read from the mana symbols in the card's own text outside reminder text: ability costs, flashback and kicker costs, "if {B} was spent", the other half or face's cost, and "as long as you control a Forest" on a red card. Mana a card makes is not a cost. Hybrid and Phyrexian symbols are left out (they can be paid another way), and so are cards with a hybrid or colorless cost.
- 423 cards. Of the 332 found by symbols in abilities and extra costs, 110 had been read as mono-colored and 222 as gold; the other 91 are second halves and faces, which had been gold.
- Fit: by cast colors. In the draw for a deck, `weight` (0.5) of its usual rate when the deck has none of its off colors, sliding to full when it has all. In value, its gap between alone and supported counts only as far as the deck has the off colors, and the whole is then taken at `value` (0.7) when it has none. Once drafted it counts `pull` (0.5) of a card of each off color toward the deck's colors. Its weight in the pool is halfway between a mono card's and a gold card's.
- "Why this?" says which color part of the card asks for and whether the deck has it.

**Measure.** Offered cards with an off color; then everything else, which should not move.

**Result.** 300 drafts a drafter, same seeds, the cycle's data before the score panels; power / synergy / loyal / random.

| Measure | Off | On (`{ weight: 0.5, value: 0.7, pull: 0.5 }`) |
| --- | --- | --- |
| Offered cards with an off color | 0% (none are marked) | 1.7 / 1.7 / 1.7 / 1.7% |
| Offers continuing the main thread | 85.6 / 87.7 / 87.2 / 87.6% | 87.2 / 87.4 / 88.6 / 87.1% |
| Viable decks | 95.7 / 97.3 / 99.3 / 97.3% | 94.7 / 98.0 / 99.0 / 97.7% |
| Offers holding a land for a three-color card's third color | 29.1 / 28.1 / 29.4 / 32.6% | 30.3 / 30.1 / 32.3 / 31.4% |
| Decks in three colors | 14.7 / 4.7 / 0.0 / 5.7% | 14.3 / 6.0 / 0.0 / 5.7% |
| Most-offered card | 8.5% | 8.4% |
| Guardrails | all 26 | all 26 |

**Decision.** Kept. It does what he asked and nothing else moved beyond what two runs differ by.

**What the critics found** (cycle 022; the first two were corrected before this run):
- Second faces were still read as gold (Claim // Fame, Threadbind Clique, about 57 cards): the cast colors now come from the front face or first half.
- An off-color card kept its whole gap in a deck that could not pay for it (Desperate Ravings read "supported 100%" with no blue): the gap now rests on the off color too.
- Still open: the flat `value` is too gentle for a card that is nothing without its colors (Sunscape Master, a 2/2 for four in mono-white; Fleshformer) and the right fix is a third score per card. A tag that comes only from the off-color clause still counts as supply (Bog Badger's {B} kicker for a kicker deck in blue-green). Cards with a hybrid cost (Gruul Guildmage's red ability in a black-green deck) and with a colorless cost (Ashnod's Harvester, Perennial Behemoth) are not covered.

**To turn it off.** `offColor: null` (the cards go back to gold, or mono by cost).
