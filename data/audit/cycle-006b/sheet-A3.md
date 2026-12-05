# Pairing audit cycle-006b, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-006b/A3.txt.

## What the tags mean
- `tokens`: Creature tokens (a wide board, creatures to sacrifice).
- `counters`: +1/+1 counters.
- `graveyard`: A full graveyard.
- `artifacts`: Artifacts.
- `enchantments`: Enchantments.
- `lifegain`: Life gain.
- `spells`: Instants and sorceries (prowess-style, flurry, magecraft).
- `equipment`: Equipment.
- `vehicles`: Vehicles to crew.
- `snow`: Snow permanents or snow mana.
- `discard`: Discard outlets (madness and similar).
- `poison`: Infect/toxic/poison-counter cards (computed from text). Need: corrupted and poison payoffs.
- `venture`: Venture into the dungeon / initiative (computed). Need: dungeon-completion payoffs.
- `morph`: Face-down cards: morph, megamorph, disguise, manifest, cloak (computed). Need: face-down/turned-face-up payoffs.
- `scry`: Scry sources, for payoffs that trigger on scry.
- `kicker`: Kicker cards (computed). Need: kicked-spell payoffs.
- `explore`: Explore cards (computed). Need: explore payoffs.
- `adventure`: Adventure cards (computed). Need: adventure payoffs.
- `reanimation`: Effects that put creature cards from a graveyard onto the battlefield (computed). Need: self-entomb/discard-a-fatty payoffs that want reanimation.
- `minus-counters`: Cards that put -1/-1 counters (computed). Need: -1/-1 counter payoffs (not +1/+1 counters).
- `heroic`: Noncreature spells/Auras that target or enchant your own creature (computed). Need: heroic / 'becomes the target' payoffs.
- `energy`: Energy producers (computed). Need: energy spenders.
- `lessons`: Lesson cards (computed). Need: learn payoffs.
- `x-spells`: Spells with {X} in their cost (computed). Need: X-spell payoffs.
- `oil`: Oil-counter cards (computed). Need: oil payoffs.
- `connive`: Connive cards (computed). Need: connive payoffs.
- `planeswalkers`: Planeswalker cards (computed). Need: planeswalker payoffs.
- `second-spell`: Cheap instants/sorceries, MV 2 or less (computed). Need: second-spell-each-turn payoffs.
- `colorless-mana`: Sources of {C}: lands/rocks producing colorless, Eldrazi Spawn/Scion makers (computed). Need: cards with {C} in the cost.
- `high-toughness`: Creatures with toughness greater than power (computed). Need: Doran-style payoffs.
- `fliers`: Creatures with flying (computed). Need: flier payoffs.
- `mill`: Cards that mill (computed). Need: payoffs for cards in graveyards from milling.
- `interaction`: Wants cards that are 'interaction' (see the is-tag).
- `bounce`: Wants cards that are 'bounce' (see the is-tag).
- `tapper`: Taps a target permanent (computed).
- `opp-discard`: Effects that make the opponent discard (payoffs trigger on it or want an empty hand).
- `tap-ability`: Untap effects want creatures with tap abilities (see the is-tag).
- `attack-trigger`: Wants cards that are 'attack-trigger' (see the is-tag).
- `etb`: Flicker, self-bounce and copy effects that want permanents with enters triggers.
- `transform`: Wants cards that are 'transform' (see the is-tag).
- `crime`: Wants cards that are 'crime' (see the is-tag).
- `wincon`: Wants cards that are 'wincon' (see the is-tag).
- `steal`: Effects that take the opponent's permanents (cards that count permanents you don't own).
- `sac-outlet`: A way to sacrifice your own creatures on demand (temporary steal effects keep the creature this way).
- `mana-sink`: A permanent with a reusable ability costing five or more mana, or X: something to spend spare mana on late.
- `speed`: Other speed cards (and a deck that makes the opponent lose life every turn).
- `graveyard-ability`: Does something from your own graveyard: cast from there (flashback, escape, disturb), returns by itself (unearth, embalm), or has an ability that works there (Beetle, Legacy Criminal).
- `evasion-granting`: Ways to give a creature evasion (saboteurs without evasion of their own want them).
- `saboteur`: Creatures that pay off for hitting the player (evasion-granters want them).
- `buff`: Makes your creatures bigger, for a turn or for good: pump, +1/+1 counters on another creature, anthems.
- `death-trigger`: Creatures that leave value behind when they die (sacrifice outlets want them).
- `opp-exile`: Cards that exile the opponent's cards (processors spend them).
- `proliferate`: Proliferates: adds one more of each counter already there.
- `plot`: Has Plot or cares about plotted cards. Plot cards want each other.
- `food`: Food makers (cards that sacrifice or count Foods).
- `ring`: "The Ring tempts you" cards and Ring-bearer payoffs. They want each other.
- `cast-from-exile`: Ways to play cards from exile (payoffs for casting from exile or from outside your hand).
- `auras`: Auras: cards that count, fetch or reward Auras (computed from the type line).
- `cycling`: Cycling cards (payoffs for cycling or discarding them).
- `treasure`: Treasure makers (cards that count or spend Treasures).
- `defender`: Creatures with defender (payoffs that count them or let them attack).
- `gold`: Multicolored cards (payoffs for casting or controlling them).
- `colorless`: Colorless spells and creatures ("colorless spells you cast", "another colorless creature").
- `untap`: Ways to untap it (inspired, "whenever this becomes untapped").
- `flash`: Instants and flash cards ("whenever you cast a spell during an opponent's turn").
- `activated-ability`: Creatures with activated abilities (cost reducers, "whenever you activate an ability").
- `dice`: Cards that roll dice ("whenever you roll one or more dice").
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death-trigger` instead (cycle 006).
- `landfall`: Lands entering beyond one per turn.
- `creatures`: Lots of creatures.
- `big-creatures`: Creatures with power 4 or more.
- `card-draw`: Drawing extra cards.
- `burn`: Direct damage sources.
- `multicolor`: Three or more colors in the deck.
- `lands`: Lands (always satisfied).
- `ramp`: Real ramp build-arounds only (X spells, mana sinks, cards that barely function without extra mana). Never on a card just because it is expensive.
- `legendary`: Legendary cards (legendary sorceries, legend payoffs).
- `devotion-W`: White permanents (devotion). Same for devotion-U, devotion-B, devotion-R, devotion-G.
- `devotion-U`: Permanents of that color (devotion).
- `devotion-R`: Permanents of that color (devotion).
- `devotion-G`: Permanents of that color (devotion).
- `devotion-B`: Black permanents (devotion). Same for devotion-U, devotion-B, devotion-R, devotion-G.
- `removal`: Removal that kills ("whenever a creature an opponent controls dies"); supplied by the removal role.
- `tribe-x`: creatures of that type (changelings and makers of such tokens count). `has:...`: any card matching every condition. `card:Name`: that card.

## Cards

### C001
**Brine Comber // Brinebound Gift** {1}{W}{U} — Creature — Spirit // Enchantment — Aura 1/1
> Whenever this creature enters or becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
> Disturb {W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Whenever this Aura enters or enchanted creature becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
> If this Aura would be put into a graveyard from anywhere, exile it instead.

The engine says it looks for: `discard`, `mill`, `auras`

**P001a** — for `auras` the engine would bring:
**Heliod's Punishment** {1}{W} — Enchantment — Aura
> Enchant creature
> This Aura enters with four task counters on it.
> Enchanted creature can't attack or block. It loses all abilities and has "{T}: Remove a task counter from Heliod's Punishment. Then if it has no task counters on it, destroy Heliod's Punishment."

**P001b** — for `auras` the engine would bring:
**Glaring Aegis** {W} — Enchantment — Aura
> Enchant creature
> When this Aura enters, tap target creature an opponent controls.
> Enchanted creature gets +1/+3.

**P001c** — for `mill` the engine would bring:
**Diligent Excavator** {1}{U} — Creature — Human Artificer 1/3
> Whenever you cast a historic spell, target player mills two cards. (Artifacts, legendaries, and Sagas are historic.)

**P001d** — for `mill` the engine would bring:
**Selhoff Occultist** {2}{U} — Creature — Human Rogue 2/3
> Whenever this creature or another creature dies, target player mills a card.

**P001e** — for `discard` the engine would bring:
**Sift Through Sands** {1}{U}{U} — Instant — Arcane
> Draw two cards, then discard a card.
> If you've cast a spell named Peer Through Depths and a spell named Reach Through Mists this turn, you may search your library for a card named The Unspeakable, put it onto the battlefield, then shuffle.

**P001f** — for `discard` the engine would bring:
**Merfolk Pupil** {1}{U} — Creature — Merfolk Wizard 1/1
> When this creature enters, draw a card, then discard a card.
> {1}{U}, Exile this card from your graveyard: Draw a card, then discard a card.

---

### C002
**Key to the City** {2} — Artifact
> {T}, Discard a card: Up to one target creature can't be blocked this turn.
> Whenever this artifact becomes untapped, you may pay {2}. If you do, draw a card.

The engine says it looks for: `saboteur`, `untap`, `graveyard-ability`

**P002a** — for `saboteur` the engine would bring:
**Leatherhead, Swamp Stalker** {2}{G}{G} — Legendary Creature — Crocodile Mutant Rogue 5/4
> Trample
> Leatherhead enters with a hexproof counter on her.
> Whenever Leatherhead deals combat damage to a player, you may remove a counter from her. When you do, destroy target artifact or enchantment that player controls.

**P002b** — for `saboteur` the engine would bring:
**Frostbite Pyromental** {U}{R}{R} — Creature — Elemental 4/4
> Trample, haste
> Whenever this creature deals combat damage to a player, draw two cards.
> At the beginning of the end step, sacrifice this creature.

**P002c** — for `graveyard-ability` the engine would bring:
**Beacon Bolt** {1}{U}{R} — Sorcery
> Beacon Bolt deals damage to target creature equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P002d** — for `graveyard-ability` the engine would bring:
**Prismatic Strands** {2}{W} — Instant
> Prevent all damage that sources of the color of your choice would deal this turn.
> Flashback—Tap an untapped white creature you control. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P002e** — for `untap` the engine would bring:
**Merrow Reejerey** {2}{U} — Creature — Merfolk Soldier 2/2
> Other Merfolk creatures you control get +1/+1.
> Whenever you cast a Merfolk spell, you may tap or untap target permanent.

**P002f** — for `untap` the engine would bring:
**Merfolk Skyscout** {2}{U}{U} — Creature — Merfolk Scout 2/3
> Flying
> Whenever this creature attacks or blocks, untap target permanent.

---

### C003
**Spikeshot Elder** {R} — Creature — Goblin Shaman 1/1
> {1}{R}{R}: This creature deals damage equal to its power to any target.

The engine says it looks for: `counters`, `buff`

**P003a** — for `counters` the engine would bring:
**Embereth Paladin** {3}{R} — Creature — Human Knight 4/1
> Haste
> Adamant — If at least three red mana was spent to cast this spell, this creature enters with a +1/+1 counter on it.

**P003b** — for `counters` the engine would bring:
**Searing Barb** {2}{R} — Sorcery
> Searing Barb deals 2 damage to any target. If it's a creature, it can't block this turn. Incubate 1. (Create an Incubator token with a +1/+1 counter on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

**P003c** — for `buff` the engine would bring:
**Path of Anger's Flame** {2}{R} — Instant — Arcane
> Creatures you control get +2/+0 until end of turn.

**P003d** — for `buff` the engine would bring:
**Furious Bellow** {1}{R} — Instant
> Target creature gets +3/+0 and gains first strike until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C004
**Young Wolf** {G} — Creature — Wolf 1/1
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

The engine says it looks for: `sac-outlet`

**P004a** — for `sac-outlet` the engine would bring:
**Golgari Guildmage** {B/G}{B/G} — Creature — Elf Shaman 2/2
> {4}{B}, Sacrifice a creature: Return target creature card from your graveyard to your hand.
> {4}{G}: Put a +1/+1 counter on target creature.

**P004b** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

---

### C005
**B'Elanna Torres, Scrapper** {1}{U}{R} — Legendary Creature — Klingon Human Artificer 2/2
> Vigilance, trample
> {2}, {T}: Surveil 2, then you may reveal the top card of your library. If an artifact card is revealed this way, draw a card. If you don't draw a card this way, put two +1/+1 counters on B'Elanna Torres.

The engine says it looks for: `artifacts`, `graveyard-ability`

**P005a** — for `graveyard-ability` the engine would bring:
**Flame Jab** {R} — Sorcery
> Flame Jab deals 1 damage to any target.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P005b** — for `graveyard-ability` the engine would bring:
**Terisian Mindbreaker** {7} — Artifact Creature — Juggernaut 6/4
> Whenever this creature attacks, defending player mills half their library, rounded up.
> Unearth {1}{U}{U}{U} ({1}{U}{U}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P005c** — for `artifacts` the engine would bring:
**Hankyu** {1} — Artifact — Equipment
> Equipped creature has "{T}: Put an aim counter on Hankyu" and "{T}, Remove all aim counters from Hankyu: This creature deals damage to any target equal to the number of aim counters removed this way."
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P005d** — for `artifacts` the engine would bring:
**Sword of Kaldra** {4} — Legendary Artifact — Equipment
> Equipped creature gets +5/+5.
> Whenever equipped creature deals damage to a creature, exile that creature. (Exile it only if it's still on the battlefield.)
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

---

### C006
**Prowling Felidar** {3}{W} — Creature — Cat Beast 2/3
> Vigilance
> Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.

The engine says it looks for: `landfall`

**P006a** — for `landfall` the engine would bring:
**H.E.R.B.I.E. Scout Unit** {4} — Artifact Creature — Robot Scout 2/1
> Flying
> When this creature enters, draw a card, then you may put a land card from your hand onto the battlefield tapped.

**P006b** — for `landfall` the engine would bring:
**Eivor, Wolf-Kissed** {3}{R}{G}{W} — Legendary Creature — Human Assassin Warrior 7/6
> Trample, haste
> Whenever Eivor deals combat damage to a player, you mill that many cards. You may put a Saga card and/or a land card from among them onto the battlefield.

---

### C007
**Bristling Hydra** {2}{G}{G} — Creature — Hydra 4/3
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}{E}{E}: Put a +1/+1 counter on this creature. It gains hexproof until end of turn.

The engine says it looks for: `energy`

**P007a** — for `energy` the engine would bring:
**Aetherstream Leopard** {2}{G} — Creature — Cat 2/3
> Trample
> When this creature enters, you get {E} (an energy counter).
> Whenever this creature attacks, you may pay {E}. If you do, it gets +2/+0 until end of turn.

**P007b** — for `energy` the engine would bring:
**Riparian Tiger** {3}{G}{G} — Creature — Cat 4/4
> Trample
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, it gets +2/+2 until end of turn.

---

### C008
**Blood Hustler** {1}{B} — Creature — Vampire Rogue 1/1
> Whenever you commit a crime, put a +1/+1 counter on this creature. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
> {3}{B}: Target opponent loses 1 life and you gain 1 life.

The engine says it looks for: `interaction`

**P008a** — for `interaction` the engine would bring:
**Drag Down** {2}{B} — Instant
> Domain — Target creature gets -1/-1 until end of turn for each basic land type among lands you control.

**P008b** — for `interaction` the engine would bring:
**Consuming Ashes** {2}{B}{B} — Instant
> Exile target creature. If it had mana value 3 or less, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

---

### C009
**Anurid Brushhopper** {1}{G}{W} — Creature — Frog Beast 3/4
> Discard two cards: Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `graveyard-ability`

**P009a** — for `graveyard-ability` the engine would bring:
**Furious Forebear** {1}{W} — Creature — Spirit Warrior 3/1
> Whenever a creature you control dies while this card is in your graveyard, you may pay {1}{W}. If you do, return this card from your graveyard to your hand.

**P009b** — for `graveyard-ability` the engine would bring:
**Sand Golem** {5} — Artifact Creature — Golem 3/3
> When a spell or ability an opponent controls causes you to discard this card, return this card from your graveyard to the battlefield with a +1/+1 counter on it at the beginning of the next end step.

---

### C010
**Grim Reaper, Lethal Legionnaire** {3}{B} — Legendary Creature — Human Villain 3/4
> Whenever Grim Reaper attacks, you may pay {3}{B}. When you do, return target creature card from your graveyard to the battlefield tapped and attacking with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P010a** — for `mill` the engine would bring:
**Blight Titan** {4}{B}{B} — Creature — Phyrexian Giant 6/6
> Deathtouch
> Whenever this creature enters or attacks, mill two cards, then incubate X, where X is the number of creature cards in your graveyard. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

**P010b** — for `mill` the engine would bring:
**Monstrous War-Leech** {3}{B} — Creature — Leech Horror */*
> Kicker {U} (You may pay an additional {U} as you cast this spell.)
> As this creature enters, if it was kicked, mill four cards. (To mill a card, put the top card of your library into your graveyard.)
> Monstrous War-Leech's power and toughness are each equal to the greatest mana value among cards in your graveyard.

**P010c** — for `discard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P010d** — for `discard` the engine would bring:
**Glint-Eye Nephilim** {U}{B}{R}{G} — Creature — Nephilim 2/2
> Whenever this creature deals combat damage to a player, draw that many cards.
> {1}, Discard a card: This creature gets +1/+1 until end of turn.

