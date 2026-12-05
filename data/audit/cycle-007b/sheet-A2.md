# Pairing audit cycle-007b, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-007b/A2.txt.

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

### C071
**Enigma Drake** {1}{U}{R} — Creature — Drake */4
> Flying
> Enigma Drake's power is equal to the number of instant and sorcery cards in your graveyard.

The engine says it looks for: `graveyard`, `spells`

**P071a** — for `graveyard` the engine would bring:
**Drastic Revelation** {2}{U}{B}{R} — Sorcery
> Discard your hand. Draw seven cards, then discard three cards at random.

**P071b** — for `graveyard` the engine would bring:
**Soul Ransom** {2}{U}{B} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> Discard two cards: This Aura's controller sacrifices it, then draws two cards. Only your opponents may activate this ability.

**P071c** — for `spells` the engine would bring:
**No More Lies** {W}{U} — Instant
> Counter target spell unless its controller pays {3}. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

**P071d** — for `spells` the engine would bring:
**Mystic Meditation** {3}{U} — Sorcery
> Draw three cards. Then discard two cards unless you discard a creature card.

---

### C072
**Vaan, Street Thief** {2}{R} — Legendary Creature — Human Scout 2/2
> Whenever one or more Scouts, Pirates, and/or Rogues you control deal combat damage to a player, exile the top card of that player's library. You may cast it. If you don't, create a Treasure token.
> Whenever you cast a spell you don't own, put a +1/+1 counter on each Scout, Pirate, and Rogue you control.

The engine says it looks for: `tribe-scout|pirate|rogue`, `steal`

**P072a** — for `steal` the engine would bring:
**Shackles of Treachery** {2}{R} — Sorcery
> Gain control of target creature until end of turn. Untap that creature. Until end of turn, it gains haste and "Whenever this creature deals damage, destroy target Equipment attached to it."

**P072b** — for `steal` the engine would bring:
**Kellogg, Dangerous Mind** {1}{B}{R} — Legendary Creature — Human Mercenary 3/2
> First strike, haste
> Whenever Kellogg attacks, create a Treasure token.
> Sacrifice five Treasures: Gain control of target creature for as long as you control Kellogg. Activate only as a sorcery.

**P072c** — for `tribe-scout|pirate|rogue` the engine would bring:
**Goatnapper** {2}{R} — Creature — Goblin Rogue 2/2
> When this creature enters, untap target Goat and gain control of it until end of turn. It gains haste until end of turn.

**P072d** — for `tribe-scout|pirate|rogue` the engine would bring:
**Canyon Lurkers** {4}{R} — Creature — Human Rogue 5/2
> Morph {3}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C073
**Bard's Company** {2}{W}{U} — Creature — Human Citizen 2/3
> You may cast this spell as though it had flash if you control a Human.
> Other creatures you control get +1/+1.
> Whenever this creature enters or attacks, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

The engine says it looks for: `tribe-human`, `graveyard-ability`

**P073a** — for `tribe-human` the engine would bring:
**Azure Mage** {1}{U} — Creature — Human Wizard 2/1
> {3}{U}: Draw a card.

**P073b** — for `tribe-human` the engine would bring:
**Odric, Master Tactician** {2}{W}{W} — Legendary Creature — Human Soldier 3/4
> First strike (This creature deals combat damage before creatures without first strike.)
> Whenever Odric and at least three other creatures attack, you choose which creatures block this combat and how those creatures block.

