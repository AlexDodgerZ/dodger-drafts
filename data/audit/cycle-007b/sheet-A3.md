# Pairing audit cycle-007b, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-007b/A3.txt.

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
- `counter-giver`: Counters put on this card ("whenever one or more +1/+1 counters are put on this creature"). A creature that only grows itself does not help; `counters` is for cards that want creatures with counters on them.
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
- `noncreature`: Noncreature spells of any kind: instants, sorceries, Auras, Equipment, artifacts (prowess, "whenever you cast a noncreature spell"). A card that says "instant or sorcery" asks for `spells` instead.
- `tribe-x`: creatures of that type (changelings and makers of such tokens count). `has:...`: any card matching every condition. `card:Name`: that card.

## Cards

### C001
**Paragon of Gathering Mists** {3}{U} — Creature — Human Wizard 2/2
> Other blue creatures you control get +1/+1.
> {U}, {T}: Another target blue creature you control gains flying until end of turn.

The engine says it looks for: `has:creature+blue`

**P001a** — for `has:creature+blue` the engine would bring:
**Jace's Archivist** {1}{U}{U} — Creature — Vedalken Wizard 2/2
> {U}, {T}: Each player discards their hand, then draws cards equal to the greatest number of cards a player discarded this way.

**P001b** — for `has:creature+blue` the engine would bring:
**Doc Aurlock, Grizzled Genius** {G}{U} — Legendary Creature — Bear Druid 2/3
> Spells you cast from your graveyard or from exile cost {2} less to cast.
> Plotting cards from your hand costs {2} less.

---

### C002
**Arcbound Condor** {2}{B}{B} — Artifact Creature — Bird 0/0
> Flying
> Modular 3 (This creature enters with three +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)
> Whenever another artifact you control enters, target creature an opponent controls gets -1/-1 until end of turn.

The engine says it looks for: `artifacts`, `has:artifact+creature`

**P002a** — for `artifacts` the engine would bring:
**Honored Heirloom** {3} — Artifact
> {T}: Add one mana of any color.
> {2}, {T}: Exile target card from a graveyard.

**P002b** — for `artifacts` the engine would bring:
**Demonmail Hauberk** {4} — Artifact — Equipment
> Equipped creature gets +4/+2.
> Equip—Sacrifice a creature.

**P002c** — for `has:artifact+creature` the engine would bring:
**Stone Retrieval Unit** {4} — Artifact Creature — Construct 2/3
> When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

**P002d** — for `has:artifact+creature` the engine would bring:
**Ticking Gnomes** {3} — Artifact Creature — Gnome 3/3
> Echo {3} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> Sacrifice this creature: It deals 1 damage to any target.

---

### C003
**Gilgamesh, Master-at-Arms** {4}{R}{R} — Legendary Creature — Human Samurai 6/6
> Whenever Gilgamesh enters or attacks, look at the top six cards of your library. You may put any number of Equipment cards from among them onto the battlefield. Put the rest on the bottom of your library in a random order. When you put one or more Equipment onto the battlefield this way, you may attach one of them to a Samurai you control.

The engine says it looks for: `equipment`, `tribe-samurai`

**P003a** — for `equipment` the engine would bring:
**Prowler's Helm** {2} — Artifact — Equipment
> Equipped creature can't be blocked except by Walls.
> Equip {2}

**P003b** — for `equipment` the engine would bring:
**Ring of Xathrid** {2} — Artifact — Equipment
> {2}: Regenerate equipped creature. (The next time that creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)
> At the beginning of your upkeep, put a +1/+1 counter on equipped creature if it's black.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P003c** — for `tribe-samurai` the engine would bring:
**Changeling Wayfinder** {3} — Creature — Shapeshifter 1/2
> Changeling (This card is every creature type.)
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P003d** — for `tribe-samurai` the engine would bring:
**Raiyuu, Storm's Edge** {2}{R}{W} — Legendary Creature — Human Samurai 3/3
> First strike
> Whenever a Samurai or Warrior you control attacks alone, untap it. If it's the first combat phase of the turn, there is an additional combat phase after this phase.

---

### C004
**Pain Seer** {1}{B} — Creature — Human Wizard 2/2
> Inspired — Whenever this creature becomes untapped, reveal the top card of your library and put that card into your hand. You lose life equal to that card's mana value.

The engine says it looks for: `untap`

**P004a** — for `untap` the engine would bring:
**Sword of the Paruns** {4} — Artifact — Equipment
> As long as equipped creature is tapped, tapped creatures you control get +2/+0.
> As long as equipped creature is untapped, untapped creatures you control get +0/+2.
> {3}: You may tap or untap equipped creature.
> Equip {3}

**P004b** — for `untap` the engine would bring:
**Tyvar, Jubilant Brawler** {1}{B}{G} — Legendary Planeswalker — Tyvar
> You may activate abilities of creatures you control as though those creatures had haste.
> +1: Untap up to one target creature.
> −2: Mill three cards, then you may return a creature card with mana value 2 or less from your graveyard to the battlefield.

---

### C005
**Sun-Crested Pterodon** {4}{W} — Creature — Dinosaur 2/5
> Flying
> This creature has vigilance as long as you control another Dinosaur.

The engine says it looks for: `tribe-dinosaur`

**P005a** — for `tribe-dinosaur` the engine would bring:
**Imposing Vantasaur** {5}{W} — Creature — Dinosaur 3/6
> Vigilance
> Cycling {1} ({1}, Discard this card: Draw a card.)

**P005b** — for `tribe-dinosaur` the engine would bring:
**Steadfast Armasaur** {3}{W} — Creature — Dinosaur 2/3
> Vigilance
> {1}{W}, {T}: This creature deals damage equal to its toughness to target creature blocking or blocked by it.

---

### C006
**Bullseye, Death Dealer** {2}{B/R} — Legendary Creature — Human Assassin Villain 2/3
> When Bullseye enters, you may sacrifice an artifact or discard a nonland card. When you do, Bullseye deals 2 damage to any target.
> {3}, {T}, Sacrifice an artifact or discard a nonland card: Bullseye deals 2 damage to any target.

The engine says it looks for: `artifacts`, `sacrifice`, `graveyard-ability`

**P006a** — for `graveyard-ability` the engine would bring:
**Uchbenbak, the Great Mistake** {3}{U}{B} — Legendary Creature — Skeleton Horror 6/4
> Vigilance, menace
> Descend 8 — {4}{U}{B}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if there are eight or more permanent cards in your graveyard and only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

**P006b** — for `graveyard-ability` the engine would bring:
**Their Number Is Legion** {X}{B}{B}{B}{B} — Sorcery
> Create X tapped 2/2 black Necron Warrior artifact creature tokens, then you gain life equal to the number of artifacts you control. Exile Their Number Is Legion.
> You may cast this card from your graveyard.

**P006c** — for `artifacts` the engine would bring:
**Sigil of Valor** {2} — Artifact — Equipment
> Whenever equipped creature attacks alone, it gets +1/+1 until end of turn for each other creature you control.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P006d** — for `artifacts` the engine would bring:
**Briber's Purse** {X} — Artifact
> This artifact enters with X gem counters on it.
> {1}, {T}, Remove a gem counter from this artifact: Target creature can't attack or block this turn.

**P006e** — for `sacrifice` the engine would bring:
**Deathspore Thallid** {1}{B} — Creature — Zombie Fungus 1/1
> At the beginning of your upkeep, put a spore counter on this creature.
> Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
> Sacrifice a Saproling: Target creature gets -1/-1 until end of turn.

**P006f** — for `sacrifice` the engine would bring:
**Join the Maestros** {4}{B} — Sorcery
> Casualty 2 (As you cast this spell, you may sacrifice a creature with power 2 or greater. When you do, copy this spell.)
> Create a 4/3 black Ogre Warrior creature token.

---

### C007
**Gas Guzzler** {B} — Creature — Vampire Rogue 2/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> This creature enters tapped.
> Max speed — {B}, Sacrifice another creature or Vehicle: Draw a card.

The engine says it looks for: `speed`, `death-trigger`, `tokens`

**P007a** — for `tokens` the engine would bring:
**The Duras Sisters** {B/R}{B/R} — Legendary Creature — Klingon Warrior 3/2
> When The Duras Sisters die, create a 2/1 red Klingon Warrior creature token with haste.

**P007b** — for `tokens` the engine would bring:
**Open the Graves** {3}{B}{B} — Enchantment
> Whenever a nontoken creature you control dies, create a 2/2 black Zombie creature token.

**P007c** — for `death-trigger` the engine would bring:
**Koma's Faithful** {2}{B} — Creature — Elf Cleric 3/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature dies, each player mills three cards. (They each put the top three cards of their library into their graveyard.)

**P007d** — for `death-trigger` the engine would bring:
**Nevinyrral, Urborg Tyrant** {3}{W}{U}{B} — Legendary Creature — Zombie Wizard 3/6
> Hexproof from artifacts, creatures, and enchantments
> When Nevinyrral enters, create a tapped 2/2 black Zombie creature token for each creature that died this turn.
> When Nevinyrral dies, you may pay {1}. When you do, destroy all artifacts, creatures, and enchantments.

**P007e** — for `speed` the engine would bring:
**Gastal Thrillseeker** {B}{R} — Creature — Lizard Berserker 2/3
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this creature enters, it deals 1 damage to target opponent and you gain 1 life.
> Max speed — This creature has deathtouch and haste.

**P007f** — for `speed` the engine would bring:
**Momentum Breaker** {1}{B} — Enchantment
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this enchantment enters, each opponent sacrifices a creature or Vehicle of their choice. Each opponent who can't discards a card.
> {2}, Sacrifice this enchantment: You gain life equal to your speed.

