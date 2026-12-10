# Tag discovery: cycle-013

120 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 3/3 of his is-tags, 1/2 needs matched exactly
- T2: 3/3 of his is-tags, 1/2 needs matched exactly
- T3: 3/3 of his is-tags, 0/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `exert` — 3 tagger(s), 2 card(s): Vizier of the True; Vizier of the True (needs)
  - T1: has an exert ability or rewards exerting; sources: text "exert"; use: like with like, since exert payoffs need other exert creatures.
  - T2: has exert or triggers when you exert creatures; sources: text "exert"; use: like with like, payoffs need several exert creatures
  - T3: exerts creatures or rewards exerting; sources: text "exert"; use: like with like, Vizier needs exert cards.
- `_the_oathsworn` — 3 tagger(s), 1 card(s): Gideon's Battle Cry (needs)
- `drain` — 2 tagger(s), 4 card(s): Etched Host Doombringer; Hierophant's Chalice; Chancellor of the Dross; Lion Vulture (needs)
  - T1: makes an opponent lose life without dealing damage (drain, "each opponent loses N life"); sources: text "opponent loses * life" / "each opponent loses"; use: like with like in aristocrats/drain decks, and payoffs that care whether an opponent lost life (Lion Vulture) need it alongside burn and evasion.
  - T3: makes an opponent lose life directly (not combat damage), often gaining you that much; sources: text "loses N life" / "each opponent loses"; use: payoffs that ask "if an opponent lost life this turn" need it, and aristocrats/drain decks want several.
- `day-night` — 2 tagger(s), 3 card(s): Burly Breaker // Dire-Strain Demolisher; Tireless Hauler // Dire-Strain Brawler; Wolfkin Outcast // Wedding Crasher
  - T1: has daybound/nightbound or cares whether it is day or night; sources: text "Daybound", "Nightbound", "it becomes night/day"; use: like with like, since one day/night card turns on the others' night sides and a deck wants several.
  - T2: has daybound/nightbound or cares whether it is day or night; sources: text "daybound", "nightbound", "it becomes day/night"; use: like with like, several day/night cards in one deck flip together and the deck learns to play around casting one spell a turn
- `attacks-alone` — 2 tagger(s), 2 card(s): Derelict Attic // Widow's Walk; Battlegrace Angel
  - T1: rewards a creature attacking alone (exalted, "attacks alone" triggers); sources: text "attacks alone", keyword exalted; use: like with like, so a deck wants several, and it pairs with evasive or big single threats.
  - T3: rewards a creature attacking alone (exalted, "attacks alone"); sources: text "attacks alone" / Exalted; use: like with like, they stack into a voltron plan; also pairs with evasive single threats.
- `delirium` — 2 tagger(s), 2 card(s): Resurrected Cultist; Resurrected Cultist (needs)
  - T2: cares about four or more card types in your graveyard; sources: text "delirium", "card types among cards in your graveyard"; use: like with like, needs graveyard fillers and a mix of card types
  - T3: wants four or more card types in your graveyard; sources: text "Delirium" / "card types among cards in your graveyard"; use: needs graveyard fillers plus noncreature types (artifacts, enchantments, lands, instants); like with like.
- `extra-combat` — 2 tagger(s), 1 card(s): Hexplate Wallbreaker
  - T1: grants an additional combat phase; sources: text "additional combat phase"; use: attack-trigger and saboteur creatures want it, since every combat retriggers them.
  - T2: gives you an additional combat phase; sources: text "additional combat phase"; use: makes attack-trigger and saboteur creatures twice as good, and those cards should look for it
- `clone` — 2 tagger(s), 1 card(s): Dominion Saboteur
  - T1: enters as a copy of a creature or artifact; sources: text "enter as a copy of"; use: like etb (it copies a strong ETB or a big creature), and etb cards name it as a need.
  - T2: enters as a copy of a creature or artifact; sources: text "enter as a copy of"; use: is-tag that etb and big-value cards look for (Alex: etb needs copy effects)
- `forced-block` — 1 tagger(s), 5 card(s): The Foretold Soldier; Brontotherium; Baleful Eidolon (needs); Culvert Ambusher; Toxic Scorpion (needs)
  - T2: makes an opposing creature block or must be blocked (lure, provoke, "blocks this turn if able"); sources: text "must be blocked", "blocks this turn if able", provoke; use: pairs with deathtouch and first strike to turn combat into removal, and the reverse: deathtouch-granting cards look for forced blocks
