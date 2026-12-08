# Tag discovery: cycle-010

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 2/3 of his is-tags, 1/2 needs matched exactly
- T2: 2/3 of his is-tags, 1/2 needs matched exactly
- T3: 3/3 of his is-tags, 1/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `exert` — 3 tagger(s), 2 card(s): Vizier of the True; Vizier of the True (needs)
  - T1: exerts creatures or pays off when you exert; sources: text "exert"; use: like wants like (Vizier triggers on any exerted creature), engine offers exert cards together
  - T2: exerts creatures or pays off exerting; sources: text "exert"; use: exert cards want each other, and want untap effects to undo the drawback
  - T3: exerts creatures or rewards exerting; sources: text "exert"; use: exert cards want each other (Vizier pays off every other exert creature), and untap effects undo the drawback
- `land-destruction` — 3 tagger(s), 2 card(s): Decimate; Desolation Angel
  - T1: destroys lands; sources: text "destroy target land" / "destroy all lands"; use: decks with it want mana rocks and ramp to stay ahead, and a deck wants only a few
  - T2: destroys lands; sources: text "destroy ... land"; use: a kind of interaction; mana-denial decks want a few, and it should be noticed as a cost on cards that hit your own lands
  - T3: destroys lands; sources: text "destroy target land" / "destroy all lands"; use: a kind of interaction; ramp-heavy or slow decks suffer from it, and decks with a lot of mana can push it through
- `tax` — 3 tagger(s), 2 card(s): Archon of Absolution; Anointed Peacekeeper
  - T1: makes the opponent pay extra for attacks, spells or abilities (Ghostly Prison, Thalia effects); sources: text "unless their controller pays", "cost {N} more"; use: like wants like for a defensive/prison plan; child of interaction
  - T2: makes the opponent's spells, abilities or attacks cost more (Ghostly Prison effects, hatebears); sources: text "cost {N} more" applied to opponents, "can't attack you ... unless ... pays"; use: like with like in a prison/stax deck; a defensive job a control deck may want one of
  - T3: makes the opponent pay more to attack or to cast or activate things (Propaganda, Thalia, name-a-card taxes); sources: text "unless their controller pays" / "cost {N} more"; use: a kind of soft interaction, and tax cards want each other in a controlling deck
- `day-night` — 3 tagger(s), 2 card(s): Gavony Dawnguard; Gavony Dawnguard (needs)
  - T1: sets or cares about day/night (daybound, "day becomes night"); sources: text "day" and "night" / daybound; use: like wants like, these cards trigger off each other
  - T2: daybound/nightbound or "day becomes night" cards; sources: text "day" / "night" / daybound; use: like with like, the payoffs need other cards that flip day and night
  - T3: sets or cares about day and night (daybound, nightbound, "whenever day becomes night"); sources: text "day" / "night" / daybound; use: day-night cards want each other because they turn each other's switches on
- `expend` — 3 tagger(s), 1 card(s): Bark-Knuckle Boxer
  - T1: has an expend trigger (pays off when you spend your fourth/eighth mana in a turn); sources: text "expend"; use: like wants like, and expend decks want x-spells and mana-sinks to hit the threshold
  - T2: cares about spending your fourth (or more) total mana in a turn; sources: text "whenever you expend"; use: expend cards want each other and want cheap spells or mana sinks to spend mana on
  - T3: triggers when you expend N (spend your Nth mana in a turn); sources: text "whenever you expend"; use: expend cards want each other, and with ramp or cheap spells you reach the threshold more often
- `power-up` — 3 tagger(s), 1 card(s): Advancing the Spirit (needs)
  - T1: has a power-up ability or discounts it; sources: text "power-up"; use: Advancing the Spirit needs it; like wants like
  - T2: cards with power-up abilities; sources: text "Power-up"; use: like with like; power-up discounters need power-up cards
  - T3: carries a power-up ability or discounts it; sources: text "power-up"; use: power-up cards want each other, and Advancing the Spirit needs them
