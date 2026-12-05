# Pairing audit cycle-006b, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-006b/A2.txt.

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

### C071
**Chance-Met Elves** {2}{G} — Creature — Elf Warrior 3/2
> Whenever you scry, put a +1/+1 counter on this creature. This ability triggers only once each turn.

The engine says it looks for: `scry`

**P071a** — for `scry` the engine would bring:
**Elven Farsight** {G} — Sorcery
> Scry 3, then you may reveal the top card of your library. If a creature card is revealed this way, draw a card.

**P071b** — for `scry` the engine would bring:
**Eager Construct** {2} — Artifact Creature — Construct 2/2
> When this creature enters, each player may scry 1. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

---

### C072
**Pillar Launch** {G} — Instant
> Target creature gets +2/+2 and gains reach until end of turn. Untap it.

The engine says it looks for: `tap-ability`

**P072a** — for `tap-ability` the engine would bring:
**Nightshade Dryad** {1}{G} — Creature — Dryad 1/2
> Deathtouch
> {T}: Add {C}.
> {T}: Add one mana of any color.

**P072b** — for `tap-ability` the engine would bring:
**Tough Cookie** {1}{G} — Artifact Creature — Food Golem 2/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{G}: Until end of turn, target noncreature artifact you control becomes a 4/4 artifact creature.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

---

### C073
**Infested Thrinax** {3}{B}{G} — Creature — Lizard 4/4
> Flash
> When this creature enters, until end of turn, whenever a nontoken creature you control dies, create a number of 1/1 green Saproling creature tokens equal to that creature's power.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P073a** — for `sac-outlet` the engine would bring:
**Call for Blood** {4}{B} — Instant — Arcane
> As an additional cost to cast this spell, sacrifice a creature.
> Target creature gets -X/-X until end of turn, where X is the sacrificed creature's power.

**P073b** — for `sac-outlet` the engine would bring:
**Pitiless Pontiff** {W}{B} — Creature — Vampire Cleric 2/2
> {1}, Sacrifice another creature: This creature gains deathtouch and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P073c** — for `sacrifice` the engine would bring:
**Orzhov Euthanist** {2}{B} — Creature — Human Assassin 2/2
> Haunt (When this creature dies, exile it haunting target creature.)
> When this creature enters or the creature it haunts dies, destroy target creature that was dealt damage this turn.

**P073d** — for `sacrifice` the engine would bring:
**Charisma Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {4}, {T}: Create X 1/1 white Soldier creature tokens, where X is the number of Bobbleheads you control. Activate only as a sorcery.

---

### C074
**Shared Triumph** {1}{W} — Enchantment
> As this enchantment enters, choose a creature type.
> Creatures of the chosen type get +1/+1.

The engine says it looks for: `tribe-any`

**P074a** — for `tribe-any` the engine would bring:
**Aethergeode Miner** {1}{W} — Creature — Dwarf Scout 3/1
> Whenever this creature attacks, you get {E}{E} (two energy counters).
> Pay {E}{E}: Exile this creature, then return it to the battlefield under its owner's control.