**P010e** — for `graveyard` the engine would bring:
**Etherwrought Page** {1}{W}{U}{B} — Artifact
> At the beginning of your upkeep, choose one —
> • You gain 2 life.
> • Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
> • Each opponent loses 1 life.

**P010f** — for `graveyard` the engine would bring:
**Razormane Masticore** {5} — Artifact Creature — Masticore 5/5
> First strike (This creature deals combat damage before creatures without first strike.)
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> At the beginning of your draw step, you may have this creature deal 3 damage to target creature.

---

### C011
**Rime Tender** {1}{G} — Snow Creature — Human Druid 2/2
> {T}: Untap another target snow permanent.

The engine says it looks for: `snow`, `tap-ability`

**P011a** — for `snow` the engine would bring:
**Coldsteel Heart** {2} — Snow Artifact
> This artifact enters tapped.
> As this artifact enters, choose a color.
> {T}: Add one mana of the chosen color.

**P011b** — for `snow` the engine would bring:
**Arcum's Astrolabe** {S} — Snow Artifact
> ({S} can be paid with one mana from a snow source.)
> When this artifact enters, draw a card.
> {1}, {T}: Add one mana of any color.

**P011c** — for `tap-ability` the engine would bring:
**Goblin Clearcutter** {3}{R} — Creature — Goblin 3/3
> {T}, Sacrifice a Forest: Add three mana in any combination of {R} and/or {G}.

**P011d** — for `tap-ability` the engine would bring:
**Rustvine Cultivator** {G} — Creature — Phyrexian Elf Druid 1/2
> {T}: Put an oil counter on this creature.
> {T}, Remove an oil counter from this creature: Untap target land.

---

