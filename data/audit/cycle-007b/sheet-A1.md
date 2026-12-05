# Pairing audit cycle-007b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-007b/A1.txt.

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

### C021
**Ghostfire Blade** {1} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip {3}
> This Equipment's equip ability costs {2} less to activate if it targets a colorless creature.

The engine says it looks for: `colorless`

**P021a** — for `colorless` the engine would bring:
**Ceremonial Knife** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature deals combat damage, create a Blood token." (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P021b** — for `colorless` the engine would bring:
**Page, Loose Leaf** {2} — Legendary Artifact Creature — Construct 0/2
> {T}: Add {C}.
> Grandeur — Discard another card named Page, Loose Leaf: Reveal cards from the top of your library until you reveal an instant or sorcery card. Put that card into your hand and the rest on the bottom of your library in a random order.

---

### C022
**Vazi, Keen Negotiator** {2}{B}{R}{G} — Legendary Creature — Human Advisor 3/3
> Haste
> {T}: Target opponent creates X Treasure tokens, where X is the number of Treasure tokens you created this turn.
> Whenever an opponent casts a spell or activates an ability, if mana from a Treasure was spent to cast it or activate it, put a +1/+1 counter on target creature, then draw a card.

The engine says it looks for: `treasure`

**P022a** — for `treasure` the engine would bring:
**Grabby Giant // That's Mine** {3}{R} // {1}{R} — Creature — Giant // Instant — Adventure 4/3
> Reach
> {2}{R}, Sacrifice an artifact or land: Draw a card. // Create a Treasure token. (Then exile this card. You may cast the creature later from exile.)

**P022b** — for `treasure` the engine would bring:
**Cavern-Hoard Dragon** {7}{R}{R} — Creature — Dragon 6/6
> This spell costs {X} less to cast, where X is the greatest number of artifacts an opponent controls.
> Flying, trample, haste
> Whenever this creature deals combat damage to a player, you create a Treasure token for each artifact that player controls.

---

### C023
**Battlewand Oak** {2}{G} — Creature — Treefolk Warrior 1/3
> Whenever a Forest you control enters, this creature gets +2/+2 until end of turn.
> Whenever you cast a Treefolk spell, this creature gets +2/+2 until end of turn.

The engine says it looks for: `tribe-treefolk`, `landfall`

**P023a** — for `landfall` the engine would bring:
**Primal Growth** {2}{G} — Sorcery
> Kicker—Sacrifice a creature. (You may sacrifice a creature in addition to any other costs as you cast this spell.)
> Search your library for a basic land card, put that card onto the battlefield, then shuffle. If this spell was kicked, instead search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

**P023b** — for `landfall` the engine would bring:
**Navigation Orb** {3} — Artifact
> {2}, {T}, Sacrifice this artifact: Search your library for up to two basic land cards and/or Gate cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.

**P023c** — for `tribe-treefolk` the engine would bring:
**Timber Protector** {4}{G} — Creature — Treefolk Warrior 4/6
> Other Treefolk creatures you control get +1/+1.
> Other Treefolk and Forests you control have indestructible.

**P023d** — for `tribe-treefolk` the engine would bring:
**Bosk Banneret** {1}{G} — Creature — Treefolk Shaman 1/3
> Treefolk spells and Shaman spells you cast cost {1} less to cast.

---