- `deathtouch-granting` — 1 tagger(s), 5 card(s): The Foretold Soldier (needs); Derelict Attic // Widow's Walk; Baleful Eidolon; Culvert Ambusher (needs); Toxic Scorpion
  - T2: gives deathtouch to another creature; sources: text "gains deathtouch"/"has deathtouch" aimed at another or enchanted creature; use: pairs with forced-block and first strike; is-tag that forced-block cards look for
- `protection` — 1 tagger(s), 4 card(s): Kosei, Penitent Warlord (needs); Tundra Tank; Swashbuckling (needs); Alseid of Life's Bounty
  - T2: gives your own creature or permanent indestructible, hexproof, protection, regeneration or a similar shield at sorcery or ability speed (instant spells that do it are combat-trick); sources: text "gains indestructible/hexproof/protection" aimed at "creature you control"; use: voltron cards that pile Auras, Equipment and counters on one creature need it
- `top-of-library` — 1 tagger(s), 4 card(s): The Lunar Whale; Dark Confidant; Sage Aven; Djinn of Wishes
  - T3: plays from, reveals or looks at the top card of your library as an ongoing effect (Future Sight style, Dark Confidant, Djinn of Wishes); sources: text "top card of your library" with "play"/"cast"/"reveal ... put into your hand"; use: these want scry, surveil and library ordering to set the top, and want each other's library manipulation.
- `top-manipulation` — 1 tagger(s), 3 card(s): The Lunar Whale (needs); Sage Aven; Djinn of Wishes (needs)
  - T1: arranges or looks at the top of your library without drawing (scry, surveil, "put them back in any order", Brainstorm effects); sources: text "top ... of your library ... in any order", scry, surveil; use: parent of scry; top-of-library payoffs (play-from-top, reveal-top, miracle) need it.
- `stall` — 1 tagger(s), 3 card(s): Forbidding Spirit; Mouth of the Storm; Orzhov Advokist
  - T1: slows the opponent's attacks without killing anything (attack taxes, can't-attack-you effects, fogs); sources: text "can't attack you", "pays {N} for each", "prevent all combat damage"; use: control decks with expensive wincons want a few, and it tells the engine a deck is going long.
- `daybound` — 1 tagger(s), 3 card(s): Burly Breaker // Dire-Strain Demolisher; Tireless Hauler // Dire-Strain Brawler; Wolfkin Outcast // Wedding Crasher
  - T3: has daybound/nightbound, or cares whether it is day or night; sources: text "Daybound" / "Nightbound" / "it becomes night"; use: like with like, several day/night cards make the flips happen and each other's switch matter.
- `lure` — 1 tagger(s), 3 card(s): The Foretold Soldier; Brontotherium; Culvert Ambusher
  - T3: forces a creature or creatures to block (must be blocked if able, provoke, "target creature blocks this turn if able"); sources: text "blocks ... if able" / "must be blocked" / Provoke; use: pairs with deathtouch and first strike to become removal, and with granted evasion for the rest of the team.
- `play-from-top` — 1 tagger(s), 2 card(s): The Lunar Whale; Djinn of Wishes
  - T2: lets you look at and play the top card of your library; sources: text "play the top card of your library", "look at the top card of your library any time"; use: needs library manipulation (scry, surveil, top-of-library stacking) to make each top card a good one
- `pillow-fort` — 1 tagger(s), 2 card(s): Forbidding Spirit; Orzhov Advokist
  - T2: discourages or taxes attacks on you or stops them for a time; sources: text "can't attack you", "unless their controller pays"; use: like with like, control and lifegain decks want a few to buy time
- `attack-alone` — 1 tagger(s), 2 card(s): Derelict Attic // Widow's Walk; Battlegrace Angel
  - T2: rewards a creature attacking alone (exalted, "attacks alone"); sources: text "attacks alone", exalted; use: like with like (exalted stacks), wants evasive or large single threats
- `land-destruction` — 1 tagger(s), 2 card(s): White Orchid Phantom; Desolation Angel
  - T3: destroys lands; sources: text "destroy target ... land" / "destroy all lands"; use: a child of interaction; also flags symmetric self-harm (Desolation Angel) the engine should not pair with ramp-heavy decks.
- `pillowfort` — 1 tagger(s), 2 card(s): Forbidding Spirit; Orzhov Advokist
  - T3: discourages or taxes the opponent's attacks ("can't attack you unless ... pays", "can't attack you"); sources: text "can't attack you"; use: defensive decks want a few; pairs with slow wincons.
- `bounce-own` — 1 tagger(s), 1 card(s): Light the Way
  - T1: returns your own permanent to hand so its ETB can be reused or it can be saved; sources: text "return target permanent/creature you control to its owner's hand"; use: the etb tag's need, alongside flicker.