---

### C008
**Omarthis, Ghostfire Initiate** {X}{X} — Legendary Creature — Spirit Snake 0/0
> Omarthis enters with X +1/+1 counters on it.
> Whenever you put one or more +1/+1 counters on another colorless creature, you may put a +1/+1 counter on Omarthis.
> When Omarthis dies, manifest a number of cards from the top of your library equal to the number of counters on it.

The engine says it looks for: `sac-outlet`, `colorless`

**P008a** — for `colorless` the engine would bring:
**Fleetwheel Cruiser** {4} — Artifact — Vehicle 5/3
> Trample, haste
> When this Vehicle enters, it becomes an artifact creature until end of turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P008b** — for `colorless` the engine would bring:
**Rampaging Monument** {4} — Artifact Creature — Cleric 0/0
> Trample
> This creature enters with three +1/+1 counters on it.
> Whenever you cast a multicolored spell, put a +1/+1 counter on this creature.

**P008c** — for `sac-outlet` the engine would bring:
**Whisper, Blood Liturgist** {3}{B} — Legendary Creature — Human Cleric 2/2
> {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield.

**P008d** — for `sac-outlet` the engine would bring:
**Final Vengeance** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or enchantment.
> Exile target creature.

---

### C009
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

The engine says it looks for: `graveyard`, `tokens`, `card:God-Pharaoh's_Gift`, `sac-outlet`

**P009a** — for `tokens` the engine would bring:
**Atlantis Attacks** {5}{U}{U} — Sorcery
> Teamwork 4 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 4 or more.)
> Choose one. If this spell was cast using teamwork, choose both instead.
> • Target player creates a 6/5 blue Leviathan creature token with hexproof.
> • Return one or two target nonland permanents to their owners' hands.

**P009b** — for `tokens` the engine would bring:
**Artistic Process** {3}{R}{R} — Sorcery
> Choose one —
> • Artistic Process deals 6 damage to target creature.
> • Artistic Process deals 2 damage to each creature you don't control.
> • Create a 3/3 blue and red Elemental creature token with flying. It gains haste until end of turn.

**P009c** — for `sac-outlet` the engine would bring:
**Starved Rusalka** {G} — Creature — Spirit 1/1
> {G}, Sacrifice a creature: You gain 1 life.

**P009d** — for `sac-outlet` the engine would bring:
**Phyrexian Broodlings** {1}{B}{B} — Creature — Phyrexian Minion 2/2
> {1}, Sacrifice a creature: Put a +1/+1 counter on this creature.

**P009e** — for `graveyard` the engine would bring:
**Tamiyo, Collector of Tales** {2}{G}{U} — Legendary Planeswalker — Tamiyo
> Spells and abilities your opponents control can't cause you to discard cards or sacrifice permanents.
> +1: Choose a nonland card name, then reveal the top four cards of your library. Put all cards with the chosen name from among them into your hand and the rest into your graveyard.
> −3: Return target card from your graveyard to your hand.

**P009f** — for `graveyard` the engine would bring:
**Fiery Encore** {4}{R} — Sorcery
> Discard a card, then draw a card. When you discard a nonland card this way, Fiery Encore deals damage equal to that card's mana value to target creature or planeswalker.
> Storm (When you cast this spell, copy it for each spell cast before it this turn.)

---

### C010
**All Will Be One** {3}{R}{R} — Enchantment
> Whenever you put one or more counters on a permanent or player, this enchantment deals that much damage to target opponent, creature an opponent controls, or planeswalker an opponent controls.

The engine says it looks for: `counters`, `enchantments`, `proliferate`, `poison`

**P010a** — for `counters` the engine would bring:
**Patchwork Automaton** {2} — Artifact Creature — Construct 1/1
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> Whenever you cast an artifact spell, put a +1/+1 counter on this creature.

**P010b** — for `counters` the engine would bring:
**Erdwal Ripper** {1}{R}{R} — Creature — Vampire 2/1
> Haste
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

**P010c** — for `enchantments` the engine would bring:
**Crusher Zendikon** {2}{R} — Enchantment — Aura
> Enchant land
> Enchanted land is a 4/2 red Beast creature with trample. It's still a land.
> When enchanted land dies, return that card to its owner's hand.

**P010d** — for `enchantments` the engine would bring:
**Magma Vein** {2}{R} — Enchantment
> {R}, Sacrifice a land: This enchantment deals 1 damage to each creature without flying.

**P010e** — for `proliferate` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P010f** — for `proliferate` the engine would bring:
**Glistening Sphere** {3} — Artifact
> This artifact enters tapped.
> When this artifact enters, proliferate.
> {T}: Add one mana of any color.
> Corrupted — {T}: Add three mana of any one color. Activate only if an opponent has three or more poison counters.

---

### C011
**Archfiend of Ifnir** {3}{B}{B} — Creature — Demon 5/4
> Flying
> Whenever you cycle or discard another card, put a -1/-1 counter on each creature your opponents control.
> Cycling {2} ({2}, Discard this card: Draw a card.)

The engine says it looks for: `discard`, `cycling`

**P011a** — for `cycling` the engine would bring:
**Scion of Darkness** {5}{B}{B}{B} — Creature — Avatar 6/6
> Trample
> Whenever this creature deals combat damage to a player, you may put target creature card from that player's graveyard onto the battlefield under your control.
> Cycling {3} ({3}, Discard this card: Draw a card.)

**P011b** — for `cycling` the engine would bring:
**Zagoth Crystal** {3} — Artifact
> {T}: Add {B}, {G}, or {U}.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P011c** — for `discard` the engine would bring:
**Toluz, Clever Conductor** {W/U}{U}{U/B} — Legendary Creature — Human Rogue 3/1
> When Toluz enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you discard one or more cards, exile them from your graveyard.
> When Toluz dies, put the cards exiled with it into their owner's hand.

