# Tag discovery: cycle-012

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 3/3 of his is-tags, 1/2 needs matched exactly
- T2: 3/3 of his is-tags, 1/2 needs matched exactly
- T3: 3/3 of his is-tags, 1/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `clone` — 3 tagger(s), 2 card(s): Dack's Duplicate; Biovisionary (needs)
  - T1: enters as a copy of a creature, or makes token copies of creatures; sources: text "as a copy of" / "create a token that's a copy of"; use: what etb creatures and legend-counting cards such as Biovisionary look for; Biovisionary-style cards need it
  - T2: enters as a copy of a creature or makes token copies of creatures; sources: text "enter as a copy of" / "create a token that's a copy of"; use: clones need strong etb or big creatures, and cards that want multiples of themselves (Biovisionary) need clones
  - T3: enters as a copy of a creature, or makes token copies of creatures; sources: text "enter as a copy" / "create a token that's a copy"; use: copy targets with enters triggers want it, and so do cards that need several copies of themselves (Biovisionary)
- `shadow` — 2 tagger(s), 2 card(s): Soltari Trooper; Stronghold Overseer (needs)
  - T1: a creature with shadow; sources: the Shadow keyword (computed); use: shadow lords such as Stronghold Overseer need it, and shadow creatures are like-with-like (a deck of them is unblockable together)
  - T3: creatures with shadow; sources: keyword Shadow; use: shadow payoffs such as Stronghold Overseer ask for it (a keyword can't go in has: yet)
- `cost-reducer` — 2 tagger(s), 2 card(s): Cloud Key; Doc Aurlock, Grizzled Genius
  - T2: makes some or all of your spells cost less; sources: text "cost {N} less" / "costs {N} less to cast" on a permanent; use: like with like and a pairing for decks casting many spells of one type (spells, artifacts, creatures), parent-ish sibling of ramp
  - T3: makes spells (of a type, from a zone, or generally) cost less; sources: text "cost {N} less" / "costs {N} less to cast"; use: like with like, and decks with many cheap or repeated spells want one
- `prepare` — 2 tagger(s), 1 card(s): Quill-Blade Laureate // Twofold Intent
  - T1: enters prepared and can cast a copy of its attached spell; sources: text "enters prepared" / "prepared"; use: like-with-like (prepare cards and prepared payoffs), and re-entering the battlefield re-prepares it, so it should link to flicker and bounce-your-own like etb does
  - T3: enters prepared, or lets you cast a copy of a card's spell half (adventure-like double use); sources: text "prepared"; use: like with like, and payoffs that care about preparing or casting copies want them
- `blood` — 2 tagger(s), 1 card(s): Strefan, Maurer Progenitor
  - T1: makes Blood tokens; sources: text "create a Blood token"; use: Blood tokens are artifacts, discard-and-draw rummaging and sacrifice fodder, and Blood payoffs (Strefan, vampires in Crimson Vow) need them; like-with-like
  - T2: creates Blood tokens or cares about them; sources: text "Blood token"; use: like with like (Blood makers and Blood payoffs), Blood also supplies discard and sacrifice fodder
- `cost-reduction` — 1 tagger(s), 2 card(s): Cloud Key; Doc Aurlock, Grizzled Genius
  - T1: makes your spells (or a kind of spell) cost less to cast; sources: text "cost {N} less to cast" on a permanent you control; use: a cousin of ramp that decks with many cheap spells or a single dominant card type want; the parent idea links Cloud Key, Doc Aurlock, Goblin Electromancer etc. so the engine can offer them together to spell-heavy or artifact-heavy decks
- `drain` — 1 tagger(s), 2 card(s): Etched Host Doombringer; Strefan, Maurer Progenitor (needs)
  - T3: makes an opponent lose life outside combat (often with matching lifegain); sources: text "loses N life" targeting opponents; use: payoffs that need an opponent to lose life (Strefan, Blood and bloodthirst-style cards) ask for it, and drain decks want several
- `morbid` — 1 tagger(s), 1 card(s): Compy Swarm
  - T1: does something if a creature died this turn; sources: text "if a creature died this turn" / "creature died this turn"; use: needs sac-outlet, death-trigger and tokens; morbid cards are like-with-like in a sacrifice deck

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `buff` (5): Serpent-Blade Assailant; Chainflail Centipede; Voice of the Vermin; Stronghold Overseer; Questing Cosplayer
- `wincon` (4): Admonition Angel; Grimoire of the Dead; Stronghold Overseer; Biovisionary
- `evasion-granting` (3): Bronzeplate Boar; Hunter's Axe; Questing Cosplayer
- `saboteur` (3): Thieving Magpie; Akroan Sergeant; Uninvited Geist // Unimpeded Trespasser
- `counter-giver` (2): Serpent-Blade Assailant; Guy in the Chair
- `etb` (2): Bramble Armor; Turtle Blimp
- `heroic` (2): Nyxborn Shieldmate; Quill-Blade Laureate // Twofold Intent
- `auras` (2): Nyxborn Shieldmate; Ice Cage
- `ramp` (1): Cloud Key
- `death-trigger` (1): The Duras Sisters
- `attack-trigger` (1): Chainflail Centipede
- `opp-exile` (1): Feed the Flames
- `recursion` (1): Saffi Eriksdotter
- `sac-outlet` (1): Saffi Eriksdotter
- `card-advantage` (1): Land Tax
- `counters` (1): Dack's Duplicate
- `reanimation` (1): Grimoire of the Dead
- `combat-trick` (1): Quill-Blade Laureate // Twofold Intent
- `tap-ability` (1): Futurist Operative

## Needs two or more taggers gave that the pipeline lacks

- `creatures` (3): Luxknight Breacher; Voice of the Vermin; Loxodon Battle Priest
- `death-trigger` (2): Compy Swarm; Rooftop Nuisance
- `tribe-jace` (1): Fatehold Charm
- `evasion` (1): Professional Face-Breaker
- `discard` (1): Land Tax
- `has:creature+mv=4` (1): Fleshwrither
- `removal` (1): Compy Swarm
- `etb` (1): Dack's Duplicate
- `evasion-granting` (1): Akroan Sergeant
- `tribe-vampire` (1): Strefan, Maurer Progenitor
- `burn` (1): Strefan, Maurer Progenitor
- `has:artifact` (1): Quicksmith Rebel

## Needs the pipeline has that no tagger gave (possibly wrong)

- `mill` (3): Rite of the Moth; Nimraiser Paladin; Tainted Indulgence
- `discard` (2): Rite of the Moth; Nimraiser Paladin
- `sac-outlet` (2): Admonition Angel; Haywire Mite
- `graveyard-ability` (2): Grimoire of the Dead; Tainted Indulgence
- `evasion-granting` (1): Professional Face-Breaker
- `tokens` (1): Luxknight Breacher
- `graveyard` (1): Doc Aurlock, Grizzled Genius
- `poison` (1): Nimraiser Paladin
- `has:vampire` (1): Strefan, Maurer Progenitor
- `card-draw` (1): Convention Maro