### C024
**Okiba-Gang Shinobi** {3}{B}{B} — Creature — Rat Ninja 3/2
> Ninjutsu {3}{B} ({3}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, that player discards two cards.

The engine says it looks for: `evasion-granting`, `fliers`

**P024a** — for `fliers` the engine would bring:
**Memory Vampire** {4}{U}{B} — Creature — Vampire Detective 4/4
> Flying
> Whenever this creature deals combat damage to a player, any number of target players each mill that many cards. Then you may collect evidence 9. When you do, you may cast target nonland card from defending player's graveyard without paying its mana cost.

**P024b** — for `fliers` the engine would bring:
**Ulamog's Nullifier** {2}{U}{B} — Creature — Eldrazi Processor 2/3
> Devoid (This card has no color.)
> Flash
> Flying
> When this creature enters, you may put two cards your opponents own from exile into their owners' graveyards. If you do, counter target spell.

**P024c** — for `evasion-granting` the engine would bring:
**Aeronaut's Wings** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P024d** — for `evasion-granting` the engine would bring:
**Rogue Class** {U}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> Whenever a creature you control deals combat damage to a player, exile the top card of that player's library face down. You may look at it for as long as it remains exiled.
> {1}{U}{B}: Level 2
> Creatures you control have menace.
> {2}{U}{B}: Level 3
> You may play cards exiled with this Class, and you may spend mana as though it were mana of any color to cast those spells.

---

### C025
**Warden of Evos Isle** {2}{U} — Creature — Bird Wizard 2/2
> Flying
> Creature spells with flying you cast cost {1} less to cast.

The engine says it looks for: `fliers`

**P025a** — for `fliers` the engine would bring:
**Shinechaser** {1}{W}{U} — Creature — Faerie 1/1
> Flying, vigilance
> This creature gets +1/+1 as long as you control an artifact.
> This creature gets +1/+1 as long as you control an enchantment.

**P025b** — for `fliers` the engine would bring:
**Inspired Sprite** {3}{U} — Creature — Faerie Wizard 2/2
> Flash
> Flying
> Whenever you cast a Wizard spell, you may untap this creature.
> {T}: Draw a card, then discard a card.

---

### C026
**Mark of the Oni** {2}{B} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> At the beginning of the end step, if you control no Demons, sacrifice this Aura.

The engine says it looks for: `sacrifice`, `tribe-demon`

**P026a** — for `sacrifice` the engine would bring:
**HYDRA Troopers** {2}{B} — Creature — Human Soldier Villain 3/2
> When this creature enters, create a tapped 2/1 black Villain creature token with menace if there are two or more creature cards in your graveyard. Otherwise, mill two cards. (Put the top two cards of your library into your graveyard.)

**P026b** — for `sacrifice` the engine would bring:
**Zurgo, Thunder's Decree** {R}{W}{B} — Legendary Creature — Orc Warrior 2/4
> Mobilize 2 (Whenever this creature attacks, create two tapped and attacking 1/1 red Warrior creature tokens. Sacrifice them at the beginning of the next end step.)
> During your end step, Warrior tokens you control have "This token can't be sacrificed."

**P026c** — for `tribe-demon` the engine would bring:
**Rakshasa Gravecaller** {4}{B} — Creature — Demon 3/6
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, create two 2/2 black Zombie creature tokens.

**P026d** — for `tribe-demon` the engine would bring:
**Abyssal Harvester** {1}{B}{B} — Creature — Demon Warlock 3/2
> {T}: Exile target creature card from a graveyard that was put there this turn. Create a token that's a copy of it, except it's a Nightmare in addition to its other types. Then exile all other Nightmare tokens you control.

---

### C027
**Chandra, Chill of Compliance** {1}{U}{U} — Legendary Planeswalker — Chandra
> +1: Surveil 1. If you put a noncreature, nonland card into your graveyard this way, put that card into your hand.
> +1: Add {U}. Spend this mana only to cast a noncreature spell.
> −X: Tap target artifact or creature. Put X stun counters on it.
> −6: You get an emblem with "Whenever you cast a spell, draw a card."

The engine says it looks for: `spells`

**P027a** — for `spells` the engine would bring:
**Mordenkainen's Polymorph** {1}{U} — Instant
> Until end of turn, target creature becomes a Dragon with base power and toughness 4/4 and gains flying. (It loses all other creature types.)

**P027b** — for `spells` the engine would bring:
**Hornswoggle** {2}{U} — Instant
> Counter target creature spell. You create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C028
**Whiptail Moloch** {4}{R} — Creature — Lizard 6/3
> When this creature enters, it deals 3 damage to target creature you control.

The engine says it looks for: `high-toughness`

**P028a** — for `high-toughness` the engine would bring:
**Phabine, Boss's Confidant** {3}{R}{G}{W} — Legendary Creature — Cat Advisor 3/6
> Creature tokens you control have haste.
> Parley — At the beginning of combat on your turn, each player reveals the top card of their library. For each land card revealed this way, you create a 1/1 green and white Citizen creature token. Then creatures you control get +1/+1 until end of turn for each nonland card revealed this way. Then each player draws a card.

**P028b** — for `high-toughness` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

---

### C029
**Eagle's Rescue** {2}{W/U}{W/U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying.
> {2}{W/U}{W/U}: Return this card from your graveyard to the battlefield attached to target creature you control with power 1 or less. Activate only as a sorcery.

The engine says it looks for: `discard`, `mill`, `saboteur`, `has:creature+pow<=1`

**P029a** — for `saboteur` the engine would bring:
**Moon-Circuit Hacker** {1}{U} — Enchantment Creature — Human Ninja 2/1
> Ninjutsu {U} ({U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card unless this creature entered this turn.

**P029b** — for `saboteur` the engine would bring:
**Trygon Predator** {1}{G}{U} — Creature — Beast 2/3
> Flying
> Whenever this creature deals combat damage to a player, you may destroy target artifact or enchantment that player controls.

**P029c** — for `mill` the engine would bring:
**Bond of Insight** {3}{U} — Sorcery
> Each player mills four cards. Return up to two instant and/or sorcery cards from your graveyard to your hand. Exile Bond of Insight.

**P029d** — for `mill` the engine would bring:
**Sage's Row Denizen** {2}{U} — Creature — Vedalken Wizard 2/3
> Whenever another blue creature you control enters, target player mills two cards.

**P029e** — for `discard` the engine would bring:
**Unexpected Assistance** {3}{U}{U} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Draw three cards, then discard a card.

**P029f** — for `discard` the engine would bring:
**Icatian Crier** {2}{W} — Creature — Human Spellshaper 1/1
> {1}{W}, {T}, Discard a card: Create two 1/1 white Citizen creature tokens.

---

### C030
**Kozilek's Sentinel** {1}{R} — Creature — Eldrazi Drone 1/4
> Devoid (This card has no color.)
> Whenever you cast a colorless spell, this creature gets +1/+0 until end of turn.

The engine says it looks for: `colorless`, `artifacts`

**P030a** — for `artifacts` the engine would bring:
**Artificer's Dragon** {6} — Artifact Creature — Dragon 4/4
> Flying
> {R}: Artifact creatures you control get +1/+0 until end of turn.
> Unearth {3}{R}{R} ({3}{R}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P030b** — for `artifacts` the engine would bring:
**Lux Cannon** {4} — Artifact
> {T}: Put a charge counter on this artifact.
> {T}, Remove three charge counters from this artifact: Destroy target permanent.

**P030c** — for `colorless` the engine would bring:
**Unstable Obelisk** {3} — Artifact
> {T}: Add {C}.
> {7}, {T}, Sacrifice this artifact: Destroy target permanent.

**P030d** — for `colorless` the engine would bring:
**Aetheric Amplifier** {3} — Artifact
> {T}: Add one mana of any color.
> {4}, {T}: Choose one. Activate only as a sorcery.
> • Double the number of each kind of counter on target permanent.
> • Double the number of each kind of counter you have.

---

### C031
**Scour the Laboratory** {4}{U}{U} — Instant
> Delirium — This spell costs {2} less to cast if there are four or more card types among cards in your graveyard.
> Draw three cards.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P031a** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P031b** — for `mill` the engine would bring:
**Fear of Death** {1}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> Enchanted creature gets -X/-0, where X is the number of cards in your graveyard.

**P031c** — for `graveyard` the engine would bring:
**Qiqirn Merchant** {2}{U} — Creature — Beast Citizen 1/4
> {1}, {T}: Draw a card, then discard a card.
> {7}, {T}, Sacrifice this creature: Draw three cards. This ability costs {1} less to activate for each Town you control.

**P031d** — for `graveyard` the engine would bring:
**Ormos, Archive Keeper** {4}{U}{U} — Legendary Creature — Sphinx 5/5
> Flying
> If you would draw a card while your library has no cards in it, instead put five +1/+1 counters on Ormos.
> {1}{U}{U}, Discard three cards with different names: Draw five cards.

**P031e** — for `discard` the engine would bring:
**Aquamoeba** {1}{U} — Creature — Elemental Beast 1/3
> Discard a card: Switch this creature's power and toughness until end of turn.

**P031f** — for `discard` the engine would bring:
**Sliversmith** {2} — Artifact Creature — Spellshaper 1/1
> {1}, {T}, Discard a card: Create a 1/1 colorless Sliver artifact creature token named Metallic Sliver.

---

### C032
**Verdant Crescendo** {3}{G} — Sorcery
> Search your library for a basic land card and put it onto the battlefield tapped. Search your library and graveyard for a card named Nissa, Nature's Artisan, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `card:Nissa,_Nature's_Artisan`

**P032a** — for `card:Nissa,_Nature's_Artisan` the engine would bring:
**Nissa, Nature's Artisan** {4}{G}{G} — Legendary Planeswalker — Nissa
> +3: You gain 3 life.
> −4: Reveal the top two cards of your library. Put all land cards from among them onto the battlefield and the rest into your hand.
> −12: Creatures you control get +5/+5 and gain trample until end of turn.

---

### C033
**Pensive Professor** {1}{U}{U} — Creature — Human Wizard 0/2
> Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
> Whenever one or more +1/+1 counters are put on this creature, draw a card.

The engine says it looks for: `spells`, `counter-giver`, `buff`

**P033a** — for `counter-giver` the engine would bring:
**Vigean Hydropon** {1}{G}{U} — Creature — Plant Mutant 0/0
> Graft 5 (This creature enters with five +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
> This creature can't attack or block.

**P033b** — for `counter-giver` the engine would bring:
**Clockwork Hydra** {5} — Artifact Creature — Hydra 0/0
> This creature enters with four +1/+1 counters on it.
> Whenever this creature attacks or blocks, remove a +1/+1 counter from it. If you do, it deals 1 damage to any target.
> {T}: Put a +1/+1 counter on this creature.

**P033c** — for `spells` the engine would bring:
**Tamiyo's Epiphany** {3}{U} — Sorcery
> Scry 4, then draw two cards.

**P033d** — for `spells` the engine would bring:
**Johann's Stopgap** {3}{U} — Sorcery
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> This spell costs {2} less to cast if it's bargained.
> Return target nonland permanent to its owner's hand. Draw a card.

**P033e** — for `buff` the engine would bring:
**Veteran's Sidearm** {2} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P033f** — for `buff` the engine would bring:
**Heartseeker** {4} — Artifact — Equipment
> Equipped creature gets +2/+1 and has "{T}, Unattach Heartseeker: Destroy target creature."
> Equip {5} ({5}: Attach to target creature you control. Equip only as a sorcery.)

---

### C034
**Lamplighter of Selhoff** {4}{U} — Creature — Zombie Horror 3/5
> When this creature enters, if you control another Zombie, you may draw a card. If you do, discard a card.

The engine says it looks for: `tribe-zombie`

**P034a** — for `tribe-zombie` the engine would bring:
**Skaab Goliath** {5}{U} — Creature — Zombie Giant 6/9
> As an additional cost to cast this spell, exile two creature cards from your graveyard.
> Trample

**P034b** — for `tribe-zombie` the engine would bring:
**Spellweaver Eternal** {1}{U} — Creature — Zombie Snake Wizard 2/1
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Afflict 2 (Whenever this creature becomes blocked, defending player loses 2 life.)

---

### C035
**Keeper of Secrets** {5}{R} — Creature — Demon 6/4
> First strike, haste
> Symphony of Pain — Whenever you cast a spell from anywhere other than your hand, this creature deals damage equal to that spell's mana value to target opponent.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P035a** — for `cast-from-exile` the engine would bring:
**Impossible Inferno** {4}{R} — Instant
> Impossible Inferno deals 6 damage to target creature.
> Delirium — If there are four or more card types among cards in your graveyard, exile the top card of your library. You may play it until the end of your next turn.

**P035b** — for `cast-from-exile` the engine would bring:
**Captive Weird // Compleated Conjurer** {U} — Creature — Weird // Creature — Phyrexian Weird 1/3
> Defender
> {3}{R/P}: Transform this creature. Activate only as a sorcery. ({R/P} can be paid with either {R} or 2 life.) // When this creature transforms into Compleated Conjurer, exile the top card of your library. Until the end of your next turn, you may play that card.

**P035c** — for `graveyard-ability` the engine would bring:
**Kaleidoscorch** {1}{R} — Sorcery
> Converge — Kaleidoscorch deals X damage to any target, where X is the number of colors of mana spent to cast this spell.
> Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P035d** — for `graveyard-ability` the engine would bring:
**Geistblast** {2}{R} — Instant
> Geistblast deals 2 damage to any target.
> {2}{U}, Exile this card from your graveyard: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

---

### C036
**Winged Words** {2}{U} — Sorcery
> This spell costs {1} less to cast if you control a creature with flying.
> Draw two cards.

The engine says it looks for: `fliers`

**P036a** — for `fliers` the engine would bring:
**Goblin Dirigible** {6} — Artifact Creature — Construct 4/4
> Flying
> This creature doesn't untap during your untap step.
> At the beginning of your upkeep, you may pay {4}. If you do, untap this creature.

**P036b** — for `fliers` the engine would bring:
**Anvilwrought Raptor** {4} — Artifact Creature — Bird 2/1
> Flying
> First strike (This creature deals combat damage before creatures without first strike.)

---

### C037
**Sram, Senior Edificer** {1}{W} — Legendary Creature — Dwarf Advisor 2/2
> Whenever you cast an Aura, Equipment, or Vehicle spell, draw a card.

The engine says it looks for: `equipment`, `vehicles`, `auras`

**P037a** — for `auras` the engine would bring:
**Dub** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2, has first strike, and is a Knight in addition to its other types. (It deals combat damage before creatures without first strike.)

**P037b** — for `auras` the engine would bring:
**Brine Comber // Brinebound Gift** {1}{W}{U} — Creature — Spirit // Enchantment — Aura 1/1
> Whenever this creature enters or becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
> Disturb {W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Whenever this Aura enters or enchanted creature becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
> If this Aura would be put into a graveyard from anywhere, exile it instead.

**P037c** — for `vehicles` the engine would bring:
**Smuggler's Buggy** {4} — Artifact — Vehicle 5/5
> Hideaway 4 (When this artifact enters, look at the top four cards of your library, exile one face down, then put the rest on the bottom in a random order.)
> Whenever this Vehicle deals combat damage to a player, you may cast the exiled card without paying its mana cost. If you do, return this Vehicle to its owner's hand.
> Crew 2

**P037d** — for `vehicles` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P037e** — for `equipment` the engine would bring:
**Vulshok Battlegear** {3} — Artifact — Equipment
> Equipped creature gets +3/+3.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P037f** — for `equipment` the engine would bring:
**Copper Carapace** {1} — Artifact — Equipment
> Equipped creature gets +2/+2 and can't block.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C038
**Rite of Harmony** {G}{W} — Instant
> Whenever a creature or enchantment you control enters this turn, draw a card.
> Flashback {2}{G}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `enchantments`, `discard`, `mill`, `tokens`

**P038a** — for `enchantments` the engine would bring:
**Ranger Class** {1}{G} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, create a 2/2 green Wolf creature token.
> {1}{G}: Level 2
> Whenever you attack, put a +1/+1 counter on target attacking creature.
> {3}{G}: Level 3
> You may look at the top card of your library any time.
> You may cast creature spells from the top of your library.

**P038b** — for `enchantments` the engine would bring:
**Song of Freyalise** {1}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Until your next turn, creatures you control gain "{T}: Add one mana of any color."
> III — Put a +1/+1 counter on each creature you control. Those creatures gain vigilance, trample, and indestructible until end of turn.

**P038c** — for `discard` the engine would bring:
**Sanctum Spirit** {3}{W} — Creature — Spirit 3/2
> Lifelink
> Discard a historic card: This creature gains indestructible until end of turn. (Artifacts, legendaries, and Sagas are historic.)

**P038d** — for `discard` the engine would bring:
**Pursue the Past** {R}{W} — Sorcery
> You gain 2 life. You may discard a card. If you do, draw two cards.
> Flashback {2}{R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P038e** — for `mill` the engine would bring:
**Grapple with the Past** {1}{G} — Instant
> Mill three cards, then you may return a creature or land card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

**P038f** — for `mill` the engine would bring:
**Rapid Rescue** {G} — Instant
> Mill two cards. You may put a permanent card from among the milled cards into your hand. You gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

---

### C039
**Ian the Reckless** {1}{R} — Legendary Creature — Human Warrior 2/1
> Whenever Ian the Reckless attacks, if it's modified, you may have it deal damage equal to its power to you and any target. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `equipment`, `counters`, `auras`

**P039a** — for `auras` the engine would bring:
**Lavamancer's Skill** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "{T}: This creature deals 1 damage to target creature."
> As long as enchanted creature is a Wizard, it has "{T}: This creature deals 2 damage to target creature."

**P039b** — for `auras` the engine would bring:
**Fire Whip** {1}{R} — Enchantment — Aura
> Enchant creature you control
> Enchanted creature has "{T}: This creature deals 1 damage to any target."
> Sacrifice this Aura: It deals 1 damage to any target.

**P039c** — for `counters` the engine would bring:
**Marauding Dreadship** {2}{R} — Artifact — Vehicle 4/1
> Haste
> When this Vehicle enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P039d** — for `counters` the engine would bring:
**Frilled Sparkshooter** {3}{R} — Creature — Lizard Archer 3/3
> Reach, menace
> This creature enters with a +1/+1 counter on it if an opponent lost life this turn.

**P039e** — for `equipment` the engine would bring:
**Rover Blades** {3} — Artifact — Equipment Vehicle 2/2
> Double strike
> Equipped creature has double strike.
> Equip {4}
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn. Creatures can't be attached to other permanents.)

**P039f** — for `equipment` the engine would bring:
**Blazing Torch** {1} — Artifact — Equipment
> Equipped creature can't be blocked by Vampires or Zombies.
> Equipped creature has "{T}, Sacrifice Blazing Torch: Blazing Torch deals 2 damage to any target."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C040
**Dreg Recycler** {1}{B} — Creature — Phyrexian Beast 2/2
> {T}, Sacrifice an artifact or creature: Each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `sacrifice`, `death-trigger`

**P040a** — for `sacrifice` the engine would bring:
**Shilgengar, Sire of Famine** {3}{B}{B} — Legendary Creature — Elder Demon 6/6
> Flying
> Sacrifice another creature: Create a Blood token. If you sacrificed an Angel this way, create a number of Blood tokens equal to its toughness instead.
> {W/B}{W/B}{W/B}, Sacrifice six Blood tokens: Return each creature card from your graveyard to the battlefield with a finality counter on it. Those creatures are Vampires in addition to their other types.

**P040b** — for `sacrifice` the engine would bring:
**Sinkhole Surveyor** {1}{B} — Creature — Bird Scout 1/3
> Flying
> Whenever this creature attacks, you lose 1 life and this creature endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

**P040c** — for `death-trigger` the engine would bring:
**Front Porch Sentries** {1}{B} — Creature — Goblin Soldier 2/2
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

**P040d** — for `death-trigger` the engine would bring:
**Ozox, the Clattering King** {2}{B} — Legendary Creature — Skeleton Noble 3/2
> Ozox can't block.
> When Ozox dies, create Jumblebones, a legendary 2/1 black Skeleton creature token with "Jumblebones can't block" and "When Jumblebones leaves the battlefield, return target card named Ozox, the Clattering King from your graveyard to your hand."

---

### C041
**Stone Haven Outfitter** {1}{W} — Creature — Kor Artificer Ally 2/2
> Equipped creatures you control get +1/+1.
> Whenever an equipped creature you control dies, draw a card.

The engine says it looks for: `equipment`

**P041a** — for `equipment` the engine would bring:
**Darksteel Axe** {1} — Artifact — Equipment
> Indestructible (Effects that say "destroy" don't destroy this Equipment.)
> Equipped creature gets +2/+0.
> Equip {2}

**P041b** — for `equipment` the engine would bring:
**Heavy Mattock** {3} — Artifact — Equipment
> Equipped creature gets +1/+1.
> As long as equipped creature is a Human, it gets an additional +1/+1.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C042
**Geralf, Visionary Stitcher** {2}{U} — Legendary Creature — Human Wizard 1/4
> Zombies you control have flying.
> {U}, {T}, Sacrifice another nontoken creature: Create an X/X blue Zombie creature token, where X is the sacrificed creature's toughness.

The engine says it looks for: `tokens`, `tribe-zombie`, `high-toughness`, `death-trigger`

**P042a** — for `high-toughness` the engine would bring:
**Tide Drifter** {1}{U} — Creature — Eldrazi Drone 0/5
> Devoid (This card has no color.)
> Other colorless creatures you control get +0/+1.

**P042b** — for `high-toughness` the engine would bring:
**Glowing Anemone** {3}{U} — Creature — Jellyfish Beast 1/3
> When this creature enters, you may return target land to its owner's hand.

**P042c** — for `death-trigger` the engine would bring:
**Trapjaw Kelpie** {4}{G/U}{G/U} — Creature — Beast 3/3
> Flash
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P042d** — for `death-trigger` the engine would bring:
**Filigree Crawler** {4} — Artifact Creature — Insect 2/2
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.

**P042e** — for `tribe-zombie` the engine would bring:
**Mistform Ultimus** {3}{U} — Legendary Creature — Illusion 3/3
> Mistform Ultimus is every creature type (even if this card isn't on the battlefield).

**P042f** — for `tribe-zombie` the engine would bring:
**Diregraf Captain** {1}{U}{B} — Creature — Zombie Soldier 2/2
> Deathtouch
> Other Zombie creatures you control get +1/+1.
> Whenever another Zombie you control dies, target opponent loses 1 life.

---

### C043
**Marionette Master** {4}{B}{B} — Creature — Human Artificer 1/3
> Fabricate 3 (When this creature enters, put three +1/+1 counters on it or create three 1/1 colorless Servo artifact creature tokens.)
> Whenever an artifact you control is put into a graveyard from the battlefield, target opponent loses life equal to this creature's power.

The engine says it looks for: `artifacts`, `sacrifice`, `sac-outlet`

**P043a** — for `sacrifice` the engine would bring:
**Shelob's Ambush** {B} — Instant
> Target creature gets +1/+2 and gains deathtouch until end of turn. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P043b** — for `sacrifice` the engine would bring:
**HYDRA Disintegrator** {4}{B} — Artifact — Equipment
> When this Equipment enters, create a 2/1 black Villain creature token with menace, then attach this Equipment to it. (A creature with menace can't be blocked except by two or more creatures.)
> Equipped creature gets +3/+3.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P043c** — for `artifacts` the engine would bring:
**Etherwrought Page** {1}{W}{U}{B} — Artifact
> At the beginning of your upkeep, choose one —
> • You gain 2 life.
> • Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
> • Each opponent loses 1 life.

**P043d** — for `artifacts` the engine would bring:
**Aetherjacket** {3} — Artifact Creature — Thopter 2/1
> Flying, vigilance
> {2}, {T}, Sacrifice this creature: Destroy another target artifact. Activate only as a sorcery.

**P043e** — for `sac-outlet` the engine would bring:
**Malevolent Awakening** {1}{B}{B} — Enchantment
> {1}{B}{B}, Sacrifice a creature: Return target creature card from your graveyard to your hand.

**P043f** — for `sac-outlet` the engine would bring:
**Vampire Aristocrat** {2}{B} — Creature — Vampire Rogue Noble 2/2
> Sacrifice a creature: This creature gets +2/+2 until end of turn.

---

### C044
**Venomous Brutalizer** {2}{G}{G} — Creature — Phyrexian Knight 4/4
> Toxic 3 (Players dealt combat damage by this creature also get three poison counters.)
> When this creature enters, you may pay {1}{G}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `poison`, `counters`

**P044a** — for `poison` the engine would bring:
**Tainted Observer** {1}{G}{U} — Creature — Phyrexian Bird 2/3
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P044b** — for `poison` the engine would bring:
**Cystbearer** {2}{G} — Creature — Phyrexian Beast 2/3
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P044c** — for `counters` the engine would bring:
**Badgermole** {4}{G} — Creature — Badger Mole 4/4
> When this creature enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
> Creatures you control with +1/+1 counters on them have trample.

**P044d** — for `counters` the engine would bring:
**Lifecrafter's Gift** {3}{G} — Instant
> Put a +1/+1 counter on target creature, then put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

---

### C045
**Gristle Grinner** {4}{B} — Creature — Zombie 3/3
> Whenever a creature dies, this creature gets +2/+2 until end of turn.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P045a** — for `sacrifice` the engine would bring:
**Mudbutton Cursetosser** {B} — Creature — Goblin Warlock 2/1
> As an additional cost to cast this spell, behold a Goblin or pay {2}. (To behold a Goblin, choose a Goblin you control or reveal a Goblin card from your hand.)
> This creature can't block.
> When this creature dies, destroy target creature an opponent controls with power 2 or less.

**P045b** — for `sacrifice` the engine would bring:
**Deathbloom Thallid** {2}{B} — Creature — Fungus 3/2
> When this creature dies, create a 1/1 green Saproling creature token.

**P045c** — for `sac-outlet` the engine would bring:
**Vampire Warlord** {4}{B} — Creature — Vampire Warrior 4/2
> Sacrifice another creature: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

**P045d** — for `sac-outlet` the engine would bring:
**Silence the Echo** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or planeswalker or pay {3}.
> Destroy target creature or planeswalker.

---

### C046
**Altac Bloodseeker** {1}{R} — Creature — Human Berserker 2/1
> Whenever a creature an opponent controls dies, this creature gets +2/+0 and gains first strike and haste until end of turn. (It deals combat damage before creatures without first strike, and it can attack and {T} as soon as it comes under your control.)

The engine says it looks for: `removal`, `interaction`

**P046a** — for `removal` the engine would bring:
**Seismic Wave** {2}{R} — Instant
> Seismic Wave deals 2 damage to any target and 1 damage to each nonartifact creature target opponent controls.

**P046b** — for `removal` the engine would bring:
**Vulshok Sorcerer** {1}{R}{R} — Creature — Human Shaman Sorcerer 1/1
> Haste
> {T}: This creature deals 1 damage to any target.

**P046c** — for `interaction` the engine would bring:
**Igneous Inspiration** {2}{R} — Sorcery
> Igneous Inspiration deals 3 damage to any target.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P046d** — for `interaction` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

---

### C047
**Shifty Doppelganger** {2}{U} — Creature — Shapeshifter 1/1
> {3}{U}, Exile this creature: You may put a creature card from your hand onto the battlefield. If you do, that creature gains haste until end of turn. At the beginning of the next end step, sacrifice that creature. If you do, return this card to the battlefield.

The engine says it looks for: `etb`, `death-trigger`

**P047a** — for `death-trigger` the engine would bring:
**The Scarab God** {3}{U}{B} — Legendary Creature — God 5/5
> At the beginning of your upkeep, each opponent loses X life and you scry X, where X is the number of Zombies you control.
> {2}{U}{B}: Exile target creature card from a graveyard. Create a token that's a copy of it, except it's a 4/4 black Zombie.
> When The Scarab God dies, return it to its owner's hand at the beginning of the next end step.

**P047b** — for `death-trigger` the engine would bring:
**Slogurk, the Overslime** {1}{G}{U} — Legendary Creature — Ooze 3/3
> Trample
> Whenever a land card is put into your graveyard from anywhere, put a +1/+1 counter on Slogurk.
> Remove three +1/+1 counters from Slogurk: Return it to its owner's hand.
> When Slogurk leaves the battlefield, return up to three target land cards from your graveyard to your hand.

**P047c** — for `etb` the engine would bring:
**Monastery Messenger** {2/U}{2/R}{2/W} — Creature — Bird Scout 2/3
> Flying, vigilance
> When this creature enters, put up to one target noncreature, nonland card from your graveyard on top of your library.

**P047d** — for `etb` the engine would bring:
**Pondering Mage** {3}{U}{U} — Creature — Human Wizard 3/4
> When this creature enters, look at the top three cards of your library, then put them back in any order. You may shuffle. Draw a card.

---

### C048
**Ghostly Keybearer** {3}{U} — Creature — Spirit 3/3
> Flying
> Whenever this creature deals combat damage to a player, unlock a locked door of up to one target Room you control.

The engine says it looks for: `has:room`

**P048a** — for `has:room` the engine would bring:
**Underwater Tunnel // Slimy Aquarium** {U} // {3}{U} — Enchantment — Room // Enchantment — Room
> When you unlock this door, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, manifest dread, then put a +1/+1 counter on that creature.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P048b** — for `has:room` the engine would bring:
**Bottomless Pool // Locker Room** {U} // {4}{U} — Enchantment — Room // Enchantment — Room
> When you unlock this door, return up to one target creature to its owner's hand.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever one or more creatures you control deal combat damage to a player, draw a card.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

---

### C049
**Curse of the Pierced Heart** {1}{R} — Enchantment — Aura Curse
> Enchant player
> At the beginning of enchanted player's upkeep, this Aura deals 1 damage to that player or a planeswalker that player controls.

The engine says it looks for: `speed`

**P049a** — for `speed` the engine would bring:
**Outpace Oblivion** {2}{R} — Enchantment
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this enchantment enters, it deals 5 damage to up to one target creature or planeswalker.
> {2}, Sacrifice this enchantment: It deals 2 damage to each player who doesn't have max speed.

**P049b** — for `speed` the engine would bring:
**Tsagan, Raider Warlord** {R}{W}{B} — Legendary Creature — Dinosaur Berserker 1/4
> Double strike
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Whenever Tsagan attacks, creatures you control get +1/+0 until end of turn for each creature you control with first strike or double strike.
> Max speed — Tsagan has deathtouch and other creatures you control have first strike.

---

### C050
**Pirate Peddlers** {2}{B} — Creature — Human Pirate 2/2
> Deathtouch
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

The engine says it looks for: `sac-outlet`, `food`

**P050a** — for `food` the engine would bring:
**Feed the Cauldron** {2}{B} — Instant
> Destroy target creature with mana value 3 or less. If it's your turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P050b** — for `food` the engine would bring:
**Gluttonous Troll** {2}{B}{G} — Creature — Troll 3/3
> Trample
> When this creature enters, create a number of Food tokens equal to the number of opponents you have. (Food tokens are artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {1}{G}, Sacrifice another nonland permanent: This creature gets +2/+2 until end of turn.

**P050c** — for `sac-outlet` the engine would bring:
**Anje, Maid of Dishonor** {2}{B}{R} — Legendary Creature — Vampire 4/5
> Whenever Anje and/or one or more other Vampires you control enter, create a Blood token. This ability triggers only once each turn. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {2}, Sacrifice another creature or a Blood token: Each opponent loses 2 life and you gain 2 life.

**P050d** — for `sac-outlet` the engine would bring:
**Spark Reaper** {2}{B} — Creature — Zombie 2/3
> {3}, Sacrifice a creature or planeswalker: You gain 1 life and draw a card.

---

### C051
**March of the Returned** {3}{B} — Sorcery
> Return up to two target creature cards from your graveyard to your hand.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P051a** — for `discard` the engine would bring:
**Olivia, Mobilized for War** {1}{B}{R} — Legendary Creature — Vampire Knight 3/3
> Flying
> Whenever another creature you control enters, you may discard a card. If you do, put a +1/+1 counter on that creature, it gains haste until end of turn, and it becomes a Vampire in addition to its other types.

**P051b** — for `discard` the engine would bring:
**Grisly Survivor** {2}{B} — Creature — Minotaur Warrior 2/3
> Whenever you cycle or discard a card, this creature gets +2/+0 until end of turn.

**P051c** — for `graveyard` the engine would bring:
**Miasma Demon** {4}{B}{B} — Creature — Demon 5/4
> Flying
> When this creature enters, you may discard any number of cards. When you do, up to that many target creatures each get -2/-2 until end of turn.

**P051d** — for `graveyard` the engine would bring:
**Izoni, Center of the Web** {4}{B}{G} — Legendary Creature — Elf Detective 5/4
> Menace
> Whenever Izoni enters or attacks, you may collect evidence 4. If you do, create two 2/1 black and green Spider creature tokens with reach and menace.
> Sacrifice four tokens: Surveil 2, then draw two cards. You gain 2 life.

**P051e** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P051f** — for `mill` the engine would bring:
**Screaming Phantom** {2}{B} — Creature — Spirit 2/2
> Flying
> Whenever this creature attacks, mill a card. (Put the top card of your library into your graveyard.)

---

### C052
**Jeskai Sage** {1}{U} — Creature — Human Monk 1/1
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature dies, draw a card.

The engine says it looks for: `noncreature`, `sac-outlet`

**P052a** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

**P052b** — for `sac-outlet` the engine would bring:
**Jason Bright, Glowing Prophet** {2}{U} — Legendary Creature — Zombie Mutant Advisor 2/3
> Whenever a Zombie or Mutant you control dies, if its power was different from its base power, draw a card.
> Come Fly With Me — {2}, Sacrifice a creature: Put a +1/+1 counter on target creature you control. It gains flying until end of turn.

**P052c** — for `noncreature` the engine would bring:
**Vanish from Sight** {3}{U} — Instant
> Target nonland permanent's owner puts it on their choice of the top or bottom of their library. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P052d** — for `noncreature` the engine would bring:
**Civic Saber** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 for each of its colors.
> Equip {1}

---

### C053
**Ulvenwald Hydra** {4}{G}{G} — Creature — Hydra */*
> Reach
> Ulvenwald Hydra's power and toughness are each equal to the number of lands you control.
> When this creature enters, you may search your library for a land card, put it onto the battlefield tapped, then shuffle.

The engine says it looks for: `landfall`

**P053a** — for `landfall` the engine would bring:
**Reap and Sow** {3}{G} — Sorcery
> Choose one —
> • Destroy target land.
> • Search your library for a land card, put that card onto the battlefield, then shuffle.
> Entwine {1}{G} (Choose both if you pay the entwine cost.)

**P053b** — for `landfall` the engine would bring:
**Primal Growth** {2}{G} — Sorcery
> Kicker—Sacrifice a creature. (You may sacrifice a creature in addition to any other costs as you cast this spell.)
> Search your library for a basic land card, put that card onto the battlefield, then shuffle. If this spell was kicked, instead search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

---

### C054
**Gandalf, Goblins' Bane // Flameshape** {2}{R} // {1}{R} — Legendary Creature — Avatar Wizard // Sorcery — Adventure 2/3
> Whenever you cast a noncreature spell, Gandalf gets +1/+1 until end of turn and deals 1 damage to each opponent. // Look at the top two cards of your library and exile them face down. For as long as they remain exiled, you may play them if you control a Wizard.

The engine says it looks for: `noncreature`, `tribe-wizard`

**P054a** — for `noncreature` the engine would bring:
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

**P054b** — for `noncreature` the engine would bring:
**Medic's Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying and "Whenever this creature attacks, you gain 1 life."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P054c** — for `tribe-wizard` the engine would bring:
**Noggle Hedge-Mage** {2}{U/R} — Creature — Noggle Wizard 2/2
> When this creature enters, if you control two or more Islands, you may tap two target permanents.
> When this creature enters, if you control two or more Mountains, you may have this creature deal 2 damage to target player or planeswalker.

**P054d** — for `tribe-wizard` the engine would bring:
**Skoa, Embermage** {4}{R}{R} — Legendary Creature — Goblin Wizard 4/4
> When Skoa enters, it deals 4 damage to any target.
> Grandeur — Discard another card named Skoa, Embermage, Sacrifice two Mountains: Skoa deals 4 damage to any target.

---

### C055
**Servant of the Scale** {G} — Creature — Human Soldier 0/0
> This creature enters with a +1/+1 counter on it.
> When this creature dies, put X +1/+1 counters on target creature you control, where X is the number of +1/+1 counters on this creature.

The engine says it looks for: `counters`, `sac-outlet`

**P055a** — for `counters` the engine would bring:
**Additive Evolution** {3}{G}{G} — Enchantment
> When this enchantment enters, create a 0/0 green and blue Fractal creature token. Put three +1/+1 counters on it.
> At the beginning of combat on your turn, put a +1/+1 counter on target creature you control. It gains vigilance until end of turn.

**P055b** — for `counters` the engine would bring:
**Mirkwood Nurturer** {2}{G/U} — Creature — Elf Ranger 3/2
> When this creature enters, return up to one other target permanent you control to its owner's hand. If you do, put a +1/+1 counter on this creature.

**P055c** — for `sac-outlet` the engine would bring:
**Tend the Pests** {B}{G} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Create X 1/1 black and green Pest creature tokens with "When this token dies, you gain 1 life," where X is the sacrificed creature's power.

**P055d** — for `sac-outlet` the engine would bring:
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

---

### C056
**Mila, Crafty Companion // Lukka, Wayward Bonder** {1}{W}{W} — Legendary Creature — Fox // Legendary Planeswalker — Lukka 2/3
> Whenever an opponent attacks one or more planeswalkers you control, put a loyalty counter on each planeswalker you control.
> Whenever a permanent you control becomes the target of a spell or ability an opponent controls, you may draw a card. // +1: You may discard a card. If you do, draw a card. If a creature card was discarded this way, draw two cards instead.
> −2: Return target creature card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of your next upkeep.
> −7: You get an emblem with "Whenever a creature you control enters, it deals damage equal to its power to any target."

The engine says it looks for: `graveyard`, `planeswalkers`

**P056a** — for `planeswalkers` the engine would bring:
**Chandra, Legacy of Fire** {4}{R} — Legendary Planeswalker — Chandra
> At the beginning of your end step, Chandra deals X damage to each opponent, where X is the number of planeswalkers you control.
> +1: Add {R} for each planeswalker you control.
> 0: Remove a loyalty counter from each of any number of permanents you control. Exile that many cards from the top of your library. You may play them this turn.

**P056b** — for `planeswalkers` the engine would bring:
**The Wanderer** {3}{W} — Legendary Planeswalker
> Prevent all noncombat damage that would be dealt to you and other permanents you control.
> −2: Exile target creature with power 4 or greater.

**P056c** — for `graveyard` the engine would bring:
**Big Wheel** {2}{R} — Artifact — Vehicle 4/4
> Trample
> When this Vehicle enters, you may discard a card. If you do, draw a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P056d** — for `graveyard` the engine would bring:
**Sunscourge Champion** {2}{W} — Creature — Human Wizard 2/3
> When this creature enters, you gain life equal to its power.
> Eternalize—{2}{W}{W}, Discard a card. ({2}{W}{W}, Discard a card, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Wizard with no mana cost. Eternalize only as a sorcery.)

---

### C057
**Ballad of the Black Flag** {1}{U}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III — Mill three cards. You may put a historic card from among them into your hand. (Artifacts, legendaries, and Sagas are historic.)
> IV — Historic spells you cast this turn cost {2} less to cast.

The engine says it looks for: `artifacts`, `graveyard-ability`

**P057a** — for `graveyard-ability` the engine would bring:
**Oona's Grace** {2}{U} — Instant
> Target player draws a card.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P057b** — for `graveyard-ability` the engine would bring:
**Uchbenbak, the Great Mistake** {3}{U}{B} — Legendary Creature — Skeleton Horror 6/4
> Vigilance, menace
> Descend 8 — {4}{U}{B}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if there are eight or more permanent cards in your graveyard and only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

**P057c** — for `artifacts` the engine would bring:
**Ecologist's Terrarium** {2} — Artifact
> When this artifact enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}, Sacrifice this artifact: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P057d** — for `artifacts` the engine would bring:
**Synod Sanctum** {1} — Artifact
> {2}, {T}: Exile target permanent you control.
> {2}, Sacrifice this artifact: Return all cards exiled with this artifact to the battlefield under your control.

---

### C058
**Reckless Bushwhacker** {2}{R} — Creature — Goblin Warrior Ally 2/1
> Surge {1}{R} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
> Haste
> When this creature enters, if its surge cost was paid, other creatures you control get +1/+0 and gain haste until end of turn.

The engine says it looks for: `spells`, `second-spell`

**P058a** — for `spells` the engine would bring:
**Redirect Lightning** {R} — Instant — Lesson
> As an additional cost to cast this spell, pay 5 life or pay {2}.
> Change the target of target spell or ability with a single target.

**P058b** — for `spells` the engine would bring:
**Judgment Bolt** {3}{R} — Instant
> Judgment Bolt deals 5 damage to target creature and X damage to that creature's controller, where X is the number of Equipment you control.

**P058c** — for `second-spell` the engine would bring:
**Chemister's Trick** {U}{R} — Instant
> Target creature you don't control gets -2/-0 until end of turn and attacks this turn if able.
> Overload {3}{U}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

**P058d** — for `second-spell` the engine would bring:
**Thud** {R} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Thud deals damage equal to the sacrificed creature's power to any target.

---

### C059
**Ravenous Necrotitan** {2}{B}{B} — Creature — Phyrexian Horror 6/6
> Corrupted — When this creature enters, sacrifice a creature unless an opponent has three or more poison counters.

The engine says it looks for: `poison`, `tokens`

**P059a** — for `poison` the engine would bring:
**Necrogen Rotpriest** {2}{B}{G} — Creature — Phyrexian Zombie Cleric 1/5
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
> Whenever a creature you control with toxic deals combat damage to a player, that player gets an additional poison counter.
> {1}{B}{G}: Target creature you control with toxic gains deathtouch until end of turn.

**P059b** — for `poison` the engine would bring:
**Kozilek, Compleated** {8}{C/P}{C/P} — Legendary Creature — Phyrexian Eldrazi 12/12
> ({C/P} can be paid with either {C} or 2 life.)
> When you cast this spell, each opponent gets two poison counters, then each opponent with more than two cards in hand discards cards equal to the difference.
> Annihinfect (Whenever this creature attacks, defending player sacrifices a permanent for each poison counter they have.)

**P059c** — for `tokens` the engine would bring:
**Ultron, Unlimited** {1}{U}{B} — Legendary Artifact Creature — Robot Villain 2/2
> Flying
> Whenever Ultron attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever a creature you control connives, you may pay {1}. If you do, create a 2/2 colorless Robot Villain artifact creature token.

**P059d** — for `tokens` the engine would bring:
**Joo Dee, One of Many** {1}{B} — Creature — Human Advisor 2/2
> {B}, {T}: Surveil 1. Create a token that's a copy of this creature, then sacrifice an artifact or creature. Activate only as a sorcery. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

---

### C060
**Venerated Rotpriest** {G} — Creature — Phyrexian Druid 1/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever a creature you control becomes the target of a spell, target opponent gets a poison counter.

The engine says it looks for: `heroic`, `poison`

**P060a** — for `heroic` the engine would bring:
**Earthbrawn** {1}{G} — Instant
> Target creature gets +3/+3 until end of turn.
> Reinforce 1—{1}{G} ({1}{G}, Discard this card: Put a +1/+1 counter on target creature.)

**P060b** — for `heroic` the engine would bring:
**Witch's Web** {1}{G} — Instant
> Target creature gets +3/+3 and gains reach until end of turn. Untap it.

**P060c** — for `poison` the engine would bring:
**Melira, Sylvok Outcast** {1}{G} — Legendary Creature — Human Scout 2/2
> You can't get poison counters.
> Creatures you control can't have -1/-1 counters put on them.
> Creatures your opponents control lose infect.

**P060d** — for `poison` the engine would bring:
**Marsh Viper** {3}{G} — Creature — Snake 1/2
> Whenever this creature deals damage to a player, that player gets two poison counters. (A player with ten or more poison counters loses the game.)

---

### C061
**Bioessence Hydra** {3}{G}{U} — Creature — Hydra Mutant 4/4
> Trample
> This creature enters with a +1/+1 counter on it for each loyalty counter on planeswalkers you control.
> Whenever one or more loyalty counters are put on planeswalkers you control, put that many +1/+1 counters on this creature.

The engine says it looks for: `planeswalkers`

**P061a** — for `planeswalkers` the engine would bring:
**Garruk, Apex Predator** {5}{B}{G} — Legendary Planeswalker — Garruk
> +1: Destroy another target planeswalker.
> +1: Create a 3/3 black Beast creature token with deathtouch.
> −3: Destroy target creature. You gain life equal to its toughness.
> −8: Target opponent gets an emblem with "Whenever a creature attacks you, it gets +5/+5 and gains trample until end of turn."

**P061b** — for `planeswalkers` the engine would bring:
**Oko, Lorwyn Liege // Oko, Shadowmoor Scion** {2}{U} — Legendary Planeswalker — Oko // Legendary Planeswalker — Oko
> At the beginning of your first main phase, you may pay {G}. If you do, transform Oko.
> +2: Up to one target creature gains all creature types. (This effect doesn't end.)
> +1: Target creature gets -2/-0 until your next turn. // At the beginning of your first main phase, you may pay {U}. If you do, transform Oko.
> −1: Mill three cards. You may put a permanent card from among them into your hand.
> −3: Create two 3/3 green Elk creature tokens.
> −6: Choose a creature type. You get an emblem with "Creatures you control of the chosen type get +3/+3 and have vigilance and hexproof."

---

### C062
**Laccolith Whelp** {R} — Creature — Beast 1/1
> Whenever this creature becomes blocked, you may have it deal damage equal to its power to target creature. If you do, this creature assigns no combat damage this turn.

The engine says it looks for: `buff`

**P062a** — for `buff` the engine would bring:
**Frillscare Mentor** {2}{R} — Creature — Human Warrior 3/2
> When this creature enters, put a menace counter on target non-Human creature you control. (It can't be blocked except by two or more creatures.)
> {2}{R}, {T}: Put a +1/+1 counter on each creature you control with menace.

**P062b** — for `buff` the engine would bring:
**Crystal Slipper** {1}{R} — Artifact — Equipment
> Equipped creature gets +1/+0 and has haste.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C063
**The Mighty Thor, Jane Foster** {1}{W}{U} — Legendary Creature — Human God Hero 3/3
> Flying
> Whenever The Mighty Thor attacks, exile up to one target nontoken artifact or creature, then return that card to the battlefield tapped under its owner's control.
> Whenever an Equipment you control enters, draw a card.

The engine says it looks for: `artifacts`, `equipment`, `etb`

**P063a** — for `equipment` the engine would bring:
**Ancestral Katana** {1}{W} — Artifact — Equipment
> Whenever a Samurai or Warrior you control attacks alone, you may pay {1}. When you do, attach this Equipment to it.
> Equipped creature gets +2/+1.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P063b** — for `equipment` the engine would bring:
**Glaive of the Guildpact** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 for each Gate you control and has vigilance and menace. (A creature with menace can't be blocked except by two or more creatures.)
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P063c** — for `artifacts` the engine would bring:
**Detective's Satchel** {2}{U}{R} — Artifact
> When this artifact enters, investigate twice. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {T}: Create a 1/1 colorless Thopter artifact creature token with flying. Activate only if you've sacrificed an artifact this turn.

**P063d** — for `artifacts` the engine would bring:
**Mnemonic Sphere** {1}{U} — Artifact
> {1}{U}, Sacrifice this artifact: Draw two cards.
> Channel — {U}, Discard this card: Draw a card.

**P063e** — for `etb` the engine would bring:
**Vexing Drone** {1}{W} — Artifact Creature — Borg 2/2
> When this creature enters, tap target creature an opponent controls.

**P063f** — for `etb` the engine would bring:
**Neurok Familiar** {1}{U} — Creature — Bird 1/1
> Flying
> When this creature enters, reveal the top card of your library. If it's an artifact card, put it into your hand. Otherwise, put it into your graveyard.

---

### C064
**Prismatic Strands** {2}{W} — Instant
> Prevent all damage that sources of the color of your choice would deal this turn.
> Flashback—Tap an untapped white creature you control. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`, `has:creature+white`

**P064a** — for `discard` the engine would bring:
**Patient Instructor** {2}{W/U} — Creature — Human Citizen 2/2
> Vigilance
> When this creature enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P064b** — for `discard` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

**P064c** — for `mill` the engine would bring:
**Ark of Hunger** {2}{R}{W} — Artifact
> Whenever one or more cards leave your graveyard, this artifact deals 1 damage to each opponent and you gain 1 life.
> {T}: Mill a card. You may play that card this turn.

**P064d** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P064e** — for `has:creature+white` the engine would bring:
**Vizkopa Confessor** {3}{W}{B} — Creature — Human Cleric 1/3
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
> When this creature enters, pay any amount of life. Target opponent reveals that many cards from their hand. You choose one of them and exile it.

**P064f** — for `has:creature+white` the engine would bring:
**Porcelain Legionnaire** {2}{W/P} — Artifact Creature — Phyrexian Soldier 3/1
> ({W/P} can be paid with either {W} or 2 life.)
> First strike

---

### C065
**Glitch Interpreter** {2}{U} — Creature — Human Wizard 2/3
> When this creature enters, if you control no face-down permanents, return this creature to its owner's hand and manifest dread.
> Whenever one or more colorless creatures you control deal combat damage to a player, draw a card.

The engine says it looks for: `morph`, `colorless`

**P065a** — for `morph` the engine would bring:
**Scarlet Witch, Chaotic Avenger** {2}{U}{R} — Legendary Creature — Mutant Warlock Hero 3/3
> Flying
> Whenever Scarlet Witch deals combat damage to a player, look at the top two cards of your library, then exile them face down. Then you may cast a Hero or noncreature spell from among cards exiled with Scarlet Witch without paying its mana cost.

**P065b** — for `morph` the engine would bring:
**Belltoll Dragon** {5}{U} — Creature — Dragon 3/3
> Flying, hexproof
> Megamorph {5}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
> When this creature is turned face up, put a +1/+1 counter on each other Dragon creature you control.

**P065c** — for `colorless` the engine would bring:
**Thaumaton Torpedo** {1} — Artifact
> {6}, {T}, Sacrifice this artifact: Destroy target nonland permanent. This ability costs {3} less to activate if you attacked with a Spacecraft this turn.

**P065d** — for `colorless` the engine would bring:
**Ticket Tortoise** {2} — Artifact Creature — Turtle 3/1
> Defender
> When this creature enters, if an opponent controls more lands than you, you create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C066
**Screaming Swarm** {5}{U} — Creature — Bird Horror 4/4
> Flying
> Whenever you attack with one or more creatures, target player mills that many cards. (To mill a card, a player puts the top card of their library into their graveyard.)
> {2}{U}: Put this card from your graveyard into your library second from the top.

The engine says it looks for: `discard`, `mill`

**P066a** — for `mill` the engine would bring:
**Saprazzan Breaker** {4}{U} — Creature — Beast 3/3
> {U}: Mill a card. If a land card was milled this way, this creature can't be blocked this turn.

**P066b** — for `mill` the engine would bring:
**Aberrant Researcher // Perfected Form** {3}{U} — Creature — Human Insect // Creature — Insect Horror 3/2
> Flying
> At the beginning of your upkeep, mill a card. If an instant or sorcery card was milled this way, transform this creature. (To mill a card, put the top card of your library into your graveyard.) // Flying

**P066c** — for `discard` the engine would bring:
**Bonded Fetch** {2}{U} — Creature — Homunculus 0/2
> Defender, haste
> {T}: Draw a card, then discard a card.

**P066d** — for `discard` the engine would bring:
**Dragonborn Looter** {1}{U} — Creature — Dragon Rogue 1/2
> {1}, {T}: Draw a card, then discard a card.

---

### C067
**Moggcatcher** {2}{R}{R} — Creature — Human Mercenary 2/2
> {3}, {T}: Search your library for a Goblin permanent card, put it onto the battlefield, then shuffle.

The engine says it looks for: `tribe-goblin`

**P067a** — for `tribe-goblin` the engine would bring:
**Sanar, Unfinished Genius // Wild Idea** {U}{R} // {3}{U}{R} — Legendary Creature — Goblin Sorcerer // Sorcery 0/4
> Sanar enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}: Create a Treasure token. Activate only if you've cast an instant or sorcery spell this turn. // Search your library for an instant or sorcery card, reveal it, put it into your hand, then shuffle.

**P067b** — for `tribe-goblin` the engine would bring:
**Goblin Gardener** {3}{R} — Creature — Goblin 2/1
> When this creature dies, destroy target land.

---

### C068
**Kylox's Voltstrider** {1}{U}{R} — Artifact — Vehicle 4/4
> Collect evidence 6: This Vehicle becomes an artifact creature until end of turn.
> Whenever this Vehicle attacks, you may cast an instant or sorcery spell from among cards exiled with it. If that spell would be put into a graveyard, put it on the bottom of its owner's library instead.
> Crew 2

The engine says it looks for: `graveyard`, `spells`, `mill`, `discard`

**P068a** — for `spells` the engine would bring:
**Engulfing Eruption** {2}{R}{R} — Sorcery
> Engulfing Eruption deals 5 damage to target creature.

**P068b** — for `spells` the engine would bring:
**Timeline Inquiry** {3}{U} — Instant
> Teamwork 2 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 2 or more.)
> Draw three cards. Then discard a card unless this spell was cast using teamwork.

**P068c** — for `discard` the engine would bring:
**Vengeful Possession** {2}{R} — Sorcery
> Gain control of target creature until end of turn. Untap it. It gains haste until end of turn. You may discard a card. If you do, draw a card.

**P068d** — for `discard` the engine would bring:
**Reckless Scholar** {2}{U} — Creature — Human Wizard 2/1
> {T}: Target player draws a card, then discards a card.

**P068e** — for `mill` the engine would bring:
**Pelargir Survivor** {1}{U} — Creature — Human Peasant 1/3
> {T}: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell.
> {5}{U}, {T}: Target player mills three cards. (They put the top three cards of their library into their graveyard.)

**P068f** — for `mill` the engine would bring:
**Devourer of Memory** {U}{B} — Creature — Nightmare 2/1
> Whenever one or more cards are put into your graveyard from your library, this creature gets +1/+1 until end of turn and can't be blocked this turn.
> {1}{U}{B}: Mill a card.

---

### C069
**Prudent Fateseer // Peer Review** {1}{W/U}{W/U} // {2}{W/U} — Creature — Dwarf Wizard // Sorcery 1/4
> This creature enters prepared.
> Whenever you scry or surveil, creatures you control get +1/+0 until end of turn. This ability triggers only once each turn. // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

The engine says it looks for: `scry`

**P069a** — for `scry` the engine would bring:
**Bronze Walrus** {3} — Artifact Creature — Walrus 2/2
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> {T}: Add one mana of any color.

**P069b** — for `scry` the engine would bring:
**Memory Drain** {2}{U}{U} — Instant
> Counter target spell. Scry 2.

---

### C070
**Ghostly Pilferer** {1}{U} — Creature — Spirit Rogue 2/1
> Whenever this creature becomes untapped, you may pay {2}. If you do, draw a card.
> Whenever an opponent casts a spell from anywhere other than their hand, draw a card.
> Discard a card: This creature can't be blocked this turn.

The engine says it looks for: `discard`, `untap`, `graveyard-ability`

**P070a** — for `untap` the engine would bring:
**Tideforce Elemental** {2}{U} — Creature — Elemental 2/1
> {U}, {T}: You may tap or untap another target creature.
> Landfall — Whenever a land you control enters, you may untap this creature.

**P070b** — for `untap` the engine would bring:
**Merrow Reejerey** {2}{U} — Creature — Merfolk Soldier 2/2
> Other Merfolk creatures you control get +1/+1.
> Whenever you cast a Merfolk spell, you may tap or untap target permanent.

**P070c** — for `graveyard-ability` the engine would bring:
**Voidwing Hybrid** {U}{B} — Creature — Phyrexian Bat 2/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When you proliferate, return this card from your graveyard to your hand.

**P070d** — for `graveyard-ability` the engine would bring:
**Advanced Stitchwing** {3}{U}{U} — Creature — Zombie Horror 3/4
> Flying
> {2}{U}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P070e** — for `discard` the engine would bring:
**Gran-Gran** {U} — Legendary Creature — Human Peasant Ally 1/2
> Whenever Gran-Gran becomes tapped, draw a card, then discard a card.
> Noncreature spells you cast cost {1} less to cast as long as there are three or more Lesson cards in your graveyard.

**P070f** — for `discard` the engine would bring:
**Prognostic Sphinx** {3}{U}{U} — Creature — Sphinx 3/5
> Flying
> Discard a card: This creature gains hexproof until end of turn. Tap it.
> Whenever this creature attacks, scry 3.
