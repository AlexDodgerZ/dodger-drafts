# Pairing audit cycle-006c, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-006c/A2.txt.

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

### C071
**Starfield Vocalist** {3}{U} — Creature — Human Bard 3/4
> If a permanent entering the battlefield causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
> Warp {1}{U} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

The engine says it looks for: `etb`

**P071a** — for `etb` the engine would bring:
**Plumecreed Escort** {1}{U} — Creature — Bird Scout 2/1
> Flash
> Flying
> When this creature enters, target creature you control gains hexproof until end of turn.

**P071b** — for `etb` the engine would bring:
**Protocol Knight** {3}{U} — Creature — Human Knight 3/4
> When this creature enters, tap target creature an opponent controls. Put a stun counter on that creature if you control another Knight. (If a permanent with a stun counter would become untapped, remove one from it instead.)

---

### C072
**Will Riker, First in the Field** {3}{R} — Legendary Creature — Human Officer 4/3
> At the beginning of combat on your turn, reveal cards from the top of your library until you reveal two land cards. Put those land cards onto the battlefield and the rest on the bottom of your library in a random order. Sacrifice those lands at the beginning of your next end step.

The engine says it looks for: `landfall`

**P072a** — for `landfall` the engine would bring:
**Starfleet Communicator** {3} — Artifact — Communicator Equipment
> When you cast this spell, copy it. (The copy becomes a token.)
> Equipped creature has "Whenever this creature attacks, draw X cards, then you may put up to X land cards from your hand onto the battlefield tapped, where X is the number of other creatures you control with a Communicator attached to them."
> Equip {1}

**P072b** — for `landfall` the engine would bring:
**Scampering Surveyor** {4} — Artifact Creature — Gnome 3/2
> When this creature enters, search your library for a basic land card or Cave card, put it onto the battlefield tapped, then shuffle.

---

### C073
**Chase Stein, Runaway** {1}{R} — Legendary Creature — Human Hero 2/2
> {T}, Discard a card: Exile the top card of your library. Until the end of your next turn, you may play that card.

The engine says it looks for: `discard`, `graveyard-ability`

