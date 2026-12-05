# Pairing audit cycle-006c, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-006c/A3.txt.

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

### C121
**Spellbinder** {3} — Artifact — Equipment
> Imprint — When this Equipment enters, you may exile an instant card from your hand.
> Whenever equipped creature deals combat damage to a player, you may copy the exiled card. If you do, you may cast the copy without paying its mana cost.
> Equip {4}

The engine says it looks for: `spells`, `evasion-granting`

**P121a** — for `evasion-granting` the engine would bring:
**Wonder** {3}{U} — Creature — Incarnation 2/2
> Flying
> As long as this card is in your graveyard and you control an Island, creatures you control have flying.

**P121b** — for `evasion-granting` the engine would bring:
**Treetop Bracers** {1}{G} — Enchantment — Aura
> Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
> Enchanted creature gets +1/+1 and can't be blocked except by creatures with flying.

**P121c** — for `spells` the engine would bring:
**Protect // Serve** {2}{W} // {1}{U} — Instant // Instant
> Target creature gets +2/+4 until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.) // Target creature gets -6/-0 until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P121d** — for `spells` the engine would bring:
**Fuel the Flames** {2}{R} — Instant
> Fuel the Flames deals 2 damage to each creature.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C122
**Hired Hexblade** {1}{B} — Creature — Elf Warlock 2/2
> When this creature enters, if mana from a Treasure was spent to cast it, you draw a card and you lose 1 life.

The engine says it looks for: `treasure`

**P122a** — for `treasure` the engine would bring:
**Prying Blade** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P122b** — for `treasure` the engine would bring:
**Marching Duodrone** {2} — Artifact Creature — Construct 2/2
> Whenever this creature attacks, each player creates a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C123
**Atraxa, Praetors' Voice** {G}{W}{U}{B} — Legendary Creature — Phyrexian Angel Horror 4/4
> Flying, vigilance, deathtouch, lifelink
> At the beginning of your end step, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `buff`, `poison`, `planeswalkers`

**P123a** — for `buff` the engine would bring:
**Assassin Gauntlet** {2}{U} — Artifact — Equipment
> When this Equipment enters, attach it to up to one target creature you control. Tap all creatures target opponent controls.
> Equipped creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, draw a card, then discard a card."
> Equip {2}

**P123b** — for `buff` the engine would bring:
**Riot Spikes** {B/R} — Enchantment — Aura
> ({B/R} can be paid with either {B} or {R}.)
> Enchant creature
> Enchanted creature gets +2/-1.

**P123c** — for `poison` the engine would bring:
**Ichor Rats** {1}{B}{B} — Creature — Phyrexian Rat 2/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature enters, each player gets a poison counter.

**P123d** — for `poison` the engine would bring:
**Blighted Agent** {1}{U} — Creature — Phyrexian Human Rogue 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> This creature can't be blocked.

**P123e** — for `planeswalkers` the engine would bring:
**The Wanderer** {3}{W} — Legendary Planeswalker
> Prevent all noncombat damage that would be dealt to you and other permanents you control.
> −2: Exile target creature with power 4 or greater.

**P123f** — for `planeswalkers` the engine would bring:
**Ashiok, Sculptor of Fears** {4}{U}{B} — Legendary Planeswalker — Ashiok
> +2: Draw a card. Each player mills two cards.
> −5: Put target creature card from a graveyard onto the battlefield under your control.
> −11: Gain control of all creatures target opponent controls.

---

### C124
**Knight of Doves** {2}{W} — Creature — Human Knight 1/3
> Whenever an enchantment you control is put into a graveyard from the battlefield, create a 1/1 white Bird creature token with flying.

The engine says it looks for: `enchantments`

**P124a** — for `enchantments` the engine would bring:
**Ward of Piety** {1}{W} — Enchantment — Aura
> Enchant creature
> {1}{W}: The next 1 damage that would be dealt to enchanted creature this turn is dealt to any target instead.

**P124b** — for `enchantments` the engine would bring:
**Felidar Retreat** {3}{W} — Enchantment
> Landfall — Whenever a land you control enters, choose one —
> • Create a 2/2 white Cat Beast creature token.
> • Put a +1/+1 counter on each creature you control. Those creatures gain vigilance until end of turn.

---

