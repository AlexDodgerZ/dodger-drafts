# Pairing audit cycle-026b

1 auditors. Per pair (a pair several auditors judged counts once):

- all cards: **63.6% yes, 36.4% weak, 0.0% no (22 pairs on 170 cards; 0 cards with a want called wrong)**
- the half read in detail below: 63.6% yes, 36.4% weak, 0.0% no (22 pairs on 85 cards; 0 cards with a want called wrong)
- the held-out half (numbers only; the measure of change): NaN% yes, NaN% weak, NaN% no (0 pairs on 85 cards; 0 cards with a want called wrong)

## Held-out cards, before and after

The same cards in cycle-026 and cycle-026b, with what the engine brought for them each time. 356 of 356 held-out pairs are the same in both and keep their earlier verdict.

- before (cycle-026): 69.7% yes, 22.5% weak, 7.9% no (356 pairs on 85 cards; 8 cards with a want called wrong)
- after (cycle-026b): 69.7% yes, 22.5% weak, 7.9% no (356 pairs on 85 cards; 0 cards with a want called wrong)

Pairs two or more auditors judged: 84, same verdict on 77 (92%).

## By tag, read half (worst first)

tag | pairs | yes | weak | no
--- | --- | --- | --- | ---
mana-sink | 6 | 0% | 83% | 17%
steal | 2 | 0% | 0% | 100%
equipment | 2 | 0% | 0% | 100%
recursion | 2 | 0% | 0% | 100%
top-manipulation | 2 | 0% | 100% | 0%
saboteur | 6 | 33% | 67% | 0%
tap-ability | 2 | 50% | 50% | 0%
gold | 2 | 50% | 0% | 50%
pays-life | 2 | 50% | 50% | 0%
colorless-mana | 2 | 50% | 0% | 50%
vehicles | 2 | 50% | 50% | 0%
counter-giver | 2 | 50% | 50% | 0%
targets-opponent | 2 | 50% | 50% | 0%
sac-outlet | 12 | 58% | 25% | 17%
graveyard | 10 | 60% | 30% | 10%
evasion-granting | 10 | 60% | 30% | 10%
tokens | 8 | 63% | 13% | 25%
cheat-into-play | 6 | 67% | 17% | 17%
buff | 6 | 67% | 33% | 0%
etb | 6 | 67% | 33% | 0%
food | 6 | 67% | 0% | 33%
x-spells | 4 | 75% | 25% | 0%
discard | 16 | 75% | 19% | 6%
artifact-tokens | 4 | 75% | 25% | 0%
artifacts | 8 | 75% | 13% | 13%
enchantments | 4 | 75% | 25% | 0%
evasion | 4 | 75% | 25% | 0%
minus-counters | 4 | 75% | 25% | 0%
counters | 4 | 75% | 0% | 25%
graveyard-ability | 10 | 80% | 0% | 20%
fixing | 10 | 80% | 20% | 0%
mill | 22 | 82% | 18% | 0%
fliers | 6 | 83% | 17% | 0%
proliferate | 6 | 83% | 17% | 0%
attackers | 8 | 88% | 13% | 0%
tribe-* | 20 | 90% | 10% | 0%
has:* | 24 | 92% | 8% | 0%
death-trigger | 12 | 92% | 8% | 0%
blood | 2 | 100% | 0% | 0%
death-payoff | 8 | 100% | 0% | 0%
sacrifice-fodder | 2 | 100% | 0% | 0%
valiant-abilities | 2 | 100% | 0% | 0%
noncreature | 6 | 100% | 0% | 0%
adventure | 4 | 100% | 0% | 0%
attacks-alone | 4 | 100% | 0% | 0%
venture | 2 | 100% | 0% | 0%
opp-mill | 2 | 100% | 0% | 0%
kill | 4 | 100% | 0% | 0%
dice | 2 | 100% | 0% | 0%
second-spell | 2 | 100% | 0% | 0%
poison | 6 | 100% | 0% | 0%
lifegain | 4 | 100% | 0% | 0%
graveyard-types | 2 | 100% | 0% | 0%
spells | 2 | 100% | 0% | 0%
heroic | 2 | 100% | 0% | 0%
reanimation | 4 | 100% | 0% | 0%
hand-size | 2 | 100% | 0% | 0%
auras | 2 | 100% | 0% | 0%
planeswalkers | 6 | 100% | 0% | 0%
five-color | 2 | 100% | 0% | 0%
big-tokens | 2 | 100% | 0% | 0%

