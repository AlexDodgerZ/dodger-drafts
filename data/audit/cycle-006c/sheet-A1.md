# Pairing audit cycle-006c, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-006c/A1.txt.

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
**Kozilek's Sentinel** {1}{R} — Creature — Eldrazi Drone 1/4
> Devoid (This card has no color.)
> Whenever you cast a colorless spell, this creature gets +1/+0 until end of turn.

The engine says it looks for: `colorless`, `artifacts`

**P001a** — for `artifacts` the engine would bring:
**Cybernetic Specialist** {2} — Artifact Creature — Human Scientist 2/1
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {1}, {T}: Put target card from your graveyard on the bottom of your library.

**P001b** — for `artifacts` the engine would bring:
**Traveler's Amulet** {1} — Artifact
> {1}, Sacrifice this artifact: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P001c** — for `colorless` the engine would bring:
**Guardians of Koilos** {5} — Artifact Creature — Construct 4/4
> When this creature enters, you may return another target historic permanent you control to its owner's hand. (Artifacts, legendaries, and Sagas are historic.)

**P001d** — for `colorless` the engine would bring:
**Campus Guide** {2} — Artifact Creature — Golem 2/1
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

---

### C002
**Meathook Massacre II** {X}{X}{B}{B}{B}{B} — Legendary Enchantment
> When Meathook Massacre II enters, each player sacrifices X creatures of their choice.
> Whenever a creature you control dies, you may pay 3 life. If you do, return that card under your control with a finality counter on it.
> Whenever a creature an opponent controls dies, they may pay 3 life. If they don't, return that card under your control with a finality counter on it.

The engine says it looks for: `removal`, `sac-outlet`, `tokens`

**P002a** — for `removal` the engine would bring:
**Cabal Executioner** {2}{B}{B} — Creature — Human Cleric 2/2
> Whenever this creature deals combat damage to a player, that player sacrifices a creature of their choice.
> Morph {3}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P002b** — for `removal` the engine would bring:
**Coerced to Kill** {3}{U}{B} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> Enchanted creature has base power and toughness 1/1, has deathtouch, and is an Assassin in addition to its other types.

**P002c** — for `tokens` the engine would bring:
**Call of the Nightwing** {2}{U}{B} — Sorcery
> Create a 1/1 blue and black Horror creature token with flying.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

**P002d** — for `tokens` the engine would bring:
**Filigree Crawler** {4} — Artifact Creature — Insect 2/2
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.

**P002e** — for `sac-outlet` the engine would bring:
**Witch's Cauldron** {B} — Artifact
> {1}{B}, {T}, Sacrifice a creature: You gain 1 life and draw a card.

**P002f** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

---

### C003
**Vampiric Sliver** {3}{B} — Creature — Sliver 3/3
> All Sliver creatures have "Whenever a creature dealt damage by this creature this turn dies, put a +1/+1 counter on this creature."

The engine says it looks for: `tribe-sliver`

**P003a** — for `tribe-sliver` the engine would bring:
**Prideful Feastling** {2}{W/B} — Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Lifelink

**P003b** — for `tribe-sliver` the engine would bring:
**Rooftop Percher** {5} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> Flying
> When this creature enters, exile up to two target cards from graveyards. You gain 3 life.

---

### C004
**Boar-q-pine** {2}{R} — Creature — Boar Porcupine 2/2
> Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

The engine says it looks for: `spells`

