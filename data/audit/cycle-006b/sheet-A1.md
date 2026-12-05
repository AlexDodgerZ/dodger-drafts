# Pairing audit cycle-006b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-006b/A1.txt.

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

### C021
**Badlands Revival** {3}{B}{G} — Sorcery
> Return up to one target creature card from your graveyard to the battlefield. Return up to one target permanent card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P021a** — for `graveyard` the engine would bring:
**Zombie Infestation** {1}{B} — Enchantment
> Discard two cards: Create a 2/2 black Zombie creature token.

**P021b** — for `graveyard` the engine would bring:
**Carrion Grub** {3}{B} — Creature — Insect 0/5
> This creature gets +X/+0, where X is the greatest power among creature cards in your graveyard.
> When this creature enters, mill four cards. (Put the top four cards of your library into your graveyard.)

**P021c** — for `discard` the engine would bring:
**Varina, Lich Queen** {1}{W}{U}{B} — Legendary Creature — Zombie Wizard 4/4
> Whenever you attack with one or more Zombies, draw that many cards, then discard that many cards. You gain that much life.
> {2}, Exile two cards from your graveyard: Create a tapped 2/2 black Zombie creature token.

**P021d** — for `discard` the engine would bring:
**Hell Mongrel** {3}{B} — Creature — Nightmare Dog 4/3
> Discard a card: This creature gets +1/+1 until end of turn.
> Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P021e** — for `mill` the engine would bring:
**Eyeblight Cullers** {4}{B} — Creature — Elf Warrior 3/3
> When this creature dies, create three 1/1 green Elf Warrior creature tokens, then mill three cards. (Put the top three cards of your library into your graveyard.)

**P021f** — for `mill` the engine would bring:
**Mindwrack Harpy** {3}{B} — Enchantment Creature — Harpy 3/2
> Flying
> At the beginning of combat on your turn, each player mills three cards.

---

### C022
**Silvergill Mentor** {1}{U} — Creature — Merfolk Wizard 2/1
> As an additional cost to cast this spell, behold a Merfolk or pay {2}. (To behold a Merfolk, choose a Merfolk you control or reveal a Merfolk card from your hand.)
> When this creature enters, create a 1/1 white and blue Merfolk creature token.

The engine says it looks for: `tribe-merfolk`

**P022a** — for `tribe-merfolk` the engine would bring:
**Sygg, River Guide** {W}{U} — Legendary Creature — Merfolk Wizard 2/2
> Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
> {1}{W}: Target Merfolk you control gains protection from the color of your choice until end of turn.

**P022b** — for `tribe-merfolk` the engine would bring:
**Saltwater Stalwart** {3}{U} — Creature — Merfolk Warrior 2/4
> Whenever this creature deals damage to an opponent, target player draws a card.

---

### C023
**Ultron, Unlimited** {1}{U}{B} — Legendary Artifact Creature — Robot Villain 2/2
> Flying
> Whenever Ultron attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever a creature you control connives, you may pay {1}. If you do, create a 2/2 colorless Robot Villain artifact creature token.

The engine says it looks for: `connive`, `graveyard-ability`

**P023a** — for `connive` the engine would bring:
**Baron Strucker, HYDRA Overlord** {2}{B} — Legendary Creature — Human Villain 2/2
> Villain spells you cast cost {1} less to cast.
> Whenever another Villain you control enters, you may have it connive. Do this only once each turn. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P023b** — for `connive` the engine would bring:
**Doc Ock's Henchmen** {2}{U} — Creature — Human Villain 2/1
> Flash
> Whenever this creature attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P023c** — for `graveyard-ability` the engine would bring:
**Overwhelmed Archivist // Archive Haunt** {2}{U} — Creature — Human Wizard // Creature — Spirit Wizard 3/2
> When this creature enters, draw a card, then discard a card.
> Disturb {3}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> Whenever this creature attacks, draw a card, then discard a card.
> If Archive Haunt would be put into a graveyard from anywhere, exile it instead.

**P023d** — for `graveyard-ability` the engine would bring:
**Gollum the Abandoned** {1}{B} — Legendary Creature — Halfling Horror 2/2
> Gollum can't block.
> When Gollum enters, exile up to one target card from an opponent's graveyard. Each opponent loses 2 life.
> {2}, Sacrifice an artifact or creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

---

### C024
**Dai Li Agents** {3}{B}{G} — Creature — Human Soldier 3/4
> When this creature enters, earthbend 1, then earthbend 1. (To earthbend 1, target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)
> Whenever this creature attacks, each opponent loses X life and you gain X life, where X is the number of creatures you control with +1/+1 counters on them.

The engine says it looks for: `counters`

**P024a** — for `counters` the engine would bring:
**Grismold, the Dreadsower** {1}{B}{G} — Legendary Creature — Troll Shaman 3/3
> Trample
> At the beginning of your end step, each player creates a 1/1 green Plant creature token.
> Whenever a creature token dies, put a +1/+1 counter on Grismold.

**P024b** — for `counters` the engine would bring:
**Red Room Recruit** {1}{B} — Creature — Human Spy Villain 1/2
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

---

### C025
**Dormant Grove // Gnarled Grovestrider** {3}{G} — Enchantment // Creature — Treefolk
> At the beginning of combat on your turn, put a +1/+1 counter on target creature you control. Then if that creature has toughness 6 or greater, transform this enchantment. // Vigilance
> Other creatures you control have vigilance.

The engine says it looks for: `high-toughness`

**P025a** — for `high-toughness` the engine would bring:
**Naga Vitalist** {1}{G} — Creature — Snake Druid 1/2
> {T}: Add one mana of any type that a land you control could produce.

**P025b** — for `high-toughness` the engine would bring:
**Toph, Hardheaded Teacher** {2}{R}{G} — Legendary Creature — Human Warrior Ally 3/4
> When Toph enters, you may discard a card. If you do, return target instant or sorcery card from your graveyard to your hand.
> Whenever you cast a spell, earthbend 1. If that spell is a Lesson, put an additional +1/+1 counter on that land. (Target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)

---

### C026
**Satoru Umezawa** {1}{U}{B} — Legendary Creature — Human Ninja 2/4
> Whenever you activate a ninjutsu ability, look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. This ability triggers only once each turn.
> Each creature card in your hand has ninjutsu {2}{U}{B}.

The engine says it looks for: `fliers`

**P026a** — for `fliers` the engine would bring:
**Biblioplex Assistant** {4} — Artifact Creature — Gargoyle 2/1
> Flying
> When this creature enters, put up to one target instant or sorcery card from your graveyard on top of your library.

**P026b** — for `fliers` the engine would bring:
**Bloodhunter Bat** {3}{B} — Creature — Bat 2/2
> Flying
> When this creature enters, target player loses 2 life and you gain 2 life.

---

### C027
**The Dragon-Kami Reborn // Dragon-Kami's Egg** {2}{G} — Enchantment — Saga // Enchantment Creature — Egg
> (As this Saga enters and after your draw step, add a lore counter.)
> I, II — You gain 2 life. Look at the top three cards of your library. Exile one of them face down with a hatching counter on it, then put the rest on the bottom of your library in any order.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // Whenever this creature or a Dragon you control dies, you may cast a creature spell from among cards you own in exile with hatching counters on them without paying its mana cost.

The engine says it looks for: `tribe-dragon`