## Pairs an auditor said no to (read half)

- `artifacts`: **Runaway Trash-Bot** with **Crawling Chorus** — A1 N: not an artifact card; its token never stays in the graveyard / A2 N: not an artifact card; its artifact token never becomes a graveyard card / A3 N: not an artifact card; its token never counts in the graveyard
- `discard`: **Nagging Thoughts** with **Great Intelligence's Plan** — A1 N: makes the opponent discard, not you
- `sac-outlet`: **Hound of Griselbrand** with **Siege-Gang Commander** — A1 N: sacrifices only Goblins, and the Hound is not one
- `steal`: **Thieving Varmint** with **Enslave** — A1 N: controls the creature; you never cast a spell you do not own
- `steal`: **Thieving Varmint** with **Sliver Overlord** — A1 N: controls Slivers; you never cast a spell you do not own
- `evasion-granting`: **Skullsnatcher** with **Inkling Mascot** — A1 N: gives flying only to itself
- `equipment`: **Accorder's Shield** with **Leonin Bola** — A1 N: another Equipment; the Shield does not ask for any
- `equipment`: **Accorder's Shield** with **Spare Dagger** — A1 N: another Equipment; the Shield does not ask for any
- `gold`: **Civic Saber** with **Bloodsoaked Insight // Sanguine Morass** — A2 N: a multicolored sorcery cannot carry the Equipment
- `cheat-into-play`: **Filigree Angel** with **Curse of Unbinding** — A2 N: takes creatures from the opponent's library, not yours
- `recursion`: **Disciples of Gix** with **Sedraxis Specter** — A2 N: returns only itself, not the artifacts put in the graveyard
- `recursion`: **Disciples of Gix** with **Ghen, Arcanum Weaver** — A2 N: returns enchantments, not artifacts
- `graveyard-ability`: **Disciples of Gix** with **Purple Pentapus** — A2 N: not an artifact, so the search cannot find it
- `graveyard-ability`: **Disciples of Gix** with **Sever the Bloodline** — A2 N: not an artifact, so the search cannot find it
- `graveyard`: **Golgari Raiders** with **Thornado** — A2 N: only bins itself, which is not a creature card
- `food`: **Party Dude** with **Fae Offering** — A2 N: nothing here uses your own Food
- `food`: **Party Dude** with **Candy Trail** — A2 N: nothing here uses your own Food
- `colorless-mana`: **Kozilek, Compleated** with **Lavinia, Foil to Conspiracy** — A2 N: its mana works only on the opponent's turn
- `sac-outlet`: **Spinner of Souls** with **Feasting Hobbit** — A3 N: sacrifices only Foods
- `tokens`: **Barging Sergeant** with **Stone-Giant of High Pass** — A3 N: Wall has defender and cannot attack
- `counters`: **Gargantos, the Endbringer** with **Valeron Wardens** — A3 N: counters go only on itself
- `tokens`: **Promise of Aclazotz // Foul Rebirth** with **Mirkwood Bats** — A3 N: makes no tokens, only rewards them
- `mana-sink`: **Zhur-Taa Ancient** with **Ghirapur Orrery** — A3 N: extra lands and cards, nowhere to spend mana

## Wants an auditor called wrong (read half)


## What auditors say is missing (read half)

- **Dihada's Ploy** (has discard, mill, graveyard-ability, has:card+madness): A1: cards that pay off whenever you discard a card
- **Krenko, Tin Street Kingpin** (has counter-giver, buff): A1: ways to attack safely (evasion or making blockers unable to block); payoffs for a wide board of Goblins or tokens