**P073c** — for `graveyard-ability` the engine would bring:
**There's Coffee in that Nebula** {1}{W} — Sorcery
> Look at the top five cards of your library. You may reveal a Plains card or nonland permanent card with mana value 3 or less from among them and put it into your hand. Put the rest on the bottom in a random order.
> Beam me up {2}{W} (You may cast this card from your graveyard for {2}{W} if you also return a creature you control to its owner's hand. Then exile this spell.)

**P073d** — for `graveyard-ability` the engine would bring:
**Goldmeadow Nomad** {W} — Creature — Kithkin Scout 1/2
> {W}, Exile this card from your graveyard: Create a 1/1 green and white Kithkin creature token. Activate only as a sorcery.

---

### C074
**Song of Inspiration** {3}{G}{G} — Instant
> Choose up to two target permanent cards in your graveyard. Roll a d20 and add the total mana value of those cards.
> 1—14 | Return those cards to your hand.
> 15+ | Return those cards to your hand. You gain life equal to their total mana value.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P074a** — for `graveyard` the engine would bring:
**Flotsam // Jetsam** {1}{G/U} // {4}{U/B}{U/B} — Instant // Sorcery
> Mill three cards. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.") // Each opponent mills three cards, then you may cast a spell from each opponent's graveyard without paying its mana cost. If a spell cast this way would be put into a graveyard, exile it instead.

**P074b** — for `graveyard` the engine would bring:
**Patchwork Gnomes** {3} — Artifact Creature — Gnome 2/1
> Discard a card: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

**P074c** — for `discard` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P074d** — for `discard` the engine would bring:
**Key to the Side-Door** {1} — Artifact
> {2}, {T}: Target creature can't be blocked this turn.
> {1}, {T}, Discard a legendary card with the same name as a legendary permanent you control: Draw two cards.

**P074e** — for `mill` the engine would bring:
**Avatar Destiny** {2}{G}{G} — Enchantment — Aura
> Enchant creature you control
> Enchanted creature gets +1/+1 for each creature card in your graveyard and is an Avatar in addition to its other types.
> When enchanted creature dies, mill cards equal to its power. Return this card to its owner's hand and up to one creature card milled this way to the battlefield under your control.

**P074f** — for `mill` the engine would bring:
**Glowing One** {2}{G} — Creature — Zombie Mutant 2/2
> Deathtouch
> Whenever this creature deals combat damage to a player, they get four rad counters.
> Whenever a player mills a nonland card, you gain 1 life.

---

### C075
**Seven-Tail Mentor** {3}{W} — Creature — Fox Samurai 2/3
> When this creature enters or dies, put a +1/+1 counter on target creature or Vehicle you control.

The engine says it looks for: `vehicles`, `sac-outlet`

**P075a** — for `vehicles` the engine would bring:
**Sky Skiff** {2} — Artifact — Vehicle 2/3
> Flying
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P075b** — for `vehicles` the engine would bring:
**Thundering Chariot** {4} — Artifact — Vehicle 3/3
> First strike, trample, haste
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P075c** — for `sac-outlet` the engine would bring:
**Pitiless Pontiff** {W}{B} — Creature — Vampire Cleric 2/2
> {1}, Sacrifice another creature: This creature gains deathtouch and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P075d** — for `sac-outlet` the engine would bring:
**Angelic Purge** {2}{W} — Sorcery
> As an additional cost to cast this spell, sacrifice a permanent.
> Exile target artifact, creature, or enchantment.

---

### C076
**Goggles of Night** {1}{U} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, scry 1, then draw a card. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `fliers`, `evasion-granting`

**P076a** — for `fliers` the engine would bring:
**Zephyr Sprite** {U} — Creature — Faerie 1/1
> Flying

**P076b** — for `fliers` the engine would bring:
**Scion of Ugin** {6} — Creature — Dragon Spirit 4/4
> Flying

**P076c** — for `evasion-granting` the engine would bring:
**Irenicus's Vile Duplication** {3}{U} — Sorcery
> Create a token that's a copy of target creature you control, except the token has flying and it isn't legendary.

**P076d** — for `evasion-granting` the engine would bring:
**Wingspan Stride** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has flying.
> {2}{U}: Return this Aura to its owner's hand.

---

### C077
**Jet, Rebel Leader** {3}{W} — Legendary Creature — Human Rebel Ally 3/4
> Whenever Jet attacks, look at the top five cards of your library. You may put a creature card with mana value 3 or less from among them onto the battlefield tapped and attacking. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `has:creature+mv<=3`

**P077a** — for `has:creature+mv<=3` the engine would bring:
**Battlefield Raptor** {W} — Creature — Bird 1/2
> Flying, first strike

**P077b** — for `has:creature+mv<=3` the engine would bring:
**Capashen Knight** {1}{W} — Creature — Human Knight 1/1
> First strike (This creature deals combat damage before creatures without first strike.)
> {1}{W}: This creature gets +1/+0 until end of turn.

---

### C078
**Cloak of Feathers** {U} — Sorcery
> Target creature gains flying until end of turn.
> Draw a card.

The engine says it looks for: `saboteur`

**P078a** — for `saboteur` the engine would bring:
**Jeskai Shrinekeeper** {2}{U}{R}{W} — Creature — Dragon 3/3
> Flying, haste
> Whenever this creature deals combat damage to a player, you gain 1 life and draw a card.

**P078b** — for `saboteur` the engine would bring:
**Covert Technician** {2}{U} — Artifact Creature — Human Ninja 2/4
> Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may put an artifact card with mana value less than or equal to that damage from your hand onto the battlefield.

---

### C079
**Qarsi Revenant** {1}{B}{B} — Creature — Vampire 3/3
> Flying, deathtouch, lifelink
> Renew — {2}{B}, Exile this card from your graveyard: Put a flying counter, a deathtouch counter, and a lifelink counter on target creature. Activate only as a sorcery.

The engine says it looks for: `discard`, `mill`

**P079a** — for `discard` the engine would bring:
**Lethal Scheme** {2}{B}{B} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Destroy target creature or planeswalker. Each creature that convoked this spell connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P079b** — for `discard` the engine would bring:
**Mindslicer** {2}{B}{B} — Creature — Horror 4/3
> When this creature dies, each player discards their hand.

**P079c** — for `mill` the engine would bring:
**Deathcap Marionette** {1}{B} — Creature — Fungus 1/1
> Deathtouch
> When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P079d** — for `mill` the engine would bring:
**Summon Undead** {4}{B} — Sorcery
> You may mill three cards. Then return a creature card from your graveyard to the battlefield. (To mill a card, put the top card of your library into your graveyard.)

---

### C080
**Adéwalé, Breaker of Chains** {1}{U}{B} — Legendary Creature — Human Assassin Pirate 4/1
> When Adéwalé enters, reveal the top six cards of your library. Put an Assassin, Pirate, or Vehicle card from among them into your hand and the rest on the bottom of your library in a random order.
> Whenever a Vehicle you control deals combat damage to a player, you may return this card from your graveyard to your hand.

The engine says it looks for: `discard`, `mill`, `vehicles`, `tribe-assassin|pirate`

**P080a** — for `vehicles` the engine would bring:
**Enchanted Carriage** {5} — Artifact — Vehicle 4/4
> When this Vehicle enters, create two 1/1 white Mouse creature tokens.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P080b** — for `vehicles` the engine would bring:
**Shadowed Caravel** {2} — Artifact — Vehicle 2/2
> Whenever a creature you control explores, put a +1/+1 counter on this Vehicle.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P080c** — for `discard` the engine would bring:
**Flow of Knowledge** {4}{U} — Instant
> Draw a card for each Island you control, then discard two cards.

**P080d** — for `discard` the engine would bring:
**Trespasser il-Vec** {2}{B} — Creature — Human Rogue 3/1
> Discard a card: This creature gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)

**P080e** — for `mill` the engine would bring:
**Iceberg Cancrix** {1}{U} — Snow Creature — Crab 0/4
> Whenever another snow permanent you control enters, you may have target player mill two cards.

**P080f** — for `mill` the engine would bring:
**Doorkeeper** {1}{U} — Creature — Homunculus 0/4
> Defender
> {2}{U}, {T}: Target player mills X cards, where X is the number of creatures you control with defender.

---

### C081
**Swallowed by Leviathan** {2}{U} — Instant
> Choose target spell. Surveil 2, then counter the chosen spell unless its controller pays {1} for each card in your graveyard. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

The engine says it looks for: `graveyard`, `mill`

**P081a** — for `graveyard` the engine would bring:
**The Weaver King** {4}{U}{B} — Legendary Creature — Horror Wizard 3/6
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever The Weaver King deals combat damage to a player, they mill that many cards. Then for each opponent, put a creature card from that player's graveyard that was put there from their library this turn onto the battlefield under your control.

**P081b** — for `graveyard` the engine would bring:
**Rook Turret** {3}{U} — Artifact Creature — Construct 3/3
> Flying
> Whenever another artifact you control enters, you may draw a card. If you do, discard a card.

**P081c** — for `mill` the engine would bring:
**Vessel of Paramnesia** {1}{U} — Enchantment
> {U}, Sacrifice this enchantment: Target player mills three cards. Draw a card.

**P081d** — for `mill` the engine would bring:
**Rotcrown Ghoul** {4}{U} — Creature — Zombie 3/3
> When this creature dies, target player mills five cards.

---

### C082
**Dour Port-Mage** {1}{U} — Creature — Frog Wizard 1/3
> Whenever one or more other creatures you control leave the battlefield without dying, draw a card.
> {1}{U}, {T}: Return another target creature you control to its owner's hand.

The engine says it looks for: `etb`