**P073a** — for `graveyard-ability` the engine would bring:
**Spellbinding Soprano** {1}{R} — Creature — Human Bard 2/2
> Whenever this creature attacks, instant and sorcery spells you cast this turn cost {1} less to cast.
> Encore {3}{R} ({3}{R}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

**P073b** — for `graveyard-ability` the engine would bring:
**Kathari Bomber** {1}{B}{R} — Creature — Bird Shaman 2/2
> Flying
> When this creature deals combat damage to a player, create two 1/1 red Goblin creature tokens and sacrifice this creature.
> Unearth {3}{B}{R} ({3}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P073c** — for `discard` the engine would bring:
**Flowstone Channeler** {2}{R} — Creature — Human Spellshaper 2/2
> {1}{R}, {T}, Discard a card: Target creature gets +1/-1 and gains haste until end of turn.

**P073d** — for `discard` the engine would bring:
**Collector's Vault** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C074
**Slickshot Vault-Buster** {2}{U} — Creature — Human Rogue 1/4
> Vigilance
> This creature gets +2/+0 as long as you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

The engine says it looks for: `interaction`

**P074a** — for `interaction` the engine would bring:
**Overwhelming Denial** {2}{U}{U} — Instant
> Surge {U}{U} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
> This spell can't be countered.
> Counter target spell.

**P074b** — for `interaction` the engine would bring:
**Permafrost Trap** {2}{U}{U} — Instant — Trap
> If an opponent had a green creature enter the battlefield under their control this turn, you may pay {U} rather than pay this spell's mana cost.
> Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.

---

### C075
**Spider-Man, New Champion** {2}{R} — Legendary Creature — Spider Human Hero 3/3
> Reach
> Whenever you discard one or more cards, Spider-Man deals that much damage to any target.

The engine says it looks for: `discard`, `graveyard-ability`

**P075a** — for `graveyard-ability` the engine would bring:
**Thunderblade Charge** {1}{R}{R} — Sorcery
> Thunderblade Charge deals 3 damage to any target.
> Whenever one or more creatures you control deal combat damage to a player, if this card is in your graveyard, you may pay {2}{R}{R}{R}. If you do, you may cast it without paying its mana cost.

**P075b** — for `graveyard-ability` the engine would bring:
**Galvanic Iteration** {U}{R} — Instant
> When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
> Flashback {1}{U}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P075c** — for `discard` the engine would bring:
**Moria Scavenger** {1}{B}{R} — Creature — Orc Rogue 1/4
> Deathtouch, haste
> {T}, Discard a card: Draw a card. If the discarded card was a creature card, amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P075d** — for `discard` the engine would bring:
**Battlefield Scavenger** {1}{R} — Creature — Jackal Rogue 2/2
> You may exert this creature as it attacks. (It won't untap during your next untap step.)
> Whenever you exert a creature, you may discard a card. If you do, draw a card.

---

### C076
**Valley Questcaller** {1}{W} — Creature — Rabbit Warrior 2/3
> Whenever one or more other Rabbits, Bats, Birds, and/or Mice you control enter, scry 1.
> Other Rabbits, Bats, Birds, and Mice you control get +1/+1.

The engine says it looks for: `tribe-rabbit|bat|bird|mouse`

**P076a** — for `tribe-rabbit|bat|bird|mouse` the engine would bring:
**Veteran Guardmouse** {3}{R/W} — Creature — Mouse Soldier 3/4
> Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, it gets +1/+0 and gains first strike until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P076b** — for `tribe-rabbit|bat|bird|mouse` the engine would bring:
**Swooping Talon** {4}{W}{W} — Creature — Bird Soldier 2/6
> Flying
> {1}: This creature loses flying until end of turn.
> Provoke (Whenever this creature attacks, you may have target creature defending player controls untap and block it if able.)

---

### C077
**Cloaked Cadet** {4}{G} — Creature — Human Ranger 2/4
> Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
> Whenever one or more +1/+1 counters are put on one or more Humans you control, draw a card. This ability triggers only once each turn.

The engine says it looks for: `counters`, `tribe-human`

**P077a** — for `counters` the engine would bring:
**Conformer Shuriken** {2} — Legendary Artifact — Equipment
> Equipped creature has "Whenever this creature attacks, tap target creature defending player controls. If that creature has greater power than this creature, put a number of +1/+1 counters on this creature equal to the difference."
> Equip {2}

**P077b** — for `counters` the engine would bring:
**Bosco, Just a Bear** {4}{G} — Legendary Creature — Bear 4/4
> When Bosco enters, create a Food token for each legendary creature you control. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{G}, Sacrifice a Food: Put two +1/+1 counters on Bosco. He gains trample until end of turn.

**P077c** — for `tribe-human` the engine would bring:
**Burly Breaker // Dire-Strain Demolisher** {3}{G}{G} — Creature — Human Werewolf // Creature — Werewolf 6/5
> Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Ward {3} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {3}.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P077d** — for `tribe-human` the engine would bring:
**Arcus Acolyte** {G}{W} — Creature — Human Cleric Archer 2/2
> Reach, lifelink
> Outlast {G/W} ({G/W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
> Each other creature you control without a +1/+1 counter on it has outlast {G/W}.

---

### C078
**Archpriest of Shadows** {3}{B}{B} — Creature — Human Warlock 4/4
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following abilities until end of turn.)
> Deathtouch
> Whenever this creature deals combat damage to a player or battle, return target creature card from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `evasion-granting`, `discard`, `mill`

**P078a** — for `evasion-granting` the engine would bring:
**Power Matrix** {4} — Artifact
> {T}: Target creature gets +1/+1 and gains flying, first strike, and trample until end of turn.

**P078b** — for `evasion-granting` the engine would bring:
**Dauthi Trapper** {2}{B} — Creature — Dauthi Minion 1/1
> {T}: Target creature gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)

**P078c** — for `mill` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

**P078d** — for `mill` the engine would bring:
**Atrocious Experiment** {2}{B} — Sorcery
> Target player mills two cards, draws two cards, and loses 2 life. (To mill a card, a player puts the top card of their library into their graveyard.)

**P078e** — for `discard` the engine would bring:
**Mindless Automaton** {4} — Artifact Creature — Construct 0/0
> This creature enters with two +1/+1 counters on it.
> {1}, Discard a card: Put a +1/+1 counter on this creature.
> Remove two +1/+1 counters from this creature: Draw a card.

**P078f** — for `discard` the engine would bring:
**Pumpkin Bombardment** {B/R} — Sorcery
> As an additional cost to cast this spell, discard a card or pay {2}.
> Pumpkin Bombardment deals 3 damage to target creature.

---

### C079
**Littjara Glade-Warden** {3}{G} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> {2}{G}, {T}, Exile a creature card from your graveyard: Put two +1/+1 counters on target creature. Activate only as a sorcery.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P079a** — for `graveyard` the engine would bring:
**Krosan Archer** {3}{G} — Creature — Centaur Archer 2/3
> Reach (This creature can block creatures with flying.)
> {G}, Discard a card: This creature gets +0/+2 until end of turn.

**P079b** — for `graveyard` the engine would bring:
**Sparring Dummy** {1}{G} — Artifact Creature — Scarecrow 1/3
> Defender
> {T}: Mill a card. You may put a land card milled this way into your hand. You gain 2 life if a Lesson card is milled this way. (To mill a card, put the top card of your library into your graveyard.)

**P079c** — for `discard` the engine would bring:
**Erstwhile Trooper** {1}{B}{G} — Creature — Zombie Soldier 2/2
> Discard a creature card: This creature gets +2/+2 and gains trample until end of turn. Activate only once each turn.

**P079d** — for `discard` the engine would bring:
**Oblivious Bookworm** {G}{U} — Creature — Human Wizard 2/3
> At the beginning of your end step, you may draw a card. If you do, discard a card unless a permanent entered the battlefield face down under your control this turn or you turned a permanent face up this turn.

**P079e** — for `mill` the engine would bring:
**Ainok Wayfarer** {1}{G} — Creature — Dog Scout 1/1
> When this creature enters, mill three cards. You may put a land card from among them into your hand. If you don't, put a +1/+1 counter on this creature. (To mill three cards, put the top three cards of your library into your graveyard.)

**P079f** — for `mill` the engine would bring:
**Patient Naturalist** {2}{G} — Creature — Human Scout 2/3
> When this creature enters, mill three cards. Put a land card from among the milled cards into your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C080
**Tip the Scales** {2}{B} — Sorcery
> Sacrifice a creature. When you do, all creatures get -X/-X until end of turn, where X is the sacrificed creature's toughness.

The engine says it looks for: `tokens`, `high-toughness`, `death-trigger`

**P080a** — for `high-toughness` the engine would bring:
**Swamp Mosquito** {1}{B} — Creature — Insect 0/1
> Flying
> Whenever this creature attacks and isn't blocked, defending player gets a poison counter. (A player with ten or more poison counters loses the game.)

**P080b** — for `high-toughness` the engine would bring:
**Trestle Troll** {1}{B}{G} — Creature — Troll 1/4
> Defender
> Reach (This creature can block creatures with flying.)
> {1}{B}{G}: Regenerate this creature.

**P080c** — for `death-trigger` the engine would bring:
**Elvish Doomsayer** {1}{B} — Creature — Elf Shaman 1/1
> When this creature dies, each opponent discards a card.

**P080d** — for `death-trigger` the engine would bring:
**Orca, Siege Demon** {5}{B}{R} — Legendary Creature — Demon 5/5
> Trample
> Whenever another creature dies, put a +1/+1 counter on Orca.
> When Orca dies, it deals damage equal to its power divided as you choose among any number of targets.

**P080e** — for `tokens` the engine would bring:
**Aryel, Knight of Windgrace** {2}{W}{B} — Legendary Creature — Human Knight 4/4
> Vigilance
> {2}{W}, {T}: Create a 2/2 white Knight creature token with vigilance.
> {B}, {T}, Tap X untapped Knights you control: Destroy target creature with power X or less.

**P080f** — for `tokens` the engine would bring:
**Wake the Dragon** {4}{B}{R} — Sorcery
> Create a 6/6 black and red Dragon creature token with flying, menace, and "Whenever this token deals combat damage to a player, gain control of target artifact that player controls."
> Flashback {6}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C081
**Vault 112: Sadistic Simulation** {2}{U}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Tap up to one target creature and put a stun counter on it. You get {E}{E} (two energy counters).
> III — Pay any amount of {E}. If you paid one or more {E} this way, shuffle your library, then exile that many cards from the top. You may play one of those cards without paying its mana cost.

The engine says it looks for: `energy`

**P081a** — for `energy` the engine would bring:
**Thriving Grubs** {1}{R} — Creature — Gremlin 2/1
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

**P081b** — for `energy` the engine would bring:
**Phyrexian Ironworks** {2}{R} — Artifact
> Whenever you attack, you get {E} (an energy counter).
> {T}, Pay {E}{E}{E}: Create a 3/3 colorless Phyrexian Golem artifact creature token. Activate only as a sorcery.

---

### C082
**Spearbreaker Behemoth** {5}{G}{G} — Creature — Beast 5/5
> Indestructible
> {1}: Target creature with power 5 or greater gains indestructible until end of turn.

The engine says it looks for: `has:creature+pow>=5`

**P082a** — for `has:creature+pow>=5` the engine would bring:
**Slavering Branchsnapper** {4}{G}{G} — Creature — Lizard 7/6
> Trample
> Forestcycling {2} ({2}, Discard this card: Search your library for a Forest card, reveal it, put it into your hand, then shuffle.)

**P082b** — for `has:creature+pow>=5` the engine would bring:
**Rhox** {4}{G}{G} — Creature — Rhino Beast 5/5
> You may have this creature assign its combat damage as though it weren't blocked.
> {2}{G}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

---

### C083
**Retched Wretch** {2}{B} — Creature — Goblin 4/2
> When this creature dies, if it had a -1/-1 counter on it, return it to the battlefield under its owner's control and it loses all abilities.

The engine says it looks for: `minus-counters`, `sac-outlet`

**P083a** — for `minus-counters` the engine would bring:
**Grim Affliction** {2}{B} — Instant
> Put a -1/-1 counter on target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P083b** — for `minus-counters` the engine would bring:
**Spitting Dilophosaurus** {2}{B} — Creature — Dinosaur 3/2
> Whenever this creature enters or attacks, put a -1/-1 counter on up to one target creature.
> Creatures your opponents control with -1/-1 counters on them can't block.

**P083c** — for `sac-outlet` the engine would bring:
**Edgar, Ancient Bloodlord** {W}{B} — Legendary Creature — Vampire Noble 2/3
> Whenever another creature or planeswalker you control dies, you gain 1 life.
> {2}, Sacrifice another creature or planeswalker: Put a +1/+1 counter on Edgar. He gains menace until end of turn. (He can't be blocked except by two or more creatures.)

**P083d** — for `sac-outlet` the engine would bring:
**Necrosavant** {3}{B}{B}{B} — Creature — Zombie Giant 5/5
> {3}{B}{B}, Sacrifice a creature: Return this card from your graveyard to the battlefield. Activate only during your upkeep.

---

### C084
**Carrion Call** {3}{G} — Instant
> Create two 1/1 green Phyrexian Insect creature tokens with infect. (They deal damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

The engine says it looks for: `poison`

**P084a** — for `poison` the engine would bring:
**Cystbearer** {2}{G} — Creature — Phyrexian Beast 2/3
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P084b** — for `poison` the engine would bring:
**Hish of the Snake Cult** {2}{B}{G}{U} — Legendary Creature — Snake 2/5
> Nagas and Serpents you control are Snakes. (We'll errata this to be true.)
> Snakes you control have daunt, deathtouch, and poisonous 2. (A creature with daunt can't be blocked by creatures with power 2 or less. Whenever a creature with poisonous 2 deals combat damage to a player, that player gets two poison counters.)

---

### C085
**Pop Quiz** {2}{U} — Instant
> Draw a card.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

The engine says it looks for: `lessons`, `graveyard-ability`

**P085a** — for `lessons` the engine would bring:
**Octopus Form** {U} — Instant — Lesson
> Target creature you control gets +1/+1 and gains hexproof until end of turn. Untap it. (It can't be the target of spells or abilities your opponents control.)

**P085b** — for `lessons` the engine would bring:
**Elemental Summoning** {3}{U/R}{U/R} — Sorcery — Lesson
> Create a 4/4 blue and red Elemental creature token.

**P085c** — for `graveyard-ability` the engine would bring:
**Galedrifter // Waildrifter** {3}{U} — Creature — Hippogriff // Creature — Hippogriff Spirit 3/2
> Flying
> Disturb {4}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> If Waildrifter would be put into a graveyard from anywhere, exile it instead.

**P085d** — for `graveyard-ability` the engine would bring:
**Energize** {1}{U} — Sorcery
> Return target creature an opponent controls to its owner's hand.
> Beam me up {3}{U} (You may cast this card from your graveyard for {3}{U} if you also return a creature you control to its owner's hand. Then exile this spell.)

---

### C086
**Fear of Burning Alive** {4}{R}{R} — Enchantment Creature — Nightmare 4/4
> When this creature enters, it deals 4 damage to each opponent.
> Delirium — Whenever a source you control deals noncombat damage to an opponent, if there are four or more card types among cards in your graveyard, this creature deals that amount of damage to target creature that player controls.

The engine says it looks for: `graveyard`, `mill`

**P086a** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P086b** — for `mill` the engine would bring:
**Random Encounter** {4}{R}{R} — Sorcery
> Shuffle your library, then mill four cards. Put each creature card milled this way onto the battlefield. They gain haste. At the beginning of the next end step, return those creatures to their owner's hand.
> Flashback {6}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P086c** — for `graveyard` the engine would bring:
**Zoyowa Lava-Tongue** {B}{R} — Legendary Creature — Goblin Warlock 2/2
> Deathtouch
> At the beginning of your end step, if you descended this turn, each opponent may discard a card or sacrifice a permanent of their choice. Zoyowa deals 3 damage to each opponent who didn't. (You descended if a permanent card was put into your graveyard from anywhere.)

**P086d** — for `graveyard` the engine would bring:
**Mad Prophet** {3}{R} — Creature — Human Shaman 2/2
> Haste
> {T}, Discard a card: Draw a card.

---

### C087
**Glitch Interpreter** {2}{U} — Creature — Human Wizard 2/3
> When this creature enters, if you control no face-down permanents, return this creature to its owner's hand and manifest dread.
> Whenever one or more colorless creatures you control deal combat damage to a player, draw a card.

The engine says it looks for: `morph`, `colorless`

**P087a** — for `colorless` the engine would bring:
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

**P087b** — for `colorless` the engine would bring:
**Sphere of the Suns** {2} — Artifact
> This artifact enters tapped and with three charge counters on it.
> {T}, Remove a charge counter from this artifact: Add one mana of any color.

**P087c** — for `morph` the engine would bring:
**Cursed Windbreaker** {2}{U} — Artifact — Equipment
> When this Equipment enters, manifest dread, then attach this Equipment to that creature. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
> Equipped creature has flying.
> Equip {3}

**P087d** — for `morph` the engine would bring:
**Aphetto Alchemist** {1}{U} — Creature — Human Wizard 1/2
> {T}: Untap target artifact or creature.
> Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C088
**Securitron Squadron** {1}{W} — Artifact Creature — Robot 2/2
> Squad {3} (As an additional cost to cast this spell, you may pay {3} any number of times. When this creature enters, create that many tokens that are copies of it.)
> Vigilance
> Whenever a creature token you control enters, put a +1/+1 counter on it.

The engine says it looks for: `tokens`

**P088a** — for `tokens` the engine would bring:
**Dwarven Shortsword** {3}{W} — Artifact — Equipment
> When this Equipment enters, create a 2/2 red Dwarf creature token, then attach this Equipment to it.
> Equipped creature gets +1/+2.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P088b** — for `tokens` the engine would bring:
**Progenitor Exarch** {X}{X}{W} — Creature — Phyrexian Cat Cleric 1/2
> When this creature enters, incubate 3 X times. (To incubate 3, create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> {T}: Transform target Incubator token you control.

---

### C089
**Deadly Precision** {B} — Sorcery
> As an additional cost to cast this spell, pay {4} or sacrifice an artifact or creature.
> Destroy target creature.

The engine says it looks for: `sacrifice`

**P089a** — for `sacrifice` the engine would bring:
**Sultai Emissary** {1}{B} — Creature — Zombie Warrior 1/1
> When this creature dies, manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

**P089b** — for `sacrifice` the engine would bring:
**Kyoshi Battle Fan** {2} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Ally creature token, then attach this Equipment to it.
> Equipped creature gets +1/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C090
**Diviner of Victory // Unwind History** {U} // {1}{U} — Creature — Dwarf Wizard // Sorcery 1/1
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> Whenever you scry or surveil, this creature gets +1/+1 until end of turn. // Return target creature an opponent controls with mana value 3 or less to its owner's hand. Surveil 1.

The engine says it looks for: `scry`

**P090a** — for `scry` the engine would bring:
**Anticognition** {1}{U} — Instant
> Counter target creature or planeswalker spell unless its controller pays {2}. If an opponent has eight or more cards in their graveyard, instead counter that spell, then scry 2.

**P090b** — for `scry` the engine would bring:
**Battlewise Hoplite** {W}{U} — Creature — Human Soldier 2/2
> Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature, then scry 1. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

---

### C091
**Arbiter of the Ideal** {4}{U}{U} — Creature — Sphinx 4/5
> Flying
> Inspired — Whenever this creature becomes untapped, reveal the top card of your library. If it's an artifact, creature, or land card, you may put it onto the battlefield with a manifestation counter on it. That permanent is an enchantment in addition to its other types.

The engine says it looks for: `untap`

**P091a** — for `untap` the engine would bring:
**Coral Trickster** {1}{U} — Creature — Merfolk Rogue 2/1
> Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, you may tap or untap target permanent.

**P091b** — for `untap` the engine would bring:
**Retreat to Coralhelm** {2}{U} — Enchantment
> Landfall — Whenever a land you control enters, choose one —
> • You may tap or untap target creature.
> • Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C092
**Illusionist's Stratagem** {3}{U} — Instant
> Exile up to two target creatures you control, then return those cards to the battlefield under their owner's control.
> Draw a card.

The engine says it looks for: `etb`

**P092a** — for `etb` the engine would bring:
**Crackling Drake** {U}{U}{R}{R} — Creature — Drake */4
> Flying
> Crackling Drake's power is equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
> When this creature enters, draw a card.

**P092b** — for `etb` the engine would bring:
**Deadeye Quartermaster** {3}{U} — Creature — Human Pirate 2/2
> When this creature enters, you may search your library for an Equipment or Vehicle card, reveal it, put it into your hand, then shuffle.

---

### C093
**Shilgengar, Sire of Famine** {3}{B}{B} — Legendary Creature — Elder Demon 6/6
> Flying
> Sacrifice another creature: Create a Blood token. If you sacrificed an Angel this way, create a number of Blood tokens equal to its toughness instead.
> {W/B}{W/B}{W/B}, Sacrifice six Blood tokens: Return each creature card from your graveyard to the battlefield with a finality counter on it. Those creatures are Vampires in addition to their other types.

The engine says it looks for: `death-trigger`, `tokens`, `tribe-angel`

**P093a** — for `tokens` the engine would bring:
**Skeletonize** {4}{R} — Instant
> Skeletonize deals 3 damage to target creature. When a creature dealt damage this way dies this turn, create a 1/1 black Skeleton creature token with "{B}: Regenerate this token."

**P093b** — for `tokens` the engine would bring:
**Make Your Mark** {R/W} — Instant
> Target creature gets +1/+0 until end of turn. When that creature dies this turn, create a 3/2 red and white Spirit creature token.

**P093c** — for `death-trigger` the engine would bring:
**Common Crook** {1}{B} — Creature — Human Rogue Villain 2/2
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P093d** — for `death-trigger` the engine would bring:
**Cathedral Membrane** {1}{W/P} — Artifact Creature — Phyrexian Wall 0/3
> ({W/P} can be paid with either {W} or 2 life.)
> Defender
> When this creature dies during combat, it deals 6 damage to each creature it blocked this combat.

**P093e** — for `tribe-angel` the engine would bring:
**Bruna, the Fading Light** {5}{W}{W} — Legendary Creature — Angel Horror 5/7
> When you cast this spell, you may return target Angel or Human creature card from your graveyard to the battlefield.
> Flying, vigilance
> (Melds with Gisela, the Broken Blade.)

**P093f** — for `tribe-angel` the engine would bring:
**Sunblade Angel** {5}{W} — Creature — Angel 3/3
> Flying, first strike, vigilance, lifelink

---

### C094
**Aclazotz, Deepest Betrayal // Temple of the Dead** {3}{B}{B} — Legendary Creature — Bat God // Land 4/4
> Flying, lifelink
> Whenever Aclazotz attacks, each opponent discards a card. For each opponent who can't, you draw a card.
> Whenever an opponent discards a land card, create a 1/1 black Bat creature token with flying.
> When Aclazotz dies, return it to the battlefield tapped and transformed under its owner's control. // (Transforms from Aclazotz, Deepest Betrayal.)
> {T}: Add {B}.
> {2}{B}, {T}: Transform this land. Activate only if a player has one or fewer cards in hand and only as a sorcery.

The engine says it looks for: `sac-outlet`, `opp-discard`

**P094a** — for `opp-discard` the engine would bring:
**Specter's Shroud** {2} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature deals combat damage to a player, that player discards a card.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P094b** — for `opp-discard` the engine would bring:
**Brain Pry** {1}{B} — Sorcery
> Choose a nonland card name. Target player reveals their hand. That player discards a card with that name. If they can't, you draw a card.

**P094c** — for `sac-outlet` the engine would bring:
**Mutual Destruction** {B} — Sorcery
> This spell has flash as long as you control a permanent with flash.
> As an additional cost to cast this spell, sacrifice a creature.
> Destroy target creature.

**P094d** — for `sac-outlet` the engine would bring:
**Sepulcher Ghoul** {1}{B} — Creature — Zombie 2/1
> Sacrifice another creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

---

### C095
**Cobbled Lancer** {U} — Creature — Zombie Horse 3/3
> As an additional cost to cast this spell, exile a creature card from your graveyard.
> {3}{U}, Exile this card from your graveyard: Draw a card.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P095a** — for `mill` the engine would bring:
**Disturbing Conversion** {1}{U} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, each player mills two cards.
> Enchanted creature gets -X/-0, where X is the number of cards in its controller's graveyard.

**P095b** — for `mill` the engine would bring:
**Laboratory Brute** {3}{U} — Creature — Zombie Horror 3/3
> When this creature enters, mill four cards.

**P095c** — for `graveyard` the engine would bring:
**Foraging Wickermaw** {2} — Artifact Creature — Scarecrow 1/3
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {1}: Add one mana of any color. This creature becomes that color until end of turn. Activate only once each turn.

**P095d** — for `graveyard` the engine would bring:
**The Modern Age // Vector Glider** {1}{U} — Enchantment — Saga // Enchantment Creature — Spirit
> (As this Saga enters and after your draw step, add a lore counter.)
> I, II — Draw a card, then discard a card.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying

**P095e** — for `discard` the engine would bring:
**Bellowing Crier** {1}{U} — Creature — Frog Advisor 2/1
> When this creature enters, draw a card, then discard a card.

**P095f** — for `discard` the engine would bring:
**Unexpected Assistance** {3}{U}{U} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Draw three cards, then discard a card.

---

### C096
**Malevolent Noble** {1}{B} — Creature — Human Noble 2/2
> {2}, Sacrifice an artifact or another creature: Put a +1/+1 counter on this creature.

The engine says it looks for: `sacrifice`, `death-trigger`

**P096a** — for `death-trigger` the engine would bring:
**Screeching Buzzard** {3}{B} — Creature — Bird 2/2
> Flying
> When this creature dies, each opponent discards a card.

**P096b** — for `death-trigger` the engine would bring:
**Earth Village Ruffians** {2}{B/G} — Creature — Human Soldier Rogue 3/1
> When this creature dies, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P096c** — for `sacrifice` the engine would bring:
**Vibranium Mining Mech** {4} — Artifact — Vehicle 6/6
> Trample
> Whenever this Vehicle enters or attacks, create a tapped Vibranium token. (It's an artifact with indestructible and "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
> {2}: This Vehicle gets +1/+0 until end of turn.
> Crew 2

**P096d** — for `sacrifice` the engine would bring:
**Skullport Merchant** {2}{B} — Creature — Dwarf Citizen 1/4
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {1}{B}, Sacrifice another creature or a Treasure: Draw a card.

---

### C097
**Rite of the Moth** {1}{W}{B}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)
> Flashback {3}{W}{W}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P097a** — for `graveyard` the engine would bring:
**Eye Collector** {B} — Creature — Faerie 1/1
> Flying
> Whenever this creature deals combat damage to a player, each player mills a card. (Each player puts the top card of their library into their graveyard.)

**P097b** — for `graveyard` the engine would bring:
**Macabre Waltz** {1}{B} — Sorcery
> Return up to two target creature cards from your graveyard to your hand, then discard a card.

**P097c** — for `discard` the engine would bring:
**Borrowed Knowledge** {2}{R}{W} — Sorcery
> Choose one —
> • Discard your hand, then draw cards equal to the number of cards in target opponent's hand.
> • Discard your hand, then draw cards equal to the number of cards discarded this way.

**P097d** — for `discard` the engine would bring:
**Earsplitting Rats** {3}{B} — Creature — Rat 2/1
> When this creature enters, each player discards a card.
> Discard a card: Regenerate this creature.

**P097e** — for `mill` the engine would bring:
**Sidisi, Brood Tyrant** {1}{B}{G}{U} — Legendary Creature — Snake Shaman 3/3
> Whenever Sidisi enters or attacks, mill three cards.
> Whenever one or more creature cards are put into your graveyard from your library, create a 2/2 black Zombie creature token.

**P097f** — for `mill` the engine would bring:
**Lo and Li, Royal Advisors** {2}{B}{B} — Legendary Creature — Human Advisor 3/3
> Whenever an opponent discards a card or mills one or more cards, put a +1/+1 counter on each Advisor you control.
> {2}{U/B}: Target player mills four cards. (They put the top four cards of their library into their graveyard.)

---

### C098
**Heartfire Immolator** {1}{R} — Creature — Human Wizard 2/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> {R}, Sacrifice this creature: It deals damage equal to its power to target creature or planeswalker.

The engine says it looks for: `spells`

**P098a** — for `spells` the engine would bring:
**Witchstalker Frenzy** {3}{R} — Instant
> This spell costs {1} less to cast for each creature that attacked this turn.
> Witchstalker Frenzy deals 5 damage to target creature.

**P098b** — for `spells` the engine would bring:
**Pyretic Charge** {4}{R} — Sorcery
> Discard your hand, then draw four cards. For each card discarded this way, creatures you control get +1/+0 until end of turn.
> Plot {3}{R} (You may pay {3}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C099
**Metallic Rebuke** {2}{U} — Instant
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> Counter target spell unless its controller pays {3}.

The engine says it looks for: `artifacts`

**P099a** — for `artifacts` the engine would bring:
**Krang, Master Mind** {6}{U}{U} — Legendary Artifact Creature — Utrom Warrior 1/4
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> When Krang enters, if you have fewer than four cards in hand, draw cards equal to the difference.
> Krang gets +1/+0 for each other artifact you control.

**P099b** — for `artifacts` the engine would bring:
**Lightning-Core Excavator** {1} — Artifact Creature — Golem 0/3
> {5}, {T}, Sacrifice this creature: It deals 3 damage to any target.

---

### C100
**Gargantos, the Endbringer** {2}{B}{G} — Legendary Creature — Elder God Horror 0/0
> Deathtouch
> Gargantos enters with three +1/+1 counters on him.
> At the beginning of your upkeep, double the number of +1/+1 counters on Gargantos.
> Whenever Gargantos deals combat damage to an opponent, he deals that much damage to each other opponent.

The engine says it looks for: `counters`, `evasion-granting`

**P100a** — for `evasion-granting` the engine would bring:
**Vorrac Battlehorns** {2} — Artifact — Equipment
> Equipped creature has trample and can't be blocked by more than one creature.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P100b** — for `evasion-granting` the engine would bring:
**Pixie Queen** {2}{G}{G} — Creature — Faerie 1/1
> Flying
> {G}{G}{G}, {T}: Target creature gains flying until end of turn.

**P100c** — for `counters` the engine would bring:
**Arcbound Hybrid** {4} — Artifact Creature — Beast 0/0
> Haste
> Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P100d** — for `counters` the engine would bring:
**Recursive Recruitment** {2}{U}{B} — Sorcery
> Create two 2/2 colorless Wizard Soldier creature tokens named Cadet. If this spell was cast from a graveyard, put a +1/+1 counter on each of them for every three cards in your graveyard.
> Flashback {6}{U}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C101
**Crypt Cobra** {3}{B} — Creature — Snake 3/3
> Whenever this creature attacks and isn't blocked, defending player gets a poison counter. (A player with ten or more poison counters loses the game.)

The engine says it looks for: `evasion-granting`, `poison`

**P101a** — for `poison` the engine would bring:
**Contagious Nim** {2}{B} — Creature — Phyrexian Zombie 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P101b** — for `poison` the engine would bring:
**Swamp Mosquito** {1}{B} — Creature — Insect 0/1
> Flying
> Whenever this creature attacks and isn't blocked, defending player gets a poison counter. (A player with ten or more poison counters loses the game.)

**P101c** — for `evasion-granting` the engine would bring:
**Hot Soup** {1} — Artifact — Equipment
> Equipped creature can't be blocked.
> Whenever equipped creature is dealt damage, destroy it.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P101d** — for `evasion-granting` the engine would bring:
**Baleful Beholder** {4}{B}{B} — Creature — Beholder 6/5
> When this creature enters, choose one —
> • Antimagic Cone — Each opponent sacrifices an enchantment of their choice.
> • Fear Ray — Creatures you control gain menace until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

---

### C102
**Yedora, Grave Gardener** {4}{G} — Legendary Creature — Treefolk Druid 5/5
> Whenever another nontoken creature you control dies, you may return it to the battlefield face down under its owner's control. It's a Forest land. (It has no other types or abilities.)

The engine says it looks for: `tokens`, `sac-outlet`

**P102a** — for `tokens` the engine would bring:
**Herd Baloth** {3}{G}{G} — Creature — Beast 4/4
> Whenever one or more +1/+1 counters are put on this creature, you may create a 4/4 green Beast creature token.

**P102b** — for `tokens` the engine would bring:
**Honored Hydra** {5}{G} — Creature — Snake Hydra 6/6
> Trample
> Embalm {3}{G} ({3}{G}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Snake Hydra with no mana cost. Embalm only as a sorcery.)

**P102c** — for `sac-outlet` the engine would bring:
**Golgari Rotwurm** {3}{B}{G} — Creature — Zombie Wurm 5/4
> {B}, Sacrifice a creature: Target player loses 1 life.

**P102d** — for `sac-outlet` the engine would bring:
**Scarland Thrinax** {B}{R}{G} — Creature — Lizard 2/2
> Sacrifice a creature: Put a +1/+1 counter on this creature.

---

### C103
**Gideon's Phalanx** {5}{W}{W} — Instant
> Create four 2/2 white Knight creature tokens with vigilance.
> Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, creatures you control gain indestructible until end of turn.

The engine says it looks for: `spells`

**P103a** — for `spells` the engine would bring:
**Cloudshift** {W} — Instant
> Exile target creature you control, then return that card to the battlefield under your control.

**P103b** — for `spells` the engine would bring:
**Crystal Dragon // Rob the Hoard** {4}{W}{W} // {1}{W} — Creature — Dragon // Sorcery — Adventure 4/4
> Flying, vigilance // Return target artifact, enchantment, or legendary card from your graveyard to your hand. (Then exile this card. You may cast the creature later from exile.)

---

### C104
**Mirrormere Guardian** {2}{G} — Creature — Dwarf Soldier 4/2
> When this creature dies, the Ring tempts you.

The engine says it looks for: `sac-outlet`, `ring`

**P104a** — for `ring` the engine would bring:
**Inherited Envelope** {3} — Artifact
> When this artifact enters, the Ring tempts you.
> {T}: Add one mana of any color.

**P104b** — for `ring` the engine would bring:
**Dúnedain Rangers** {3}{G} — Creature — Human Ranger 4/4
> Landfall — Whenever a land you control enters, if you don't control a Ring-bearer, the Ring tempts you.

**P104c** — for `sac-outlet` the engine would bring:
**Quagmire Druid** {2}{B} — Creature — Zombie Druid 2/2
> {G}, {T}, Sacrifice a creature: Destroy target enchantment.

**P104d** — for `sac-outlet` the engine would bring:
**Neoform** {G}{U} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put that card onto the battlefield with an additional +1/+1 counter on it, then shuffle.

---

### C105
**Errant and Giada** {1}{W}{U} — Legendary Creature — Human Angel 2/3
> Flash
> Flying
> You may look at the top card of your library any time.
> You may cast spells with flash or flying from the top of your library.

The engine says it looks for: `flash`, `fliers`

**P105a** — for `fliers` the engine would bring:
**Parasitic Strix** {2}{U} — Artifact Creature — Bird 2/2
> Flying
> When this creature enters, if you control a black permanent, target player loses 2 life and you gain 2 life.

**P105b** — for `fliers` the engine would bring:
**Thunderclap Wyvern** {2}{W}{U} — Creature — Drake 2/3
> Flash (You may cast this spell any time you could cast an instant.)
> Flying
> Other creatures you control with flying get +1/+1.

**P105c** — for `flash` the engine would bring:
**Fulgent Distraction** {2}{W} — Instant
> Choose two target creatures. Tap those creatures, then unattach all Equipment from them.

**P105d** — for `flash` the engine would bring:
**Boros Fury-Shield** {2}{W} — Instant
> Prevent all combat damage that would be dealt by target attacking or blocking creature this turn. If {R} was spent to cast this spell, Boros Fury-Shield deals damage to that creature's controller equal to the creature's power.

---

### C106
**Wispdrinker Vampire** {2}{W}{B} — Creature — Vampire Rogue 2/4
> Flying
> Whenever another creature you control with power 2 or less enters, each opponent loses 1 life and you gain 1 life.
> {5}{W}{B}: Creatures you control with power 2 or less gain deathtouch and lifelink until end of turn.

The engine says it looks for: `has:creature+pow<=2`

**P106a** — for `has:creature+pow<=2` the engine would bring:
**Nightscape Apprentice** {B} — Creature — Zombie Wizard 1/1
> {U}, {T}: Put target creature you control on top of its owner's library.
> {R}, {T}: Target creature gains first strike until end of turn.

**P106b** — for `has:creature+pow<=2` the engine would bring:
**Sluiceway Scorpion** {2}{B}{G} — Creature — Scorpion 2/2
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Scavenge {1}{B}{G} ({1}{B}{G}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

---

### C107
**Emmessi Tome** {4} — Artifact — Book
> {5}, {T}: Draw two cards, then discard a card.

The engine says it looks for: `graveyard-ability`

**P107a** — for `graveyard-ability` the engine would bring:
**Lantern Bearer // Lanterns' Lift** {U} — Creature — Spirit // Enchantment — Aura 1/1
> Flying
> Disturb {2}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature gets +1/+1 and has flying.
> If Lanterns' Lift would be put into a graveyard from anywhere, exile it instead.

**P107b** — for `graveyard-ability` the engine would bring:
**Raging Goblinoids** {4}{R} — Creature — Goblin Berserker Villain 5/4
> Haste
> Mayhem {2}{R} (You may cast this card from your graveyard for {2}{R} if you discarded it this turn. Timing rules still apply.)

---

### C108
**Stir Up Trouble** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature or pay {4}.
> Destroy target creature.

The engine says it looks for: `sacrifice`, `death-trigger`

**P108a** — for `sacrifice` the engine would bring:
**Kyoshi Battle Fan** {2} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Ally creature token, then attach this Equipment to it.
> Equipped creature gets +1/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P108b** — for `sacrifice` the engine would bring:
**Curse of Disturbance** {2}{B} — Enchantment — Aura Curse
> Enchant player
> Whenever enchanted player is attacked, create a 2/2 black Zombie creature token. Each opponent attacking that player does the same.

**P108c** — for `death-trigger` the engine would bring:
**Sprouting Thrinax** {B}{R}{G} — Creature — Lizard 3/3
> When this creature dies, create three 1/1 green Saproling creature tokens.

**P108d** — for `death-trigger` the engine would bring:
**Sadistic Augermage** {2}{B} — Creature — Human Wizard 3/1
> When this creature dies, each player puts a card from their hand on top of their library.

---

### C109
**Sangromancer** {2}{B}{B} — Creature — Vampire Shaman 3/3
> Flying
> Whenever a creature an opponent controls dies, you may gain 3 life.
> Whenever an opponent discards a card, you may gain 3 life.

The engine says it looks for: `opp-discard`, `removal`

**P109a** — for `opp-discard` the engine would bring:
**Reaper of Night // Harvest Fear** {5}{B}{B} // {3}{B} — Creature — Specter // Sorcery — Adventure 4/5
> Whenever this creature attacks, if defending player has two or fewer cards in hand, it gains flying until end of turn. // Target opponent discards two cards. (Then exile this card. You may cast the creature later from exile.)

**P109b** — for `opp-discard` the engine would bring:
**Mind Ravel** {2}{B} — Sorcery
> Target player discards a card.
> Draw a card at the beginning of the next turn's upkeep.

**P109c** — for `removal` the engine would bring:
**Vile Mutilator** {5}{B}{B} — Creature — Demon 6/5
> As an additional cost to cast this spell, sacrifice a creature or enchantment.
> Flying, trample
> When this creature enters, each opponent sacrifices a nontoken enchantment of their choice, then sacrifices a nontoken creature of their choice.

**P109d** — for `removal` the engine would bring:
**Sorin, Vengeful Bloodlord** {2}{W}{B} — Legendary Planeswalker — Sorin
> During your turn, creatures and planeswalkers you control have lifelink.
> +2: Sorin deals 1 damage to target player or planeswalker.
> −X: Return target creature card with mana value X from your graveyard to the battlefield. That creature is a Vampire in addition to its other types.

---

### C110
**Wandering Troubadour** {3}{G} — Creature — Dragon Bard 4/2
> At the beginning of your end step, if you had a land enter the battlefield under your control this turn, venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `landfall`

**P110a** — for `landfall` the engine would bring:
**Sutina, Speaker of the Tajuru** {2}{G} — Legendary Creature — Elf Scout 2/2
> When Sutina enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Whenever Sutina attacks, you may return a land you control to its owner's hand. When you do, put a +1/+1 counter on target creature.

**P110b** — for `landfall` the engine would bring:
**Urban Evolution** {3}{G}{U} — Sorcery
> Draw three cards. You may play an additional land this turn.

---

### C111
**Manaplasm** {2}{G} — Creature — Ooze 1/1
> Whenever you cast a spell, this creature gets +X/+X until end of turn, where X is that spell's mana value.

The engine says it looks for: `spells`

**P111a** — for `spells` the engine would bring:
**Beanstalk Wurm // Plant Beans** {4}{G} // {1}{G} — Creature — Plant Wurm // Sorcery — Adventure 5/4
> Reach // You may play an additional land this turn. (Then exile this card. You may cast the creature later from exile.)

**P111b** — for `spells` the engine would bring:
**Sudden Spinnerets** {G} — Instant
> Target creature gets +1/+3 until end of turn. Put a reach counter on it. Untap it.

---

### C112
**Force of Negation** {1}{U}{U} — Instant
> If it's not your turn, you may exile a blue card from your hand rather than pay this spell's mana cost.
> Counter target noncreature spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

The engine says it looks for: `flash`

**P112a** — for `flash` the engine would bring:
**Rushing River** {2}{U} — Instant
> Kicker—Sacrifice a land. (You may sacrifice a land in addition to any other costs as you cast this spell.)
> Return target nonland permanent to its owner's hand. If this spell was kicked, return another target nonland permanent to its owner's hand.

**P112b** — for `flash` the engine would bring:
**Fractalize** {X}{U} — Instant
> Until end of turn, target creature becomes a green and blue Fractal with base power and toughness each equal to X plus 1. (It loses all other colors and creature types.)

---

### C113
**Scion of Opulence** {2}{R} — Creature — Vampire Noble 3/1
> Whenever this creature or another nontoken Vampire you control dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {R}, Sacrifice two artifacts: Exile the top card of your library. You may play that card this turn.

The engine says it looks for: `artifacts`, `tribe-vampire`

**P113a** — for `artifacts` the engine would bring:
**Survivor's Med Kit** {1} — Artifact
> {1}, {T}: Choose one that hasn't been chosen —
> • Stimpak — Draw a card.
> • Fancy Lads Snack Cakes — Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> • RadAway — Target player loses all rad counters. Sacrifice this artifact.

**P113b** — for `artifacts` the engine would bring:
**Daredevil's Billy Club** {1}{R} — Artifact — Equipment
> When this Equipment enters, it deals 2 damage to any target and 1 damage to you.
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P113c** — for `tribe-vampire` the engine would bring:
**Immersturm Predator** {2}{B}{R} — Creature — Vampire Dragon 3/3
> Flying
> Whenever this creature becomes tapped, exile up to one target card from a graveyard and put a +1/+1 counter on this creature.
> Sacrifice another creature: This creature gains indestructible until end of turn. Tap it.

**P113d** — for `tribe-vampire` the engine would bring:
**Omnipresent Impostor** {2} — Basic Creature — Shapeshifter 2/1
> Changeling
> Omnipresent Impostor has all card names.
> As you search your library for one or more cards, you may choose Omnipresent Impostor as one of those cards. (For example, if you search for two land cards, you may find Omnipresent Impostor and a land card.)

---

### C114
**Cowabunga!** {G} — Sorcery
> Look at the top four cards of your library. You may reveal a Mutant, Ninja, Turtle, or land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `tribe-mutant|ninja|turtle`

**P114a** — for `tribe-mutant|ninja|turtle` the engine would bring:
**Turtle-Duck** {G} — Creature — Turtle Bird 0/4
> {3}: Until end of turn, this creature has base power 4 and gains trample.

**P114b** — for `tribe-mutant|ninja|turtle` the engine would bring:
**Watchful Radstag** {2}{G} — Creature — Elk Mutant 2/2
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
> Whenever this creature evolves, create a token that's a copy of it.

---

### C115
**Black Cat** {1}{B} — Creature — Zombie Cat 1/1
> When this creature dies, target opponent discards a card at random.

The engine says it looks for: `sac-outlet`

**P115a** — for `sac-outlet` the engine would bring:
**Commissar Severina Raine** {1}{W}{B} — Legendary Creature — Human Soldier 2/2
> Leading from the Front — Whenever Commissar Severina Raine attacks, each opponent loses X life, where X is the number of other attacking creatures.
> Summary Execution — {2}, Sacrifice another creature: You gain 2 life and draw a card.

**P115b** — for `sac-outlet` the engine would bring:
**Ruthless Knave** {2}{B} — Creature — Orc Pirate 3/2
> {2}{B}, Sacrifice a creature: Create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
> Sacrifice three Treasures: Draw a card.

---

### C116
**Eidolon of Blossoms** {2}{G}{G} — Enchantment Creature — Spirit 2/2
> Constellation — Whenever this creature or another enchantment you control enters, draw a card.

The engine says it looks for: `enchantments`

**P116a** — for `enchantments` the engine would bring:
**Penumbra Umbra** {1}{G} — Enchantment — Aura
> Enchant creature you control
> When Penumbra Umbra is put into a graveyard from the battlefield, create a token that's a copy of enchanted creature, except the token is black.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

**P116b** — for `enchantments` the engine would bring:
**Seton's Desire** {2}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> Threshold — As long as there are seven or more cards in your graveyard, all creatures able to block enchanted creature do so.

---

### C117
**Accursed Centaur** {B} — Creature — Zombie Centaur 2/2
> When this creature enters, sacrifice a creature.

The engine says it looks for: `tokens`, `death-trigger`

**P117a** — for `tokens` the engine would bring:
**Cha'DIch Investigator** {4}{B} — Creature — Klingon Warrior 4/4
> When this creature enters, create a 2/1 red Klingon Warrior creature token with haste.

**P117b** — for `tokens` the engine would bring:
**Corpsehatch** {3}{B}{B} — Sorcery
> Destroy target nonblack creature. Create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

**P117c** — for `death-trigger` the engine would bring:
**Sultai Emissary** {1}{B} — Creature — Zombie Warrior 1/1
> When this creature dies, manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

**P117d** — for `death-trigger` the engine would bring:
**Accursed Witch // Infectious Curse** {3}{B} — Creature — Human Shaman // Enchantment — Aura Curse 4/2
> Spells your opponents cast that target this creature cost {1} less to cast.
> When this creature dies, return it to the battlefield transformed under your control attached to target opponent. // Enchant player
> Spells you cast that target enchanted player cost {1} less to cast.
> At the beginning of enchanted player's upkeep, that player loses 1 life and you gain 1 life.

---

### C118
**Bound by Moonsilver** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack, block, or transform.
> Sacrifice another permanent: Attach this Aura to target creature. Activate only as a sorcery and only once each turn.

The engine says it looks for: `death-trigger`, `sacrifice`

**P118a** — for `sacrifice` the engine would bring:
**Cabaretti Charm** {R}{G}{W} — Instant
> Choose one —
> • Cabaretti Charm deals damage equal to the number of creatures you control to target creature or planeswalker.
> • Creatures you control get +1/+1 and gain trample until end of turn.
> • Create two 1/1 green and white Citizen creature tokens.

**P118b** — for `sacrifice` the engine would bring:
**Satya, Aetherflux Genius** {1}{U}{R}{W} — Legendary Creature — Human Artificer 3/5
> Menace, haste
> Whenever Satya attacks, create a tapped and attacking token that's a copy of up to one other target nontoken creature you control. You get {E}{E} (two energy counters). At the beginning of the next end step, sacrifice that token unless you pay an amount of {E} equal to its mana value.

**P118c** — for `death-trigger` the engine would bring:
**Chancellor Gorkon** {3}{W}{B} — Legendary Creature — Klingon Noble 5/3
> Vigilance
> When Chancellor Gorkon dies, exile up to two target creatures.

**P118d** — for `death-trigger` the engine would bring:
**Conclave Cavalier** {G}{G}{W}{W} — Creature — Centaur Knight 4/4
> Vigilance
> When this creature dies, create two 2/2 green and white Elf Knight creature tokens with vigilance.

---

### C119
**The Sixth Doctor** {4}{G}{U} — Legendary Creature — Time Lord Doctor 3/3
> Time Lord's Prerogative — Whenever you cast a historic spell, copy it, except the copy isn't legendary. This ability triggers only once each turn. (Artifacts, legendaries, and Sagas are historic. A copy of a permanent spell becomes a token.)

The engine says it looks for: `artifacts`

**P119a** — for `artifacts` the engine would bring:
**Lapis Orb of Dragonkind** {2}{U} — Artifact
> {T}: Add {U}. When you spend this mana to cast a Dragon creature spell, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P119b** — for `artifacts` the engine would bring:
**Strandwalker** {5} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +2/+4 and has reach.
> Equip {4}

---

### C120
**Nita, Forum Conciliator** {1}{W}{B} — Legendary Creature — Human Advisor 2/3
> Whenever you cast a spell you don't own, put a +1/+1 counter on each creature you control.
> {2}, Sacrifice another creature: Exile target instant or sorcery card from an opponent's graveyard. You may cast it this turn, and mana of any type can be spent to cast that spell. If that spell would be put into a graveyard, exile it instead. Activate only as a sorcery.

The engine says it looks for: `death-trigger`, `tokens`, `steal`

**P120a** — for `tokens` the engine would bring:
**Feast or Famine** {3}{B} — Instant
> Choose one —
> • Create a 2/2 black Zombie creature token.
> • Destroy target nonartifact, nonblack creature. It can't be regenerated.

**P120b** — for `tokens` the engine would bring:
**Teeming Dragonstorm** {3}{W} — Enchantment
> When this enchantment enters, create two 2/2 white Soldier creature tokens.
> When a Dragon you control enters, return this enchantment to its owner's hand.

**P120c** — for `steal` the engine would bring:
**Merieke Ri Berit** {W}{U}{B} — Legendary Creature — Human 1/1
> Merieke Ri Berit doesn't untap during your untap step.
> {T}: Gain control of target creature for as long as you control Merieke Ri Berit. When Merieke Ri Berit leaves the battlefield or becomes untapped, destroy that creature. It can't be regenerated.

**P120d** — for `steal` the engine would bring:
**In Thrall to the Pit** {3}{R} — Sorcery
> Kicker {2}{B} (You may pay an additional {2}{B} as you cast this spell.)
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. If this spell was kicked, sacrifice that creature at the beginning of the next end step.

**P120e** — for `death-trigger` the engine would bring:
**Sultai Emissary** {1}{B} — Creature — Zombie Warrior 1/1
> When this creature dies, manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

**P120f** — for `death-trigger` the engine would bring:
**Sightless Ghoul** {3}{B} — Creature — Zombie Soldier 2/2
> This creature can't block.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)