### C012
**Dragon Shadow** {1}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+0 and has fear. (It can't be blocked except by artifact creatures and/or black creatures.)
> When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

The engine says it looks for: `discard`, `mill`, `saboteur`, `has:creature+mv>=6`

**P012a** — for `has:creature+mv>=6` the engine would bring:
**Blitz Leech** {5}{B} — Creature — Leech 5/2
> Flash
> When this creature enters, target creature an opponent controls gets -2/-2 until end of turn. Remove all counters from that creature.

**P012b** — for `has:creature+mv>=6` the engine would bring:
**Carnifex Demon** {4}{B}{B} — Creature — Phyrexian Demon 6/6
> Flying
> This creature enters with two -1/-1 counters on it.
> {B}, Remove a -1/-1 counter from this creature: Put a -1/-1 counter on each other creature.

**P012c** — for `discard` the engine would bring:
**Hag Hedge-Mage** {2}{B/G} — Creature — Hag Shaman 2/2
> When this creature enters, if you control two or more Swamps, you may have target player discard a card.
> When this creature enters, if you control two or more Forests, you may put target card from your graveyard on top of your library.

**P012d** — for `discard` the engine would bring:
**Rakdos Guildmage** {B/R}{B/R} — Creature — Zombie Shaman 2/2
> ({B/R} can be paid with either {B} or {R}.)
> {3}{B}, Discard a card: Target creature gets -2/-2 until end of turn.
> {3}{R}: Create a 2/1 red Goblin creature token with haste. Exile it at the beginning of the next end step.

**P012e** — for `mill` the engine would bring:
**Devourer of Memory** {U}{B} — Creature — Nightmare 2/1
> Whenever one or more cards are put into your graveyard from your library, this creature gets +1/+1 until end of turn and can't be blocked this turn.
> {1}{U}{B}: Mill a card.

**P012f** — for `mill` the engine would bring:
**Skull Prophet** {B}{G} — Creature — Human Druid 3/1
> {T}: Add {B} or {G}.
> {T}: Mill two cards. (Put the top two cards of your library into your graveyard.)

---

### C013
**Spined Fluke** {2}{B} — Creature — Worm Horror 5/1
> When this creature enters, sacrifice a creature.
> {B}: Regenerate this creature.

The engine says it looks for: `tokens`, `death-trigger`

**P013a** — for `death-trigger` the engine would bring:
**Grixis Sojourners** {1}{U}{B}{R} — Creature — Zombie Ogre 4/3
> When you cycle this card and when this creature dies, you may exile target card from a graveyard.
> Cycling {2}{B} ({2}{B}, Discard this card: Draw a card.)

**P013b** — for `death-trigger` the engine would bring:
**Guardian Automaton** {4} — Artifact Creature — Construct 3/3
> When this creature dies, you gain 3 life.

**P013c** — for `tokens` the engine would bring:
**Fathom Fleet Captain** {1}{B} — Creature — Human Pirate 2/1
> Menace
> Whenever this creature attacks, if you control another nontoken Pirate, you may pay {2}. If you do, create a 2/2 black Pirate creature token with menace.

**P013d** — for `tokens` the engine would bring:
**Soul Separator** {3} — Artifact
> {5}, {T}, Sacrifice this artifact: Exile target creature card from your graveyard. Create a token that's a copy of that card, except it's 1/1, it's a Spirit in addition to its other types, and it has flying. Create a black Zombie creature token with power equal to that card's power and toughness equal to that card's toughness.

---

### C014
**Meat Locker // Drowned Diner** {2}{U} // {3}{U}{U} — Enchantment — Room // Enchantment — Room
> When you unlock this door, tap up to one target creature and put two stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, draw three cards, then discard a card.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

The engine says it looks for: `graveyard-ability`

**P014a** — for `graveyard-ability` the engine would bring:
**Aven Wind Guide** {2}{W}{U} — Creature — Bird Warrior 2/3
> Flying, vigilance
> Creature tokens you control have flying and vigilance.
> Embalm {4}{W}{U} ({4}{W}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Bird Warrior with no mana cost. Embalm only as a sorcery.)

**P014b** — for `graveyard-ability` the engine would bring:
**Dragon Wings** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying.
> Cycling {1}{U} ({1}{U}, Discard this card: Draw a card.)
> When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

---

### C015
**Saheeli, Consul of Oversight** {3}{W}{W} — Legendary Creature — Human Advisor 4/4
> Flying
> Whenever you scry or surveil, create a 1/1 colorless Thopter artifact creature token with flying. This ability triggers only once each turn.

The engine says it looks for: `scry`

**P015a** — for `scry` the engine would bring:
**Automatic Librarian** {3} — Artifact Creature — Construct 3/2
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P015b** — for `scry` the engine would bring:
**Hidden Stockpile** {W}{B} — Enchantment
> Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
> {1}, Sacrifice a creature: Scry 1.

---

### C016
**Ore-Scale Guardian** {5}{R}{R} — Creature — Dragon 4/4
> This spell costs {1} less to cast for each land card in your graveyard.
> Flying, haste

The engine says it looks for: `graveyard`, `mill`, `discard`

**P016a** — for `graveyard` the engine would bring:
**Solar Blast** {3}{R} — Instant
> Solar Blast deals 3 damage to any target.
> Cycling {1}{R}{R} ({1}{R}{R}, Discard this card: Draw a card.)
> When you cycle this card, you may have it deal 1 damage to any target.

**P016b** — for `graveyard` the engine would bring:
**Burning-Tree Vandal** {2}{R} — Creature — Human Rogue 2/1
> Riot (This creature enters with your choice of a +1/+1 counter or haste.)
> Whenever this creature attacks, you may discard a card. If you do, draw a card.

**P016c** — for `discard` the engine would bring:
**Runehorn Hellkite** {5}{R} — Creature — Dragon 5/5
> Flying
> {5}{R}, Exile this card from your graveyard: Each player discards their hand, then draws seven cards.

**P016d** — for `discard` the engine would bring:
**Bloodtithe Harvester** {B}{R} — Creature — Vampire 3/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

**P016e** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P016f** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

---

### C017
**Boreal Griffin** {3}{W}{W} — Snow Creature — Griffin 3/2
> Flying
> {S}: This creature gains first strike until end of turn. ({S} can be paid with one mana from a snow source.)

The engine says it looks for: `snow`

**P017a** — for `snow` the engine would bring:
**Replicating Ring** {3} — Snow Artifact
> {T}: Add one mana of any color.
> At the beginning of your upkeep, put a night counter on this artifact. Then if it has eight or more night counters on it, remove all of them and create eight colorless snow artifact tokens named Replicated Ring with "{T}: Add one mana of any color."

**P017b** — for `snow` the engine would bring:
**Diamond Faerie** {2}{G}{W}{U} — Snow Creature — Faerie 3/3
> Flying
> {1}{S}: Snow creatures you control get +1/+1 until end of turn. ({S} can be paid with one mana from a snow source.)

---

### C018
**Sadistic Augermage** {2}{B} — Creature — Human Wizard 3/1
> When this creature dies, each player puts a card from their hand on top of their library.

The engine says it looks for: `sac-outlet`

**P018a** — for `sac-outlet` the engine would bring:
**Grimgrin, Corpse-Born** {3}{U}{B} — Legendary Creature — Zombie Warrior 5/5
> Grimgrin enters tapped and doesn't untap during your untap step.
> Sacrifice another creature: Untap Grimgrin and put a +1/+1 counter on it.
> Whenever Grimgrin attacks, destroy target creature defending player controls, then put a +1/+1 counter on Grimgrin.

**P018b** — for `sac-outlet` the engine would bring:
**Unrooted Ancestor** {2}{B} — Creature — Spirit Cleric 3/2
> Flash
> {1}, Sacrifice another creature: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)

---

### C019
**Cloudshredder Sliver** {R}{W} — Creature — Sliver 1/1
> Sliver creatures you control have flying and haste.

The engine says it looks for: `tribe-sliver`, `saboteur`

**P019a** — for `saboteur` the engine would bring:
**Cadira, Caller of the Small** {1}{G}{W} — Legendary Creature — Orc Ranger 3/3
> Trample
> Whenever Cadira deals combat damage to a player, for each token you control, create a 1/1 white Rabbit creature token.

**P019b** — for `saboteur` the engine would bring:
**Crimson Caravaneer** {2}{R} — Creature — Human Scout 1/2
> Double strike, trample
> Whenever this creature deals combat damage to a player, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