**P011d** — for `discard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

---

### C012
**Sage of the Unknowable** {1}{U} — Creature — Human Wizard 0/4
> {T}: Add {C}. Spend this mana only to cast a colorless spell or to activate an ability.

The engine says it looks for: `colorless`, `mana-sink`

**P012a** — for `mana-sink` the engine would bring:
**Deserter's Quarters** {2} — Artifact
> You may choose not to untap this artifact during your untap step.
> {6}, {T}: Tap target creature. It doesn't untap during its controller's untap step for as long as this artifact remains tapped.

**P012b** — for `mana-sink` the engine would bring:
**Pteramander** {U} — Creature — Salamander Drake 1/1
> Flying
> {7}{U}: Adapt 4. This ability costs {1} less to activate for each instant and sorcery card in your graveyard. (If this creature has no +1/+1 counters on it, put four +1/+1 counters on it.)

**P012c** — for `colorless` the engine would bring:
**Chrome Cat** {3} — Artifact Creature — Cat 3/2
> When this creature enters, scry 1.

**P012d** — for `colorless` the engine would bring:
**Eager Construct** {2} — Artifact Creature — Construct 2/2
> When this creature enters, each player may scry 1. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

---

### C013
**Raid Bombardment** {2}{R} — Enchantment
> Whenever a creature you control with power 2 or less attacks, this enchantment deals 1 damage to the player or planeswalker that creature is attacking.

The engine says it looks for: `has:creature+pow<=2`, `tokens`

**P013a** — for `tokens` the engine would bring:
**Flamewright** {R}{W} — Creature — Human Artificer 1/1
> {1}, {T}: Create a 1/1 colorless Construct artifact creature token with defender.
> {T}, Sacrifice a creature with defender: This creature deals 1 damage to any target.

**P013b** — for `tokens` the engine would bring:
**Dinosaurs on a Spaceship** {4}{R}{W} — Creature — Dinosaur 7/7
> Vigilance, trample
> Other Dinosaurs you control get +1/+1 and have vigilance and trample.
> Suspend 4—{3}{R}{W}
> Whenever a time counter is removed from this card while it's exiled, create a 2/2 red and white Dinosaur creature token with flying and haste.

**P013c** — for `has:creature+pow<=2` the engine would bring:
**Grotag Bug-Catcher** {1}{R} — Creature — Goblin Warrior 1/2
> Trample
> Whenever this creature attacks, it gets +1/+0 until end of turn for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

**P013d** — for `has:creature+pow<=2` the engine would bring:
**Cloudshredder Sliver** {R}{W} — Creature — Sliver 1/1
> Sliver creatures you control have flying and haste.

---

### C014
**Nesting Bot** {W} — Artifact Creature — Robot 1/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this creature dies, create a 1/1 colorless Servo artifact creature token.
> Max speed — This creature gets +1/+0.

The engine says it looks for: `sac-outlet`, `speed`

**P014a** — for `speed` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P014b** — for `speed` the engine would bring:
**Swiftwing Assailant** {3}{W} — Creature — Bird Warrior 3/3
> Flying
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — This creature gets +0/+1 and has vigilance.

**P014c** — for `sac-outlet` the engine would bring:
**Extricator of Sin // Extricator of Flesh** {2}{W} — Creature — Human Cleric // Creature — Eldrazi Horror 0/3
> When this creature enters, you may sacrifice another permanent. If you do, create a 3/2 colorless Eldrazi Horror creature token.
> Delirium — At the beginning of your upkeep, if there are four or more card types among cards in your graveyard, transform this creature. // Eldrazi you control have vigilance.
> {2}, {T}, Sacrifice a non-Eldrazi creature: Create a 3/2 colorless Eldrazi Horror creature token.

**P014d** — for `sac-outlet` the engine would bring:
**Butcher of the Horde** {1}{R}{W}{B} — Creature — Demon 5/4
> Flying
> Sacrifice another creature: This creature gains your choice of vigilance, lifelink, or haste until end of turn.

---

### C015
**Aven Initiate** {3}{U} — Creature — Bird Warrior 3/2
> Flying
> Embalm {6}{U} ({6}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Bird Warrior with no mana cost. Embalm only as a sorcery.)

The engine says it looks for: `discard`, `mill`

**P015a** — for `mill` the engine would bring:
**Inverted Iceberg // Iceberg Titan** {1}{U} — Artifact // Artifact Creature — Golem
> When this artifact enters, mill a card, then draw a card. (To mill a card, put the top card of your library into your graveyard.)
> Craft with artifact {4}{U}{U} ({4}{U}{U}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Whenever this creature attacks, you may tap or untap target artifact or creature.

**P015b** — for `mill` the engine would bring:
**Thranduil, Sindarin Liege // Silvan Rally** {2}{G/U}{G/U} // {1}{G/U}{G/U} — Legendary Creature — Elf Noble // Sorcery — Adventure 2/3
> Other Elves you control get +1/+1.
> Landfall — Whenever a land you control enters, create a 1/1 green Elf creature token. // Mill four cards, then put up to two land cards from among them into your hand. (Then exile this card. You may cast the creature later from exile.)

**P015c** — for `discard` the engine would bring:
**Furtive Analyst** {2}{U} — Creature — Human Wizard 1/4
> Vigilance
> {2}, {T}: Draw a card, then discard a card.

**P015d** — for `discard` the engine would bring:
**Erratic Visionary** {1}{U} — Creature — Human Wizard 1/3
> {1}{U}, {T}: Draw a card, then discard a card.

---

### C016
**Snow Devil** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying.
> Enchanted creature has first strike as long as it's blocking and you control a snow land.

The engine says it looks for: `saboteur`, `has:land+snow`

**P016a** — for `saboteur` the engine would bring:
**Blizzard Specter** {2}{U}{B} — Snow Creature — Specter 2/3
> Flying
> Whenever this creature deals combat damage to a player, choose one —
> • That player returns a permanent they control to its owner's hand.
> • That player discards a card.

**P016b** — for `saboteur` the engine would bring:
**Skyship Plunderer** {1}{U} — Creature — Human Pirate 2/1
> Flying
> Whenever this creature deals combat damage to a player, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

(no card in the pool supplies `has:land+snow`)

---

### C017
**Thranduil, the Elvenking** {2}{B}{G}{U} — Legendary Creature — Elf Noble 5/6
> Thranduil has all activated abilities of all Elf cards in your graveyard.
> Whenever another legendary Elf you control enters, draw two cards, then discard a card.

The engine says it looks for: `tribe-elf`, `discard`, `mill`

**P017a** — for `mill` the engine would bring:
**Moldgraf Millipede** {4}{G} — Creature — Insect Horror 2/2
> When this creature enters, mill three cards, then put a +1/+1 counter on this creature for each creature card in your graveyard. (To mill three cards, put the top three cards of your library into your graveyard.)

**P017b** — for `mill` the engine would bring:
**Thassa's Bounty** {5}{U} — Sorcery
> Draw three cards. Target player mills three cards.

**P017c** — for `tribe-elf` the engine would bring:
**Elven Riders** {3}{G}{G} — Creature — Elf 3/3
> This creature can't be blocked except by Walls and/or creatures with flying.

**P017d** — for `tribe-elf` the engine would bring:
**Skyrider Patrol** {2}{G}{U} — Creature — Elf Scout 2/3
> Flying
> At the beginning of combat on your turn, you may pay {G}{U}. When you do, put a +1/+1 counter on another target creature you control, and that creature gains flying until end of turn.

**P017e** — for `discard` the engine would bring:
**Liliana, Waker of the Dead** {2}{B}{B} — Legendary Planeswalker — Liliana
> +1: Each player discards a card. Each opponent who can't loses 3 life.
> −3: Target creature gets -X/-X until end of turn, where X is the number of cards in your graveyard.
> −7: You get an emblem with "At the beginning of combat on your turn, put target creature card from a graveyard onto the battlefield under your control. It gains haste."

**P017f** — for `discard` the engine would bring:
**Pirate Hat** {1}{U} — Artifact — Equipment
> Equipped creature gets +1/+1 and has "Whenever this creature attacks, draw a card, then discard a card."
> Equip Pirate {1}
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C018
**Herald of the Forgotten** {6}{W}{W} — Creature — Cat Beast 6/6
> Flying
> When this creature enters, if you cast it, return any number of target permanent cards with cycling abilities from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `cycling`

**P018a** — for `cycling` the engine would bring:
**Wreck Remover** {4} — Artifact Creature — Construct 3/4
> Whenever this creature enters or attacks, exile up to one target card from a graveyard. You gain 1 life.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P018b** — for `cycling` the engine would bring:
**Shepherding Spirits** {4}{W}{W} — Creature — Spirit 4/5
> Flying
> Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

**P018c** — for `graveyard` the engine would bring:
**Ceremonial Knife** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature deals combat damage, create a Blood token." (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P018d** — for `graveyard` the engine would bring:
**Borrowed Knowledge** {2}{R}{W} — Sorcery
> Choose one —
> • Discard your hand, then draw cards equal to the number of cards in target opponent's hand.
> • Discard your hand, then draw cards equal to the number of cards discarded this way.

---

### C019
**Reanimate** {B} — Sorcery
> Put target creature card from a graveyard onto the battlefield under your control. You lose life equal to that card's mana value.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P019a** — for `discard` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

**P019b** — for `discard` the engine would bring:
**Iron-Shield Elf** {1}{B} — Creature — Elf Warrior 3/1
> Discard a card: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

**P019c** — for `mill` the engine would bring:
**Deal Gone Bad** {3}{B} — Instant
> Target creature gets -3/-3 until end of turn. Target player mills three cards. (They put the top three cards of their library into their graveyard.)

**P019d** — for `mill` the engine would bring:
**Mindwrack Harpy** {3}{B} — Enchantment Creature — Harpy 3/2
> Flying
> At the beginning of combat on your turn, each player mills three cards.

**P019e** — for `graveyard` the engine would bring:
**Bag of Holding** {1} — Artifact
> Whenever you discard a card, exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {4}, {T}, Sacrifice this artifact: Return all cards exiled with this artifact to their owner's hand.

**P019f** — for `graveyard` the engine would bring:
**Scorpion, Seething Striker** {3}{B} — Legendary Creature — Scorpion Human Villain 3/3
> Deathtouch
> At the beginning of your end step, if a creature died this turn, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

---

### C020
**Linessa, Zephyr Mage** {3}{U} — Legendary Creature — Human Wizard 3/3
> {X}{U}{U}, {T}: Return target creature with mana value X to its owner's hand.
> Grandeur — Discard another card named Linessa, Zephyr Mage: Target player returns a creature they control to its owner's hand, then repeats this process for an artifact, an enchantment, and a land.

The engine says it looks for: `card:Linessa,_Zephyr_Mage`, `mana-sink`

**P020a** — for `mana-sink` the engine would bring:
**Skittering Crustacean** {2}{U} — Creature — Crab 2/3
> {6}{U}: Monstrosity 4. (If this creature isn't monstrous, put four +1/+1 counters on it and it becomes monstrous.)
> As long as this creature is monstrous, it has hexproof. (It can't be the target of spells or abilities your opponents control.)

**P020b** — for `mana-sink` the engine would bring:
**Ojutai Monument** {3} — Artifact
> {T}: Add {W} or {U}.
> {4}{W}{U}: This artifact becomes a 4/4 white and blue Dragon artifact creature with flying until end of turn.

(no card in the pool supplies `card:Linessa,_Zephyr_Mage`)

---

### C121
**Organ Hoarder** {3}{U} — Creature — Zombie 3/2
> When this creature enters, look at the top three cards of your library, then put one of them into your hand and the rest into your graveyard.

The engine says it looks for: `graveyard-ability`

**P121a** — for `graveyard-ability` the engine would bring:
**Dragon Wings** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying.
> Cycling {1}{U} ({1}{U}, Discard this card: Draw a card.)
> When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

**P121b** — for `graveyard-ability` the engine would bring:
**Symbiote Spider-Man** {2}{U/B} — Legendary Creature — Symbiote Spider Hero 2/4
> Whenever this creature deals combat damage to a player, look at that many cards from the top of your library. Put one of them into your hand and the rest into your graveyard.
> Find New Host — {2}{U/B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature you control. It gains this card's other abilities. Activate only as a sorcery.

---

### C122
**The War Doctor** {2}{R}{W} — Legendary Creature — Time Lord Doctor 3/5
> Whenever one or more other permanents phase out and whenever one or more other cards are put into exile from anywhere, put a time counter on The War Doctor.
> Whenever The War Doctor attacks, it deals damage equal to the number of time counters on it to any target. If a creature dealt damage this way would die this turn, exile it instead.

The engine says it looks for: `opp-exile`

**P122a** — for `opp-exile` the engine would bring:
**Conclave Tribunal** {3}{W} — Enchantment
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.

**P122b** — for `opp-exile` the engine would bring:
**Ironwright's Cleansing** {2}{W} — Sorcery
> Exile target artifact or enchantment.

---

### C123
**Renegade Krasis** {1}{G}{G} — Creature — Beast Mutant 3/2
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
> Whenever this creature evolves, put a +1/+1 counter on each other creature you control with a +1/+1 counter on it.

The engine says it looks for: `counters`

**P123a** — for `counters` the engine would bring:
**Battlefront Krushok** {4}{G} — Creature — Beast 3/4
> This creature can't be blocked by more than one creature.
> Each creature you control with a +1/+1 counter on it can't be blocked by more than one creature.

**P123b** — for `counters` the engine would bring:
**Foggy Swamp Vinebender** {3}{G} — Creature — Human Plant Ally 4/3
> This creature can't be blocked by creatures with power 2 or less.
> Waterbend {5}: Put a +1/+1 counter on this creature. Activate only during your turn. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

---

### C124
**Pirate Hat** {1}{U} — Artifact — Equipment
> Equipped creature gets +1/+1 and has "Whenever this creature attacks, draw a card, then discard a card."
> Equip Pirate {1}
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `tribe-pirate`, `graveyard-ability`

**P124a** — for `tribe-pirate` the engine would bring:
**Storm Fleet Spy** {2}{U} — Creature — Human Pirate 2/2
> Raid — When this creature enters, if you attacked this turn, draw a card.

**P124b** — for `tribe-pirate` the engine would bring:
**Rishadan Airship** {2}{U} — Creature — Human Pirate 3/1
> Flying
> This creature can block only creatures with flying.

**P124c** — for `graveyard-ability` the engine would bring:
**Smoke Shroud** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has flying.
> When a Ninja you control enters, you may return this card from your graveyard to the battlefield attached to that creature.

**P124d** — for `graveyard-ability` the engine would bring:
**Dematerialize** {3}{U} — Sorcery
> Return target permanent to its owner's hand.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C125
**Immortal Phoenix** {4}{R}{R} — Creature — Phoenix 5/3
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> When this creature dies, return it to its owner's hand.

The engine says it looks for: `sac-outlet`

**P125a** — for `sac-outlet` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P125b** — for `sac-outlet` the engine would bring:
**Mask of Immolation** {1}{R} — Artifact — Equipment
> When this Equipment enters, create a 1/1 red Elemental creature token, then attach this Equipment to it.
> Equipped creature has "Sacrifice this creature: It deals 1 damage to any target."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C126
**Justice, Vance Astrovik** {2}{U} — Legendary Creature — Mutant Hero 2/2
> Flying
> When Justice enters, return up to one target nonland, nontoken permanent to its owner's hand.
> Whenever another nonland permanent you control is returned to its owner's hand, put a +1/+1 counter on Justice.

The engine says it looks for: `bounce`, `etb`

**P126a** — for `bounce` the engine would bring:
**Eject** {3}{U} — Instant
> This spell can't be countered.
> Return target nonland permanent to its owner's hand.
> Draw a card.

**P126b** — for `bounce` the engine would bring:
**Colossal Skyturtle** {4}{G}{G}{U} — Enchantment Creature — Turtle 6/5
> Flying, ward {2}
> Channel — {2}{G}, Discard this card: Return target card from your graveyard to your hand.
> Channel — {1}{U}, Discard this card: Return target creature to its owner's hand.

**P126c** — for `etb` the engine would bring:
**Silver Surfer, Galactus's Herald** {5} — Legendary Creature — Alien Hero 4/5
> Flying
> When Silver Surfer enters, you may search your library for a card named Galactus, Devourer of Worlds, reveal it, put it into your hand, then shuffle.
> Whenever Silver Surfer deals combat damage to a player, until the end of your next turn, target creature attacks that player each combat if able.

**P126d** — for `etb` the engine would bring:
**Shattered Seraph** {4}{W}{U}{B} — Creature — Angel Rogue 4/4
> Flying
> When this creature enters, you gain 3 life.
> {2}, Exile this card from your hand: Target land gains "{T}: Add {W}, {U}, or {B}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

---

### C127
**Azorius Aethermage** {1}{W}{U} — Creature — Human Wizard 1/1
> Whenever a permanent is returned to your hand, you may pay {1}. If you do, draw a card.

The engine says it looks for: `etb`, `bounce`

**P127a** — for `bounce` the engine would bring:
**Petrahydrox** {3}{U/R} — Creature — Weird 3/3
> ({U/R} can be paid with either {U} or {R}.)
> When this creature becomes the target of a spell or ability, return this creature to its owner's hand.

**P127b** — for `bounce` the engine would bring:
**Quicksilver Geyser** {4}{U} — Instant
> Return up to two target nonland permanents to their owners' hands.

**P127c** — for `etb` the engine would bring:
**Giant-Sized Flying Ant** {3}{U} — Creature — Insect 3/2
> Flash
> Flying
> When this creature enters, choose one —
> • Tap target nonland permanent.
> • Untap target nonland permanent.

**P127d** — for `etb` the engine would bring:
**Toucan-Puffin** {2}{W} — Creature — Bird 2/2
> Flying
> When this creature enters, target creature you control gets +2/+0 until end of turn.

---

### C128
**Joven and Chandler** {2}{R}{R}{R} — Legendary Creature — Human Rogue 3/3
> Whenever an artifact is put into a graveyard from the battlefield, put a number of +1/+1 counters equal to that artifact's mana value on Joven and Chandler.
> {R}{R}{R}, {T}: Gain control of target artifact until end of turn. Untap it. It gains haste until end of turn.

The engine says it looks for: `artifacts`, `sac-outlet`, `food`

**P128a** — for `food` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

**P128b** — for `food` the engine would bring:
**Bumbleflower's Sharepot** {2} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {5}, {T}, Sacrifice this artifact: Destroy target nonland permanent. Activate only as a sorcery.

**P128c** — for `sac-outlet` the engine would bring:
**Anje, Maid of Dishonor** {2}{B}{R} — Legendary Creature — Vampire 4/5
> Whenever Anje and/or one or more other Vampires you control enter, create a Blood token. This ability triggers only once each turn. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {2}, Sacrifice another creature or a Blood token: Each opponent loses 2 life and you gain 2 life.

**P128d** — for `sac-outlet` the engine would bring:
**Ahn-Crop Invader** {2}{R} — Creature — Zombie Minotaur Warrior 2/2
> During your turn, this creature has first strike.
> {1}, Sacrifice another creature: This creature gets +2/+0 until end of turn.

**P128e** — for `artifacts` the engine would bring:
**Shrine Steward** {5} — Artifact Creature — Construct 3/2
> When this creature enters, you may search your library for an Aura or Shrine card, reveal it, put it into your hand, then shuffle.

**P128f** — for `artifacts` the engine would bring:
**Brass Knuckles** {4} — Artifact — Equipment
> When you cast this spell, copy it. (The copy becomes a token.)
> Equipped creature has double strike as long as two or more Equipment are attached to it.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C129
**Sage of the Inward Eye** {2}{U}{R}{W} — Creature — Djinn Wizard 3/4
> Flying
> Whenever you cast a noncreature spell, creatures you control gain lifelink until end of turn.

The engine says it looks for: `noncreature`

**P129a** — for `noncreature` the engine would bring:
**Cut the Earthly Bond** {U} — Instant — Arcane
> Return target enchanted permanent to its owner's hand.

**P129b** — for `noncreature` the engine would bring:
**Turn the Tide** {1}{U} — Instant
> Creatures your opponents control get -2/-0 until end of turn.

---

### C130
**Space-Time Anomaly** {2}{W}{U} — Sorcery
> Target player mills cards equal to your life total.

The engine says it looks for: `lifegain`

**P130a** — for `lifegain` the engine would bring:
**Cloak and Dagger, Entwined** {1}{W}{B} — Legendary Creature — Human Hero 2/2
> Deathtouch, lifelink
> When Cloak and Dagger enter, choose target opponent and up to one target creature they control. They reveal their hand. You may exile a nonland card from their hand or the chosen creature until Cloak and Dagger leave the battlefield.

**P130b** — for `lifegain` the engine would bring:
**Kithkin Zealot** {1}{W} — Creature — Kithkin Cleric 1/3
> When this creature enters, you gain 1 life for each black and/or red permanent target opponent controls.

---

### C131
**Gifts Ungiven** {3}{U} — Instant
> Search your library for up to four cards with different names and reveal them. Target opponent chooses two of those cards. Put the chosen cards into your graveyard and the rest into your hand. Then shuffle.

The engine says it looks for: `graveyard-ability`, `reanimation`

**P131a** — for `reanimation` the engine would bring:
**Scarecrone** {3} — Artifact Creature — Scarecrow 1/2
> {1}, Sacrifice a Scarecrow: Draw a card.
> {4}, {T}: Return target artifact creature card from your graveyard to the battlefield.

**P131b** — for `reanimation` the engine would bring:
**Ojutai's Command** {2}{W}{U} — Instant
> Choose two —
> • Return target creature card with mana value 2 or less from your graveyard to the battlefield.
> • You gain 4 life.
> • Counter target creature spell.
> • Draw a card.

**P131c** — for `graveyard-ability` the engine would bring:
**Mystical Teachings** {3}{U} — Instant
> Search your library for an instant card or a card with flash, reveal it, put it into your hand, then shuffle.
> Flashback {5}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P131d** — for `graveyard-ability` the engine would bring:
**Controvert** {2}{U}{U} — Instant
> Counter target spell.
> Recover {2}{U}{U} (When a creature is put into your graveyard from the battlefield, you may pay {2}{U}{U}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

---

### C132
**Shoal Serpent** {5}{U} — Creature — Serpent 5/5
> Defender
> Landfall — Whenever a land you control enters, this creature loses defender until end of turn.

The engine says it looks for: `landfall`

**P132a** — for `landfall` the engine would bring:
**Gretchen Titchwillow** {G}{U} — Legendary Creature — Halfling Druid 0/4
> {2}{G}{U}: Draw a card. You may put a land card from your hand onto the battlefield.

**P132b** — for `landfall` the engine would bring:
**Sword of the Animist** {2} — Legendary Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Equip {2}

---

### C133
**Ashe, Princess of Dalmasca** {2}{W} — Legendary Creature — Human Rebel Noble 3/2
> Whenever Ashe attacks, look at the top five cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `artifacts`

**P133a** — for `artifacts` the engine would bring:
**Team Transmitter** {3} — Artifact
> Whenever a Hero you control enters, you gain 1 life.
> {T}: Add one mana of any color.

**P133b** — for `artifacts` the engine would bring:
**Rhonas's Monument** {3} — Legendary Artifact
> Green creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, target creature you control gets +2/+2 and gains trample until end of turn.

---

### C134
**Nissa, Leyline Tamer** {3}{W}{U}{B}{R} — Legendary Creature — Elf Wizard 5/5
> Deathtouch, vigilance
> Landfall — Whenever a land you control enters, draw a card. Then if this is the first time this ability has resolved this turn, reveal cards from the top of your library until you reveal a creature card. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

The engine says it looks for: `landfall`

**P134a** — for `landfall` the engine would bring:
**Troop of Ponies** {2} — Creature — Horse 2/1
> {2}, {T}, Sacrifice this creature: Search your library for up to two basic land cards, reveal them, put one onto the battlefield tapped and the other into your hand, then shuffle.

**P134b** — for `landfall` the engine would bring:
**Song of Creation** {1}{G}{U}{R} — Enchantment
> You may play an additional land on each of your turns.
> Whenever you cast a spell, draw two cards.
> At the beginning of your end step, discard your hand.

---

### C135
**Woodweaver's Puzzleknot** {2} — Artifact
> When this artifact enters, you gain 3 life and get {E}{E}{E} (three energy counters).
> {2}{G}, Sacrifice this artifact: You gain 3 life and get {E}{E}{E}.

The engine says it looks for: `energy`

**P135a** — for `energy` the engine would bring:
**Servant of the Conduit** {1}{G} — Creature — Elf Druid 2/2
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Add one mana of any color.

**P135b** — for `energy` the engine would bring:
**Aethersphere Harvester** {3} — Artifact — Vehicle 3/5
> Flying
> When this Vehicle enters, you get {E}{E} (two energy counters).
> Pay {E}: This Vehicle gains lifelink until end of turn.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C136
**Tempest Harvester** {1}{U} — Creature — Merfolk Wizard 2/1
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Draw a card, then discard a card.

The engine says it looks for: `energy`, `graveyard-ability`

**P136a** — for `energy` the engine would bring:
**Tune the Narrative** {U} — Instant
> Draw a card. You get {E}{E} (two energy counters).

**P136b** — for `energy` the engine would bring:
**Reservoir Walker** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you gain 3 life and get {E}{E}{E} (three energy counters).

**P136c** — for `graveyard-ability` the engine would bring:
**Fervent Denial** {3}{U}{U} — Instant
> Counter target spell.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P136d** — for `graveyard-ability` the engine would bring:
**Plunder the Trollshaws** {1}{U} — Instant
> Draw a card. If this spell was cast from a graveyard, draw two cards instead.
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C137
**Targ Wrangler** {2}{R} — Creature — Klingon Warrior 5/3
> Menace (This creature can't be blocked except by two or more creatures.)
> At the beginning of your end step, if this creature attacked this turn, sacrifice a nonland permanent.

The engine says it looks for: `sacrifice`, `tokens`

**P137a** — for `sacrifice` the engine would bring:
**Angrath, Captain of Chaos** {2}{B/R}{B/R} — Legendary Planeswalker — Angrath
> Creatures you control have menace.
> −2: Amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P137b** — for `sacrifice` the engine would bring:
**Careening Mine Cart** {3} — Artifact — Vehicle 3/3
> Whenever this Vehicle attacks, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P137c** — for `tokens` the engine would bring:
**Reigning Victor** {2/R}{2/W}{2/B} — Creature — Orc Warrior 3/3
> Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
> When this creature enters, target creature gets +1/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P137d** — for `tokens` the engine would bring:
**Keldon Strike Team** {2}{R} — Creature — Human Warrior 3/1
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> When this creature enters, if it was kicked, create two 1/1 white Soldier creature tokens.
> As long as this creature entered this turn, creatures you control have haste.

---

### C138
**Bride's Gown** {1}{W} — Artifact — Equipment
> Equipped creature gets +2/+0. It gets an additional +0/+2 and has first strike as long as an Equipment named Groom's Finery is attached to a creature you control.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `card:Groom's_Finery`