**P004a** — for `spells` the engine would bring:
**Caught Red-Handed** {4}{R} — Instant
> This spell can't be countered. (This includes by the ward ability.)
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. Suspect it. (It has menace and can't block.)

**P004b** — for `spells` the engine would bring:
**Conflux** {3}{W}{U}{B}{R}{G} — Sorcery
> Search your library for a white card, a blue card, a black card, a red card, and a green card. Reveal those cards, put them into your hand, then shuffle.

---

### C005
**Ghastly Conscription** {5}{B}{B} — Sorcery
> Exile all creature cards from target player's graveyard in a face-down pile, shuffle that pile, then manifest those cards. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

The engine says it looks for: `graveyard`, `discard`, `mill`, `morph`

**P005a** — for `mill` the engine would bring:
**Eye Collector** {B} — Creature — Faerie 1/1
> Flying
> Whenever this creature deals combat damage to a player, each player mills a card. (Each player puts the top card of their library into their graveyard.)

**P005b** — for `mill` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

**P005c** — for `discard` the engine would bring:
**Zoyowa Lava-Tongue** {B}{R} — Legendary Creature — Goblin Warlock 2/2
> Deathtouch
> At the beginning of your end step, if you descended this turn, each opponent may discard a card or sacrifice a permanent of their choice. Zoyowa deals 3 damage to each opponent who didn't. (You descended if a permanent card was put into your graveyard from anywhere.)

**P005d** — for `discard` the engine would bring:
**Deepcavern Imp** {2}{B} — Creature — Imp Rebel 2/2
> Flying, haste
> Echo—Discard a card. (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

**P005e** — for `graveyard` the engine would bring:
**Shadowstorm Vizier** {U}{B} — Creature — Human Cleric 1/3
> Flying
> Whenever you cycle or discard a card, this creature gets +1/+1 until end of turn.

**P005f** — for `graveyard` the engine would bring:
**Hell Mongrel** {3}{B} — Creature — Nightmare Dog 4/3
> Discard a card: This creature gets +1/+1 until end of turn.
> Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

---

### C006
**Soulblade Djinn** {3}{U}{U} — Creature — Djinn 4/3
> Flying
> Whenever you cast a noncreature spell, creatures you control get +1/+1 until end of turn.

The engine says it looks for: `spells`

**P006a** — for `spells` the engine would bring:
**Relentless Advance** {3}{U} — Sorcery
> Amass Zombies 3. (Put three +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P006b** — for `spells` the engine would bring:
**Curse of the Swine** {X}{U}{U} — Sorcery
> Exile X target creatures. For each creature exiled this way, its controller creates a 2/2 green Boar creature token.

---

### C007
**Another Chance** {2}{B} — Instant
> You may mill two cards. Then return up to two creature cards from your graveyard to your hand. (To mill two cards, put the top two cards of your library into your graveyard.)

The engine says it looks for: `discard`, `mill`

**P007a** — for `mill` the engine would bring:
**Flotsam // Jetsam** {1}{G/U} // {4}{U/B}{U/B} — Instant // Sorcery
> Mill three cards. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.") // Each opponent mills three cards, then you may cast a spell from each opponent's graveyard without paying its mana cost. If a spell cast this way would be put into a graveyard, exile it instead.

**P007b** — for `mill` the engine would bring:
**Siegfried, Famed Swordsman** {3}{B} — Legendary Creature — Human Warrior Rogue 2/2
> Menace
> When Siegfried enters, mill three cards. Then put X +1/+1 counters on Siegfried, where X is twice the number of creature cards in your graveyard.

**P007c** — for `discard` the engine would bring:
**Awaken the Honored Dead** {B}{G}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Destroy target nonland permanent.
> II — Mill three cards.
> III — You may discard a card. When you do, return target creature or land card from your graveyard to your hand.

**P007d** — for `discard` the engine would bring:
**Earsplitting Rats** {3}{B} — Creature — Rat 2/1
> When this creature enters, each player discards a card.
> Discard a card: Regenerate this creature.

---

### C008
**Sothera, the Supervoid** {2}{B}{B} — Legendary Enchantment
> Whenever a creature you control dies, each opponent chooses a creature they control and exiles it.
> At the beginning of your end step, if a player controls no creatures, sacrifice Sothera, then put a creature card exiled with it onto the battlefield under your control with two additional +1/+1 counters on it.

The engine says it looks for: `sac-outlet`, `tokens`

**P008a** — for `tokens` the engine would bring:
**Bat Whisperer** {3}{B} — Creature — Vampire 4/2
> When this creature enters, if an opponent lost life this turn, create a 1/1 black Bat creature token with flying.

**P008b** — for `tokens` the engine would bring:
**Kyoshi Battle Fan** {2} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Ally creature token, then attach this Equipment to it.
> Equipped creature gets +1/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P008c** — for `sac-outlet` the engine would bring:
**Phyrexian Broodlings** {1}{B}{B} — Creature — Phyrexian Minion 2/2
> {1}, Sacrifice a creature: Put a +1/+1 counter on this creature.

**P008d** — for `sac-outlet` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C009
**Proven Combatant** {U} — Creature — Human Warrior 1/1
> Eternalize {4}{U}{U} ({4}{U}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Warrior with no mana cost. Eternalize only as a sorcery.)

The engine says it looks for: `discard`, `mill`

**P009a** — for `discard` the engine would bring:
**Arm-Mounted Anchor** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has menace.
> Whenever equipped creature deals combat damage to a player, draw two cards. Then discard two cards unless you discard a Pirate card.
> Equip {2}. This ability costs {2} less to activate if you have one or fewer cards in hand.

**P009b** — for `discard` the engine would bring:
**Lore Broker** {1}{U} — Creature — Human Rogue 1/2
> {T}: Each player draws a card, then discards a card.

**P009c** — for `mill` the engine would bring:
**Aberrant Researcher // Perfected Form** {3}{U} — Creature — Human Insect // Creature — Insect Horror 3/2
> Flying
> At the beginning of your upkeep, mill a card. If an instant or sorcery card was milled this way, transform this creature. (To mill a card, put the top card of your library into your graveyard.) // Flying

**P009d** — for `mill` the engine would bring:
**Memory Sluice** {U/B} — Sorcery
> Target player mills four cards.
> Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

---

### C010
**Epicure of Blood** {4}{B} — Creature — Vampire 4/4
> Whenever you gain life, each opponent loses 1 life.

The engine says it looks for: `lifegain`

**P010a** — for `lifegain` the engine would bring:
**Nocturnal Hunger** {2}{B} — Instant
> Gift a Food (You may promise an opponent a gift as you cast this spell. If you do, they create a Food token before its other effects. It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Destroy target creature. If the gift wasn't promised, you lose 2 life.

**P010b** — for `lifegain` the engine would bring:
**Silverquill Pledgemage** {1}{W/B}{W/B} — Creature — Vampire Cleric 3/1
> Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature gains your choice of flying or lifelink until end of turn.

---

### C011
**Hexplate Wallbreaker** {3}{R}{R} — Artifact — Equipment
> For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
> Equipped creature gets +2/+2.
> Whenever equipped creature attacks, if it's the first combat phase of the turn, untap each attacking creature. After this phase, there is an additional combat phase.
> Equip {3}{R}

The engine says it looks for: `attack-trigger`

**P011a** — for `attack-trigger` the engine would bring:
**Contract Hero** {2}{R} — Creature — Human Mercenary Hero 2/3
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, this creature gets +2/+0 until end of turn.

**P011b** — for `attack-trigger` the engine would bring:
**Shaleskin Bruiser** {6}{R} — Creature — Beast 4/4
> Trample
> Whenever this creature attacks, it gets +3/+0 until end of turn for each other attacking Beast.

---

### C012
**Assassin Gauntlet** {2}{U} — Artifact — Equipment
> When this Equipment enters, attach it to up to one target creature you control. Tap all creatures target opponent controls.
> Equipped creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, draw a card, then discard a card."
> Equip {2}

The engine says it looks for: `evasion-granting`, `graveyard-ability`

**P012a** — for `evasion-granting` the engine would bring:
**Rousing Read** {2}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, draw two cards, then discard a card.
> Enchanted creature gets +1/+1 and has flying.

**P012b** — for `evasion-granting` the engine would bring:
**Paragon of Gathering Mists** {3}{U} — Creature — Human Wizard 2/2
> Other blue creatures you control get +1/+1.
> {U}, {T}: Another target blue creature you control gains flying until end of turn.

**P012c** — for `graveyard-ability` the engine would bring:
**Merfolk Pupil** {1}{U} — Creature — Merfolk Wizard 1/1
> When this creature enters, draw a card, then discard a card.
> {1}{U}, Exile this card from your graveyard: Draw a card, then discard a card.

**P012d** — for `graveyard-ability` the engine would bring:
**Corpse Cobble** {U}{B} — Instant
> As an additional cost to cast this spell, sacrifice any number of creatures.
> Create an X/X blue and black Zombie creature token with menace, where X is the total power of the sacrificed creatures.
> Flashback {3}{U}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

---

### C013
**Sunstar Lightsmith** {3}{W} — Creature — Human Artificer 3/3
> Whenever you cast your second spell each turn, put a +1/+1 counter on this creature and draw a card.

The engine says it looks for: `second-spell`

**P013a** — for `second-spell` the engine would bring:
**Erase** {W} — Instant
> Exile target enchantment.

**P013b** — for `second-spell` the engine would bring:
**Mighty Leap** {1}{W} — Instant
> Target creature gets +2/+2 and gains flying until end of turn.

---

### C014
**Nicol Bolas, Dragon-God** {U}{B}{B}{B}{R} — Legendary Planeswalker — Bolas
> Nicol Bolas has all loyalty abilities of all other planeswalkers on the battlefield.
> +1: You draw a card. Each opponent exiles a card from their hand or a permanent they control.
> −3: Destroy target creature or planeswalker.
> −8: Each opponent who doesn't control a legendary creature or planeswalker loses the game.

The engine says it looks for: `planeswalkers`

**P014a** — for `planeswalkers` the engine would bring:
**Niko Aris** {X}{W}{U}{U} — Legendary Planeswalker — Niko
> When Niko Aris enters, create X Shard tokens. (They're enchantments with "{2}, Sacrifice this token: Scry 1, then draw a card.")
> +1: Up to one target creature you control can't be blocked this turn. Whenever that creature deals damage this turn, return it to its owner's hand.
> −1: Niko Aris deals 2 damage to target tapped creature for each card you've drawn this turn.
> −1: Create a Shard token.

**P014b** — for `planeswalkers` the engine would bring:
**Ashiok, Wicked Manipulator** {3}{B}{B} — Legendary Planeswalker — Ashiok
> If you would pay life while your library has at least that many cards in it, exile that many cards from the top of your library instead.
> +1: Look at the top two cards of your library. Exile one of them and put the other into your hand.
> −2: Create two 1/1 black Nightmare creature tokens with "At the beginning of combat on your turn, if a card was put into exile this turn, put a +1/+1 counter on this token."
> −7: Target player exiles the top X cards of their library, where X is the total mana value of cards you own in exile.

---

### C015
**Visions of Phyrexia** {2}{R}{R} — Enchantment
> At the beginning of your upkeep, exile the top card of your library. You may play that card this turn.
> At the beginning of your end step, if you didn't play a card from exile this turn, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

The engine says it looks for: `artifacts`

**P015a** — for `artifacts` the engine would bring:
**Ninja's Kunai** {1} — Artifact — Equipment
> Equipped creature has "{1}, {T}, Sacrifice Ninja's Kunai: Ninja's Kunai deals 3 damage to any target."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P015b** — for `artifacts` the engine would bring:
**Boros Locket** {3} — Artifact
> {T}: Add {R} or {W}.
> {R/W}{R/W}{R/W}{R/W}, {T}, Sacrifice this artifact: Draw two cards.

---

### C016
**Infested Fleshcutter** {1}{W} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Whenever equipped creature attacks, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block." (Players dealt combat damage by it also get a poison counter.)
> Equip {2}{W}

The engine says it looks for: `poison`

**P016a** — for `poison` the engine would bring:
**Indoctrination Attendant** {3}{W} — Creature — Phyrexian Cleric 3/4
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, you may return another permanent you control to its owner's hand. If you do, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

**P016b** — for `poison` the engine would bring:
**Ichorclaw Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this creature becomes blocked, it gets +2/+2 until end of turn.

---

### C017
**Reclamation Specialist** {2}{B} — Artifact Creature — Borg 2/2
> {1}, Sacrifice an artifact creature: Draw a card.

The engine says it looks for: `sacrifice`, `has:artifact+creature`, `death-trigger`

**P017a** — for `death-trigger` the engine would bring:
**Magic Pot** {3} — Artifact Creature — Goblin Construct 1/4
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {2}, {T}: Exile target card from a graveyard.

**P017b** — for `death-trigger` the engine would bring:
**Loyal Cathar // Unhallowed Cathar** {W}{W} — Creature — Human Soldier // Creature — Zombie Soldier 2/2
> Vigilance
> When this creature dies, return it to the battlefield transformed under your control at the beginning of the next end step. // This creature can't block.

**P017c** — for `sacrifice` the engine would bring:
**Moan of the Unhallowed** {2}{B}{B} — Sorcery
> Create two 2/2 black Zombie creature tokens.
> Flashback {5}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P017d** — for `sacrifice` the engine would bring:
**Metrognome** {4} — Artifact
> When a spell or ability an opponent controls causes you to discard this card, create four 1/1 colorless Gnome artifact creature tokens.
> {4}, {T}: Create a 1/1 colorless Gnome artifact creature token.

**P017e** — for `has:artifact+creature` the engine would bring:
**Myr Galvanizer** {3} — Artifact Creature — Myr 2/2
> Other Myr creatures you control get +1/+1.
> {1}, {T}: Untap each other Myr you control.

**P017f** — for `has:artifact+creature` the engine would bring:
**Triarch Praetorian** {1}{B} — Artifact Creature — Necron 2/1
> Flying
> Dynastic Codes — When this creature enters from a graveyard, you draw two cards and you lose 2 life.
> Unearth {4}{B} ({4}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C018
**Thoughtweft Trio** {2}{W}{W} — Creature — Kithkin Soldier 5/5
> First strike, vigilance
> Champion a Kithkin (When this enters, sacrifice it unless you exile another Kithkin you control. When this leaves the battlefield, that card returns to the battlefield.)
> This creature can block any number of creatures.

The engine says it looks for: `tribe-kithkin`, `etb`

**P018a** — for `etb` the engine would bring:
**Wreck Remover** {4} — Artifact Creature — Construct 3/4
> Whenever this creature enters or attacks, exile up to one target card from a graveyard. You gain 1 life.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P018b** — for `etb` the engine would bring:
**Veteran Dungeoneer** {3}{W} — Creature — Human Warrior 3/4
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)

**P018c** — for `tribe-kithkin` the engine would bring:
**Omnipresent Impostor** {2} — Basic Creature — Shapeshifter 2/1
> Changeling
> Omnipresent Impostor has all card names.
> As you search your library for one or more cards, you may choose Omnipresent Impostor as one of those cards. (For example, if you search for two land cards, you may find Omnipresent Impostor and a land card.)

**P018d** — for `tribe-kithkin` the engine would bring:
**Impostor of the Sixth Pride** {1}{W} — Creature — Shapeshifter 3/1
> Changeling (This card is every creature type.)

---

### C019
**Multiclass Baldric** {1} — Artifact — Equipment
> Equipped creature has lifelink if you control a Cleric, deathtouch if you control a Rogue, haste if you control a Warrior, and flying if you control a Wizard.
> As long as you have a full party, prevent all damage that would be dealt to equipped creature.
> Equip {2}

The engine says it looks for: `tribe-cleric|rogue|warrior|wizard`, `saboteur`

**P019a** — for `saboteur` the engine would bring:
**Neurok Commando** {1}{U}{U} — Creature — Human Rogue 2/1
> Shroud (This creature can't be the target of spells or abilities.)
> Whenever this creature deals combat damage to a player, you may draw a card.

**P019b** — for `saboteur` the engine would bring:
**Stromkirk Occultist** {2}{R} — Creature — Vampire Horror 3/2
> Trample
> Whenever this creature deals combat damage to a player, exile the top card of your library. Until end of turn, you may play that card.
> Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P019c** — for `tribe-cleric|rogue|warrior|wizard` the engine would bring:
**Daring Thunder-Thief** {3}{U} — Creature — Turtle Rogue 4/4
> Flash
> This creature enters tapped.

**P019d** — for `tribe-cleric|rogue|warrior|wizard` the engine would bring:
**Crooked Custodian** {1}{B} — Creature — Ogre Rogue 3/2
> This creature enters tapped.

---

### C020
**Inner Sanctum** {1}{W}{W} — Enchantment
> Cumulative upkeep—Pay 2 life. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> Prevent all damage that would be dealt to creatures you control.

The engine says it looks for: `lifegain`

**P020a** — for `lifegain` the engine would bring:
**Golden Egg** {2} — Artifact — Food
> When this artifact enters, draw a card.
> {1}, {T}, Sacrifice this artifact: Add one mana of any color.
> {2}, {T}, Sacrifice this artifact: You gain 3 life.

**P020b** — for `lifegain` the engine would bring:
**Call to the Feast** {2}{W}{B} — Sorcery
> Create three 1/1 white Vampire creature tokens with lifelink.

---

### C021
**Samwise Gamgee** {G}{W} — Legendary Creature — Halfling Peasant 2/2
> Whenever another nontoken creature you control enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Sacrifice three Foods: Return target historic card from your graveyard to your hand. (Artifacts, legendaries, and Sagas are historic.)

The engine says it looks for: `artifacts`

**P021a** — for `artifacts` the engine would bring:
**Disrupting Scepter** {3} — Artifact
> {3}, {T}: Target player discards a card. Activate only during your turn.

**P021b** — for `artifacts` the engine would bring:
**Gemstone Array** {4} — Artifact
> {2}: Put a charge counter on this artifact.
> Remove a charge counter from this artifact: Add one mana of any color.

---

### C022
**Chong and Lily, Nomads** {3}{R} — Legendary Creature — Human Bard Ally 3/3
> Whenever one or more Bards you control attack, choose one —
> • Put a lore counter on each of any number of target Sagas you control.
> • Creatures you control get +1/+0 until end of turn for each lore counter among Sagas you control.

The engine says it looks for: `enchantments`, `tribe-bard`, `has:saga`, `tribe-saga`

**P022a** — for `tribe-bard` the engine would bring:
**Blazing Firesinger // Seething Song** {2}{R} // {2}{R} — Creature — Dwarf Bard // Instant 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Add {R}{R}{R}{R}{R}.

**P022b** — for `tribe-bard` the engine would bring:
**Wandering Musicians** {3}{R/W} — Creature — Human Bard Ally 2/5
> Whenever this creature attacks, creatures you control get +1/+0 until end of turn.

**P022c** — for `has:saga` the engine would bring:
**The First Eruption** {2}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — This Saga deals 1 damage to each creature without flying.
> II — Add {R}{R}.
> III — Sacrifice a Mountain. If you do, this Saga deals 3 damage to each creature.

**P022d** — for `has:saga` the engine would bring:
**Yotia Declares War** {1}{R} — Enchantment — Saga
> Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
> I — Create a 0/2 colorless Thopter artifact creature token with flying named Ornithopter.
> II — Tap any number of untapped artifacts you control. When you do, this Saga deals that much damage to target creature or planeswalker.
> III — Up to one target artifact you control becomes an artifact creature with base power and toughness 4/4 until end of turn.

**P022e** — for `tribe-saga` the engine would bring:
**In the Darkness Bind Them** {2}{U}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III — Create a 3/3 black Wraith creature token with menace. The Ring tempts you.
> IV — For each opponent, gain control of up to one target creature that player controls until end of turn. Untap those creatures. They gain haste until end of turn. The Ring tempts you.

**P022f** — for `tribe-saga` the engine would bring:
**Year of Hell** {1}{U}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II, III — Each player draws a card. This Saga deals 2 damage to each player.

---

### C023
**Lightwheel Enhancements** {W} — Enchantment — Aura
> Enchant creature or Vehicle
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Enchanted permanent gets +1/+1 and has vigilance.
> Max speed — You may cast this card from your graveyard.

The engine says it looks for: `discard`, `mill`, `speed`, `vehicles`

**P023a** — for `speed` the engine would bring:
**Tsagan, Raider Warlord** {R}{W}{B} — Legendary Creature — Dinosaur Berserker 1/4
> Double strike
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Whenever Tsagan attacks, creatures you control get +1/+0 until end of turn for each creature you control with first strike or double strike.
> Max speed — Tsagan has deathtouch and other creatures you control have first strike.

**P023b** — for `speed` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P023c** — for `discard` the engine would bring:
**Resilient Wanderer** {2}{W}{W} — Creature — Human Nomad 2/3
> First strike
> Discard a card: This creature gains protection from the color of your choice until end of turn.

**P023d** — for `discard` the engine would bring:
**Argentum Masticore** {5} — Artifact Creature — Phyrexian Masticore 5/5
> First strike, protection from multicolored
> At the beginning of your upkeep, sacrifice this creature unless you discard a card. When you discard a card this way, destroy target nonland permanent an opponent controls with mana value less than or equal to the mana value of the discarded card.

**P023e** — for `mill` the engine would bring:
**Airlift Chaplain** {2}{W} — Creature — Human Cleric 1/1
> Flying
> When this creature enters, mill three cards. You may put a Plains card or a creature card with mana value 3 or less from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P023f** — for `mill` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

---

### C024
**Fear of Death** {1}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> Enchanted creature gets -X/-0, where X is the number of cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`

**P024a** — for `graveyard` the engine would bring:
**Ephara's Dispersal** {2}{U} — Instant
> This spell costs {2} less to cast if it targets an attacking creature.
> Return target creature to its owner's hand. Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P024b** — for `graveyard` the engine would bring:
**Doc Ock's Henchmen** {2}{U} — Creature — Human Villain 2/1
> Flash
> Whenever this creature attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P024c** — for `mill` the engine would bring:
**Cephalid Aristocrat** {4}{U} — Creature — Octopus Noble 3/3
> Whenever this creature becomes the target of a spell or ability, mill two cards.

**P024d** — for `mill` the engine would bring:
**Sage's Row Denizen** {2}{U} — Creature — Vedalken Wizard 2/3
> Whenever another blue creature you control enters, target player mills two cards.

---

### C025
**Kor Spiritdancer** {1}{W} — Creature — Kor Wizard 0/2
> This creature gets +2/+2 for each Aura attached to it.
> Whenever you cast an Aura spell, you may draw a card.

The engine says it looks for: `auras`, `heroic`

**P025a** — for `heroic` the engine would bring:
**Battle Mastery** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has double strike. (It deals both first-strike and regular combat damage.)

**P025b** — for `heroic` the engine would bring:
**Costume Closet** {1}{W} — Artifact
> This artifact enters with two +1/+1 counters on it.
> {T}: Move a +1/+1 counter from this artifact onto target creature you control. Activate only as a sorcery.
> Whenever a modified creature you control leaves the battlefield, put a +1/+1 counter on this artifact. (Equipment, Auras you control, and counters are modifications.)

**P025c** — for `auras` the engine would bring:
**Bonds of Faith** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 as long as it's a Human. Otherwise, it can't attack or block.

**P025d** — for `auras` the engine would bring:
**Mantle of the Ancients** {3}{W}{W} — Enchantment — Aura
> Enchant creature you control
> When this Aura enters, return any number of target Aura and/or Equipment cards from your graveyard to the battlefield attached to enchanted creature.
> Enchanted creature gets +1/+1 for each Aura and Equipment attached to it.

---

### C026
**Haliya, Guided by Light** {2}{W} — Legendary Creature — Human Soldier 3/3
> Whenever Haliya or another creature or artifact you control enters, you gain 1 life.
> At the beginning of your end step, draw a card if you've gained 3 or more life this turn.
> Warp {W} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

The engine says it looks for: `artifacts`, `lifegain`, `tokens`

**P026a** — for `lifegain` the engine would bring:
**Cleric of the Forward Order** {1}{W} — Creature — Human Cleric 2/2
> When this creature enters, you gain 2 life for each creature you control named Cleric of the Forward Order.

**P026b** — for `lifegain` the engine would bring:
**Celestial Force** {5}{W}{W}{W} — Creature — Elemental 7/7
> At the beginning of each upkeep, you gain 3 life.

**P026c** — for `tokens` the engine would bring:
**Mercy Killing** {2}{G/W} — Instant
> Target creature's controller sacrifices it, then creates X 1/1 green and white Elf Warrior creature tokens, where X is that creature's power.

**P026d** — for `tokens` the engine would bring:
**Extricator of Sin // Extricator of Flesh** {2}{W} — Creature — Human Cleric // Creature — Eldrazi Horror 0/3
> When this creature enters, you may sacrifice another permanent. If you do, create a 3/2 colorless Eldrazi Horror creature token.
> Delirium — At the beginning of your upkeep, if there are four or more card types among cards in your graveyard, transform this creature. // Eldrazi you control have vigilance.
> {2}, {T}, Sacrifice a non-Eldrazi creature: Create a 3/2 colorless Eldrazi Horror creature token.

**P026e** — for `artifacts` the engine would bring:
**Bloodtallow Candle** {1} — Artifact
> {6}, {T}, Sacrifice this artifact: Target creature gets -5/-5 until end of turn.

**P026f** — for `artifacts` the engine would bring:
**Dependable Quinjet** {3} — Artifact — Vehicle 3/3
> Flying
> {T}: Add one mana of any color.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C027
**Sidisi, Undead Vizier** {3}{B}{B} — Legendary Creature — Zombie Snake 4/6
> Deathtouch
> Exploit (When this creature enters, you may sacrifice a creature.)
> When Sidisi exploits a creature, you may search your library for a card, put it into your hand, then shuffle.

The engine says it looks for: `sacrifice`, `death-trigger`

**P027a** — for `sacrifice` the engine would bring:
**Shelob's Ambush** {B} — Instant
> Target creature gets +1/+2 and gains deathtouch until end of turn. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P027b** — for `sacrifice` the engine would bring:
**Liliana's Reaver** {2}{B}{B} — Creature — Zombie 4/3
> Deathtouch
> Whenever this creature deals combat damage to a player, that player discards a card and you create a tapped 2/2 black Zombie creature token.

**P027c** — for `death-trigger` the engine would bring:
**Grixis Slavedriver** {5}{B} — Creature — Zombie Giant 4/4
> When this creature leaves the battlefield, create a 2/2 black Zombie creature token.
> Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P027d** — for `death-trigger` the engine would bring:
**Bloated Processor** {2}{B} — Creature — Phyrexian 3/2
> Sacrifice another Phyrexian: Put a +1/+1 counter on this creature.
> When this creature dies, incubate X, where X is its power. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

---

### C028
**Altar of the Wretched // Wretched Bonemass** {2}{B} — Artifact // Creature — Skeleton Horror
> When this artifact enters, you may sacrifice a nontoken creature. If you do, draw X cards, then mill X cards, where X is that creature's power.
> Craft with one or more creatures {2}{B}{B}
> {2}{B}: Return this card from your graveyard to your hand. // Wretched Bonemass's power and toughness are each equal to the total power of the exiled cards used to craft it.
> This creature has flying as long as an exiled card used to craft it has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, protection, reach, trample, and vigilance.

The engine says it looks for: `graveyard`, `tokens`, `discard`, `mill`, `death-trigger`, `graveyard-ability`

**P028a** — for `death-trigger` the engine would bring:
**Clockwork Fox** {3} — Artifact Creature — Fox 3/2
> When this creature leaves the battlefield, you draw two cards and each opponent draws a card.

**P028b** — for `death-trigger` the engine would bring:
**Hornet Harasser** {2}{B}{B} — Creature — Goblin Shaman 2/2
> When this creature dies, target creature gets -2/-2 until end of turn.

**P028c** — for `mill` the engine would bring:
**Heirloom Mirror // Inherited Fiend** {1}{B} — Artifact // Creature — Demon
> {1}, {T}, Pay 1 life, Discard a card: Draw a card, mill a card, then put a ritual counter on this artifact. Then if it has three or more ritual counters on it, remove them and transform it. Activate only as a sorcery. // Flying
> {2}{B}: Exile target creature card from a graveyard. Put a +1/+1 counter on this creature.

**P028d** — for `mill` the engine would bring:
**Syr Konrad, the Grim** {3}{B}{B} — Legendary Creature — Human Knight 5/4
> Whenever another creature dies, or a creature card is put into a graveyard from anywhere other than the battlefield, or a creature card leaves your graveyard, Syr Konrad deals 1 damage to each opponent.
> {1}{B}: Each player mills a card. (They each put the top card of their library into their graveyard.)

**P028e** — for `graveyard` the engine would bring:
**Shriek, Treblemaker** {2}{B/R} — Legendary Creature — Mutant Villain 2/3
> At the beginning of your first main phase, you may discard a card. When you do, target creature can't block this turn.
> Sonic Blast — Whenever a creature an opponent controls dies, Shriek deals 1 damage to that player.

**P028f** — for `graveyard` the engine would bring:
**Scarblade Scout** {1}{B} — Creature — Elf Scout 2/2
> Lifelink
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)

---

### C029
**Spark Mage** {R} — Creature — Dwarf Wizard 1/1
> Whenever this creature deals combat damage to a player, you may have this creature deal 1 damage to target creature that player controls.

The engine says it looks for: `evasion-granting`

**P029a** — for `evasion-granting` the engine would bring:
**Captain's Hook** {3} — Artifact — Equipment
> Equipped creature gets +2/+0, has menace, and is a Pirate in addition to its other creature types.
> Whenever this Equipment becomes unattached from a permanent, destroy that permanent.
> Equip {1}

**P029b** — for `evasion-granting` the engine would bring:
**Angrath, Captain of Chaos** {2}{B/R}{B/R} — Legendary Planeswalker — Angrath
> Creatures you control have menace.
> −2: Amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

---

### C030
**Leader, Super-Genius** {2}{U}{U} — Legendary Creature — Gamma Scientist Villain 1/3
> If a creature you control would connive, instead you draw a card, then that creature connives.
> At the beginning of combat on your turn, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

The engine says it looks for: `connive`, `graveyard-ability`

**P030a** — for `connive` the engine would bring:
**Psionic Snoop** {2}{U} — Creature — Human Rogue 0/3
> Flash
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P030b** — for `connive` the engine would bring:
**Hypnotic Grifter** {U} — Creature — Human Rogue 1/2
> {3}: This creature connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P030c** — for `graveyard-ability` the engine would bring:
**Galedrifter // Waildrifter** {3}{U} — Creature — Hippogriff // Creature — Hippogriff Spirit 3/2
> Flying
> Disturb {4}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> If Waildrifter would be put into a graveyard from anywhere, exile it instead.

**P030d** — for `graveyard-ability` the engine would bring:
**Winterthorn Blessing** {G}{U} — Sorcery
> Put a +1/+1 counter on up to one target creature you control. Tap up to one target creature you don't control, and that creature doesn't untap during its controller's next untap step.
> Flashback {1}{G}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C031
**Last Night Together** {3}{R}{G} — Sorcery
> Choose two target creatures. Untap them. Put two +1/+1 counters on each of them. They gain vigilance, indestructible, and haste until end of turn. After this main phase, there is an additional combat phase. Only the chosen creatures can attack during that combat phase.

The engine says it looks for: `attack-trigger`

**P031a** — for `attack-trigger` the engine would bring:
**Emergent Woodwurm** {6}{G} — Creature — Wurm 4/4
> Backup 3 (When this creature enters, put three +1/+1 counters on target creature. If that's another creature, it gains the following ability until end of turn.)
> Whenever this creature attacks, look at the top X cards of your library, where X is its power. You may put a permanent card with mana value X or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

**P031b** — for `attack-trigger` the engine would bring:
**Sludge Titan** {4}{B/G}{B/G} — Creature — Zombie Giant 6/6
> Trample
> Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

---

### C032
**She-Hulk, Wallbreaker** {5}{R} — Legendary Creature — Gamma Hero 5/5
> Trample
> Other Heroes you control have trample.
> Whenever a Hero you control becomes blocked, put a +1/+1 counter on that Hero for each creature blocking it.

The engine says it looks for: `tribe-hero`

**P032a** — for `tribe-hero` the engine would bring:
**Sizzling Changeling** {2}{R} — Creature — Shapeshifter 3/2
> Changeling (This card is every creature type.)
> When this creature dies, exile the top card of your library. Until the end of your next turn, you may play that card.

**P032b** — for `tribe-hero` the engine would bring:
**Feisty Spikeling** {1}{R/W} — Creature — Shapeshifter 2/1
> Changeling (This card is every creature type.)
> During your turn, this creature has first strike.

---

### C033
**Necromancer's Stockpile** {1}{B} — Enchantment
> {1}{B}, Discard a creature card: Draw a card. If the discarded card was a Zombie card, create a tapped 2/2 black Zombie creature token.

The engine says it looks for: `tribe-zombie`, `graveyard-ability`, `reanimation`

**P033a** — for `reanimation` the engine would bring:
**Live or Die** {3}{B}{B} — Instant
> Choose one —
> • Return target creature card from your graveyard to the battlefield.
> • Destroy target creature.

**P033b** — for `reanimation` the engine would bring:
**Resistance Is Futile** {1}{B} — Sorcery
> Choose one —
> • Destroy target nonartifact creature.
> • Return target artifact creature card with mana value 3 or less from your graveyard to the battlefield.

**P033c** — for `tribe-zombie` the engine would bring:
**Engine Rat** {B} — Creature — Zombie Rat 1/1
> Deathtouch
> {5}{B}: Each opponent loses 2 life.

**P033d** — for `tribe-zombie` the engine would bring:
**Phyrexian Scuta** {3}{B} — Creature — Phyrexian Zombie 3/3
> Kicker—Pay 3 life. (You may pay 3 life in addition to any other costs as you cast this spell.)
> If this creature was kicked, it enters with two +1/+1 counters on it.

**P033e** — for `graveyard-ability` the engine would bring:
**Adorned Crocodile** {4}{B} — Creature — Crocodile 5/3
> When this creature dies, create a 2/2 black Zombie Druid creature token.
> Renew — {B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P033f** — for `graveyard-ability` the engine would bring:
**Wake the Dragon** {4}{B}{R} — Sorcery
> Create a 6/6 black and red Dragon creature token with flying, menace, and "Whenever this token deals combat damage to a player, gain control of target artifact that player controls."
> Flashback {6}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C034
**T'Challa, the Black Panther** {1}{G}{W} — Legendary Creature — Human Noble Hero 2/2
> Whenever T'Challa enters or attacks, create a tapped Vibranium token. (It's an artifact with indestructible and "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
> Whenever you cast an artifact spell with mana value 4 or greater, put two +1/+1 counters on T'Challa.

The engine says it looks for: `artifacts`, `has:artifact+mv>=4`

**P034a** — for `has:artifact+mv>=4` the engine would bring:
**Brass Infiniscope** {4} — Artifact
> {T}: Add {C}{C}. When you next cast a spell with {X} in its mana cost this turn, you draw a card and gain half X life, rounded down.

**P034b** — for `has:artifact+mv>=4` the engine would bring:
**Titanium Golem** {5} — Artifact Creature — Golem 3/3
> {1}{W}: This creature gains first strike until end of turn.

**P034c** — for `artifacts` the engine would bring:
**Glowcap Lantern** {G} — Artifact — Equipment
> Equipped creature has "You may look at the top card of your library any time" and "Whenever this creature attacks, it explores." (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard.)
> Equip {2}

**P034d** — for `artifacts` the engine would bring:
**Genesis Chamber** {2} — Artifact
> Whenever a nontoken creature enters, if this artifact is untapped, that creature's controller creates a 1/1 colorless Myr artifact creature token.

---

### C035
**Chronicle of Victory** {6} — Legendary Artifact
> As Chronicle of Victory enters, choose a creature type.
> Creatures you control of the chosen type get +2/+2 and have first strike and trample.
> Whenever you cast a spell of the chosen type, draw a card.

The engine says it looks for: `tribe-any`

**P035a** — for `tribe-any` the engine would bring:
**Shatterskull Giant** {2}{R}{R} — Creature — Giant Warrior 4/3
> 

**P035b** — for `tribe-any` the engine would bring:
**Douser of Lights** {4}{B} — Creature — Horror 4/5
> 

---

### C036
**Cateran Kidnappers** {2}{B}{B} — Creature — Human Mercenary 4/2
> {3}, {T}: Search your library for a Mercenary permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.

The engine says it looks for: `has:mercenary+permanent+mv<=3`, `tribe-mercenary`

**P036a** — for `tribe-mercenary` the engine would bring:
**Spineless Thug** {1}{B} — Creature — Phyrexian Zombie Mercenary 2/2
> This creature can't block.

**P036b** — for `tribe-mercenary` the engine would bring:
**Merciless Enforcers** {1}{B} — Creature — Human Mercenary Villain 2/1
> Lifelink
> {3}{B}: This creature deals 1 damage to each opponent.

**P036c** — for `has:mercenary+permanent+mv<=3` the engine would bring:
**Goblin Turncoat** {1}{B} — Creature — Goblin Mercenary 2/1
> Sacrifice a Goblin: Regenerate this creature.

**P036d** — for `has:mercenary+permanent+mv<=3` the engine would bring:
**Death Charmer** {2}{B} — Creature — Worm Mercenary 2/2
> Whenever this creature deals combat damage to a creature, that creature's controller loses 2 life unless they pay {2}.

---

### C037
**Norman Osborn // Green Goblin** {1}{U} — Legendary Creature — Human Scientist Villain // Legendary Creature — Goblin Human Villain 1/1
> Norman Osborn can't be blocked.
> Whenever Norman Osborn deals combat damage to a player, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> {1}{U}{B}{R}: Transform Norman Osborn. Activate only as a sorcery. // Flying, menace
> Spells you cast from your graveyard cost {2} less to cast.
> Goblin Formula — Each nonland card in your graveyard has mayhem. The mayhem cost is equal to its mana cost. (You may cast a card from your graveyard for its mayhem cost if you discarded it this turn. Timing rules still apply.)

The engine says it looks for: `graveyard-ability`, `discard`

**P037a** — for `discard` the engine would bring:
**Disciple of Deceit** {U}{B} — Creature — Human Rogue 1/3
> Inspired — Whenever this creature becomes untapped, you may discard a nonland card. If you do, search your library for a card with the same mana value as that card, reveal it, put it into your hand, then shuffle.

**P037b** — for `discard` the engine would bring:
**Psychic Pickpocket** {4}{U} — Creature — Octopus Rogue 3/2
> When this creature enters, it connives. When it connives this way, return up to one target nonland permanent to its owner's hand. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P037c** — for `graveyard-ability` the engine would bring:
**Tracker's Instincts** {1}{G} — Sorcery
> Reveal the top four cards of your library. Put a creature card from among them into your hand and the rest into your graveyard.
> Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P037d** — for `graveyard-ability` the engine would bring:
**Geistblast** {2}{R} — Instant
> Geistblast deals 2 damage to any target.
> {2}{U}, Exile this card from your graveyard: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

---

### C038
**Ketramose, the New Dawn** {1}{W}{B} — Legendary Creature — God 4/4
> Menace, lifelink, indestructible
> Ketramose can't attack or block unless there are seven or more cards in exile.
> Whenever one or more cards are put into exile from graveyards and/or the battlefield during your turn, you draw a card and lose 1 life.

The engine says it looks for: `graveyard`, `opp-exile`

**P038a** — for `opp-exile` the engine would bring:
**Food Coma** {3}{W} — Enchantment
> When this enchantment enters, exile target creature an opponent controls until this enchantment leaves the battlefield. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P038b** — for `opp-exile` the engine would bring:
**Fall of the First Civilization** {2}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You and target opponent each draw two cards.
> II — Exile target artifact an opponent controls.
> III — Each player chooses three nonland permanents they control. Destroy all other nonland permanents.

**P038c** — for `graveyard` the engine would bring:
**Paradox Shaper // Omit Variables** {1}{U/B} // {U/B} — Creature — Octopus Wizard // Sorcery 1/3
> At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared.
> {2}: Put target card from your graveyard on the bottom of your library. // Mill three cards. (Put the top three cards of your library into your graveyard.)

**P038d** — for `graveyard` the engine would bring:
**Sigarda's Imprisonment** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack or block.
> {4}{W}: Exile enchanted creature. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

---

### C039
**Captive Weird // Compleated Conjurer** {U} — Creature — Weird // Creature — Phyrexian Weird 1/3
> Defender
> {3}{R/P}: Transform this creature. Activate only as a sorcery. ({R/P} can be paid with either {R} or 2 life.) // When this creature transforms into Compleated Conjurer, exile the top card of your library. Until the end of your next turn, you may play that card.

The engine says it looks for: `transform`

**P039a** — for `transform` the engine would bring:
**Smoldering Egg // Ashmouth Dragon** {1}{R} — Creature — Dragon Egg // Creature — Dragon 0/4
> Defender
> Whenever you cast an instant or sorcery spell, put a number of ember counters on this creature equal to the amount of mana spent to cast that spell. Then if this creature has seven or more ember counters on it, remove them and transform this creature. // Flying
> Whenever you cast an instant or sorcery spell, this creature deals 2 damage to any target.

**P039b** — for `transform` the engine would bring:
**Breakneck Rider // Neck Breaker** {1}{R}{R} — Creature — Human Scout Werewolf // Creature — Werewolf 3/3
> At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Attacking creatures you control get +1/+0 and have trample.
> At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

---

### C040
**Realm-Scorcher Hellkite** {4}{R}{R} — Creature — Dragon 4/6
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> Flying, haste
> When this creature enters, if it was bargained, add four mana in any combination of colors.
> {1}{R}: This creature deals 1 damage to any target.

The engine says it looks for: `sacrifice`, `tokens`, `artifacts`

**P040a** — for `artifacts` the engine would bring:
**Honed Khopesh** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P040b** — for `artifacts` the engine would bring:
**Dependable Quinjet** {3} — Artifact — Vehicle 3/3
> Flying
> {T}: Add one mana of any color.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P040c** — for `tokens` the engine would bring:
**Riku of Many Paths** {G}{U}{R} — Legendary Creature — Human Wizard 3/3
> Whenever you cast a modal spell, choose up to X, where X is the number of times you chose a mode for that spell —
> • Exile the top card of your library. Until the end of your next turn, you may play it.
> • Put a +1/+1 counter on Riku. It gains trample until end of turn.
> • Create a 1/1 blue Bird creature token with flying.

**P040d** — for `tokens` the engine would bring:
**Heroes of the Revel** {4}{R} — Creature — Satyr Soldier 4/4
> When this creature enters, create a 1/1 red Satyr creature token with "This token can't block."
> Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

**P040e** — for `sacrifice` the engine would bring:
**Ponyback Brigade** {3}{R}{W}{B} — Creature — Goblin Warrior 2/2
> When this creature enters or is turned face up, create three 1/1 red Goblin creature tokens.
> Morph {2}{R}{W}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P040f** — for `sacrifice` the engine would bring:
**Hero of the Nyxborn** {1}{R}{W} — Enchantment Creature — Human Soldier 2/2
> When this creature enters, create a 1/1 white Human Soldier creature token.
> Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

---

### C041
**Diary of Dreams** {2} — Artifact — Book
> Whenever you cast an instant or sorcery spell, put a page counter on this artifact.
> {5}, {T}: Draw a card. This ability costs {1} less to activate for each page counter on this artifact.

The engine says it looks for: `spells`

**P041a** — for `spells` the engine would bring:
**Heartless Act** {1}{B} — Instant
> Choose one —
> • Destroy target creature with no counters on it.
> • Remove up to three counters from target creature.

**P041b** — for `spells` the engine would bring:
**Curtain of Light** {1}{W} — Instant
> Cast this spell only during combat after blockers are declared.
> Target unblocked attacking creature becomes blocked. (This spell works on creatures that can't be blocked.)
> Draw a card.

---

### C042
**Rune-Tail, Kitsune Ascendant // Rune-Tail's Essence** {2}{W} — Legendary Creature — Fox Monk // Legendary Enchantment 2/2
> When you have 30 or more life, flip Rune-Tail. // Prevent all damage that would be dealt to creatures you control.

The engine says it looks for: `lifegain`

**P042a** — for `lifegain` the engine would bring:
**Narci, Fable Singer** {1}{W}{B}{G} — Legendary Creature — Human Bard 3/3
> Lifelink
> Whenever you sacrifice an enchantment, draw a card.
> Whenever the final chapter ability of a Saga you control resolves, each opponent loses X life and you gain X life, where X is that Saga's mana value.

**P042b** — for `lifegain` the engine would bring:
**Ondu War Cleric** {1}{W} — Creature — Human Cleric Ally 2/2
> Cohort — {T}, Tap an untapped Ally you control: You gain 2 life.

---

### C043
**Bumi, King of Three Trials** {5}{G} — Legendary Creature — Human Noble Ally 4/4
> When Bumi enters, choose up to X, where X is the number of Lesson cards in your graveyard —
> • Put three +1/+1 counters on Bumi.
> • Target player scries 3.
> • Earthbend 3. (Target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

The engine says it looks for: `lessons`, `mill`, `discard`

**P043a** — for `discard` the engine would bring:
**Lesser Masticore** {2} — Artifact Creature — Masticore 2/2
> As an additional cost to cast this spell, discard a card.
> {4}: This creature deals 1 damage to target creature.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P043b** — for `discard` the engine would bring:
**Oblivious Bookworm** {G}{U} — Creature — Human Wizard 2/3
> At the beginning of your end step, you may draw a card. If you do, discard a card unless a permanent entered the battlefield face down under your control this turn or you turned a permanent face up this turn.

**P043c** — for `lessons` the engine would bring:
**Seismic Sense** {G} — Sorcery — Lesson
> Look at the top X cards of your library, where X is the number of lands you control. You may reveal a creature or land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P043d** — for `lessons` the engine would bring:
**Environmental Sciences** {2} — Sorcery — Lesson
> Search your library for a basic land card, reveal it, put it into your hand, then shuffle. You gain 2 life.

**P043e** — for `mill` the engine would bring:
**Aftermath Analyst** {1}{G} — Creature — Elf Detective 1/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{G}, Sacrifice this creature: Return all land cards from your graveyard to the battlefield tapped.

**P043f** — for `mill` the engine would bring:
**Greenhouse // Rickety Gazebo** {2}{G} // {3}{G} — Enchantment — Room // Enchantment — Room
> Lands you control have "{T}: Add one mana of any color."
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, mill four cards, then return up to two permanent cards from among them to your hand.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

---

### C044
**Brainstealer Dragon** {5}{B}{B} — Creature — Dragon Horror 6/6
> Flying
> At the beginning of your end step, exile the top card of each opponent's library. You may play those cards for as long as they remain exiled. If you cast a spell this way, you may spend mana as though it were mana of any color to cast it.
> Whenever a nonland permanent an opponent owns enters the battlefield under your control, they lose life equal to its mana value.

The engine says it looks for: `steal`

**P044a** — for `steal` the engine would bring:
**Tribute to Horobi // Echo of Death's Wail** {1}{B} — Enchantment — Saga // Enchantment Creature — Spirit
> (As this Saga enters and after your draw step, add a lore counter.)
> I, II — Each opponent creates a 1/1 black Rat Rogue creature token.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying, haste
> When this creature enters, gain control of all Rat tokens.
> Whenever this creature attacks, you may sacrifice another creature. If you do, draw a card.

**P044b** — for `steal` the engine would bring:
**Crown of Empires** {2} — Artifact
> {3}, {T}: Tap target creature. Gain control of that creature instead if you control artifacts named Scepter of Empires and Throne of Empires.

---

### C045
**Bond of Revival** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield. It gains haste until your next turn.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P045a** — for `mill` the engine would bring:
**Morgue Thrull** {2}{B} — Creature — Thrull 2/2
> Sacrifice this creature: Mill three cards.

**P045b** — for `mill` the engine would bring:
**Unseal the Necropolis** {2}{B} — Instant
> Each player mills three cards. Then you return up to two creature cards from your graveyard to your hand. (To mill three cards, a player puts the top three cards of their library into their graveyard.)

**P045c** — for `discard` the engine would bring:
**Junk Golem** {4} — Artifact Creature — Golem 0/0
> This creature enters with three +1/+1 counters on it.
> At the beginning of your upkeep, sacrifice this creature unless you remove a +1/+1 counter from it.
> {1}, Discard a card: Put a +1/+1 counter on this creature.

**P045d** — for `discard` the engine would bring:
**Hallway Heckler // Vicious Verse** {2}{R} // {B/R} — Creature — Elemental Sorcerer // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}, Discard a card: Draw a card. // Vicious Verse deals 1 damage to target opponent.

**P045e** — for `graveyard` the engine would bring:
**Maestros Initiate** {2}{B} — Creature — Human Citizen 3/1
> {4}{U/R}, Exile this card from your graveyard: Draw two cards, then discard a card.

**P045f** — for `graveyard` the engine would bring:
**Blood Servitor** {3} — Artifact Creature — Construct 2/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

---

### C046
**Igneous Inspiration** {2}{R} — Sorcery
> Igneous Inspiration deals 3 damage to any target.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

The engine says it looks for: `lessons`

**P046a** — for `lessons` the engine would bring:
**Elemental Summoning** {3}{U/R}{U/R} — Sorcery — Lesson
> Create a 4/4 blue and red Elemental creature token.

**P046b** — for `lessons` the engine would bring:
**Iroh's Demonstration** {1}{R} — Sorcery — Lesson
> Choose one —
> • Iroh's Demonstration deals 1 damage to each creature your opponents control.
> • Iroh's Demonstration deals 4 damage to target creature.

---

### C047
**Lys Alana Dignitary** {1}{G} — Creature — Elf Advisor 2/3
> As an additional cost to cast this spell, behold an Elf or pay {2}. (To behold an Elf, choose an Elf you control or reveal an Elf card from your hand.)
> {T}: Add {G}{G}. Activate only if there is an Elf card in your graveyard.

The engine says it looks for: `tribe-elf`, `discard`, `mill`

**P047a** — for `discard` the engine would bring:
**Nantuko Cultivator** {3}{G} — Creature — Insect Druid 2/2
> When this creature enters, you may discard any number of land cards. Put that many +1/+1 counters on this creature and draw that many cards.

**P047b** — for `discard` the engine would bring:
**Surge of Strength** {R}{G} — Instant
> As an additional cost to cast this spell, discard a red or green card.
> Target creature gains trample and gets +X/+0 until end of turn, where X is that creature's mana value.

**P047c** — for `tribe-elf` the engine would bring:
**Conclave Cavalier** {G}{G}{W}{W} — Creature — Centaur Knight 4/4
> Vigilance
> When this creature dies, create two 2/2 green and white Elf Knight creature tokens with vigilance.

**P047d** — for `tribe-elf` the engine would bring:
**Tajuru Pathwarden** {4}{G} — Creature — Elf Warrior Ally 5/4
> Vigilance (Attacking doesn't cause this creature to tap.)
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)

**P047e** — for `mill` the engine would bring:
**Blanchwood Prowler** {1}{G} — Creature — Elemental 1/1
> When this creature enters, mill three cards. You may put a land card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P047f** — for `mill` the engine would bring:
**Vilespawn Spider** {G}{U} — Creature — Spider 2/3
> Reach
> At the beginning of your upkeep, mill a card. (Put the top card of your library into your graveyard.)
> {2}{G}{U}, {T}, Sacrifice this creature: Create a 1/1 green Insect creature token for each creature card in your graveyard. Activate only as a sorcery.

---

### C048
**Glen Elendra Pranksters** {3}{U} — Creature — Faerie Wizard 1/3
> Flying
> Whenever you cast a spell during an opponent's turn, you may return target creature you control to its owner's hand.

The engine says it looks for: `spells`, `etb`, `flash`

**P048a** — for `spells` the engine would bring:
**Give // Take** {2}{G} // {2}{U} — Sorcery // Sorcery
> Put three +1/+1 counters on target creature.
> Fuse (You may cast one or both halves of this card from your hand.) // Remove all +1/+1 counters from target creature you control. Draw that many cards.
> Fuse (You may cast one or both halves of this card from your hand.)

**P048b** — for `spells` the engine would bring:
**Expel from Orazca** {1}{U} — Instant
> Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
> Return target nonland permanent to its owner's hand. If you have the city's blessing, you may put that permanent on top of its owner's library instead.

**P048c** — for `flash` the engine would bring:
**Raff Capashen, Ship's Mage** {2}{W}{U} — Legendary Creature — Human Wizard 3/3
> Flash
> Flying
> You may cast historic spells as though they had flash. (Artifacts, legendaries, and Sagas are historic.)

**P048d** — for `flash` the engine would bring:
**Dire Mimic** {2} — Artifact — Treasure
> Flash
> {T}, Sacrifice this artifact: Add one mana of any color.
> {3}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 5/5 until end of turn.

**P048e** — for `etb` the engine would bring:
**Champion of Wits** {2}{U} — Creature — Snake Wizard 2/1
> When this creature enters, you may draw cards equal to its power. If you do, discard two cards.
> Eternalize {5}{U}{U} ({5}{U}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Snake Wizard with no mana cost. Eternalize only as a sorcery.)

**P048f** — for `etb` the engine would bring:
**Burrog Befuddler** {1}{U} — Creature — Frog Wizard 2/1
> Flash (You may cast this spell any time you could cast an instant.)
> When this creature enters, target creature an opponent controls gets -1/-0 until end of turn.

---

### C049
**Chalk Outline** {3}{G} — Enchantment
> Whenever one or more creature cards leave your graveyard, create a 2/2 white and blue Detective creature token, then investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

The engine says it looks for: `graveyard`, `reanimation`, `graveyard-ability`, `mill`, `discard`

**P049a** — for `reanimation` the engine would bring:
**Havi, the All-Father** {3}{R}{G}{W} — Legendary Creature — God Warrior 6/6
> Havi has indestructible as long as there are four or more historic cards in your graveyard. (Artifacts, legendaries, and Sagas are historic.)
> Sage Project — Whenever Havi or another legendary creature you control dies, return target legendary creature card with lesser mana value from your graveyard to the battlefield tapped.

**P049b** — for `reanimation` the engine would bring:
**Kheru Lich Lord** {3}{B}{G}{U} — Creature — Zombie Wizard 4/4
> At the beginning of your upkeep, you may pay {2}{B}. If you do, return a creature card at random from your graveyard to the battlefield. It gains flying, trample, and haste. Exile that card at the beginning of your next end step. If it would leave the battlefield, exile it instead of putting it anywhere else.

**P049c** — for `mill` the engine would bring:
**Tribune of Rot** {1}{B/G}{B/G} — Creature — Elf Shaman 3/3
> Whenever this creature attacks, mill two cards. For each creature card milled this way, create a 1/1 green Saproling creature token.

**P049d** — for `mill` the engine would bring:
**Say Its Name** {1}{G} — Sorcery
> Mill three cards. Then you may return a creature or land card from your graveyard to your hand.
> Exile this card and two other cards named Say Its Name from your graveyard: Search your graveyard, hand, and/or library for a card named Altanak, the Thrice-Called and put it onto the battlefield. If you search your library this way, shuffle. Activate only as a sorcery.

**P049e** — for `discard` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P049f** — for `discard` the engine would bring:
**Thranduil, the Elvenking** {2}{B}{G}{U} — Legendary Creature — Elf Noble 5/6
> Thranduil has all activated abilities of all Elf cards in your graveyard.
> Whenever another legendary Elf you control enters, draw two cards, then discard a card.

---

### C050
**Strong Back** {2}{G} — Enchantment — Aura
> Enchant creature
> Equip abilities you activate that target enchanted creature cost {3} less to activate.
> Aura spells you cast that target enchanted creature cost {3} less to cast.
> Enchanted creature gets +2/+2 for each Aura and Equipment attached to it.

The engine says it looks for: `equipment`, `activated-ability`, `auras`

**P050a** — for `activated-ability` the engine would bring:
**Igneous Golem** {5} — Artifact Creature — Golem 3/4
> {2}: This creature gains trample until end of turn.

**P050b** — for `activated-ability` the engine would bring:
**Catti-brie of Mithral Hall** {G}{W} — Legendary Creature — Human Archer 2/2
> Reach, first strike
> Whenever Catti-brie attacks, put a +1/+1 counter on it for each Equipment attached to it.
> {1}, Remove all +1/+1 counters from Catti-brie: It deals X damage to target attacking or blocking creature an opponent controls, where X is the number of counters removed this way.

**P050c** — for `equipment` the engine would bring:
**Multiclass Baldric** {1} — Artifact — Equipment
> Equipped creature has lifelink if you control a Cleric, deathtouch if you control a Rogue, haste if you control a Warrior, and flying if you control a Wizard.
> As long as you have a full party, prevent all damage that would be dealt to equipped creature.
> Equip {2}

**P050d** — for `equipment` the engine would bring:
**Empyrial Plate** {2} — Artifact — Equipment
> Equipped creature gets +1/+1 for each card in your hand.
> Equip {2}

**P050e** — for `auras` the engine would bring:
**Presence of Gond** {2}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "{T}: Create a 1/1 green Elf Warrior creature token."

**P050f** — for `auras` the engine would bring:
**Animal Friend** {1}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "Whenever this creature attacks, create a 1/1 green Squirrel creature token. Put a +1/+1 counter on that token for each Aura and Equipment attached to this creature other than Animal Friend."

---

### C051
**Leyline Dowser** {2} — Artifact
> {1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
> Tap an untapped legendary creature you control: Untap this artifact.

The engine says it looks for: `spells`

**P051a** — for `spells` the engine would bring:
**Ambition's Cost** {3}{B} — Sorcery
> You draw three cards and lose 3 life.

**P051b** — for `spells` the engine would bring:
**Merciless Resolve** {2}{B} — Instant
> As an additional cost to cast this spell, sacrifice a creature or land.
> Draw two cards.

---

### C052
**Merfolk Falconer** {3}{U}{U} — Creature — Merfolk Wizard 4/4
> Flying
> Whenever you cast a kicked spell, scry 2.

The engine says it looks for: `kicker`

**P052a** — for `kicker` the engine would bring:
**Fires of Victory** {1}{R} — Instant
> Kicker {2}{U} (You may pay an additional {2}{U} as you cast this spell.)
> If this spell was kicked, draw a card. Fires of Victory deals damage to target creature or planeswalker equal to the number of cards in your hand.

**P052b** — for `kicker` the engine would bring:
**Tempest Owl** {1}{U} — Creature — Bird 1/2
> Kicker {4}{U} (You may pay an additional {4}{U} as you cast this spell.)
> Flying
> When this creature enters, if it was kicked, tap up to three target permanents.

---

### C053
**Sailors' Bane** {7}{U}{U} — Creature — Dragon Turtle 7/7
> This spell costs {1} less to cast for each card you own in exile and in your graveyard that's an instant card, a sorcery card, or a card that has an Adventure.
> Ward {4} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {4}.)

The engine says it looks for: `spells`, `adventure`

**P053a** — for `adventure` the engine would bring:
**Sword Coast Serpent // Capsizing Wave** {5}{U}{U} // {1}{U} — Creature — Serpent Dragon // Instant — Adventure 6/6
> This creature can't be blocked as long as you've cast a noncreature spell this turn. // Return target creature to its owner's hand. (Then exile this card. You may cast the creature later from exile.)

**P053b** — for `adventure` the engine would bring:
**Frolicking Familiar // Blow Off Steam** {2}{U} // {R} — Creature — Otter Wizard // Instant — Adventure 2/2
> Flying
> Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. // Blow Off Steam deals 1 damage to any target. (Then exile this card. You may cast the creature later from exile.)

**P053c** — for `spells` the engine would bring:
**Phantasmal Form** {2}{U} — Instant
> Until end of turn, up to two target creatures each have base power and toughness 3/3, gain flying, and become blue Illusions in addition to their other colors and types.
> Draw a card.

**P053d** — for `spells` the engine would bring:
**Totally Lost** {4}{U} — Instant
> Put target nonland permanent on top of its owner's library.

---

### C054
**Crypt Lurker** {3}{B} — Creature — Horror 3/4
> When this creature enters, you may sacrifice a creature or discard a creature card. If you do, draw a card.

The engine says it looks for: `tokens`, `death-trigger`, `graveyard-ability`

**P054a** — for `death-trigger` the engine would bring:
**Lord Xander, the Collector** {4}{U}{B}{R} — Legendary Creature — Vampire Demon Noble 6/6
> When Lord Xander enters, target opponent discards half the cards in their hand, rounded down.
> Whenever Lord Xander attacks, defending player mills half their library, rounded down.
> When Lord Xander dies, target opponent sacrifices half the nonland permanents they control of their choice, rounded down.

**P054b** — for `death-trigger` the engine would bring:
**Soulcage Fiend** {1}{B}{B} — Creature — Demon 3/2
> When this creature dies, each player loses 3 life.

**P054c** — for `graveyard-ability` the engine would bring:
**Wither and Bloom** {1}{B} — Instant
> Target creature gets -3/-3 until end of turn.
> {1}{B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature you control. Activate only as a sorcery.

**P054d** — for `graveyard-ability` the engine would bring:
**Rakshasa Debaser** {4}{B}{B} — Creature — Demon 6/6
> Whenever this creature attacks, put target creature card from defending player's graveyard onto the battlefield under your control.
> Encore {6}{B}{B} ({6}{B}{B}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

**P054e** — for `tokens` the engine would bring:
**Haunt the Network** {3}{U}{B} — Sorcery
> Choose target opponent. Create two 1/1 colorless Thopter artifact creature tokens with flying. Then the chosen player loses X life and you gain X life, where X is the number of artifacts you control.

**P054f** — for `tokens` the engine would bring:
**Obscura Ascendancy** {W}{U}{B} — Enchantment
> Whenever you cast a spell, if its mana value is equal to 1 plus the number of soul counters on this enchantment, put a soul counter on this enchantment, then create a 2/2 white Spirit creature token with flying.
> As long as there are five or more soul counters on this enchantment, Spirits you control get +3/+3.

---

### C055
**Grand Warlord Radha** {2}{R}{G} — Legendary Creature — Elf Warrior 3/4
> Haste
> Whenever one or more creatures you control attack, add that much mana in any combination of {R} and/or {G}. Until end of turn, you don't lose this mana as steps and phases end.

The engine says it looks for: `mana-sink`

**P055a** — for `mana-sink` the engine would bring:
**Tovolar, Dire Overlord // Tovolar, the Midnight Scourge** {1}{R}{G} — Legendary Creature — Human Werewolf // Legendary Creature — Werewolf 3/3
> Whenever a Wolf or Werewolf you control deals combat damage to a player, draw a card.
> At the beginning of your upkeep, if you control three or more Wolves and/or Werewolves, it becomes night. Then transform any number of Human Werewolves you control.
> Daybound // Whenever a Wolf or Werewolf you control deals combat damage to a player, draw a card.
> {X}{R}{G}: Target Wolf or Werewolf you control gets +X/+0 and gains trample until end of turn.
> Nightbound

**P055b** — for `mana-sink` the engine would bring:
**Blaster, Combat DJ // Blaster, Morale Booster** {3}{R}{G} — Legendary Artifact Creature — Robot // Legendary Artifact 3/3
> More Than Meets the Eye {1}{R}{G} (You may cast this card converted for {1}{R}{G}.)
> Other nontoken artifact creatures and Vehicles you control have modular 1. (They enter with an additional +1/+1 counter on them. When they die, you may put their +1/+1 counters on target artifact creature.)
> Whenever you put one or more +1/+1 counters on Blaster, convert it. // Modular 3
> {X}, {T}: Move X +1/+1 counters from Blaster onto another target artifact. That artifact gains haste until end of turn. If Blaster has no +1/+1 counters on it, convert it. Activate only as a sorcery.

---

### C056
**Arcbound Tracker** {2}{R} — Artifact Creature — Dog 0/0
> Menace
> Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)
> Whenever you cast a spell other than your first spell each turn, put a +1/+1 counter on this creature.

The engine says it looks for: `spells`, `second-spell`, `has:artifact+creature`

**P056a** — for `spells` the engine would bring:
**Lash Out** {1}{R} — Instant
> Lash Out deals 3 damage to target creature. Clash with an opponent. If you win, Lash Out deals 3 damage to that creature's controller. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

**P056b** — for `spells` the engine would bring:
**Felonious Rage** {R} — Instant
> Target creature you control gets +2/+0 and gains haste until end of turn. When that creature dies this turn, create a 2/2 white and blue Detective creature token.

**P056c** — for `second-spell` the engine would bring:
**Torch the Witness** {X}{R} — Sorcery
> Torch the Witness deals twice X damage to target creature. If excess damage was dealt to that creature this way, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P056d** — for `second-spell` the engine would bring:
**Flame Jet** {1}{R} — Sorcery
> Flame Jet deals 3 damage to target player or planeswalker.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P056e** — for `has:artifact+creature` the engine would bring:
**Thran War Machine** {4} — Artifact Creature — Construct 4/5
> Echo {4} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> This creature attacks each combat if able.

**P056f** — for `has:artifact+creature` the engine would bring:
**Salvager of Ruin** {3} — Artifact Creature — Construct 2/1
> Sacrifice this creature: Choose target permanent card in your graveyard that was put there from the battlefield this turn. Return it to your hand.

---

### C057
**Serpentine Curve** {3}{U} — Sorcery
> Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is one plus the total number of instant and sorcery cards you own in exile and in your graveyard.

The engine says it looks for: `spells`

**P057a** — for `spells` the engine would bring:
**Ingenious Mastery** {X}{2}{U} — Sorcery
> You may pay {2}{U} rather than pay this spell's mana cost.
> If the {2}{U} cost was paid, you draw three cards, then an opponent creates two Treasure tokens and they scry 2. If that cost wasn't paid, you draw X cards.

**P057b** — for `spells` the engine would bring:
**Turn the Tide** {1}{U} — Instant
> Creatures your opponents control get -2/-0 until end of turn.

---

### C058
**Tapestry of the Ages** {4} — Artifact
> {2}, {T}: Draw a card. Activate only if you've cast a noncreature spell this turn.

The engine says it looks for: `spells`

**P058a** — for `spells` the engine would bring:
**Unauthorized Exit** {1}{U} — Instant
> Return target nonland permanent to its owner's hand. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P058b** — for `spells` the engine would bring:
**Reduce to Memory** {1}{W}{W} — Sorcery — Lesson
> Exile target nonland permanent. Its controller creates a 3/2 red and white Spirit creature token.

---

### C059
**Pattern of Rebirth** {3}{G} — Enchantment — Aura
> Enchant creature
> When enchanted creature dies, that creature's controller may search their library for a creature card, put that card onto the battlefield, then shuffle.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P059a** — for `sac-outlet` the engine would bring:
**Gluttonous Troll** {2}{B}{G} — Creature — Troll 3/3
> Trample
> When this creature enters, create a number of Food tokens equal to the number of opponents you have. (Food tokens are artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {1}{G}, Sacrifice another nonland permanent: This creature gets +2/+2 until end of turn.

**P059b** — for `sac-outlet` the engine would bring:
**Portcullis Vine** {G} — Creature — Plant Wall 0/3
> Defender (This creature can't attack.)
> {2}, {T}, Sacrifice a creature with defender: Draw a card.

**P059c** — for `sacrifice` the engine would bring:
**Night of the Sweets' Revenge** {3}{G} — Enchantment
> When this enchantment enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Foods you control have "{T}: Add {G}."
> {5}{G}{G}, Sacrifice this enchantment: Creatures you control get +X/+X until end of turn, where X is the number of Foods you control. Activate only as a sorcery.

**P059d** — for `sacrifice` the engine would bring:
**Sporeweb Weaver** {2}{G} — Creature — Spider 1/4
> Reach, hexproof from blue
> Whenever this creature is dealt damage, you gain 1 life and create a 1/1 green Saproling creature token.

---

### C060
**Staff of Compleation** {3} — Artifact
> {T}, Pay 1 life: Destroy target permanent you own.
> {T}, Pay 2 life: Add one mana of any color.
> {T}, Pay 3 life: Proliferate.
> {T}, Pay 4 life: Draw a card.
> {5}: Untap this artifact.

The engine says it looks for: `buff`, `death-trigger`

**P060a** — for `death-trigger` the engine would bring:
**Persistent Constrictor** {4}{B} — Creature — Zombie Snake 5/3
> At the beginning of each opponent's upkeep, they lose 1 life and you put a -1/-1 counter on up to one target creature they control.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P060b** — for `death-trigger` the engine would bring:
**Heartfire Hero** {R} — Creature — Mouse Soldier 1/1
> Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, put a +1/+1 counter on it.
> When this creature dies, it deals damage equal to its power to each opponent.

**P060c** — for `buff` the engine would bring:
**Soul-Strike Technique** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has vigilance.
> When enchanted creature dies, manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

**P060d** — for `buff` the engine would bring:
**Shiv's Embrace** {2}{R}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying.
> {R}: Enchanted creature gets +1/+0 until end of turn.

---

### C061
**Merfolk Skydiver** {G}{U} — Creature — Merfolk Mutant 1/1
> Flying
> When this creature enters, put a +1/+1 counter on target creature you control.
> {3}{G}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`

**P061a** — for `counters` the engine would bring:
**Gift of Perfection** {4}{U} — Sorcery
> Each opponent reveals cards from the top of their library until they reveal a creature card. Assimilate one of the creature cards revealed this way. Then each opponent puts the other cards they revealed this way on the bottom of their library in a random order. (To assimilate a card, put it onto the battlefield under your control with a +1/+1 counter. It's a Borg artifact creature and loses all other creature types.)

**P061b** — for `counters` the engine would bring:
**Wandermare** {1}{G}{W} — Creature — Horse 3/3
> Whenever you cast a creature spell that has an Adventure, put a +1/+1 counter on this creature. (It doesn't need to have gone on the adventure first.)

---

### C062
**Sun-Spider, Nimble Webber** {3}{W/U} — Legendary Creature — Spider Human Hero 3/2
> During your turn, Sun-Spider has flying.
> When Sun-Spider enters, search your library for an Aura or Equipment card, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `equipment`, `auras`

**P062a** — for `equipment` the engine would bring:
**Strider Harness** {3} — Artifact — Equipment
> Equipped creature gets +1/+1 and has haste.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P062b** — for `equipment` the engine would bring:
**Mithril Coat** {3} — Legendary Artifact — Equipment
> Flash
> Indestructible
> When Mithril Coat enters, attach it to target legendary creature you control.
> Equipped creature has indestructible.
> Equip {3}

**P062c** — for `auras` the engine would bring:
**Magefire Wings** {U}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+0 and has flying.

**P062d** — for `auras` the engine would bring:
**Supernatural Rescue** {3}{W} — Enchantment — Aura
> This spell has flash as long as you control a Spirit.
> When you cast this spell, tap up to two target creatures you don't control.
> Enchant creature you control
> Enchanted creature gets +1/+2.

---

### C063
**Spider-UK** {3}{W} — Legendary Creature — Spider Human Hero 3/4
> Web-slinging {2}{W} (You may cast this spell for {2}{W} if you also return a tapped creature you control to its owner's hand.)
> At the beginning of your end step, if two or more creatures entered the battlefield under your control this turn, you draw a card and gain 2 life.

The engine says it looks for: `tokens`, `etb`

**P063a** — for `tokens` the engine would bring:
**Steadfast Sentinel** {3}{W} — Creature — Human Cleric 2/3
> Vigilance
> Eternalize {4}{W}{W} ({4}{W}{W}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Cleric with no mana cost. Eternalize only as a sorcery.)

**P063b** — for `tokens` the engine would bring:
**Sami, Ship's Engineer** {2}{R}{W} — Legendary Creature — Human Artificer 2/4
> At the beginning of your end step, if you control two or more tapped creatures, create a tapped 2/2 colorless Robot artifact creature token.

**P063c** — for `etb` the engine would bring:
**Goldmane Griffin** {3}{W}{W} — Creature — Griffin 3/2
> Flying, vigilance
> When this creature enters, you may search your library and/or graveyard for a card named Ajani, Inspiring Leader, reveal it, and put it into your hand. If you search your library this way, shuffle.

**P063d** — for `etb` the engine would bring:
**Sandsteppe Outcast** {2}{W} — Creature — Human Warrior 2/1
> When this creature enters, choose one —
> • Put a +1/+1 counter on this creature.
> • Create a 1/1 white Spirit creature token with flying.

---

### C064
**Ashnod, Flesh Mechanist** {B} — Legendary Creature — Human Artificer 1/1
> Deathtouch
> Whenever Ashnod attacks, you may sacrifice another creature. If you do, create a tapped Powerstone token.
> {5}, Exile a creature card from your graveyard: Create a tapped 3/3 colorless Zombie artifact creature token.

The engine says it looks for: `tokens`, `death-trigger`

**P064a** — for `tokens` the engine would bring:
**Bitterthorn, Nissa's Animus** {3} — Legendary Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Equip {3}

**P064b** — for `tokens` the engine would bring:
**The Final Days** {2}{B}{B} — Sorcery
> Create two tapped 2/2 black Horror creature tokens. If this spell was cast from a graveyard, instead create X of those tokens, where X is the number of creature cards in your graveyard.
> Flashback {4}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P064c** — for `death-trigger` the engine would bring:
**Nocturnal Feeder** {2}{B} — Creature — Vampire Rogue 2/1
> Flying
> When this creature dies, each opponent loses 2 life and you gain 2 life.

**P064d** — for `death-trigger` the engine would bring:
**Agents of HYDRA** {1}{B} — Creature — Human Spy Villain 1/1
> When this creature dies, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

---

### C065
**Bearer of Silence** {1}{B} — Creature — Eldrazi 2/1
> Devoid (This card has no color.)
> When you cast this spell, you may pay {1}{C}. If you do, target opponent sacrifices a creature. ({C} represents colorless mana.)
> Flying
> This creature can't block.

The engine says it looks for: `colorless-mana`

**P065a** — for `colorless-mana` the engine would bring:
**Fractured Powerstone** {2} — Artifact
> {T}: Add {C}.
> {T}: Roll the planar die. Activate only as a sorcery.

**P065b** — for `colorless-mana` the engine would bring:
**Dread Drone** {4}{B} — Creature — Eldrazi Drone 4/1
> When this creature enters, create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

---

### C066
**The Clone Saga** {3}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Surveil 3.
> II — When you next cast a creature spell this turn, copy it, except the copy isn't legendary.
> III — Choose a card name. Whenever a creature with the chosen name deals combat damage to a player this turn, draw a card.

The engine says it looks for: `etb`, `graveyard-ability`

**P066a** — for `graveyard-ability` the engine would bring:
**Devoted Grafkeeper // Departed Soulkeeper** {W}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> When this creature enters, mill two cards.
> Whenever you cast a spell from your graveyard, tap target creature you don't control.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> This creature can block only creatures with flying.
> If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

**P066b** — for `graveyard-ability` the engine would bring:
**Kathari Screecher** {2}{U} — Creature — Bird Soldier 2/2
> Flying
> Unearth {2}{U} ({2}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P066c** — for `etb` the engine would bring:
**Nebelgast Intruder** {2}{U} — Creature — Spirit 2/1
> Flash
> Flying
> When this creature enters, up to one target creature an opponent controls gets -2/-0 until end of turn.

**P066d** — for `etb` the engine would bring:
**Soaring Show-Off** {2}{U} — Creature — Bird Warrior 2/2
> Flying
> When this creature enters, each player draws a card.

---

### C067
**Phlage, Titan of Fire's Fury** {1}{R}{W} — Legendary Creature — Elder Giant 6/6
> When Phlage enters, sacrifice it unless it escaped.
> Whenever Phlage enters or attacks, it deals 3 damage to any target and you gain 3 life.
> Escape—{R}{R}{W}{W}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P067a** — for `graveyard` the engine would bring:
**Skoa, Embermage** {4}{R}{R} — Legendary Creature — Goblin Wizard 4/4
> When Skoa enters, it deals 4 damage to any target.
> Grandeur — Discard another card named Skoa, Embermage, Sacrifice two Mountains: Skoa deals 4 damage to any target.

**P067b** — for `graveyard` the engine would bring:
**Frenetic Ogre** {4}{R} — Creature — Ogre 2/3
> {R}, Discard a card at random: This creature gets +3/+0 until end of turn.

**P067c** — for `mill` the engine would bring:
**Locke, Treasure Hunter** {1}{B}{R} — Legendary Creature — Human Rogue 2/3
> Locke can't be blocked by creatures with greater power.
> Mug — Whenever Locke attacks, each player mills a card. If a land card was milled this way, create a Treasure token. Until end of turn, you may cast a spell from among those cards.

**P067d** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P067e** — for `discard` the engine would bring:
**Spider-Gwen, Free Spirit** {2}{R} — Legendary Creature — Spider Human Hero 2/3
> Reach
> Whenever Spider-Gwen becomes tapped, you may discard a card. If you do, draw a card.

**P067f** — for `discard` the engine would bring:
**Dragon Mage** {5}{R}{R} — Creature — Dragon Wizard 5/5
> Flying
> Whenever this creature deals combat damage to a player, each player discards their hand, then draws seven cards.

---

### C068
**Dread Tiller** {1}{B}{G} — Artifact Creature — Scarecrow 2/4
> When this creature enters, put a -1/-1 counter on target creature.
> Whenever a creature with a -1/-1 counter on it dies, you may put a land card from your hand or graveyard onto the battlefield tapped.

The engine says it looks for: `minus-counters`

**P068a** — for `minus-counters` the engine would bring:
**Woodfall Primus** {5}{G}{G}{G} — Creature — Treefolk Shaman 6/6
> Trample
> When this creature enters, destroy target noncreature permanent.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P068b** — for `minus-counters` the engine would bring:
**Lichenthrope** {3}{G}{G} — Creature — Plant Fungus 5/5
> If damage would be dealt to this creature, put that many -1/-1 counters on it instead.
> At the beginning of your upkeep, remove a -1/-1 counter from this creature.

---

### C069
**Voracious Bibliophile** {3}{U} — Creature — Dragon 3/3
> Flying, vigilance
> Whenever you cast a spell with one or more targets, draw that many cards.

The engine says it looks for: `spells`, `interaction`

**P069a** — for `interaction` the engine would bring:
**It'll Quench Ya!** {1}{U} — Instant — Lesson
> Counter target spell unless its controller pays {2}.

**P069b** — for `interaction` the engine would bring:
**Overwhelming Intellect** {4}{U}{U} — Instant
> Counter target creature spell. Draw cards equal to that spell's mana value.

**P069c** — for `spells` the engine would bring:
**Twist Reality** {1}{U}{U} — Instant
> Choose one —
> • Counter target spell.
> • Manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

**P069d** — for `spells` the engine would bring:
**Snap** {1}{U} — Instant
> Return target creature to its owner's hand. Untap up to two lands.

---

### C070
**Disappear** {2}{U}{U} — Enchantment — Aura
> Enchant creature
> {U}: Return enchanted creature and this Aura to their owners' hands.

The engine says it looks for: `etb`

**P070a** — for `etb` the engine would bring:
**Biomechan Engineer** {G}{U} — Creature — Insect Artificer 2/2
> When this creature enters, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
> {8}: Draw two cards and create a 2/2 colorless Robot artifact creature token.

**P070b** — for `etb` the engine would bring:
**Marsh Crocodile** {2}{U}{B} — Creature — Crocodile 4/4
> When this creature enters, return a blue or black creature you control to its owner's hand.
> When this creature enters, each player discards a card.