**P027a** — for `tribe-dragon` the engine would bring:
**Silvanus's Invoker** {2}{G} — Creature — Dragon Druid 3/2
> Conjure Elemental — {8}: Untap target land you control. It becomes an 8/8 Elemental creature with trample and haste until end of turn. It's still a land.

**P027b** — for `tribe-dragon` the engine would bring:
**Darigaaz, the Igniter** {3}{B}{R}{G} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Darigaaz deals combat damage to a player, you may pay {2}{R}. If you do, choose a color, then that player reveals their hand and Darigaaz deals damage to the player equal to the number of cards of that color revealed this way.

---

### C028
**Wolverine Riders** {4}{G}{G} — Creature — Elf Warrior 4/4
> At the beginning of each upkeep, create a 1/1 green Elf Warrior creature token.
> Whenever another Elf you control enters, you gain life equal to its toughness.

The engine says it looks for: `tribe-elf`

**P028a** — for `tribe-elf` the engine would bring:
**Lys Alana Huntmaster** {2}{G}{G} — Creature — Elf Warrior 3/3
> Whenever you cast an Elf spell, you may create a 1/1 green Elf Warrior creature token.

**P028b** — for `tribe-elf` the engine would bring:
**Evolution Witness** {2}{G} — Creature — Elf Shaman Mutant 2/1
> {1}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
> Whenever one or more +1/+1 counters are put on this creature, return target permanent card from your graveyard to your hand.

---

### C029
**Oviya, Automech Artisan** {3}{G} — Legendary Creature — Human Artificer 1/2
> Each creature that's attacking one of your opponents has trample.
> {G}, {T}: You may put a creature or Vehicle card from your hand onto the battlefield. If you put an artifact onto the battlefield this way, put two +1/+1 counters on it.

The engine says it looks for: `has:artifact+creature`, `vehicles`

**P029a** — for `vehicles` the engine would bring:
**Bessie, the Doctor's Roadster** {2} — Legendary Artifact — Vehicle 3/4
> Haste
> Whenever Bessie attacks, another target legendary creature can't be blocked this turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P029b** — for `vehicles` the engine would bring:
**Fleetwheel Cruiser** {4} — Artifact — Vehicle 5/3
> Trample, haste
> When this Vehicle enters, it becomes an artifact creature until end of turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P029c** — for `has:artifact+creature` the engine would bring:
**Viv Vision, Teen Synthezoid** {3} — Legendary Artifact Creature — Robot Hero 2/2
> Flying
> Cybernetic Senses — Whenever Viv Vision attacks, draw a card if her power is 4 or greater.
> Power-up — {7}: Put two +1/+1 counters on Viv Vision. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

**P029d** — for `has:artifact+creature` the engine would bring:
**Cyberman Patrol** {2} — Artifact Creature — Cyberman 2/2
> Artifact creatures you control have afflict 3. (Whenever a creature with afflict 3 becomes blocked, defending player loses 3 life.)

---

