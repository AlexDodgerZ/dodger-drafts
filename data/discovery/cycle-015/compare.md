# Tag discovery: cycle-015

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 2/3 of his is-tags, 0/2 needs matched exactly
- T2: 3/3 of his is-tags, 1/2 needs matched exactly
- T3: 3/3 of his is-tags, 1/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `firebreathing` — 2 tagger(s), 4 card(s): Fearless Pup; Slithering Shade; Lightning Berserker; Miner's Bane
  - T1: a creature that pumps itself repeatedly for mana ({R}: +1/+0, boast pump, {B}: +1/+1); sources: activated "this creature gets +N/+N" with a mana cost; use: decks want a few as late-game mana sinks, best in heavy single-color decks
  - T3: a creature with a repeatable, uncapped mana pump on itself ("{R}: gets +1/+0"); sources: text "{cost}: this creature gets +N/+" with no once-per-turn limit; use: child of mana-sink, decks want a couple to spend spare mana
- `any-counters` — 1 tagger(s), 5 card(s): Gilded Scuttler; Rhox Pummeler; Skyship Plunderer (needs); T'Pol, Vulcan Representative; Haphazard Bombardment
  - T3: puts counters other than +1/+1 counters (stun, shield, aim, energy, oil, loyalty, lore...); sources: text "put a ... counter" where it isn't +1/+1, plus shield/stun/aim words; use: proliferate and counter-doubling cards (Skyship Plunderer) need it, so it's the supply side of proliferate
- `misc-counters` — 1 tagger(s), 4 card(s): Gilded Scuttler; Rhox Pummeler; Skyship Plunderer (needs); T'Pol, Vulcan Representative
  - T2: puts or carries counters other than +1/+1 or -1/-1 that matter in play (shield, stun, aim, lore, ice...); sources: text "<word> counter" where the word is not +1/+1, -1/-1, loyalty, energy or poison; use: what proliferate and counter-copying cards like Skyship Plunderer need, and a supplier for them
