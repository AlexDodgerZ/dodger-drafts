# Tag discovery: cycle-021

62 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 3/3 of his is-tags, 0/2 needs matched exactly
- T2: 3/3 of his is-tags, 0/2 needs matched exactly
- T3: 3/3 of his is-tags, 0/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `delirium` — 2 tagger(s), 2 card(s): Drag to the Roots (needs); Drag to the Roots
  - T1: cares about four or more card types in your graveyard (delirium, "card types among cards in your graveyard"); sources: text "card types among cards in your graveyard"; use: like with like, and it needs self-mill/discard plus card-type variety (artifacts, lands, enchantments) in the graveyard
  - T2: cares about the number of card types in your graveyard; sources: text "Delirium" or "card types among cards in your graveyard"; use: like with like, and these cards need graveyard fillers that bin varied types (self-mill, lands-in-graveyard, artifacts/enchantments that sacrifice themselves) rather than plain creature-only mill
  - T3: cares about four or more card types in your graveyard (delirium, "card types among cards in your graveyard"); sources: the word delirium or that phrase; use: like with like, and these need graveyard fillers that bin varied types (artifacts, lands, enchantments, instants)
- `go-wide` — 1 tagger(s), 8 card(s): Raphael, the Nightwatcher; Flying Crane Technique; Invasion of Kylem // Valor's Reach Tag Team; Chatzuk, Mighty Guitarist; Bast, Panther Goddess; Frontier Warmonger
  - T2: rewards attacking with several creatures at once (attacking creatures get a bonus, "two or more creatures attack", "attack with N or more", battalion, band); sources: text "attacking creatures you control", "two or more creatures ... attack", "attack with (three|four|eight) or more", "whenever you attack" with per-creature scaling; use: like with like, and these payoffs need tokens or a creature-dense deck, so the engine can offer them together with token makers and cheap attackers
- `wide-attack` — 1 tagger(s), 6 card(s): Invasion of Kylem // Valor's Reach Tag Team; Chatzuk, Mighty Guitarist; Bast, Panther Goddess; Neyali, Suns' Vanguard; Champions from Beyond; Horn of the Mark
  - T3: rewards attacking with two or more creatures at once (party counts, "whenever two or more creatures you control attack", "whenever you attack with N or more", battalion, banding, token-attack triggers); sources: those phrases in text; use: like with like in go-wide decks, and these cards need tokens or creatures
- `alpha-strike` — 1 tagger(s), 5 card(s): Raphael, the Nightwatcher; Flying Crane Technique; Neyali, Suns' Vanguard; Frontier Warmonger; Champions from Beyond
  - T3: a one-shot or static effect that turns a board of attackers into lethal (mass double strike, mass +X/+X, mass evasion, untap-and-swing); sources: "attacking creatures you control have double strike", "creatures you control get +N/+N and gain", "untap all creatures you control" plus combat keywords, "with eight or more creatures ... +4/+4"; judgment for edge cases; use: go-wide and token decks want one or two as their closer, and it is a deck-building job like wincon (decks want a few, not many)
- `group-attack` — 1 tagger(s), 3 card(s): Chatzuk, Mighty Guitarist; Champions from Beyond; Horn of the Mark
  - T1: rewards attacking with two or more creatures at once (battalion, "two or more creatures you control attack", "attack with four or more creatures", banding bands); sources: text "two or more creatures", "attack with N or more", battalion keyword; use: like with like in go-wide aggro and needs tokens/attackers
- `ninjutsu` — 1 tagger(s), 1 card(s): Raphael, the Nightwatcher
  - T1: ninjutsu, sneak and other cards that put themselves in by returning an unblocked attacker, or reward doing so; sources: text "Ninjutsu", "Sneak", "return an unblocked attacker you control"; use: like with like (ninja decks want several), and they need cheap evasive creatures to return (has:creature+evasion+mv<=2) and etb creatures to replay
- `storm-count` — 1 tagger(s), 1 card(s): Narset, Jeskai Waymaster
  - T1: counts spells cast this turn (storm, "number of spells you've cast this turn"); sources: text "spells you've cast this turn", storm keyword; use: like with like and needs cheap spells (second-spell)
- `revolt` — 1 tagger(s), 1 card(s): Minthara, Merciless Soul (needs)
  - T1: rewards a permanent of yours leaving the battlefield this turn (revolt, experience-on-leave); sources: text "a permanent you controlled left the battlefield this turn"; use: needs has:sac-outlet|blink|sacrifice-fodder, like with like with leave-the-battlefield decks
