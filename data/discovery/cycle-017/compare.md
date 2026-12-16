# Tag discovery: cycle-017

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 3/3 of his is-tags, 0/2 needs matched exactly
- T2: 3/3 of his is-tags, 1/2 needs matched exactly
- T3: 3/3 of his is-tags, 1/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `freeze` — 3 tagger(s), 4 card(s): Kitnap; Rowdy Snowballers; Frost Trickster; Fogwalker
  - T1: stops a permanent from untapping during its controller's next untap step; sources: text "doesn't untap during its controller's next untap step"; use: needs tapper when it only freezes (Fogwalker), so the engine should offer tappers together with freeze cards
  - T2: keeps an opposing permanent tapped beyond the moment: stun counters, "doesn't untap during its controller's next untap step"; sources: text "stun counter", "doesn't untap"; use: a child of interaction (alongside tapper) that tempo or aggro decks want a few of, and it pairs with attack-trigger and saboteur creatures
  - T3: keeps an opposing permanent tapped for more than a moment: stun counters, "doesn't untap during its controller's next untap step"; sources: text "stun counter", "doesn't untap"; use: like with like in tempo decks, and freeze effects without a tap need tapper
- `land-creatures` — 3 tagger(s), 2 card(s): Earthbending Student; Earthbending Student (needs)
  - T1: turns lands into creatures or is a creature land (earthbend, awaken, animate-land, manlands); sources: text "earthbend" / "awaken" / "becomes a ... creature ... that's still a land"; use: like with like. Payoffs that care about land creatures need it, and it pairs with landfall because animated lands that die return
  - T2: animates your lands into creatures or rewards land creatures; sources: text "earthbend", "land you control becomes a ... creature", "land creatures you control", awaken; use: like with like (animators and land-creature payoffs want each other), and pairs with landfall and lands-in-graveyard decks
  - T3: turns lands into creatures or rewards land creatures (earthbend, animate land, "land creatures you control"); sources: text "earthbend", "becomes a ... creature that's still a land", "land creatures"; use: like with like, and land-creature payoffs need these sources
- `lure` — 3 tagger(s), 1 card(s): Nath's Elite
  - T1: forces creatures to block it (lure effects); sources: text "All creatures able to block ... do so" / "must be blocked"; use: pairs with deathtouch (has:creature+deathtouch on the lure body, or deathtouch givers) and go-wide alpha strikes
  - T2: forces creatures to block it ("all creatures able to block ... do so", "must be blocked"); sources: text "able to block" + "do so", "must be blocked if able"; use: pairs with deathtouch- and first-strike-granting, lets the rest of the team swing through unblocked, and decks want only one or two
  - T3: forces all able creatures to block it; sources: text "All creatures able to block ... do so"; use: pairs with deathtouch- or first-strike-granting effects (one-sided wrath) and with an alpha strike from the rest of the team
- `expend` — 2 tagger(s), 1 card(s): Bark-Knuckle Boxer
  - T1: has a "whenever you expend N" trigger; sources: text "expend"; use: like with like. Decks with several want cheap instants/flash and mana sinks to reach the threshold
  - T3: has an "expend N" trigger, rewarded for spending a lot of mana in one turn; sources: text "you expend"; use: expend cards want each other and want mana sinks, cheap spells and ramp so the trigger is reached
- `extra-turn` — 2 tagger(s), 1 card(s): Temporal Extortion
  - T1: takes an extra turn; sources: text "take an extra turn"; use: like with like. Strongest with attack triggers and an aggressive board, so a deck that has one may want a second
  - T3: takes an extra turn; sources: text "take an extra turn"; use: decks want one or two; pairs with haste and big attackers
- `delirium` — 2 tagger(s), 1 card(s): Patchwork Beastie
  - T1: wants four or more card types among cards in your graveyard; sources: text "Delirium" / "card types among cards in your graveyard"; use: like with like. Needs graveyard fillers and a mix of card types (lands, artifacts, enchantments, instants), not only creatures
  - T3: needs four or more card types in your graveyard; sources: text "Delirium" / "card types among cards in your graveyard"; use: wants self-mill plus noncreature types (lands, artifacts, instants, enchantments) going to the graveyard; delirium cards want each other
- `name-lock` — 1 tagger(s), 2 card(s): Voidstone Gargoyle; Skyseer's Chariot
  - T1: chooses a nonland card name and stops or taxes that card's spells and abilities; sources: text "choose a nonland card name" / "card name"; use: child of interaction, a narrow hoser; the engine should count it as weak interaction in draft (one-of at most)