**P082a** — for `etb` the engine would bring:
**Grey Havens Navigator** {2}{U} — Creature — Elf Pilot 3/2
> Flash
> When this creature enters, scry 1.

**P082b** — for `etb` the engine would bring:
**Eccentric Apprentice** {2}{U} — Creature — Tiefling Wizard 2/2
> Flying
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> At the beginning of combat on your turn, if you've completed a dungeon, up to one target creature becomes a Bird with base power and toughness 1/1 and flying until end of turn.

---

### C083
**Daring Sleuth // Bearer of Overwhelming Truths** {1}{U} — Creature — Human Rogue // Creature — Human Wizard 2/1
> When you sacrifice a Clue, transform this creature. // Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever this creature deals combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

The engine says it looks for: `artifacts`, `noncreature`, `evasion-granting`

**P083a** — for `artifacts` the engine would bring:
**Adaptive Omnitool** {2} — Artifact — Equipment
> Equipped creature gets +1/+1 for each artifact you control.
> Whenever equipped creature attacks, look at the top six cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Equip {3}

**P083b** — for `artifacts` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

**P083c** — for `evasion-granting` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P083d** — for `evasion-granting` the engine would bring:
**Wings of Hope** {W}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+3 and has flying.

**P083e** — for `noncreature` the engine would bring:
**Instant Ramen** {2} — Artifact — Food
> Flash
> When this artifact enters, draw a card.
> {2}, {T}, Sacrifice this artifact: You gain 3 life.

**P083f** — for `noncreature` the engine would bring:
**Prismari Charm** {U}{R} — Instant
> Choose one —
> • Surveil 2, then draw a card.
> • Prismari Charm deals 1 damage to each of one or two targets.
> • Return target nonland permanent to its owner's hand.

---

### C084
**Kindle the Inner Flame** {3}{R} — Kindred Sorcery — Elemental
> Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
> Flashback—{1}{R}, Behold three Elementals. (You may cast this card from your graveyard for its flashback cost. Then exile it. To behold an Elemental, choose an Elemental you control or reveal an Elemental card from your hand.)

The engine says it looks for: `etb`, `tribe-elemental`, `discard`, `mill`

**P084a** — for `etb` the engine would bring:
**General Traag, Heart of Stone** {3}{R}{R} — Legendary Artifact Creature — Elemental Soldier 4/3
> Trample
> When General Traag enters, you may sacrifice another artifact. When you do, General Traag deals 4 damage to target creature.

**P084b** — for `etb` the engine would bring:
**Spider-Bot** {2} — Artifact Creature — Spider Robot Scout 2/1
> Reach
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P084c** — for `tribe-elemental` the engine would bring:
**Crazed Firecat** {5}{R}{R} — Creature — Elemental Cat 4/4
> When this creature enters, flip a coin until you lose a flip. Put a +1/+1 counter on this creature for each flip you won.

**P084d** — for `tribe-elemental` the engine would bring:
**Bogardan Firefiend** {2}{R} — Creature — Elemental Spirit 2/1
> When this creature dies, it deals 2 damage to target creature.

**P084e** — for `discard` the engine would bring:
**Sonic Seizure** {R} — Instant
> As an additional cost to cast this spell, discard a card at random.
> Sonic Seizure deals 3 damage to any target.

**P084f** — for `discard` the engine would bring:
**Minotaur Explorer** {1}{R} — Creature — Minotaur Scout 3/3
> When this creature enters, sacrifice it unless you discard a card at random.

---

### C085
**Rage Reflection** {4}{R}{R} — Enchantment
> Creatures you control have double strike.

The engine says it looks for: `buff`

**P085a** — for `buff` the engine would bring:
**Turn Inside Out** {R} — Instant
> Target creature gets +3/+0 until end of turn. When it dies this turn, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

**P085b** — for `buff` the engine would bring:
**The Immortal Weapons** {4}{R} — Legendary Creature — Human Warrior Hero 4/4
> When The Immortal Weapons enter, return target instant or sorcery card from your graveyard to your hand.
> Whenever you cast a noncreature spell, target creature gets +2/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

---

### C086
**Defy Death** {3}{W}{W} — Sorcery
> Return target creature card from your graveyard to the battlefield. If it's an Angel, put two +1/+1 counters on it.

The engine says it looks for: `graveyard`, `mill`, `discard`, `tribe-angel`

**P086a** — for `graveyard` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

**P086b** — for `graveyard` the engine would bring:
**Rex, Cyber-Hound** {1}{W}{U} — Legendary Artifact Creature — Robot Dog 2/2
> Whenever Rex deals combat damage to a player, they mill two cards and you get {E}{E} (two energy counters).
> Pay {E}{E}: Choose target creature card in a graveyard. Exile it with a brain counter on it. Activate only as a sorcery.
> Rex has all activated abilities of all cards in exile with brain counters on them.

**P086c** — for `discard` the engine would bring:
**Thraben Standard Bearer** {W} — Creature — Human Soldier 1/1
> {1}{W}, {T}, Discard a card: Create a 1/1 white Human Soldier creature token.

**P086d** — for `discard` the engine would bring:
**Balancing Act** {2}{W}{W} — Sorcery
> Each player chooses a number of permanents they control equal to the number of permanents controlled by the player who controls the fewest, then sacrifices the rest. Each player discards cards the same way.