- `free-cast` — 0 tagger(s), 0 card(s): 
  - T1: casts a spell without paying its mana cost (cascade, Reinterpret, "cast ... without paying its mana cost"); sources: text "without paying its mana cost", cascade keyword; use: wants high-value expensive spells to cast for free (a need of has:card+mv>=N), like with like in a big-spells/cascade deck
  - T3: casts a spell without paying its mana cost from hand, library or exile (cascade, "cast ... without paying its mana cost", discover); sources: those phrases in text; use: payoff cards that want expensive spells to cheat, and like with like in a big-spells deck

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `buff` (8): Raphael, the Nightwatcher; Flying Crane Technique; Invasion of Kylem // Valor's Reach Tag Team; Xenagos, God of Revels; Chatzuk, Mighty Guitarist; Bast, Panther Goddess; Neyali, Suns' Vanguard; Champions from Beyond
- `wincon` (3): Sorin, Grim Nemesis; Maga, Traitor to Mortals; Garruk, Caller of Beasts
- `drain` (3): Sorin, Grim Nemesis; Maga, Traitor to Mortals; Golbez, Crystal Collector
- `evasion-granting` (3): Flying Crane Technique; Ardbert, Warrior of Darkness; Frontier Warmonger
- `cast-from-exile` (2): Reinterpret; Ethersworn Sphinx
- `sweeper` (2): Nahiri's Wrath; Silence the Believers
- `haste` (2): Invasion of Kylem // Valor's Reach Tag Team; Xenagos, God of Revels
- `double-strike` (1): Raphael, the Nightwatcher
- `blink` (1): Raphael, the Nightwatcher
- `tap-ability` (1): Flying Crane Technique
- `card-draw` (1): Allure of the Unknown
- `top-manipulation` (1): Hua Tuo, Honored Physician
- `vigilance` (1): Captain America's Shield
- `auras` (1): Coerced to Kill
- `empty-hand` (1): Narset, Jeskai Waymaster
- `death-payoff` (1): Sporogenesis
- `opp-exile` (1): Silence the Believers
- `mana-sink` (1): Silence the Believers
- `artifact-tokens` (1): Cayth, Famed Mechanist

## Needs two or more taggers gave that the pipeline lacks

- `big-creatures` (4): Hua Tuo, Honored Physician; Xenagos, God of Revels; Garruk, Caller of Beasts; Death's Presence
- `evasion` (2): Raphael, the Nightwatcher; Wrecking Ogre
- `creatures` (2): Luxknight Breacher; Yeva, Nature's Herald
- `attackers` (2): Invasion of Kylem // Valor's Reach Tag Team; Horn of the Mark
- `artifact-tokens` (2): Golbez, Crystal Collector; Sarcatog
- `has:legendary|enchantment` (1): Nashi, Searcher in the Dark
- `tribe-dragon` (1): Runescale Stormbrood // Chilling Screech
- `has:land+swamp` (1): Nightmare
- `has:creature+legendary` (1): Ardbert, Warrior of Darkness
- `has:creature+not:human` (1): Dirge Bat
- `reanimation` (1): Nahiri's Wrath
- `tokens` (1): Invasion of Kylem // Valor's Reach Tag Team
- `removal` (1): Istvan, Butcher of Eln
- `graveyard` (1): Hua Tuo, Honored Physician
- `devotion-r` (1): Xenagos, God of Revels
- `devotion-g` (1): Xenagos, God of Revels
- `has:creature+banding` (1): Chatzuk, Mighty Guitarist
- `sac-outlet` (1): Coerced to Kill
- `second-spell` (1): Narset, Jeskai Waymaster
- `has:creature+mv=1` (1): Abiding Grace
- `has:land+plains` (1): Arctic Aven

## Needs the pipeline has that no tagger gave (possibly wrong)

- `fixing` (4): Flying Crane Technique; Hostile Takeover; Narset, Jeskai Waymaster; Cayth, Famed Mechanist
- `mill` (4): Hua Tuo, Honored Physician; Drag to the Roots; Wrenn and Six; Sarcatog
- `tokens` (3): Luxknight Breacher; Demon of Catastrophes; Death's Presence
- `graveyard-ability` (3): Nahiri's Wrath; Narset, Jeskai Waymaster; Tiger Shark, Abyssal Hunter
- `discard` (3): Hua Tuo, Honored Physician; Drag to the Roots; Wrenn and Six
- `attackers` (2): Bast, Panther Goddess; Champions from Beyond
- `has:dragon` (1): Runescale Stormbrood // Chilling Screech
- `devotion-B` (1): Nightmare
- `kill` (1): Istvan, Butcher of Eln
- `saboteur` (1): Hovel Hurler
- `devotion-R` (1): Xenagos, God of Revels
- `devotion-G` (1): Xenagos, God of Revels
- `creatures` (1): Chatzuk, Mighty Guitarist
- `death-trigger` (1): Demon of Catastrophes
- `death-payoff` (1): Demon of Catastrophes
- `graveyard` (1): Wrenn and Six
- `has:card+mv<=2` (1): Narset, Jeskai Waymaster
- `has:creature+mv<=1` (1): Abiding Grace
- `devotion-W` (1): Arctic Aven
- `artifacts` (1): Sarcatog
- `has:card+treasure|food|clues` (1): Sarcatog
- `counters` (1): Cayth, Famed Mechanist
- `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` (1): Cayth, Famed Mechanist