### C030
**Spread the Sickness** {4}{B} — Sorcery
> Destroy target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`

**P030a** — for `counters` the engine would bring:
**Wick, the Whorled Mind** {3}{B} — Legendary Creature — Rat Warlock 2/4
> Whenever Wick or another Rat you control enters, create a 1/1 black Snail creature token if you don't control a Snail. Otherwise, put a +1/+1 counter on a Snail you control.
> {U}{B}{R}, Sacrifice a Snail: Wick deals damage equal to the sacrificed creature's power to each opponent. Then draw cards equal to the sacrificed creature's power.

**P030b** — for `counters` the engine would bring:
**Sigil of Myrkul** {2}{B} — Enchantment
> At the beginning of combat on your turn, mill a card. When you do, if there are four or more creature cards in your graveyard, put a +1/+1 counter on target creature you control and it gains deathtouch until end of turn. (To mill a card, put the top card of your library into your graveyard.)

---

### C031
**Locutus, the One Who Speaks** {W}{B} — Legendary Artifact Creature — Borg 1/1
> Artifact creatures you control get +1/+1.
> {W}{B}, Discard this card: It deals 2 damage to target creature. You gain 2 life.

The engine says it looks for: `artifacts`, `has:artifact+creature`

**P031a** — for `has:artifact+creature` the engine would bring:
**SP//dr, Piloted by Peni** {3}{W}{U} — Legendary Artifact Creature — Spider Hero 4/4
> Vigilance
> When SP//dr enters, put a +1/+1 counter on target creature.
> Whenever a modified creature you control deals combat damage to a player, draw a card. (Equipment, Auras you control, and counters are modifications.)

**P031b** — for `has:artifact+creature` the engine would bring:
**Runaway Carriage** {4} — Artifact Creature — Construct 5/6
> Trample
> When this creature attacks or blocks, sacrifice it at end of combat.

**P031c** — for `artifacts` the engine would bring:
**Surge Conductor** {3} — Artifact Creature — Robot 3/2
> Whenever another nontoken artifact you control enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P031d** — for `artifacts` the engine would bring:
**Healer's Headdress** {2} — Artifact — Equipment
> Equipped creature gets +0/+2 and has "{T}: Prevent the next 1 damage that would be dealt to any target this turn."
> {W}{W}: Attach this Equipment to target creature you control.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C032
**Dragonshift** {1}{U}{R} — Instant
> Until end of turn, target creature you control becomes a blue and red Dragon with base power and toughness 4/4, loses all abilities, and gains flying.
> Overload {3}{U}{U}{R}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

The engine says it looks for: `saboteur`

**P032a** — for `saboteur` the engine would bring:
**Silver Surfer, Galactus's Herald** {5} — Legendary Creature — Alien Hero 4/5
> Flying
> When Silver Surfer enters, you may search your library for a card named Galactus, Devourer of Worlds, reveal it, put it into your hand, then shuffle.
> Whenever Silver Surfer deals combat damage to a player, until the end of your next turn, target creature attacks that player each combat if able.

**P032b** — for `saboteur` the engine would bring:
**Fallen Shinobi** {3}{U}{B} — Creature — Zombie Ninja 5/4
> Ninjutsu {2}{U}{B} ({2}{U}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, that player exiles the top two cards of their library. Until end of turn, you may play those cards without paying their mana costs.

---

### C033
**Kalain, Reclusive Painter** {B}{R} — Legendary Creature — Human Elf Bard 1/2
> When Kalain enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Other creatures you control enter with an additional +1/+1 counter on them for each mana from a Treasure spent to cast them.

The engine says it looks for: `artifacts`, `treasure`

**P033a** — for `treasure` the engine would bring:
**Ancestors' Aid** {1}{R} — Instant
> Target creature gets +2/+0 and gains first strike until end of turn.
> Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P033b** — for `treasure` the engine would bring:
**Contract Hero** {2}{R} — Creature — Human Mercenary Hero 2/3
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, this creature gets +2/+0 until end of turn.

**P033c** — for `artifacts` the engine would bring:
**False Floor** {4} — Artifact
> This artifact enters tapped.
> Creatures enter tapped.
> {2}, {T}, Exile this artifact: Exile all untapped creatures. Activate only as a sorcery.

**P033d** — for `artifacts` the engine would bring:
**Wanderer's Twig** {1} — Artifact
> {1}, Sacrifice this artifact: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.

---

### C034
**Cavalier of Thorns** {2}{G}{G}{G} — Creature — Elemental Knight 5/6
> Reach
> When this creature enters, reveal the top five cards of your library. Put a land card from among them onto the battlefield and the rest into your graveyard.
> When this creature dies, you may exile it. If you do, put another target card from your graveyard on top of your library.

The engine says it looks for: `sac-outlet`, `graveyard-ability`

**P034a** — for `sac-outlet` the engine would bring:
**Ooze Garden** {1}{G} — Enchantment
> {1}{G}, Sacrifice a non-Ooze creature: Create an X/X green Ooze creature token, where X is the sacrificed creature's power. Activate only as a sorcery.

**P034b** — for `sac-outlet` the engine would bring:
**Atogatog** {W}{U}{B}{R}{G} — Legendary Creature — Atog 5/5
> Sacrifice an Atog creature: Atogatog gets +X/+X until end of turn, where X is the sacrificed creature's power.

**P034c** — for `graveyard-ability` the engine would bring:
**Join the Dance** {G}{W} — Sorcery
> Create two 1/1 white Human creature tokens.
> Flashback {3}{G}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P034d** — for `graveyard-ability` the engine would bring:
**Champion of Dusan** {2}{G} — Creature — Human Warrior 4/2
> Trample
> Renew — {1}{G}, Exile this card from your graveyard: Put a +1/+1 counter and a trample counter on target creature. Activate only as a sorcery.

---

### C035
**Riddle Gate Gargoyle** {W}{U} — Artifact Creature — Gargoyle 2/2
> Flying
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Whenever you attack, you may pay {E}{E}. When you do, target creature you control gains lifelink until end of turn.

The engine says it looks for: `energy`

**P035a** — for `energy` the engine would bring:
**Solstice Zealot** {2}{W} — Creature — Rhino Cleric 2/3
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Tap target creature.

**P035b** — for `energy` the engine would bring:
**Aether Spike** {1}{U} — Instant
> Choose target spell. You get {E}{E} (two energy counters), then you may pay any amount of {E}. Counter that spell unless its controller pays {1} for each {E} paid this way.

---

### C036
**Levitation** {2}{U}{U} — Enchantment
> Creatures you control have flying.

The engine says it looks for: `saboteur`

**P036a** — for `saboteur` the engine would bring:
**Sauron, the Dark Lord** {3}{U}{B}{R} — Legendary Creature — Avatar Horror 7/6
> Ward—Sacrifice a legendary artifact or legendary creature.
> Whenever an opponent casts a spell, amass Orcs 1.
> Whenever an Army you control deals combat damage to a player, the Ring tempts you.
> Whenever the Ring tempts you, you may discard your hand. If you do, draw four cards.

**P036b** — for `saboteur` the engine would bring:
**Ninja of the Deep Hours** {3}{U} — Creature — Human Ninja 2/2
> Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may draw a card.

---

### C037
**Hero of Iroas** {1}{W} — Creature — Human Soldier 2/2
> Aura spells you cast cost {1} less to cast.
> Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature.

The engine says it looks for: `heroic`, `auras`

**P037a** — for `heroic` the engine would bring:
**Skyblade's Boon** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has flying.
> {2}{W}: Return Skyblade's Boon to its owner's hand. Activate only if Skyblade's Boon is on the battlefield or in your graveyard.

**P037b** — for `heroic` the engine would bring:
**Almost Perfect** {4}{G}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has base power and toughness 9/10 and has indestructible.

**P037c** — for `auras` the engine would bring:
**Eagle's Rescue** {2}{W/U}{W/U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying.
> {2}{W/U}{W/U}: Return this card from your graveyard to the battlefield attached to target creature you control with power 1 or less. Activate only as a sorcery.

**P037d** — for `auras` the engine would bring:
**Hyena Umbra** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has first strike.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

---

### C038
**Goro-Goro, Disciple of Ryusei** {1}{R} — Legendary Creature — Goblin Samurai 2/2
> {R}: Creatures you control gain haste until end of turn.
> {3}{R}{R}: Create a 5/5 red Dragon Spirit creature token with flying. Activate only if you control an attacking modified creature. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `equipment`, `counters`

**P038a** — for `counters` the engine would bring:
**Frenzied Arynx** {2}{R}{G} — Creature — Cat Beast 3/3
> Riot (This creature enters with your choice of a +1/+1 counter or haste.)
> Trample
> {4}{R}{G}: This creature gets +3/+0 until end of turn.

**P038b** — for `counters` the engine would bring:
**Bogardan Lancer** {1}{R} — Creature — Human Knight 1/1
> Bloodthirst 1 (If an opponent was dealt damage this turn, this creature enters with a +1/+1 counter on it.)
> Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)

**P038c** — for `equipment` the engine would bring:
**Eater of Virtue** {1} — Legendary Artifact — Equipment
> Whenever equipped creature dies, exile it.
> Equipped creature gets +2/+0.
> As long as a card exiled with Eater of Virtue has flying, equipped creature has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, protection, reach, trample, and vigilance.
> Equip {1}

**P038d** — for `equipment` the engine would bring:
**Blazing Torch** {1} — Artifact — Equipment
> Equipped creature can't be blocked by Vampires or Zombies.
> Equipped creature has "{T}, Sacrifice Blazing Torch: Blazing Torch deals 2 damage to any target."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C039
**Bumi, King of Three Trials** {5}{G} — Legendary Creature — Human Noble Ally 4/4
> When Bumi enters, choose up to X, where X is the number of Lesson cards in your graveyard —
> • Put three +1/+1 counters on Bumi.
> • Target player scries 3.
> • Earthbend 3. (Target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

The engine says it looks for: `lessons`, `mill`, `discard`

**P039a** — for `lessons` the engine would bring:
**Origin of Metalbending** {1}{G} — Instant — Lesson
> Choose one —
> • Destroy target artifact or enchantment.
> • Put a +1/+1 counter on target creature you control. It gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P039b** — for `lessons` the engine would bring:
**Aang's Journey** {2} — Sorcery — Lesson
> Kicker {2} (You may pay an additional {2} as you cast this spell.)
> Search your library for a basic land card. If this spell was kicked, instead search your library for a basic land card and a Shrine card. Reveal those cards, put them into your hand, then shuffle.
> You gain 2 life.

**P039c** — for `discard` the engine would bring:
**Gallia of the Endless Dance** {R}{G} — Legendary Creature — Satyr 2/2
> Haste
> Other Satyrs you control get +1/+1 and have haste.
> Whenever you attack with three or more creatures, you may discard a card at random. If you do, draw two cards.

**P039d** — for `discard` the engine would bring:
**Diamond Lion** {2} — Artifact Creature — Cat 2/2
> {T}, Discard your hand, Sacrifice this creature: Add three mana of any one color. Activate only as an instant.

**P039e** — for `mill` the engine would bring:
**Druidic Ritual** {2}{G} — Sorcery
> You may mill three cards. Then return up to one creature card and up to one land card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

**P039f** — for `mill` the engine would bring:
**Sudden Reclamation** {3}{G} — Instant
> Mill four cards, then return a creature card and a land card from your graveyard to your hand.

---

### C040
**Slum Reaper** {3}{B} — Creature — Horror 4/2
> When this creature enters, each player sacrifices a creature of their choice.

The engine says it looks for: `tokens`, `sacrifice`, `death-trigger`

**P040a** — for `sacrifice` the engine would bring:
**Ponyback Brigade** {3}{R}{W}{B} — Creature — Goblin Warrior 2/2
> When this creature enters or is turned face up, create three 1/1 red Goblin creature tokens.
> Morph {2}{R}{W}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P040b** — for `sacrifice` the engine would bring:
**Skeletal Swarming** {3}{B}{G} — Enchantment
> Each Skeleton you control has trample, attacks each combat if able, and gets +X/+0, where X is the number of other Skeletons you control.
> At the beginning of your end step, create a tapped 1/1 black Skeleton creature token. If a creature died this turn, create two of those tokens instead.

**P040c** — for `death-trigger` the engine would bring:
**Offalsnout** {2}{B} — Creature — Elemental 2/2
> Flash
> When this creature leaves the battlefield, exile target card from a graveyard.
> Evoke {B} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

**P040d** — for `death-trigger` the engine would bring:
**Sightless Ghoul** {3}{B} — Creature — Zombie Soldier 2/2
> This creature can't block.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P040e** — for `tokens` the engine would bring:
**Obscura Ascendancy** {W}{U}{B} — Enchantment
> Whenever you cast a spell, if its mana value is equal to 1 plus the number of soul counters on this enchantment, put a soul counter on this enchantment, then create a 2/2 white Spirit creature token with flying.
> As long as there are five or more soul counters on this enchantment, Spirits you control get +3/+3.

**P040f** — for `tokens` the engine would bring:
**Shadrix Silverquill** {3}{W}{B} — Legendary Creature — Elder Dragon 2/5
> Flying, double strike
> At the beginning of combat on your turn, you may choose two. Each mode must target a different player.
> • Target player creates a 2/1 white and black Inkling creature token with flying.
> • Target player draws a card and loses 1 life.
> • Target player puts a +1/+1 counter on each creature they control.

---

### C041
**Experimental Overload** {2}{U}{R} — Sorcery
> Create an X/X blue and red Weird creature token, where X is the number of instant and sorcery cards in your graveyard. Then you may return an instant or sorcery card from your graveyard to your hand. Exile Experimental Overload.

The engine says it looks for: `graveyard`, `spells`, `mill`

**P041a** — for `graveyard` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P041b** — for `graveyard` the engine would bring:
**Jeskai Elder** {1}{U} — Creature — Human Monk 1/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.

**P041c** — for `spells` the engine would bring:
**Treason of Isengard** {2}{U} — Sorcery
> Put up to one target instant or sorcery card from your graveyard on top of your library.
> Amass Orcs 2. (To amass Orcs 2, put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P041d** — for `spells` the engine would bring:
**Pack Attack** {2}{R} — Instant
> Attacking creatures get +X/+0 until end of turn, where X is the number of players being attacked.
> Draw a card.

**P041e** — for `mill` the engine would bring:
**The Tale of Tamiyo** {2}{U} — Legendary Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III — Mill two cards. If two cards that share a card type were milled this way, draw a card and repeat this process.
> IV — Exile any number of target instant, sorcery, and/or Tamiyo planeswalker cards from your graveyard. Copy them. You may cast any number of the copies.

**P041f** — for `mill` the engine would bring:
**Gisa and Geralf** {2}{U}{B} — Legendary Creature — Human Wizard 4/4
> When Gisa and Geralf enters, mill four cards.
> Once during each of your turns, you may cast a Zombie creature spell from your graveyard.

---

### C042
**Living Lore** {3}{U} — Creature — Avatar */*
> As this creature enters, exile an instant or sorcery card from your graveyard.
> Living Lore's power and toughness are each equal to the exiled card's mana value.
> Whenever this creature deals combat damage, you may sacrifice it. If you do, you may cast the exiled card without paying its mana cost.

The engine says it looks for: `spells`, `mill`, `discard`

**P042a** — for `mill` the engine would bring:
**Psychic Drain** {X}{U}{B} — Sorcery
> Target player mills X cards and you gain X life.

**P042b** — for `mill` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

**P042c** — for `discard` the engine would bring:
**Kasmina, Enigmatic Mentor** {3}{U} — Legendary Planeswalker — Kasmina
> Spells your opponents cast that target a creature or planeswalker you control cost {2} more to cast.
> −2: Create a 2/2 blue Wizard creature token. Draw a card, then discard a card.

**P042d** — for `discard` the engine would bring:
**Fodder Tosser** {3} — Artifact
> {T}, Discard a card: This artifact deals 2 damage to target player or planeswalker.

**P042e** — for `spells` the engine would bring:
**Sift Through Sands** {1}{U}{U} — Instant — Arcane
> Draw two cards, then discard a card.
> If you've cast a spell named Peer Through Depths and a spell named Reach Through Mists this turn, you may search your library for a card named The Unspeakable, put it onto the battlefield, then shuffle.

**P042f** — for `spells` the engine would bring:
**Embrace the Paradox** {3}{G}{U} — Instant
> Draw three cards. You may put a land card from your hand onto the battlefield tapped.

---

### C043
**Radiant Strike** {3}{W} — Instant
> Destroy target artifact or tapped creature. You gain 3 life.

The engine says it looks for: `tapper`

**P043a** — for `tapper` the engine would bring:
**Vexing Drone** {1}{W} — Artifact Creature — Borg 2/2
> When this creature enters, tap target creature an opponent controls.

**P043b** — for `tapper` the engine would bring:
**Sentinel of the Eternal Watch** {5}{W} — Creature — Giant Soldier 4/6
> Vigilance (Attacking doesn't cause this creature to tap.)
> At the beginning of combat on each opponent's turn, tap target creature that player controls.

---

### C044
**Sand Strangler** {3}{R} — Creature — Beast 3/3
> When this creature enters, if you control a Desert or there is a Desert card in your graveyard, you may have this creature deal 3 damage to target creature.

The engine says it looks for: `tribe-desert`

(no card in the pool supplies `tribe-desert`)

---

### C045
**Planetary Bombardment** {R} — Sorcery
> Planetary Bombardment deals 2 damage to target creature. Planetary Bombardment deals 4 damage to that creature instead if a creature died this turn.

The engine says it looks for: `sacrifice`

**P045a** — for `sacrifice` the engine would bring:
**Marauding Dreadship** {2}{R} — Artifact — Vehicle 4/1
> Haste
> When this Vehicle enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P045b** — for `sacrifice` the engine would bring:
**Coruscation Mage** {1}{R} — Creature — Otter Wizard 2/2
> Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent.

---

### C046
**Seed Guardian** {2}{G}{G} — Creature — Elemental 3/4
> Reach
> When this creature dies, create an X/X green Elemental creature token, where X is the number of creature cards in your graveyard.

The engine says it looks for: `graveyard`, `sac-outlet`, `mill`

**P046a** — for `sac-outlet` the engine would bring:
**Quagmire Druid** {2}{B} — Creature — Zombie Druid 2/2
> {G}, {T}, Sacrifice a creature: Destroy target enchantment.

**P046b** — for `sac-outlet` the engine would bring:
**Ice Cream Kitty** {1}{B/G} — Artifact Creature — Food Cat Mutant 1/3
> {2}, Sacrifice another creature or token: Draw a card. Activate only as a sorcery.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P046c** — for `mill` the engine would bring:
**Stubborn Burrowfiend** {1}{G} — Creature — Badger Beast Mount 2/2
> Whenever this creature becomes saddled for the first time each turn, mill two cards, then this creature gets +X/+X until end of turn, where X is the number of creature cards in your graveyard.
> Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

**P046d** — for `mill` the engine would bring:
**Rot Farm Skeleton** {2}{B}{G} — Creature — Plant Skeleton 4/1
> This creature can't block.
> {2}{B}{G}, Mill four cards: Return this card from your graveyard to the battlefield. Activate only as a sorcery.

**P046e** — for `graveyard` the engine would bring:
**Airship Crash** {2}{G} — Instant
> Destroy target artifact, enchantment, or creature with flying.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P046f** — for `graveyard` the engine would bring:
**Nyx Weaver** {1}{B}{G} — Enchantment Creature — Spider 2/3
> Reach
> At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B}{G}, Exile this creature: Return target card from your graveyard to your hand.

---

### C047
**Thranduil's Company** {2}{G}{U} — Creature — Elf Soldier 3/4
> As long as you control another Elf, you may play an additional land on each of your turns.
> Landfall — Whenever a land you control enters, put two +1/+1 counters on target creature you control. It gains vigilance until end of turn.

The engine says it looks for: `landfall`, `tribe-elf`

**P047a** — for `landfall` the engine would bring:
**Explore** {1}{G} — Sorcery
> You may play an additional land this turn.
> Draw a card.

**P047b** — for `landfall` the engine would bring:
**Ranging Raptors** {2}{G} — Creature — Dinosaur 2/3
> Enrage — Whenever this creature is dealt damage, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P047c** — for `tribe-elf` the engine would bring:
**Thranduil, Sindarin Liege // Silvan Rally** {2}{G/U}{G/U} // {1}{G/U}{G/U} — Legendary Creature — Elf Noble // Sorcery — Adventure 2/3
> Other Elves you control get +1/+1.
> Landfall — Whenever a land you control enters, create a 1/1 green Elf creature token. // Mill four cards, then put up to two land cards from among them into your hand. (Then exile this card. You may cast the creature later from exile.)

**P047d** — for `tribe-elf` the engine would bring:
**Arcane Investigator** {1}{U} — Creature — Elf Wizard 2/1
> Search the Room — {5}{U}: Roll a d20.
> 1—9 | Draw a card.
> 10—20 | Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

---

### C048
**Pokey, the Scallywagg** {U}{R} — Legendary Creature — Brushwagg Pirate 2/2
> Menace
> If you would flip a coin, you may instead roll a d20. 1−10 is tails and 11−20 is heads. (It counts as rolling a die, not flipping a coin.)
> If you would roll a d20, you may instead flip a coin. Tails is 1 and heads is 20. (It counts as flipping a coin, not rolling a die.)

The engine says it looks for: `dice`

**P048a** — for `dice` the engine would bring:
**Clay Golem** {4} — Artifact Creature — Golem 4/4
> {6}, Roll a d8: Monstrosity X, where X is the result. (If this creature isn't monstrous, put X +1/+1 counters on it and it becomes monstrous.)
> Berserk — When this creature becomes monstrous, destroy target permanent.

**P048b** — for `dice` the engine would bring:
**Scion of Stygia** {2}{U} — Creature — Tiefling Shaman 2/1
> Flash
> Cone of Cold — When this creature enters, choose target creature an opponent controls, then roll a d20.
> 1—9 | Tap that creature.
> 10—20 | Tap that creature. It doesn't untap during its controller's next untap step.

---

### C049
**Tinybones, Bauble Burglar** {1}{B} — Legendary Creature — Skeleton Rogue 1/3
> Whenever an opponent discards a card, exile it from their graveyard with a stash counter on it.
> During your turn, you may play cards you don't own with stash counters on them from exile, and mana of any type can be spent to cast those spells.
> {3}{B}, {T}: Each opponent discards a card. Activate only as a sorcery.

The engine says it looks for: `opp-discard`

**P049a** — for `opp-discard` the engine would bring:
**Drill Bit** {2}{B} — Sorcery
> Spectacle {B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
> Target player reveals their hand. You choose a nonland card from it. That player discards that card.

**P049b** — for `opp-discard` the engine would bring:
**Liliana's Spoils** {3}{B} — Sorcery
> Target opponent discards a card.
> Look at the top five cards of your library. You may reveal a black card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

---

### C050
**They Came from the Pipes** {4}{U} — Enchantment
> When this enchantment enters, manifest dread twice. (To manifest dread, look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
> Whenever a face-down creature you control enters, draw a card.

The engine says it looks for: `morph`

**P050a** — for `morph` the engine would bring:
**Coral Trickster** {1}{U} — Creature — Merfolk Rogue 2/1
> Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, you may tap or untap target permanent.

**P050b** — for `morph` the engine would bring:
**Write into Being** {2}{U} — Sorcery
> Look at the top two cards of your library. Manifest one of those cards, then put the other on the top or bottom of your library. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

---

### C051
**Slaughter-Priest of Mogis** {B}{R} — Creature — Minotaur Shaman 2/2
> Whenever you sacrifice a permanent, this creature gets +2/+0 until end of turn.
> {2}, Sacrifice another creature or an enchantment: This creature gains first strike until end of turn.

The engine says it looks for: `sacrifice`, `death-trigger`, `tokens`

**P051a** — for `death-trigger` the engine would bring:
**Ryusei, the Falling Star** {5}{R} — Legendary Creature — Dragon Spirit 5/5
> Flying
> When Ryusei dies, it deals 5 damage to each creature without flying.

**P051b** — for `death-trigger` the engine would bring:
**Goblin Gardener** {3}{R} — Creature — Goblin 2/1
> When this creature dies, destroy target land.

**P051c** — for `tokens` the engine would bring:
**Thornplate Intimidator** {3}{B} — Creature — Rat Rogue 4/3
> Offspring {3} (You may pay an additional {3} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> When this creature enters, target opponent loses 3 life unless they sacrifice a nonland permanent of their choice or discard a card.

**P051d** — for `tokens` the engine would bring:
**Vraska, Soul of Stone** {U}{R}{W} — Legendary Creature — Gorgon Wizard 3/3
> Artifact creatures you control have vigilance.
> Whenever you cast a noncreature spell, create a 1/1 colorless Sculpture Treasure artifact creature token with "{T}, Sacrifice this token: Add one mana of any color."

**P051e** — for `sacrifice` the engine would bring:
**Judith, Carnage Connoisseur** {3}{B}{R} — Legendary Creature — Human Shaman 3/4
> Whenever you cast an instant or sorcery spell, choose one —
> • That spell gains deathtouch and lifelink.
> • Create a 2/2 red Imp creature token with "When this token dies, it deals 2 damage to each opponent."

**P051f** — for `sacrifice` the engine would bring:
**Forbidden Friendship** {1}{R} — Sorcery
> Create a 1/1 red Dinosaur creature token with haste and a 1/1 white Human Soldier creature token.

---

### C052
**Inversion Behemoth** {2}{C}{C} — Creature — Eldrazi 2/9
> At the beginning of combat on your turn, switch the power and toughness of each of any number of target creatures until end of turn.

The engine says it looks for: `colorless-mana`, `high-toughness`

**P052a** — for `colorless-mana` the engine would bring:
**Brass Infiniscope** {4} — Artifact
> {T}: Add {C}{C}. When you next cast a spell with {X} in its mana cost this turn, you draw a card and gain half X life, rounded down.

**P052b** — for `colorless-mana` the engine would bring:
**Titans' Nest** {1}{B}{G}{U} — Enchantment
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
> Exile a card from your graveyard: Add {C}. Spend this mana only to cast a spell that's one or more colors without {X} in its mana cost.

**P052c** — for `high-toughness` the engine would bring:
**Black Tom Cassidy** {1}{G} — Legendary Creature — Mutant Villain 1/3
> {T}: Add {G}. If you control another Mutant, you gain 1 life.

**P052d** — for `high-toughness` the engine would bring:
**Will-o'-the-Wisp** {B} — Creature — Spirit 0/1
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> {B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

---

### C053
**Gladewalker Ritualist** {2}{G} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> Whenever another creature you control named Gladewalker Ritualist enters, draw a card.

The engine says it looks for: `card:Gladewalker_Ritualist`

(no card in the pool supplies `card:Gladewalker_Ritualist`)

---

### C054
**Emeria Shepherd** {5}{W}{W} — Creature — Angel 4/4
> Flying
> Landfall — Whenever a land you control enters, you may return target nonland permanent card from your graveyard to your hand. If that land is a Plains, you may return that nonland permanent card to the battlefield instead.

The engine says it looks for: `landfall`, `mill`

**P054a** — for `landfall` the engine would bring:
**Guardian Sunmare** {3}{W}{W} — Creature — Horse Mount 5/5
> Ward {2}
> Whenever this creature attacks while saddled, search your library for a nonland permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.
> Saddle 4

**P054b** — for `landfall` the engine would bring:
**Solemn Simulacrum** {4} — Artifact Creature — Golem 2/2
> When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
> When this creature dies, you may draw a card.

**P054c** — for `mill` the engine would bring:
**Yathan Roadwatcher** {1}{W}{B}{G} — Creature — Human Scout 3/3
> When this creature enters, if you cast it, mill four cards. When you do, return target creature card with mana value 3 or less from your graveyard to the battlefield.

**P054d** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

---

### C055
**Sanwell, Avenger Ace** {1}{W} — Legendary Creature — Human Pilot 3/1
> As long as an artifact creature you control is attacking, prevent all damage that would be dealt to Sanwell.
> Whenever Sanwell becomes tapped, exile the top six cards of your library. You may cast a Vehicle or artifact creature spell from among them. Then put the rest on the bottom of your library in a random order.

The engine says it looks for: `artifacts`, `has:artifact+creature`, `vehicles`

**P055a** — for `has:artifact+creature` the engine would bring:
**Urza's Avenger** {6} — Artifact Creature — Shapeshifter 4/4
> {0}: This creature gets -1/-1 and gains your choice of banding, flying, first strike, or trample until end of turn. (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)

**P055b** — for `has:artifact+creature` the engine would bring:
**Crystal Golem** {4} — Artifact Creature — Golem 3/3
> At the beginning of your end step, this creature phases out. (While it's phased out, it's treated as though it doesn't exist. It phases in before you untap during your next untap step.)

**P055c** — for `vehicles` the engine would bring:
**Raiders' Karve** {3} — Artifact — Vehicle 4/4
> Whenever this Vehicle attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P055d** — for `vehicles` the engine would bring:
**Cultivator's Caravan** {3} — Artifact — Vehicle 5/5
> {T}: Add one mana of any color.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P055e** — for `artifacts` the engine would bring:
**Conversion Apparatus** {3} — Artifact
> {T}: Add {C}.
> {3}, {T}: You get {E}{E}{E} (three energy counters).
> {T}, Pay {E}{E}{E}: Add three mana in any combination of colors.

**P055f** — for `artifacts` the engine would bring:
**Pillar of Origins** {2} — Artifact
> As this artifact enters, choose a creature type.
> {T}: Add one mana of any color. Spend this mana only to cast a creature spell of the chosen type.

---

### C056
**Ghostly Pilferer** {1}{U} — Creature — Spirit Rogue 2/1
> Whenever this creature becomes untapped, you may pay {2}. If you do, draw a card.
> Whenever an opponent casts a spell from anywhere other than their hand, draw a card.
> Discard a card: This creature can't be blocked this turn.

The engine says it looks for: `discard`, `untap`, `graveyard-ability`

**P056a** — for `graveyard-ability` the engine would bring:
**Reduce // Rubble** {2}{U} // {2}{R} — Instant // Sorcery
> Counter target spell unless its controller pays {3}. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Up to three target lands don't untap during their controller's next untap step.

**P056b** — for `graveyard-ability` the engine would bring:
**Combat Courier** {1} — Artifact Creature — Construct 1/1
> {2}, Sacrifice this creature: Draw a card.
> Unearth {U} ({U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P056c** — for `discard` the engine would bring:
**Thirst for Knowledge** {2}{U} — Instant
> Draw three cards. Then discard two cards unless you discard an artifact card.

**P056d** — for `discard` the engine would bring:
**Teferi's Protege** {2}{U} — Creature — Human Wizard 2/3
> {1}{U}, {T}: Draw a card, then discard a card.

**P056e** — for `untap` the engine would bring:
**Aphetto Alchemist** {1}{U} — Creature — Human Wizard 1/2
> {T}: Untap target artifact or creature.
> Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P056f** — for `untap` the engine would bring:
**Sonic Screwdriver** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}: Untap another target artifact.
> {2}, {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {3}, {T}: Target creature can't be blocked this turn.

---

### C057
**Jasmine Boreal of the Seven** {1}{G}{W} — Legendary Creature — Human Druid 2/4
> {T}: Add {G}{W}. Spend this mana only to cast creature spells with no abilities.
> Creatures you control with no abilities can't be blocked by creatures with abilities.

The engine says it looks for: `tokens`

**P057a** — for `tokens` the engine would bring:
**Elephant Ambush** {2}{G}{G} — Instant
> Create a 3/3 green Elephant creature token.
> Flashback {6}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P057b** — for `tokens` the engine would bring:
**Centaur Glade** {3}{G}{G} — Enchantment
> {2}{G}{G}: Create a 3/3 green Centaur creature token.

---

### C058
**Audacious Swap** {3}{R} — Instant
> Casualty 2 (As you cast this spell, you may sacrifice a creature with power 2 or greater. When you do, copy this spell and you may choose a new target for the copy.)
> The owner of target nonenchantment permanent shuffles it into their library, then exiles the top card of their library. If it's a land card, they put it onto the battlefield. Otherwise, they may cast it without paying its mana cost.

The engine says it looks for: `sacrifice`

**P058a** — for `sacrifice` the engine would bring:
**Zidane, Tantalus Thief** {3}{R}{W} — Legendary Creature — Human Mutant Scout 3/3
> When Zidane enters, gain control of target creature an opponent controls until end of turn. Untap it. It gains lifelink and haste until end of turn.
> Whenever an opponent gains control of a permanent from you, you create a Treasure token.

**P058b** — for `sacrifice` the engine would bring:
**Living Laser** {4}{R} — Legendary Creature — Elemental Villain 4/4
> Haste
> Whenever Living Laser attacks, for each card you've discarded this turn, create a token that's a copy of Living Laser, except the token isn't legendary. The tokens enter tapped and attacking. Exile the tokens at the beginning of the next end step.

---

### C059
**Storm of Memories** {2}{R}{R}{R} — Sorcery
> Storm (When you cast this spell, copy it for each spell cast before it this turn.)
> Exile an instant or sorcery card with mana value 3 or less from your graveyard at random. You may cast it without paying its mana cost. If that spell would be put into a graveyard, exile it instead.

The engine says it looks for: `graveyard`, `spells`, `second-spell`, `mill`

**P059a** — for `second-spell` the engine would bring:
**Galvanic Blast** {R} — Instant
> Galvanic Blast deals 2 damage to any target.
> Metalcraft — Galvanic Blast deals 4 damage instead if you control three or more artifacts.

**P059b** — for `second-spell` the engine would bring:
**Battle Hymn** {1}{R} — Instant
> Add {R} for each creature you control.

**P059c** — for `mill` the engine would bring:
**Kirol, History Buff // Pack a Punch** {R}{W} // {1}{R}{W} — Legendary Creature — Vampire Cleric // Sorcery 2/3
> Whenever one or more cards leave your graveyard, Kirol becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill a card. Put two +1/+1 counters on target creature. It gains trample until end of turn.

**P059d** — for `mill` the engine would bring:
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

**P059e** — for `spells` the engine would bring:
**Assault // Battery** {R} // {3}{G} — Sorcery // Sorcery
> Assault deals 2 damage to any target. // Create a 3/3 green Elephant creature token.

**P059f** — for `spells` the engine would bring:
**Lithobraking** {2}{R} — Instant
> Create a Lander token. Then you may sacrifice an artifact. When you do, Lithobraking deals 2 damage to each creature. (A Lander token is an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

---

### C060
**Claim the Precious** {1}{B}{B} — Sorcery
> Destroy target creature. The Ring tempts you.

The engine says it looks for: `ring`

**P060a** — for `ring` the engine would bring:
**Sauron, the Dark Lord** {3}{U}{B}{R} — Legendary Creature — Avatar Horror 7/6
> Ward—Sacrifice a legendary artifact or legendary creature.
> Whenever an opponent casts a spell, amass Orcs 1.
> Whenever an Army you control deals combat damage to a player, the Ring tempts you.
> Whenever the Ring tempts you, you may discard your hand. If you do, draw four cards.

**P060b** — for `ring` the engine would bring:
**Gollum, Patient Plotter** {1}{B} — Legendary Creature — Halfling Horror 3/1
> When Gollum leaves the battlefield, the Ring tempts you.
> {B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

---

### C061
**Kiora of Salt and Sand** {1}{G}{U} — Legendary Creature — Merfolk Noble 2/4
> Whenever you attack, if you've activated a loyalty ability this turn, untap target attacking creature. It can't be blocked this turn.
> Planeswalkers you control have "[−8]: Create an 8/8 blue Leviathan creature token with hexproof."

The engine says it looks for: `planeswalkers`, `saboteur`

**P061a** — for `planeswalkers` the engine would bring:
**Samut, Tyrant Smasher** {2}{R/G}{R/G} — Legendary Planeswalker — Samut
> Creatures you control have haste.
> −1: Target creature gets +2/+1 and gains haste until end of turn. Scry 1.

**P061b** — for `planeswalkers` the engine would bring:
**Saheeli, Sublime Artificer** {1}{U/R}{U/R} — Legendary Planeswalker — Saheeli
> Whenever you cast a noncreature spell, create a 1/1 colorless Servo artifact creature token.
> −2: Target artifact you control becomes a copy of another target artifact or creature you control until end of turn, except it's an artifact in addition to its other types.

**P061c** — for `saboteur` the engine would bring:
**Glowing One** {2}{G} — Creature — Zombie Mutant 2/2
> Deathtouch
> Whenever this creature deals combat damage to a player, they get four rad counters.
> Whenever a player mills a nonland card, you gain 1 life.

**P061d** — for `saboteur` the engine would bring:
**Spring-Leaf Avenger** {3}{G}{G} — Creature — Insect Ninja 6/5
> Ninjutsu {3}{G} ({3}{G}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, return target permanent card from your graveyard to your hand.

---

### C062
**All Is Dust** {7} — Kindred Sorcery — Eldrazi
> Each player sacrifices all permanents they control that are one or more colors.

The engine says it looks for: `colorless`

**P062a** — for `colorless` the engine would bring:
**Short Sword** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P062b** — for `colorless` the engine would bring:
**Tenza, Godo's Maul** {3} — Legendary Artifact — Equipment
> Equipped creature gets +1/+1. As long as it's legendary, it gets an additional +2/+2. As long as it's red, it has trample.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C063
**Hellish Sideswipe** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Destroy target creature or Vehicle. If the sacrificed permanent was a Vehicle, draw a card.

The engine says it looks for: `sacrifice`, `death-trigger`, `vehicles`

**P063a** — for `vehicles` the engine would bring:
**Adrestia** {3} — Legendary Artifact — Vehicle 4/3
> Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
> Whenever Adrestia attacks, if an Assassin crewed it this turn, draw a card. Adrestia becomes an Assassin in addition to its other types until end of turn.
> Crew 1

**P063b** — for `vehicles` the engine would bring:
**Raiders' Karve** {3} — Artifact — Vehicle 4/4
> Whenever this Vehicle attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P063c** — for `death-trigger` the engine would bring:
**Accursed Witch // Infectious Curse** {3}{B} — Creature — Human Shaman // Enchantment — Aura Curse 4/2
> Spells your opponents cast that target this creature cost {1} less to cast.
> When this creature dies, return it to the battlefield transformed under your control attached to target opponent. // Enchant player
> Spells you cast that target enchanted player cost {1} less to cast.
> At the beginning of enchanted player's upkeep, that player loses 1 life and you gain 1 life.

**P063d** — for `death-trigger` the engine would bring:
**Hornet Harasser** {2}{B}{B} — Creature — Goblin Shaman 2/2
> When this creature dies, target creature gets -2/-2 until end of turn.

**P063e** — for `sacrifice` the engine would bring:
**Fathom Fleet Captain** {1}{B} — Creature — Human Pirate 2/1
> Menace
> Whenever this creature attacks, if you control another nontoken Pirate, you may pay {2}. If you do, create a 2/2 black Pirate creature token with menace.

**P063f** — for `sacrifice` the engine would bring:
**Academy Manufactor** {3} — Artifact Creature — Assembly-Worker 1/3
> If you would create a Clue, Food, or Treasure token, instead create one of each.

---

### C064
**Underrealm Lich** {3}{B}{G} — Creature — Zombie Elf Shaman 4/3
> If you would draw a card, instead look at the top three cards of your library, then put one into your hand and the rest into your graveyard.
> Pay 4 life: This creature gains indestructible until end of turn. Tap it.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P064a** — for `graveyard` the engine would bring:
**Horrifying Revelation** {B} — Sorcery
> Target player discards a card, then mills a card.

**P064b** — for `graveyard` the engine would bring:
**Putrid Raptor** {4}{B}{B} — Creature — Zombie Dinosaur Beast 4/4
> Morph—Discard a Zombie card. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P064c** — for `graveyard-ability` the engine would bring:
**Theoretical Necromancer** {2}{B} — Creature — Vampire Warlock 4/1
> {3}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

**P064d** — for `graveyard-ability` the engine would bring:
**Resize** {1}{G} — Instant
> Target creature gets +3/+3 until end of turn.
> Recover {1}{G} (When a creature is put into your graveyard from the battlefield, you may pay {1}{G}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

---

### C065
**Marauding Blight-Priest** {2}{B} — Creature — Vampire Cleric 3/2
> Whenever you gain life, each opponent loses 1 life.

The engine says it looks for: `lifegain`

**P065a** — for `lifegain` the engine would bring:
**Bob, Reluctant HYDRA Agent** {1}{B} — Legendary Creature — Human Coward Villain 2/2
> Whenever Bob attacks alone, return him to his owner's hand. If you do, each opponent loses 2 life and you gain 2 life.

**P065b** — for `lifegain` the engine would bring:
**Let's Play a Game** {3}{B} — Sorcery
> Delirium — Choose one. If there are four or more card types among cards in your graveyard, choose one or more instead.
> • Creatures your opponents control get -1/-1 until end of turn.
> • Each opponent discards two cards.
> • Each opponent loses 3 life and you gain 3 life.

---

### C066
**Reno and Rude** {1}{B} — Legendary Creature — Human Assassin 2/1
> Menace
> Whenever Reno and Rude deals combat damage to a player, exile the top card of that player's library. Then you may sacrifice another creature or artifact. If you do, you may play the exiled card this turn, and mana of any type can be spent to cast it.

The engine says it looks for: `tokens`

**P066a** — for `tokens` the engine would bring:
**Ruthless Radrat** {1}{B}{B} — Creature — Rat Mutant 2/2
> Squad—Exile four cards from your graveyard. (As an additional cost to cast this spell, you may pay its squad cost any number of times. When this creature enters, create that many tokens that are copies of it.)
> Menace (This creature can't be blocked except by two or more creatures.)

**P066b** — for `tokens` the engine would bring:
**Rebuild the City** {3}{B}{R}{G} — Sorcery
> Choose target land. Create three tokens that are copies of it, except they're 3/3 creatures in addition to their other types and they have vigilance and menace. (They're affected by summoning sickness.)

---

### C067
**Boom Scholar** {1}{R}{G} — Creature — Goblin Advisor 3/3
> Exhaust abilities of other permanents you control cost {2} less to activate.
> Exhaust — {4}{R}{G}: Creatures and Vehicles you control gain trample until end of turn. Put two +1/+1 counters on this creature. (Activate each exhaust ability only once.)

The engine says it looks for: `activated-ability`, `vehicles`

**P067a** — for `vehicles` the engine would bring:
**Bomat Bazaar Barge** {4} — Artifact — Vehicle 5/5
> When this Vehicle enters, draw a card.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P067b** — for `vehicles` the engine would bring:
**Flywheel Racer** {2} — Artifact — Vehicle 3/2
> Vigilance
> {T}: Add one mana of any color. Activate only if this permanent is a creature.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P067c** — for `activated-ability` the engine would bring:
**Everglove Courier** {2}{G} — Creature — Elf 2/1
> You may choose not to untap this creature during your untap step.
> {2}{G}, {T}: Target Elf creature gets +2/+2 and has trample for as long as this creature remains tapped.

**P067d** — for `activated-ability` the engine would bring:
**Selesnya Sentry** {2}{W} — Creature — Elephant Soldier 3/2
> {5}{G}: Regenerate this creature.

---

### C068
**Hedge Whisperer** {G} — Creature — Elf Druid Detective 0/3
> You may choose not to untap this creature during your untap step.
> {3}{G}, {T}, Collect evidence 4: Target land you control becomes a 5/5 green Plant Boar creature with haste for as long as this creature remains tapped. It's still a land. Activate only as a sorcery. (To collect evidence 4, exile cards with total mana value 4 or greater from your graveyard.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P068a** — for `mill` the engine would bring:
**Sludge Titan** {4}{B/G}{B/G} — Creature — Zombie Giant 6/6
> Trample
> Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

**P068b** — for `mill` the engine would bring:
**World Shaper** {3}{G} — Creature — Merfolk Shaman 3/3
> Whenever this creature attacks, you may mill three cards.
> When this creature dies, return all land cards from your graveyard to the battlefield tapped.

**P068c** — for `graveyard` the engine would bring:
**Vanille, Cheerful l'Cie** {3}{G} — Legendary Creature — Human Cleric 3/2
> When Vanille enters, mill two cards, then return a permanent card from your graveyard to your hand.
> At the beginning of your first main phase, if you both own and control Vanille and a creature named Fang, Fearless l'Cie, you may pay {3}{B}{G}. If you do, exile them, then meld them into Ragnarok, Divine Deliverance.

**P068d** — for `graveyard` the engine would bring:
**Overgrown Arch** {1}{G} — Creature — Plant Wall 0/4
> Defender
> {T}: You gain 1 life.
> {2}, Sacrifice this creature: Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P068e** — for `discard` the engine would bring:
**Sultai Charm** {B}{G}{U} — Instant
> Choose one —
> • Destroy target monocolored creature.
> • Destroy target artifact or enchantment.
> • Draw two cards, then discard a card.

**P068f** — for `discard` the engine would bring:
**Erstwhile Trooper** {1}{B}{G} — Creature — Zombie Soldier 2/2
> Discard a creature card: This creature gets +2/+2 and gains trample until end of turn. Activate only once each turn.

---

### C069
**Axgard Artisan** {1}{R} — Creature — Dwarf Artificer 2/1
> Whenever one or more +1/+1 counters are put on this creature for the first time each turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `counters`, `buff`

**P069a** — for `buff` the engine would bring:
**Hearthcage Giant** {6}{R}{R} — Creature — Giant Warrior 5/5
> When this creature enters, create two 3/1 red Elemental Shaman creature tokens.
> Sacrifice an Elemental: Target Giant creature gets +3/+1 until end of turn.

**P069b** — for `buff` the engine would bring:
**Furor of the Bitten** {R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and attacks each combat if able.

**P069c** — for `counters` the engine would bring:
**Terrapact Intimidator** {1}{R} — Creature — Kavu Scout 2/1
> When this creature enters, target opponent may have you create two Lander tokens. If they don't, put two +1/+1 counters on this creature. (A Lander token is an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

**P069d** — for `counters` the engine would bring:
**Torrent Sculptor // Flamethrower Sonata** {2}{U}{U} — Creature — Merfolk Wizard // Sorcery 2/2
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> When this creature enters, exile an instant or sorcery card from your graveyard. Put a number of +1/+1 counters on this creature equal to half that card's mana value, rounded up. // Discard a card, then draw a card. When you discard an instant or sorcery card this way, Flamethrower Sonata deals damage equal to that card's mana value to target creature or planeswalker you don't control.

---

### C070
**Jhessian Thief** {2}{U} — Creature — Human Rogue 1/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever this creature deals combat damage to a player, draw a card.

The engine says it looks for: `spells`, `evasion-granting`

**P070a** — for `evasion-granting` the engine would bring:
**Snow Devil** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying.
> Enchanted creature has first strike as long as it's blocking and you control a snow land.

**P070b** — for `evasion-granting` the engine would bring:
**Secret Identity** {U} — Instant
> Choose one —
> • Conceal — Until end of turn, target creature you control becomes a Citizen with base power and toughness 1/1 and gains hexproof.
> • Reveal — Until end of turn, target creature you control becomes a Hero with base power and toughness 3/4 and gains flying and vigilance.

**P070c** — for `spells` the engine would bring:
**Void Squall** {4}{U} — Sorcery
> Return target nonland permanent to its owner's hand.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P070d** — for `spells` the engine would bring:
**Liquify** {2}{U} — Instant
> Counter target spell with mana value 3 or less. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.