### C125
**Clay-Fired Bricks // Cosmium Kiln** {1}{W} — Artifact // Artifact
> When this artifact enters, search your library for a basic Plains card, reveal it, put it into your hand, then shuffle. You gain 2 life.
> Craft with artifact {5}{W}{W} ({5}{W}{W}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this artifact enters, create two 1/1 colorless Gnome artifact creature tokens.
> Creatures you control get +1/+1.

The engine says it looks for: `artifacts`, `graveyard`

**P125a** — for `artifacts` the engine would bring:
**Millennial Gargoyle** {4} — Artifact Creature — Gargoyle 2/2
> Flying

**P125b** — for `artifacts` the engine would bring:
**Herald's Horn** {3} — Artifact
> As this artifact enters, choose a creature type.
> Creature spells you cast of the chosen type cost {1} less to cast.
> At the beginning of your upkeep, look at the top card of your library. If it's a creature card of the chosen type, you may reveal it and put it into your hand.

**P125c** — for `graveyard` the engine would bring:
**Refute Destiny** {1}{W} — Sorcery
> Exile target creature or planeswalker that's green or blue. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P125d** — for `graveyard` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

---

### C126
**Commissar Severina Raine** {1}{W}{B} — Legendary Creature — Human Soldier 2/2
> Leading from the Front — Whenever Commissar Severina Raine attacks, each opponent loses X life, where X is the number of other attacking creatures.
> Summary Execution — {2}, Sacrifice another creature: You gain 2 life and draw a card.

The engine says it looks for: `death-trigger`, `tokens`

**P126a** — for `death-trigger` the engine would bring:
**Sightless Ghoul** {3}{B} — Creature — Zombie Soldier 2/2
> This creature can't block.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P126b** — for `death-trigger` the engine would bring:
**Festering Newt** {B} — Creature — Salamander 1/1
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn. That creature gets -4/-4 instead if you control a creature named Bogbrew Witch.

**P126c** — for `tokens` the engine would bring:
**Pack Rat** {1}{B} — Creature — Rat */*
> Pack Rat's power and toughness are each equal to the number of Rats you control.
> {2}{B}, Discard a card: Create a token that's a copy of this creature.

**P126d** — for `tokens` the engine would bring:
**Call the Bloodline** {1}{B} — Enchantment
> {1}, Discard a card: Create a 1/1 black Vampire Knight creature token with lifelink. Activate only once each turn.

---

### C127
**Bar the Gate** {2}{U} — Instant
> Counter target creature or planeswalker spell. Venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `venture`

**P127a** — for `venture` the engine would bring:
**Midnight Pathlighter** {2}{W}{U} — Creature — Human Wizard 2/3
> Creatures you control can't be blocked except by legendary creatures.
> Whenever one or more creatures you control deal combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

**P127b** — for `venture` the engine would bring:
**Shortcut Seeker** {3}{U} — Creature — Human Rogue 2/5
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

---

### C128
**The Kingpin of Crime** {1}{W}{B} — Legendary Creature — Human Villain 1/5
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
> Whenever you attack, you may pay 2 life. If you do, until end of turn, creatures you control with toughness greater than their power assign combat damage equal to their toughness rather than their power.

The engine says it looks for: `high-toughness`

**P128a** — for `high-toughness` the engine would bring:
**Reflective Golem** {3} — Artifact Creature — Golem 2/3
> Whenever you cast an instant or sorcery spell that targets only this creature, you may pay {2}. If you do, copy that spell. You may choose new targets for the copy.

**P128b** — for `high-toughness` the engine would bring:
**MJ, Rising Star** {2}{W} — Legendary Creature — Human Performer 2/3
> Vigilance (Attacking doesn't cause this creature to tap.)
> Whenever you gain life, put a +1/+1 counter on MJ.

---

### C129
**Joo Dee, One of Many** {1}{B} — Creature — Human Advisor 2/2
> {B}, {T}: Surveil 1. Create a token that's a copy of this creature, then sacrifice an artifact or creature. Activate only as a sorcery. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

The engine says it looks for: `sacrifice`, `death-trigger`, `graveyard-ability`

**P129a** — for `death-trigger` the engine would bring:
**Undying Beast** {3}{B} — Creature — Beast 3/2
> When this creature dies, put it on top of its owner's library.

**P129b** — for `death-trigger` the engine would bring:
**Koma's Faithful** {2}{B} — Creature — Elf Cleric 3/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature dies, each player mills three cards. (They each put the top three cards of their library into their graveyard.)

**P129c** — for `graveyard-ability` the engine would bring:
**Siphon Insight** {U}{B} — Instant
> Look at the top two cards of target opponent's library. Exile one of them face down and put the other on the bottom of that library. You may play the exiled card for as long as it remains exiled, and you may spend mana as though it were mana of any color to cast that spell.
> Flashback {1}{U}{B}

**P129d** — for `graveyard-ability` the engine would bring:
**Sewer Shambler** {2}{B} — Creature — Zombie 2/1
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> Scavenge {2}{B} ({2}{B}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

**P129e** — for `sacrifice` the engine would bring:
**Thornplate Intimidator** {3}{B} — Creature — Rat Rogue 4/3
> Offspring {3} (You may pay an additional {3} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> When this creature enters, target opponent loses 3 life unless they sacrifice a nonland permanent of their choice or discard a card.

**P129f** — for `sacrifice` the engine would bring:
**Kin-Tree Nurturer** {2}{B} — Creature — Human Druid 2/1
> Lifelink
> When this creature enters, it endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

---

### C130
**Slumbering Cerberus** {1}{R} — Creature — Dog 4/2
> This creature doesn't untap during your untap step.
> Morbid — At the beginning of each end step, if a creature died this turn, untap this creature.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P130a** — for `sacrifice` the engine would bring:
**Forbidden Friendship** {1}{R} — Sorcery
> Create a 1/1 red Dinosaur creature token with haste and a 1/1 white Human Soldier creature token.

**P130b** — for `sacrifice` the engine would bring:
**Redcap Thief** {2}{R} — Creature — Goblin Rogue 2/3
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P130c** — for `sac-outlet` the engine would bring:
**Hobblefiend** {1}{R} — Creature — Devil 2/1
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> {1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

**P130d** — for `sac-outlet` the engine would bring:
**Goblin Bombardment** {1}{R} — Enchantment
> Sacrifice a creature: This enchantment deals 1 damage to any target.

---

### C131
**Hoard Robber** {1}{B} — Creature — Tiefling Rogue 1/3
> Whenever this creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `evasion-granting`

**P131a** — for `evasion-granting` the engine would bring:
**Glasswing Grace // Age-Graced Chapel** {3}{W/B}{W/B} — Enchantment — Aura // Land
> Enchant creature
> Enchanted creature gets +2/+2 and has flying and lifelink. // This land enters tapped.
> {T}: Add {W} or {B}.

**P131b** — for `evasion-granting` the engine would bring:
**Untamed Hunger** {2}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+1 and has menace. (It can't be blocked except by two or more creatures.)

---

### C132
**Thrashing Frontliner** {1}{R} — Creature — Phyrexian Lizard 2/2
> Trample
> Whenever this creature attacks a battle, it gets +1/+1 until end of turn.

The engine says it looks for: `has:battle`

**P132a** — for `has:battle` the engine would bring:
**Invasion of Mercadia // Kyren Flamewright** {1}{R} — Battle — Siege // Creature — Goblin Spellshaper
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, you may discard a card. If you do, draw two cards. // {2}{R}, {T}, Discard a card: Create two 1/1 blue and red Elemental creature tokens. Creatures you control get +1/+0 and gain haste until end of turn.

**P132b** — for `has:battle` the engine would bring:
**Invasion of Ergamon // Truga Cliffcharger** {R}{G} — Battle — Siege // Creature — Rhino
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, create a Treasure token. Then you may discard a card. If you do, draw a card. // Trample
> When this creature enters, you may discard a card. If you do, search your library for a land or battle card, reveal it, put it into your hand, then shuffle.

---

### C133
**Spidery Grasp** {2}{G} — Instant
> Untap target creature. It gets +2/+4 and gains reach until end of turn. (It can block creatures with flying.)

The engine says it looks for: `tap-ability`

**P133a** — for `tap-ability` the engine would bring:
**Go-Shintai of Life's Origin** {3}{G} — Legendary Enchantment Creature — Shrine 3/4
> {W}{U}{B}{R}{G}, {T}: Return target enchantment card from your graveyard to the battlefield.
> Whenever Go-Shintai of Life's Origin or another nontoken Shrine you control enters, create a 1/1 colorless Shrine enchantment creature token.

**P133b** — for `tap-ability` the engine would bring:
**Hope Tender** {1}{G} — Creature — Human Druid 2/2
> {1}, {T}: Untap target land.
> {1}, {T}, Exert this creature: Untap two target lands. (An exerted creature won't untap during your next untap step.)

---

### C134
**Silumgar Sorcerer** {1}{U}{U} — Creature — Human Wizard Sorcerer 2/1
> Flash (You may cast this spell any time you could cast an instant.)
> Flying
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, counter target creature spell.

The engine says it looks for: `sacrifice`, `death-trigger`

**P134a** — for `death-trigger` the engine would bring:
**Nevermaker** {3}{U} — Creature — Elemental 2/3
> Flying
> When this creature leaves the battlefield, put target nonland permanent on top of its owner's library.
> Evoke {3}{U} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

**P134b** — for `death-trigger` the engine would bring:
**River Kelpie** {3}{U}{U} — Creature — Beast 3/3
> Whenever this creature or another permanent enters from a graveyard, draw a card.
> Whenever a player casts a spell from a graveyard, draw a card.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P134c** — for `sacrifice` the engine would bring:
**Oketra's Monument** {3} — Legendary Artifact
> White creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, create a 1/1 white Warrior creature token with vigilance.

**P134d** — for `sacrifice` the engine would bring:
**Genesis Chamber** {2} — Artifact
> Whenever a nontoken creature enters, if this artifact is untapped, that creature's controller creates a 1/1 colorless Myr artifact creature token.

---

### C135
**Primordial Hydra** {X}{G}{G} — Creature — Hydra 0/0
> This creature enters with X +1/+1 counters on it.
> At the beginning of your upkeep, double the number of +1/+1 counters on this creature.
> This creature has trample as long as it has ten or more +1/+1 counters on it.

The engine says it looks for: `proliferate`

**P135a** — for `proliferate` the engine would bring:
**Xavier Sal, Infested Captain** {B}{G}{U} — Legendary Creature — Human Fungus Pirate 3/3
> {T}, Remove a counter from another permanent you control: Populate. Activate only as a sorcery. (Create a token that's a copy of a creature token you control.)
> {T}, Sacrifice another creature: Proliferate. Activate only as a sorcery. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P135b** — for `proliferate` the engine would bring:
**Pollenbright Druid** {1}{G} — Creature — Elf Druid 1/1
> When this creature enters, choose one —
> • Put a +1/+1 counter on target creature.
> • Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C136
**Highland Game** {1}{G} — Creature — Elk 2/1
> When this creature dies, you gain 2 life.

The engine says it looks for: `sac-outlet`

**P136a** — for `sac-outlet` the engine would bring:
**Ice Cream Kitty** {1}{B/G} — Artifact Creature — Food Cat Mutant 1/3
> {2}, Sacrifice another creature or token: Draw a card. Activate only as a sorcery.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P136b** — for `sac-outlet` the engine would bring:
**Momentous Fall** {2}{G}{G} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> You draw cards equal to the sacrificed creature's power, then you gain life equal to its toughness.

---

### C137
**Seraph of the Scales** {2}{W}{B} — Creature — Angel 4/3
> Flying
> {W}: This creature gains vigilance until end of turn.
> {B}: This creature gains deathtouch until end of turn.
> Afterlife 2 (When this creature dies, create two 1/1 white and black Spirit creature tokens with flying.)

The engine says it looks for: `sac-outlet`

**P137a** — for `sac-outlet` the engine would bring:
**Eaten Alive** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or pay {3}{B}.
> Exile target creature or planeswalker.

**P137b** — for `sac-outlet` the engine would bring:
**Blasting Station** {3} — Artifact
> {T}, Sacrifice a creature: This artifact deals 1 damage to any target.
> Whenever a creature enters, you may untap this artifact.

---

### C138
**Soul of Ravnica** {4}{U}{U} — Creature — Avatar 6/6
> Flying
> {5}{U}{U}: Draw a card for each color among permanents you control.
> {5}{U}{U}, Exile this card from your graveyard: Draw a card for each color among permanents you control.

The engine says it looks for: `discard`, `mill`

**P138a** — for `discard` the engine would bring:
**Tempest Hart // Scan the Clouds** {3}{G} // {1}{U} — Creature — Elemental Elk // Instant — Adventure 3/4
> Trample
> Whenever you cast a spell with mana value 5 or greater, put a +1/+1 counter on this creature. // Draw two cards, then discard two cards. (Then exile this card. You may cast the creature later from exile.)

**P138b** — for `discard` the engine would bring:
**Customs Depot** {1}{U} — Enchantment
> Whenever you cast a creature spell, you may pay {1}. If you do, draw a card, then discard a card.

**P138c** — for `mill` the engine would bring:
**Sultai Skullkeeper** {1}{U} — Creature — Snake Shaman 2/1
> When this creature enters, mill two cards.

**P138d** — for `mill` the engine would bring:
**King Narfi's Betrayal** {1}{U}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Each player mills four cards. Then you may exile a creature or planeswalker card from each graveyard.
> II, III — Until end of turn, you may cast spells from among cards exiled with this Saga, and you may spend mana as though it were mana of any color to cast those spells.

---

### C139
**Polluted Dead** {4}{B} — Creature — Zombie 3/3
> When this creature dies, destroy target land.

The engine says it looks for: `sac-outlet`

**P139a** — for `sac-outlet` the engine would bring:
**Maw of the Obzedat** {3}{W}{B} — Creature — Thrull 3/3
> Sacrifice a creature: Creatures you control get +1/+1 until end of turn.

**P139b** — for `sac-outlet` the engine would bring:
**Sidequest: Hunt the Mark // Yiazmat, Ultimate Mark** {3}{B}{B} — Enchantment // Legendary Creature — Dragon
> When this enchantment enters, destroy up to one target creature.
> At the beginning of your end step, if a creature died under an opponent's control this turn, create a Treasure token. Then if you control three or more Treasures, transform this enchantment. // {1}{B}, Sacrifice another creature or artifact: Yiazmat gains indestructible until end of turn. Tap it.

---

### C140
**Bayek of Siwa** {3}{R}{W} — Legendary Creature — Human Assassin 3/4
> Double strike
> During your turn, other historic creatures you control have double strike.
> Disguise {1}{R}{W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

The engine says it looks for: `artifacts`

**P140a** — for `artifacts` the engine would bring:
**Arabella, Abandoned Doll** {R}{W} — Legendary Artifact Creature — Toy 1/3
> Whenever Arabella attacks, it deals X damage to each opponent and you gain X life, where X is the number of creatures you control with power 2 or less.

**P140b** — for `artifacts` the engine would bring:
**Talisman of Indulgence** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {B} or {R}. This artifact deals 1 damage to you.

---

### C141
**Tolarian Terror** {6}{U} — Creature — Serpent 5/5
> This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)

The engine says it looks for: `graveyard`, `spells`

**P141a** — for `spells` the engine would bring:
**Predict** {1}{U} — Instant
> Choose a card name, then target player mills a card. If a card with the chosen name was milled this way, you draw two cards. Otherwise, you draw a card.

**P141b** — for `spells` the engine would bring:
**Open Communications** {U} — Sorcery
> Draw a card.
> Beam me up {2}{U} (You may cast this card from your graveyard for {2}{U} if you also return a creature you control to its owner's hand. Then exile this spell.)

**P141c** — for `graveyard` the engine would bring:
**Brilliant Spectrum** {3}{U} — Sorcery
> Converge — Draw X cards, where X is the number of colors of mana spent to cast this spell. Then discard two cards.

**P141d** — for `graveyard` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

---

### C142
**Contingency Plan** {1}{U} — Sorcery
> Surveil 5. (Look at the top five cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

The engine says it looks for: `graveyard-ability`

**P142a** — for `graveyard-ability` the engine would bring:
**Ugin's Binding** {2}{U} — Instant
> Devoid (This card has no color.)
> Return target nonland permanent you don't control to its owner's hand.
> Whenever you cast a colorless spell with mana value 7 or greater, you may exile this card from your graveyard. When you do, return each nonland permanent you don't control to its owner's hand.

**P142b** — for `graveyard-ability` the engine would bring:
**Beacon Bolt** {1}{U}{R} — Sorcery
> Beacon Bolt deals damage to target creature equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

---

### C143
**Recantation** {3}{U}{U} — Enchantment
> At the beginning of your upkeep, you may put a verse counter on this enchantment.
> {U}, Sacrifice this enchantment: Return up to X target permanents to their owners' hands, where X is the number of verse counters on this enchantment.

The engine says it looks for: `etb`

**P143a** — for `etb` the engine would bring:
**Mirkwood Nurturer** {2}{G/U} — Creature — Elf Ranger 3/2
> When this creature enters, return up to one other target permanent you control to its owner's hand. If you do, put a +1/+1 counter on this creature.

**P143b** — for `etb` the engine would bring:
**Kiora's Dambreaker** {5}{U} — Creature — Leviathan 5/6
> When this creature enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C144
**Turntimber Basilisk** {1}{G}{G} — Creature — Basilisk 2/1
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Landfall — Whenever a land you control enters, you may have target creature block this creature this turn if able.

The engine says it looks for: `landfall`

**P144a** — for `landfall` the engine would bring:
**Topiary Stomper** {1}{G}{G} — Creature — Plant Dinosaur 4/4
> Vigilance (Attacking doesn't cause this creature to tap.)
> When this creature enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> This creature can't attack or block unless you control seven or more lands.

**P144b** — for `landfall` the engine would bring:
**PuPu UFO** {2} — Artifact Creature — Construct Alien 0/4
> Flying
> {T}: You may put a land card from your hand onto the battlefield.
> {3}: Until end of turn, this creature's base power becomes equal to the number of Towns you control.

---

### C145
**Stitch Together** {B}{B} — Sorcery
> Return target creature card from your graveyard to your hand.
> Threshold — Return that card from your graveyard to the battlefield instead if there are seven or more cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P145a** — for `mill` the engine would bring:
**Anowon, the Ruin Thief** {2}{U}{B} — Legendary Creature — Vampire Rogue 2/4
> Other Rogues you control get +1/+1.
> Whenever one or more Rogues you control deal combat damage to a player, that player mills a card for each 1 damage dealt to them. If the player mills at least one creature card this way, you draw a card. (To mill a card, a player puts the top card of their library into their graveyard.)

**P145b** — for `mill` the engine would bring:
**Singularity Rupture** {3}{U}{B}{B} — Sorcery
> Destroy all creatures, then any number of target players each mill half their library, rounded down.

**P145c** — for `graveyard` the engine would bring:
**Seedship Broodtender** {B}{G} — Creature — Insect Citizen 2/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{B}{G}, Sacrifice this creature: Return target creature or Spacecraft card from your graveyard to the battlefield. Activate only as a sorcery.

**P145d** — for `graveyard` the engine would bring:
**Demonic Collusion** {3}{B}{B} — Sorcery
> Buyback—Discard two cards. (You may discard two cards in addition to any other costs as you cast this spell. If you do, put this card into your hand as it resolves.)
> Search your library for a card, put that card into your hand, then shuffle.

**P145e** — for `discard` the engine would bring:
**Whispering Madness** {2}{U}{B} — Sorcery
> Each player discards their hand, then draws cards equal to the greatest number of cards a player discarded this way.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

**P145f** — for `discard` the engine would bring:
**Ghoulsteed** {4}{B} — Creature — Zombie Horse 4/4
> {2}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

---

### C146
**Barrow Witches** {4}{B} — Creature — Human Warlock 3/4
> When this creature enters, return target Knight card from your graveyard to your hand.

The engine says it looks for: `tribe-knight`, `mill`, `discard`

**P146a** — for `tribe-knight` the engine would bring:
**Skeletal Changeling** {1}{B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> {1}{B}: Regenerate this creature.

**P146b** — for `tribe-knight` the engine would bring:
**Wight of the Reliquary** {B}{G} — Creature — Zombie Knight 2/2
> Vigilance
> This creature gets +1/+1 for each creature card in your graveyard.
> {T}, Sacrifice another creature: Search your library for a land card, put it onto the battlefield tapped, then shuffle.

**P146c** — for `mill` the engine would bring:
**Harald Unites the Elves** {2}{B}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Mill three cards. You may put an Elf or Tyvar card from your graveyard onto the battlefield.
> II — Put a +1/+1 counter on each Elf you control.
> III — Whenever an Elf you control attacks this turn, target creature an opponent controls gets -1/-1 until end of turn.

**P146d** — for `mill` the engine would bring:
**Billowing Shriekmass** {3}{B} — Creature — Spirit 2/3
> Flying
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> Threshold — This creature gets +2/+1 as long as there are seven or more cards in your graveyard.

**P146e** — for `discard` the engine would bring:
**Likeness Looter** {U}{B} — Creature — Faerie Shapeshifter 1/1
> Flying
> {T}: Draw a card, then discard a card.
> {X}: This creature becomes a copy of target creature card in your graveyard with mana value X, except it has flying and this ability. Activate only as a sorcery.

**P146f** — for `discard` the engine would bring:
**Sibsig Icebreakers** {2}{B} — Creature — Zombie 2/3
> When this creature enters, each player discards a card.

---

### C147
**Dross Scorpion** {4} — Artifact Creature — Scorpion 3/1
> Whenever this creature or another artifact creature dies, you may untap target artifact.

The engine says it looks for: `artifacts`, `sacrifice`, `has:artifact+creature`, `sac-outlet`

**P147a** — for `has:artifact+creature` the engine would bring:
**Wretched Doll** {1}{B} — Artifact Creature — Toy 3/1
> {B}, {T}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

**P147b** — for `has:artifact+creature` the engine would bring:
**Arcbound Overseer** {8} — Artifact Creature — Golem 0/0
> At the beginning of your upkeep, put a +1/+1 counter on each creature you control with modular.
> Modular 6 (This creature enters with six +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P147c** — for `artifacts` the engine would bring:
**Bottle Gnomes** {3} — Artifact Creature — Gnome 1/3
> Sacrifice this creature: You gain 3 life.

**P147d** — for `artifacts` the engine would bring:
**Diviner's Wand** {3} — Kindred Artifact — Wizard Equipment
> Equipped creature has "Whenever you draw a card, this creature gets +1/+1 and gains flying until end of turn" and "{4}: Draw a card."
> Whenever a Wizard creature enters, you may attach this Equipment to it.
> Equip {3}

**P147e** — for `sacrifice` the engine would bring:
**Urabrask's Forge** {2}{R} — Artifact
> At the beginning of combat on your turn, put an oil counter on this artifact, then create an X/1 red Phyrexian Horror creature token with trample and haste, where X is the number of oil counters on this artifact. Sacrifice that token at the beginning of the next end step.

**P147f** — for `sacrifice` the engine would bring:
**Flaming Tyrannosaurus** {5}{R}{R} — Creature — Dinosaur 5/5
> Menace
> Paradox — Whenever you cast a spell from anywhere other than your hand, this creature deals 3 damage to any target. Then put a +1/+1 counter on this creature.
> When this creature dies, it deals damage equal to its power to each opponent.

---

### C148
**Songbird, Sonic Screamer** {1}{B} — Legendary Creature — Human Villain 2/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Discard a card: Songbird gains flying until end of turn. (She can't be blocked except by creatures with flying or reach.)

The engine says it looks for: `graveyard-ability`

**P148a** — for `graveyard-ability` the engine would bring:
**Nether Traitor** {B}{B} — Creature — Spirit 1/1
> Haste
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever another creature is put into your graveyard from the battlefield, you may pay {B}. If you do, return this card from your graveyard to the battlefield.

**P148b** — for `graveyard-ability` the engine would bring:
**Project Deathlok Soldier** {B} — Artifact Creature — Zombie Soldier 1/2
> {2}{B}: Return this card from your graveyard to your hand.

---

### C149
**Nimana Skitter-Sneak** {3}{B} — Creature — Human Rogue 3/4
> As long as an opponent has eight or more cards in their graveyard, this creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)

The engine says it looks for: `mill`

**P149a** — for `mill` the engine would bring:
**The Mouth of Sauron** {3}{U}{B} — Legendary Creature — Human Advisor 3/4
> When The Mouth of Sauron enters, target player mills three cards. Then amass Orcs X, where X is the number of instant and sorcery cards in that player's graveyard. (Put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P149b** — for `mill` the engine would bring:
**Invasion of Amonkhet // Lazotep Convert** {1}{U}{B} — Battle — Siege // Creature — Zombie
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, each player mills three cards, then each opponent discards a card and you draw a card. (To mill three cards, a player puts the top three cards of their library into their graveyard.) // You may have this creature enter as a copy of any creature card in a graveyard, except it's a 4/4 black Zombie in addition to its other colors and types.

---

### C150
**Zephid's Embrace** {2}{U}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying and shroud. (It can't be the target of spells or abilities.)

The engine says it looks for: `saboteur`

**P150a** — for `saboteur` the engine would bring:
**Shoreline Looter** {1}{U} — Creature — Rat Rogue 1/1
> This creature can't be blocked.
> Threshold — Whenever this creature deals combat damage to a player, draw a card. Then discard a card unless there are seven or more cards in your graveyard.

**P150b** — for `saboteur` the engine would bring:
**Vorosh, the Hunter** {3}{B}{G}{U} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Vorosh deals combat damage to a player, you may pay {2}{G}. If you do, put six +1/+1 counters on Vorosh.

---

### C151
**Spectral Shepherd** {2}{W} — Creature — Spirit 2/2
> Flying
> {1}{U}: Return target Spirit you control to its owner's hand.

The engine says it looks for: `tribe-spirit`, `etb`

**P151a** — for `etb` the engine would bring:
**Phyrexian Warhorse** {3}{B} — Creature — Phyrexian Horse 3/3
> Kicker {W} (You may pay an additional {W} as you cast this spell.)
> When this creature enters, if it was kicked, create a 1/1 white Soldier creature token.
> {1}, Sacrifice another creature: This creature gets +2/+1 until end of turn.

**P151b** — for `etb` the engine would bring:
**Wayspeaker Bodyguard** {3}{W} — Creature — Orc Monk 3/4
> When this creature enters, return target nonland permanent card with mana value 2 or less from your graveyard to your hand.
> Flurry — Whenever you cast your second spell each turn, tap target creature an opponent controls.

**P151c** — for `tribe-spirit` the engine would bring:
**Balefire Liege** {2}{R/W}{R/W}{R/W} — Creature — Spirit Horror 2/4
> Other red creatures you control get +1/+1.
> Other white creatures you control get +1/+1.
> Whenever you cast a red spell, this creature deals 3 damage to target player or planeswalker.
> Whenever you cast a white spell, you gain 3 life.

**P151d** — for `tribe-spirit` the engine would bring:
**Latch Seeker** {1}{U}{U} — Creature — Spirit 3/1
> This creature can't be blocked.

---

### C152
**Council of Echoes** {4}{U}{U} — Creature — Spirit Advisor 4/4
> Flying
> Descend 4 — When this creature enters, if there are four or more permanent cards in your graveyard, return up to one target nonland permanent other than this creature to its owner's hand.

The engine says it looks for: `graveyard`, `mill`, `etb`

**P152a** — for `etb` the engine would bring:
**Benthic Criminologists** {4}{U} — Creature — Merfolk Wizard 4/5
> Whenever this creature enters or attacks, you may sacrifice an artifact. If you do, draw a card.

**P152b** — for `etb` the engine would bring:
**Devoted Grafkeeper // Departed Soulkeeper** {W}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> When this creature enters, mill two cards.
> Whenever you cast a spell from your graveyard, tap target creature you don't control.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> This creature can block only creatures with flying.
> If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

**P152c** — for `mill` the engine would bring:
**Fallaji Archaeologist** {1}{U} — Creature — Human Scout 0/3
> When this creature enters, mill three cards. You may put a noncreature, nonland card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P152d** — for `mill` the engine would bring:
**Drownyard Amalgam** {4}{U} — Creature — Zombie Horror 3/6
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {2}{U}: This creature can't be blocked this turn.

**P152e** — for `graveyard` the engine would bring:
**Mission Briefing** {U}{U} — Instant
> Surveil 2, then choose an instant or sorcery card in your graveyard. You may cast it this turn. If that spell would be put into your graveyard, exile it instead. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P152f** — for `graveyard` the engine would bring:
**Rites of Refusal** {1}{U} — Instant
> Discard any number of cards. Counter target spell unless its controller pays {3} for each card discarded this way.

---

### C153
**Beacon Bolt** {1}{U}{R} — Sorcery
> Beacon Bolt deals damage to target creature equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

The engine says it looks for: `graveyard`, `spells`, `discard`, `mill`

**P153a** — for `discard` the engine would bring:
**Tolarian Sentinel** {3}{U} — Creature — Human Spellshaper 1/3
> Flying
> {U}, {T}, Discard a card: Return target permanent you control to its owner's hand.

**P153b** — for `discard` the engine would bring:
**Mystic Meditation** {3}{U} — Sorcery
> Draw three cards. Then discard two cards unless you discard a creature card.

**P153c** — for `graveyard` the engine would bring:
**Song of Stupefaction** {1}{U} — Enchantment — Aura
> Enchant creature or Vehicle
> When this Aura enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
> Fathomless descent — Enchanted permanent gets -X/-0, where X is the number of permanent cards in your graveyard.

**P153d** — for `graveyard` the engine would bring:
**Bloodtithe Harvester** {B}{R} — Creature — Vampire 3/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

**P153e** — for `spells` the engine would bring:
**Brute Force** {R} — Instant
> Target creature gets +3/+3 until end of turn.

**P153f** — for `spells` the engine would bring:
**Wings of Velis Vel** {1}{U} — Kindred Instant — Shapeshifter
> Changeling (This card is every creature type.)
> Until end of turn, target creature has base power and toughness 4/4, gains all creature types, and gains flying.

---

### C154
**Soul of New Phyrexia** {6} — Artifact Creature — Phyrexian Avatar 6/6
> Trample
> {5}: Permanents you control gain indestructible until end of turn.
> {5}, Exile this card from your graveyard: Permanents you control gain indestructible until end of turn.

The engine says it looks for: `discard`, `mill`

**P154a** — for `mill` the engine would bring:
**Undead Butler** {1}{B} — Creature — Zombie 1/2
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> When this creature dies, you may exile it. When you do, return target creature card from your graveyard to your hand.

**P154b** — for `mill` the engine would bring:
**Doom's Servo-Guards** {1}{B} — Artifact Creature — Robot Villain 2/2
> When this creature enters, you gain 2 life and mill two cards. (Put the top two cards of your library into your graveyard.)

**P154c** — for `discard` the engine would bring:
**Tergrid, God of Fright // Tergrid's Lantern** {3}{B}{B} — Legendary Creature — God // Legendary Artifact 4/5
> Menace
> Whenever an opponent sacrifices a nontoken permanent or discards a permanent card, you may put that card from a graveyard onto the battlefield under your control. // {T}: Target player loses 3 life unless they sacrifice a nonland permanent of their choice or discard a card.
> {3}{B}: Untap Tergrid's Lantern.

**P154d** — for `discard` the engine would bring:
**Dralnu's Pet** {1}{U}{U} — Creature — Shapeshifter 2/2
> Kicker—{2}{B}, Discard a creature card. (You may pay {2}{B} and discard a creature card in addition to any other costs as you cast this spell.)
> If this creature was kicked, it enters with flying and with X +1/+1 counters on it, where X is the discarded card's mana value.

---

### C155
**Stormwing Dragon** {5}{R} — Creature — Dragon 3/3
> Flying, first strike
> Megamorph {5}{R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
> When this creature is turned face up, put a +1/+1 counter on each other Dragon creature you control.

The engine says it looks for: `tribe-dragon`

**P155a** — for `tribe-dragon` the engine would bring:
**Dragon Egg** {2}{R} — Creature — Dragon Egg 0/2
> Defender
> When this creature dies, create a 2/2 red Dragon creature token with flying and "{R}: This token gets +1/+0 until end of turn."

**P155b** — for `tribe-dragon` the engine would bring:
**Lightning Shrieker** {4}{R} — Creature — Dragon 5/5
> Flying, trample, haste
> At the beginning of the end step, this creature's owner shuffles it into their library.

---

### C156
**Krav, the Unredeemed** {4}{B} — Legendary Creature — Demon 3/3
> Partner with Regna, the Redeemer (When this creature enters, target player may put Regna into their hand from their library, then shuffle.)
> {B}, Sacrifice X creatures: Target player draws X cards and gains X life. Put X +1/+1 counters on Krav.

The engine says it looks for: `death-trigger`, `tokens`, `card:Regna,_the_Redeemer`

**P156a** — for `card:Regna,_the_Redeemer` the engine would bring:
**Regna, the Redeemer** {5}{W} — Legendary Creature — Angel 4/4
> Partner with Krav, the Unredeemed (When this creature enters, target player may put Krav into their hand from their library, then shuffle.)
> Flying
> At the beginning of each end step, if your team gained life this turn, create two 1/1 white Warrior creature tokens.

**P156c** — for `tokens` the engine would bring:
**Bone-Cairn Butcher** {1}{R}{W}{B} — Creature — Demon 4/4
> Mobilize 2 (Whenever this creature attacks, create two tapped and attacking 1/1 red Warrior creature tokens. Sacrifice them at the beginning of the next end step.)
> Attacking tokens you control have deathtouch.

**P156d** — for `tokens` the engine would bring:
**Slayer's Plate** {3} — Artifact — Equipment
> Equipped creature gets +4/+2.
> Whenever equipped creature dies, if it was a Human, create a 1/1 white Spirit creature token with flying.
> Equip {3}

**P156e** — for `death-trigger` the engine would bring:
**Pyretic Prankster // Glistening Goremonger** {1}{R} — Creature — Devil // Creature — Phyrexian Devil 2/1
> {3}{B/P}: Transform this creature. Activate only as a sorcery. ({B/P} can be paid with either {B} or 2 life.) // When this creature dies, each opponent sacrifices an artifact or creature of their choice.

**P156f** — for `death-trigger` the engine would bring:
**Nested Shambler** {B} — Creature — Zombie 1/1
> When this creature dies, create X tapped 1/1 green Squirrel creature tokens, where X is this creature's power.

---

### C157
**Kree Commandos** {2}{W} — Creature — Kree Soldier Villain 2/1
> Flying, vigilance
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)

The engine says it looks for: `spells`

**P157a** — for `spells` the engine would bring:
**Midnight Haunting** {2}{W} — Instant
> Create two 1/1 white Spirit creature tokens with flying.

**P157b** — for `spells` the engine would bring:
**Fulgent Distraction** {2}{W} — Instant
> Choose two target creatures. Tap those creatures, then unattach all Equipment from them.

---

### C158
**Yahenni, Undying Partisan** {2}{B} — Legendary Creature — Aetherborn Vampire 2/2
> Haste
> Whenever a creature an opponent controls dies, put a +1/+1 counter on Yahenni.
> Sacrifice another creature: Yahenni gains indestructible until end of turn.

The engine says it looks for: `death-trigger`, `tokens`, `removal`

**P158a** — for `removal` the engine would bring:
**Nettling Imp** {2}{B} — Creature — Imp 1/1
> {T}: Choose target non-Wall creature the active player has controlled continuously since the beginning of the turn. That creature attacks this turn if able. Destroy it at the beginning of the next end step if it didn't attack this turn. Activate only during an opponent's turn, before attackers are declared.

**P158b** — for `removal` the engine would bring:
**Consuming Ashes** {2}{B}{B} — Instant
> Exile target creature. If it had mana value 3 or less, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P158c** — for `death-trigger` the engine would bring:
**Pretending Poxbearers** {1}{W/B} — Creature — Human Citizen Ally 2/1
> When this creature dies, create a 1/1 white Ally creature token.

**P158d** — for `death-trigger` the engine would bring:
**Testament Bearer** {3}{B} — Creature — Phyrexian Warrior 4/1
> When this creature dies, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P158e** — for `tokens` the engine would bring:
**Wire Surgeons** {4}{B}{B} — Creature — Human Artificer 6/5
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Each artifact creature card in your graveyard has encore. Its encore cost is equal to its mana cost. (Exile it and pay its mana cost: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

**P158f** — for `tokens` the engine would bring:
**Throne of Empires** {4} — Artifact
> {1}, {T}: Create a 1/1 white Soldier creature token. Create five of those tokens instead if you control artifacts named Crown of Empires and Scepter of Empires.

---

### C159
**Leave // Chance** {1}{W} // {3}{R} — Instant // Sorcery
> Return any number of target permanents you own to your hand. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Discard any number of cards, then draw that many cards.

The engine says it looks for: `discard`, `mill`, `etb`

**P159a** — for `etb` the engine would bring:
**Phyrexian Warhorse** {3}{B} — Creature — Phyrexian Horse 3/3
> Kicker {W} (You may pay an additional {W} as you cast this spell.)
> When this creature enters, if it was kicked, create a 1/1 white Soldier creature token.
> {1}, Sacrifice another creature: This creature gets +2/+1 until end of turn.

**P159b** — for `etb` the engine would bring:
**Leonin Squire** {1}{W} — Creature — Cat Soldier 2/2
> When this creature enters, return target artifact card with mana value 1 or less from your graveyard to your hand.

**P159c** — for `mill` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

**P159d** — for `mill` the engine would bring:
**Random Encounter** {4}{R}{R} — Sorcery
> Shuffle your library, then mill four cards. Put each creature card milled this way onto the battlefield. They gain haste. At the beginning of the next end step, return those creatures to their owner's hand.
> Flashback {6}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P159e** — for `discard` the engine would bring:
**Reckless Handling** {1}{R} — Sorcery
> Search your library for an artifact card, reveal it, put it into your hand, shuffle, then discard a card at random. If an artifact card was discarded this way, Reckless Handling deals 2 damage to each opponent.

**P159f** — for `discard` the engine would bring:
**Hallway Heckler // Vicious Verse** {2}{R} // {B/R} — Creature — Elemental Sorcerer // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}, Discard a card: Draw a card. // Vicious Verse deals 1 damage to target opponent.

---

### C160
**Revival // Revenge** {W/B}{W/B} // {4}{W}{B} — Sorcery // Sorcery
> Return target creature card with mana value 3 or less from your graveyard to the battlefield. // Double your life total. Target opponent loses half their life, rounded up.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv<=3`

**P160a** — for `discard` the engine would bring:
**Transcendent Archaic** {7} — Creature — Avatar 6/6
> Vigilance
> Converge — When this creature enters, you may draw X cards, where X is the number of colors of mana spent to cast this spell. If you draw one or more cards this way, discard two cards.

**P160b** — for `discard` the engine would bring:
**Witch-king of Angmar** {3}{B}{B} — Legendary Creature — Wraith Noble 5/3
> Flying
> Whenever one or more creatures deal combat damage to you, each opponent sacrifices a creature of their choice that dealt combat damage to you this turn. The Ring tempts you.
> Discard a card: Witch-king of Angmar gains indestructible until end of turn. Tap him.

**P160c** — for `graveyard` the engine would bring:
**Oblivion Crown** {1}{B} — Enchantment — Aura
> Flash (You may cast this spell any time you could cast an instant.)
> Enchant creature
> Enchanted creature has "Discard a card: This creature gets +1/+1 until end of turn."

**P160d** — for `graveyard` the engine would bring:
**Acolyte of Affliction** {2}{B}{G} — Creature — Human Cleric 2/3
> When this creature enters, mill two cards, then you may return a permanent card from your graveyard to your hand.

**P160e** — for `has:creature+mv<=3` the engine would bring:
**Recruitment Officer** {W} — Creature — Human Soldier 2/1
> {3}{W}: Look at the top four cards of your library. You may reveal a creature card with mana value 3 or less from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P160f** — for `has:creature+mv<=3` the engine would bring:
**Traveling Minister** {W} — Creature — Human Cleric 1/1
> {T}: Target creature gets +1/+0 until end of turn. You gain 1 life. Activate only as a sorcery.

---

### C161
**Bound // Determined** {3}{B}{G} // {G}{U} — Instant // Instant
> Sacrifice a creature. Return up to X cards from your graveyard to your hand, where X is the number of colors that creature was. Exile this card. // Other spells you control can't be countered this turn.
> Draw a card.

The engine says it looks for: `graveyard`, `tokens`, `death-trigger`, `has:creature+gold`

**P161a** — for `has:creature+gold` the engine would bring:
**Mob Lookout** {1}{U/B} — Creature — Human Rogue Villain 0/3
> When this creature enters, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P161b** — for `has:creature+gold` the engine would bring:
**Hashaton, Scarab's Fist** {W}{B} — Legendary Creature — Zombie Wizard 1/3
> Whenever you discard a creature card, you may pay {2}{U}. If you do, create a tapped token that's a copy of that card, except it's a 4/4 black Zombie.

**P161c** — for `death-trigger` the engine would bring:
**Cyclops Superconductor** {1}{U}{R} — Creature — Cyclops Wizard 2/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, you get {E}{E}{E} (three energy counters).
> When this creature dies, you may pay {E}{E}{E}. When you do, this creature deals damage equal to its power to any target.

**P161d** — for `death-trigger` the engine would bring:
**Mindslicer** {2}{B}{B} — Creature — Horror 4/3
> When this creature dies, each player discards their hand.

**P161e** — for `tokens` the engine would bring:
**Mist-Syndicate Naga** {2}{U} — Creature — Snake Ninja 3/1
> Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, create a token that's a copy of this creature.

**P161f** — for `tokens` the engine would bring:
**Bramble Elemental** {3}{G}{G} — Creature — Elemental 4/4
> Whenever an Aura becomes attached to this creature, create two 1/1 green Saproling creature tokens.

---

### C162
**Mindwrack Demon** {2}{B}{B} — Creature — Demon 4/5
> Flying, trample
> When this creature enters, mill four cards.
> Delirium — At the beginning of your upkeep, you lose 4 life unless there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`

**P162a** — for `graveyard` the engine would bring:
**Macabre Waltz** {1}{B} — Sorcery
> Return up to two target creature cards from your graveyard to your hand, then discard a card.

**P162b** — for `graveyard` the engine would bring:
**Master of Death** {1}{U}{B} — Creature — Zombie Wizard 3/1
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> At the beginning of your upkeep, if this card is in your graveyard, you may pay 1 life. If you do, return it to your hand.

**P162c** — for `mill` the engine would bring:
**Necromancer's Assistant** {2}{B} — Creature — Zombie 3/1
> When this creature enters, mill three cards.

**P162d** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P162e** — for `graveyard-ability` the engine would bring:
**Fruit of Tizerus** {B} — Sorcery
> Target player loses 2 life.
> Escape—{3}{B}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P162f** — for `graveyard-ability` the engine would bring:
**Maestros Initiate** {2}{B} — Creature — Human Citizen 3/1
> {4}{U/R}, Exile this card from your graveyard: Draw two cards, then discard a card.

---

### C163
**Stingerback Terror** {2}{R}{R} — Creature — Scorpion Dragon 7/7
> Flying, trample
> This creature gets -1/-1 for each card in your hand.
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `plot`, `discard`

**P163a** — for `discard` the engine would bring:
**Hearth Elemental // Stoke Genius** {5}{R} // {1}{R} — Creature — Elemental // Sorcery — Adventure 4/5
> This spell costs {X} less to cast, where X is the number of cards in your graveyard that are instant cards, sorcery cards, and/or have an Adventure. // Discard your hand, then draw two cards. (Then exile this card. You may cast the creature later from exile.)

**P163b** — for `discard` the engine would bring:
**Firefright Mage** {R} — Creature — Goblin Spellshaper 1/1
> {1}{R}, {T}, Discard a card: Target creature can't be blocked this turn except by artifact creatures and/or red creatures.

**P163c** — for `plot` the engine would bring:
**Irascible Wolverine** {2}{R} — Creature — Wolverine 3/2
> When this creature enters, exile the top card of your library. Until end of turn, you may play that card.
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P163d** — for `plot` the engine would bring:
**Cunning Coyote** {1}{R} — Creature — Coyote 2/2
> Haste
> When this creature enters, another target creature you control gets +1/+1 and gains haste until end of turn.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C164
**Ancestral Memories** {2}{U}{U}{U} — Sorcery
> Look at the top seven cards of your library. Put two of them into your hand and the rest into your graveyard.

The engine says it looks for: `graveyard-ability`

**P164a** — for `graveyard-ability` the engine would bring:
**Reap the Seagraf** {2}{B} — Sorcery
> Create a 2/2 black Zombie creature token.
> Flashback {4}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P164b** — for `graveyard-ability` the engine would bring:
**Enigma Eidolon** {3}{U} — Creature — Spirit 2/2
> {U}, Sacrifice this creature: Target player mills three cards.
> Whenever you cast a multicolored spell, you may return this card from your graveyard to your hand.

---

### C165
**Tragic Slip** {B} — Instant
> Target creature gets -1/-1 until end of turn.
> Morbid — That creature gets -13/-13 until end of turn instead if a creature died this turn.

The engine says it looks for: `sac-outlet`

**P165a** — for `sac-outlet` the engine would bring:
**Zahur, Glory's Past** {W}{B} — Legendary Creature — Zombie Cat Warrior 3/2
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Sacrifice another creature: Surveil 1. Activate only once each turn.
> Max speed — Whenever a nontoken creature you control dies, create a tapped 2/2 black Zombie creature token.

**P165b** — for `sac-outlet` the engine would bring:
**Blighted Shaman** {1}{B} — Creature — Human Cleric Shaman 1/1
> {T}, Sacrifice a Swamp: Target creature gets +1/+1 until end of turn.
> {T}, Sacrifice a creature: Target creature gets +2/+2 until end of turn.

---

### C166
**Delivery Moogle** {3}{W} — Creature — Moogle 3/2
> Flying
> When this creature enters, search your library and/or graveyard for an artifact card with mana value 2 or less, reveal it, and put it into your hand. If you search your library this way, shuffle.

The engine says it looks for: `artifacts`, `has:artifact+mv<=2`

**P166a** — for `artifacts` the engine would bring:
**Cellar Door** {2} — Artifact
> {3}, {T}: Target player puts the bottom card of their library into their graveyard. If it's a creature card, you create a 2/2 black Zombie creature token.

**P166b** — for `artifacts` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

**P166c** — for `has:artifact+mv<=2` the engine would bring:
**Spare Supplies** {2} — Artifact
> This artifact enters tapped.
> When this artifact enters, draw a card.
> {2}, {T}, Sacrifice this artifact: Draw a card.

**P166d** — for `has:artifact+mv<=2` the engine would bring:
**Glint Hawk Idol** {2} — Artifact
> Whenever another artifact you control enters, you may have this artifact become a 2/2 Bird artifact creature with flying until end of turn.
> {W}: This artifact becomes a 2/2 Bird artifact creature with flying until end of turn.

---

### C167
**Call for Blood** {4}{B} — Instant — Arcane
> As an additional cost to cast this spell, sacrifice a creature.
> Target creature gets -X/-X until end of turn, where X is the sacrificed creature's power.

The engine says it looks for: `death-trigger`, `tokens`

**P167a** — for `death-trigger` the engine would bring:
**Corpse Augur** {3}{B} — Creature — Zombie Wizard 4/2
> When this creature dies, you draw X cards and you lose X life, where X is the number of creature cards in target player's graveyard.

**P167b** — for `death-trigger` the engine would bring:
**Iron Apprentice** {1} — Artifact Creature — Construct 0/0
> This creature enters with a +1/+1 counter on it.
> When this creature dies, if it had counters on it, put those counters on target creature you control.

**P167c** — for `tokens` the engine would bring:
**Ashnod, Flesh Mechanist** {B} — Legendary Creature — Human Artificer 1/1
> Deathtouch
> Whenever Ashnod attacks, you may sacrifice another creature. If you do, create a tapped Powerstone token.
> {5}, Exile a creature card from your graveyard: Create a tapped 3/3 colorless Zombie artifact creature token.

**P167d** — for `tokens` the engine would bring:
**Hobbling Zombie** {2}{B} — Creature — Zombie 2/2
> Deathtouch
> When this creature dies, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

---

### C168
**Krovikan Plague** {2}{B} — Enchantment — Aura
> Enchant non-Wall creature you control
> When this Aura enters, draw a card at the beginning of the next turn's upkeep.
> Tap enchanted creature: This Aura deals 1 damage to any target. Put a -0/-1 counter on enchanted creature. Activate only if enchanted creature is untapped.

The engine says it looks for: `high-toughness`

**P168a** — for `high-toughness` the engine would bring:
**Kraul Raider** {2}{B} — Creature — Insect Warrior 2/3
> Menace (This creature can't be blocked except by two or more creatures.)

**P168b** — for `high-toughness` the engine would bring:
**Boggart Prankster** {1}{B} — Creature — Goblin Warrior 1/3
> Whenever you attack, target attacking Goblin you control gets +1/+0 until end of turn.

---

### C169
**Rona, Sheoldred's Faithful** {1}{U}{B}{B} — Legendary Creature — Human Wizard 3/4
> Whenever you cast an instant or sorcery spell, each opponent loses 1 life.
> You may cast this card from your graveyard by discarding two cards in addition to paying its other costs.

The engine says it looks for: `spells`, `discard`, `mill`

**P169a** — for `discard` the engine would bring:
**Haunted Dead** {3}{B} — Creature — Zombie 2/2
> When this creature enters, create a 1/1 white Spirit creature token with flying.
> {1}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P169b** — for `discard` the engine would bring:
**Practical Research** {3}{U}{R} — Instant
> Draw four cards. Then discard two cards unless you discard an instant or sorcery card.

**P169c** — for `spells` the engine would bring:
**Depose // Deploy** {1}{W/U} // {2}{W}{U} — Instant // Instant
> Tap target creature.
> Draw a card. // Create two 1/1 colorless Thopter artifact creature tokens with flying, then you gain 1 life for each creature you control.

**P169d** — for `spells` the engine would bring:
**Arcane Epiphany** {3}{U}{U} — Instant
> This spell costs {1} less to cast if you control a Wizard.
> Draw three cards.

**P169e** — for `mill` the engine would bring:
**Selhoff Occultist** {2}{U} — Creature — Human Rogue 2/3
> Whenever this creature or another creature dies, target player mills a card.

**P169f** — for `mill` the engine would bring:
**Extract from Darkness** {3}{U}{B} — Sorcery
> Each player mills two cards. Then you put a creature card from a graveyard onto the battlefield under your control.

---

### C170
**Hidden Stockpile** {W}{B} — Enchantment
> Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
> {1}, Sacrifice a creature: Scry 1.

The engine says it looks for: `death-trigger`, `tokens`

**P170a** — for `death-trigger` the engine would bring:
**Enduring Innocence** {1}{W}{W} — Enchantment Creature — Sheep Glimmer 2/1
> Lifelink
> Whenever one or more other creatures you control with power 2 or less enter, draw a card. This ability triggers only once each turn.
> When Enduring Innocence dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

**P170b** — for `death-trigger` the engine would bring:
**Forsaken Drifters** {3}{B} — Creature — Zombie 4/2
> When this creature dies, mill four cards.

**P170c** — for `tokens` the engine would bring:
**Mirror-Sigil Sergeant** {5}{W} — Creature — Rhino Soldier 4/4
> Trample
> At the beginning of your upkeep, if you control a blue permanent, you may create a token that's a copy of this creature.

**P170d** — for `tokens` the engine would bring:
**Blaring Recruiter** {3}{W} — Creature — Elf Warrior 2/2
> Partner with Blaring Captain (When this creature enters, target player may put Blaring Captain into their hand from their library, then shuffle.)
> {2}{W}: Create a 1/1 white Warrior creature token.