- `cant-lose` — 2 tagger(s), 2 card(s): Herald of Eternal Dawn; Alchemist's Gambit (needs)
  - T2: stops you from losing the game; sources: text "you can't lose the game"; use: pairs with cards whose drawback is losing the game (Alchemist's Gambit uncleaved, Lich effects)
  - T3: stops you losing the game ("you can't lose the game"); sources: text "can't lose the game"; use: pairs with risky win attempts and self-imposed lose conditions (Alchemist's Gambit, life payments); decks want one
- `extra-turn` — 2 tagger(s), 1 card(s): Alchemist's Gambit
  - T2: takes an extra turn; sources: text "extra turn"; use: decks want one; pairs with cant-lose (uncleaved drawback) and attack-heavy decks
  - T3: takes extra turns; sources: text "extra turn"; use: decks want one or two; works with attack-trigger and untap-step value cards
- `attacks-alone` — 1 tagger(s), 2 card(s): Duty-Bound Dead; Knight of Infamy
  - T2: exalted and other "attacks alone" payoffs; sources: text "attacks alone" / exalted keyword; use: like with like (exalted stacks), and a deck of these wants a few evasive or saboteur creatures to send in alone
- `overrun` — 1 tagger(s), 2 card(s): Tribal Unity; Overwhelming Encounter
  - T2: a team-wide pump or trample that ends the game when you go wide; sources: text "creatures you control get +N/+N" / "gain trample" on instants and sorceries; use: needs creatures/tokens; go-wide decks want one or two as a finisher
- `survival` — 1 tagger(s), 1 card(s): Rootwise Survivor
  - T1: has a Survival trigger (does something in your second main phase if the creature is tapped); sources: text "Survival —"; use: like wants like, and survival cards want untap/vigilance-free attackers and tap-ability creatures
- `haste-granting` — 1 tagger(s), 1 card(s): Boots of Speed
  - T1: gives other creatures haste; sources: text "has haste"/"gain haste" aimed at other creatures; use: tap-ability, attack-trigger and survival creatures want it so they act the turn they land
- `untap-trigger` — 1 tagger(s), 1 card(s): Ghostly Pilferer
  - T2: a creature that pays off whenever it untaps, beyond the normal untap step value (Ghostly Pilferer, inspired); sources: text "whenever ~ becomes untapped" / inspired; use: needs untap and tap-ability enablers, and pairs with exert and vigilance-free attackers
- `land-animation` — 1 tagger(s), 1 card(s): Rootwise Survivor
  - T2: turns your lands into creatures; sources: text "land ... becomes a ... creature"; use: needs landfall/extra lands, wants lands-matter, and its animated lands want protection from sweepers
- `collect-evidence` — 1 tagger(s), 1 card(s): Tenth District Hero
  - T2: cards that exile cards from your graveyard with total mana value N as a cost; sources: text "collect evidence"; use: needs graveyard fillers, and competes with other graveyard-eating cards
- `donate` — 1 tagger(s), 1 card(s): Khârn the Betrayer
  - T2: gives control of your own permanent to an opponent, or pays off when you lose control; sources: text "gains control" targeting your own, "when you lose control"; use: donate tricks and lose-control payoffs want each other
- `draw-matters` — 1 tagger(s), 1 card(s): Chasm Skulker
  - T2: pays off for each card you draw; sources: text "whenever you draw a card"; use: needs card-draw sources; draw payoffs want each other loosely
- `animate-land` — 1 tagger(s), 1 card(s): Rootwise Survivor
  - T3: turns your lands into creatures; sources: text "land ... becomes a ... creature"; use: like with like, and lands-matter decks with landfall or extra lands want it, but board wipes then hit your mana too
- `card-selection` — 1 tagger(s), 1 card(s): Abundant Harvest
  - T3: digs to a chosen kind of card without card advantage (land/nonland, creature/land); sources: judgment, or text "reveal cards from the top ... until"; use: smooths draws; a gentler sibling of card-advantage and tutor
- `typal` — 1 tagger(s), 1 card(s): Tribal Unity (needs)
  - T3: cards that reward many creatures sharing one creature type you choose or name; sources: text "creature type of your choice" / "chosen type"; use: needs creature-type density in the deck; parent idea above specific tribe-<type> needs
- `self-bounce` — 0 tagger(s), 0 card(s): 
  - T1: returns your own creature or permanent to hand; sources: text "return ... you control to its owner's hand"; use: the existing etb need asks for bounce-your-own, so this is the is-tag that answers it
  - T2: returns your own permanent to your hand (as a cost, drawback or dash); sources: text "return ... you control to its owner's hand", dash, ninjutsu; use: needs etb creatures to rebuy; etb cards should value it as a source
  - T3: returns your own permanent to hand; sources: text "return ... you control to its owner's hand"; use: etb cards need it (the existing etb need already says "bounce-your-own"), and it saves your own creatures from removal
- `tribal` — 0 tagger(s), 0 card(s): 
  - T1: cares about many creatures sharing a creature type, any type (Tribal Unity, Coat of Arms, chosen-type lords); sources: text "creature type of your choice", "share a creature type"; use: need met by a deck heavy in any one tribe-<type>
- `symmetric-draw` — 0 tagger(s), 0 card(s): 
  - T3: draw effects that also give the opponent cards; sources: text "each player draws"; use: feeds draw-trigger payoffs (Chasm Skulker) and wheel/punisher decks; sub-tag of card-advantage

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `buff` (4): Rootwise Survivor; War Dance; Tribal Unity; Abandon Reason
- `auras` (3): Ice Over; Ghostblade Eidolon; Heliod's Punishment
- `tutor` (2): Brightglass Gearhulk; Praetor's Grasp
- `interaction` (2): Anointed Peacekeeper; Ruthless Ripper
- `cast-from-exile` (2): Praetor's Grasp; Daxos of Meletis
- `evasion-granting` (2): Echoing Assault; Horned Helm
- `steal` (1): Sphinx Ambassador
- `card-advantage` (1): Brightglass Gearhulk
- `wincon` (1): Darigaaz Reincarnated
- `mana-sink` (1): Tenth District Hero
- `combat-trick` (1): Daru Mender
- `opp-exile` (1): Praetor's Grasp
- `etb` (1): Idol of the Deep King // Sovereign's Macuahuitl
- `counters` (1): Academy Drake
- `removal` (1): Ruthless Ripper

## Needs two or more taggers gave that the pipeline lacks

- `creatures` (3): Dragonfly Suit; Luxknight Breacher; Gift of the Gargantuan
- `tap-ability` (1): Ghostly Pilferer
- `big-creatures` (1): Ghostblade Eidolon
- `has:creature+mv<=3` (1): Gavony Dawnguard
- `colorless` (1): Skitterskin
- `attack-trigger` (1): Echoing Assault
- `proliferate` (1): Triskelion
- `evasion-granting` (1): Daxos of Meletis

## Needs the pipeline has that no tagger gave (possibly wrong)

- `tokens` (3): Overwhelming Encounter; Luxknight Breacher; Echoing Assault
- `mill` (2): Tenth District Hero; Emry, Lurker of the Loch
- `untap` (1): Ghostly Pilferer
- `graveyard-ability` (1): Ghostly Pilferer
- `artifacts` (1): Decimate
- `has:creature+red|green` (1): Sparkcaster
- `ramp` (1): Tribal Unity
- `has:creature+colorless` (1): Skitterskin
- `sac-outlet` (1): Chasm Skulker
