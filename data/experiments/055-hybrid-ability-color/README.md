# Experiment 055: a hybrid card with an ability in one of its colors

**Problem.** Rakdos Guildmage costs {B/R}{B/R}, so a black-green deck casts it, but "{3}{R}: Create a 2/1 red Goblin" is
not there for that deck. The card carried no off color, so its tags from the red ability (tokens, sacrifice fodder)
counted in full: critics C02 and C04 of cycle 023 saw it dealt as a token card to decks without red, and Torrent of
Souls ("if {R} was spent") read the same way. It was first on the backlog.

**Hypothesis.** If the engine knows which of a hybrid card's tags hang on an ability in one color, a deck of two colors
that lacks that color can be shown the card without them, as experiment 053 does for off-color cards.

**Change.** Part of `offColor.tags` (no setting of its own). For each two-color hybrid card whose text has a mana symbol
of one of its colors outside its cost, `prepareCards` prepares the card again without the abilities that need that
color and keeps what is left as `hyBase[color]`: tags, roles, tokens made and, where they differ, needs. In a deck of
two colors without that color and with no wide fixing for it, `contributes` and the pool's profile use that copy, and
`supportFraction` counts only the needs that remain (none left: the gap is not paid). With nothing left but keywords
(Mistmeadow Witch, whose one ability costs both colors) the card is a plain body there: the removal role and the gap go.
"Why this?" says "its red ability is not for this deck".

**Measure.** The cards it reaches and what a deck without the color sees; the 300-draft run for anything else moving.

**Result.** 27 of 505 hybrid cards have tags that hang on one color's ability; 12 have needs that do.

| Card, deck | Before | Now |
| --- | --- | --- |
| Rakdos Guildmage, red-green | discard, kill and a targeted ability counted | not counted; the Goblin ability still is |
| Golgari Guildmage, red-green | a sacrifice outlet | not a sacrifice outlet |
| Mistmeadow Witch, green-white | removal, gap paid in full (critic C06, cycle 024) | a plain body, gap not paid |
| Mistmeadow Witch, white-blue | removal | removal |

The 300-draft run moves within its noise (27 cards in 26,300).

**What it does not do.** The needs and roles the annotators recorded for a card cannot be split between its abilities.
Golgari Guildmage in red-green loses the sacrifice-outlet tag and keeps the needs of the black ability (critic C02, cycle
024). An ability with a hybrid cost in two colors the deck lacks, a prototype cost and hybrid Auras that work on one
color of creature are not marked either. All on the backlog.

**Decision.** Kept. It only takes away what a deck cannot use.

**To turn it off.** `offColor: { ..., tags: false }` turns it off together with experiment 053.