- `haste` — 1 tagger(s), 1 card(s): Rootwise Survivor
- `free-cast` — 0 tagger(s), 0 card(s): 
  - T1: casts nonland cards without paying their mana cost (cascade, reveal-until, "without paying its mana cost"); sources: text "without paying its mana cost", keyword cascade; use: like with like for a value deck, and a deck with high-impact nonland cards gets more from it.
  - T2: casts cards without paying their mana cost (cascade, reveal-until, miracle {0}, "without paying its mana cost"); sources: text "without paying its mana cost", cascade; use: like with like is weak, but a deck with few lands and many high-impact nonland cards gets more from these
  - T3: casts cards without paying their mana cost (cascade, "cast it without paying its mana cost"); sources: text "without paying its mana cost" / Cascade; use: like with like for a value-chain deck; wants high-impact cards to hit and no dead lands.

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `cast-from-exile` (8): The Lunar Whale; Mind's Dilation; Cruelclaw's Heist; Molecule Man; Creative Technique; Heralds of Tzeentch; Djinn of Wishes; Treasure Keeper
- `evasion-granting` (6): Full Steam Ahead; Clandestine Meddler; Garruk's Uprising; Shadowspear; Bronzeplate Boar; Hanweir Lancer
- `interaction` (5): Mercurial Transformation; White Orchid Phantom; Archon of Valor's Reach; Turnabout; Crafty Cutpurse
- `wincon` (4): Full Steam Ahead; Kosei, Penitent Warlord; Hexplate Wallbreaker; Archon of Valor's Reach
- `mana-sink` (4): Unlicensed Hearse; Djinn of Wishes; Vulshok Factory; Tasigur, the Golden Fang
- `buff` (3): Full Steam Ahead; Hildibrand Manderville // Gentleman's Rise; Ogre Battledriver
- `opp-exile` (3): Unlicensed Hearse; Cruelclaw's Heist; Farewell
- `removal` (3): Mercurial Transformation; White Orchid Phantom; Karona's Zealot
- `tap-ability` (3): Paradise Mantle; Turnabout; Light the Way
- `auras` (3): Baleful Eidolon; Frogify; Sleep Paralysis
- `card-advantage` (2): Campus Crier; Plasmancer
- `combat-trick` (2): Tundra Tank; Alseid of Life's Bounty
- `tapper` (2): Turnabout; Sleep Paralysis
- `graveyard-ability` (1): Hildibrand Manderville // Gentleman's Rise
- `ramp` (1): Tundra Tank
- `tutor` (1): Gideon's Battle Cry
- `counter-giver` (1): Orzhov Advokist
- `opp-mill` (1): Bloatfly Swarm
- `etb` (1): Dovin's Acuity
- `sac-outlet` (1): Alseid of Life's Bounty
- `steal` (1): Crafty Cutpurse

## Needs two or more taggers gave that the pipeline lacks

- `creatures` (7): Luxknight Breacher; Clandestine Meddler; Barkweave Crusher; Paradise Mantle; Tundra Tank; Keensight Mentor; Hanweir Lancer
- `tokens` (2): Full Steam Ahead; Rowdy Research
- `lands` (1): Rootwise Survivor
- `tribe-elf` (1): Elderfang Ritualist
- `death-trigger` (1): The Soul Stone
- `card:Gideon` (1): Gideon's Battle Cry
- `tribe-zombie` (1): Diregraf Colossus
- `card-draw` (1): Molecule Man
- `has:land+mountain` (1): Jaws of Stone
- `has:land+forest` (1): Spiked Ripsaw
- `high-toughness` (1): Deafening Clarion
- `spells` (1): Dovin's Acuity
- `tribe-wolf|werewolf` (1): Wolfkin Outcast // Wedding Crasher

## Needs the pipeline has that no tagger gave (possibly wrong)

- `mill` (4): The Soul Stone; Diregraf Colossus; Seasoned Pyromancer; Tasigur, the Golden Fang
- `discard` (3): Resurrected Cultist; The Soul Stone; Seasoned Pyromancer
- `tokens` (2): Luxknight Breacher; Gideon's Battle Cry
- `sac-outlet` (1): Hildibrand Manderville // Gentleman's Rise
- `has:elf` (1): Elderfang Ritualist
- `card:Gideon,_the_Oathsworn` (1): Gideon's Battle Cry
- `has:zombie` (1): Diregraf Colossus
- `devotion-R` (1): Jaws of Stone
- `graveyard-ability` (1): Seasoned Pyromancer
- `has:creature+vigilance` (1): Keensight Mentor
- `has:instant` (1): Dovin's Acuity
- `tribe-werewolf|wolf` (1): Wolfkin Outcast // Wedding Crasher
- `saboteur` (1): Lion Vulture