**P019c** — for `tribe-sliver` the engine would bring:
**Poultice Sliver** {2}{W} — Creature — Sliver 2/2
> All Slivers have "{2}, {T}: Regenerate target Sliver." (The next time that Sliver would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

**P019d** — for `tribe-sliver` the engine would bring:
**Opaline Sliver** {1}{W}{U} — Creature — Sliver 2/2
> All Slivers have "Whenever this permanent becomes the target of a spell an opponent controls, you may draw a card."

---

### C020
**Silver Shroud Costume** {2} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control. That creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
> Equipped creature can't be blocked.
> Equip {3}

The engine says it looks for: `saboteur`

**P020a** — for `saboteur` the engine would bring:
**Tempest Hawk** {2}{W} — Creature — Bird 2/2
> Flying
> Whenever this creature deals combat damage to a player, you may search your library for a card named Tempest Hawk, reveal it, put it into your hand, then shuffle.
> A deck can have any number of cards named Tempest Hawk.

**P020b** — for `saboteur` the engine would bring:
**Undercover Crocodelf** {4}{G}{U} — Creature — Elf Crocodile Detective 5/5
> Whenever this creature deals combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Disguise {3}{G/U}{G/U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

---

### C121
**Ichorclaw Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this creature becomes blocked, it gets +2/+2 until end of turn.

The engine says it looks for: `poison`

**P121a** — for `poison` the engine would bring:
**Blighted Agent** {1}{U} — Creature — Phyrexian Human Rogue 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> This creature can't be blocked.

**P121b** — for `poison` the engine would bring:
**Tainted Observer** {1}{G}{U} — Creature — Phyrexian Bird 2/3
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C122
**Sifter of Skulls** {3}{B} — Creature — Eldrazi 4/3
> Devoid (This card has no color.)
> Whenever another nontoken creature you control dies, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}." ({C} represents colorless mana.)

The engine says it looks for: `sacrifice`, `sac-outlet`

**P122a** — for `sacrifice` the engine would bring:
**Aven Heartstabber** {U}{B} — Creature — Bird Assassin 1/1
> Flying
> As long as there are five or more mana values among cards in your graveyard, this creature gets +2/+2 and has deathtouch.
> When this creature dies, mill two cards, then draw a card.

**P122b** — for `sacrifice` the engine would bring:
**Grixis Slavedriver** {5}{B} — Creature — Zombie Giant 4/4
> When this creature leaves the battlefield, create a 2/2 black Zombie creature token.
> Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P122c** — for `sac-outlet` the engine would bring:
**Sawblade Skinripper** {1}{B}{R} — Creature — Human Assassin 3/2
> Menace
> {2}, Sacrifice another creature or enchantment: Put a +1/+1 counter on this creature.
> At the beginning of your end step, if you sacrificed one or more permanents this turn, this creature deals that much damage to any target.

**P122d** — for `sac-outlet` the engine would bring:
**Acolyte of Aclazotz** {2}{B} — Creature — Vampire Cleric 1/4
> {T}, Sacrifice another creature or artifact: Each opponent loses 1 life and you gain 1 life.

---

### C123
**Sultai Flayer** {3}{G} — Creature — Snake Shaman 3/4
> Whenever a creature you control with toughness 4 or greater dies, you gain 4 life.

The engine says it looks for: `has:creature+tou>=4`

**P123a** — for `has:creature+tou>=4` the engine would bring:
**Coliseum Behemoth** {5}{G}{G} — Creature — Beast 7/7
> Trample
> When this creature enters, choose one —
> • Destroy target artifact or enchantment.
> • Draw a card.

**P123b** — for `has:creature+tou>=4` the engine would bring:
**Venus, Torn Between Worlds** {4}{G} — Legendary Creature — Mutant Frog Turtle 5/5
> Whenever Venus is dealt damage, put that many +1/+1 counters on her. (She must survive the damage to get the counters.)
> Whenever a creature you control with a counter on it deals combat damage to a player, you may pay {U}. If you do, draw a card.

---

### C124
**Fae Flight** {1}{U} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, enchanted creature gains hexproof until end of turn.
> Enchanted creature gets +1/+0 and has flying.

The engine says it looks for: `saboteur`

**P124a** — for `saboteur` the engine would bring:
**Covert Technician** {2}{U} — Artifact Creature — Human Ninja 2/4
> Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may put an artifact card with mana value less than or equal to that damage from your hand onto the battlefield.

**P124b** — for `saboteur` the engine would bring:
**Aetherblade Agent // Gitaxian Mindstinger** {1}{B} — Creature — Human Rogue // Creature — Phyrexian Rogue 1/1
> Deathtouch
> {4}{U/P}: Transform this creature. Activate only as a sorcery. ({U/P} can be paid with either {U} or 2 life.) // Deathtouch
> Whenever this creature deals combat damage to a player or battle, draw a card.

---

### C125
**Ayara, Widow of the Realm // Ayara, Furnace Queen** {1}{B}{B} — Legendary Creature — Elf Noble // Legendary Creature — Phyrexian Elf Noble 3/3
> {T}, Sacrifice another creature or artifact: Ayara deals X damage to target opponent or battle and you gain X life, where X is the sacrificed permanent's mana value.
> {5}{R/P}: Transform Ayara. Activate only as a sorcery. ({R/P} can be paid with either {R} or 2 life.) // At the beginning of combat on your turn, return up to one target artifact or creature card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step.

The engine says it looks for: `graveyard`, `death-trigger`, `tokens`, `artifacts`

**P125a** — for `artifacts` the engine would bring:
**Brass Knuckles** {4} — Artifact — Equipment
> When you cast this spell, copy it. (The copy becomes a token.)
> Equipped creature has double strike as long as two or more Equipment are attached to it.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P125b** — for `artifacts` the engine would bring:
**Mordor Trebuchet** {2}{B} — Artifact Creature — Wall 1/4
> Defender
> Whenever you attack with one or more Goblins and/or Orcs, create a 2/1 colorless Construct artifact creature token with flying named Ballistic Boulder that's tapped and attacking. Sacrifice that token at end of combat.

**P125c** — for `graveyard` the engine would bring:
**Heirloom Auntie** {2}{B} — Creature — Goblin Warlock 4/4
> This creature enters with two -1/-1 counters on it.
> Whenever another creature you control dies, surveil 1, then remove a -1/-1 counter from this creature. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

**P125d** — for `graveyard` the engine would bring:
**Oliphaunt** {5}{R} — Creature — Elephant 6/4
> Trample
> Whenever this creature attacks, another target creature you control gets +2/+0 and gains trample until end of turn.
> Mountaincycling {1} ({1}, Discard this card: Search your library for a Mountain card, reveal it, put it into your hand, then shuffle.)

**P125e** — for `death-trigger` the engine would bring:
**Maalfeld Twins** {5}{B} — Creature — Zombie 4/4
> When this creature dies, create two 2/2 black Zombie creature tokens.

**P125f** — for `death-trigger` the engine would bring:
**Discordant Piper** {1}{B} — Creature — Zombie Satyr 2/1
> When this creature dies, create a 0/1 white Goat creature token.

---

### C126
**Make a Wish** {3}{G} — Sorcery
> Return two cards at random from your graveyard to your hand.

The engine says it looks for: `discard`, `mill`

**P126a** — for `mill` the engine would bring:
**Circle of the Land Druid** {1}{G} — Creature — Gnome Druid 1/1
> When this creature enters, you may mill four cards. (You may put the top four cards of your library into your graveyard.)
> Natural Recovery — When this creature dies, return target land card from your graveyard to your hand.

**P126b** — for `mill` the engine would bring:
**Midnight Tilling** {1}{G} — Instant
> Mill four cards, then you may return a permanent card from among them to your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

**P126c** — for `discard` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P126d** — for `discard` the engine would bring:
**Snag** {3}{G} — Instant
> You may discard a Forest card rather than pay this spell's mana cost.
> Prevent all combat damage that would be dealt by unblocked creatures this turn.

---

### C127
**Meathook Massacre II** {X}{X}{B}{B}{B}{B} — Legendary Enchantment
> When Meathook Massacre II enters, each player sacrifices X creatures of their choice.
> Whenever a creature you control dies, you may pay 3 life. If you do, return that card under your control with a finality counter on it.
> Whenever a creature an opponent controls dies, they may pay 3 life. If they don't, return that card under your control with a finality counter on it.

The engine says it looks for: `sacrifice`, `removal`, `sac-outlet`

**P127a** — for `removal` the engine would bring:
**Pharika's Spawn** {3}{B} — Creature — Gorgon 3/4
> Escape—{5}{B}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with two +1/+1 counters on it. When it enters this way, each opponent sacrifices a non-Gorgon creature of their choice.

**P127b** — for `removal` the engine would bring:
**Devour Flesh** {1}{B} — Instant
> Target player sacrifices a creature of their choice, then gains life equal to that creature's toughness.

**P127c** — for `sacrifice` the engine would bring:
**Ritual of the Returned** {3}{B} — Instant
> Exile target creature card from your graveyard. Create a black Zombie creature token. Its power is equal to that card's power and its toughness is equal to that card's toughness.

**P127d** — for `sacrifice` the engine would bring:
**Vinereap Mentor** {B}{G} — Creature — Squirrel Druid 3/2
> When this creature enters or dies, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P127e** — for `sac-outlet` the engine would bring:
**Vito's Inquisitor** {3}{B} — Creature — Vampire Knight 3/3
> {B}, Sacrifice another creature or artifact: Put a +1/+1 counter on this creature. It gains menace until end of turn.

**P127f** — for `sac-outlet` the engine would bring:
**Kheru Dreadmaw** {4}{B} — Creature — Zombie Crocodile 4/4
> Defender
> {1}{G}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness.

---

### C128
**Pheres-Band Tromper** {3}{G} — Creature — Centaur Warrior 3/3
> Inspired — Whenever this creature becomes untapped, put a +1/+1 counter on it.

The engine says it looks for: `untap`, `tap-ability`

**P128a** — for `tap-ability` the engine would bring:
**Priest of Titania** {1}{G} — Creature — Elf Druid 1/1
> {T}: Add {G} for each Elf on the battlefield.

**P128b** — for `tap-ability` the engine would bring:
**Stuffy Doll** {5} — Artifact Creature — Construct 0/1
> Indestructible
> As this creature enters, choose a player.
> Whenever this creature is dealt damage, it deals that much damage to the chosen player.
> {T}: This creature deals 1 damage to itself.

**P128c** — for `untap` the engine would bring:
**Hyrax Tower Scout** {2}{G} — Creature — Human Scout 3/3
> When this creature enters, untap target creature.

**P128d** — for `untap` the engine would bring:
**Initiate's Companion** {1}{G} — Creature — Cat 3/1
> Whenever this creature deals combat damage to a player, untap target creature or land.

---

### C129
**Sins of the Past** {4}{B}{B} — Sorcery
> Until end of turn, you may cast target instant or sorcery card from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead. Exile Sins of the Past.

The engine says it looks for: `graveyard`, `spells`

**P129a** — for `graveyard` the engine would bring:
**Tomb Robber** {2}{B} — Creature — Human Pirate 1/1
> Menace
> {1}, Discard a card: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P129b** — for `graveyard` the engine would bring:
**Roxxon Brutes** {4}{B} — Creature — Human Berserker Villain 4/4
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever you draw your second card each turn, put a +1/+1 counter on target creature.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P129c** — for `spells` the engine would bring:
**Eye Gouge** {B} — Instant
> Target creature gets -1/-1 until end of turn. If it's a Cyclops, destroy it.

**P129d** — for `spells` the engine would bring:
**Blood Curdle** {3}{B} — Instant
> Destroy target creature. Put a menace counter on a creature you control. (It can't be blocked except by two or more creatures.)

---

### C130
**Outpace Oblivion** {2}{R} — Enchantment
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this enchantment enters, it deals 5 damage to up to one target creature or planeswalker.
> {2}, Sacrifice this enchantment: It deals 2 damage to each player who doesn't have max speed.

The engine says it looks for: `speed`

**P130a** — for `speed` the engine would bring:
**Goblin Surveyor** {2}{R} — Creature — Goblin Scout 3/2
> Trample
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

**P130b** — for `speed` the engine would bring:
**Walking Sarcophagus** {2} — Artifact Creature — Zombie Cat 2/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — This creature gets +1/+2.

---

### C131
**Savvy Hunter** {1}{B}{G} — Creature — Human Warrior 3/3
> Whenever this creature attacks or blocks, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Sacrifice two Foods: Draw a card.

The engine says it looks for: `food`

**P131a** — for `food` the engine would bring:
**Tippy-Toe, Terrific Partner** {3}{G} — Legendary Creature — Squirrel Hero 2/4
> If you would create one or more tokens, instead create those tokens plus an additional Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> At the beginning of your end step, if you gained life this turn, draw a card.

**P131b** — for `food` the engine would bring:
**Revive the Shire** {1}{G} — Sorcery
> Return target permanent card from your graveyard to your hand. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C132
**Long River Lurker** {2}{U} — Creature — Frog Scout 2/3
> Ward {1}
> Other Frogs you control have ward {1}.
> When this creature enters, target creature you control can't be blocked this turn. Whenever that creature deals combat damage this turn, you may exile it. If you do, return it to the battlefield under its owner's control.

The engine says it looks for: `saboteur`, `tribe-frog`, `etb`

**P132a** — for `etb` the engine would bring:
**Trial of Knowledge** {3}{U} — Enchantment
> When this enchantment enters, draw three cards, then discard a card.
> When a Cartouche you control enters, return this enchantment to its owner's hand.

**P132b** — for `etb` the engine would bring:
**Marut** {8} — Artifact Creature — Construct 7/7
> Trample
> When this creature enters, if mana from a Treasure was spent to cast it, create a Treasure token for each mana from a Treasure spent to cast it. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P132c** — for `saboteur` the engine would bring:
**Frostbite Pyromental** {U}{R}{R} — Creature — Elemental 4/4
> Trample, haste
> Whenever this creature deals combat damage to a player, draw two cards.
> At the beginning of the end step, sacrifice this creature.

**P132d** — for `saboteur` the engine would bring:
**Lyra, Tolarian Archangel** {1}{U}{U} — Legendary Creature — Angel Wizard 3/3
> Flying
> At the beginning of each end step, if you've drawn three or more cards this turn, create a 3/3 blue Angel creature token with flying.
> {3}{U}{U}: Until end of turn, whenever Lyra deals combat damage to a player, draw two cards.

**P132e** — for `tribe-frog` the engine would bring:
**Burrog Befuddler** {1}{U} — Creature — Frog Wizard 2/1
> Flash (You may cast this spell any time you could cast an instant.)
> When this creature enters, target creature an opponent controls gets -1/-0 until end of turn.

**P132f** — for `tribe-frog` the engine would bring:
**Bellowing Crier** {1}{U} — Creature — Frog Advisor 2/1
> When this creature enters, draw a card, then discard a card.

---

### C133
**Acererak the Archlich** {2}{B} — Legendary Creature — Zombie Wizard 5/5
> When Acererak enters, if you haven't completed Tomb of Annihilation, return Acererak to its owner's hand and venture into the dungeon.
> Whenever Acererak attacks, for each opponent, you create a 2/2 black Zombie creature token unless that player sacrifices a creature of their choice.

The engine says it looks for: `venture`

**P133a** — for `venture` the engine would bring:
**Triumphant Adventurer** {W}{B} — Creature — Human Knight 1/1
> Deathtouch
> During your turn, this creature has first strike.
> Whenever this creature attacks, venture into the dungeon. (Enter the first room or advance to the next room.)

**P133b** — for `venture` the engine would bring:
**Zombie Ogre** {3}{B}{B} — Creature — Zombie Ogre 3/5
> At the beginning of your end step, if a creature died this turn, venture into the dungeon. (Enter the first room or advance to the next room.)

---

### C134
**Ruthless Technomancer** {3}{B} — Creature — Human Wizard 2/4
> When this creature enters, you may sacrifice another creature you control. If you do, create a number of Treasure tokens equal to that creature's power.
> {2}{B}, Sacrifice X artifacts: Return target creature card with power X or less from your graveyard to the battlefield. X can't be 0.

The engine says it looks for: `artifacts`, `sacrifice`, `mill`

**P134a** — for `sacrifice` the engine would bring:
**Accomplished Automaton** {7} — Artifact Creature — Construct 5/7
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P134b** — for `sacrifice` the engine would bring:
**Marut** {8} — Artifact Creature — Construct 7/7
> Trample
> When this creature enters, if mana from a Treasure was spent to cast it, create a Treasure token for each mana from a Treasure spent to cast it. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P134c** — for `artifacts` the engine would bring:
**Bag of Holding** {1} — Artifact
> Whenever you discard a card, exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {4}, {T}, Sacrifice this artifact: Return all cards exiled with this artifact to their owner's hand.

**P134d** — for `artifacts` the engine would bring:
**Painter's Servant** {2} — Artifact Creature — Scarecrow 1/3
> As this creature enters, choose a color.
> All cards that aren't on the battlefield, spells, and permanents are the chosen color in addition to their other colors.

**P134e** — for `mill` the engine would bring:
**Eye Collector** {B} — Creature — Faerie 1/1
> Flying
> Whenever this creature deals combat damage to a player, each player mills a card. (Each player puts the top card of their library into their graveyard.)

**P134f** — for `mill` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

---

### C135
**Madcap Skills** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+0 and has menace.

The engine says it looks for: `saboteur`

**P135a** — for `saboteur` the engine would bring:
**Eivor, Wolf-Kissed** {3}{R}{G}{W} — Legendary Creature — Human Assassin Warrior 7/6
> Trample, haste
> Whenever Eivor deals combat damage to a player, you mill that many cards. You may put a Saga card and/or a land card from among them onto the battlefield.

**P135b** — for `saboteur` the engine would bring:
**Intet, the Dreamer** {3}{G}{U}{R} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Intet deals combat damage to a player, you may pay {2}{U}. If you do, exile the top card of your library face down. You may look at that card for as long as it remains exiled. You may play that card without paying its mana cost for as long as Intet remains on the battlefield.

---

### C136
**Selhoff Entomber** {1}{U} — Creature — Zombie 1/3
> {T}, Discard a creature card: Draw a card.

The engine says it looks for: `reanimation`, `graveyard-ability`

**P136a** — for `reanimation` the engine would bring:
**Yore-Tiller Nephilim** {W}{U}{B}{R} — Creature — Nephilim 2/2
> Whenever this creature attacks, return target creature card from your graveyard to the battlefield tapped and attacking.

**P136b** — for `reanimation` the engine would bring:
**Breaking // Entering** {U}{B} // {4}{B}{R} — Sorcery // Sorcery
> Target player mills eight cards.
> Fuse (You may cast one or both halves of this card from your hand.) // Put a creature card from a graveyard onto the battlefield under your control. It gains haste until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P136c** — for `graveyard-ability` the engine would bring:
**Enigma Eidolon** {3}{U} — Creature — Spirit 2/2
> {U}, Sacrifice this creature: Target player mills three cards.
> Whenever you cast a multicolored spell, you may return this card from your graveyard to your hand.

**P136d** — for `graveyard-ability` the engine would bring:
**Soul of Ravnica** {4}{U}{U} — Creature — Avatar 6/6
> Flying
> {5}{U}{U}: Draw a card for each color among permanents you control.
> {5}{U}{U}, Exile this card from your graveyard: Draw a card for each color among permanents you control.

---

### C137
**Felothar, Dawn of the Abzan** {W}{B}{G} — Legendary Creature — Human Warrior 3/3
> Trample
> Whenever Felothar enters or attacks, you may sacrifice a nonland permanent. When you do, put a +1/+1 counter on each creature you control.

The engine says it looks for: `sacrifice`, `death-trigger`

**P137a** — for `death-trigger` the engine would bring:
**Treasure Keeper** {4} — Artifact Creature — Construct 3/3
> When this creature dies, reveal cards from the top of your library until you reveal a nonland card with mana value 3 or less. You may cast that card without paying its mana cost. Put all revealed cards not cast this way on the bottom of your library in a random order.

**P137b** — for `death-trigger` the engine would bring:
**Sightless Ghoul** {3}{B} — Creature — Zombie Soldier 2/2
> This creature can't block.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P137c** — for `sacrifice` the engine would bring:
**Skirk Ridge Exhumer** {1}{B} — Creature — Zombie Spellshaper 1/1
> {B}, {T}, Discard a card: Create a 1/1 black Zombie Goblin creature token named Festering Goblin. It has "When this token dies, target creature gets -1/-1 until end of turn."

**P137d** — for `sacrifice` the engine would bring:
**Squirrel Nest** {1}{G}{G} — Enchantment — Aura
> Enchant land
> Enchanted land has "{T}: Create a 1/1 green Squirrel creature token."

---

### C138
**General Kudro of Drannith** {1}{W}{B} — Legendary Creature — Human Soldier 3/3
> Other Humans you control get +1/+1.
> Whenever General Kudro or another Human you control enters, exile target card from an opponent's graveyard.
> {2}, Sacrifice two Humans: Destroy target creature with power 4 or greater.

The engine says it looks for: `tribe-human`

**P138a** — for `tribe-human` the engine would bring:
**Tazri, Stalwart Survivor** {2}{W} — Legendary Creature — Human Warrior 3/3
> Each creature you control has "{T}: Add one mana of any of this creature's colors. Spend this mana only to activate an ability of a creature. Activate only if this creature has another activated ability."
> {W}{U}{B}{R}{G}, {T}: Mill five cards. Put all creature cards with activated abilities that aren't mana abilities from among the milled cards into your hand.

**P138b** — for `tribe-human` the engine would bring:
**Lyev Skyknight** {1}{W}{U} — Creature — Human Knight 3/1
> Flying
> When this creature enters, detain target nonland permanent an opponent controls. (Until your next turn, that permanent can't attack or block and its activated abilities can't be activated.)

---

### C139
**Eivor, Wolf-Kissed** {3}{R}{G}{W} — Legendary Creature — Human Assassin Warrior 7/6
> Trample, haste
> Whenever Eivor deals combat damage to a player, you mill that many cards. You may put a Saga card and/or a land card from among them onto the battlefield.

The engine says it looks for: `evasion-granting`, `has:saga`, `tribe-saga`

**P139a** — for `evasion-granting` the engine would bring:
**How to Start a Riot** {2}{R} — Instant — Lesson
> Target creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)
> Creatures target player controls get +2/+0 until end of turn.

**P139b** — for `evasion-granting` the engine would bring:
**Arborea Pegasus** {3}{W} — Creature — Pegasus 2/3
> Flying
> When this creature enters, target creature gets +1/+1 and gains flying until end of turn.

**P139c** — for `tribe-saga` the engine would bring:
**The Binding of the Titans** {1}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Each player mills three cards.
> II — Exile up to two target cards from graveyards. For each creature card exiled this way, you gain 1 life.
> III — Return target creature or land card from your graveyard to your hand.

**P139d** — for `tribe-saga` the engine would bring:
**Battle at the Helvault** {4}{W}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — For each player, exile up to one target non-Saga, nonland permanent that player controls until this Saga leaves the battlefield.
> III — Create Avacyn, a legendary 8/8 white Angel creature token with flying, vigilance, and indestructible.

**P139e** — for `has:saga` the engine would bring:
**The Triumph of Anax** {2}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III — Until end of turn, target creature gains trample and gets +X/+0, where X is the number of lore counters on this Saga.
> IV — Target creature you control fights up to one target creature you don't control. (Each deals damage equal to its power to the other.)

**P139f** — for `has:saga` the engine would bring:
**There and Back Again** {3}{R}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Up to one target creature can't block for as long as you control this Saga. The Ring tempts you.
> II — Search your library for a Mountain card, put it onto the battlefield, then shuffle.
> III — Create Smaug, a legendary 6/6 red Dragon creature token with flying, haste, and "When Smaug dies, create fourteen Treasure tokens."

---

### C140
**Sentinel Tower** {4} — Artifact
> Whenever an instant or sorcery spell is cast during your turn, this artifact deals damage to any target equal to 1 plus the number of instant and sorcery spells cast before that spell this turn.

The engine says it looks for: `spells`, `second-spell`

**P140a** — for `spells` the engine would bring:
**Bombadil's Song** {1}{G} — Instant
> Target creature you control gets +1/+1 and gains hexproof until end of turn. The Ring tempts you. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

**P140b** — for `spells` the engine would bring:
**Suppression Ray // Orderly Plaza** {3}{W/U}{W/U} — Sorcery // Land
> Tap all creatures target player controls. You may pay any amount of {E}. If you do, choose up to that many creatures tapped this way. Put a stun counter on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.) // This land enters tapped.
> {T}: Add {W} or {U}.

