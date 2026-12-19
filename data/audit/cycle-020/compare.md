# Pairing audit cycle-020

3 auditors. Per pair (a pair several auditors judged counts once):

- all cards: **75.8% yes, 15.9% weak, 8.3% no (624 pairs on 170 cards; 13 cards with a want called wrong)**
- the half read in detail below: 77.0% yes, 13.9% weak, 9.1% no (274 pairs on 85 cards; 5 cards with a want called wrong)
- the held-out half (numbers only; the measure of change): 74.9% yes, 17.4% weak, 7.7% no (350 pairs on 85 cards; 8 cards with a want called wrong)

Pairs two or more auditors judged: 74, same verdict on 64 (86%).

## By tag, read half (worst first)

tag | pairs | yes | weak | no
--- | --- | --- | --- | ---
lifegain | 2 | 0% | 100% | 0%
snow | 2 | 0% | 0% | 100%
interaction | 2 | 0% | 0% | 100%
transform | 2 | 0% | 0% | 100%
mana-sink | 10 | 30% | 50% | 20%
counters | 6 | 50% | 17% | 33%
cast-from-exile | 2 | 50% | 50% | 0%
extra-draw | 4 | 50% | 50% | 0%
pays-life | 2 | 50% | 50% | 0%
drain | 2 | 50% | 50% | 0%
clues | 2 | 50% | 50% | 0%
evasion-granting | 2 | 50% | 50% | 0%
colorless-mana | 6 | 50% | 17% | 33%
recursion | 4 | 50% | 25% | 25%
five-color | 2 | 50% | 0% | 50%
energy | 2 | 50% | 50% | 0%
high-toughness | 2 | 50% | 50% | 0%
tap-ability | 2 | 50% | 50% | 0%
reanimation | 2 | 50% | 50% | 0%
gold | 2 | 50% | 0% | 50%
graveyard | 8 | 63% | 0% | 38%
saboteur | 6 | 67% | 0% | 33%
discard | 6 | 67% | 33% | 0%
tokens | 16 | 69% | 31% | 0%
has:* | 16 | 75% | 6% | 19%
kill | 4 | 75% | 25% | 0%
fixing | 8 | 75% | 13% | 13%
graveyard-exile | 4 | 75% | 25% | 0%
morph | 4 | 75% | 25% | 0%
death-trigger | 12 | 83% | 17% | 0%
tribe-* | 12 | 83% | 17% | 0%
etb | 8 | 88% | 13% | 0%
graveyard-ability | 10 | 90% | 0% | 10%
opp-mill | 4 | 100% | 0% | 0%
sac-outlet | 18 | 100% | 0% | 0%
top-manipulation | 4 | 100% | 0% | 0%
death-payoff | 8 | 100% | 0% | 0%
sacrifice-fodder | 6 | 100% | 0% | 0%
haste | 2 | 100% | 0% | 0%
attacks-alone | 6 | 100% | 0% | 0%
card:* | 2 | 100% | 0% | 0%
food | 2 | 100% | 0% | 0%
day-night | 2 | 100% | 0% | 0%
colorless | 4 | 100% | 0% | 0%
enchantments | 4 | 100% | 0% | 0%
modal | 2 | 100% | 0% | 0%
spells | 6 | 100% | 0% | 0%
mill | 6 | 100% | 0% | 0%
fliers | 2 | 100% | 0% | 0%
targeted-ability | 2 | 100% | 0% | 0%
counter-giver | 2 | 100% | 0% | 0%
time-counters | 2 | 100% | 0% | 0%
equipment | 2 | 100% | 0% | 0%
planeswalkers | 2 | 100% | 0% | 0%
artifact-tokens | 2 | 100% | 0% | 0%
landfall | 2 | 100% | 0% | 0%
heroic | 2 | 100% | 0% | 0%
noncreature | 2 | 100% | 0% | 0%
auras | 2 | 100% | 0% | 0%
defender | 2 | 100% | 0% | 0%

