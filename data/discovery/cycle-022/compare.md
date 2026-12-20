# Tag discovery: cycle-022

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 3/3 of his is-tags, 0/2 needs matched exactly
- T2: 2/3 of his is-tags, 0/2 needs matched exactly
- T3: 3/3 of his is-tags, 0/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `multiplayer-only` — 2 tagger(s), 4 card(s): Suppressor Skyguard; Sower of Discord; Orzhov Advokist; Bitter Feud
  - T1: text that only works with two or more opponents (chooses two players, "another opponent who isn't being attacked", goad-style politics); sources: text "choose two players", "another opponent", "each player may"; use: in two-player drafts the engine should score these as their body alone and never offer them as payoffs
  - T3: text that does nothing in a two-player game (another opponent who isn't attacked, choose two players other than you, goad-only effects); sources: "another opponent", "each other opponent", "if that player has another opponent"; use: the engine should read such text as blank in a 1v1 draft and score the card as its body
- `clone` — 2 tagger(s), 2 card(s): Faerie Artisans; Dominion Saboteur
  - T1: makes a copy of a creature, by entering as one or creating a token copy; sources: text "copy of" with creature/permanent, "enter as a copy"; use: clones want strong etb and counters creatures nearby, and the engine can treat them as a light payoff for etb
  - T3: makes a copy of a creature or permanent already on the battlefield (as a token or as itself entering as a copy); sources: text "copy of" + "creature"/"artifact" on a permanent or spell, "enter as a copy"; use: etb creatures and creatures with counters are what clones want to copy, and clones go with etb/blink decks like with like
- `opponent-dependent` — 1 tagger(s), 9 card(s): Faerie Artisans; Dauntless Dismantler; Tomik, Distinguished Advokist; Bold Plagiarist; Land Tax; Zodiac Tiger
  - T1: does little or nothing unless the opponent plays a certain kind of card or action (their creatures entering, their fliers, their counters, their artifacts, their Forests); sources: judgment, helped by "an opponent controls ... enters", landwalk, "creatures your opponents control can't"; use: the engine should discount these in solo or pod drafts where the opposing deck is unknown, and avoid offering them as theme cards
- `pillow-fort` — 1 tagger(s), 5 card(s): Noble Ox; Azor's Elocutors (needs); Orzhov Advokist; Everybody Lives!; Forbidding Spirit
  - T1: stops, taxes or blunts opposing attacks without killing anything (fogs, "can't attack you unless", "prevent all combat damage", mass blocking); sources: text "can't attack you", "prevent all combat damage", "attacking you become blocked", "pays {N} for each"; use: like with like for slow defensive decks, and what alternate-win and filibuster cards like Azor's Elocutors need
- `fog` — 1 tagger(s), 5 card(s): Noble Ox; Azor's Elocutors (needs); Orzhov Advokist; Everybody Lives!; Forbidding Spirit
  - T3: stops or blunts an opponent's attack for a turn or more: prevent combat damage, "can't attack you unless", mass-block, forced blocks; sources: text "prevent all combat damage", "can't attack you", "become blocked by", attack taxes; use: control and alt-wincon decks (Azor's Elocutors, slow engines) want a few; parent idea for pillow-fort
- `opp-dependent` — 1 tagger(s), 4 card(s): Bold Plagiarist; Swindler's Scheme; Sharkey, Tyrant of the Shire; Hidden Spider
  - T2: a card whose whole value hangs on what the opponent plays (copies their creatures, steals their counters, punishes their fliers); sources: judgment, text "an opponent controls enters" / "an opponent casts"; use: the engine can't support it by drafting, so it should score as unsupportable-but-flat rather than look for a need
- `upkeep-cost` — 1 tagger(s), 3 card(s): Spindrift Drake; Goblin Patrol; Razormane Masticore
  - T3: a permanent that must be paid for or sacrificed each upkeep (echo, cumulative upkeep, "sacrifice unless you pay/discard"); sources: "at the beginning of your upkeep, sacrifice ... unless"; use: these are sacrifice-fodder/death-trigger fuel and feed death-payoff, and decks don't want many of them at once
- `storm-count` — 0 tagger(s), 0 card(s): 
  - T1: copies itself or scales with how many things happened earlier this turn (storm, gravestorm, "for each spell cast this turn"); sources: keywords storm/gravestorm, text "for each ... this turn"; use: these want several enablers in one turn, so the engine should count fodder and outlets, not just presence
  - T2: counts how many things happened this turn (storm, gravestorm, "for each spell cast this turn"); sources: keywords storm, gravestorm, text "this turn" counts; use: needs many enablers in the same turn; engine should value several enablers, and several sac outlets/fodder
- `artifact-hate` — 0 tagger(s), 0 card(s): 
  - T2: destroys, exiles or hinders opposing artifacts; sources: text "destroy target artifact", "artifacts your opponents control"; use: a sideboard-style interaction child; decks want one, not several
- `go-wide` — 0 tagger(s), 0 card(s): 
  - T2: makes or rewards a board of many small creatures at once (six tokens, "creatures you control get"); sources: text "create N" with N>=3, or anthem text; use: go-wide makers want anthems and mass pump, anthems want makers; like with like