**P086e** — for `tribe-angel` the engine would bring:
**Exalted Angel** {4}{W}{W} — Creature — Angel 4/5
> Flying
> Whenever this creature deals damage, you gain that much life.
> Morph {2}{W}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P086f** — for `tribe-angel` the engine would bring:
**Merchant of Truth** {2}{W}{W} — Creature — Angel Detective 2/5
> Flying
> Whenever a nontoken creature you control dies, investigate.
> Clues you control have exalted. (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

---

### C087
**Curator of Mysteries** {2}{U}{U} — Creature — Sphinx 4/4
> Flying
> Whenever you cycle or discard another card, scry 1.
> Cycling {U} ({U}, Discard this card: Draw a card.)

The engine says it looks for: `discard`, `cycling`

**P087a** — for `cycling` the engine would bring:
**Don't Blink** {1}{U} — Instant
> Until end of turn, if one or more creatures would enter from exile or after being cast from exile, their owners shuffle them into their libraries instead.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P087b** — for `cycling` the engine would bring:
**Ancient Excavation** {2}{U}{B} — Instant
> Draw cards equal to the number of cards in your hand, then discard a card for each card drawn this way.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P087c** — for `discard` the engine would bring:
**Pirate Hat** {1}{U} — Artifact — Equipment
> Equipped creature gets +1/+1 and has "Whenever this creature attacks, draw a card, then discard a card."
> Equip Pirate {1}
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P087d** — for `discard` the engine would bring:
**Captain of Umbar** {2}{U} — Creature — Human Pirate 2/3
> {1}, {T}: Draw a card, then discard a card.

---

### C088
**Grim Javelineer** {2}{B} — Creature — Human Warrior 3/2
> Whenever you attack, target attacking creature gets +1/+0 until end of turn. When that creature dies this turn, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

The engine says it looks for: `graveyard-ability`

**P088a** — for `graveyard-ability` the engine would bring:
**Kheru Goldkeeper** {1}{B}{G}{U} — Creature — Dragon 3/3
> Flying
> Whenever one or more cards leave your graveyard during your turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Renew — {2}{B}{G}{U}, Exile this card from your graveyard: Put two +1/+1 counters and a flying counter on target creature. Activate only as a sorcery.

**P088b** — for `graveyard-ability` the engine would bring:
**Teacher's Pest** {B}{G} — Creature — Skeleton Pest 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever this creature attacks, you gain 1 life.
> {B}{G}: Return this card from your graveyard to the battlefield tapped.

---

### C089
**Kemba, Kha Regent** {1}{W}{W} — Legendary Creature — Cat Cleric 2/4
> At the beginning of your upkeep, create a 2/2 white Cat creature token for each Equipment attached to Kemba.

The engine says it looks for: `equipment`

**P089a** — for `equipment` the engine would bring:
**Paradise Mantle** {0} — Artifact — Equipment
> Equipped creature has "{T}: Add one mana of any color."
> Equip {1}

**P089b** — for `equipment` the engine would bring:
**Chitinous Cloak** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {3}

---

### C090
**Baboon Spirit** {2}{U} — Creature — Monkey Spirit 2/4
> Whenever another nontoken Spirit you control enters, create a 1/1 colorless Spirit creature token with "This token can't block or be blocked by non-Spirit creatures."
> {3}{U}: Exile another target creature you control. Return it to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `tribe-spirit`, `etb`

**P090a** — for `etb` the engine would bring:
**Textbook Tabulator** {2}{U} — Creature — Frog Wizard 0/3
> Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P090b** — for `etb` the engine would bring:
**Baxter, Fly in the Ointment** {3}{U} — Legendary Creature — Insect Mutant Scientist 2/2
> Whenever Baxter enters or attacks, each creature you control with a counter on it gains flying until end of turn.
> Whenever you draw a card, put a +1/+1 counter on Baxter.

**P090c** — for `tribe-spirit` the engine would bring:
**Mischievous Sneakling** {1}{U/B} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Flash

**P090d** — for `tribe-spirit` the engine would bring:
**Omni-Changeling** {3}{U}{U} — Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> You may have this creature enter as a copy of any creature on the battlefield, except it has changeling.

---

### C091
**Vash, Freelance Archaeologist** {1}{B}{G} — Legendary Creature — Human Rogue Scientist 2/4
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Whenever a card leaves your graveyard, draw a card. This ability triggers only once each turn.

The engine says it looks for: `graveyard`, `graveyard-ability`, `reanimation`

**P091a** — for `reanimation` the engine would bring:
**Reanimate** {B} — Sorcery
> Put target creature card from a graveyard onto the battlefield under your control. You lose life equal to that card's mana value.

**P091b** — for `reanimation` the engine would bring:
**Rise to Glory** {3}{W}{B} — Sorcery
> Choose one or both —
> • Return target creature card from your graveyard to the battlefield.
> • Return target Aura card from your graveyard to the battlefield.

**P091c** — for `graveyard-ability` the engine would bring:
**Korozda Monitor** {2}{G}{G} — Creature — Lizard 3/3
> Trample
> Scavenge {5}{G}{G} ({5}{G}{G}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

**P091d** — for `graveyard-ability` the engine would bring:
**Anathemancer** {1}{B}{R} — Creature — Zombie Wizard 2/2
> When this creature enters, it deals damage to target player equal to the number of nonbasic lands that player controls.
> Unearth {5}{B}{R} ({5}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P091e** — for `graveyard` the engine would bring:
**Carrion Cruiser** {2}{B} — Artifact — Vehicle 3/2
> When this Vehicle enters, mill two cards. Then return a creature or Vehicle card from your graveyard to your hand. (To mill two cards, put the top two cards of your library into your graveyard.)
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P091f** — for `graveyard` the engine would bring:
**Jolrael, Empress of Beasts** {3}{G}{G} — Legendary Creature — Human Spellshaper 3/3
> {2}{G}, {T}, Discard two cards: All lands target player controls become 3/3 creatures until end of turn. They're still lands.

---

### C092
**Prodigy's Prototype** {1}{W}{U} — Artifact — Vehicle 3/4
> Whenever one or more Vehicles you control attack, create a 1/1 colorless Pilot creature token with "This token crews Vehicles as though its power were 2 greater."
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `vehicles`

**P092a** — for `vehicles` the engine would bring:
**Demolition Stomper** {6} — Artifact — Vehicle 10/7
> This Vehicle can't be blocked by creatures with power 2 or less.
> Crew 5 (Tap any number of creatures you control with total power 5 or more: This Vehicle becomes an artifact creature until end of turn.)

**P092b** — for `vehicles` the engine would bring:
**Sidequest: Card Collection // Magicked Card** {3}{U} — Enchantment // Artifact — Vehicle
> When this enchantment enters, draw three cards, then discard two cards.
> At the beginning of your end step, if eight or more cards are in your graveyard, transform this enchantment. // Flying
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C093
**Quintorius, Loremaster** {3}{R}{W} — Legendary Creature — Elephant Cleric 3/5
> Vigilance
> At the beginning of your end step, exile target noncreature, nonland card from your graveyard. Create a 3/2 red and white Spirit creature token.
> {1}{R}{W}, {T}, Sacrifice a Spirit: Choose target card exiled with Quintorius. You may cast that card this turn without paying its mana cost. If that spell would be put into a graveyard, put it on the bottom of its owner's library instead.

The engine says it looks for: `graveyard`, `spells`, `mill`

**P093a** — for `spells` the engine would bring:
**Bring Low** {3}{R} — Instant
> Bring Low deals 3 damage to target creature. If that creature has a +1/+1 counter on it, Bring Low deals 5 damage to it instead.

**P093b** — for `spells` the engine would bring:
**Vengeance** {3}{W} — Sorcery
> Destroy target tapped creature.

**P093c** — for `graveyard` the engine would bring:
**Shriek, Treblemaker** {2}{B/R} — Legendary Creature — Mutant Villain 2/3
> At the beginning of your first main phase, you may discard a card. When you do, target creature can't block this turn.
> Sonic Blast — Whenever a creature an opponent controls dies, Shriek deals 1 damage to that player.

**P093d** — for `graveyard` the engine would bring:
**Balduvian Horde** {2}{R}{R} — Creature — Human Barbarian 5/5
> When this creature enters, sacrifice it unless you discard a card at random.

**P093e** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P093f** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

---

### C094
**Venerable Warsinger** {1}{R}{W} — Creature — Spirit Cleric 3/3
> Vigilance, trample
> Whenever this creature deals combat damage to a player, you may return target creature card with mana value X or less from your graveyard to the battlefield, where X is the amount of damage this creature dealt to that player.

The engine says it looks for: `graveyard`, `evasion-granting`

**P094a** — for `evasion-granting` the engine would bring:
**Gift of Orzhova** {1}{W/B}{W/B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has flying and lifelink.

**P094b** — for `evasion-granting` the engine would bring:
**Sonic Screwdriver** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}: Untap another target artifact.
> {2}, {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {3}, {T}: Target creature can't be blocked this turn.

**P094c** — for `graveyard` the engine would bring:
**Fugitive Codebreaker** {1}{R} — Creature — Goblin Rogue 2/1
> Prowess, haste
> Disguise {5}{R}. This cost is reduced by {1} for each instant and sorcery card in your graveyard. (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> When this creature is turned face up, discard your hand, then draw three cards.

**P094d** — for `graveyard` the engine would bring:
**Cloudpiercer** {4}{R} — Creature — Dinosaur 5/4
> Mutate {3}{R} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> Reach
> Whenever this creature mutates, you may discard a card. If you do, draw a card.

---

### C095
**The Odd Acorn Gang** {3}{B}{G} — Legendary Creature — Squirrel Warrior 5/5
> Reach, menace, trample
> Squirrels you control have "{T}: Target Squirrel gets +2/+2 and gains trample until end of turn. Activate only as a sorcery."
> Whenever one or more Squirrels you control deal combat damage to a player, draw a card.

The engine says it looks for: `tribe-squirrel`

**P095a** — for `tribe-squirrel` the engine would bring:
**Changeling Outcast** {B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> This creature can't block and can't be blocked.

**P095b** — for `tribe-squirrel` the engine would bring:
**Graveshifter** {3}{B} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> When this creature enters, you may return target creature card from your graveyard to your hand.

---

### C096
**Munitions Expert** {B}{R} — Creature — Goblin 1/1
> Flash
> When this creature enters, you may have it deal damage to target creature or planeswalker equal to the number of Goblins you control.

The engine says it looks for: `tribe-goblin`

**P096a** — for `tribe-goblin` the engine would bring:
**Lavastep Raider** {R} — Creature — Goblin Warrior 1/2
> {2}{R}: This creature gets +2/+0 until end of turn.

**P096b** — for `tribe-goblin` the engine would bring:
**Goblin Kaboomist** {1}{R} — Creature — Goblin Warrior 1/2
> At the beginning of your upkeep, create a colorless artifact token named Land Mine with "{R}, Sacrifice this token: This token deals 2 damage to target attacking creature without flying." Then flip a coin. If you lose the flip, this creature deals 2 damage to itself.

---

### C097
**Flubs, the Fool** {G}{U}{R} — Legendary Creature — Frog Scout 0/5
> You may play an additional land on each of your turns.
> Whenever you play a land or cast a spell, draw a card if you have no cards in hand. Otherwise, discard a card.

The engine says it looks for: `discard`, `graveyard-ability`

**P097a** — for `discard` the engine would bring:
**Deny Entry** {2}{U} — Instant
> Counter target creature spell. Draw a card, then discard a card.

**P097b** — for `discard` the engine would bring:
**Zephyr Scribe** {2}{U} — Creature — Human Monk 2/1
> {U}, {T}: Draw a card, then discard a card.
> Whenever you cast a noncreature spell, untap this creature.

**P097c** — for `graveyard-ability` the engine would bring:
**Advanced Stitchwing** {3}{U}{U} — Creature — Zombie Horror 3/4
> Flying
> {2}{U}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P097d** — for `graveyard-ability` the engine would bring:
**Kaleidoscorch** {1}{R} — Sorcery
> Converge — Kaleidoscorch deals X damage to any target, where X is the number of colors of mana spent to cast this spell.
> Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C098
**Grim Affliction** {2}{B} — Instant
> Put a -1/-1 counter on target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `minus-counters`, `counters`

**P098a** — for `counters` the engine would bring:
**Everything Pizza** {2} — Artifact — Food
> When this artifact enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}{W}{U}{B}{R}{G}, {T}, Sacrifice this artifact: Target player gains 3 life and draws a card. Each of your opponents discards a card. This artifact deals 3 damage to any target. Put three +1/+1 counters on up to one target creature.

**P098b** — for `counters` the engine would bring:
**Immersturm Predator** {2}{B}{R} — Creature — Vampire Dragon 3/3
> Flying
> Whenever this creature becomes tapped, exile up to one target card from a graveyard and put a +1/+1 counter on this creature.
> Sacrifice another creature: This creature gains indestructible until end of turn. Tap it.

**P098c** — for `minus-counters` the engine would bring:
**Wingrattle Scarecrow** {3} — Artifact Creature — Scarecrow 2/2
> This creature has flying as long as you control a blue creature.
> This creature has persist as long as you control a black creature. (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P098d** — for `minus-counters` the engine would bring:
**Festering Mummy** {B} — Creature — Zombie 1/1
> When this creature dies, you may put a -1/-1 counter on target creature.

---

### C099
**Sarinth Greatwurm** {4}{R}{G} — Creature — Wurm 7/6
> Trample
> Whenever a land enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

The engine says it looks for: `landfall`

**P099a** — for `landfall` the engine would bring:
**Nissa's Expedition** {4}{G} — Sorcery
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

**P099b** — for `landfall` the engine would bring:
**Azusa's Many Journeys // Likeness of the Seeker** {1}{G} — Enchantment — Saga // Enchantment Creature — Human Monk
> (As this Saga enters and after your draw step, add a lore counter.)
> I — You may play an additional land this turn.
> II — You gain 3 life.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // Whenever this creature becomes blocked, untap up to three lands you control.

---

### C100
**Precognition Field** {3}{U} — Enchantment
> You may look at the top card of your library any time.
> You may cast instant and sorcery spells from the top of your library.
> {3}: Exile the top card of your library.

The engine says it looks for: `spells`

**P100a** — for `spells` the engine would bring:
**Cut the Earthly Bond** {U} — Instant — Arcane
> Return target enchanted permanent to its owner's hand.

**P100b** — for `spells` the engine would bring:
**Involuntary Cooldown** {3}{U} — Sorcery
> Tap up to two target artifacts and/or creatures. Put two stun counters on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.)

---

### C101
**Raving Dead** {4}{B} — Creature — Zombie 2/6
> Deathtouch
> At the beginning of combat on your turn, choose an opponent at random. This creature attacks that player this combat if able.
> Whenever this creature deals combat damage to a player, that player loses half their life, rounded down.

The engine says it looks for: `evasion-granting`

**P101a** — for `evasion-granting` the engine would bring:
**Dauthi Trapper** {2}{B} — Creature — Dauthi Minion 1/1
> {T}: Target creature gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)

**P101b** — for `evasion-granting` the engine would bring:
**Harvest Hand // Scrounged Scythe** {3} — Artifact Creature — Scarecrow // Artifact — Equipment 2/2
> When this creature dies, return it to the battlefield transformed under your control. // Equipped creature gets +1/+1.
> As long as equipped creature is a Human, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C102
**Recruiter of the Guard** {2}{W} — Creature — Human Soldier 1/1
> When this creature enters, you may search your library for a creature card with toughness 2 or less, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `has:creature+tou<=2`

**P102a** — for `has:creature+tou<=2` the engine would bring:
**Brass-Talon Chimera** {4} — Artifact Creature — Chimera 2/2
> First strike
> Sacrifice this creature: Put a +2/+2 counter on target Chimera creature. It gains first strike. (This effect lasts indefinitely.)

**P102b** — for `has:creature+tou<=2` the engine would bring:
**Unwavering Initiate** {2}{W} — Creature — Human Warrior 3/2
> Vigilance
> Embalm {4}{W} ({4}{W}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Human Warrior with no mana cost. Embalm only as a sorcery.)

---

### C103
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

The engine says it looks for: `death-trigger`, `tokens`

**P103a** — for `death-trigger` the engine would bring:
**Festering Newt** {B} — Creature — Salamander 1/1
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn. That creature gets -4/-4 instead if you control a creature named Bogbrew Witch.

**P103b** — for `death-trigger` the engine would bring:
**Powerstone Engineer** {1}{W} — Creature — Human Artificer 2/1
> When this creature dies, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

**P103c** — for `tokens` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P103d** — for `tokens` the engine would bring:
**Death by Dragons** {4}{R}{R} — Sorcery
> Each player other than target player creates a 5/5 red Dragon creature token with flying.

---

### C104
**Djeru, With Eyes Open** {3}{W}{W} — Legendary Creature — Human Warrior 4/3
> Vigilance
> When Djeru enters, you may search your library for a planeswalker card, reveal it, put it into your hand, then shuffle.
> If a source would deal damage to a planeswalker you control, prevent 1 of that damage.

The engine says it looks for: `planeswalkers`

**P104a** — for `planeswalkers` the engine would bring:
**Venser, the Sojourner** {3}{W}{U} — Legendary Planeswalker — Venser
> +2: Exile target permanent you own. Return it to the battlefield under your control at the beginning of the next end step.
> −1: Creatures can't be blocked this turn.
> −8: You get an emblem with "Whenever you cast a spell, exile target permanent."

**P104b** — for `planeswalkers` the engine would bring:
**Tezzeret, Cruel Captain** {3} — Legendary Planeswalker — Tezzeret
> Whenever an artifact you control enters, put a loyalty counter on Tezzeret.
> 0: Untap target artifact or creature. If it's an artifact creature, put a +1/+1 counter on it.
> −3: Search your library for an artifact card with mana value 1 or less, reveal it, put it into your hand, then shuffle.
> −7: You get an emblem with "At the beginning of combat on your turn, put three +1/+1 counters on target artifact you control. If it's not a creature, it becomes a 0/0 Robot artifact creature."

---

### C105
**Teneb, the Harvester** {3}{W}{B}{G} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Teneb deals combat damage to a player, you may pay {2}{B}. If you do, put target creature card from a graveyard onto the battlefield under your control.

The engine says it looks for: `discard`, `mill`

**P105a** — for `discard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P105b** — for `discard` the engine would bring:
**Bloodcrazed Socialite** {3}{B} — Creature — Vampire 3/3
> Menace
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever this creature attacks, you may sacrifice a Blood token. If you do, it gets +2/+2 until end of turn.

**P105c** — for `mill` the engine would bring:
**Angel of Suffering** {3}{B}{B} — Creature — Nightmare Angel 5/3
> Flying
> If damage would be dealt to you, prevent that damage and mill twice that many cards.

**P105d** — for `mill` the engine would bring:
**Morgue Thrull** {2}{B} — Creature — Thrull 2/2
> Sacrifice this creature: Mill three cards.

---

### C106
**Shredder's Armor** {1}{B} — Artifact — Equipment
> Equipped creature gets +2/+1.
> When this Equipment enters, attach it to target creature you control.
> Equip—Sacrifice another nonland permanent. Activate only once each turn.

The engine says it looks for: `sacrifice`, `food`

**P106a** — for `sacrifice` the engine would bring:
**Primordial Gnawer** {4}{B} — Creature — Insect Horror 5/2
> When this creature dies, discover 3. (Exile cards from the top of your library until you exile a nonland card with mana value 3 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

**P106b** — for `sacrifice` the engine would bring:
**U.S.Agent, John Walker** {3}{W/B} — Legendary Creature — Human Soldier Hero 3/2
> When U.S.Agent enters, create a colorless Equipment artifact token named Sturdy Shield with "Equipped creature gets +1/+2" and equip {2}. Attach it to U.S.Agent.

**P106c** — for `food` the engine would bring:
**Feed the Cauldron** {2}{B} — Instant
> Destroy target creature with mana value 3 or less. If it's your turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P106d** — for `food` the engine would bring:
**Bumbleflower's Sharepot** {2} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {5}, {T}, Sacrifice this artifact: Destroy target nonland permanent. Activate only as a sorcery.

---

### C107
**Gollum, Patient Plotter** {1}{B} — Legendary Creature — Halfling Horror 3/1
> When Gollum leaves the battlefield, the Ring tempts you.
> {B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

The engine says it looks for: `death-trigger`, `sac-outlet`, `discard`, `mill`, `tokens`, `ring`

**P107a** — for `ring` the engine would bring:
**Uruk-hai Berserker** {2}{B} — Creature — Orc Berserker 3/2
> When this creature enters, the Ring tempts you.

**P107b** — for `ring` the engine would bring:
**The Black Breath** {2}{B} — Sorcery
> Creatures your opponents control get -1/-1 until end of turn. The Ring tempts you.

**P107c** — for `mill` the engine would bring:
**Forsaken Drifters** {3}{B} — Creature — Zombie 4/2
> When this creature dies, mill four cards.

**P107d** — for `mill` the engine would bring:
**Gnawing Vermin** {B} — Creature — Rat 1/1
> When this creature enters, target player mills two cards.
> When this creature dies, target creature you don't control gets -1/-1 until end of turn.

**P107e** — for `tokens` the engine would bring:
**Gisa's Bidding** {2}{B}{B} — Sorcery
> Create two 2/2 black Zombie creature tokens.
> Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P107f** — for `tokens` the engine would bring:
**Null Caller** {3}{B} — Creature — Vampire Shaman 2/4
> {3}{B}, Exile a creature card from your graveyard: Create a tapped 2/2 black Zombie creature token.

---

### C108
**Fledgling Griffin** {1}{W} — Creature — Griffin 2/2
> Landfall — Whenever a land you control enters, this creature gains flying until end of turn.

The engine says it looks for: `landfall`

**P108a** — for `landfall` the engine would bring:
**PuPu UFO** {2} — Artifact Creature — Construct Alien 0/4
> Flying
> {T}: You may put a land card from your hand onto the battlefield.
> {3}: Until end of turn, this creature's base power becomes equal to the number of Towns you control.

**P108b** — for `landfall` the engine would bring:
**Walking Atlas** {2} — Artifact Creature — Construct 1/1
> {T}: You may put a land card from your hand onto the battlefield.

---

### C109
**Walking Sarcophagus** {2} — Artifact Creature — Zombie Cat 2/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — This creature gets +1/+2.

The engine says it looks for: `speed`

**P109a** — for `speed` the engine would bring:
**Tsagan, Raider Warlord** {R}{W}{B} — Legendary Creature — Dinosaur Berserker 1/4
> Double strike
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Whenever Tsagan attacks, creatures you control get +1/+0 until end of turn for each creature you control with first strike or double strike.
> Max speed — Tsagan has deathtouch and other creatures you control have first strike.

**P109b** — for `speed` the engine would bring:
**Gastal Thrillseeker** {B}{R} — Creature — Lizard Berserker 2/3
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this creature enters, it deals 1 damage to target opponent and you gain 1 life.
> Max speed — This creature has deathtouch and haste.

---

### C110
**Wretched Gryff** {7} — Creature — Eldrazi Hippogriff 3/4
> Emerge {5}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
> When you cast this spell, draw a card.
> Flying

The engine says it looks for: `sacrifice`, `death-trigger`

**P110a** — for `death-trigger` the engine would bring:
**Magic Pot** {3} — Artifact Creature — Goblin Construct 1/4
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {2}, {T}: Exile target card from a graveyard.

**P110b** — for `death-trigger` the engine would bring:
**Jötun Owl Keeper** {2}{W} — Creature — Giant 3/3
> Cumulative upkeep {W} or {U} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> When this creature dies, create a 1/1 white Bird creature token with flying for each age counter on it.

**P110c** — for `sacrifice` the engine would bring:
**Runewing** {3}{U} — Creature — Bird 2/2
> Flying
> When this creature dies, draw a card.

**P110d** — for `sacrifice` the engine would bring:
**Day of the Dragons** {4}{U}{U}{U} — Enchantment
> When this enchantment enters, exile all creatures you control. Then create that many 5/5 red Dragon creature tokens with flying.
> When this enchantment leaves the battlefield, sacrifice all Dragons you control. Then return the exiled cards to the battlefield under your control.

---

### C111
**Champion of the Flame** {1}{R} — Creature — Human Warrior 1/1
> Trample
> This creature gets +2/+2 for each Aura and Equipment attached to it.

The engine says it looks for: `equipment`, `auras`

**P111a** — for `equipment` the engine would bring:
**Cultist's Staff** {2} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P111b** — for `equipment` the engine would bring:
**Relic Axe** {2} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +1/+1. If it's a Warrior, it gets +2/+1 instead.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P111c** — for `auras` the engine would bring:
**Genju of the Spires** {R} — Enchantment — Aura
> Enchant Mountain
> {2}: Enchanted Mountain becomes a 6/1 red Spirit creature until end of turn. It's still a land.
> When enchanted Mountain is put into a graveyard, you may return this card from your graveyard to your hand.

**P111d** — for `auras` the engine would bring:
**Skin Invasion // Skin Shedder** {R} — Enchantment — Aura // Creature — Insect Horror
> Enchant creature
> Enchanted creature attacks each combat if able.
> When enchanted creature dies, return this card to the battlefield transformed under your control. // 

---

### C112
**Vile Aggregate** {2}{R} — Creature — Eldrazi Drone */5
> Devoid (This card has no color.)
> Vile Aggregate's power is equal to the number of colorless creatures you control.
> Trample
> Ingest (Whenever this creature deals combat damage to a player, that player exiles the top card of their library.)

The engine says it looks for: `colorless`

**P112a** — for `colorless` the engine would bring:
**Darksteel Ingot** {3} — Artifact
> Indestructible (Effects that say "destroy" don't destroy this artifact.)
> {T}: Add one mana of any color.

**P112b** — for `colorless` the engine would bring:
**Glimmerlight** {2} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Glimmer enchantment creature token.
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C113
**Securitron Squadron** {1}{W} — Artifact Creature — Robot 2/2
> Squad {3} (As an additional cost to cast this spell, you may pay {3} any number of times. When this creature enters, create that many tokens that are copies of it.)
> Vigilance
> Whenever a creature token you control enters, put a +1/+1 counter on it.

The engine says it looks for: `tokens`

**P113a** — for `tokens` the engine would bring:
**Dwarven Castle Guard** {1}{W} — Creature — Dwarf Soldier 2/1
> When this creature dies, create a 1/1 colorless Hero creature token.

**P113b** — for `tokens` the engine would bring:
**Scytheclaw** {5} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Whenever equipped creature deals combat damage to a player, that player loses half their life, rounded up.
> Equip {3}

---

### C114
**Wicked Guardian** {3}{B} — Creature — Human Noble 4/2
> When this creature enters, you may have it deal 2 damage to another creature you control. If you do, draw a card.

The engine says it looks for: `high-toughness`

**P114a** — for `high-toughness` the engine would bring:
**Rusted Sentinel** {4} — Artifact Creature — Golem 3/4
> This creature enters tapped.

**P114b** — for `high-toughness` the engine would bring:
**Skullsnap Nuisance** {U}{B} — Creature — Insect Skeleton 1/4
> Flying
> Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

---

### C115
**Dream Strix** {2}{U} — Creature — Bird Illusion 3/2
> Flying
> When this creature becomes the target of a spell, sacrifice it.
> When this creature dies, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

The engine says it looks for: `sac-outlet`, `lessons`

**P115a** — for `lessons` the engine would bring:
**Sokka's Haiku** {3}{U}{U} — Instant — Lesson
> Counter target spell.
> Draw a card, then mill three cards.
> Untap target land.

**P115b** — for `lessons` the engine would bring:
**Aang's Journey** {2} — Sorcery — Lesson
> Kicker {2} (You may pay an additional {2} as you cast this spell.)
> Search your library for a basic land card. If this spell was kicked, instead search your library for a basic land card and a Shrine card. Reveal those cards, put them into your hand, then shuffle.
> You gain 2 life.

**P115c** — for `sac-outlet` the engine would bring:
**Blasting Station** {3} — Artifact
> {T}, Sacrifice a creature: This artifact deals 1 damage to any target.
> Whenever a creature enters, you may untap this artifact.

**P115d** — for `sac-outlet` the engine would bring:
**Vivisection** {3}{U} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Draw three cards.

---

### C116
**Liberty Prime, Recharged** {2}{U}{R}{W} — Legendary Artifact Creature — Robot 8/8
> Vigilance, trample, haste
> Whenever Liberty Prime attacks or blocks, sacrifice it unless you pay {E}{E} (two energy counters).
> {2}, {T}, Sacrifice an artifact: You get {E}{E} and draw a card.

The engine says it looks for: `artifacts`, `energy`

**P116a** — for `energy` the engine would bring:
**Decoction Module** {2} — Artifact
> Whenever a creature you control enters, you get {E} (an energy counter).
> {4}, {T}: Return target creature you control to its owner's hand.

**P116b** — for `energy` the engine would bring:
**Bespoke Battlewagon** {3}{U} — Artifact — Vehicle 5/6
> {T}: You get {E}{E} (two energy counters).
> {T}, Pay {E}{E}: Tap target creature.
> {T}, Pay {E}{E}{E}: Draw a card.
> Pay {E}{E}{E}{E}: This Vehicle becomes an artifact creature until end of turn.
> Crew 4

**P116c** — for `artifacts` the engine would bring:
**N'Yami-Class Mother Ship** {6} — Artifact — Vehicle 5/7
> Flying, vigilance, haste
> Whenever this Vehicle deals combat damage to a player, look at the top card of your library. If it's a permanent card, you may put it onto the battlefield. If you don't put it onto the battlefield, put it into your hand.
> Crew 3

**P116d** — for `artifacts` the engine would bring:
**Spare Dagger** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature attacks, you may sacrifice Spare Dagger. When you do, this creature deals 1 damage to any target."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C117
**Proft, Consulting Detective** {1}{U} — Legendary Creature — Human Detective 2/2
> Whenever you scry or surveil, you may pay {2}. If you do, put a +1/+1 counter on Proft and draw a card. (Draw after you scry or surveil.)

The engine says it looks for: `scry`

**P117a** — for `scry` the engine would bring:
**Aqueous Form** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't be blocked.
> Whenever enchanted creature attacks, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P117b** — for `scry` the engine would bring:
**Young Blue Dragon // Sand Augury** {4}{U} // {1}{U} — Creature — Dragon // Sorcery — Adventure 3/3
> Flying // Scry 1, then draw a card. (Then exile this card. You may cast the creature later from exile.)

---

### C118
**Purple Dragon Punks** {1}{R} — Creature — Human Rogue 2/2
> {T}: Add {R}. Spend this mana only to cast an artifact spell or to activate an ability.

The engine says it looks for: `artifacts`, `activated-ability`

**P118a** — for `activated-ability` the engine would bring:
**Fanatical Firebrand** {R} — Creature — Goblin Pirate 1/1
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> {T}, Sacrifice this creature: It deals 1 damage to any target.

**P118b** — for `activated-ability` the engine would bring:
**Locthwain Gargoyle** {1} — Artifact Creature — Gargoyle 0/3
> {4}: This creature gets +2/+0 and gains flying until end of turn.

**P118c** — for `artifacts` the engine would bring:
**Frogmyr Enforcer** {7} — Artifact Creature — Frog Myr 4/4
> Prototype {3}{R} — 2/2 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)

**P118d** — for `artifacts` the engine would bring:
**Bandit's Haul** {3} — Artifact
> Whenever you commit a crime, put a loot counter on this artifact. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
> {T}: Add one mana of any color.
> {2}, {T}, Remove two loot counters from this artifact: Draw a card.

---

### C119
**Festering Mummy** {B} — Creature — Zombie 1/1
> When this creature dies, you may put a -1/-1 counter on target creature.

The engine says it looks for: `sac-outlet`

**P119a** — for `sac-outlet` the engine would bring:
**Falkenrath Torturer** {2}{B} — Creature — Vampire 2/1
> Sacrifice a creature: This creature gains flying until end of turn. If the sacrificed creature was a Human, put a +1/+1 counter on this creature.

**P119b** — for `sac-outlet` the engine would bring:
**Phyrexian Warhorse** {3}{B} — Creature — Phyrexian Horse 3/3
> Kicker {W} (You may pay an additional {W} as you cast this spell.)
> When this creature enters, if it was kicked, create a 1/1 white Soldier creature token.
> {1}, Sacrifice another creature: This creature gets +2/+1 until end of turn.

---

### C120
**Ghitu Lavarunner** {R} — Creature — Human Wizard 1/2
> As long as there are two or more instant and/or sorcery cards in your graveyard, this creature gets +1/+0 and has haste. (It can attack and {T} as soon as it comes under your control.)

The engine says it looks for: `spells`

**P120a** — for `spells` the engine would bring:
**First Day of Class** {1}{R} — Instant
> Whenever a creature you control enters this turn, put a +1/+1 counter on it and it gains haste until end of turn.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P120b** — for `spells` the engine would bring:
**Might of the Meek** {R} — Instant
> Target creature gains trample until end of turn. It also gets +1/+0 until end of turn if you control a Mouse.
> Draw a card.