- `cost-reducer` — 1 tagger(s), 2 card(s): Artist's Talent; Nogi, Draco-Zealot
  - T1: makes other spells you cast cost less (by type, tribe or color); sources: text "spells you cast cost {N} less"; use: like with like for spell or tribal decks; pairs with the card group it discounts (noncreature, tribe)
- `stax` — 1 tagger(s), 2 card(s): Voidstone Gargoyle; Skyseer's Chariot
  - T3: taxes or forbids the opponent's spells or abilities (name a card, "can't be cast", "costs {N} more"); sources: text patterns "can't be cast", "can't be activated", "cost {N} more"; use: a child of interaction; a deck wants one or two, and it pairs with other hate pieces in a controlling deck
- `edict` — 1 tagger(s), 1 card(s): Chittering Harvester
  - T1: makes an opponent sacrifice a creature of their choice; sources: text "sacrifices a creature" / "each opponent sacrifices"; use: child of removal, the removal that beats hexproof, ward and indestructible threats. Lets the engine offer an answer to the opponent bombs it knows those keywords protect
- `damage-amp` — 1 tagger(s), 1 card(s): Artist's Talent
  - T1: increases noncombat damage your sources deal; sources: text "deals that much damage plus"; use: needs burn and drain, and turns many small pings into a wincon
- `mutate` — 1 tagger(s), 1 card(s): Chittering Harvester
  - T3: has mutate or rewards a creature mutating; sources: "Mutate" keyword / "whenever this creature mutates"; use: mutate cards want each other and want non-Human creatures to mutate onto (the engine could check creature types from Scryfall)

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `buff` (5): Heroes' Hangout; Wolfir Silverheart; Lizard Blades; Invasion of Tolvada // The Broken Sky; Tajic, Legion's Edge
- `interaction` (5): Voidstone Gargoyle; Kitnap; Willbender; Skyseer's Chariot; Fogwalker
- `opp-exile` (3): Unlicensed Hearse; Void Maw; Liesa, Forgotten Archangel
- `wincon` (2): Wolfir Silverheart; Professor Hulk
- `top-manipulation` (2): Old Thrush; Anticipate
- `auras` (2): Kitnap; Spiral into Solitude
- `steal` (1): Kitnap
- `tapper` (1): Kitnap
- `removal` (1): Karona's Zealot
- `combat-trick` (1): Wingbeat Warrior
- `reanimation` (1): Invasion of Tolvada // The Broken Sky
- `card-advantage` (1): Urza's Blueprints
- `tutor` (1): Ramosian Sky Marshal
- `first-strike` (1): Tajic, Legion's Edge

## Needs two or more taggers gave that the pipeline lacks

- `creatures` (4): Chittering Harvester; Unlicensed Hearse; Luxknight Breacher; Skyseer's Chariot
- `big-creatures` (2): Lizard Blades; Tyranid Prime
- `burn` (1): Artist's Talent
- `removal` (1): Void Maw
- `death-trigger` (1): Liesa, Forgotten Archangel
- `lands-in-graveyard` (1): Patchwork Beastie
- `has:creature+pow<=2` (1): Tajic, Legion's Edge
- `sweeper` (1): Tajic, Legion's Edge
- `has:creature+mv>=4` (1): Morbid Curiosity
- `tapper` (1): Fogwalker

## Needs the pipeline has that no tagger gave (possibly wrong)

- `mill` (4): Carnage, Crimson Chaos; Rite of the Moth; Patchwork Beastie; Invasion of Tolvada // The Broken Sky
- `fixing` (3): Rite of the Moth; Conclave Cavalier; Liesa, Forgotten Archangel
- `tokens` (2): Luxknight Breacher; Morbid Curiosity
- `death-payoff` (2): Goblin Turncoat; Morbid Curiosity
- `graveyard-ability` (2): Artist's Talent; Heirloom Mirror // Inherited Fiend
- `discard` (2): Patchwork Beastie; Invasion of Tolvada // The Broken Sky
- `has:creature+mv>=5` (1): Rite of the Moth
- `tribe-goblin` (1): Goblin Turncoat
- `multicolor` (1): Obelisk of Naya
- `sac-outlet` (1): Conclave Cavalier
- `has:rebel+permanent+mv<=6` (1): Ramosian Sky Marshal
- `has:card+treasure|food|clues` (1): Morbid Curiosity
- `has:creature+discounted-highcost` (1): Morbid Curiosity