## Pairs an auditor said no to (read half)

- `saboteur`: **Bessie, the Doctor's Roadster** with **Dimir Cutpurse** — A1 N: not legendary; Bessie only unblocks legendary creatures / A2 N: not legendary, Bessie cannot make it unblockable / A3 N: not legendary, so Bessie cannot make it unblockable
- `saboteur`: **Bessie, the Doctor's Roadster** with **Woebearer** — A1 N: not legendary; Bessie's trigger cannot target it / A2 N: not legendary, Bessie's trigger cannot target it / A3 N: not legendary; Bessie's evasion cannot reach it
- `has:card+mv>=4`: **Terrific Team-Up** with **Wild Instincts** — A1 N: a sorcery is not a permanent; discount needs a permanent / A2 N: a sorcery never stays on the battlefield / A3 N: a sorcery never stays on the battlefield to count
- `has:card+mv>=4`: **Terrific Team-Up** with **Stand Together** — A1 N: an instant is not a permanent; discount needs a permanent / A2 N: an instant never stays on the battlefield / A3 N: an instant is not a permanent you control
- `counters`: **Cytoplast Manipulator** with **Knights of Dol Amroth** — A1 N: my own counters; the card steals opposing creatures with counters / A2 N: counters on my own creature; it steals the opponent's / A3 N: counters on my own creature; the steal needs opponent creatures with counters
- `counters`: **Cytoplast Manipulator** with **Scrapyard Recombiner** — A1 N: my own counters; nothing to steal / A2 N: own creature with counters; nothing to steal / A3 N: counters on my own artifact creature, wrong side for the steal
- `has:creature+etb`: **Scrappy Bruiser** with **Saheeli's Lattice // Mastercraft Raptor** — A1 N: front side is not a creature; cannot attack to be bounced / A2 N: an artifact, not a creature; cannot attack / A3 N: front face is a noncreature artifact; cannot attack to be bounced
- `graveyard`: **Hell's Caretaker** with **Death in Heaven** — A1 N: exiles the graveyard instead of filling mine
- `graveyard-ability`: **Insidious Roots** with **Bestial Incursion** — A1 N: not a creature card leaving the graveyard
- `snow`: **Draugr Necromancer** with **Chilling Shade** — A1 N: snow creature, not a snow mana source
- `snow`: **Draugr Necromancer** with **Rime Transfusion** — A1 N: snow Aura, not a snow mana source
- `five-color`: **Sundering Archaic** with **Hydro-Channeler** — A2 N: its any-color mana only casts instants and sorceries
- `graveyard`: **Kaya the Inexorable** with **Horrid Shadowspinner** — A2 N: Kaya does not use my graveyard
- `graveyard`: **Kaya the Inexorable** with **Medicine Bag** — A2 N: Kaya does not use my graveyard
- `recursion`: **Cyan, Vengeful Samurai** with **Brilliant Halo** — A2 N: returns an Aura, not a creature card
- `colorless-mana`: **Inversion Behemoth** with **Vibranium Mining Mech** — A2 N: its mana only casts artifact spells
- `mana-sink`: **Chandra, Legacy of Fire** with **Toil // Trouble** — A2 N: one-shot spell, not a mana sink
- `interaction`: **Legolas, Master Archer** with **Agatha's Champion** — A3 N: creature enters trigger, not a spell that targets
- `interaction`: **Legolas, Master Archer** with **Killmonger, Scourge of Wakanda** — A3 N: an ability, not a spell that targets
- `colorless-mana`: **Endbringer** with **Titans' Nest** — A3 N: its {C} only casts colored spells, not abilities
- `transform`: **Cult of the Waxing Moon** with **Jade Seedstones // Jadeheart Attendant** — A3 N: returns transformed from exile; never transforms on the battlefield
- `transform`: **Cult of the Waxing Moon** with **Harvest Hand // Scrounged Scythe** — A3 N: returns transformed into an Equipment, not a creature
- `fixing`: **Bruna, Light of Alabaster** with **Omnath, Locus of All** — A3 N: not fixing, a five-color body
- `gold`: **Bant Sureblade** with **Mystic Genesis** — A3 N: an instant, not a permanent
- `mana-sink`: **Axebane Guardian** with **Old Rutstein** — A3 N: not a mana sink

