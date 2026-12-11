# Tag discovery: cycle-016

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 3/3 of his is-tags, 0/2 needs matched exactly
- T2: 3/3 of his is-tags, 1/2 needs matched exactly
- T3: 2/3 of his is-tags, 1/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `wheel` — 2 tagger(s), 2 card(s): Lutri, Pauper Otter; Tolarian Winds
  - T1: discards (or shuffles) your hand and draws a fresh one; sources: text "discard your hand, then draw" / "discard all the cards in your hand, then draw"; use: supplies graveyard and discard payoffs (madness, threshold, reanimation) and pairs with empty-hand decks that dump their hand first
  - T3: discards your hand and draws a fresh one (Tolarian Winds, Lutri, Wheel effects); sources: text "discard your hand" / "discard all the cards in your hand" followed by draw; use: like with like, and graveyard/madness/empty-hand decks want it
- `stax` — 2 tagger(s), 1 card(s): Loxodon Gatekeeper
  - T1: slows the opponent's development or tempo by symmetric or one-sided rules (enters tapped, taxes, can't untap); sources: text "your opponents control enter tapped", "cost {N} more", "don't untap"; use: a kind of interaction for aggressive/tempo decks, decks want one or two and it pairs with fast clocks
  - T2: slows the opponent's development or actions without removing anything: their permanents enter tapped, their spells cost more, their things don't untap; sources: text patterns like "your opponents control enter tapped", "cost {N} more", "don't untap" on opposing permanents; use: like with like in tempo/prison decks, and a hint that the deck wants to be the aggressor or the controller
- `play-from-top` — 1 tagger(s), 1 card(s): Realmwalker
  - T1: lets you play or cast cards from the top of your library; sources: text "cast ... from the top of your library", "play lands from the top"; use: it needs top-manipulation, and decks with several of these and scry/surveil chain value
- `fight` — 1 tagger(s), 1 card(s): Savage Swipe
  - T2: removal that uses your own creature's power (fight, "deals damage equal to its power to"); sources: text "fights" / "damage equal to its power"; use: such cards need big-creatures or high-power creatures in the deck; like with like in green decks without other removal
- `chosen-type` — 1 tagger(s), 1 card(s): Realmwalker
  - T2: cards that name a creature type and reward that type (Realmwalker, Vanquisher's Banner, Cavern-like effects); sources: text "choose a creature type"; use: needs the deck's most common creature subtype, so the engine should read which tribe the deck already leans on and treat changelings as wild cards
- `taxing` — 1 tagger(s), 1 card(s): Loxodon Gatekeeper
  - T3: slows or taxes the opponent's own plays (enter-tapped, cost increases, can't-untap, "spells cost more"); sources: text patterns like "your opponents control enter tapped", "cost {N} more"; use: aggressive and tempo decks want a few, like with like
- `cheat-into-play` — 1 tagger(s), 1 card(s): Ultra Magnus, Tactician // Ultra Magnus, Armored Carrier
  - T3: puts creature cards from hand onto the battlefield without casting them (Sneak Attack, Elvish Piper, Ultra Magnus); sources: text "put a creature card from your hand onto the battlefield"; use: the card needs big creatures, and big creatures should seek it
- `edict` — 1 tagger(s), 1 card(s): Warren Weirding
  - T3: forces a player to sacrifice a creature of their choice; sources: text "sacrifices a creature"; use: a kind of removal (interaction child) that gets past hexproof and indestructible, better against decks with few creatures
- `tribal` — 0 tagger(s), 0 card(s): 
  - T3: cares about one chosen creature type (changelings, "choose a creature type" lords and card advantage); sources: text "choose a creature type", changeling; use: decks heavy in any one creature type want it, and it is the generic side of tribe-<type>

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `wincon` (5): Ultra Magnus, Tactician // Ultra Magnus, Armored Carrier; Gideon Jura; Call the Skybreaker; Giant Space Amoeba; Vorpal Sword
- `counter-giver` (3): Command the Stage; Sandsteppe War Riders; Earthen Arms
- `interaction` (3): Loxodon Gatekeeper; Shimmering Efreet; Muraganda Eldrazi
- `card-advantage` (2): Sinuous Benthisaur; Nyota Uhura, Communications
- `death-payoff` (2): Hunger of the Howlpack; Tragic Banshee
- `tokens` (2): Hexgold Halberd; Giant Space Amoeba
- `saboteur` (1): Prosperous Thief
- `transform` (1): Ultra Magnus, Tactician // Ultra Magnus, Armored Carrier
- `steal` (1): Coffin Queen
- `cast-from-exile` (1): Ethereal Valkyrie
- `death-trigger` (1): Bone Shredder
- `auras` (1): Nylea's Emissary
- `heroic` (1): Nylea's Emissary
- `evasion-granting` (1): Nylea's Emissary
- `removal` (1): Shimmering Efreet
- `combat-trick` (1): Everybody Lives!
- `etb` (1): Trial of Knowledge
- `tapper` (1): Kashi-Tribe Reaver
- `counters` (1): Phantom Flock

## Needs two or more taggers gave that the pipeline lacks

- `evasion` (3): Prosperous Thief; Moon-Circuit Hacker; Vorpal Sword
- `creatures` (3): Luxknight Breacher; Hexbane Tortoise; Realmwalker
- `evasion-granting` (2): Casey Jones, Asphalt Hooligan; Vorpal Sword
- `removal` (2): Hunger of the Howlpack; Tragic Banshee
- `drain` (1): Command the Stage
- `treasure` (1): Sandsteppe War Riders
- `clues` (1): Sandsteppe War Riders
- `blood` (1): Sandsteppe War Riders
- `tribe-cave` (1): Sinuous Benthisaur
- `buff` (1): Casey Jones, Asphalt Hooligan
- `opp-mill` (1): Coffin Queen
- `has:creature+evasion` (1): Sea-Dasher Octopus
- `tokens` (1): Family Reunion
- `tribe-otter` (1): Alania, Divergent Storm
- `tribe-cartouche` (1): Trial of Knowledge
- `sac-outlet` (1): Tragic Banshee
- `has:creature+dash` (1): Warbringer
- `counter-giver` (1): Phantom Flock
- `proliferate` (1): Phantom Flock

## Needs the pipeline has that no tagger gave (possibly wrong)

- `discard` (4): Command the Stage; Nimble Mongoose; Call the Skybreaker; Thwart the Grave
- `mill` (3): Command the Stage; Call the Skybreaker; Thwart the Grave
- `evasion-granting` (3): Prosperous Thief; Sea-Dasher Octopus; Moon-Circuit Hacker
- `graveyard-ability` (3): Lutri, Pauper Otter; Tolarian Winds; Trial of Knowledge
- `sac-outlet` (2): Runewing; Coffin Queen
- `ring` (1): Soothing of Sméagol
- `has:cave` (1): Sinuous Benthisaur
- `has:otter` (1): Alania, Divergent Storm
- `has:cartouche` (1): Trial of Knowledge
- `multicolor` (1): Letter of Acceptance
- `tribe-any` (1): Realmwalker
- `ramp` (1): Vorpal Sword