- `lands-to-hand` — 0 tagger(s), 0 card(s): 
  - T2: puts extra land cards into your hand (Land Tax, land-search to hand); sources: text "basic land card" + "into your hand"; use: supplies discard fodder and landfall-from-hand decks; pairs with discard and lands-in-graveyard needs
- `multiplayer-text` — 0 tagger(s), 0 card(s): 
  - T2: text that does nothing in a two-player game ("another opponent who isn't being attacked", "choose two players" when only two exist); sources: text "another opponent", "each other player", "choose two players"; use: engine should score that text as blank in 1v1 draft
- `alt-win` — 0 tagger(s), 0 card(s): 
  - T2: wins the game by its own clock rather than damage (filibuster counters, "you win the game"); sources: text "you win the game"; use: decks want exactly one or two; pairs with defensive cards, fog, removal
- `symmetric` — 0 tagger(s), 0 card(s): 
  - T2: an effect that gives the opponent the same benefit (each player draws/exiles/plays); sources: text "each player"; use: engine should discount it unless the deck is built to win the symmetry (e.g. cheap spells)
- `edict` — 0 tagger(s), 0 card(s): 
  - T2: makes the opponent sacrifice a creature of their choice; sources: text "each player sacrifices", "target player sacrifices"; use: a child of removal; pairs with token makers so your own sacrifice is cheap
- `lands-matter` — 0 tagger(s), 0 card(s): 
  - T3: rewards or depends on having many lands in hand or play (Land Tax, landfall, land-count payoffs); sources: judgment, or "basic land cards" + "put them into your hand"; use: Land Tax fills the hand with lands, which landfall, discard-a-land and cycling-a-land cards want
- `permanents-to-graveyard` — 0 tagger(s), 0 card(s): 
  - T3: rewards many permanents going to the graveyard in one turn (gravestorm, "for each creature that died this turn", morbid count); sources: "put into a graveyard from the battlefield this turn", "died this turn"; use: wants sac-outlets and fodder, like death-payoff but counted per turn

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `wincon` (5): Conqueror's Pledge; Jugan, the Rising Star; Azor's Elocutors; Leafdrake Roost; Sulfuric Vortex
- `evasion-granting` (2): Pathbreaker Wurm; Sphere Grid
- `removal` (2): Tragic Arrogance; Gaius van Baelsar
- `drain` (2): Ominous Harvest; Sulfuric Vortex
- `interaction` (2): Swindler's Scheme; Gaius van Baelsar
- `artifact-tokens` (1): Faerie Artisans
- `counters` (1): Bold Plagiarist
- `trample` (1): Pathbreaker Wurm
- `vigilance` (1): Spectral Gateguards
- `buff` (1): Sphere Grid
- `card-advantage` (1): Land Tax
- `counter-giver` (1): Orzhov Advokist
- `mana-sink` (1): Leafdrake Roost
- `counterspell` (1): Swindler's Scheme
- `death-payoff` (1): Athreos, God of Passage
- `combat-trick` (1): Everybody Lives!
- `cast-from-exile` (1): Memory Vessel
- `kill` (1): Gaius van Baelsar
- `burn` (1): Bitter Feud
- `tutor` (1): Netherborn Phalanx

## Needs two or more taggers gave that the pipeline lacks

- `creatures` (4): Pathbreaker Wurm; Spectral Gateguards; Luxknight Breacher; Dragonfly Suit
- `tokens` (3): Myojin of Seeing Winds; Gaius van Baelsar; Warp World
- `sacrifice-fodder` (2): Ominous Harvest; Athreos, God of Passage
- `buff` (1): Conqueror's Pledge
- `evasion` (1): Sphere Grid
- `saboteur` (1): Sphere Grid
- `landfall` (1): Land Tax
- `has:creature+graveyard` (1): Lotleth Giant
- `devotion-w` (1): Athreos, God of Passage
- `devotion-b` (1): Athreos, God of Passage
- `death-trigger` (1): Athreos, God of Passage
- `flash` (1): Inventive Wingsmith
- `burn` (1): Bitter Feud
- `has:creature+mv=1` (1): Abiding Grace
- `attackers` (1): Sulfuric Vortex
- `has:land+mountain` (1): Rathi Dragon
- `counters` (1): Dominion Saboteur
- `discard` (1): Razormane Masticore

## Needs the pipeline has that no tagger gave (possibly wrong)

- `sac-outlet` (3): Jugan, the Rising Star; Lotleth Giant; Icingdeath, Frost Tyrant
- `mill` (3): Lotleth Giant; Proctor of Potential; Retriever Phoenix
- `discard` (2): Lotleth Giant; Proctor of Potential
- `graveyard-ability` (2): Vivien's Arkbow; Razormane Masticore
- `creatures` (1): Sphere Grid
- `evasion-granting` (1): Sphere Grid
- `devotion-B` (1): Athreos, God of Passage
- `devotion-W` (1): Athreos, God of Passage
- `etb` (1): Athreos, God of Passage
- `ramp` (1): Myojin of Seeing Winds
- `has:creature+mv<=1` (1): Abiding Grace
- `graveyard` (1): Reaper of Flight Moonsilver
- `death-trigger` (1): Reaper of Flight Moonsilver
- `tokens` (1): Reaper of Flight Moonsilver
- `death-payoff` (1): Reaper of Flight Moonsilver
