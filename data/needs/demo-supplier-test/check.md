# Supplier test: demo-supplier-test

14 cards with a need or want; 10 put to the test (40 cards named, 3 not in the pool).
**10 of 10 pass** (100%): the engine brings every card the reader said passes and none of the near-misses.

A **leak** is a near-miss the engine would bring: the need is too broad for this card, or the tag's rule is too loose. A **miss** is a card that passes the reader's test and the engine would not bring: the need is too narrow or wrong, or the tag's rule lacks a case. Fix the need on the card when one card is off; fix the rule when a tag leaks or misses for many.

## By need, most failures first

## Ideas to resolve (a reader wrote an idea, with its test)

Each needs a line in `data/needs/idea-map.txt`: an expression that passes the test below, a property tag when several wait on the same thing, or `-` with the reason.

- **Loki, God of Lies**: `?spells that target one creature`. Test: an instant, sorcery or Aura that targets exactly one creature, mine or theirs. Passes: Giant Growth; Pacifism. Fails: Divination; Wrath of God.
- **Willbreaker**: `?spells and abilities that target an opponent's creature again and again`. Test: a repeatable way to target a creature an opponent controls. Passes: Blinding Mage; Prodigal Pyromancer. Fails: Giant Growth; Elvish Visionary.
- **Ghyrson Starn, Kelermorph**: `?sources that deal exactly 1 damage` (marked not sayable yet). Test: a card of mine that deals exactly 1 damage at a time, ideally again and again. Passes: Prodigal Pyromancer; Goblin Sharpshooter. Fails: Lightning Bolt; Flametongue Kavu.
- **Agrus Kos, Eternal Soldier**: `?my own spells and abilities that target only him`. Test: something of mine that targets only one creature of mine and is worth copying for the team. Passes: Giant Growth; Rancor. Fails: Blinding Mage; Wrath of God.

## Narrow needs with no test written (0)

