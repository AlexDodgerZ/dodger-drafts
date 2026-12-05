# Tag discovery: cycle-008

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 3/3 of his is-tags, 0/2 needs matched exactly
- T2: 3/3 of his is-tags, 1/2 needs matched exactly
- T3: 3/3 of his is-tags, 1/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `time-counters` — 3 tagger(s), 2 card(s): Deep-Sea Kraken; Ravaging Riftwurm
  - T1: cares about or uses time counters: suspend, vanishing, fading, impending; sources: text "time counter" or keyword suspend/vanishing/fading; use: like with like (suspend decks want several, as do suspend payoffs that add or remove time counters)
  - T2: uses time counters (suspend, vanishing, fading, impending) or removes/adds them; sources: text "time counter", suspend/vanishing/fading keywords; use: like with like (suspend decks), and the cards that remove time counters or proliferate should be offered with it
  - T3: cards that use time counters (suspend, vanishing, impending) or add/remove them; sources: text "time counter"; use: like with like, and payoffs that remove time counters need it
- `_lord_protector` — 3 tagger(s), 1 card(s): The Mightstone and Weakstone (needs)
- `stall` — 2 tagger(s), 5 card(s): Nyx-Fleece Ram; Stormtide Leviathan; Quilled Sliver; Wall of Heat; Forbidding Spirit
  - T1: slows the opponent's attacks so a slower deck reaches its late game: walls, propaganda effects, fogs, high-toughness blockers that also gain life; sources: judgment, helped by defender, high-toughness and text like "can't attack you unless"; use: decks built around expensive wincons want a few, and the engine can notice a slow deck with none (Alex's "ways to delay the game" on Grave Titan)
  - T2: buys time against attackers without trading away cards: big-butt blockers, attack taxes, pingers of attackers, fogs, steady lifegain on a body; sources: judgment, helped by high-toughness + defender + "can't attack you unless" + "prevent all combat damage"; use: decks with expensive wincons or mana-sinks want a few (Alex's "ways to delay the game" for Grave Titan), and an engine can notice a slow deck that has none
- `protection` — 2 tagger(s), 3 card(s): Soratami Rainshaper; Homarid Warrior; Eight-and-a-Half-Tails
  - T1: keeps your own creatures alive against removal: grants shroud, hexproof, protection or indestructible; sources: text "gains (shroud|hexproof|protection|indestructible)" on a creature you control; use: Aura and Equipment decks that stack everything on one creature want a few
  - T3: gives your own creature or permanent hexproof, shroud, protection or indestructible on demand; sources: text "target creature you control gains (hexproof|shroud|protection|indestructible)", plus equipment/auras that grant those; use: auras, equipment and heroic decks need it to keep their investment alive; decks want one or two
- `self-sacrifice` — 1 tagger(s), 5 card(s): Crazed Armodon; Ingot Chewer; Ravaging Riftwurm; Glarewielder; Garza's Assassin (needs)
  - T1: a creature that removes itself on its own soon after it enters or after you use it: evoke, vanishing, warp, echo skipped, "destroy this at end step"; sources: text "sacrifice it/this" in triggered or upkeep clauses, keywords evoke/vanishing/warp/echo, "destroy this creature at the beginning of the next end step"; use: these want flicker, "whenever a creature dies" payoffs and copy effects, and their dying feeds cards like Garza's Assassin
- `protection-granting` — 1 tagger(s), 3 card(s): Iroas, God of Victory; Soratami Rainshaper; Eight-and-a-Half-Tails
  - T2: gives your own creatures or permanents shroud, hexproof, protection, indestructible or damage prevention; sources: text "gains shroud/hexproof/indestructible/protection" targeting a creature you control, "prevent all damage ... creatures you control"; use: aura, equipment and heroic decks that build one big creature want a few; parent-like to combat-trick protection
- `stun` — 1 tagger(s), 3 card(s): Alchemax Slayer-Bots; Frostfist Strider; Cryogen Relic
  - T3: puts stun counters on opposing permanents, a longer tap-down; sources: text "stun counter"; use: a child of tapper/interaction, and proliferate cards can find it
- `artifact-removal` — 1 tagger(s), 2 card(s): Ingot Chewer; Sunder Shaman
  - T1: removal that only hits artifacts and/or enchantments (Naturalize effects); sources: text "destroy/exile target artifact" or "artifact or enchantment" without "creature"; use: a child of removal that the engine should not count as creature removal; a deck wants at most one or two
- `copies-matter` — 1 tagger(s), 2 card(s): Squadron Hawk; Relentless Rats
  - T2: only good with more copies of itself in the deck (searches for, counts or allows extra copies of its own name); sources: text "named <this card's name>" or "any number of cards named"; use: like with like for the same name; the engine should offer duplicates together or score it low when the pool has none
- `pay-life` — 1 tagger(s), 2 card(s): Illicit Auction; Garza's Assassin
  - T3: spends your own life as a resource (bids, pay half your life, Phyrexian-style life costs); sources: text "pay ... life", "loses life equal", judgment for bidding; use: pairs with lifegain sources, and life totals become a resource the engine can see
- `land-destruction` — 1 tagger(s), 1 card(s): Obsidian Charmaw
  - T1: destroys or otherwise punishes opposing lands; sources: text "destroy target (nonbasic )?land"; use: a child of interaction, and a deck wants only a few
- `same-name` — 0 tagger(s), 0 card(s): 
  - T3: cards that are better with more copies of themselves (Squadron Hawk, Relentless Rats, Persistent Petitioners, "any number of cards named"); sources: text that names itself ("named <this card>"), plus "A deck can have any number"; use: the engine should offer extra copies of the same card together and not treat duplicates as redundant

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `wincon` (3): Deep-Sea Kraken; Stormtide Leviathan; Kaldra Compleat
- `evasion-granting` (2): Woodcloaker; Glarewielder
- `cast-from-exile` (2): Pinnacle Emissary; Dream Devourer
- `etb` (2): Cryogen Relic; The Mightstone and Weakstone
- `steal` (1): Illicit Auction
- `interaction` (1): Illicit Auction
- `removal` (1): Pit Spawn
- `opp-exile` (1): Pit Spawn
- `buff` (1): Soulblade Renewer
- `tokens` (1): Kaldra Compleat
- `tap-ability` (1): Quilled Sliver
- `card-advantage` (1): Squadron Hawk
- `tapper` (1): Cryogen Relic

## Needs two or more taggers gave that the pipeline lacks

- `creatures` (2): Iroas, God of Victory; Luxknight Breacher
- `devotion-r` (1): Iroas, God of Victory
- `devotion-w` (1): Iroas, God of Victory
- `lifegain` (1): Illicit Auction
- `card-draw` (1): Tomorrow, Azami's Familiar
- `evasion-granting` (1): Thief's Knife
- `spells` (1): Kasmina, Enigma Sage
- `fliers` (1): Stormtide Leviathan
- `tokens` (1): Thromok the Insatiable
- `death-trigger` (1): Thromok the Insatiable
- `card:Urza` (1): The Mightstone and Weakstone

## Needs the pipeline has that no tagger gave (possibly wrong)

- `saboteur` (2): Iroas, God of Victory; Kinsbaile Balloonist
- `mill` (2): Spinning Darkness; Garza's Assassin
- `sacrifice` (2): Garza's Assassin; Thromok the Insatiable
- `devotion-R` (1): Iroas, God of Victory
- `devotion-W` (1): Iroas, God of Victory
- `tokens` (1): Luxknight Breacher
- `ramp` (1): March of Otherworldly Light
- `discard` (1): Garza's Assassin
- `graveyard-ability` (1): Contract Hero
- `card:Urza,_Lord_Protector` (1): The Mightstone and Weakstone