## Wants an auditor called wrong (read half)

- **Bessie, the Doctor's Roadster** (has has:legendary+creature, saboteur): A2 says wrong: saboteur
- **Terrific Team-Up** (has has:creature+mv>=4, has:card+mv>=4): A1 says wrong: has:card+mv>=4
- **Terrific Team-Up** (has has:creature+mv>=4, has:card+mv>=4): A2 says wrong: has:card+mv>=4
- **Terrific Team-Up** (has has:creature+mv>=4, has:card+mv>=4): A3 says wrong: has:card+mv>=4
- **Cytoplast Manipulator** (has counters): A1 says wrong: counters
- **Cytoplast Manipulator** (has counters): A2 says wrong: counters
- **Cytoplast Manipulator** (has counters): A3 says wrong: counters
- **Kaya the Inexorable** (has graveyard): A2 says wrong: graveyard
- **Bruna, Light of Alabaster** (has auras, fixing): A3 says wrong: fixing

## What auditors say is missing (read half)

- **Sands of Delirium** (has opp-mill): A2: payoffs that count the opponent's graveyard
- **Bessie, the Doctor's Roadster** (has has:legendary+creature, saboteur): A1: legendary creatures with combat-damage triggers
- **Bessie, the Doctor's Roadster** (has has:legendary+creature, saboteur): A2: legendary creatures that reward hitting the player
- **Bessie, the Doctor's Roadster** (has has:legendary+creature, saboteur): A3: legendary creatures that pay off for hitting the player
- **Terrific Team-Up** (has has:creature+mv>=4, has:card+mv>=4): A2: noncreature permanents with mana value 4 or more
- **Morkrut Banshee** (has kill, sac-outlet): A3: cheap creatures to sacrifice
- **Cytoplast Manipulator** (has counters): A2: ways to put +1/+1 counters on an opponent's creature
- **Cytoplast Manipulator** (has counters): A3: ways to put +1/+1 counters on opponent's creatures
- **Dreadlight Monstrosity** (has cast-from-exile): A1: ways to exile my own cards (foretell, adventure, graveyard exile)
- **Dreadlight Monstrosity** (has cast-from-exile): A2: ways to exile my own cards (adventure, foretell)
- **Dreadlight Monstrosity** (has cast-from-exile): A3: ways to exile my own cards (delve, foretell, graveyard exile costs)
- **Scrappy Bruiser** (has etb, has:creature+etb, haste): A1: cheap creatures to recast
- **Scrappy Bruiser** (has etb, has:creature+etb, haste): A3: cheap creatures, so the replay costs little
- **Court Archers** (has attacks-alone): A3: evasive creatures to carry exalted bonuses
- **Vorinclex, Voice of Hunger** (has mana-sink): A1: X spells
- **Draugr Necromancer** (has snow): A1: snow lands
- **Barrage Tyrant** (has has:creature+colorless, death-trigger, tokens, death-payoff): A2: big colorless creatures (Eldrazi, artifact creatures)
- **Yawgmoth, Thran Physician** (has tokens, death-trigger, counters, sacrifice-fodder, death-payoff, has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker): A2: persist or undying creatures
- **Kaya the Inexorable** (has graveyard): A2: nontoken creatures with enters abilities; legendary spells
- **Satoru, the Infiltrator** (has reanimation): A3: blink effects; ninjutsu or sneak creatures
- **Cult of the Waxing Moon** (has transform): A3: werewolves or daybound creatures that flip into non-Humans
- **The Watcher in the Water** (has extra-draw): A3: instant-speed card draw
- **Concerted Effort** (has saboteur): A3: creatures with double strike, first strike or trample