- `use-opp-cards` — 1 tagger(s), 3 card(s): Ashiok, Nightmare Weaver; Hedonist's Trove; Draugr Necromancer
  - T1: lets you cast, play or put onto the battlefield cards your opponent owns (Ashiok, Hedonist's Trove, Draugr Necromancer, Theft of Dreams effects); sources: text "cards your opponents own", "exiled with" + opponent's library/graveyard + cast/put onto the battlefield; use: like with like, and it pairs with opp-mill/opp-exile suppliers that feed it
- `stall` — 1 tagger(s), 3 card(s): Gisela, Blade of Goldnight; Forbidding Spirit; Crystal Barricade
  - T1: slows the opponent's attacks to buy time: attack taxes, fogs, big walls, damage prevention; sources: text "can't attack you unless", "prevent all combat damage", defender with high toughness; use: big-creature/late-game decks want a few; the "ways to delay the game" Alex mentioned
- `attack-wide` — 1 tagger(s), 1 card(s): Meddling Youths
  - T1: rewards attacking with several creatures at once (battalion, "attack with three or more creatures", "whenever you attack" counts); sources: text "attack with two/three or more creatures", battalion; use: needs tokens/creatures, and like wants like in an aggressive go-wide deck
- `play-from-top` — 1 tagger(s), 1 card(s): Johann, Apprentice Sorcerer
  - T1: lets you play or cast cards from the top of your library (Johann, Future Sight, Bolas's Citadel, Garruk's Horde); sources: text "from the top of your library" + cast/play; use: needs top-manipulation, and needs a high density of the castable card type
- `damage-amplifier` — 1 tagger(s), 1 card(s): Gisela, Blade of Goldnight
  - T1: doubles or adds to damage you deal (Gisela, Torbran, Fiery Emancipation, Furnace of Rath); sources: text "deals double that damage", "that much damage plus"; use: needs burn/drain sources, decks want one or two
- `hideaway` — 1 tagger(s), 1 card(s): Smuggler's Buggy
  - T3: exiles a card face down and casts it free later under a condition (hideaway keyword, "exile one face down ... cast the exiled card"); sources: text "Hideaway"; use: hideaway cards want each other's enablers and decks with expensive spells to hit
- `cast-from-top` — 1 tagger(s), 1 card(s): Johann, Apprentice Sorcerer
  - T3: lets you play cards from the top of your library (Johann, Future Sight, Bolas's Citadel, Courser); sources: text "from the top of your library" with cast/play; use: needs top-manipulation, and these cards like each other
- `cascade` — 1 tagger(s), 1 card(s): Violent Outburst
  - T3: casts a free cheaper spell from the library on cast (cascade, discover); sources: text "Cascade" / "Discover"; use: like with like, and decks with a higher share of cheap good spells
- `damage-doubler` — 1 tagger(s), 1 card(s): Gisela, Blade of Goldnight
  - T3: doubles damage dealt to opponents or their permanents (Gisela, Fiery Emancipation, Torbran); sources: text "deals double that damage"; use: burn and drain cards need it, and it makes any creature deck lethal fast
- `edict` — 1 tagger(s), 1 card(s): Chittering Harvester
  - T3: makes an opponent sacrifice a creature (edict effects); sources: text "each opponent sacrifices" / "target player sacrifices"; use: a child of removal that gets around hexproof and indestructible
- `empty-hand` — 0 tagger(s), 0 card(s): 
  - T1: rewards you having few or no cards in hand (hellbent, "if you have no cards in hand"); sources: text "no cards in hand", hellbent; use: like with like in low-curve dump-the-hand decks, needs discard outlets
  - T2: rewards having no or few cards in your hand (hellbent, "no cards in hand", "one or fewer cards in hand"); sources: those text patterns; use: like with like in low-curve dump-your-hand decks, and these cards need discard outlets and a cheap curve
  - T3: rewards having no or few cards in hand (hellbent, "no cards in hand"); sources: text "no cards in hand" / Hellbent; use: like with like, wants low curve and discard outlets
- `free-cast` — 0 tagger(s), 0 card(s): 
  - T2: casts a spell without paying its mana cost (cascade, hideaway, discover, "cast ... without paying its mana cost"); sources: that text pattern plus the cascade/hideaway/discover keywords; use: like with like, and a deck of free-cast cards prefers expensive spells over cheap filler, so the engine can tilt its curve choices
- `graveyard-hate` — 0 tagger(s), 0 card(s): 
  - T3: exiles cards from any graveyard on demand (Rest in Peace, Pharika, Scavenging Ooze); sources: text "exile target card from a graveyard" / "exile ... graveyards"; use: a child of interaction, and the counter to graveyard decks

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `wincon` (3): Ashiok, Nightmare Weaver; Gisela, Blade of Goldnight; Spawn of Mayhem
- `cast-from-exile` (3): Smuggler's Buggy; Hedonist's Trove; Draugr Necromancer
- `saboteur` (3): Smuggler's Buggy; Pharika's Disciple; Akroan Sergeant
- `opp-exile` (2): Ashiok, Nightmare Weaver; Draugr Necromancer
- `card-advantage` (2): Smuggler's Buggy; Hedonist's Trove
- `interaction` (2): Shimmering Efreet; Harbinger of the Seas
- `buff` (2): Seismic Tutelage; Squealing Devil
- `opp-mill` (1): Ashiok, Nightmare Weaver
- `counters` (1): Dire Fleet Interloper
- `death-payoff` (1): Ravenous Squirrel
- `counter-giver` (1): Seismic Tutelage
- `tap-ability` (1): Refocus
- `drain` (1): Hellfire Mongrel
- `tokens` (1): Pharika, God of Affliction
- `auras` (1): Suppression Bonds
- `recursion` (1): Cauldron Haze

## Needs two or more taggers gave that the pipeline lacks

- `creatures` (4): Luxknight Breacher; Serra's Guardian; Gravelgill Scoundrel; Chittering Harvester
- `evasion-granting` (3): Smuggler's Buggy; Pharika's Disciple; Akroan Sergeant
- `devotion-b` (2): Slithering Shade; Pharika, God of Affliction
- `tokens` (1): Borrowed Grace
- `sacrifice` (1): Ravenous Squirrel
- `evasion` (1): Seismic Tutelage
- `buff` (1): Bolrac-Clan Basher
- `opp-mill` (1): Hedonist's Trove
- `burn` (1): Gisela, Blade of Goldnight
- `drain` (1): Gisela, Blade of Goldnight
- `devotion-g` (1): Pharika, God of Affliction
- `graveyard` (1): Pharika, God of Affliction
- `has:land+forest` (1): Awakener Druid
- `noncreature` (1): Alicia Masters, Skilled Sculptor
- `removal` (1): Draugr Necromancer

## Needs the pipeline has that no tagger gave (possibly wrong)

- `graveyard-ability` (2): Blanchwood Prowler; Smuggler's Copter
- `ramp` (2): Condescend; Heaven // Earth
- `has:card+treasure|food|clues` (1): Ravenous Squirrel
- `death-payoff` (1): Ravenous Squirrel
- `devotion-B` (1): Pharika, God of Affliction
- `devotion-G` (1): Pharika, God of Affliction
- `spells` (1): Alicia Masters, Skilled Sculptor