**P138a** — for `card:Groom's_Finery` the engine would bring:
**Groom's Finery** {1}{B} — Artifact — Equipment
> Equipped creature gets +2/+0. It gets an additional +0/+2 and has deathtouch as long as an Equipment named Bride's Gown is attached to a creature you control.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C139
**Anger** {3}{R} — Creature — Incarnation 2/2
> Haste
> As long as this card is in your graveyard and you control a Mountain, creatures you control have haste.

The engine says it looks for: `discard`, `mill`

**P139a** — for `discard` the engine would bring:
**Dwarven Strike Force** {4}{R} — Creature — Dwarf Berserker 4/3
> Discard a card at random: This creature gains first strike and haste until end of turn.

**P139b** — for `discard` the engine would bring:
**Burning-Tree Vandal** {2}{R} — Creature — Human Rogue 2/1
> Riot (This creature enters with your choice of a +1/+1 counter or haste.)
> Whenever this creature attacks, you may discard a card. If you do, draw a card.

**P139c** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P139d** — for `mill` the engine would bring:
**Random Encounter** {4}{R}{R} — Sorcery
> Shuffle your library, then mill four cards. Put each creature card milled this way onto the battlefield. They gain haste. At the beginning of the next end step, return those creatures to their owner's hand.
> Flashback {6}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C140
**Magma Phoenix** {3}{R}{R} — Creature — Phoenix 3/3
> Flying
> When this creature dies, it deals 3 damage to each creature and each player.
> {3}{R}{R}: Return this card from your graveyard to your hand.

