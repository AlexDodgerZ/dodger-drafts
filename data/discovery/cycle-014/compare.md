# Tag discovery: cycle-014

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 3/3 of his is-tags, 1/2 needs matched exactly
- T2: 3/3 of his is-tags, 0/2 needs matched exactly
- T3: 3/3 of his is-tags, 1/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `charge-counters` — 3 tagger(s), 1 card(s): Surge Node (needs)
  - T1: artifacts that use charge counters (spend them or grow on them); sources: text "charge counter"; use: Surge Node and charge-counter batteries want each other, and proliferate feeds them
  - T2: artifacts that use charge counters, or cards that add them; sources: text "charge counter"; use: Surge Node-style cards need it, and charge-counter cards want each other
  - T3: artifacts that use charge counters (or other counters) as a resource; sources: text "charge counter"; use: Surge Node and similar cards need them; like with like, a few in an artifact deck
- `death-payoff` — 2 tagger(s), 4 card(s): Nevinyrral, Urborg Tyrant; Blade of the Bloodchief; Diregraf Captain; Merchant of Venom
  - T2: rewards creatures dying (any creature, or yours): "whenever a creature dies", counts creatures that died this turn; sources: text "whenever (a|another) .*creature.* dies", "died this turn"; use: the aristocrats payoff that sac-outlet, death-trigger and tokens feed; like wants like
  - T3: triggers when creatures die or are sacrificed (any creature, another creature, a player sacrifices); sources: text "whenever (a|another|one or more) ... creature ... dies" / "whenever a player sacrifices"; use: the aristocrats payoff that death-trigger, tokens and sac-outlet cards should be offered with; decks want several
- `empty-hand` — 2 tagger(s), 2 card(s): Cursed Scroll (needs); Ensnaring Bridge (needs)
  - T1: wants your hand at zero or one card (hellbent); sources: text "no cards in hand", "number of cards in your hand" as a limit, random reveal from hand; is-side sources: cheap curves, discard outlets; use: a need that low-curve aggro and dump-your-hand cards meet, and like wants like
  - T3: cards that empty your hand fast (low curve, discard outlets, cheap spells); sources: judgment, discard tag, average mana value; use: hellbent cards like Cursed Scroll and Ensnaring Bridge need it
- `lockdown` — 1 tagger(s), 6 card(s): T'Pol, Vulcan Representative; Dragon Turtle; Alchemax Slayer-Bots; Singing Bell Strike; Shimmering Efreet; Juvenile Mist Dragon
  - T1: keeps an opposing creature out of the game for more than a turn without killing it: stun counters, "doesn't untap", phasing it out; sources: text "stun counter", "doesn't untap", "phases out" on a target; use: a child of interaction stronger than tapper; aggro decks and racing plans want a few of these
- `freeze` — 1 tagger(s), 6 card(s): T'Pol, Vulcan Representative; Dragon Turtle; Alchemax Slayer-Bots; Singing Bell Strike; Shimmering Efreet; Juvenile Mist Dragon
  - T2: takes an opposing creature out of the game for a turn or more without killing it: tap plus doesn't untap, stun counters, phasing out; sources: text "stun counter", "doesn't untap during", "phases out" aimed at opponents; use: child of interaction, separate from one-shot tappers; tempo aggro decks want several
- `etb-reuse` — 1 tagger(s), 5 card(s): Kindle the Inner Flame; Shriekmaw (needs); Phyrexian Ingester (needs); T'Pol, Vulcan Representative (needs); Foundation Breaker (needs)
  - T2: copies, flickers or re-buys a creature so its enters trigger happens again; sources: text "token that's a copy of", "exile ... then return it", "return target creature you control to its owner's hand"; use: the supplier that etb cards already name as their need ("flicker, bounce-your-own and copy effects") but nothing is tagged with
- `dies-payoff` — 1 tagger(s), 3 card(s): Blade of the Bloodchief; Diregraf Captain; Merchant of Venom
  - T1: gets value whenever any creature dies or is sacrificed (aristocrats payoff); sources: text "whenever a creature dies", "whenever another creature you control dies", "whenever a player sacrifices"; use: needs sac-outlet/tokens/death-trigger, and like wants like in an aristocrats deck
