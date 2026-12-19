# Tag discovery: cycle-020

62 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 3/3 of his is-tags, 0/2 needs matched exactly
- T2: 3/3 of his is-tags, 0/2 needs matched exactly
- T3: 3/3 of his is-tags, 0/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `opp-draws` — 3 tagger(s), 2 card(s): Tataru Taru; Tataru Taru (needs)
  - T1: makes an opponent draw, especially on your turn (group draw, "target opponent may draw", Howling Mine effects); sources: "opponent draws"/"each player draws"; use: Tataru-style and "whenever an opponent draws" punishers need it; like with like for a small symmetric-draw deck
  - T2: makes an opponent draw cards, or gives them cards on your turn (symmetric draw, Howling Mine, "target opponent draws", wheels); sources: text "each player draws" / "target opponent ... draws" / "opponent may draw" (computed); use: payoffs that trigger on opponents drawing (Tataru, Scions' Secretary, Nekusar-style) need it; like with like
  - T3: makes an opponent draw cards (symmetrical draw, "target opponent draws", Howling Mine, wheels); sources: "each player draws", "target opponent may draw", "opponent draws"; use: some card needs it (Tataru, Nekusar-style punishers, Ghostly Pilferer-style "whenever an opponent draws")
- `forced-attack` — 3 tagger(s), 2 card(s): Thantis, the Warweaver; Don't Move (needs)
  - T1: forces opposing creatures to attack (goad, "attack each combat if able", lures to attack); sources: "goad", "attack each combat if able"; use: pairs with blockers that punish attackers (deathtouch, first strike, high toughness) and with cards that punish tapped creatures; like with like
  - T2: makes opposing creatures attack (goad, "attacks each combat if able", lure that forces combat); sources: text "attack(s) each combat if able" or "goad" (computed); use: pairs with deathtouch, first strike and high-toughness blockers and with tapped-creature punishers (Don't Move); like with like for goad decks
  - T3: makes opposing creatures attack (goad, "attack each combat if able", lure-the-opponent effects); sources: "attack each combat if able", "goad"; use: asks for blockers that punish attackers (deathtouch, first strike, high toughness) and pays off "whenever a creature attacks you"
- `void` — 3 tagger(s), 1 card(s): Elegy Acolyte
  - T1: cares whether a nonland permanent left the battlefield this turn or a spell was warped (the Void ability word, warp payoffs); sources: "Void —" ability word, "warped this turn"; use: like with like, and every void card needs things that make your own permanents leave cheaply (sac outlets, blink, fodder, temporary tokens), which the engine should offer alongside
  - T2: cares whether a nonland permanent left the battlefield this turn (or a spell was warped): the Void ability word; sources: the word "Void —" in text (computed); use: void cards want each other and want cheap ways to make a permanent leave each turn (sac outlets, fodder, blink, removal), the way crime wants targets-opponent
  - T3: rewards a nonland permanent (anyone's) having left the battlefield this turn: void, revolt-style "left the battlefield this turn" checks; sources: "Void —", "left the battlefield this turn"; use: some card needs it (it asks for removal, bounce, blink, sac outlets, temporary creatures), and void cards want each other
- `counter-carriers` — 2 tagger(s), 2 card(s): Deepglow Skate (needs); Aven Courier (needs)
  - T1: permanents that carry counters of any kind (+1/+1, loyalty, charge, oil, time, keyword, study, lore); sources: computed union of counters, planeswalkers, charge-counters, oil, keyword-counters and "with N ... counters"; use: the need of every counter-doubler, proliferate and counter-mover, which today can only ask for one kind
  - T2: a permanent that carries counters of any kind: +1/+1, loyalty, charge, time, oil, lore, study, shield; sources: computed union of counters, planeswalkers, charge-counters, time-counters, oil, Sagas and "counter on" text; use: parent tag that proliferate, counter-doubling (Deepglow Skate) and counter-copying (Aven Courier) cards need, so they pair with any counter deck, not only +1/+1
- `keyword-counters` — 2 tagger(s), 2 card(s): Aven Courier (needs); Dust Animus
  - T1: puts keyword counters (flying, lifelink, deathtouch, menace and the like) on creatures; sources: "<keyword> counter"; use: like with like and a supply for counter-movers and copiers like Aven Courier and proliferate
  - T3: puts keyword counters (flying, lifelink, deathtouch, menace, shield, etc.) on permanents; sources: "a flying counter", "lifelink counter", "a <keyword> counter"; use: counter-copying, proliferate and counter-doubling cards (Aven Courier, Deepglow Skate) ask for it, and it is a light supplier to counters payoffs
- `clones` — 1 tagger(s), 8 card(s): Endless Evil; Tempestra, Dame of Games; Mizzix, Replica Rider; Tender Wildguide; Esika's Chariot; Soul Foundry
  - T3: makes token copies of your own creatures or permanents (copy-of-target, offspring, encore-style); sources: "token that's a copy of"; use: like with like, and it asks for creatures worth copying (etb, death-trigger, attack-trigger, legendary)
- `creature-copy` — 1 tagger(s), 7 card(s): Endless Evil; Tempestra, Dame of Games; Mizzix, Replica Rider; Soul Foundry; Theoretical Duplication; Shaun, Father of Synths
  - T1: makes token copies of creatures (clone tokens, temporary copies, imprint copies, "create a token that's a copy"); sources: text "token that's a copy of" + creature; use: needs creatures worth copying (etb, death-trigger, legendary-safe), and decks with strong ETB creatures look for it the way they look for blink
- `clone` — 1 tagger(s), 6 card(s): Endless Evil; Tempestra, Dame of Games; Esika's Chariot; Soul Foundry; Shaun, Father of Synths; Foggy Swamp Visions
  - T2: makes token copies of a creature you control (or a creature card): Esika's Chariot, Tempestra, Soul Foundry, Endless Evil; sources: text "token that's a copy of" aimed at your own creature or card (computed); use: clone cards want creatures whose value is in their triggers (etb, death-trigger, attack-trigger) and are offered beside them; a deck with clones should be shown copy targets
- `any-graveyard` — 1 tagger(s), 5 card(s): Grimoire of the Dead; Emperor of Bones; Yawgmoth's Vile Offering; Mnemonic Deluge; Foggy Swamp Visions
  - T1: uses creature cards from any graveyard, opponents' included (mass reanimation from all graveyards, "from a graveyard", exile-and-copy from opponents); sources: "all graveyards"/"from a graveyard" + creature card; use: needs removal that kills rather than exiles (`kill`) and opp-mill, so the engine pairs it with destroy effects instead of only self-mill
- `cast-outside-hand` — 1 tagger(s), 5 card(s): Mizzix, Replica Rider (needs); Faldorn, Dread Wolf Herald (needs); Desdemona, Freedom's Edge; Garruk's Horde; Underworld Breach
  - T1: lets you cast spells from anywhere but your hand (parent: flashback, escape, foretell, plot, adventure-from-exile, impulse draw, casting from the top of library, cascade); sources: union of graveyard-ability casting, cast-from-exile, plot, adventure, "cast ... from the top of your library"; use: parent tag so payoffs like Mizzix, Ghostly Pilferer-style triggers and Faldorn ask once instead of naming each child
- `temporary-creatures` — 1 tagger(s), 5 card(s): Tempestra, Dame of Games; Fiery Bombardment (needs); Emperor of Bones; Shaun, Father of Synths; Foggy Swamp Visions
  - T3: puts creatures onto the battlefield that are sacrificed or exiled at end of turn (threaten effects, hasty end-step copies, unearth, Emperor of Bones/Foggy Swamp style reanimation); sources: "sacrifice it at the beginning of the next end step", "exile it at the beginning of the next end step"; use: asks for sac-outlet and death-payoff to cash in the creature before it goes, and feeds void/revolt
- `off-hand-casting` — 1 tagger(s), 5 card(s): Mizzix, Replica Rider (needs); Faldorn, Dread Wolf Herald; Desdemona, Freedom's Edge; Garruk's Horde; Underworld Breach
  - T3: lets you cast cards from anywhere other than your hand: from exile (impulse, foretell, plot, adventure), graveyard (flashback, escape, Underworld Breach), library top (Garruk's Horde), command zone; sources: union of cast-from-exile and the casting half of graveyard-ability, plus "cast ... from the top of your library"; use: parent of cast-from-exile; payoffs that say "a spell from anywhere other than your hand" ask for it
- `lord` — 1 tagger(s), 2 card(s): Raphael, Fiendish Savior; Kinsbaile Cavalier
  - T1: gives other creatures of a named type +N/+N or abilities; sources: "Other <type>s you control get"; use: like with like; with shared-type it tells the engine a tribe deck has its payoff, so a second tribe isn't offered on top
- `shared-type` — 1 tagger(s), 2 card(s): Metallic Mimic; Metallic Mimic (needs)
  - T1: a deck with many creatures sharing one creature type, whichever it is (named-type-free tribal: Metallic Mimic, changelings, Coat of Arms, "choose a creature type"); sources: "choose a creature type", changeling; use: the engine measures the deck's largest tribe and counts that as supply, instead of offering a fresh named tribe package
- `protects-own` — 1 tagger(s), 2 card(s): Mithril Coat; K'Vort-Class Raider
  - T3: repeatably gives your own creature indestructible, hexproof, protection or ward (Equipment, Auras, activated abilities, static "during your turn" hexproof); sources: "equipped/enchanted creature has indestructible|hexproof", "creatures you control have hexproof"; use: decks that stack value on one creature (auras, equipment, voltron, a single bomb) want one or two
- `chosen-type` — 1 tagger(s), 2 card(s): Metallic Mimic; Metallic Mimic (needs)
  - T3: rewards whatever creature type you name (Metallic Mimic, Vanquisher's Banner, Cavern of Souls, Kindred Discovery); sources: "choose a creature type"; use: the need is met by the deck's largest creature type, not a fixed tribe, so the engine should score it against the pool's biggest tribe and use it to consolidate existing tribal subthemes rather than offer new ones
- `tribal-lord` — 1 tagger(s), 1 card(s): Raphael, Fiendish Savior
  - T2: gives creatures of a named type +N/+N or keywords (a lord); sources: text "Other <Type>s you control get +"; use: lords are what make a tribe worth drafting; the engine should only push a tribe after it has a lord or payoff and several bodies, and should prefer cards of the tribe a lord already names
- `counter-doubler` — 1 tagger(s), 1 card(s): Deepglow Skate
  - T2: doubles counters or makes counters you place come in extra (Deepglow Skate, Doubling Season, Hardened Scales); sources: text "double the number of" counters / "that many plus one" (computed); use: needs counter-carriers; like with like with proliferate
- `tribal-support` — 1 tagger(s), 1 card(s): Metallic Mimic
  - T2: a payoff that works for whatever creature type you choose or name (Metallic Mimic, Vanquisher's Banner, Cavern of Souls, changelings); sources: text "choose a creature type" / "the chosen type", or changeling (computed); use: offered to any deck that already holds several creatures of one type, without the engine opening a new tribe; it rewards depth in an existing tribe rather than starting another
- `counter-copier` — 1 tagger(s), 1 card(s): Aven Courier
  - T2: puts a counter of a kind already on one permanent onto another (Aven Courier, counter-moving effects); sources: judgment or text "counter of that kind"; use: needs counter-carriers, especially unusual counters (shield, lifelink, flying, indestructible keyword counters)
- `counter-giver|buff` — 1 tagger(s), 1 card(s): Faerie Bladecrafter (needs)
- `hand-size` — 0 tagger(s), 0 card(s): 
  - T1: rewards holding many cards in hand (power equal to hand size, no maximum hand size, "seven or more cards in hand"); sources: "cards in your hand" as a count, "no maximum hand size"; use: the opposite of empty-hand, wants extra-draw and few cheap discard outlets; like with like
- `big-hand` — 0 tagger(s), 0 card(s): 
  - T3: rewards having many cards in hand (power/toughness or effects equal to hand size, no maximum hand size); sources: "number of cards in your hand", "no maximum hand size"; use: asks for card-draw, like with like, the opposite of empty-hand

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `buff` (4): Dromoka, the Eternal; The Meep; Sandsteppe Mastodon; Kinsbaile Cavalier
- `reanimation` (2): Grimoire of the Dead; Emperor of Bones
- `mana-sink` (2): Marshal's Anthem; Soul Foundry
- `opp-exile` (2): Godsend; Foggy Swamp Visions
- `graveyard-ability` (2): Desdemona, Freedom's Edge; Underworld Breach
- `counter-giver` (2): Metallic Mimic; Aven Courier
- `freeze` (1): Icebreaker Kraken
- `indestructible` (1): Mithril Coat
- `wincon` (1): Grimoire of the Dead
- `hexproof` (1): K'Vort-Class Raider
- `charge-counters` (1): K'Vort-Class Raider
- `attack-trigger` (1): Dromoka, the Eternal
- `counters` (1): Thantis, the Warweaver
- `death-payoff` (1): Colfenor, the Last Yew
- `card-draw` (1): Tishana, Voice of Thunder
- `death-trigger` (1): Raphael, Fiendish Savior
- `double-strike` (1): Kinsbaile Cavalier
- `proliferate` (1): Deepglow Skate
- `pays-life` (1): Zoraline, Cosmos Caller
- `drain` (1): Guiltfeeder
- `lifelink` (1): Dust Animus
- `taps-own` (1): Foggy Swamp Visions
- `fixing` (1): Golos, Tireless Pilgrim
- `clues` (1): Five Hundred Year Diary

## Needs two or more taggers gave that the pipeline lacks

- `artifact-tokens` (2): Tempestra, Dame of Games; Luxknight Breacher
- `evasion` (1): Elegy Acolyte
- `has:creature+etb|death-trigger` (1): Endless Evil
- `has:creature+etb|attack-trigger` (1): Tempestra, Dame of Games
- `devotion-r` (1): Fiery Bombardment
- `has:creature+legendary` (1): Mithril Coat
- `tribe-room` (1): Ghostly Dancers
- `kill` (1): Kraven the Hunter
- `graveyard` (1): Raphael, Fiendish Savior
- `big-creatures` (1): Trostani, Three Whispers
- `has:creature|planeswalker+legendary` (1): Yawgmoth's Vile Offering
- `has:ally+etb|attack-trigger` (1): Katara, the Fearless
- `tapper` (1): Don't Move
- `has:permanent+mv<=3+etb` (1): Zoraline, Cosmos Caller
- `devotion-w` (1): Defiler of Faith
- `creatures` (1): Luxknight Breacher
- `opp-mill` (1): Guiltfeeder
- `second-spell` (1): Underworld Breach
- `has:creature+mv=1` (1): Abiding Grace
- `has:creature+legendary+attack-trigger|etb` (1): Shaun, Father of Synths
- `has:creature+etb` (1): Foggy Swamp Visions

## Needs the pipeline has that no tagger gave (possibly wrong)

- `mill` (8): Grimoire of the Dead; Marshal's Anthem; Altar of Bhaal // Bone Offering; Emperor of Bones; Yawgmoth's Vile Offering; Desdemona, Freedom's Edge; Zoraline, Cosmos Caller; Guiltfeeder
- `discard` (6): Marshal's Anthem; Altar of Bhaal // Bone Offering; Raphael, Fiendish Savior; Yawgmoth's Vile Offering; Desdemona, Freedom's Edge; Underworld Breach
- `fixing` (5): Thantis, the Warweaver; Colfenor, the Last Yew; Gaze of Granite; Katara, the Fearless; Gorion, Wise Mentor
- `graveyard-ability` (4): Grimoire of the Dead; Mizzix, Replica Rider; Faldorn, Dread Wolf Herald; Ghostly Pilferer
- `etb` (3): Endless Evil; Tempestra, Dame of Games; Foggy Swamp Visions
- `tokens` (2): Fiery Bombardment; Colfenor, the Last Yew
- `death-payoff` (2): Fiery Bombardment; The Meep
- `graveyard` (2): Kaya the Inexorable; Overlord of the Balemurk
- `creatures` (2): K'Vort-Class Raider; Dragon Whisperer
- `ramp` (2): Gaze of Granite; Soul Foundry
- `legendary` (2): Yawgmoth's Vile Offering; Shaun, Father of Synths
- `counters` (2): Deepglow Skate; Aven Courier
- `sac-outlet` (1): Elegy Acolyte
- `has:card+sac-outlet|artifact-tokens|sacrifice-fodder` (1): Elegy Acolyte
- `artifacts` (1): Tempestra, Dame of Games
- `has:card+treasure|food|clues` (1): Tempestra, Dame of Games
- `death-trigger` (1): Fiery Bombardment
- `has:room` (1): Ghostly Dancers
- `interaction` (1): Kraven the Hunter
- `has:creature+mv>=4` (1): The Meep
- `sacrifice-fodder` (1): The Meep
- `cast-from-exile` (1): Mizzix, Replica Rider
- `untap` (1): Ghostly Pilferer
- `big-creatures` (1): Yawgmoth's Vile Offering
- `has:permanent+mv<=3` (1): Zoraline, Cosmos Caller
- `devotion-W` (1): Defiler of Faith
- `tribe-any` (1): Metallic Mimic
- `has:creature+mv<=1` (1): Abiding Grace
- `plot` (1): Dust Animus
- `has:legendary+creature` (1): Shaun, Father of Synths
- `multicolor` (1): Golos, Tireless Pilgrim
- `five-color` (1): Golos, Tireless Pilgrim
- `mana-sink` (1): Five Hundred Year Diary