The engine says it looks for: `sac-outlet`, `discard`, `mill`

**P140a** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P140b** — for `mill` the engine would bring:
**Leyline Dowser** {2} — Artifact
> {1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
> Tap an untapped legendary creature you control: Untap this artifact.

**P140c** — for `sac-outlet` the engine would bring:
**Mortarpod** {2} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +0/+1 and has "Sacrifice this creature: This creature deals 1 damage to any target."
> Equip {2}

**P140d** — for `sac-outlet` the engine would bring:
**Pyrrhic Blast** {3}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Pyrrhic Blast deals damage equal to the sacrificed creature's power to any target. Draw a card.

**P140e** — for `discard` the engine would bring:
**Flamecache Gecko** {1}{R} — Creature — Lizard Warlock 2/2
> When this creature enters, if an opponent lost life this turn, add {B}{R}.
> {1}{R}, Discard a card: Draw a card.

**P140f** — for `discard` the engine would bring:
**Rapturous Moment** {4}{U}{R} — Sorcery
> Draw three cards, then discard two cards. Add {U}{U}{R}{R}{R}.

---

### C141
**Plague Spitter** {2}{B} — Creature — Phyrexian Horror 2/2
> At the beginning of your upkeep, this creature deals 1 damage to each creature and each player.
> When this creature dies, it deals 1 damage to each creature and each player.

The engine says it looks for: `sac-outlet`

**P141a** — for `sac-outlet` the engine would bring:
**Malevolent Awakening** {1}{B}{B} — Enchantment
> {1}{B}{B}, Sacrifice a creature: Return target creature card from your graveyard to your hand.

**P141b** — for `sac-outlet` the engine would bring:
**My Precious // Allure of Power** {3} // {1}{B} — Legendary Artifact — Equipment // Instant — Adventure
> Equipped creature has hexproof and can't be blocked.
> Equip—{2}, Pay 2 life. // As an additional cost to cast this spell, sacrifice a creature.
> Draw two cards.

---

### C142
**Tel-Jilad Fallen** {2}{G}{G} — Creature — Phyrexian Elf Warrior 3/1
> Protection from artifacts
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

The engine says it looks for: `poison`

**P142a** — for `poison` the engine would bring:
**Sabertooth Cobra** {2}{G} — Creature — Snake 2/2
> Whenever this creature deals damage to a player, that player gets a poison counter. The player gets another poison counter at the beginning of their next upkeep unless they pay {2} before that step. (A player with ten or more poison counters loses the game.)

**P142b** — for `poison` the engine would bring:
**Necropede** {2} — Artifact Creature — Phyrexian Insect 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, you may put a -1/-1 counter on target creature.

---

### C143
**Rod of Absorption** {2}{U} — Artifact
> Whenever a player casts an instant or sorcery spell, exile it instead of putting it into a graveyard as it resolves.
> {X}, {T}, Sacrifice this artifact: You may cast any number of spells from among cards exiled with this artifact with total mana value X or less without paying their mana costs.

The engine says it looks for: `spells`

**P143a** — for `spells` the engine would bring:
**Roiling Waters** {5}{U}{U} — Sorcery
> Return up to two target creatures your opponents control to their owners' hands. Target player draws two cards.

**P143b** — for `spells` the engine would bring:
**Swirling Torrent** {5}{U} — Sorcery
> Choose one or both —
> • Put target creature on top of its owner's library.
> • Return target creature to its owner's hand.

---

### C144
**Peema Trailblazer** {2}{G} — Creature — Elephant Warrior 3/3
> Trample
> Whenever this creature deals combat damage to a player, you get that many {E} (energy counters).
> Exhaust — Pay six {E}: Put two +1/+1 counters on this creature. Then draw cards equal to the greatest power among creatures you control. (Activate each exhaust ability only once.)

The engine says it looks for: `energy`, `evasion-granting`

**P144a** — for `energy` the engine would bring:
**Highspire Infusion** {1}{G} — Instant
> Target creature gets +3/+3 until end of turn. You get {E}{E} (two energy counters).

**P144b** — for `energy` the engine would bring:
**Primal Prayers** {2}{G}{G} — Enchantment
> When this enchantment enters, you get {E}{E} (two energy counters).
> You may cast creature spells with mana value 3 or less by paying {E} rather than paying their mana costs. If you cast a spell this way, you may cast it as though it had flash.

**P144c** — for `evasion-granting` the engine would bring:
**Whalebone Glider** {2} — Artifact
> {2}, {T}: Target creature with power 3 or less gains flying until end of turn.

**P144d** — for `evasion-granting` the engine would bring:
**Cloak of the Bat** {2} — Artifact — Equipment
> Equipped creature has flying and haste.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C145
**Urborg Repossession** {B} — Sorcery
> Kicker {1}{G} (You may pay an additional {1}{G} as you cast this spell.)
> Return target creature card from your graveyard to your hand. You gain 2 life. If this spell was kicked, return another target permanent card from your graveyard to your hand.

The engine says it looks for: `mill`, `discard`

**P145a** — for `mill` the engine would bring:
**Monstrous War-Leech** {3}{B} — Creature — Leech Horror */*
> Kicker {U} (You may pay an additional {U} as you cast this spell.)
> As this creature enters, if it was kicked, mill four cards. (To mill a card, put the top card of your library into your graveyard.)
> Monstrous War-Leech's power and toughness are each equal to the greatest mana value among cards in your graveyard.

**P145b** — for `mill` the engine would bring:
**Something Worth Saving** {1}{G} — Instant
> Mill four cards. You may put a permanent card from among them into your hand. You gain 1 life. (To mill four cards, put the top four cards of your library into your graveyard.)

**P145c** — for `discard` the engine would bring:
**Minion Missile** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or discard a card.
> Destroy target creature. Minion Missile deals 2 damage to that creature's controller.

**P145d** — for `discard` the engine would bring:
**Green Goblin, Revenant** {3}{B}{R} — Legendary Creature — Goblin Human Villain 3/3
> Flying, deathtouch
> Whenever Green Goblin attacks, discard a card. Then draw a card for each card you've discarded this turn.

---

### C146
**Dwalin, Weaponmaster** {1}{R/W} — Legendary Creature — Dwarf Warrior 2/1
> First strike
> Whenever Dwalin enters or attacks, put a hone counter on each Equipment you control. (Each hone counter on an Equipment grants +1/+0 to equipped creature.)

The engine says it looks for: `equipment`

**P146a** — for `equipment` the engine would bring:
**Mortarpod** {2} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +0/+1 and has "Sacrifice this creature: This creature deals 1 damage to any target."
> Equip {2}

**P146b** — for `equipment` the engine would bring:
**Horn of Valhalla // Ysgard's Call** {1}{W} // {X}{W}{W} — Artifact — Equipment // Sorcery — Adventure
> Equipped creature gets +1/+1 for each creature you control.
> Equip {3} // Create X 1/1 white Soldier creature tokens. (Then exile this card. You may cast the artifact later from exile.)

---

### C147
**Arahbo, the First Fang** {2}{W} — Legendary Creature — Cat Avatar 2/2
> Other Cats you control get +1/+1.
> Whenever Arahbo or another nontoken Cat you control enters, create a 1/1 white Cat creature token.

The engine says it looks for: `tribe-cat`

**P147a** — for `tribe-cat` the engine would bring:
**Cat Collector** {2}{W} — Creature — Human Citizen 3/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever you gain life for the first time during each of your turns, create a 1/1 white Cat creature token.

**P147b** — for `tribe-cat` the engine would bring:
**Nacatl Hunt-Pride** {5}{W} — Creature — Cat Warrior 5/4
> Vigilance
> {R}, {T}: Target creature can't block this turn.
> {G}, {T}: Target creature blocks this turn if able.

---

### C148
**Shalai and Hallar** {1}{R}{G}{W} — Legendary Creature — Angel Elf 3/3
> Flying, vigilance
> Whenever one or more +1/+1 counters are put on a creature you control, Shalai and Hallar deals that much damage to target opponent.

The engine says it looks for: `counters`, `proliferate`

**P148a** — for `proliferate` the engine would bring:
**Cankerbloom** {1}{G} — Creature — Phyrexian Fungus 3/2
> {1}, Sacrifice this creature: Choose one —
> • Destroy target artifact.
> • Destroy target enchantment.
> • Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P148b** — for `proliferate` the engine would bring:
**Tainted Observer** {1}{G}{U} — Creature — Phyrexian Bird 2/3
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P148c** — for `counters` the engine would bring:
**Guardian of the Halls** {1}{G} — Creature — Elf Soldier 2/2
> Trample
> {5}{G}{G}: Put three +1/+1 counters on this creature.

**P148d** — for `counters` the engine would bring:
**Hunter's Edge** {3}{G} — Sorcery
> Put a +1/+1 counter on target creature you control. Then that creature deals damage equal to its power to target creature you don't control.

---

### C149
**Beluna Grandsquall // Seek Thrills** {G}{U}{R} // {2}{G}{U}{R} — Legendary Creature — Giant Noble // Instant — Adventure 4/4
> Trample
> Permanent spells you cast that have an Adventure cost {1} less to cast. // Mill seven cards. Then put all cards that have an Adventure from among the milled cards into your hand.

The engine says it looks for: `adventure`

**P149a** — for `adventure` the engine would bring:
**Garenbrig Carver // Shield's Might** {3}{G} // {1}{G} — Creature — Human Warrior // Instant — Adventure 3/2
>  // Target creature gets +2/+2 until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P149b** — for `adventure` the engine would bring:
**Frolicking Familiar // Blow Off Steam** {2}{U} // {R} — Creature — Otter Wizard // Instant — Adventure 2/2
> Flying
> Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. // Blow Off Steam deals 1 damage to any target. (Then exile this card. You may cast the creature later from exile.)

---

### C150
**Arbiter of the Ideal** {4}{U}{U} — Creature — Sphinx 4/5
> Flying
> Inspired — Whenever this creature becomes untapped, reveal the top card of your library. If it's an artifact, creature, or land card, you may put it onto the battlefield with a manifestation counter on it. That permanent is an enchantment in addition to its other types.

The engine says it looks for: `untap`

**P150a** — for `untap` the engine would bring:
**Merfolk Skyscout** {2}{U}{U} — Creature — Merfolk Scout 2/3
> Flying
> Whenever this creature attacks or blocks, untap target permanent.

**P150b** — for `untap` the engine would bring:
**Tidewater Minion** {3}{U}{U} — Creature — Elemental Minion 4/4
> Defender (This creature can't attack.)
> {4}: This creature loses defender until end of turn.
> {T}: Untap target permanent.

---

### C151
**Talon Sliver** {1}{W} — Creature — Sliver 1/1
> All Sliver creatures have first strike.

The engine says it looks for: `tribe-sliver`

**P151a** — for `tribe-sliver` the engine would bring:
**Bonescythe Sliver** {3}{W} — Creature — Sliver 2/2
> Sliver creatures you control have double strike. (They deal both first-strike and regular combat damage.)

**P151b** — for `tribe-sliver` the engine would bring:
**Necrotic Sliver** {1}{W}{B} — Creature — Sliver 2/2
> All Slivers have "{3}, Sacrifice this permanent: Destroy target permanent."

---

### C152
**Pip-Boy 3000** {1} — Artifact — Equipment
> Whenever equipped creature attacks, choose one —
> • Sort Inventory — Draw a card, then discard a card.
> • Pick a Perk — Put a +1/+1 counter on that creature.
> • Check Map — Untap up to two target lands.
> Equip {2}

The engine says it looks for: `graveyard-ability`

**P152a** — for `graveyard-ability` the engine would bring:
**Fairgrounds Patrol** {1}{W} — Creature — Human Soldier 2/1
> {1}{W}, Exile this card from your graveyard: Create a 1/1 colorless Thopter artifact creature token with flying. Activate only as a sorcery.

**P152b** — for `graveyard-ability` the engine would bring:
**Timeless Dragon** {3}{W}{W} — Creature — Dragon 5/5
> Flying
> Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)
> Eternalize {2}{W}{W} ({2}{W}{W}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Dragon with no mana cost. Eternalize only as a sorcery.)

---

### C153
**Deep-Sea Terror** {4}{U}{U} — Creature — Serpent 6/6
> This creature can't attack unless there are seven or more cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P153a** — for `mill` the engine would bring:
**Cephalid Aristocrat** {4}{U} — Creature — Octopus Noble 3/3
> Whenever this creature becomes the target of a spell or ability, mill two cards.

**P153b** — for `mill` the engine would bring:
**Fleeting Memories** {2}{U} — Enchantment
> When this enchantment enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Clue, target player mills three cards.

**P153c** — for `graveyard` the engine would bring:
**Pharaoh Rama-Tut** {4}{U} — Legendary Creature — Human Noble Villain 4/4
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> Whenever you cast a noncreature spell, Pharaoh Rama-Tut connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P153d** — for `graveyard` the engine would bring:
**Pilfered Plans** {1}{U}{B} — Sorcery
> Target player mills two cards. Draw two cards.

**P153e** — for `discard` the engine would bring:
**Shoreline Looter** {1}{U} — Creature — Rat Rogue 1/1
> This creature can't be blocked.
> Threshold — Whenever this creature deals combat damage to a player, draw a card. Then discard a card unless there are seven or more cards in your graveyard.

**P153f** — for `discard` the engine would bring:
**Scuttletide** {1}{U} — Enchantment
> {1}, Discard a card: Create a 0/3 blue Crab creature token.
> Delirium — Crabs you control get +1/+1 as long as there are four or more card types among cards in your graveyard.

---

### C154
**Swiftblade Vindicator** {R}{W} — Creature — Human Soldier 1/1
> Double strike (This creature deals both first-strike and regular combat damage.)
> Vigilance (Attacking doesn't cause this creature to tap.)
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)

The engine says it looks for: `equipment`

**P154a** — for `equipment` the engine would bring:
**Gold Pan** {2} — Artifact — Equipment
> When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P154b** — for `equipment` the engine would bring:
**Ring of Evos Isle** {2} — Artifact — Equipment
> {2}: Equipped creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)
> At the beginning of your upkeep, put a +1/+1 counter on equipped creature if it's blue.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C155
**Nezumi Prowler** {1}{B} — Artifact Creature — Rat Ninja 3/1
> Ninjutsu {1}{B} ({1}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> When this creature enters, target creature you control gains deathtouch and lifelink until end of turn.

The engine says it looks for: `evasion-granting`

**P155a** — for `evasion-granting` the engine would bring:
**Gilded Pinions** {2} — Artifact — Equipment
> When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equipped creature has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P155b** — for `evasion-granting` the engine would bring:
**Warchanter of Mogis** {3}{B}{B} — Creature — Minotaur Shaman 3/3
> Inspired — Whenever this creature becomes untapped, target creature you control gains intimidate until end of turn. (A creature with intimidate can't be blocked except by artifact creatures and/or creatures that share a color with it.)

---

### C156
**Tinybones, Trinket Thief** {1}{B} — Legendary Creature — Skeleton Rogue 1/2
> At the beginning of each end step, if an opponent discarded a card this turn, you draw a card and you lose 1 life.
> {4}{B}{B}: Each opponent with no cards in hand loses 10 life.

The engine says it looks for: `opp-discard`

**P156a** — for `opp-discard` the engine would bring:
**Voices from the Void** {4}{B} — Sorcery
> Domain — Target player discards a card for each basic land type among lands you control.

**P156b** — for `opp-discard` the engine would bring:
**Nicol Bolas, the Ravager // Nicol Bolas, the Arisen** {1}{U}{B}{R} — Legendary Creature — Elder Dragon // Legendary Planeswalker — Bolas 4/4
> Flying
> When Nicol Bolas enters, each opponent discards a card.
> {4}{U}{B}{R}: Exile Nicol Bolas, then return him to the battlefield transformed under his owner's control. Activate only as a sorcery. // +2: Draw two cards.
> −3: Nicol Bolas deals 10 damage to target creature or planeswalker.
> −4: Put target creature or planeswalker card from a graveyard onto the battlefield under your control.
> −12: Exile all but the bottom card of target player's library.

---

### C157
**Ninja of the Deep Hours** {3}{U} — Creature — Human Ninja 2/2
> Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may draw a card.

The engine says it looks for: `evasion-granting`

**P157a** — for `evasion-granting` the engine would bring:
**Whalebone Glider** {2} — Artifact
> {2}, {T}: Target creature with power 3 or less gains flying until end of turn.

**P157b** — for `evasion-granting` the engine would bring:
**Falcon's Wing Harness** {1}{U} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +1/+1 and has flying and ward {1}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> Equip {2}{U} ({2}{U}: Attach to target creature you control. Equip only as a sorcery.)

---

### C158
**Vile Mutilator** {5}{B}{B} — Creature — Demon 6/5
> As an additional cost to cast this spell, sacrifice a creature or enchantment.
> Flying, trample
> When this creature enters, each opponent sacrifices a nontoken enchantment of their choice, then sacrifices a nontoken creature of their choice.

The engine says it looks for: `death-trigger`, `tokens`

**P158a** — for `death-trigger` the engine would bring:
**Havoc Demon** {5}{B}{B} — Creature — Demon 5/5
> Flying
> When this creature dies, all creatures get -5/-5 until end of turn.

**P158b** — for `death-trigger` the engine would bring:
**Adorned Crocodile** {4}{B} — Creature — Crocodile 5/3
> When this creature dies, create a 2/2 black Zombie Druid creature token.
> Renew — {B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P158c** — for `tokens` the engine would bring:
**Angrath, Captain of Chaos** {2}{B/R}{B/R} — Legendary Planeswalker — Angrath
> Creatures you control have menace.
> −2: Amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P158d** — for `tokens` the engine would bring:
**Moan of the Unhallowed** {2}{B}{B} — Sorcery
> Create two 2/2 black Zombie creature tokens.
> Flashback {5}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C159
**Final Parting** {3}{B}{B} — Sorcery
> Search your library for two cards. Put one into your hand and the other into your graveyard. Then shuffle.

The engine says it looks for: `graveyard`, `graveyard-ability`, `reanimation`

**P159a** — for `graveyard` the engine would bring:
**Screaming Phantom** {2}{B} — Creature — Spirit 2/2
> Flying
> Whenever this creature attacks, mill a card. (Put the top card of your library into your graveyard.)

**P159b** — for `graveyard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P159c** — for `graveyard-ability` the engine would bring:
**Underworld Charger** {2}{B} — Creature — Nightmare Horse 3/3
> This creature can't block.
> Escape—{4}{B}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with two +1/+1 counters on it.

**P159d** — for `graveyard-ability` the engine would bring:
**Chronomancer** {1}{B} — Artifact Creature — Necron Wizard 1/1
> Flying
> Atomic Transmutation — {1}, {T}, Sacrifice another artifact: Draw a card.
> Unearth {2}{B} ({2}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P159e** — for `reanimation` the engine would bring:
**Grave Endeavor** {5}{B}{B} — Instant
> Roll two d10 and choose one result. Return a creature card from your graveyard to the battlefield with a number of +1/+1 counters on it equal to that result. Then each opponent loses X life and you gain X life, where X is the other result.

**P159f** — for `reanimation` the engine would bring:
**Strands of Night** {2}{B}{B} — Enchantment
> {B}{B}, Pay 2 life, Sacrifice a Swamp: Return target creature card from your graveyard to the battlefield.

---

### C160
**Force of Despair** {1}{B}{B} — Instant
> If it's not your turn, you may exile a black card from your hand rather than pay this spell's mana cost.
> Destroy all creatures that entered this turn.

The engine says it looks for: `flash`

**P160a** — for `flash` the engine would bring:
**Feed the Cycle** {1}{B} — Instant
> As an additional cost to cast this spell, forage or pay {B}. (To forage, exile three cards from your graveyard or sacrifice a Food.)
> Destroy target creature or planeswalker.

**P160b** — for `flash` the engine would bring:
**Reckless Spite** {1}{B}{B} — Instant
> Destroy two target nonblack creatures. You lose 5 life.

---

### C161
**Ambitious Augmenter** {G} — Creature — Turtle Wizard 1/1
> Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
> When this creature dies, if it had one or more counters on it, create a 0/0 green and blue Fractal creature token, then put this creature's counters on that token.

The engine says it looks for: `sac-outlet`, `x-spells`

**P161a** — for `x-spells` the engine would bring:
**Mimeoplasm, Revered One** {X}{B}{G}{U} — Legendary Creature — Ooze 0/0
> As Mimeoplasm enters, exile up to X creature cards from your graveyard. It enters with three +1/+1 counters on it for each creature card exiled this way.
> {2}: Mimeoplasm becomes a copy of target creature card exiled with it, except it's 0/0 and has this ability.

**P161b** — for `x-spells` the engine would bring:
**Gaze of Granite** {X}{B}{B}{G} — Sorcery
> Destroy each nonland permanent with mana value X or less.

**P161c** — for `sac-outlet` the engine would bring:
**Dina, Soul Steeper** {B}{G} — Legendary Creature — Dryad Druid 1/3
> Whenever you gain life, each opponent loses 1 life.
> {1}, Sacrifice another creature: Dina gets +X/+0 until end of turn, where X is the sacrificed creature's power.

**P161d** — for `sac-outlet` the engine would bring:
**Turntimber Sower** {2}{G} — Creature — Elf Druid 3/3
> Whenever one or more land cards are put into your graveyard from anywhere, create a 0/1 green Plant creature token.
> {G}, Sacrifice three creatures: Return target land card from your graveyard to your hand.

---

### C162
**Voracious Brood** {2}{G} — Creature — Alien Insect 1/1
> This creature enters with a +1/+1 counter on it for each creature card in your graveyard.
> Whenever one or more creature cards are put into your graveyard from anywhere, put that many +1/+1 counters on this creature.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P162a** — for `discard` the engine would bring:
**Titania, Rugged Rumbler** {2}{B/G} — Legendary Creature — Human Villain 5/5
> As an additional cost to cast this spell, discard a card or pay {2}.
> Ward—Discard a card or pay {2}. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player discards a card or pays {2}.)

**P162b** — for `discard` the engine would bring:
**Hazoret's Monument** {3} — Legendary Artifact
> Red creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, you may discard a card. If you do, draw a card.

**P162c** — for `mill` the engine would bring:
**Glowspore Shaman** {B}{G} — Creature — Elf Shaman 3/1
> When this creature enters, mill three cards. You may put a land card from your graveyard on top of your library. (To mill a card, put the top card of your library into your graveyard.)

**P162d** — for `mill` the engine would bring:
**Mineshaft Spider** {3}{G} — Creature — Spider 3/4
> Reach
> When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P162e** — for `graveyard` the engine would bring:
**Rydia, Summoner of Mist** {R}{G} — Legendary Creature — Human Shaman 1/2
> Landfall — Whenever a land you control enters, you may discard a card. If you do, draw a card.
> Summon — {X}, {T}: Return target Saga card with mana value X from your graveyard to the battlefield with a finality counter on it. It gains haste until end of turn. Activate only as a sorcery.

**P162f** — for `graveyard` the engine would bring:
**Patchwork Beastie** {G} — Artifact Creature — Beast 3/3
> Delirium — This creature can't attack or block unless there are four or more card types among cards in your graveyard.
> At the beginning of your upkeep, you may mill a card. (You may put the top card of your library into your graveyard.)

---

### C163
**Eternal Dragon** {5}{W}{W} — Creature — Dragon Spirit 5/5
> Flying
> {3}{W}{W}: Return this card from your graveyard to your hand. Activate only during your upkeep.
> Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

The engine says it looks for: `discard`, `mill`

**P163a** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P163b** — for `mill` the engine would bring:
**Nezumi Freewheeler // Hideous Fleshwheeler** {3}{B} — Creature — Rat Samurai // Creature — Phyrexian Rat 3/3
> Menace
> When this creature enters, each player mills three cards. (To mill three cards, a player puts the top three cards of their library into their graveyard.)
> {5}{W/P}: Transform this creature. Activate only as a sorcery. ({W/P} can be paid with either {W} or 2 life.) // Menace (This creature can't be blocked except by two or more creatures.)
> When this creature transforms into Hideous Fleshwheeler, put target permanent card with mana value 2 or less from a graveyard onto the battlefield under your control.

**P163c** — for `discard` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P163d** — for `discard` the engine would bring:
**Wandering Champion** {1}{W} — Creature — Human Monk 3/1
> Whenever this creature deals combat damage to a player, if you control a blue or red permanent, you may discard a card. If you do, draw a card.

---

### C164
**Nethroi, Apex of Death** {2}{W}{B}{G} — Legendary Creature — Cat Nightmare Beast 5/5
> Mutate {4}{G/W}{B}{B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> Deathtouch, lifelink
> Whenever this creature mutates, return any number of target creature cards with total power 10 or less from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P164a** — for `discard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P164b** — for `discard` the engine would bring:
**Vampire's Kiss** {1}{B} — Sorcery
> Target player loses 2 life and you gain 2 life. Create two Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P164c** — for `mill` the engine would bring:
**Venomous Hierophant** {3}{B} — Creature — Gorgon Cleric 3/3
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)

**P164d** — for `mill` the engine would bring:
**Lich Lord of Unx** {1}{U}{B} — Creature — Zombie Wizard 2/2
> {U}{B}, {T}: Create a 1/1 blue and black Zombie Wizard creature token.
> {U}{U}{B}{B}: Target player loses X life and mills X cards, where X is the number of Zombies you control.

**P164e** — for `graveyard` the engine would bring:
**Doom Whisperer** {3}{B}{B} — Creature — Nightmare Demon 6/6
> Flying, trample
> Pay 2 life: Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P164f** — for `graveyard` the engine would bring:
**Nightblade Brigade** {2}{B} — Creature — Goblin Soldier 1/3
> Deathtouch
> Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

---

### C165
**Spock, Always Your Friend** {U}{R} — Legendary Creature — Vulcan Human Scientist 2/2
> When Spock enters, look at the top four cards of your library. You may reveal a noncreature, nonland card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

The engine says it looks for: `spells`

**P165a** — for `spells` the engine would bring:
**Merfolk Secretkeeper // Venture Deeper** {U} // {U} — Creature — Merfolk Wizard // Sorcery — Adventure 0/4
>  // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

**P165b** — for `spells` the engine would bring:
**Scorching Spear** {R} — Sorcery
> Scorching Spear deals 1 damage to any target.

---

### C166
**Reclamation Specialist** {2}{B} — Artifact Creature — Borg 2/2
> {1}, Sacrifice an artifact creature: Draw a card.

The engine says it looks for: `sacrifice`, `has:artifact+creature`, `death-trigger`

**P166a** — for `has:artifact+creature` the engine would bring:
**Gemini Engine** {6} — Artifact Creature — Construct 3/4
> Whenever this creature attacks, create a colorless Construct artifact creature token named Twin that's attacking. Its power is equal to this creature's power and its toughness is equal to this creature's toughness. Sacrifice the token at end of combat.

**P166b** — for `has:artifact+creature` the engine would bring:
**Overflow Submatrix** {2}{B} — Artifact Creature — Borg 3/3
> Once during each of your turns, you may cast an artifact creature spell from your graveyard. If you cast a spell this way, that artifact creature enters with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

**P166c** — for `death-trigger` the engine would bring:
**Anodet Lurker** {5} — Artifact Creature — Construct 3/3
> When this creature dies, you gain 3 life.

**P166d** — for `death-trigger` the engine would bring:
**Orzhov Enforcer** {1}{B} — Creature — Human Rogue 1/2
> Deathtouch
> Afterlife 1 (When this creature dies, create a 1/1 white and black Spirit creature token with flying.)

**P166e** — for `sacrifice` the engine would bring:
**Cartographer's Companion** {3} — Artifact Creature — Gnome 2/1
> When this creature enters, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

**P166f** — for `sacrifice` the engine would bring:
**Chrome Replicator** {5} — Artifact Creature — Construct 4/4
> When this creature enters, if you control two or more nonland, nontoken permanents with the same name as one another, create a 4/4 colorless Construct artifact creature token.

---

### C167
**Ominous Sphinx** {3}{U}{U} — Creature — Sphinx 4/4
> Flying
> Whenever you cycle or discard a card, target creature an opponent controls gets -2/-0 until end of turn.

The engine says it looks for: `discard`, `cycling`

**P167a** — for `cycling` the engine would bring:
**Zagoth Crystal** {3} — Artifact
> {T}: Add {B}, {G}, or {U}.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P167b** — for `cycling` the engine would bring:
**Stratosoarer** {4}{U} — Creature — Elemental 3/5
> Flying
> When this creature enters, target creature gains flying until end of turn.
> Basic landcycling {1}{U} ({1}{U}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P167c** — for `discard` the engine would bring:
**Katara, Waterbending Master** {1}{U} — Legendary Creature — Human Warrior Ally 1/3
> Whenever you cast a spell during an opponent's turn, you get an experience counter.
> Whenever Katara attacks, you may draw a card for each experience counter you have. If you do, discard a card.

**P167d** — for `discard` the engine would bring:
**Vexing Sphinx** {1}{U}{U} — Creature — Sphinx 4/4
> Flying
> Cumulative upkeep—Discard a card. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> When this creature dies, draw a card for each age counter on it.

---

### C168
**Kuldotha Forgemaster** {5} — Artifact Creature — Construct 3/5
> {T}, Sacrifice three artifacts: Search your library for an artifact card, put it onto the battlefield, then shuffle.

The engine says it looks for: `artifacts`, `tokens`

**P168a** — for `artifacts` the engine would bring:
**Alchemist's Vial** {2} — Artifact
> When this artifact enters, draw a card.
> {1}, {T}, Sacrifice this artifact: Target creature can't attack or block this turn.

**P168b** — for `artifacts` the engine would bring:
**Drill-Skimmer** {4} — Artifact Creature — Thopter 2/1
> Flying
> This creature has shroud as long as you control another artifact creature. (It can't be the target of spells or abilities.)

**P168c** — for `tokens` the engine would bring:
**Hangarback Walker** {X}{X} — Artifact Creature — Construct 0/0
> This creature enters with X +1/+1 counters on it.
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying for each +1/+1 counter on this creature.
> {1}, {T}: Put a +1/+1 counter on this creature.

**P168d** — for `tokens` the engine would bring:
**Endless Foot Assault** {2}{W} — Enchantment
> Squad {1}{W} (As an additional cost to cast this spell, you may pay {1}{W} any number of times. When this enchantment enters, create that many tokens that are copies of it.)
> Whenever you attack, for each opponent, create a 1/1 black Ninja creature token that's tapped and attacking that player.

---

### C169
**Avatar of Discord** {B/R}{B/R}{B/R} — Creature — Avatar 5/3
> ({B/R} can be paid with either {B} or {R}.)
> Flying
> When this creature enters, sacrifice it unless you discard two cards.

The engine says it looks for: `discard`, `graveyard-ability`

**P169a** — for `discard` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P169b** — for `discard` the engine would bring:
**Tomb Robber** {2}{B} — Creature — Human Pirate 1/1
> Menace
> {1}, Discard a card: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P169c** — for `graveyard-ability` the engine would bring:
**Deathless Behemoth** {6} — Creature — Eldrazi 6/6
> Vigilance
> Sacrifice two Eldrazi Scions: Return this card from your graveyard to your hand. Activate only as a sorcery.

**P169d** — for `graveyard-ability` the engine would bring:
**Cling to Dust** {B} — Instant
> Exile target card from a graveyard. If it was a creature card, you gain 3 life. Otherwise, you draw a card.
> Escape—{3}{B}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

---

### C170
**Gravpack Monoist** {2}{B} — Creature — Human Scout 2/1
> Flying
> When this creature dies, create a tapped 2/2 colorless Robot artifact creature token.

The engine says it looks for: `sac-outlet`

**P170a** — for `sac-outlet` the engine would bring:
**Voracious Null** {2}{B} — Creature — Zombie 2/2
> {1}{B}, Sacrifice another creature: Put two +1/+1 counters on this creature. Activate only as a sorcery.

**P170b** — for `sac-outlet` the engine would bring:
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.