**P140c** — for `second-spell` the engine would bring:
**Strength of Solidarity** {G} — Sorcery
> Choose target creature you control. Put a +1/+1 counter on it for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

**P140d** — for `second-spell` the engine would bring:
**Battlefield Improvisation** {1}{W} — Instant
> Target creature gets +2/+2 until end of turn. If that creature is attacking, you may attach any number of Equipment you control to it.

---

### C141
**Griffin Dreamfinder** {3}{W}{W} — Creature — Griffin 1/4
> Flying
> When this creature enters, return target enchantment card from your graveyard to your hand.

The engine says it looks for: `enchantments`

**P141a** — for `enchantments` the engine would bring:
**Dreadful Apathy** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack or block.
> {2}{W}: Exile enchanted creature.

**P141b** — for `enchantments` the engine would bring:
**Steel of the Godhead** {2}{W/U} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is white, it gets +1/+1 and has lifelink. (Damage dealt by the creature also causes its controller to gain that much life.)
> As long as enchanted creature is blue, it gets +1/+1 and can't be blocked.

---

### C142
**Ulvenwald Bear** {2}{G} — Creature — Bear 2/2
> Morbid — When this creature enters, if a creature died this turn, put two +1/+1 counters on target creature.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P142a** — for `sac-outlet` the engine would bring:
**Gluttonous Troll** {2}{B}{G} — Creature — Troll 3/3
> Trample
> When this creature enters, create a number of Food tokens equal to the number of opponents you have. (Food tokens are artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {1}{G}, Sacrifice another nonland permanent: This creature gets +2/+2 until end of turn.

**P142b** — for `sac-outlet` the engine would bring:
**Orochi Eggwatcher // Shidako, Broodmistress** {2}{G} — Creature — Snake Shaman // Legendary Creature — Snake Shaman 1/1
> {2}{G}, {T}: Create a 1/1 green Snake creature token. If you control ten or more creatures, flip this creature. // {G}, Sacrifice a creature: Target creature gets +3/+3 until end of turn.

**P142c** — for `sacrifice` the engine would bring:
**Sidequest: Raise a Chocobo // Black Chocobo** {1}{G} — Enchantment // Creature — Bird
> When this enchantment enters, create a 2/2 green Bird creature token with "Whenever a land you control enters, this token gets +1/+0 until end of turn."
> At the beginning of your first main phase, if you control four or more Birds, transform this enchantment. // When this permanent transforms into Black Chocobo, search your library for a land card, put it onto the battlefield tapped, then shuffle.
> Landfall — Whenever a land you control enters, Birds you control get +1/+0 until end of turn.

**P142d** — for `sacrifice` the engine would bring:
**Autarch Mammoth** {4}{G}{G} — Creature — Elephant Mount 5/5
> When this creature enters and whenever it attacks while saddled, create a 3/3 green Elephant creature token.
> Saddle 5 (Tap any number of other creatures you control with total power 5 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

---

### C143
**Bite Down on Crime** {3}{G} — Sorcery
> As an additional cost to cast this spell, you may collect evidence 6. This spell costs {2} less to cast if evidence was collected. (To collect evidence 6, exile cards with total mana value 6 or greater from your graveyard.)
> Target creature you control gets +2/+0 until end of turn. It deals damage equal to its power to target creature you don't control.

The engine says it looks for: `graveyard`, `mill`

**P143a** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P143b** — for `mill` the engine would bring:
**Mineshaft Spider** {3}{G} — Creature — Spider 3/4
> Reach
> When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P143c** — for `graveyard` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P143d** — for `graveyard` the engine would bring:
**Thornado** {2}{G} — Instant
> Destroy target creature with flying.
> Cycling {1}{G} ({1}{G}, Discard this card: Draw a card.)

---

### C144
**Coralhelm Chronicler** {2}{U} — Creature — Merfolk Wizard 2/2
> Whenever you cast a kicked spell, draw a card, then discard a card.
> When this creature enters, look at the top five cards of your library. You may reveal a card with a kicker ability from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `kicker`

**P144a** — for `kicker` the engine would bring:
**Urborg Emissary** {2}{B} — Creature — Human Wizard 3/1
> Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
> When this creature enters, if it was kicked, return target permanent to its owner's hand.

**P144b** — for `kicker` the engine would bring:
**Vodalian Serpent** {3}{U} — Creature — Serpent 2/2
> Kicker {2} (You may pay an additional {2} as you cast this spell.)
> This creature can't attack unless defending player controls an Island.
> If this creature was kicked, it enters with four +1/+1 counters on it.

---

### C145
**Sovereigns of Lost Alara** {4}{W}{U} — Creature — Spirit 4/5
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> Whenever a creature you control attacks alone, you may search your library for an Aura card that could enchant that creature, put it onto the battlefield attached to that creature, then shuffle.

The engine says it looks for: `auras`, `tribe-aura`

**P145a** — for `auras` the engine would bring:
**Mystic Restraints** {2}{U}{U} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, tap enchanted creature.
> Enchanted creature doesn't untap during its controller's untap step.

**P145b** — for `auras` the engine would bring:
**Sandskin** {2}{W} — Enchantment — Aura
> Enchant creature
> Prevent all combat damage that would be dealt to and dealt by enchanted creature.

**P145c** — for `tribe-aura` the engine would bring:
**Detained by Legionnaires** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack or block.

**P145d** — for `tribe-aura` the engine would bring:
**Armadillo Cloak** {1}{G}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has trample.
> Whenever enchanted creature deals damage, you gain that much life.

---

### C146
**Balthor the Defiled** {2}{B}{B} — Legendary Creature — Zombie Dwarf 2/2
> Minion creatures get +1/+1.
> {B}{B}{B}, Exile Balthor: Each player returns all black and all red creature cards from their graveyard to the battlefield.

The engine says it looks for: `tribe-minion`, `mill`, `discard`

**P146a** — for `mill` the engine would bring:
**Wondrous Crucible** {7} — Artifact
> Permanents you control have ward {2}.
> At the beginning of your end step, mill two cards, then exile a nonland card at random from your graveyard. Copy it. You may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

**P146b** — for `mill` the engine would bring:
**Paramecia Coloniex** {1}{B} — Creature — Zombie Worm 2/2
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> When this creature dies, you may exile it. When you do, put target creature card from your graveyard on top of your library.

**P146c** — for `discard` the engine would bring:
**Magus of the Chains** {1}{B} — Creature — Human Wizard 2/2
> If a player would draw a card except the first one they draw in each of their draw steps, that player discards a card instead. If the player discards a card this way, they draw a card. If the player doesn't discard a card this way, they mill a card.

**P146d** — for `discard` the engine would bring:
**Locke Cole** {1}{U}{B} — Legendary Creature — Human Rogue 2/3
> Deathtouch, lifelink
> Whenever Locke Cole deals combat damage to a player, draw a card, then discard a card.

**P146e** — for `tribe-minion` the engine would bring:
**Bloodline Pretender** {3} — Artifact Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> As this creature enters, choose a creature type.
> Whenever another creature you control of the chosen type enters, put a +1/+1 counter on this creature.

**P146f** — for `tribe-minion` the engine would bring:
**Infernal Genesis** {4}{B}{B} — Enchantment
> At the beginning of each player's upkeep, that player mills a card. Then they create X 1/1 black Minion creature tokens, where X is the milled card's mana value.

---

### C147
**Woodland Liege** {2}{G} — Creature — Elf Druid Noble 2/2
> Whenever a Beast you control enters, draw a card.

The engine says it looks for: `tribe-beast`

**P147a** — for `tribe-beast` the engine would bring:
**Herd Baloth** {3}{G}{G} — Creature — Beast 4/4
> Whenever one or more +1/+1 counters are put on this creature, you may create a 4/4 green Beast creature token.

**P147b** — for `tribe-beast` the engine would bring:
**Lashwhip Predator** {4}{G}{G} — Creature — Plant Beast 5/7
> This spell costs {2} less to cast if your opponents control three or more creatures.
> Reach

---

### C148
**Arcbound Fiend** {6} — Artifact Creature — Horror 0/0
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> At the beginning of your upkeep, you may move a +1/+1 counter from target creature onto this creature.
> Modular 3 (This creature enters with three +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

The engine says it looks for: `counters`, `has:artifact+creature`

**P148a** — for `has:artifact+creature` the engine would bring:
**Sorcerer's Broom** {2} — Artifact Creature — Spirit 2/1
> Whenever you sacrifice another permanent, you may pay {3}. If you do, create a token that's a copy of this creature.

**P148b** — for `has:artifact+creature` the engine would bring:
**Arcbound Hybrid** {4} — Artifact Creature — Beast 0/0
> Haste
> Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P148c** — for `counters` the engine would bring:
**Merchant of Venom** {3}{B} — Creature — Cat Warlock 1/1
> Menace
> When this creature enters, each player sacrifices a creature of their choice.
> Whenever a player sacrifices a permanent, put a +1/+1 counter on this creature.

**P148d** — for `counters` the engine would bring:
**Vadrik, Astral Archmage** {1}{U}{R} — Legendary Creature — Human Wizard 1/2
> If it's neither day nor night, it becomes day as Vadrik enters.
> Instant and sorcery spells you cast cost {X} less to cast, where X is Vadrik's power.
> Whenever day becomes night or night becomes day, put a +1/+1 counter on Vadrik.

---

### C149
**Wave-Wing Elemental** {5}{U} — Creature — Elemental 3/4
> Flying
> Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

The engine says it looks for: `landfall`

**P149a** — for `landfall` the engine would bring:
**Oblivion Sower** {6} — Creature — Eldrazi 5/8
> When you cast this spell, target opponent exiles the top four cards of their library, then you may put any number of land cards that player owns from exile onto the battlefield under your control.

**P149b** — for `landfall` the engine would bring:
**Kellan, the Kid** {G}{W}{U} — Legendary Creature — Human Faerie Rogue 3/3
> Flying, lifelink
> Whenever you cast a spell from anywhere other than your hand, you may cast a permanent spell with equal or lesser mana value from your hand without paying its mana cost. If you don't, you may put a land card from your hand onto the battlefield.

---

### C150
**Dunerider Outlaw** {B}{B} — Creature — Human Rebel Rogue 1/1
> Protection from green
> At the beginning of each end step, if this creature dealt damage to an opponent this turn, put a +1/+1 counter on it.

The engine says it looks for: `evasion-granting`

**P150a** — for `evasion-granting` the engine would bring:
**Bilbo's Ring** {3} — Legendary Artifact — Equipment
> During your turn, equipped creature has hexproof and can't be blocked.
> Whenever equipped creature attacks alone, you draw a card and you lose 1 life.
> Equip Halfling {1} ({1}: Attach to target Halfling you control. Equip only as a sorcery.)
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P150b** — for `evasion-granting` the engine would bring:
**Manifold Key** {1} — Artifact
> {1}, {T}: Untap another target artifact.
> {3}, {T}: Target creature can't be blocked this turn.

---

### C151
**Collector's Vault** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `graveyard-ability`

**P151a** — for `graveyard-ability` the engine would bring:
**Fear of Infinity** {1}{U}{B} — Enchantment Creature — Nightmare 2/2
> Flying, lifelink
> This creature can't block.
> Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, you may return this card from your graveyard to your hand.

**P151b** — for `graveyard-ability` the engine would bring:
**Tasha Yar, Out of Time** {1}{R} — Legendary Creature — Human Officer 2/1
> Haste
> When Tasha Yar dies, exile the top card of your library. Until the end of your next turn, you may play that card.
> {2}{R}, Exile this card from your graveyard: Create a token that's a copy of this card. Sacrifice it at the beginning of the next end step. Activate only as a sorcery.

---

### C152
**Tide Drifter** {1}{U} — Creature — Eldrazi Drone 0/5
> Devoid (This card has no color.)
> Other colorless creatures you control get +0/+1.

The engine says it looks for: `colorless`

**P152a** — for `colorless` the engine would bring:
**Prized Statue** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P152b** — for `colorless` the engine would bring:
**Skyreach Manta** {5} — Artifact Creature — Fish 0/0
> Sunburst (This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.)
> Flying

---

### C153
**Gregor, Shrewd Magistrate** {1}{W}{U} — Legendary Creature — Human Advisor 1/3
> Skulk (This creature can't be blocked by creatures with greater power.)
> Whenever Gregor, Shrewd Magistrate deals combat damage to a player, draw cards equal to its power.

The engine says it looks for: `buff`, `counters`

**P153a** — for `buff` the engine would bring:
**Grixis Charm** {U}{B}{R} — Instant
> Choose one —
> • Return target permanent to its owner's hand.
> • Target creature gets -4/-4 until end of turn.
> • Creatures you control get +2/+0 until end of turn.

**P153b** — for `buff` the engine would bring:
**Fortifying Provisions** {2}{W} — Enchantment
> Creatures you control get +0/+1.
> When this enchantment enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P153c** — for `counters` the engine would bring:
**Kumena, Tyrant of Orazca** {1}{G}{U} — Legendary Creature — Merfolk Shaman 2/4
> Tap another untapped Merfolk you control: Kumena can't be blocked this turn.
> Tap three untapped Merfolk you control: Draw a card.
> Tap five untapped Merfolk you control: Put a +1/+1 counter on each Merfolk you control.

**P153d** — for `counters` the engine would bring:
**Ulamog's Despoiler** {6} — Creature — Eldrazi Processor 5/5
> As this creature enters, you may put two cards your opponents own from exile into their owners' graveyards. If you do, this creature enters with four +1/+1 counters on it.

---

### C154
**Pyrotechnic Performer** {1}{R} — Creature — Lizard Assassin 3/2
> Disguise {R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> Whenever this creature or another creature you control is turned face up, that creature deals damage equal to its power to each opponent.

The engine says it looks for: `morph`

**P154a** — for `morph` the engine would bring:
**Kolaghan Stormsinger** {R} — Creature — Human Shaman 1/1
> Haste
> Megamorph {R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
> When this creature is turned face up, target creature gains haste until end of turn.

**P154b** — for `morph` the engine would bring:
**Horde Ambusher** {1}{R} — Creature — Human Berserker 2/2
> Whenever this creature blocks, it deals 1 damage to you.
> Morph—Reveal a red card in your hand. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, target creature can't block this turn.

---

### C155
**Silverquill, the Disputant** {2}{W}{B} — Legendary Creature — Elder Dragon 4/4
> Flying, vigilance
> Each instant and sorcery spell you cast has casualty 1. (As you cast that spell, you may sacrifice a creature with power 1 or greater. When you do, copy the spell and you may choose new targets for the copy.)

The engine says it looks for: `spells`, `sacrifice`

**P155a** — for `sacrifice` the engine would bring:
**Silk, Web Weaver** {2}{G}{W} — Legendary Creature — Spider Human Hero 3/5
> Web-slinging {1}{G}{W} (You may cast this spell for {1}{G}{W} if you also return a tapped creature you control to its owner's hand.)
> Whenever you cast a creature spell, create a 1/1 green and white Human Citizen creature token.
> {3}{G}{W}: Creatures you control get +2/+2 and gain vigilance until end of turn.

**P155b** — for `sacrifice` the engine would bring:
**Meddling Youths** {3}{R}{W} — Creature — Human Detective 4/5
> Haste
> Whenever you attack with three or more creatures, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P155c** — for `spells` the engine would bring:
**Allied Assault** {2}{W} — Instant
> Up to two target creatures each get +X/+X until end of turn, where X is the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

**P155d** — for `spells` the engine would bring:
**Funeral Rites** {2}{B} — Sorcery
> You draw two cards, lose 2 life, then mill two cards.

---

### C156
**Revel in Riches** {4}{B} — Enchantment
> Whenever a creature an opponent controls dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> At the beginning of your upkeep, if you control ten or more Treasures, you win the game.

The engine says it looks for: `removal`, `interaction`

**P156a** — for `interaction` the engine would bring:
**Nemesis Trap** {4}{B}{B} — Instant — Trap
> If a white creature is attacking, you may pay {B}{B} rather than pay this spell's mana cost.
> Exile target attacking creature. Create a token that's a copy of that creature. Exile it at the beginning of the next end step.

**P156b** — for `interaction` the engine would bring:
**Driven // Despair** {1}{G} // {1}{B} — Sorcery // Sorcery
> Until end of turn, creatures you control gain trample and "Whenever this creature deals combat damage to a player, draw a card." // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Until end of turn, creatures you control gain menace and "Whenever this creature deals combat damage to a player, that player discards a card."

**P156c** — for `removal` the engine would bring:
**Gravelighter** {2}{B} — Creature — Spirit 2/2
> Flying
> When this creature enters, draw a card if a creature died this turn. Otherwise, each player sacrifices a creature of their choice.

**P156d** — for `removal` the engine would bring:
**Hero's Downfall** {1}{B}{B} — Instant
> Destroy target creature or planeswalker.

---

### C157
**Kami of Celebration** {4}{R} — Creature — Spirit 3/3
> Whenever a modified creature you control attacks, exile the top card of your library. You may play that card this turn. (Equipment, Auras you control, and counters are modifications.)
> Whenever you cast a spell from exile, put a +1/+1 counter on target creature you control.

The engine says it looks for: `counters`, `equipment`

**P157a** — for `equipment` the engine would bring:
**Cranial Ram** {B}{R} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +X/+1, where X is the number of artifacts you control.
> Equip {2}

**P157b** — for `equipment` the engine would bring:
**Bronze Cudgels** {1} — Artifact — Equipment
> {2}: Until end of turn, equipped creature gets +X/+0, where X is the number of times this ability has resolved this turn.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P157c** — for `counters` the engine would bring:
**Cayth, Famed Mechanist** {1}{U}{R}{W} — Legendary Creature — Dwarf Artificer 3/3
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)
> Other nontoken creatures you control have fabricate 1.
> {2}, {T}: Choose one —
> • Populate.
> • Proliferate.

**P157d** — for `counters` the engine would bring:
**Crime Novelist** {2}{R} — Creature — Goblin Bard 1/3
> Whenever you sacrifice an artifact, put a +1/+1 counter on this creature and add {R}.

---

### C158
**Cathodion** {3} — Artifact Creature — Construct 3/3
> When this creature dies, add {C}{C}{C}.

The engine says it looks for: `sac-outlet`

**P158a** — for `sac-outlet` the engine would bring:
**Xavier Sal, Infested Captain** {B}{G}{U} — Legendary Creature — Human Fungus Pirate 3/3
> {T}, Remove a counter from another permanent you control: Populate. Activate only as a sorcery. (Create a token that's a copy of a creature token you control.)
> {T}, Sacrifice another creature: Proliferate. Activate only as a sorcery. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P158b** — for `sac-outlet` the engine would bring:
**Golgari Rotwurm** {3}{B}{G} — Creature — Zombie Wurm 5/4
> {B}, Sacrifice a creature: Target player loses 1 life.

---

### C159
**Stagecoach Security** {4}{W} — Creature — Human Soldier 4/5
> When this creature enters, creatures you control get +1/+1 and gain vigilance until end of turn.
> Plot {3}{W} (You may pay {3}{W} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `plot`

**P159a** — for `plot` the engine would bring:
**Sheriff of Safe Passage** {2}{W} — Creature — Human Knight 0/0
> This creature enters with a +1/+1 counter on it plus an additional +1/+1 counter on it for each other creature you control.
> Plot {1}{W} (You may pay {1}{W} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P159b** — for `plot` the engine would bring:
**Aven Interrupter** {1}{W}{W} — Creature — Bird Rogue 2/2
> Flash
> Flying
> When this creature enters, exile target spell. It becomes plotted. (Its owner may cast it as a sorcery on a later turn without paying its mana cost.)
> Spells your opponents cast from graveyards or from exile cost {2} more to cast.

---

### C160
**Dreamdrinker Vampire** {1}{B} — Creature — Vampire 2/1
> Lifelink
> {1}{B}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever one or more +1/+1 counters are put on this creature, it gains menace until end of turn.

The engine says it looks for: `counters`

**P160a** — for `counters` the engine would bring:
**Zanikev Locust** {5}{B} — Creature — Insect 3/3
> Flying
> Scavenge {2}{B}{B} ({2}{B}{B}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

**P160b** — for `counters` the engine would bring:
**Callous Sell-Sword // Burn Together** {1}{B} // {R} — Creature — Human Soldier // Sorcery — Adventure 2/2
> This creature enters with a +1/+1 counter on it for each creature that died under your control this turn. // Target creature you control deals damage equal to its power to any other target. Then sacrifice it.

---

### C161
**Soulblade Renewer** {4}{G} — Creature — Elf Warrior 2/2
> Partner with Soulblade Corrupter (When this creature enters, target player may put Soulblade Corrupter into their hand from their library, then shuffle.)
> When this creature enters, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

The engine says it looks for: `card:Soulblade_Corrupter`

**P161a** — for `card:Soulblade_Corrupter` the engine would bring:
**Soulblade Corrupter** {4}{B} — Creature — Human Warrior 3/3
> Partner with Soulblade Renewer (When this creature enters, target player may put Soulblade Renewer into their hand from their library, then shuffle.)
> Deathtouch
> Whenever a creature with a +1/+1 counter on it attacks one of your opponents, that creature gains deathtouch until end of turn.

---

### C162
**Doomskar Oracle** {2}{W} — Creature — Human Cleric 3/2
> Whenever you cast your second spell each turn, you gain 2 life.
> Foretell {W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

The engine says it looks for: `second-spell`

**P162a** — for `second-spell` the engine would bring:
**Glimpse the Sun God** {X}{W} — Instant
> Tap X target creatures. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P162b** — for `second-spell` the engine would bring:
**Basri's Solidarity** {1}{W} — Sorcery
> Put a +1/+1 counter on each creature you control.

---

### C163
**Kangee's Lieutenant** {2}{W} — Creature — Bird Soldier 1/1
> Flying
> Whenever this creature attacks, attacking creatures with flying get +1/+1 until end of turn.
> Encore {5}{W} ({5}{W}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

The engine says it looks for: `discard`, `mill`, `fliers`

**P163a** — for `fliers` the engine would bring:
**Triskelavus** {7} — Artifact Creature — Construct 1/1
> Flying
> This creature enters with three +1/+1 counters on it.
> {1}, Remove a +1/+1 counter from this creature: Create a 1/1 colorless Triskelavite artifact creature token with flying. It has "Sacrifice this token: This token deals 1 damage to any target."

**P163b** — for `fliers` the engine would bring:
**Aang, at the Crossroads // Aang, Destined Savior** {2}{G}{W}{U} — Legendary Creature — Human Avatar Ally // Legendary Creature — Avatar Ally 3/3
> Flying
> When Aang enters, look at the top five cards of your library. You may put a creature card with mana value 4 or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.
> When another creature you control leaves the battlefield, transform Aang at the beginning of the next upkeep. // Flying
> Land creatures you control have vigilance.
> At the beginning of combat on your turn, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P163c** — for `discard` the engine would bring:
**Monument to Endurance** {3} — Artifact
> Whenever you discard a card, choose one that hasn't been chosen this turn —
> • Draw a card.
> • Create a Treasure token.
> • Each opponent loses 3 life.

**P163d** — for `discard` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P163e** — for `mill` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

**P163f** — for `mill` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

---

### C164
**The Third Doctor** {2}{G}{U} — Legendary Creature — Time Lord Doctor 2/2
> Trample
> The Third Doctor gets +1/+1 for each noncreature token you control.
> When The Third Doctor enters, create your choice of a Clue token, a Food token, or a Treasure token.

The engine says it looks for: `artifacts`, `tokens`, `food`

**P164a** — for `tokens` the engine would bring:
**Benthicore** {6}{U} — Creature — Elemental 5/5
> When this creature enters, create two 1/1 blue Merfolk Wizard creature tokens.
> Tap two untapped Merfolk you control: Untap this creature. It gains shroud until end of turn. (It can't be the target of spells or abilities.)

**P164b** — for `tokens` the engine would bring:
**Gleaming Overseer** {1}{U}{B} — Creature — Zombie Wizard 1/4
> When this creature enters, amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)
> Zombie tokens you control have hexproof and menace.

**P164c** — for `food` the engine would bring:
**Return from the Wilds** {2}{G} — Sorcery
> Choose two —
> • Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> • Create a 1/1 white Human creature token.
> • Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P164d** — for `food` the engine would bring:
**Rocco, Street Chef** {R}{G}{W} — Legendary Creature — Elf Druid 2/4
> At the beginning of your end step, each player exiles the top card of their library. Until your next end step, each player may play the card they exiled this way.
> Whenever a player plays a land from exile or casts a spell from exile, you put a +1/+1 counter on target creature and create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P164e** — for `artifacts` the engine would bring:
**Sea Gate Colossus** {7} — Artifact Creature — Golem Warrior 7/5
> This spell costs {1} less to cast for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

**P164f** — for `artifacts` the engine would bring:
**Obelisk of Jund** {3} — Artifact
> {T}: Add {B}, {R}, or {G}.

---

### C165
**Raven of Fell Omens** {1}{B} — Creature — Bird 1/2
> Flying
> Whenever you commit a crime, each opponent loses 1 life and you gain 1 life. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

The engine says it looks for: `interaction`

**P165a** — for `interaction` the engine would bring:
**Slice from the Shadows** {X}{B} — Instant
> This spell can't be countered. (This includes by the ward ability.)
> Target creature gets -X/-X until end of turn.

**P165b** — for `interaction` the engine would bring:
**Memory Leak** {2}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from that player's graveyard or hand and exile it.
> Cycling {1} ({1}, Discard this card: Draw a card.)

---

### C166
**Windwright Mage** {W}{U}{B} — Artifact Creature — Human Wizard 2/2
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> This creature has flying as long as an artifact card is in your graveyard.

The engine says it looks for: `artifacts`, `discard`, `mill`

**P166a** — for `artifacts` the engine would bring:
**Waterbending Scroll** {1}{U} — Artifact
> {6}, {T}: Draw a card. This ability costs {1} less to activate for each Island you control.

**P166b** — for `artifacts` the engine would bring:
**Dollhouse of Horrors** {5} — Artifact
> {1}, {T}, Exile a creature card from your graveyard: Create a token that's a copy of the exiled card, except it's a 0/0 Construct artifact in addition to its other types and it has "This token gets +1/+1 for each Construct you control." It gains haste until end of turn. Activate only as a sorcery.

**P166c** — for `discard` the engine would bring:
**Locke Cole** {1}{U}{B} — Legendary Creature — Human Rogue 2/3
> Deathtouch, lifelink
> Whenever Locke Cole deals combat damage to a player, draw a card, then discard a card.

**P166d** — for `discard` the engine would bring:
**Lim-Dûl's Paladin** {2}{B}{R} — Creature — Human Knight 0/3
> Trample
> At the beginning of your upkeep, you may discard a card. If you don't, sacrifice this creature and draw a card.
> Whenever this creature becomes blocked, it gets +6/+3 until end of turn.
> Whenever this creature attacks and isn't blocked, it assigns no combat damage this turn and defending player loses 4 life.

**P166e** — for `mill` the engine would bring:
**Rakshasa's Secret** {2}{B} — Sorcery
> Target opponent discards two cards. You mill two cards.

**P166f** — for `mill` the engine would bring:
**Platypus-Bear** {1}{G/U} — Creature — Platypus Bear 2/3
> Defender
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there is a Lesson card in your graveyard, this creature can attack as though it didn't have defender.

---

### C167
**Forlorn Pseudamma** {3}{B} — Creature — Zombie 2/1
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Inspired — Whenever this creature becomes untapped, you may pay {2}{B}. If you do, create a 2/2 black Zombie enchantment creature token.

The engine says it looks for: `untap`

**P167a** — for `untap` the engine would bring:
**Staff of Domination** {3} — Artifact
> {1}: Untap this artifact.
> {2}, {T}: You gain 1 life.
> {3}, {T}: Untap target creature.
> {4}, {T}: Tap target creature.
> {5}, {T}: Draw a card.

**P167b** — for `untap` the engine would bring:
**Esper Sojourners** {W}{U}{B} — Artifact Creature — Vedalken Wizard 2/3
> When you cycle this card and when this creature dies, you may tap or untap target permanent.
> Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)

---

### C168
**Monastery Siege** {2}{U} — Enchantment
> As this enchantment enters, choose Khans or Dragons.
> • Khans — At the beginning of your draw step, draw an additional card, then discard a card.
> • Dragons — Spells your opponents cast that target you or a permanent you control cost {2} more to cast.

The engine says it looks for: `graveyard-ability`

**P168a** — for `graveyard-ability` the engine would bring:
**Curious Cadaver** {2}{U}{B} — Creature — Zombie Detective 3/1
> Flying
> When you sacrifice a Clue, return this card from your graveyard to your hand.

**P168b** — for `graveyard-ability` the engine would bring:
**Dihada's Ploy** {1}{U}{B} — Instant
> Draw two cards, then discard a card. You gain life equal to the number of cards you've discarded this turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

---

### C169
**Whiskervale Forerunner** {3}{W} — Creature — Mouse Bard 3/4
> Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, look at the top five cards of your library. You may reveal a creature card with mana value 3 or less from among them. You may put it onto the battlefield if it's your turn. If you don't put it onto the battlefield, put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `spells`, `heroic`

**P169a** — for `heroic` the engine would bring:
**Moment of Glory** {W} — Sorcery
> Put a +1/+1 counter on target creature you control. If this spell was cast from a graveyard, also put a +1/+1 counter on each other creature you control.
> Flashback {4}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P169b** — for `heroic` the engine would bring:
**Valor of the Worthy** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1.
> When enchanted creature leaves the battlefield, create a 1/1 white Spirit creature token with flying.

**P169c** — for `spells` the engine would bring:
**Unified Front** {3}{W} — Sorcery
> Converge — Create a 1/1 white Kor Ally creature token for each color of mana spent to cast this spell.

**P169d** — for `spells` the engine would bring:
**Soldier On** {2}{W} — Instant
> Put two +1/+1 counters on target creature. Untap it.

---

### C170
**Elektra, Daughter of the Hand** {2}{B}{B} — Legendary Creature — Human Ninja Villain 3/3
> Sneak {1}{B}{B} (You may cast this spell for {1}{B}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. She enters tapped and attacking.)
> When Elektra enters, destroy target creature an opponent controls with power 3 or less.

The engine says it looks for: `fliers`, `etb`

**P170a** — for `etb` the engine would bring:
**Gutless Plunderer** {2}{B} — Creature — Skeleton Pirate 2/2
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Raid — When this creature enters, if you attacked this turn, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

**P170b** — for `etb` the engine would bring:
**Billowing Shriekmass** {3}{B} — Creature — Spirit 2/3
> Flying
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> Threshold — This creature gets +2/+1 as long as there are seven or more cards in your graveyard.

**P170c** — for `fliers` the engine would bring:
**Pestilence Demon** {5}{B}{B}{B} — Creature — Demon 7/6
> Flying
> {B}: This creature deals 1 damage to each creature and each player.

**P170d** — for `fliers` the engine would bring:
**Firja, Judge of Valor** {2}{W}{B}{B} — Legendary Creature — Angel Cleric 2/4
> Flying, lifelink
> Whenever you cast your second spell each turn, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