- `hellbent` — 1 tagger(s), 2 card(s): Cursed Scroll (needs); Ensnaring Bridge (needs)
  - T2: wants a small or empty hand; sources: text "no cards in hand", "number of cards in your hand", "random from your hand" as need, suppliers by judgment (low curves, discard outlets); use: need that low-curve dump-the-hand aggro decks satisfy
- `prison` — 1 tagger(s), 2 card(s): Xanathar, Guild Kingpin; Ensnaring Bridge
  - T3: stops opponents from attacking or casting spells across the board (Ensnaring Bridge, "can't cast spells", "can't attack"); sources: judgment, text "can't attack" / "can't cast spells" on opponents; use: pairs with non-combat wincons (drain, opp-mill) and defenders; decks want a few
- `pillowfort` — 1 tagger(s), 1 card(s): Ensnaring Bridge
  - T1: stops or taxes creatures attacking you (Ensnaring Bridge, Propaganda, Ghostly Prison); sources: text "can't attack" without "you control", "can't attack you ... unless"; use: control decks with alternate wincons want a few; tells the engine a deck isn't racing
- `pillow-fort` — 1 tagger(s), 1 card(s): Ensnaring Bridge
  - T2: stops or taxes opposing attacks without removing creatures (Bridge, Propaganda, Ghostly Prison); sources: text "can't attack", "can't attack you unless"; use: decks want a few, and it pairs with drain and alternate wincons
- `copy-effect` — 1 tagger(s), 1 card(s): Kindle the Inner Flame
  - T3: makes a copy of a creature or permanent you control (token copies, clones, Rite of Replication); sources: text "token that's a copy of" / "copy of target creature"; use: the etb tag says it needs copy effects but nothing supplies the word, so etb and death-trigger creatures should pull these in
- `flicker` — 0 tagger(s), 0 card(s): 
  - T1: re-uses your own creatures' enters triggers: blink, copy-token of your creature, return-and-recast; sources: text "exile ... then return" on your creatures, "token that's a copy of target creature you control"; use: the etb tag already says it needs flicker, so this is the is-tag that answers it

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `interaction` (4): Mindslaver; Dragon Turtle; Merchant of Venom; Shimmering Efreet
- `buff` (3): Chomping Kavu; Berserkers' Onslaught; Inquisitor's Flail
- `etb` (2): Olinda the Oblivious; Steel Wrecking Ball
- `tapper` (2): Dragon Turtle; Singing Bell Strike
- `card-advantage` (2): Xanathar, Guild Kingpin; Pack Hunt
- `tokens` (1): Ironroot Warlord
- `flash` (1): Rout
- `counter-giver` (1): Chomping Kavu
- `evasion-granting` (1): Chomping Kavu
- `opp-exile` (1): Phyrexian Ingester
- `drain` (1): Olinda the Oblivious
- `attack-trigger` (1): Olinda the Oblivious
- `wincon` (1): Berserkers' Onslaught
- `minus-counters` (1): Twinblade Slasher
- `removal` (1): Merchant of Venom
- `tutor` (1): Pack Hunt

## Needs two or more taggers gave that the pipeline lacks

- `card-draw` (2): Thopter Mechanic; Inspired Fire
- `creatures` (1): Luxknight Breacher
- `recursion` (1): Mindslaver
- `sac-outlet` (1): Blade of the Bloodchief
- `tokens` (1): Blade of the Bloodchief
- `tribe-saga` (1): Chong and Lily, Nomads
- `has:creature+first_strike` (1): Inquisitor's Flail
- `tribe-goblin` (1): Boggart Birth Rite

## Needs the pipeline has that no tagger gave (possibly wrong)

- `discard` (4): Kindle the Inner Flame; Lotleth Giant; Dread Return; Boggart Birth Rite
- `mill` (3): Kindle the Inner Flame; Dread Return; Boggart Birth Rite
- `tokens` (2): Luxknight Breacher; Ironroot Warlord
- `sac-outlet` (2): Guul Draz Mucklord; Thopter Mechanic
- `extra-draw` (2): Thopter Mechanic; Inspired Fire
- `big-creatures` (1): Dread Return
- `graveyard-ability` (1): In the Presence of Ages
- `card-draw` (1): Ensnaring Bridge
- `enchantments` (1): Chong and Lily, Nomads
- `has:saga` (1): Chong and Lily, Nomads
- `saboteur` (1): The Wind Crystal
- `graveyard` (1): Boggart Birth Rite
- `has:goblin` (1): Boggart Birth Rite