**P074b** — for `tribe-any` the engine would bring:
**Alpine Watchdog** {1}{W} — Creature — Dog 2/2
> Vigilance (Attacking doesn't cause this creature to tap.)

---

### C075
**Lord of Atlantis** {U}{U} — Creature — Merfolk 2/2
> Other Merfolk get +1/+1 and have islandwalk. (They can't be blocked as long as defending player controls an Island.)

The engine says it looks for: `tribe-merfolk`

**P075a** — for `tribe-merfolk` the engine would bring:
**Dakra Mystic** {U} — Creature — Merfolk Wizard 1/1
> {U}, {T}: Each player reveals the top card of their library. You may put the revealed cards into their owners' graveyards. If you don't, each player draws a card.

**P075b** — for `tribe-merfolk` the engine would bring:
**Salvager of Secrets** {3}{U}{U} — Creature — Merfolk Wizard 2/2
> When this creature enters, return target instant or sorcery card from your graveyard to your hand.

---

### C076
**Brood Sliver** {4}{G} — Creature — Sliver 3/3
> Whenever a Sliver deals combat damage to a player, its controller may create a 1/1 colorless Sliver creature token.

The engine says it looks for: `tribe-sliver`, `evasion-granting`

**P076a** — for `evasion-granting` the engine would bring:
**Trygon Prime** {2}{G}{U} — Creature — Tyranid 4/4
> Subterranean Assault — Whenever this creature attacks, put a +1/+1 counter on it and a +1/+1 counter on up to one other target attacking creature. That creature can't be blocked this turn.

**P076b** — for `evasion-granting` the engine would bring:
**Favor of the Overbeing** {1}{G/U} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is green, it gets +1/+1 and has vigilance.
> As long as enchanted creature is blue, it gets +1/+1 and has flying.

**P076c** — for `tribe-sliver` the engine would bring:
**Venom Sliver** {1}{G} — Creature — Sliver 1/1
> Sliver creatures you control have deathtouch. (Any amount of damage a creature with deathtouch deals to a creature is enough to destroy it.)

**P076d** — for `tribe-sliver` the engine would bring:
**Littjara Glade-Warden** {3}{G} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> {2}{G}, {T}, Exile a creature card from your graveyard: Put two +1/+1 counters on target creature. Activate only as a sorcery.

---

### C077
**Ruxa, Patient Professor** {2}{G}{G} — Legendary Creature — Bear Druid 4/4
> Whenever Ruxa enters or attacks, return target creature card with no abilities from your graveyard to your hand.
> Creatures you control with no abilities get +1/+1.
> For each creature you control with no abilities, you may have that creature assign its combat damage as though it weren't blocked.

The engine says it looks for: `graveyard`

**P077a** — for `graveyard` the engine would bring:
**Eldrazi Ravager** {5}{C} — Creature — Eldrazi 6/6
> Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)
> Sacrifice two Eldrazi: Return this card from your graveyard to your hand.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P077b** — for `graveyard` the engine would bring:
**Sultai Charm** {B}{G}{U} — Instant
> Choose one —
> • Destroy target monocolored creature.
> • Destroy target artifact or enchantment.
> • Draw two cards, then discard a card.

---

### C078
**Toph, Hardheaded Teacher** {2}{R}{G} — Legendary Creature — Human Warrior Ally 3/4
> When Toph enters, you may discard a card. If you do, return target instant or sorcery card from your graveyard to your hand.
> Whenever you cast a spell, earthbend 1. If that spell is a Lesson, put an additional +1/+1 counter on that land. (Target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)

The engine says it looks for: `spells`, `lessons`

**P078a** — for `lessons` the engine would bring:
**Pest Summoning** {1}{B/G}{B/G} — Sorcery — Lesson
> Create two 1/1 black and green Pest creature tokens with "When this token dies, you gain 1 life."

**P078b** — for `lessons` the engine would bring:
**Containment Breach** {2}{G} — Sorcery — Lesson
> Destroy target artifact or enchantment. If its mana value is 2 or less, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."

**P078c** — for `spells` the engine would bring:
**Invigorate** {2}{G} — Instant
> If you control a Forest, rather than pay this spell's mana cost, you may have an opponent gain 3 life.
> Target creature gets +4/+4 until end of turn.

**P078d** — for `spells` the engine would bring:
**Monstrous Growth** {1}{G} — Sorcery
> Target creature gets +4/+4 until end of turn.

---

### C079
**Giant Fly** {2}{B} — Creature — Insect 2/2
> Flying
> Whenever you sacrifice another permanent, this creature gets +1/+0 until end of turn.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P079a** — for `sacrifice` the engine would bring:
**Old Flitterfang** {4}{B} — Legendary Creature — Rat Faerie 3/4
> Flying
> At the beginning of each end step, if a creature died this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{B}, Sacrifice another creature or artifact: Old Flitterfang gets +2/+2 until end of turn.

**P079b** — for `sacrifice` the engine would bring:
**Null Caller** {3}{B} — Creature — Vampire Shaman 2/4
> {3}{B}, Exile a creature card from your graveyard: Create a tapped 2/2 black Zombie creature token.

**P079c** — for `sac-outlet` the engine would bring:
**Scarland Thrinax** {B}{R}{G} — Creature — Lizard 2/2
> Sacrifice a creature: Put a +1/+1 counter on this creature.

**P079d** — for `sac-outlet` the engine would bring:
**Final Vengeance** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or enchantment.
> Exile target creature.

---

### C080
**Araña, Heart of the Spider** {1}{R}{W} — Legendary Creature — Spider Human Hero 3/3
> Whenever you attack, put a +1/+1 counter on target attacking creature.
> Whenever a modified creature you control deals combat damage to a player, exile the top card of your library. You may play that card this turn. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `fliers`, `equipment`

**P080a** — for `equipment` the engine would bring:
**Murderer's Axe** {4} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip—Discard a card.

**P080b** — for `equipment` the engine would bring:
**Vectis Gloves** {2} — Artifact — Equipment
> Equipped creature gets +2/+0 and has artifact landwalk. (It can't be blocked as long as defending player controls an artifact land.)
> Equip {2}

**P080c** — for `fliers` the engine would bring:
**Firespitter Whelp** {2}{R} — Creature — Dragon 2/2
> Flying
> Whenever you cast a noncreature or Dragon spell, this creature deals 1 damage to each opponent.

**P080d** — for `fliers` the engine would bring:
**Winged Shepherd** {5}{W} — Creature — Angel 3/3
> Flying, vigilance
> Cycling {W} ({W}, Discard this card: Draw a card.)

---

### C081
**Gryff's Boon** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+0 and has flying.
> {3}{W}: Return this card from your graveyard to the battlefield attached to target creature. Activate only as a sorcery.

The engine says it looks for: `discard`, `mill`, `saboteur`

**P081a** — for `saboteur` the engine would bring:
**Brago, King Eternal** {2}{W}{U} — Legendary Creature — Spirit Noble 2/4
> Flying
> Whenever Brago deals combat damage to a player, exile any number of target nonland permanents you control, then return those cards to the battlefield under their owner's control.

**P081b** — for `saboteur` the engine would bring:
**Lightning, Army of One** {1}{R}{W} — Legendary Creature — Human Soldier 3/2
> First strike, trample, lifelink
> Stagger — Whenever Lightning deals combat damage to a player, until your next turn, if a source would deal damage to that player or a permanent that player controls, it deals double that damage instead.

**P081c** — for `discard` the engine would bring:
**Farm // Market** {2}{W} // {2}{U} — Instant // Sorcery
> Destroy target attacking or blocking creature. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Draw two cards, then discard two cards.

**P081d** — for `discard` the engine would bring:
**Elaborate Firecannon** {2} — Artifact
> This artifact doesn't untap during your untap step.
> {4}, {T}: This artifact deals 2 damage to any target.
> At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

**P081e** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P081f** — for `mill` the engine would bring:
**Yathan Roadwatcher** {1}{W}{B}{G} — Creature — Human Scout 3/3
> When this creature enters, if you cast it, mill four cards. When you do, return target creature card with mana value 3 or less from your graveyard to the battlefield.

---

### C082
**Electrostatic Pummeler** {3} — Artifact Creature — Construct 1/1
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}{E}{E}: This creature gets +X/+X until end of turn, where X is its power.

The engine says it looks for: `energy`

**P082a** — for `energy` the engine would bring:
**Servant of the Conduit** {1}{G} — Creature — Elf Druid 2/2
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Add one mana of any color.

**P082b** — for `energy` the engine would bring:
**Aether Herder** {3}{G} — Creature — Elf Artificer Druid 3/3
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

---

### C083
**Drannith Stinger** {1}{R} — Creature — Human Wizard 2/2
> Whenever you cycle another card, this creature deals 1 damage to each opponent.
> Cycling {1} ({1}, Discard this card: Draw a card.)

The engine says it looks for: `cycling`

**P083a** — for `cycling` the engine would bring:
**Raking Claws** {1}{R} — Instant
> Target creature gains double strike until end of turn.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P083b** — for `cycling` the engine would bring:
**Mongoose Lizard** {4}{R}{R} — Creature — Mongoose Lizard 5/6
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, it deals 1 damage to any target.
> Mountaincycling {2} ({2}, Discard this card: Search your library for a Mountain card, reveal it, put it into your hand, then shuffle.)

---

### C084
**Feasting Troll King** {2}{G}{G}{G}{G} — Creature — Troll Noble 7/6
> Vigilance, trample
> When this creature enters, if you cast it from your hand, create three Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Sacrifice three Foods: Return this card from your graveyard to the battlefield. Activate only during your turn.

The engine says it looks for: `discard`, `mill`, `food`

**P084a** — for `food` the engine would bring:
**Spider Food** {2}{G} — Sorcery
> Destroy up to one target artifact, enchantment, or creature with flying. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P084b** — for `food` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

**P084c** — for `discard` the engine would bring:
**Fodder Tosser** {3} — Artifact
> {T}, Discard a card: This artifact deals 2 damage to target player or planeswalker.

**P084d** — for `discard` the engine would bring:
**Suspicious Stowaway // Seafaring Werewolf** {1}{U} — Creature — Human Rogue Werewolf // Creature — Werewolf 1/1
> This creature can't be blocked.
> Whenever this creature deals combat damage to a player, draw a card, then discard a card.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // This creature can't be blocked.
> Whenever this creature deals combat damage to a player, draw a card.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P084e** — for `mill` the engine would bring:
**Six** {2}{G} — Legendary Creature — Treefolk 2/4
> Reach
> Whenever Six attacks, mill three cards. You may put a land card from among them into your hand.
> During your turn, nonland permanent cards in your graveyard have retrace. (You may cast permanent cards from your graveyard by discarding a land card in addition to paying their other costs.)

**P084f** — for `mill` the engine would bring:
**Kraven's Last Hunt** {3}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Mill five cards. When you do, this Saga deals damage equal to the greatest power among creature cards in your graveyard to target creature.
> II — Target creature you control gets +2/+2 until end of turn.
> III — Return target creature card from your graveyard to your hand.

---

### C085
**Essence Feed** {5}{B} — Sorcery
> Target player loses 3 life. You gain 3 life and create three 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

The engine says it looks for: `sacrifice`, `colorless-mana`

**P085a** — for `colorless-mana` the engine would bring:
**Hierophant's Chalice** {3} — Artifact
> When this artifact enters, target opponent loses 1 life and you gain 1 life.
> {T}: Add {C}.

**P085b** — for `colorless-mana` the engine would bring:
**Thought Vessel** {2} — Artifact
> You have no maximum hand size.
> {T}: Add {C}.

**P085c** — for `sacrifice` the engine would bring:
**Lazotep Chancellor** {U}{B} — Creature — Zombie Wizard 1/3
> Whenever you discard a card, you may pay {1}. If you do, amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P085d** — for `sacrifice` the engine would bring:
**Feed the Cauldron** {2}{B} — Instant
> Destroy target creature with mana value 3 or less. If it's your turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C086
**Embalmed Ascendant** {1}{W}{B} — Creature — Zombie 1/2
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this creature enters, create a 2/2 black Zombie creature token.
> Max speed — Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `sacrifice`, `speed`

**P086a** — for `speed` the engine would bring:
**Mutant Surveyor** {2}{B} — Creature — Mutant Scout 2/3
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {2}: This creature gets +1/+1 until end of turn.
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

**P086b** — for `speed` the engine would bring:
**Lightwheel Enhancements** {W} — Enchantment — Aura
> Enchant creature or Vehicle
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Enchanted permanent gets +1/+1 and has vigilance.
> Max speed — You may cast this card from your graveyard.

**P086c** — for `sacrifice` the engine would bring:
**L'Rell, Fierce Visionary** {1}{B}{R} — Legendary Creature — Klingon Warrior 1/4
> At the beginning of combat on your turn, create a 2/1 red Klingon Warrior creature token with haste. Sacrifice it at the beginning of the next end step.
> {2}, Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P086d** — for `sacrifice` the engine would bring:
**Trystan's Command** {4}{B}{G} — Kindred Sorcery — Elf
> Choose two —
> • Create a token that's a copy of target Elf you control.
> • Return one or two target permanent cards from your graveyard to your hand.
> • Destroy target creature or enchantment.
> • Creatures target player controls get +3/+3 until end of turn. Untap them.

---

### C087
**Research Thief** {4}{U} — Artifact Creature — Moonfolk Wizard 3/3
> Flash
> Flying
> Whenever an artifact creature you control deals combat damage to a player, draw a card.

The engine says it looks for: `artifacts`, `has:artifact+creature`

**P087a** — for `artifacts` the engine would bring:
**Necropede** {2} — Artifact Creature — Phyrexian Insect 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, you may put a -1/-1 counter on target creature.

**P087b** — for `artifacts` the engine would bring:
**Virtual Assistant** {1}{U} — Artifact Creature — Illusion Advisor 3/3
> Defender
> Whenever you cast a spell using teamwork, create a 1/1 colorless Robot Hero artifact creature token with flying.

**P087c** — for `has:artifact+creature` the engine would bring:
**Shardless Outlander** {7} — Artifact Creature — Construct Scout 6/5
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P087d** — for `has:artifact+creature` the engine would bring:
**Arcbound Crusher** {4} — Artifact Creature — Juggernaut 0/0
> Trample
> Whenever another artifact enters, put a +1/+1 counter on this creature.
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

---

### C088
**Urborg Panther** {2}{B} — Creature — Nightstalker Cat 2/2
> {B}, Sacrifice this creature: Destroy target creature blocking it.
> Sacrifice a creature named Feral Shadow, a creature named Breathstealer, and this creature: Search your library for a card named Spirit of the Night, put that card onto the battlefield, then shuffle.

The engine says it looks for: `death-trigger`, `tokens`, `card:Feral_Shadow`, `card:Breathstealer`, `card:Spirit_of_the_Night`

**P088a** — for `death-trigger` the engine would bring:
**Lawless Broker** {2}{B} — Creature — Aetherborn Rogue 3/2
> When this creature dies, put a +1/+1 counter on target creature you control.

**P088b** — for `death-trigger` the engine would bring:
**Slaughterhouse Bouncer** {4}{B} — Creature — Ogre Warrior 3/3
> Hellbent — When this creature dies, if you have no cards in hand, target creature gets -3/-3 until end of turn.

**P088c** — for `card:Breathstealer` the engine would bring:
**Breathstealer** {2}{B} — Creature — Nightstalker 2/2
> {B}: This creature gets +1/-1 until end of turn.

**P088e** — for `card:Feral_Shadow` the engine would bring:
**Feral Shadow** {2}{B} — Creature — Nightstalker 2/1
> Flying

---

### C089
**Fiery Conclusion** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Fiery Conclusion deals 5 damage to target creature.

The engine says it looks for: `death-trigger`, `tokens`

**P089a** — for `death-trigger` the engine would bring:
**Clockwork Percussionist** {R} — Artifact Creature — Monkey Toy 1/1
> Haste
> When this creature dies, exile the top card of your library. You may play it until the end of your next turn.

**P089b** — for `death-trigger` the engine would bring:
**Naya Sojourners** {2}{R}{G}{W} — Creature — Elf Shaman 5/3
> When you cycle this card and when this creature dies, you may put a +1/+1 counter on target creature.
> Cycling {2}{G} ({2}{G}, Discard this card: Draw a card.)

**P089c** — for `tokens` the engine would bring:
**Iraxxa, Empress of Mars** {2}{R}{R} — Legendary Creature — Alien Warrior 5/4
> Trample
> Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
> Paradox — Whenever you cast a spell from anywhere other than your hand, create a 2/2 red Alien Warrior creature token.

**P089d** — for `tokens` the engine would bring:
**Warrior's Sword** {3}{R} — Artifact — Equipment
> Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
> Equipped creature gets +3/+2 and is a Warrior in addition to its other types.
> Equip {5} ({5}: Attach to target creature you control. Equip only as a sorcery.)

---

### C090
**Valley Floodcaller** {2}{U} — Creature — Otter Wizard 2/2
> Flash
> You may cast noncreature spells as though they had flash.
> Whenever you cast a noncreature spell, Birds, Frogs, Otters, and Rats you control get +1/+1 until end of turn. Untap them.

The engine says it looks for: `spells`, `tribe-rat`, `tribe-bird|frog|otter|rat`

**P090a** — for `tribe-rat` the engine would bring:
**Lightshell Duo** {3}{U} — Creature — Rat Otter 3/4
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P090b** — for `tribe-rat` the engine would bring:
**Chitinous Graspling** {3}{G/U} — Creature — Shapeshifter 3/4
> Changeling (This card is every creature type.)
> Reach

**P090c** — for `spells` the engine would bring:
**Dazzling Denial** {1}{U} — Instant
> Counter target spell unless its controller pays {2}. If you control a Bird, counter that spell unless its controller pays {4} instead.

**P090d** — for `spells` the engine would bring:
**Quash** {2}{U}{U} — Instant
> Counter target instant or sorcery spell. Search its controller's graveyard, hand, and library for all cards with the same name as that spell and exile them. Then that player shuffles.

**P090e** — for `tribe-bird|frog|otter|rat` the engine would bring:
**Cat-Owl** {3}{W/U} — Creature — Cat Bird 3/3
> Flying
> Whenever this creature attacks, untap target artifact or creature.

**P090f** — for `tribe-bird|frog|otter|rat` the engine would bring:
**Monastery Flock** {2}{U} — Creature — Bird 0/5
> Defender, flying
> Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C091
**Pattern Buffer Preservation** {1}{B} — Sorcery
> Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.
> Beam me up {1}{B} (You may cast this card from your graveyard for {1}{B} if you also return a creature you control to its owner's hand. Then exile this spell.)

The engine says it looks for: `discard`, `mill`, `etb`

**P091a** — for `etb` the engine would bring:
**Starscape Cleric** {1}{B} — Creature — Bat Cleric 2/1
> Offspring {2}{B} (You may pay an additional {2}{B} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> Flying
> This creature can't block.
> Whenever you gain life, each opponent loses 1 life.

**P091b** — for `etb` the engine would bring:
**Skinrender** {2}{B}{B} — Creature — Phyrexian Zombie 3/3
> When this creature enters, put three -1/-1 counters on target creature.

**P091c** — for `discard` the engine would bring:
**Bog Witch** {2}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Add {B}{B}{B}.

**P091d** — for `discard` the engine would bring:
**Gutwrencher Oni** {3}{B}{B} — Creature — Demon Spirit 5/4
> Trample
> At the beginning of your upkeep, discard a card if you don't control an Ogre.

**P091e** — for `mill` the engine would bring:
**Wailing Ghoul** {1}{B} — Creature — Zombie 1/3
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)

**P091f** — for `mill` the engine would bring:
**Cruel Somnophage // Can't Wake Up** {1}{B} // {1}{U} — Creature — Nightmare // Sorcery — Adventure */*
> Cruel Somnophage's power and toughness are each equal to the number of creature cards in all graveyards. // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

---

### C092
**Profane Command** {X}{B}{B} — Sorcery
> Choose two —
> • Target player loses X life.
> • Return target creature card with mana value X or less from your graveyard to the battlefield.
> • Target creature gets -X/-X until end of turn.
> • Up to X target creatures gain fear until end of turn. (They can't be blocked except by artifact creatures and/or black creatures.)

The engine says it looks for: `graveyard`, `saboteur`, `mill`, `discard`

**P092a** — for `saboteur` the engine would bring:
**Krydle of Baldur's Gate** {U}{B} — Legendary Creature — Human Elf Rogue 1/3
> Whenever Krydle deals combat damage to a player, that player loses 1 life and mills a card, then you gain 1 life and scry 1.
> Whenever you attack, you may pay {2}. If you do, target creature can't be blocked this turn.

**P092b** — for `saboteur` the engine would bring:
**Neheb, the Worthy** {1}{B}{R} — Legendary Creature — Minotaur Warrior 2/2
> First strike
> Other Minotaurs you control have first strike.
> As long as you have one or fewer cards in hand, Minotaurs you control get +2/+0.
> Whenever Neheb deals combat damage to a player, each player discards a card.

**P092c** — for `graveyard` the engine would bring:
**Sliversmith** {2} — Artifact Creature — Spellshaper 1/1
> {1}, {T}, Discard a card: Create a 1/1 colorless Sliver artifact creature token named Metallic Sliver.

**P092d** — for `graveyard` the engine would bring:
**Trespasser il-Vec** {2}{B} — Creature — Human Rogue 3/1
> Discard a card: This creature gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)

**P092e** — for `mill` the engine would bring:
**Nyx Weaver** {1}{B}{G} — Enchantment Creature — Spider 2/3
> Reach
> At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B}{G}, Exile this creature: Return target card from your graveyard to your hand.

**P092f** — for `mill` the engine would bring:
**Funeral Rites** {2}{B} — Sorcery
> You draw two cards, lose 2 life, then mill two cards.

---

### C093
**Slinza, the Spiked Stampede** {4}{G} — Legendary Creature — Beast 5/5
> Beast spells you cast cost {2} less to cast.
> Each other Beast creature you control enters with an additional +1/+1 counter on it.
> Whenever Slinza or another creature with power 4 or greater enters, you may pay {1}{R/G}. When you do, Slinza fights target creature you don't control.

The engine says it looks for: `tribe-beast`

**P093a** — for `tribe-beast` the engine would bring:
**Garruk's Packleader** {4}{G} — Creature — Beast 4/4
> Whenever another creature you control with power 3 or greater enters, you may draw a card.

**P093b** — for `tribe-beast` the engine would bring:
**Beasts of Bogardan** {4}{R} — Creature — Beast 3/3
> Protection from red
> This creature gets +1/+1 as long as an opponent controls a nontoken white permanent.

---

### C094
**Scour the Laboratory** {4}{U}{U} — Instant
> Delirium — This spell costs {2} less to cast if there are four or more card types among cards in your graveyard.
> Draw three cards.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P094a** — for `discard` the engine would bring:
**Jackdaw** {1}{U}{R} — Legendary Artifact — Vehicle 4/4
> Whenever Jackdaw deals combat damage to a player, you may discard your hand. If you do, draw a card for each artifact you control.
> Crew 3

**P094b** — for `discard` the engine would bring:
**Research Assistant** {1}{U} — Creature — Human Wizard 1/3
> {3}{U}, {T}: Draw a card, then discard a card.

**P094c** — for `graveyard` the engine would bring:
**Fuss // Bother** {2}{R/W} // {4}{W/U}{W/U} — Instant // Sorcery
> Put a +1/+1 counter on each attacking creature you control. // Create three 1/1 colorless Thopter artifact creature tokens with flying. Surveil 2.

**P094d** — for `graveyard` the engine would bring:
**Rapturous Moment** {4}{U}{R} — Sorcery
> Draw three cards, then discard two cards. Add {U}{U}{R}{R}{R}.

**P094e** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P094f** — for `mill` the engine would bring:
**Sultai Skullkeeper** {1}{U} — Creature — Snake Shaman 2/1
> When this creature enters, mill two cards.

---

### C095
**Lion Vulture** {3}{B} — Creature — Cat Bird 2/2
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> At the beginning of your end step, if an opponent lost life this turn, put a +1/+1 counter on this creature and draw a card. (Damage causes loss of life.)

The engine says it looks for: `saboteur`

**P095a** — for `saboteur` the engine would bring:
**Etched Slith** {1}{B} — Artifact Creature — Phyrexian Slith 1/1
> Menace
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it. When you do, you may remove a counter from another target permanent or opponent.

**P095b** — for `saboteur` the engine would bring:
**Skullsnatcher** {1}{B} — Creature — Rat Ninja 2/1
> Ninjutsu {B} ({B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, exile up to two target cards from that player's graveyard.

---

### C096
**Grim Repriser** {B}{R} — Creature — Zombie Bard 2/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> {B}{R}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if an opponent has been dealt noncombat damage this turn. (If a creature with a finality counter on it would die, exile it instead.)

The engine says it looks for: `spells`, `discard`, `mill`

**P096a** — for `discard` the engine would bring:
**Subira, Tulzidi Caravanner** {2}{R} — Legendary Creature — Human Shaman 2/3
> Haste
> {1}: Another target creature with power 2 or less can't be blocked this turn.
> {1}{R}, {T}, Discard your hand: Until end of turn, whenever a creature you control with power 2 or less deals combat damage to a player, draw a card.

**P096b** — for `discard` the engine would bring:
**Vaultguard Trooper** {4}{R} — Creature — Kavu Soldier 5/5
> At the beginning of your end step, if you control two or more tapped creatures, you may discard your hand. If you do, draw two cards.

**P096c** — for `spells` the engine would bring:
**Profit // Loss** {1}{W} // {2}{B} — Instant // Instant
> Creatures you control get +1/+1 until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.) // Creatures your opponents control get -1/-1 until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P096d** — for `spells` the engine would bring:
**Break Under Pressure** {2}{B} — Instant
> Target opponent sacrifices a creature or planeswalker with the greatest mana value among creatures and planeswalkers they control. You gain 2 life.

**P096e** — for `mill` the engine would bring:
**One Ring to Rule Them All** {2}{B}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — The Ring tempts you, then each player mills cards equal to your Ring-bearer's power.
> II — Destroy all nonlegendary creatures.
> III — Each opponent loses 1 life for each creature card in that player's graveyard.

**P096f** — for `mill` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

---

### C097
**Smuggler's Copter** {2} — Artifact — Vehicle 3/3
> Flying
> Whenever this Vehicle attacks or blocks, you may draw a card. If you do, discard a card.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `graveyard-ability`

**P097a** — for `graveyard-ability` the engine would bring:
**Chamber Sentry** {X} — Artifact Creature — Construct 0/0
> This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.
> {X}, {T}, Remove X +1/+1 counters from this creature: It deals X damage to any target.
> {W}{U}{B}{R}{G}: Return this card from your graveyard to your hand.

**P097b** — for `graveyard-ability` the engine would bring:
**Satyr's Cunning** {R} — Sorcery
> Create a 1/1 red Satyr creature token with "This token can't block."
> Escape—{2}{R}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

---

### C098
**Locked in the Cemetery** {1}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, if there are five or more cards in your graveyard, tap enchanted creature.
> Enchanted creature doesn't untap during its controller's untap step.

The engine says it looks for: `graveyard`, `mill`

**P098a** — for `mill` the engine would bring:
**Muad'Dib, Prophet Foretold** {G}{U}{R} — Legendary Creature — Human Noble Warrior 3/3
> You may look at the top card of your library any time.
> Landfall — Whenever a land you control enters, you may mill a card.
> Delirium — As long as there are four or more card types among cards in your graveyard, you may play the top card of your library.

**P098b** — for `mill` the engine would bring:
**Paradox Shaper // Omit Variables** {1}{U/B} // {U/B} — Creature — Octopus Wizard // Sorcery 1/3
> At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared.
> {2}: Put target card from your graveyard on the bottom of your library. // Mill three cards. (Put the top three cards of your library into your graveyard.)

**P098c** — for `graveyard` the engine would bring:
**Stockman, Mad Fly-entist** {4}{U} — Legendary Creature — Insect Mutant Scientist 3/4
> Flying
> When Stockman enters, draw a card, then discard a card.
> Islandcycling {2} ({2}, Discard this card: Search your library for an Island card, reveal it, put it into your hand, then shuffle.)

**P098d** — for `graveyard` the engine would bring:
**Oath of Jace** {2}{U} — Legendary Enchantment
> When Oath of Jace enters, draw three cards, then discard two cards.
> At the beginning of your upkeep, scry X, where X is the number of planeswalkers you control.

---

### C099
**Iridescent Hornbeetle** {4}{G} — Creature — Insect 3/4
> At the beginning of your end step, create a 1/1 green Insect creature token for each +1/+1 counter you've put on creatures under your control this turn.

The engine says it looks for: `counters`

**P099a** — for `counters` the engine would bring:
**Spike Worker** {2}{G} — Creature — Spike 0/0
> This creature enters with two +1/+1 counters on it.
> {2}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on target creature.

**P099b** — for `counters` the engine would bring:
**Expanded Anatomy** {3} — Sorcery — Lesson
> Put two +1/+1 counters on target creature. It gains vigilance until end of turn.

---

### C100
**Roving Actuator** {3}{R} — Artifact Creature — Robot 3/4
> Void — When this creature enters, if a nonland permanent left the battlefield this turn or a spell was warped this turn, exile up to one target instant or sorcery card with mana value 2 or less from your graveyard. Copy it. You may cast the copy without paying its mana cost.

The engine says it looks for: `spells`, `second-spell`, `sacrifice`

**P100a** — for `sacrifice` the engine would bring:
**Junkyard Genius** {1}{B}{R} — Creature — Human Artificer 2/2
> When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
> {1}{B}{R}, Sacrifice another creature or artifact: Until end of turn, other creatures you control get +1/+0 and gain menace and haste.

**P100b** — for `sacrifice` the engine would bring:
**Mammoth Bellow** {2}{G}{U}{R} — Sorcery
> Create a 5/5 green Elephant creature token.
> Harmonize {5}{G}{U}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

**P100c** — for `spells` the engine would bring:
**Fire of Orthanc** {3}{R} — Sorcery
> Destroy target artifact or land. Creatures without flying can't block this turn.

**P100d** — for `spells` the engine would bring:
**Faithless Salvaging** {1}{R} — Instant
> Discard a card, then draw a card.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P100e** — for `second-spell` the engine would bring:
**Brute Force** {R} — Instant
> Target creature gets +3/+3 until end of turn.

**P100f** — for `second-spell` the engine would bring:
**Rally at the Hornburg** {1}{R} — Sorcery
> Create two 1/1 white Human Soldier creature tokens. Humans you control gain haste until end of turn.

---

### C101
**Rathi Assassin** {2}{B}{B} — Creature — Phyrexian Zombie Mercenary Assassin 2/2
> {1}{B}{B}, {T}: Destroy target tapped nonblack creature.
> {3}, {T}: Search your library for a Mercenary permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.

The engine says it looks for: `has:mercenary+permanent+mv<=3`, `tribe-mercenary`, `tapper`

**P101a** — for `tapper` the engine would bring:
**Rathi Trapper** {1}{B} — Creature — Human Rebel Rogue 1/2
> {B}, {T}: Tap target creature.

**P101b** — for `tapper` the engine would bring:
**Entrancing Lyre** {3} — Artifact
> You may choose not to untap this artifact during your untap step.
> {X}, {T}: Tap target creature with power X or less. It doesn't untap during its controller's untap step for as long as this artifact remains tapped.

**P101c** — for `has:mercenary+permanent+mv<=3` the engine would bring:
**Misshapen Fiend** {1}{B} — Creature — Horror Mercenary 1/1
> Flying

**P101d** — for `has:mercenary+permanent+mv<=3` the engine would bring:
**Kellogg, Dangerous Mind** {1}{B}{R} — Legendary Creature — Human Mercenary 3/2
> First strike, haste
> Whenever Kellogg attacks, create a Treasure token.
> Sacrifice five Treasures: Gain control of target creature for as long as you control Kellogg. Activate only as a sorcery.

**P101e** — for `tribe-mercenary` the engine would bring:
**Vial Smasher, Gleeful Grenadier** {B}{R} — Legendary Creature — Goblin Mercenary 3/2
> Whenever another outlaw you control enters, Vial Smasher deals 1 damage to target opponent. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

**P101f** — for `tribe-mercenary` the engine would bring:
**Ghostly Changeling** {2}{B} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> {1}{B}: This creature gets +1/+1 until end of turn.

---

### C102
**Bereaved Survivor // Dauntless Avenger** {2}{W} — Creature — Human Peasant // Creature — Human Soldier 2/1
> When another creature you control dies, transform this creature. // Whenever this creature attacks, return target creature card with mana value 2 or less from your graveyard to the battlefield tapped and attacking.

The engine says it looks for: `sacrifice`, `has:creature+mv<=2`

**P102a** — for `sacrifice` the engine would bring:
**Call of the Conclave** {G}{W} — Sorcery
> Create a 3/3 green Centaur creature token.

**P102b** — for `sacrifice` the engine would bring:
**Hoofprints of the Stag** {1}{W} — Kindred Enchantment — Elemental
> Whenever you draw a card, you may put a hoofprint counter on this enchantment.
> {2}{W}, Remove four hoofprint counters from this enchantment: Create a 4/4 white Elemental creature token with flying. Activate only during your turn.

**P102c** — for `has:creature+mv<=2` the engine would bring:
**Champion of the Hareish** {W} — Creature — Rabbit Soldier 1/1
> Buddy list (As this creature enters, if any of its creature types isn't on your buddy list, write one of them on your buddy list.)
> Whenever another creature enters the battlefield under your control, put a +1/+1 counter on Champion of the Hareish if one of that creature's creature types is on your buddy list. Otherwise, write one of its creature types on your buddy list.

**P102d** — for `has:creature+mv<=2` the engine would bring:
**Tomik, Orzhov Lawmage** {1}{W} — Legendary Creature — Human Advisor 2/1
> Flying
> Planeswalkers you control have "No more than one creature can attack this planeswalker each combat."
> {T}: Target creature with a +1/+1 counter on it gains flying until end of turn.

---

### C103
**Hidden Stockpile** {W}{B} — Enchantment
> Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
> {1}, Sacrifice a creature: Scry 1.

The engine says it looks for: `death-trigger`, `tokens`

**P103a** — for `death-trigger` the engine would bring:
**Spiteful Squad** {2}{W}{B} — Creature — Human Warlock 0/0
> Deathtouch
> This creature enters with two +1/+1 counters on it.
> When this creature dies, put its counters on target creature you control.

**P103b** — for `death-trigger` the engine would bring:
**Crawling Chorus** {W} — Creature — Phyrexian Horror 1/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

**P103c** — for `tokens` the engine would bring:
**Null Caller** {3}{B} — Creature — Vampire Shaman 2/4
> {3}{B}, Exile a creature card from your graveyard: Create a tapped 2/2 black Zombie creature token.

**P103d** — for `tokens` the engine would bring:
**Cogworker's Puzzleknot** {2} — Artifact
> When this artifact enters, create a 1/1 colorless Servo artifact creature token.
> {1}{W}, Sacrifice this artifact: Create a 1/1 colorless Servo artifact creature token.

---

### C104
**The Fire Crystal** {2}{R}{R} — Legendary Artifact
> Red spells you cast cost {1} less to cast.
> Creatures you control have haste.
> {4}{R}{R}, {T}: Create a token that's a copy of target creature you control. Sacrifice it at the beginning of the next end step.

The engine says it looks for: `etb`

**P104a** — for `etb` the engine would bring:
**Guild Globe** {2} — Artifact
> When this artifact enters, draw a card.
> {2}, {T}, Sacrifice this artifact: Add two mana of different colors.

**P104b** — for `etb` the engine would bring:
**Zealous Conscripts** {4}{R} — Creature — Human Warrior 3/3
> Haste
> When this creature enters, gain control of target permanent until end of turn. Untap that permanent. It gains haste until end of turn.

---

### C105
**Michelangelo, Game Master** {2}{G} — Legendary Creature — Mutant Ninja Turtle 3/3
> Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put a +1/+1 counter on Michelangelo.

The engine says it looks for: `sacrifice`, `food`

**P105a** — for `food` the engine would bring:
**Ignis Scientia** {1}{G}{U} — Legendary Creature — Human Advisor 2/2
> When Ignis Scientia enters, look at the top six cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest on the bottom of your library in a random order.
> I've Come Up with a New Recipe! — {1}{G}{U}, {T}: Exile target card from a graveyard. If a creature card was exiled this way, create a Food token.

**P105b** — for `food` the engine would bring:
**Giant Opportunity** {2}{G} — Sorcery
> You may sacrifice two Foods. If you do, create a 7/7 green Giant creature token. Otherwise, create three Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P105c** — for `sacrifice` the engine would bring:
**Intrepid Trufflesnout // Go Hog Wild** {1}{G} // {1}{G} — Creature — Boar // Instant — Adventure 3/1
> Whenever this creature attacks alone, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.") // Target creature gets +2/+2 until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P105d** — for `sacrifice` the engine would bring:
**Jolene, Plundering Pugilist** {1}{R}{G} — Legendary Creature — Human Mercenary 4/2
> Whenever you attack with one or more creatures with power 4 or greater, create a Treasure token.
> {1}{R}, Sacrifice a Treasure: Jolene deals 1 damage to any target.

---

### C106
**Devoted Crop-Mate** {2}{W} — Creature — Human Warrior 3/2
> You may exert this creature as it attacks. When you do, return target creature card with mana value 2 or less from your graveyard to the battlefield. (An exerted creature won't untap during your next untap step.)

The engine says it looks for: `graveyard`, `has:creature+mv<=2`, `discard`, `mill`

**P106a** — for `has:creature+mv<=2` the engine would bring:
**Edgar, Ancient Bloodlord** {W}{B} — Legendary Creature — Vampire Noble 2/3
> Whenever another creature or planeswalker you control dies, you gain 1 life.
> {2}, Sacrifice another creature or planeswalker: Put a +1/+1 counter on Edgar. He gains menace until end of turn. (He can't be blocked except by two or more creatures.)

**P106b** — for `has:creature+mv<=2` the engine would bring:
**Flutterfox** {1}{W} — Creature — Fox 2/2
> As long as you control an artifact or enchantment, this creature has flying.

**P106c** — for `discard` the engine would bring:
**Pegasus Refuge** {3}{W} — Enchantment
> {2}, Discard a card: Create a 1/1 white Pegasus creature token with flying.

**P106d** — for `discard` the engine would bring:
**U.S.S. Enterprise-C, Time-Tossed** {5} — Legendary Artifact — Spacecraft 6/6
> When U.S.S. Enterprise-C enters or dies, you may discard your hand. If you do, draw a card for each card discarded this way.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 3+.)
> 3+ | Flying

**P106e** — for `graveyard` the engine would bring:
**Mask of Memory** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you may draw two cards. If you do, discard a card.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P106f** — for `graveyard` the engine would bring:
**Esper Sojourners** {W}{U}{B} — Artifact Creature — Vedalken Wizard 2/3
> When you cycle this card and when this creature dies, you may tap or untap target permanent.
> Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)

---

### C107
**Boldwyr Aggressor** {3}{R}{R} — Creature — Giant Warrior 2/5
> Double strike
> Other Giants you control have double strike.

The engine says it looks for: `tribe-giant`

**P107a** — for `tribe-giant` the engine would bring:
**Hired Giant** {3}{R} — Creature — Giant 4/4
> When this creature enters, each other player may search their library for a land card and put that card onto the battlefield. Then each player who searched their library this way shuffles.

**P107b** — for `tribe-giant` the engine would bring:
**Towering Thunderfist** {4}{R} — Creature — Giant Soldier 4/4
> {W}: This creature gains vigilance until end of turn.

---

### C108
**Old-Growth Educator** {2}{B}{G} — Creature — Treefolk Druid 4/4
> Reach, vigilance
> Infusion — When this creature enters, put two +1/+1 counters on it if you gained life this turn.

The engine says it looks for: `lifegain`

**P108a** — for `lifegain` the engine would bring:
**Pull from the Grave** {2}{B} — Sorcery
> Return up to two target creature cards from your graveyard to your hand. You gain 2 life.

**P108b** — for `lifegain` the engine would bring:
**Zero, Incorporeal Sensate** {1}{W/B}{W/B} — Legendary Artifact Creature — Medusan Scientist 2/2
> Lifelink
> When Zero enters, look at target opponent's hand. You may exile a nonland card from it. For as long as that card remains exiled, its owner may play it. A spell cast this way costs {2} more to cast.

---

### C109
**Karn, Scion of Urza** {4} — Legendary Planeswalker — Karn
> +1: Reveal the top two cards of your library. An opponent chooses one of them. Put that card into your hand and exile the other with a silver counter on it.
> −1: Put a card you own with a silver counter on it from exile into your hand.
> −2: Create a 0/0 colorless Construct artifact creature token with "This token gets +1/+1 for each artifact you control."

The engine says it looks for: `artifacts`

**P109a** — for `artifacts` the engine would bring:
**Egon, God of Death // Throne of Death** {2}{B} — Legendary Creature — God // Legendary Artifact 6/6
> Deathtouch
> At the beginning of your upkeep, exile two cards from your graveyard. If you can't, sacrifice Egon and draw a card. // At the beginning of your upkeep, mill a card.
> {2}{B}, {T}, Exile a creature card from your graveyard: Draw a card.

**P109b** — for `artifacts` the engine would bring:
**Brimstone Trebuchet** {2}{R} — Artifact Creature — Wall 1/3
> Defender, reach
> {T}: This creature deals 1 damage to each opponent.
> Whenever a Knight you control enters, untap this creature.

---

### C110
**Niblis of Dusk** {2}{U} — Creature — Spirit 2/1
> Flying
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)

The engine says it looks for: `spells`

**P110a** — for `spells` the engine would bring:
**Fractal Summoning** {X}{G/U}{G/U} — Sorcery — Lesson
> Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it.

**P110b** — for `spells` the engine would bring:
**Sphinx's Revelation** {X}{W}{U}{U} — Instant
> You gain X life and draw X cards.

---

### C111
**Unholy Heat** {R} — Instant
> Unholy Heat deals 2 damage to target creature or planeswalker.
> Delirium — Unholy Heat deals 6 damage instead if there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`

**P111a** — for `mill` the engine would bring:
**Loafing Giant** {4}{R} — Creature — Giant 4/6
> Whenever this creature attacks or blocks, mill a card. If a land card was milled this way, prevent all combat damage this creature would deal this turn.

**P111b** — for `mill` the engine would bring:
**Random Encounter** {4}{R}{R} — Sorcery
> Shuffle your library, then mill four cards. Put each creature card milled this way onto the battlefield. They gain haste. At the beginning of the next end step, return those creatures to their owner's hand.
> Flashback {6}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P111c** — for `graveyard` the engine would bring:
**Inferno Jet** {5}{R} — Sorcery
> Inferno Jet deals 6 damage to target opponent or planeswalker.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P111d** — for `graveyard` the engine would bring:
**Locke, Treasure Hunter** {1}{B}{R} — Legendary Creature — Human Rogue 2/3
> Locke can't be blocked by creatures with greater power.
> Mug — Whenever Locke attacks, each player mills a card. If a land card was milled this way, create a Treasure token. Until end of turn, you may cast a spell from among those cards.

---

### C112
**Psionic Snoop** {2}{U} — Creature — Human Rogue 0/3
> Flash
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

The engine says it looks for: `graveyard-ability`

**P112a** — for `graveyard-ability` the engine would bring:
**Think Twice** {1}{U} — Instant
> Draw a card.
> Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P112b** — for `graveyard-ability` the engine would bring:
**Silent Departure** {U} — Sorcery
> Return target creature to its owner's hand.
> Flashback {4}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C113
**Party Thrasher** {1}{R} — Creature — Lizard Wizard 1/4
> Noncreature spells you cast from exile have convoke. (Each creature you tap while casting a noncreature spell from exile pays for {1} or one mana of that creature's color.)
> At the beginning of your first main phase, you may discard a card. If you do, exile the top two cards of your library, then choose one of them. You may play that card this turn.

The engine says it looks for: `graveyard-ability`, `cast-from-exile`

**P113a** — for `cast-from-exile` the engine would bring:
**Harnesser of Storms** {2}{R} — Creature — Otter Wizard 1/4
> Whenever you cast a noncreature or Otter spell, you may exile the top card of your library. Until end of turn, you may play that card. This ability triggers only once each turn.

**P113b** — for `cast-from-exile` the engine would bring:
**Campus Renovation** {3}{R}{W} — Sorcery
> Return up to one target artifact or enchantment card from your graveyard to the battlefield. Exile the top two cards of your library. Until the end of your next turn, you may play those cards.

**P113c** — for `graveyard-ability` the engine would bring:
**Tome Blast** {1}{R} — Sorcery
> Tome Blast deals 2 damage to any target.
> Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P113d** — for `graveyard-ability` the engine would bring:
**Engulfing Flames** {R} — Instant
> Engulfing Flames deals 1 damage to target creature. It can't be regenerated this turn.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C114
**Liliana's Contract** {3}{B}{B} — Enchantment
> When this enchantment enters, you draw four cards and you lose 4 life.
> At the beginning of your upkeep, if you control four or more Demons with different names, you win the game.

The engine says it looks for: `tribe-demon`

**P114a** — for `tribe-demon` the engine would bring:
**Venomous Changeling** {2}{B} — Creature — Shapeshifter 1/3
> Changeling (This card is every creature type.)
> Deathtouch

**P114b** — for `tribe-demon` the engine would bring:
**Priest of the Blood Rite** {3}{B}{B} — Creature — Human Cleric 2/2
> When this creature enters, create a 5/5 black Demon creature token with flying.
> At the beginning of your upkeep, you lose 2 life.

---

### C115
**Unstable Experiment** {1}{U} — Instant
> Target player draws a card, then up to one target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

The engine says it looks for: `graveyard-ability`

**P115a** — for `graveyard-ability` the engine would bring:
**Curious Cadaver** {2}{U}{B} — Creature — Zombie Detective 3/1
> Flying
> When you sacrifice a Clue, return this card from your graveyard to your hand.

**P115b** — for `graveyard-ability` the engine would bring:
**Canoptek Tomb Sentinel** {4} — Artifact Creature — Insect 4/3
> Vigilance
> Exile Cannon — When this creature enters from a graveyard, exile up to one target nonland permanent.
> Unearth {7} ({7}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C116
**Demonic Ruckus** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has menace and trample.
> When this Aura is put into a graveyard from the battlefield, draw a card.
> Plot {R} (You may pay {R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `saboteur`, `plot`

**P116a** — for `plot` the engine would bring:
**Irascible Wolverine** {2}{R} — Creature — Wolverine 3/2
> When this creature enters, exile the top card of your library. Until end of turn, you may play that card.
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P116b** — for `plot` the engine would bring:
**Highway Robbery** {1}{R} — Sorcery
> You may discard a card or sacrifice a land. If you do, draw two cards.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P116c** — for `saboteur` the engine would bring:
**Rakdos the Defiler** {2}{B}{B}{R}{R} — Legendary Creature — Demon 7/6
> Flying, trample
> Whenever Rakdos attacks, sacrifice half the non-Demon permanents you control, rounded up.
> Whenever Rakdos deals combat damage to a player, that player sacrifices half the non-Demon permanents they control of their choice, rounded up.

**P116d** — for `saboteur` the engine would bring:
**Furnace Scamp** {R} — Creature — Phyrexian Beast 1/1
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, this creature deals 3 damage to that player.

---

### C117
**Ranger's Firebrand** {R} — Sorcery
> Ranger's Firebrand deals 2 damage to any target. The Ring tempts you.

The engine says it looks for: `ring`

**P117a** — for `ring` the engine would bring:
**Bilbo, Retired Burglar** {1}{U}{R} — Legendary Creature — Halfling Rogue 1/3
> When Bilbo enters or leaves the battlefield, the Ring tempts you.
> Whenever Bilbo deals combat damage to a player, create a Treasure token.

**P117b** — for `ring` the engine would bring:
**Relentless Rohirrim** {3}{R} — Creature — Human Knight 4/3
> When this creature enters, the Ring tempts you.

---

### C118
**Dragon's Approach** {2}{R} — Sorcery
> Dragon's Approach deals 3 damage to each opponent. You may exile this spell and four cards named Dragon's Approach from your graveyard. If you do, search your library for a Dragon creature card, put it onto the battlefield, then shuffle.
> A deck can have any number of cards named Dragon's Approach.

The engine says it looks for: `card:Dragon's_Approach`, `tribe-dragon`

(no card in the pool supplies `card:Dragon's_Approach`)

**P118c** — for `tribe-dragon` the engine would bring:
**Akoum Hellkite** {4}{R}{R} — Creature — Dragon 4/4
> Flying
> Landfall — Whenever a land you control enters, this creature deals 1 damage to any target. If that land is a Mountain, this creature deals 2 damage instead.

**P118d** — for `tribe-dragon` the engine would bring:
**Fang Dragon // Forktail Sweep** {5}{R}{R} // {1}{R} — Creature — Dragon // Sorcery — Adventure 6/3
> Flying // Forktail Sweep deals 1 damage to each creature you don't control. (Then exile this card. You may cast the creature later from exile.)

---

### C119
**Chainweb Aracnir** {G} — Creature — Spider 1/2
> Reach
> When this creature enters, it deals damage equal to its power to target creature with flying an opponent controls.
> Escape—{3}{G}{G}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with three +1/+1 counters on it.

The engine says it looks for: `discard`, `mill`

**P119a** — for `mill` the engine would bring:
**Rick Jones, Destined Sidekick** {G} — Legendary Creature — Human Advisor 0/3
> {3}, {T}: Mill four cards. You may put a Hero or enchantment card from among those cards into your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

**P119b** — for `mill` the engine would bring:
**Tyvar, Jubilant Brawler** {1}{B}{G} — Legendary Planeswalker — Tyvar
> You may activate abilities of creatures you control as though those creatures had haste.
> +1: Untap up to one target creature.
> −2: Mill three cards, then you may return a creature card with mana value 2 or less from your graveyard to the battlefield.

**P119c** — for `discard` the engine would bring:
**Nantuko Cultivator** {3}{G} — Creature — Insect Druid 2/2
> When this creature enters, you may discard any number of land cards. Put that many +1/+1 counters on this creature and draw that many cards.

**P119d** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

---

### C120
**Pit Automaton** {2} — Artifact Creature — Construct 0/4
> Defender
> {T}: Add {C}{C}. Spend this mana only to activate abilities.
> {2}, {T}: When you next activate an exhaust ability that isn't a mana ability this turn, copy it. You may choose new targets for the copy.

The engine says it looks for: `activated-ability`

**P120a** — for `activated-ability` the engine would bring:
**Hauntwoods Shrieker** {1}{G}{G} — Creature — Beast Mutant 3/3
> Whenever this creature attacks, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
> {1}{G}: Reveal target face-down permanent. If it's a creature card, you may turn it face up.

**P120b** — for `activated-ability` the engine would bring:
**Blightspeaker** {1}{B} — Creature — Human Rebel Cleric 1/1
> {T}: Target player loses 1 life.
> {4}, {T}: Search your library for a Rebel permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.
