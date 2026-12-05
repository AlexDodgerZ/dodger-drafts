# Pairing audit cycle-007, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-007/A3.txt.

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
**Doc Samson, Super Psychiatrist** {4}{G} — Legendary Creature — Gamma Doctor Hero 3/6
> If you would put one or more counters on a permanent you control, put that many plus one of each of those kinds of counters on that permanent instead.
> {T}: Add X mana of any one color, where X is Doc Samson's power.

The engine says it looks for: `counters`, `proliferate`

**P001a** — for `proliferate` the engine would bring:
**Contagion Clasp** {2} — Artifact
> When this artifact enters, put a -1/-1 counter on target creature.
> {4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P001b** — for `proliferate` the engine would bring:
**Carnivorous Canopy** {2}{G} — Sorcery
> Destroy target artifact, enchantment, or creature with flying. If that permanent's mana value was 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P001c** — for `counters` the engine would bring:
**Arcbound Stinger** {2} — Artifact Creature — Insect 0/0
> Flying
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P001d** — for `counters` the engine would bring:
**Mild-Mannered Librarian** {G} — Creature — Human 1/1
> {3}{G}: This creature becomes a Werewolf. Put two +1/+1 counters on it and you draw a card. Activate only once.

---

### C002
**Angelic Cub** {1}{W} — Creature — Cat Angel 1/1
> Whenever this creature becomes the target of a spell or ability for the first time each turn, put a +1/+1 counter on it.
> As long as this creature has three or more +1/+1 counters on it, it has flying.

The engine says it looks for: `heroic`

**P002a** — for `heroic` the engine would bring:
**Closing Statement** {3}{W}{B} — Instant
> This spell costs {2} less to cast during your end step.
> Destroy target creature or planeswalker you don't control. Put a +1/+1 counter on up to one target creature you control.

**P002b** — for `heroic` the engine would bring:
**Academic Ascent** {1}{W} — Instant
> Target creature gets +2/+2 and gains flying until end of turn.
> Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

---

### C003
**Marketwatch Phantom** {1}{W} — Creature — Spirit Detective 2/2
> Whenever another creature you control with power 2 or less enters, this creature gains flying until end of turn.

The engine says it looks for: `has:creature+pow<=2`

**P003a** — for `has:creature+pow<=2` the engine would bring:
**Saradoc, Master of Buckland** {3}{W} — Legendary Creature — Halfling Citizen 2/4
> Whenever Saradoc or another nontoken creature you control with power 2 or less enters, create a 1/1 white Halfling creature token.
> Tap two other untapped Halflings you control: Saradoc gets +2/+0 and gains lifelink until end of turn.

**P003b** — for `has:creature+pow<=2` the engine would bring:
**Teroh's Vanguard** {3}{W} — Creature — Human Nomad 2/3
> Flash
> Threshold — As long as there are seven or more cards in your graveyard, this creature has "When this creature enters, creatures you control gain protection from black until end of turn."

---

### C004
**Fire Nation Occupation** {2}{B} — Enchantment
> When this enchantment enters, create a 2/2 red Soldier creature token with firebending 1. (Whenever it attacks, add {R}. This mana lasts until end of combat.)
> Whenever you cast a spell during an opponent's turn, create a 2/2 red Soldier creature token with firebending 1.

The engine says it looks for: `spells`, `flash`

**P004a** — for `flash` the engine would bring:
**Perplex** {1}{U}{B} — Instant
> Counter target spell unless its controller discards their hand.
> Transmute {1}{U}{B} ({1}{U}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

**P004b** — for `flash` the engine would bring:
**Toxic Stench** {1}{B} — Instant
> Target nonblack creature gets -1/-1 until end of turn.
> Threshold — If there are seven or more cards in your graveyard, instead destroy that creature. It can't be regenerated.

**P004c** — for `spells` the engine would bring:
**Unmake the Graves** {4}{B} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Return up to two target creature cards from your graveyard to your hand.

**P004d** — for `spells` the engine would bring:
**Fanatical Offering** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Draw two cards and create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

---

### C005
**Dack Fayden** {1}{U}{R} — Legendary Planeswalker — Dack
> +1: Target player draws two cards, then discards two cards.
> −2: Gain control of target artifact.
> −6: You get an emblem with "Whenever you cast a spell that targets one or more permanents, gain control of those permanents."

The engine says it looks for: `graveyard-ability`

**P005a** — for `graveyard-ability` the engine would bring:
**Strangling Soot** {2}{B} — Instant
> Destroy target creature with toughness 3 or less.
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P005b** — for `graveyard-ability` the engine would bring:
**Oona's Grace** {2}{U} — Instant
> Target player draws a card.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

---

### C006
**Lita, Little Orphan Amphibian** {1}{W} — Legendary Creature — Mutant Ninja Turtle 2/1
> Alliance — Whenever another creature you control enters, choose one that hasn't been chosen this turn.
> • Put a +1/+1 counter on Lita.
> • Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> • Scry 1.

The engine says it looks for: `etb`, `tokens`

**P006a** — for `etb` the engine would bring:
**Courier Griffin** {3}{W} — Creature — Griffin 2/3
> Flying
> When this creature enters, you gain 2 life.

**P006b** — for `etb` the engine would bring:
**Monk Idealist** {2}{W} — Creature — Human Monk Cleric 2/2
> When this creature enters, return target enchantment card from your graveyard to your hand.

**P006c** — for `tokens` the engine would bring:
**Grand Entryway // Elegant Rotunda** {1}{W} // {2}{W} — Enchantment — Room // Enchantment — Room
> When you unlock this door, create a 1/1 white Glimmer enchantment creature token.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, put a +1/+1 counter on each of up to two target creatures.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P006d** — for `tokens` the engine would bring:
**Keldon Strike Team** {2}{R} — Creature — Human Warrior 3/1
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> When this creature enters, if it was kicked, create two 1/1 white Soldier creature tokens.
> As long as this creature entered this turn, creatures you control have haste.

---

### C007
**Kozilek's Sentinel** {1}{R} — Creature — Eldrazi Drone 1/4
> Devoid (This card has no color.)
> Whenever you cast a colorless spell, this creature gets +1/+0 until end of turn.

The engine says it looks for: `colorless`, `artifacts`

**P007a** — for `colorless` the engine would bring:
**Bear Trap** {1} — Artifact
> Flash
> {3}, {T}, Sacrifice this artifact: It deals 3 damage to target creature.

**P007b** — for `colorless` the engine would bring:
**Bladed Bracers** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> As long as equipped creature is a Human or an Angel, it has vigilance.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P007c** — for `artifacts` the engine would bring:
**Idol of Oblivion** {2} — Artifact
> {T}: Draw a card. Activate only if you created a token this turn.
> {8}, {T}, Sacrifice this artifact: Create a 10/10 colorless Eldrazi creature token.

**P007d** — for `artifacts` the engine would bring:
**Bottle Gnomes** {3} — Artifact Creature — Gnome 1/3
> Sacrifice this creature: You gain 3 life.

---

### C008
**Kheru Bloodsucker** {2}{B} — Creature — Vampire 2/2
> Whenever a creature you control with toughness 4 or greater dies, each opponent loses 2 life and you gain 2 life.
> {2}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature.

The engine says it looks for: `death-trigger`, `tokens`, `high-toughness`

**P008a** — for `high-toughness` the engine would bring:
**Trazyn the Infinite** {4}{B}{B} — Legendary Artifact Creature — Necron 4/6
> Deathtouch
> Prismatic Gallery — As long as Trazyn is on the battlefield, it has all activated abilities of all artifact cards in your graveyard.

**P008b** — for `high-toughness` the engine would bring:
**Indulging Patrician** {1}{W}{B} — Creature — Vampire Noble 1/4
> Flying
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> At the beginning of your end step, if you gained 3 or more life this turn, each opponent loses 3 life.

**P008c** — for `tokens` the engine would bring:
**Call the Bloodline** {1}{B} — Enchantment
> {1}, Discard a card: Create a 1/1 black Vampire Knight creature token with lifelink. Activate only once each turn.

**P008d** — for `tokens` the engine would bring:
**The Bloodsky Massacre** {1}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create a 2/3 red Demon Berserker creature token with menace.
> II — Whenever a Berserker attacks this turn, you draw a card and you lose 1 life.
> III — Add {R} for each Berserker you control. Until end of turn, you don't lose this mana as steps and phases end.

**P008e** — for `death-trigger` the engine would bring:
**Offalsnout** {2}{B} — Creature — Elemental 2/2
> Flash
> When this creature leaves the battlefield, exile target card from a graveyard.
> Evoke {B} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

**P008f** — for `death-trigger` the engine would bring:
**Papercraft Decoy** {2} — Artifact Creature — Frog 2/1
> When this creature leaves the battlefield, you may pay {2}. If you do, draw a card.

---

### C009
**Urza's Sylex** {3} — Legendary Artifact
> {2}{W}{W}, {T}, Exile Urza's Sylex: Each player chooses six lands they control. Destroy all other permanents. Activate only as a sorcery.
> When Urza's Sylex is put into exile from the battlefield, you may pay {2}. If you do, search your library for a planeswalker card, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `planeswalkers`

**P009a** — for `planeswalkers` the engine would bring:
**Nahiri, Storm of Stone** {2}{R/W}{R/W} — Legendary Planeswalker — Nahiri
> During your turn, creatures you control have first strike and equip abilities you activate cost {1} less to activate.
> −X: Nahiri deals X damage to target tapped creature.

**P009b** — for `planeswalkers` the engine would bring:
**The Wanderer** {3}{W} — Legendary Planeswalker
> Prevent all noncombat damage that would be dealt to you and other permanents you control.
> −2: Exile target creature with power 4 or greater.

---

### C010
**The Beast, Deathless Prince** {2}{B}{R} — Legendary Creature — Demon 6/6
> When you cast this spell, gain control of target creature until end of turn. Untap it. It gains menace and haste until end of turn.
> The Beast enters tapped with six stun counters on it. (If it would become untapped, remove a stun counter from it instead.)
> Whenever a creature deals combat damage to its owner, untap The Beast and draw a card.

The engine says it looks for: `sac-outlet`, `saboteur`

**P010a** — for `saboteur` the engine would bring:
**Bloodmad Vampire** {2}{R} — Creature — Vampire Berserker 4/1
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
> Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P010b** — for `saboteur` the engine would bring:
**Relic Robber** {2}{R} — Creature — Goblin Rogue 2/2
> Haste
> Whenever this creature deals combat damage to a player, that player creates a 0/1 colorless Goblin Construct artifact creature token with "This token can't block" and "At the beginning of your upkeep, this token deals 1 damage to you."

**P010c** — for `sac-outlet` the engine would bring:
**Ahriman** {2}{B} — Creature — Eye Horror 2/2
> Flying, deathtouch
> {3}, Sacrifice another creature or artifact: Draw a card.

**P010d** — for `sac-outlet` the engine would bring:
**Lash of the Balrog** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or pay {4}.
> Destroy target creature.

---

### C011
**Return the Past** {4}{R}{R} — Enchantment
> During your turn, each instant and sorcery card in your graveyard has flashback. Its flashback cost is equal to its mana cost.

The engine says it looks for: `graveyard`, `spells`, `discard`, `mill`

**P011a** — for `discard` the engine would bring:
**Flowstone Channeler** {2}{R} — Creature — Human Spellshaper 2/2
> {1}{R}, {T}, Discard a card: Target creature gets +1/-1 and gains haste until end of turn.

**P011b** — for `discard` the engine would bring:
**Viashino Lashclaw** {1}{R} — Creature — Lizard Warrior 2/2
> {T}, Discard a card: Creatures you control gain haste until end of turn.

**P011c** — for `graveyard` the engine would bring:
**Hallway Heckler // Vicious Verse** {2}{R} // {B/R} — Creature — Elemental Sorcerer // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}, Discard a card: Draw a card. // Vicious Verse deals 1 damage to target opponent.

**P011d** — for `graveyard` the engine would bring:
**Contract Hero** {2}{R} — Creature — Human Mercenary Hero 2/3
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, this creature gets +2/+0 until end of turn.

**P011e** — for `mill` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

**P011f** — for `mill` the engine would bring:
**Random Encounter** {4}{R}{R} — Sorcery
> Shuffle your library, then mill four cards. Put each creature card milled this way onto the battlefield. They gain haste. At the beginning of the next end step, return those creatures to their owner's hand.
> Flashback {6}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C012
**Razing Snidd** {4}{B}{R} — Creature — Beast 3/3
> When this creature enters, return a black or red creature you control to its owner's hand.
> When this creature enters, each player sacrifices a land of their choice.

The engine says it looks for: `etb`

**P012a** — for `etb` the engine would bring:
**Munitions Expert** {B}{R} — Creature — Goblin 1/1
> Flash
> When this creature enters, you may have it deal damage to target creature or planeswalker equal to the number of Goblins you control.

**P012b** — for `etb` the engine would bring:
**Plasmancer** {2}{B}{B} — Artifact Creature — Necron Wizard 3/3
> Flying
> Dynastic Advisor — When this creature enters, search your library for a basic Swamp card, reveal it, put it into your hand, then shuffle.

---

### C013
**Sift Through Sands** {1}{U}{U} — Instant — Arcane
> Draw two cards, then discard a card.
> If you've cast a spell named Peer Through Depths and a spell named Reach Through Mists this turn, you may search your library for a card named The Unspeakable, put it onto the battlefield, then shuffle.

The engine says it looks for: `card:Peer_Through_Depths`, `card:Reach_Through_Mists`, `card:The_Unspeakable`, `graveyard-ability`

**P013a** — for `card:Peer_Through_Depths` the engine would bring:
**Peer Through Depths** {1}{U} — Instant — Arcane
> Look at the top five cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

**P013c** — for `card:Reach_Through_Mists` the engine would bring:
**Reach Through Mists** {U} — Instant — Arcane
> Draw a card.

**P013e** — for `card:The_Unspeakable` the engine would bring:
**The Unspeakable** {6}{U}{U}{U} — Legendary Creature — Spirit 6/7
> Flying, trample
> Whenever The Unspeakable deals combat damage to a player, you may return target Arcane card from your graveyard to your hand.

---

### C014
**Tunnel Tipster** {1}{G} — Creature — Mole Scout 1/1
> At the beginning of your end step, if a face-down creature entered the battlefield under your control this turn, put a +1/+1 counter on this creature.
> {T}: Add {G}.

The engine says it looks for: `morph`

**P014a** — for `morph` the engine would bring:
**Break Down the Door** {2}{G} — Instant
> Choose one —
> • Exile target artifact.
> • Exile target enchantment.
> • Manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

**P014b** — for `morph` the engine would bring:
**Ainok Survivalist** {1}{G} — Creature — Dog Shaman 2/1
> Megamorph {1}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
> When this creature is turned face up, destroy target artifact or enchantment an opponent controls.

---

### C015
**Templar Knight** {1}{W} — Creature — Human Knight 3/1
> Vigilance
> {W}, Tap five untapped attacking creatures you control named Templar Knight: Search your library for a legendary artifact card, put it onto the battlefield, then shuffle.
> A deck can have any number of cards named Templar Knight.

The engine says it looks for: `card:Templar_Knight`

(no card in the pool supplies `card:Templar_Knight`)

---

### C016
**Kardur's Vicious Return** {2}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You may sacrifice a creature. When you do, this Saga deals 3 damage to any target.
> II — Each player discards a card.
> III — Return target creature card from your graveyard to the battlefield. Put a +1/+1 counter on it. It gains haste until your next turn.

The engine says it looks for: `graveyard`, `tokens`, `discard`, `mill`

**P016a** — for `tokens` the engine would bring:
**Nath of the Gilt-Leaf** {3}{B}{G} — Legendary Creature — Elf Warrior 4/4
> At the beginning of your upkeep, you may have target opponent discard a card at random.
> Whenever an opponent discards a card, you may create a 1/1 green Elf Warrior creature token.

**P016b** — for `tokens` the engine would bring:
**Twisted Sewer-Witch** {3}{B}{B} — Creature — Human Warlock 3/4
> When this creature enters, create a 1/1 black Rat creature token with "This creature can't block." Then for each Rat you control, create a Wicked Role token attached to that Rat. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1. When this token is put into a graveyard, each opponent loses 1 life.)

**P016c** — for `mill` the engine would bring:
**Carrion Grub** {3}{B} — Creature — Insect 0/5
> This creature gets +X/+0, where X is the greatest power among creature cards in your graveyard.
> When this creature enters, mill four cards. (Put the top four cards of your library into your graveyard.)

**P016d** — for `mill` the engine would bring:
**Morgue Thrull** {2}{B} — Creature — Thrull 2/2
> Sacrifice this creature: Mill three cards.

**P016e** — for `graveyard` the engine would bring:
**Runehorn Hellkite** {5}{R} — Creature — Dragon 5/5
> Flying
> {5}{R}, Exile this card from your graveyard: Each player discards their hand, then draws seven cards.

**P016f** — for `graveyard` the engine would bring:
**Big Score** {3}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards and create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C017
**Septic Rats** {1}{B}{B} — Creature — Phyrexian Rat 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this creature attacks, if defending player is poisoned, it gets +1/+1 until end of turn.

The engine says it looks for: `poison`

**P017a** — for `poison` the engine would bring:
**Swamp Mosquito** {1}{B} — Creature — Insect 0/1
> Flying
> Whenever this creature attacks and isn't blocked, defending player gets a poison counter. (A player with ten or more poison counters loses the game.)

**P017b** — for `poison` the engine would bring:
**Scourge Servant** {4}{B} — Creature — Phyrexian Zombie 3/3
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

---

### C018
**Trigon of Infestation** {4} — Artifact
> This artifact enters with three charge counters on it.
> {G}{G}, {T}: Put a charge counter on this artifact.
> {2}, {T}, Remove a charge counter from this artifact: Create a 1/1 green Phyrexian Insect creature token with infect.

The engine says it looks for: `poison`, `proliferate`

**P018a** — for `proliferate` the engine would bring:
**Pollenbright Druid** {1}{G} — Creature — Elf Druid 1/1
> When this creature enters, choose one —
> • Put a +1/+1 counter on target creature.
> • Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P018b** — for `proliferate` the engine would bring:
**Bloom Hulk** {3}{G} — Creature — Plant Elemental 4/4
> When this creature enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P018c** — for `poison` the engine would bring:
**Mycosynth Fiend** {2}{G} — Creature — Phyrexian Horror 2/2
> This creature gets +1/+1 for each poison counter your opponents have.

**P018d** — for `poison` the engine would bring:
**Fynn, the Fangbearer** {1}{G} — Legendary Creature — Human Warrior 1/3
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Whenever a creature you control with deathtouch deals combat damage to a player, that player gets two poison counters. (A player with ten or more poison counters loses the game.)

---

### C019
**Centaur Veteran** {5}{G} — Creature — Centaur 3/3
> Trample
> {G}, Discard a card: Regenerate this creature.

The engine says it looks for: `graveyard-ability`

**P019a** — for `graveyard-ability` the engine would bring:
**Travel Preparations** {1}{G} — Sorcery
> Put a +1/+1 counter on each of up to two target creatures.
> Flashback {1}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P019b** — for `graveyard-ability` the engine would bring:
**Spider Spawning** {4}{G} — Sorcery
> Create a 1/2 green Spider creature token with reach for each creature card in your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C020
**Woebringer Demon** {3}{B}{B} — Creature — Demon 4/4
> Flying
> At the beginning of each player's upkeep, that player sacrifices a creature of their choice. If the player can't, sacrifice this creature.

The engine says it looks for: `sacrifice`, `death-trigger`

**P020a** — for `sacrifice` the engine would bring:
**Rabid Attack** {1}{B} — Instant
> Until end of turn, any number of target creatures you control each get +1/+0 and gain "When this creature dies, draw a card."

**P020b** — for `sacrifice` the engine would bring:
**Experimental Confectioner** {2}{B} — Creature — Human Peasant 2/3
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever you sacrifice a Food, create a 1/1 black Rat creature token with "This token can't block."

**P020c** — for `death-trigger` the engine would bring:
**Sandbender Scavengers** {W}{B} — Creature — Human Rogue 1/1
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.
> When this creature dies, you may exile it. When you do, return target creature card with mana value less than or equal to this creature's power from your graveyard to the battlefield.

**P020d** — for `death-trigger` the engine would bring:
**Debtors' Transport** {5}{B} — Creature — Thrull 5/3
> Afterlife 2 (When this creature dies, create two 1/1 white and black Spirit creature tokens with flying.)

---

### C121
**Killer Instinct** {4}{R}{G} — Enchantment
> At the beginning of your upkeep, reveal the top card of your library. If it's a creature card, put it onto the battlefield. That creature gains haste until end of turn. Sacrifice it at the beginning of the next end step.

The engine says it looks for: `etb`

**P121a** — for `etb` the engine would bring:
**Keldon Strike Team** {2}{R} — Creature — Human Warrior 3/1
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> When this creature enters, if it was kicked, create two 1/1 white Soldier creature tokens.
> As long as this creature entered this turn, creatures you control have haste.

**P121b** — for `etb` the engine would bring:
**Wistful Selkie** {G/U}{G/U}{G/U} — Creature — Merfolk Wizard 2/2
> When this creature enters, draw a card.

---

### C122
**Animate Dead** {1}{B} — Enchantment — Aura
> Enchant creature card in a graveyard
> When this Aura enters, if it's on the battlefield, it loses "enchant creature card in a graveyard" and gains "enchant creature put onto the battlefield with this Aura." Return enchanted creature card to the battlefield under your control and attach this Aura to it. When this Aura leaves the battlefield, that creature's controller sacrifices it.
> Enchanted creature gets -1/-0.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P122a** — for `discard` the engine would bring:
**Kang, Temporal Tyrant** {2}{U}{B} — Legendary Creature — Human Villain 3/4
> Whenever Kang attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you draw your second card each turn, each opponent loses 1 life and you gain 1 life.

**P122b** — for `discard` the engine would bring:
**Lethal Scheme** {2}{B}{B} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Destroy target creature or planeswalker. Each creature that convoked this spell connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P122c** — for `graveyard` the engine would bring:
**Hidden Horror** {1}{B}{B} — Creature — Horror 4/4
> When this creature enters, sacrifice it unless you discard a creature card.

**P122d** — for `graveyard` the engine would bring:
**Sinister Concoction** {B} — Enchantment
> {B}, Pay 1 life, Mill a card, Discard a card, Sacrifice this enchantment: Destroy target creature.

**P122e** — for `mill` the engine would bring:
**Mindwrack Harpy** {3}{B} — Enchantment Creature — Harpy 3/2
> Flying
> At the beginning of combat on your turn, each player mills three cards.

**P122f** — for `mill` the engine would bring:
**Cemetery Tampering** {2}{B} — Enchantment
> Hideaway 5 (When this enchantment enters, look at the top five cards of your library, exile one face down, then put the rest on the bottom in a random order.)
> At the beginning of your upkeep, you may mill three cards. Then if there are twenty or more cards in your graveyard, you may play the exiled card without paying its mana cost.

---

### C123
**Roalesk, Apex Hybrid** {2}{G}{G}{U} — Legendary Creature — Human Mutant 4/5
> Flying, trample
> When Roalesk enters, put two +1/+1 counters on another target creature you control.
> When Roalesk dies, proliferate, then proliferate again. (Choose any number of permanents and/or players, then give each another counter of each kind already there. Then do it again.)

The engine says it looks for: `sac-outlet`, `counters`

**P123a** — for `counters` the engine would bring:
**Neoform** {G}{U} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put that card onto the battlefield with an additional +1/+1 counter on it, then shuffle.

**P123b** — for `counters` the engine would bring:
**Draining Whelk** {4}{U}{U} — Creature — Illusion 1/1
> Flash
> Flying
> When this creature enters, counter target spell. Put X +1/+1 counters on this creature, where X is that spell's mana value.

**P123c** — for `sac-outlet` the engine would bring:
**Prossh, Skyraider of Kher** {3}{B}{R}{G} — Legendary Creature — Dragon 5/5
> When you cast this spell, create X 0/1 red Kobold creature tokens named Kobolds of Kher Keep, where X is the amount of mana spent to cast it.
> Flying
> Sacrifice another creature: Prossh gets +1/+0 until end of turn.

**P123d** — for `sac-outlet` the engine would bring:
**Jalira, Master Polymorphist** {3}{U} — Legendary Creature — Human Wizard 2/2
> {2}{U}, {T}, Sacrifice another creature: Reveal cards from the top of your library until you reveal a nonlegendary creature card. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

---

### C124
**Filth** {3}{B} — Creature — Incarnation 2/2
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> As long as this card is in your graveyard and you control a Swamp, creatures you control have swampwalk.

The engine says it looks for: `discard`, `mill`

**P124a** — for `mill` the engine would bring:
**Shinra Reinforcements** {2}{B} — Creature — Human Soldier 2/3
> When this creature enters, mill three cards and you gain 3 life. (To mill three cards, put the top three cards of your library into your graveyard.)

**P124b** — for `mill` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P124c** — for `discard` the engine would bring:
**Olivia's Dragoon** {1}{B} — Creature — Vampire Berserker 2/2
> Discard a card: This creature gains flying until end of turn.

**P124d** — for `discard` the engine would bring:
**Transcendent Archaic** {7} — Creature — Avatar 6/6
> Vigilance
> Converge — When this creature enters, you may draw X cards, where X is the number of colors of mana spent to cast this spell. If you draw one or more cards this way, discard two cards.

---

### C125
**Ashad, the Lone Cyberman** {1}{U}{B}{R} — Legendary Artifact Creature — Cyberman 3/3
> The first nonlegendary artifact spell you cast each turn has casualty 2. (As you cast it, you may sacrifice a creature with power 2 or greater. When you do, copy it. A copy of an artifact spell becomes a token.)
> Whenever you sacrifice another creature, put a +1/+1 counter on Ashad.

The engine says it looks for: `artifacts`, `tokens`, `sac-outlet`, `death-trigger`

**P125a** — for `artifacts` the engine would bring:
**Shifting Wall** {X} — Artifact Creature — Wall 0/0
> Defender (This creature can't attack.)
> This creature enters with X +1/+1 counters on it.

**P125b** — for `artifacts` the engine would bring:
**Frogmyr Enforcer** {7} — Artifact Creature — Frog Myr 4/4
> Prototype {3}{R} — 2/2 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)

**P125c** — for `tokens` the engine would bring:
**Cackling Counterpart** {1}{U}{U} — Instant
> Create a token that's a copy of target creature you control.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P125d** — for `tokens` the engine would bring:
**Mythos of Illuna** {2}{U}{U} — Sorcery
> Create a token that's a copy of target permanent. If {R}{G} was spent to cast this spell, instead create a token that's a copy of that permanent, except the token has "When this token enters, if it's a creature, it fights up to one target creature you don't control."

**P125e** — for `sac-outlet` the engine would bring:
**Orcish Bloodpainter** {2}{R} — Creature — Orc Shaman 2/1
> {T}, Sacrifice a creature: This creature deals 1 damage to any target.

**P125f** — for `sac-outlet` the engine would bring:
**Foundry Helix** {1}{R}{W} — Instant
> As an additional cost to cast this spell, sacrifice a permanent.
> Foundry Helix deals 4 damage to any target. If the sacrificed permanent was an artifact, you gain 4 life.

---

### C126
**Driven // Despair** {1}{G} // {1}{B} — Sorcery // Sorcery
> Until end of turn, creatures you control gain trample and "Whenever this creature deals combat damage to a player, draw a card." // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Until end of turn, creatures you control gain menace and "Whenever this creature deals combat damage to a player, that player discards a card."

The engine says it looks for: `discard`, `mill`, `saboteur`

**P126a** — for `discard` the engine would bring:
**Borderland Explorer** {1}{G} — Creature — Elf Scout 3/1
> When this creature enters, each player may discard a card. Each player who discarded a card this way may search their library for a basic land card, reveal it, put it into their hand, then shuffle.

**P126b** — for `discard` the engine would bring:
**Deepwood Drummer** {1}{G} — Creature — Human Spellshaper 1/1
> {G}, {T}, Discard a card: Target creature gets +2/+2 until end of turn.

**P126c** — for `saboteur` the engine would bring:
**Zuko, Seeking Honor** {2}{B/R} — Legendary Creature — Human Noble 2/2
> Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
> Whenever you cast a noncreature spell, Zuko gains first strike until end of turn.
> Whenever Zuko deals combat damage to a player, put a +1/+1 counter on him.

**P126d** — for `saboteur` the engine would bring:
**Otrimi, the Ever-Playful** {3}{B}{G}{U} — Legendary Creature — Nightmare Beast 6/6
> Mutate {1}{B}{G}{U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> Trample
> Whenever this creature deals combat damage to a player, return target creature card with mutate from your graveyard to your hand.

**P126e** — for `mill` the engine would bring:
**Crow of Dark Tidings** {2}{B} — Creature — Zombie Bird 2/1
> Flying
> When this creature enters or dies, mill two cards. (Put the top two cards of your library into your graveyard.)

**P126f** — for `mill` the engine would bring:
**Glowing One** {2}{G} — Creature — Zombie Mutant 2/2
> Deathtouch
> Whenever this creature deals combat damage to a player, they get four rad counters.
> Whenever a player mills a nonland card, you gain 1 life.

---

### C127
**Legolas, Master Archer** {1}{G}{G} — Legendary Creature — Elf Archer 1/4
> Reach
> Whenever you cast a spell that targets Legolas, put a +1/+1 counter on Legolas.
> Whenever you cast a spell that targets a creature you don't control, Legolas deals damage equal to its power to up to one target creature.

The engine says it looks for: `heroic`, `interaction`

**P127a** — for `heroic` the engine would bring:
**Grow Extra Arms** {1}{G} — Instant
> This spell costs {1} less to cast if it targets a Spider.
> Target creature gets +4/+4 until end of turn.

**P127b** — for `heroic` the engine would bring:
**Tail Swipe** {G} — Instant
> Choose target creature you control and target creature you don't control. If you cast this spell during your main phase, the creature you control gets +1/+1 until end of turn. Then those creatures fight each other. (Each deals damage equal to its power to the other.)

**P127c** — for `interaction` the engine would bring:
**Abrupt Decay** {B}{G} — Instant
> This spell can't be countered.
> Destroy target nonland permanent with mana value 3 or less.

**P127d** — for `interaction` the engine would bring:
**Molder** {X}{G} — Instant
> Destroy target artifact or enchantment with mana value X. It can't be regenerated. You gain X life.

---

### C128
**Bellowing Mauler** {4}{B} — Creature — Ogre Warrior 4/6
> At the beginning of your end step, each player loses 4 life unless they sacrifice a nontoken creature of their choice.

The engine says it looks for: `tokens`, `death-trigger`

**P128a** — for `tokens` the engine would bring:
**Whirlermaker** {3} — Artifact
> {4}, {T}: Create a 1/1 colorless Thopter artifact creature token with flying.

**P128b** — for `tokens` the engine would bring:
**Agents of HYDRA** {1}{B} — Creature — Human Spy Villain 1/1
> When this creature dies, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

**P128c** — for `death-trigger` the engine would bring:
**Golgari Thug** {1}{B} — Creature — Human Warrior 1/1
> When this creature dies, put target creature card from your graveyard on top of your library.
> Dredge 4 (If you would draw a card, you may mill four cards instead. If you do, return this card from your graveyard to your hand.)

**P128d** — for `death-trigger` the engine would bring:
**Rendclaw Trow** {2}{B/G} — Creature — Troll 2/2
> Wither (This deals damage to creatures in the form of -1/-1 counters.)
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

---

### C129
**Doombot Harbinger** {2}{B} — Artifact Creature — Robot Villain 2/1
> Flying
> When this creature enters, you may mill four cards. (You may put the top four cards of your library into your graveyard.)
> When this creature dies, you may exile this card. When you do, return target creature card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `sac-outlet`, `graveyard-ability`

**P129a** — for `sac-outlet` the engine would bring:
**Compleated Huntmaster** {2}{B} — Creature — Phyrexian Elf Warrior 2/3
> {1}, {T}, Sacrifice another creature or artifact: Incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

**P129b** — for `sac-outlet` the engine would bring:
**The Golden Throne** {4} — Legendary Artifact
> Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
> A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

**P129c** — for `graveyard` the engine would bring:
**Nezumi Freewheeler // Hideous Fleshwheeler** {3}{B} — Creature — Rat Samurai // Creature — Phyrexian Rat 3/3
> Menace
> When this creature enters, each player mills three cards. (To mill three cards, a player puts the top three cards of their library into their graveyard.)
> {5}{W/P}: Transform this creature. Activate only as a sorcery. ({W/P} can be paid with either {W} or 2 life.) // Menace (This creature can't be blocked except by two or more creatures.)
> When this creature transforms into Hideous Fleshwheeler, put target permanent card with mana value 2 or less from a graveyard onto the battlefield under your control.

**P129d** — for `graveyard` the engine would bring:
**Sonic Shrieker** {2}{R}{W}{B} — Creature — Dragon 4/4
> Flying
> When this creature enters, it deals 2 damage to any target and you gain 2 life. If a player is dealt damage this way, they discard a card.

**P129e** — for `graveyard-ability` the engine would bring:
**Anathemancer** {1}{B}{R} — Creature — Zombie Wizard 2/2
> When this creature enters, it deals damage to target player equal to the number of nonbasic lands that player controls.
> Unearth {5}{B}{R} ({5}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P129f** — for `graveyard-ability` the engine would bring:
**Nightmare Void** {3}{B} — Sorcery
> Target player reveals their hand. You choose a card from it. That player discards that card.
> Dredge 2 (If you would draw a card, you may mill two cards instead. If you do, return this card from your graveyard to your hand.)

---

### C130
**Vibranium Mining Mech** {4} — Artifact — Vehicle 6/6
> Trample
> Whenever this Vehicle enters or attacks, create a tapped Vibranium token. (It's an artifact with indestructible and "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
> {2}: This Vehicle gets +1/+0 until end of turn.
> Crew 2

The engine says it looks for: `artifacts`

**P130a** — for `artifacts` the engine would bring:
**Fugitive Droid** {U} — Artifact Creature — Robot Scientist 1/1
> This creature can't be blocked if an artifact entered the battlefield under your control this turn.
> {U}, Sacrifice this creature: Counter target spell that targets an artifact or creature you control.

**P130b** — for `artifacts` the engine would bring:
**Talisman of Creativity** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {U} or {R}. This artifact deals 1 damage to you.

---

### C131
**Improvised Arsenal** {1}{R} — Artifact — Equipment
> Equipped creature gets +1/+0 for each artifact you control.
> {4}{R}: Create a token that's a copy of this Equipment.
> Equip {R}

The engine says it looks for: `artifacts`

**P131a** — for `artifacts` the engine would bring:
**Iron Myr** {2} — Artifact Creature — Myr 1/1
> {T}: Add {R}.

**P131b** — for `artifacts` the engine would bring:
**Brass Squire** {3} — Artifact Creature — Myr 1/3
> {T}: Attach target Equipment you control to target creature you control.

---

### C132
**Davros, Dalek Creator** {1}{U}{B}{R} — Legendary Artifact Creature — Alien Scientist 3/4
> Menace
> At the beginning of your end step, create a 3/3 black Dalek artifact creature token with menace if an opponent lost 3 or more life this turn. Then each opponent who lost 3 or more life this turn faces a villainous choice — You draw a card, or that player discards a card.

The engine says it looks for: `speed`

**P132a** — for `speed` the engine would bring:
**Streaking Oilgorger** {4}{B} — Creature — Vampire 3/3
> Flying, haste
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — This creature has lifelink.

**P132b** — for `speed` the engine would bring:
**Burnout Bashtronaut** {R} — Creature — Goblin Warrior 1/1
> Menace
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {2}: This creature gets +1/+0 until end of turn.
> Max speed — This creature has double strike.

---

### C133
**Seer of the Last Tomorrow** {2}{U} — Creature — Snake Cleric 1/4
> {U}, {T}, Discard a card: Target player mills three cards.

The engine says it looks for: `graveyard-ability`

**P133a** — for `graveyard-ability` the engine would bring:
**Sneaky Snacker** {U}{B} — Creature — Faerie Rogue 2/1
> Flying
> When you draw your third card in a turn, return this card from your graveyard to the battlefield tapped.

**P133b** — for `graveyard-ability` the engine would bring:
**Marang River Prowler** {2}{U} — Creature — Human Rogue 2/1
> This creature can't block and can't be blocked.
> You may cast this card from your graveyard as long as you control a black or green permanent.

---

### C134
**Leori, Sparktouched Hunter** {U}{R}{W} — Legendary Creature — Elemental Cat 3/3
> Flying, vigilance
> Whenever Leori deals combat damage to a player, choose a planeswalker type. Until end of turn, whenever you activate an ability of a planeswalker of that type, copy that ability. You may choose new targets for the copies.

The engine says it looks for: `planeswalkers`

**P134a** — for `planeswalkers` the engine would bring:
**Jace, Cunning Castaway** {1}{U}{U} — Legendary Planeswalker — Jace
> +1: Whenever one or more creatures you control deal combat damage to a player this turn, draw a card, then discard a card.
> −2: Create a 2/2 blue Illusion creature token with "When this token becomes the target of a spell, sacrifice it."
> −5: Create two tokens that are copies of Jace, except they're not legendary.

**P134b** — for `planeswalkers` the engine would bring:
**Chandra, Pyromaster** {2}{R}{R} — Legendary Planeswalker — Chandra
> +1: Chandra deals 1 damage to target player or planeswalker and 1 damage to up to one target creature that player or that planeswalker's controller controls. That creature can't block this turn.
> 0: Exile the top card of your library. You may play it this turn.
> −7: Exile the top ten cards of your library. Choose an instant or sorcery card exiled this way and copy it three times. You may cast the copies without paying their mana costs.

---

### C135
**Temur Sabertooth** {2}{G}{G} — Creature — Cat 4/3
> {1}{G}: You may return another creature you control to its owner's hand. If you do, this creature gains indestructible until end of turn.

The engine says it looks for: `etb`

**P135a** — for `etb` the engine would bring:
**Murasa Sproutling** {2}{G} — Creature — Plant Elemental 3/3
> Kicker {1}{G} (You may pay an additional {1}{G} as you cast this spell.)
> When this creature enters, if it was kicked, return target card with a kicker ability from your graveyard to your hand.

**P135b** — for `etb` the engine would bring:
**Soulblade Renewer** {4}{G} — Creature — Elf Warrior 2/2
> Partner with Soulblade Corrupter (When this creature enters, target player may put Soulblade Corrupter into their hand from their library, then shuffle.)
> When this creature enters, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

---

### C136
**Sulu, Heroic Helmsman** {1}{W} — Legendary Creature — Human Pilot 2/2
> Sulu stations Spacecraft and crews Vehicles as though his power were tripled.

The engine says it looks for: `vehicles`

**P136a** — for `vehicles` the engine would bring:
**Prodigy's Prototype** {1}{W}{U} — Artifact — Vehicle 3/4
> Whenever one or more Vehicles you control attack, create a 1/1 colorless Pilot creature token with "This token crews Vehicles as though its power were 2 greater."
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P136b** — for `vehicles` the engine would bring:
**Guidelight Pathmaker** {4}{W}{U} — Artifact — Vehicle 6/5
> Vigilance
> When this Vehicle enters, you may search your library for an artifact card and reveal it. Put it onto the battlefield if its mana value is 2 or less. Otherwise, put it into your hand. If you search your library this way, shuffle.
> Crew 2

---

### C137
**Desecrated Tomb** {3} — Artifact
> Whenever one or more creature cards leave your graveyard, create a 1/1 black Bat creature token with flying.

The engine says it looks for: `graveyard`, `reanimation`, `graveyard-ability`, `mill`

**P137a** — for `reanimation` the engine would bring:
**Unbreakable Bond** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield with a lifelink counter on it.

**P137b** — for `reanimation` the engine would bring:
**Diregraf Rebirth** {3}{B}{G} — Sorcery
> This spell costs {1} less to cast for each creature that died this turn.
> Return target creature card from your graveyard to the battlefield.
> Flashback {5}{B}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P137c** — for `graveyard` the engine would bring:
**Trystan, Callous Cultivator // Trystan, Penitent Culler** {2}{G} — Legendary Creature — Elf Druid // Legendary Creature — Elf Warlock 3/4
> Deathtouch
> Whenever this creature enters or transforms into Trystan, Callous Cultivator, mill three cards. Then if there is an Elf card in your graveyard, you gain 2 life.
> At the beginning of your first main phase, you may pay {B}. If you do, transform Trystan. // Deathtouch
> Whenever this creature transforms into Trystan, Penitent Culler, mill three cards, then you may exile an Elf card from your graveyard. If you do, each opponent loses 2 life.
> At the beginning of your first main phase, you may pay {G}. If you do, transform Trystan.

**P137d** — for `graveyard` the engine would bring:
**Wretched Doll** {1}{B} — Artifact Creature — Toy 3/1
> {B}, {T}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

**P137e** — for `graveyard-ability` the engine would bring:
**Dematerialize** {3}{U} — Sorcery
> Return target permanent to its owner's hand.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P137f** — for `graveyard-ability` the engine would bring:
**Timeless Witness** {2}{G}{G} — Creature — Human Shaman 2/1
> When this creature enters, return target card from your graveyard to your hand.
> Eternalize {5}{G}{G} ({5}{G}{G}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Shaman with no mana cost. Eternalize only as a sorcery.)

---

### C138
**Mystic Visionary** {1}{W} — Creature — Human Nomad Mystic 2/1
> Threshold — This creature has flying as long as there are seven or more cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P138a** — for `graveyard` the engine would bring:
**Wondrous Crucible** {7} — Artifact
> Permanents you control have ward {2}.
> At the beginning of your end step, mill two cards, then exile a nonland card at random from your graveyard. Copy it. You may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

**P138b** — for `graveyard` the engine would bring:
**Wurmwall Sweeper** {2} — Artifact — Spacecraft 2/2
> When this Spacecraft enters, surveil 2.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.)
> 4+ | Flying

**P138c** — for `discard` the engine would bring:
**Ceremonial Knife** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature deals combat damage, create a Blood token." (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P138d** — for `discard` the engine would bring:
**Thraben Standard Bearer** {W} — Creature — Human Soldier 1/1
> {1}{W}, {T}, Discard a card: Create a 1/1 white Human Soldier creature token.

**P138e** — for `mill` the engine would bring:
**Airlift Chaplain** {2}{W} — Creature — Human Cleric 1/1
> Flying
> When this creature enters, mill three cards. You may put a Plains card or a creature card with mana value 3 or less from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P138f** — for `mill` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

---

### C139
**Exuberant Wolfbear** {3}{G} — Creature — Wolf Bear 4/4
> Whenever this creature attacks, you may have the base power and toughness of target Human you control become equal to this creature's power and toughness until end of turn.

The engine says it looks for: `tribe-human`

**P139a** — for `tribe-human` the engine would bring:
**Thornscape Apprentice** {G} — Creature — Human Wizard 1/1
> {R}, {T}: Target creature gains first strike until end of turn.
> {W}, {T}: Tap target creature.

**P139b** — for `tribe-human` the engine would bring:
**Juniper Order Rootweaver** {1}{W} — Creature — Human Druid 2/2
> Kicker {G} (You may pay an additional {G} as you cast this spell.)
> When this creature enters, if it was kicked, put a +1/+1 counter on target creature you control.

---

### C140
**Teferi, Who Slows the Sunset** {2}{W}{U} — Legendary Planeswalker — Teferi
> +1: Choose up to one target artifact, up to one target creature, and up to one target land. Untap the chosen permanents you control. Tap the chosen permanents you don't control. You gain 2 life.
> −2: Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.
> −7: You get an emblem with "Untap all permanents you control during each opponent's untap step" and "You draw a card during each opponent's draw step."

The engine says it looks for: `tap-ability`

**P140a** — for `tap-ability` the engine would bring:
**Goldberry, River-Daughter** {1}{U} — Legendary Creature — Nymph 1/3
> {T}: Move a counter of each kind not on Goldberry from another target permanent you control onto Goldberry.
> {U}, {T}: Move one or more counters from Goldberry onto another target permanent you control. If you do, draw a card.

**P140b** — for `tap-ability` the engine would bring:
**Crashing Drawbridge** {2} — Artifact Creature — Wall 0/4
> Defender
> {T}: Creatures you control gain haste until end of turn.

---

### C141
**Way of the Cryomancer** {2}{U} — Legendary Enchantment
> When Way of the Cryomancer enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Planeswalkers you control have "[−3]: When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy."

The engine says it looks for: `spells`, `planeswalkers`

**P141a** — for `planeswalkers` the engine would bring:
**Kiora, Behemoth Beckoner** {2}{G/U} — Legendary Planeswalker — Kiora
> Whenever a creature you control with power 4 or greater enters, draw a card.
> −1: Untap target permanent.

**P141b** — for `planeswalkers` the engine would bring:
**Saheeli, Sublime Artificer** {1}{U/R}{U/R} — Legendary Planeswalker — Saheeli
> Whenever you cast a noncreature spell, create a 1/1 colorless Servo artifact creature token.
> −2: Target artifact you control becomes a copy of another target artifact or creature you control until end of turn, except it's an artifact in addition to its other types.

**P141c** — for `spells` the engine would bring:
**Stolen Goods** {3}{U} — Sorcery
> Target opponent exiles cards from the top of their library until they exile a nonland card. Until end of turn, you may cast that card without paying its mana cost.

**P141d** — for `spells` the engine would bring:
**Scatter Arc** {3}{U} — Instant
> Counter target noncreature spell.
> Draw a card.

---

### C142
**Star Pupil** {W} — Creature — Human Wizard 0/0
> This creature enters with a +1/+1 counter on it.
> When this creature dies, put its counters on target creature you control.

The engine says it looks for: `counters`, `sac-outlet`

**P142a** — for `sac-outlet` the engine would bring:
**Relic Vial** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.
> As long as you control a Cleric, this artifact has "Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life."

**P142b** — for `sac-outlet` the engine would bring:
**Hidden Stockpile** {W}{B} — Enchantment
> Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
> {1}, Sacrifice a creature: Scry 1.

**P142c** — for `counters` the engine would bring:
**Swallow Whole** {W} — Sorcery
> As an additional cost to cast this spell, tap an untapped creature you control.
> Exile target tapped creature. Put a +1/+1 counter on the creature tapped to pay this spell's additional cost.

**P142d** — for `counters` the engine would bring:
**Sheer Drop** {2}{W} — Sorcery
> Destroy target tapped creature.
> Awaken 3—{5}{W} (If you cast this spell for {5}{W}, also put three +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

---

### C143
**Serum-Core Chimera** {2}{U}{R} — Creature — Phyrexian Chimera 2/4
> Flying
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> Remove three oil counters from this creature: Draw a card. Then you may discard a nonland card. When you discard a card this way, this creature deals 3 damage to target creature or planeswalker. Activate only as a sorcery.

The engine says it looks for: `spells`

**P143a** — for `spells` the engine would bring:
**Saw It Coming** {1}{U}{U} — Instant
> Counter target spell.
> Foretell {1}{U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

**P143b** — for `spells` the engine would bring:
**Jace's Ingenuity** {3}{U}{U} — Instant
> Draw three cards.

---

### C144
**Flourishing Fox** {W} — Creature — Fox 1/1
> Whenever you cycle another card, put a +1/+1 counter on this creature.
> Cycling {1} ({1}, Discard this card: Draw a card.)

The engine says it looks for: `cycling`

**P144a** — for `cycling` the engine would bring:
**Borough Backup** {4}{W} — Sorcery
> Create two 3/2 white Hero creature tokens with vigilance.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P144b** — for `cycling` the engine would bring:
**Glassdust Hulk** {3}{W}{U} — Artifact Creature — Golem 3/4
> Whenever another artifact you control enters, this creature gets +1/+1 until end of turn and can't be blocked this turn.
> Cycling {W/U} ({W/U}, Discard this card: Draw a card.)

---

### C145
**Assaultron Dominator** {1}{R} — Artifact Creature — Robot 2/2
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever an artifact creature you control attacks, you may pay {E}. If you do, put your choice of a +1/+1, first strike, or trample counter on that creature.

The engine says it looks for: `has:artifact+creature`, `energy`

**P145a** — for `energy` the engine would bring:
**Electrosiphon** {U}{U}{R} — Instant
> Counter target spell. You get an amount of {E} (energy counters) equal to its mana value.

**P145b** — for `energy` the engine would bring:
**Aether Chaser** {1}{R} — Creature — Human Artificer 2/1
> First strike
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

**P145c** — for `has:artifact+creature` the engine would bring:
**Kavaron Turbodrone** {2}{R} — Artifact Creature — Robot Scout 2/3
> {T}: Target creature you control gets +1/+1 and gains haste until end of turn. Activate only as a sorcery.

**P145d** — for `has:artifact+creature` the engine would bring:
**Crossroads Candleguide** {4} — Artifact Creature — Scarecrow 3/4
> When this creature enters, exile up to one target card from a graveyard.
> {2}: Add one mana of any color.

---

### C146
**Latchkey Faerie** {3}{U} — Creature — Faerie Rogue 3/1
> Flying
> Prowl {2}{U} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Faerie or Rogue.)
> When this creature enters, if its prowl cost was paid, draw a card.

The engine says it looks for: `tribe-faerie|rogue`, `tribe-faerie`, `tribe-rogue`

**P146a** — for `tribe-faerie|rogue` the engine would bring:
**Sprite Dragon** {U}{R} — Creature — Faerie Dragon 1/1
> Flying, haste
> Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

**P146b** — for `tribe-faerie|rogue` the engine would bring:
**Metropolis Sprite** {1}{U} — Creature — Faerie Rogue 1/2
> Flying
> {U}: This creature gets +1/-1 until end of turn.

**P146c** — for `tribe-rogue` the engine would bring:
**Merfolk Observer** {1}{U} — Creature — Merfolk Rogue 2/1
> When this creature enters, look at the top card of target player's library.

**P146d** — for `tribe-rogue` the engine would bring:
**Nightwhorl Hermit** {2}{U} — Creature — Rat Rogue 1/4
> Vigilance
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+0 and can't be blocked.

**P146e** — for `tribe-faerie` the engine would bring:
**Pestermite** {2}{U} — Creature — Faerie Rogue 2/1
> Flash
> Flying
> When this creature enters, you may tap or untap target permanent.

**P146f** — for `tribe-faerie` the engine would bring:
**Animating Faerie // Bring to Life** {2}{U} // {2}{U} — Creature — Faerie // Sorcery — Adventure 2/2
> Flying // Target noncreature artifact you control becomes a 0/0 artifact creature. Put four +1/+1 counters on it.

---

### C147
**Spireside Infiltrator** {2}{R} — Creature — Human Rogue 3/2
> Whenever this creature becomes tapped, it deals 1 damage to each opponent.

The engine says it looks for: `vehicles`

**P147a** — for `vehicles` the engine would bring:
**High-Speed Hoverbike** {2} — Artifact — Vehicle 2/2
> Flash
> Flying
> When this Vehicle enters, tap up to one target creature.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P147b** — for `vehicles` the engine would bring:
**Arcee, Sharpshooter // Arcee, Acrobatic Coupe** {1}{R}{W} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle 2/2
> More Than Meets the Eye {R}{W} (You may cast this card converted for {R}{W}.)
> First strike
> {1}, Remove one or more +1/+1 counters from Arcee: It deals that much damage to target creature. Convert Arcee. // Living metal (During your turn, this Vehicle is also a creature.)
> Whenever you cast a spell that targets one or more creatures or Vehicles you control, put that many +1/+1 counters on Arcee. Convert Arcee.

---

### C148
**Stench of Decay** {1}{B}{B} — Instant
> Nonartifact creatures get -1/-1 until end of turn.

The engine says it looks for: `has:artifact+creature`

**P148a** — for `has:artifact+creature` the engine would bring:
**Accomplished Automaton** {7} — Artifact Creature — Construct 5/7
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P148b** — for `has:artifact+creature` the engine would bring:
**Undercity Scrounger** {2}{B} — Artifact Creature — Human Rogue 1/4
> {T}: Create a Treasure token. Activate only if a creature died this turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C149
**Anger** {3}{R} — Creature — Incarnation 2/2
> Haste
> As long as this card is in your graveyard and you control a Mountain, creatures you control have haste.

The engine says it looks for: `discard`, `mill`

**P149a** — for `discard` the engine would bring:
**Chandra, Flamecaller** {4}{R}{R} — Legendary Planeswalker — Chandra
> +1: Create two 3/1 red Elemental creature tokens with haste. Exile them at the beginning of the next end step.
> 0: Discard all the cards in your hand, then draw that many cards plus one.
> −X: Chandra deals X damage to each creature.

**P149b** — for `discard` the engine would bring:
**Noggle Ransacker** {2}{U/R} — Creature — Noggle Rogue 2/1
> When this creature enters, each player draws two cards, then discards a card at random.

**P149c** — for `mill` the engine would bring:
**Leyline Dowser** {2} — Artifact
> {1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
> Tap an untapped legendary creature you control: Untap this artifact.

**P149d** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C150
**Ezri Dax, Newly Joined** {1}{W} — Legendary Creature — Trill Advisor 2/2
> Flash
> You may have Ezri Dax enter as a copy of any creature card in your graveyard that was put there from the battlefield this turn, except her name is Ezri Dax, Newly Joined and she's a legendary Trill in addition to her other types.

The engine says it looks for: `sac-outlet`, `sacrifice`

**P150a** — for `sacrifice` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P150b** — for `sacrifice` the engine would bring:
**Lingering Souls** {2}{W} — Sorcery
> Create two 1/1 white Spirit creature tokens with flying.
> Flashback {1}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P150c** — for `sac-outlet` the engine would bring:
**Compulsory Rest** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack or block.
> Enchanted creature has "{2}, Sacrifice this creature: You gain 2 life."

**P150d** — for `sac-outlet` the engine would bring:
**Edgar, Ancient Bloodlord** {W}{B} — Legendary Creature — Vampire Noble 2/3
> Whenever another creature or planeswalker you control dies, you gain 1 life.
> {2}, Sacrifice another creature or planeswalker: Put a +1/+1 counter on Edgar. He gains menace until end of turn. (He can't be blocked except by two or more creatures.)

---

### C151
**Animist's Awakening** {X}{G} — Sorcery
> Reveal the top X cards of your library. Put all land cards from among them onto the battlefield tapped and the rest on the bottom of your library in a random order.
> Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, untap those lands.

The engine says it looks for: `graveyard`, `spells`

**P151a** — for `graveyard` the engine would bring:
**Piercing Exhale** {1}{G} — Instant
> As an additional cost to cast this spell, you may behold a Dragon. (You may choose a Dragon you control or reveal a Dragon card from your hand.)
> Target creature you control deals damage equal to its power to target creature or planeswalker. If a Dragon was beheld, surveil 2.

**P151b** — for `graveyard` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P151c** — for `spells` the engine would bring:
**Unnatural Moonrise** {R}{G} — Sorcery
> It becomes night. Until end of turn, target creature gets +1/+0 and gains trample and "Whenever this creature deals combat damage to a player, draw a card."
> Flashback {2}{R}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P151d** — for `spells` the engine would bring:
**Blossoming Defense** {G} — Instant
> Target creature you control gets +2/+2 and gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

---

### C152
**Ezekiel Sims, Spider-Totem** {4}{G} — Legendary Creature — Spider Human Advisor 3/5
> Reach
> At the beginning of combat on your turn, target Spider you control gets +2/+2 until end of turn.

The engine says it looks for: `tribe-spider`

**P152a** — for `tribe-spider` the engine would bring:
**Spider-Bot** {2} — Artifact Creature — Spider Robot Scout 2/1
> Reach
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P152b** — for `tribe-spider` the engine would bring:
**Aquastrand Spider** {1}{G} — Creature — Spider Mutant 0/0
> Graft 2 (This creature enters with two +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
> {G}: Target creature with a +1/+1 counter on it gains reach until end of turn. (It can block creatures with flying.)

---

### C153
**Aven Gagglemaster** {3}{W}{W} — Creature — Bird Warrior 4/3
> Flying
> When this creature enters, you gain 2 life for each creature you control with flying.

The engine says it looks for: `fliers`

**P153a** — for `fliers` the engine would bring:
**Archangel Avacyn // Avacyn, the Purifier** {3}{W}{W} — Legendary Creature — Angel // Legendary Creature — Angel 4/4
> Flash
> Flying, vigilance
> When Archangel Avacyn enters, creatures you control gain indestructible until end of turn.
> When a non-Angel creature you control dies, transform Archangel Avacyn at the beginning of the next upkeep. // Flying
> When this creature transforms into Avacyn, the Purifier, it deals 3 damage to each other creature and each opponent.

**P153b** — for `fliers` the engine would bring:
**Heron of Hope** {3}{W} — Creature — Bird 2/3
> Flying
> If you would gain life, you gain that much life plus 1 instead.
> {1}{W}: This creature gains lifelink until end of turn.

---

### C154
**Kor Skyfisher** {1}{W} — Creature — Kor Soldier 2/3
> Flying
> When this creature enters, return a permanent you control to its owner's hand.

The engine says it looks for: `etb`

**P154a** — for `etb` the engine would bring:
**Semester Foreseer // Peer Review** {3}{U} // {2}{W/U} — Creature — Human Wizard // Sorcery 3/4
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> When this creature enters, surveil 1. // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

**P154b** — for `etb` the engine would bring:
**Kor Outfitter** {W}{W} — Creature — Kor Soldier 2/2
> When this creature enters, you may attach target Equipment you control to target creature you control.

---

### C155
**Discerning Peddler** {1}{R} — Creature — Human Rogue 2/2
> When this creature enters, you may discard a card. If you do, draw a card.

The engine says it looks for: `graveyard-ability`

**P155a** — for `graveyard-ability` the engine would bring:
**Worldheart Phoenix** {3}{R} — Creature — Phoenix 2/2
> Flying
> You may cast this card from your graveyard by paying {W}{U}{B}{R}{G} rather than paying its mana cost. If you do, it enters with two +1/+1 counters on it.

**P155b** — for `graveyard-ability` the engine would bring:
**Warcry Phoenix** {3}{R} — Creature — Phoenix 2/2
> Flying, haste
> Whenever you attack with three or more creatures, you may pay {2}{R}. If you do, return this card from your graveyard to the battlefield tapped and attacking.

---

### C156
**Nahiri's Resolve** {3}{R}{W} — Enchantment
> Creatures you control get +1/+0 and have haste.
> At the beginning of your end step, exile any number of nontoken artifacts and/or creatures you control. Return those cards to the battlefield under their owner's control at the beginning of your next upkeep.

The engine says it looks for: `etb`

**P156a** — for `etb` the engine would bring:
**Reptilian Recruiter** {3}{R}{R} — Creature — Lizard Warrior 4/2
> Trample
> When this creature enters, choose target creature. If that creature's power is 2 or less or if you control another Lizard, gain control of that creature until end of turn, untap it, and it gains haste until end of turn.

**P156b** — for `etb` the engine would bring:
**Tin Street Hooligan** {1}{R} — Creature — Goblin Rogue 2/1
> When this creature enters, if {G} was spent to cast it, destroy target artifact.

---

### C157
**Diminisher Witch** {2}{U} — Creature — Human Warlock 3/2
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> When this creature enters, if it was bargained, create a Cursed Role token attached to target creature an opponent controls. (If you control another Role on it, put that one into the graveyard. Enchanted creature is 1/1.)

The engine says it looks for: `sacrifice`, `tokens`, `artifacts`, `enchantments`

**P157a** — for `enchantments` the engine would bring:
**One with the Stars** {3}{U} — Enchantment — Aura
> Enchant creature or enchantment
> Enchanted permanent is an enchantment and loses all other card types. (It still has its abilities, but it's no longer a creature.)

**P157b** — for `enchantments` the engine would bring:
**Second Wind** {2}{U} — Enchantment — Aura
> Enchant creature
> {T}: Tap enchanted creature.
> {T}: Untap enchanted creature.

**P157c** — for `tokens` the engine would bring:
**Fuss // Bother** {2}{R/W} // {4}{W/U}{W/U} — Instant // Sorcery
> Put a +1/+1 counter on each attacking creature you control. // Create three 1/1 colorless Thopter artifact creature tokens with flying. Surveil 2.

**P157d** — for `tokens` the engine would bring:
**Mortarpod** {2} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +0/+1 and has "Sacrifice this creature: This creature deals 1 damage to any target."
> Equip {2}

**P157e** — for `artifacts` the engine would bring:
**Nobody** {1}{U/R}{U/R} — Artifact Creature — Human Hero 3/2
> When this creature enters, return up to one other target artifact you control to its owner's hand. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P157f** — for `artifacts` the engine would bring:
**Malcator's Watcher** {1}{U} — Artifact Creature — Phyrexian Drone 1/1
> Flying, vigilance
> When this creature dies, draw a card.

---

### C158
**Extraction Specialist** {2}{W} — Creature — Human Rogue 3/2
> Lifelink
> When this creature enters, return target creature card with mana value 2 or less from your graveyard to the battlefield. That creature can't attack or block for as long as you control this creature.

The engine says it looks for: `graveyard`, `has:creature+mv<=2`, `mill`

**P158a** — for `mill` the engine would bring:
**Nezumi Freewheeler // Hideous Fleshwheeler** {3}{B} — Creature — Rat Samurai // Creature — Phyrexian Rat 3/3
> Menace
> When this creature enters, each player mills three cards. (To mill three cards, a player puts the top three cards of their library into their graveyard.)
> {5}{W/P}: Transform this creature. Activate only as a sorcery. ({W/P} can be paid with either {W} or 2 life.) // Menace (This creature can't be blocked except by two or more creatures.)
> When this creature transforms into Hideous Fleshwheeler, put target permanent card with mana value 2 or less from a graveyard onto the battlefield under your control.

**P158b** — for `mill` the engine would bring:
**The Warring Triad** {3} — Legendary Artifact Creature — God 5/5
> Flying, trample, haste
> As long as there are fewer than eight cards in your graveyard, The Warring Triad isn't a creature.
> {T}, Mill a card: Target player adds one mana of any color. (Activate only as an instant.)

**P158c** — for `has:creature+mv<=2` the engine would bring:
**Split-Tail Miko** {1}{W} — Creature — Fox Cleric 1/1
> {W}, {T}: Prevent the next 2 damage that would be dealt to any target this turn.

**P158d** — for `has:creature+mv<=2` the engine would bring:
**Liliana the Faultless** {W} — Legendary Creature — Human Cleric 1/1
> Whenever another creature or planeswalker you control enters, you gain 1 life.
> {1}, {T}, Discard a card: Another target creature or planeswalker you control gains hexproof until end of turn.

**P158e** — for `graveyard` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P158f** — for `graveyard` the engine would bring:
**Elaborate Firecannon** {2} — Artifact
> This artifact doesn't untap during your untap step.
> {4}, {T}: This artifact deals 2 damage to any target.
> At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

---

### C159
**Golgari Findbroker** {B}{B}{G}{G} — Creature — Elf Shaman 3/4
> When this creature enters, return target permanent card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P159a** — for `mill` the engine would bring:
**Grist, the Hunger Tide** {1}{B}{G} — Legendary Planeswalker — Grist
> As long as Grist isn't on the battlefield, it's a 1/1 Insect creature in addition to its other types.
> +1: Create a 1/1 black and green Insect creature token, then mill a card. If an Insect card was milled this way, put a loyalty counter on Grist and repeat this process.
> −2: You may sacrifice a creature. When you do, destroy target creature or planeswalker.
> −5: Each opponent loses life equal to the number of creature cards in your graveyard.

**P159b** — for `mill` the engine would bring:
**Rapid Rescue** {G} — Instant
> Mill two cards. You may put a permanent card from among the milled cards into your hand. You gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

**P159c** — for `graveyard` the engine would bring:
**Stubborn Burrowfiend** {1}{G} — Creature — Badger Beast Mount 2/2
> Whenever this creature becomes saddled for the first time each turn, mill two cards, then this creature gets +X/+X until end of turn, where X is the number of creature cards in your graveyard.
> Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

**P159d** — for `graveyard` the engine would bring:
**Dihada's Ploy** {1}{U}{B} — Instant
> Draw two cards, then discard a card. You gain life equal to the number of cards you've discarded this turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P159e** — for `discard` the engine would bring:
**Scorpion, Seething Striker** {3}{B} — Legendary Creature — Scorpion Human Villain 3/3
> Deathtouch
> At the beginning of your end step, if a creature died this turn, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P159f** — for `discard` the engine would bring:
**Urza's Guilt** {2}{U}{B} — Sorcery
> Each player draws two cards, then discards three cards, then loses 4 life.

---

### C160
**Bonecache Overseer** {B} — Creature — Squirrel Warlock 1/1
> {T}, Pay 1 life: Draw a card. Activate only if three or more cards left your graveyard this turn or if you've sacrificed a Food this turn.

The engine says it looks for: `food`, `graveyard-ability`

**P160a** — for `food` the engine would bring:
**Shelob's Ambush** {B} — Instant
> Target creature gets +1/+2 and gains deathtouch until end of turn. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P160b** — for `food` the engine would bring:
**Midnight Snack** {2}{B} — Enchantment
> Raid — At the beginning of your end step, if you attacked this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{B}, Sacrifice this enchantment: Target opponent loses X life, where X is the amount of life you gained this turn.

**P160c** — for `graveyard-ability` the engine would bring:
**Undead Gladiator** {1}{B}{B} — Creature — Zombie Barbarian 3/1
> {1}{B}, Discard a card: Return this card from your graveyard to your hand. Activate only during your upkeep.
> Cycling {1}{B} ({1}{B}, Discard this card: Draw a card.)

**P160d** — for `graveyard-ability` the engine would bring:
**Persistent Marshstalker** {1}{B} — Creature — Rat Berserker 3/1
> This creature gets +1/+0 for each other Rat you control.
> Threshold — Whenever you attack with one or more Rats, if there are seven or more cards in your graveyard, you may pay {2}{B}. If you do, return this card from your graveyard to the battlefield tapped and attacking.

---

### C161
**Zimone, Infinite Analyst** {1}{G}{U} — Legendary Creature — Human Wizard 0/4
> The first spell you cast with {X} in its mana cost each turn costs {1} less to cast for each +1/+1 counter on Zimone.
> Whenever you cast your first spell with {X} in its mana cost each turn, put two +1/+1 counters on Zimone.

The engine says it looks for: `counters`, `x-spells`

**P161a** — for `x-spells` the engine would bring:
**Spell Burst** {X}{U} — Instant
> Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
> Counter target spell with mana value X.

**P161b** — for `x-spells` the engine would bring:
**Kamahl's Druidic Vow** {X}{G}{G} — Legendary Sorcery
> (You may cast a legendary sorcery only if you control a legendary creature or planeswalker.)
> Look at the top X cards of your library. You may put any number of land and/or legendary permanent cards with mana value X or less from among them onto the battlefield. Put the rest into your graveyard.

**P161c** — for `counters` the engine would bring:
**Lurking Crocodile** {2}{G} — Creature — Crocodile 2/2
> Bloodthirst 1 (If an opponent was dealt damage this turn, this creature enters with a +1/+1 counter on it.)
> Islandwalk (This creature can't be blocked as long as defending player controls an Island.)

**P161d** — for `counters` the engine would bring:
**Helium Squirter** {4}{U} — Creature — Beast Mutant 0/0
> Graft 3 (This creature enters with three +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
> {1}: Target creature with a +1/+1 counter on it gains flying until end of turn.

---

### C162
**Solemn Simulacrum** {4} — Artifact Creature — Golem 2/2
> When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
> When this creature dies, you may draw a card.

The engine says it looks for: `sac-outlet`

**P162a** — for `sac-outlet` the engine would bring:
**Fatal Grudge** {B}{R} — Sorcery
> As an additional cost to cast this spell, sacrifice a nonland permanent.
> Each opponent chooses a permanent they control that shares a card type with the sacrificed permanent and sacrifices it.
> Draw a card.

**P162b** — for `sac-outlet` the engine would bring:
**Transmogrant Altar** {3} — Artifact
> {B}, {T}, Sacrifice a creature: Add {C}{C}{C}.
> {2}, {T}, Sacrifice a creature: Create a 3/3 colorless Zombie artifact creature token. Activate only as a sorcery.

---

### C163
**Qarsi Deceiver** {1}{U} — Creature — Snake Wizard 0/4
> {T}: Add {C}. Spend this mana only to cast a face-down creature spell, pay a mana cost to turn a manifested creature face up, or pay a morph cost. (A megamorph cost is a morph cost.)

The engine says it looks for: `morph`

**P163a** — for `morph` the engine would bring:
**Disruptive Pitmage** {2}{U} — Creature — Human Wizard 1/1
> {T}: Counter target spell unless its controller pays {1}.
> Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P163b** — for `morph` the engine would bring:
**Dream-Thief's Bandana** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, look at the top card of their library, then exile it face down. For as long as it remains exiled, you may play it, and mana of any type can be spent to cast that spell.
> Equip {1}

---

### C164
**Gathering Throng** {2}{W} — Creature — Human Citizen 3/1
> When this creature enters, you may search your library for any number of cards named Gathering Throng, reveal them, put them into your hand, then shuffle.

The engine says it looks for: `card:Gathering_Throng`

(no card in the pool supplies `card:Gathering_Throng`)

---

### C165
**Tergrid, God of Fright // Tergrid's Lantern** {3}{B}{B} — Legendary Creature — God // Legendary Artifact 4/5
> Menace
> Whenever an opponent sacrifices a nontoken permanent or discards a permanent card, you may put that card from a graveyard onto the battlefield under your control. // {T}: Target player loses 3 life unless they sacrifice a nonland permanent of their choice or discard a card.
> {3}{B}: Untap Tergrid's Lantern.

The engine says it looks for: `opp-discard`

**P165a** — for `opp-discard` the engine would bring:
**Diplomacy of the Wastes** {2}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. That player discards that card. If you control a Warrior, that player loses 2 life.

**P165b** — for `opp-discard` the engine would bring:
**Wretched Camel** {1}{B} — Creature — Zombie Camel 2/1
> When this creature dies, if you control a Desert or there is a Desert card in your graveyard, target player discards a card.

---

### C166
**Havoc Jester** {4}{R} — Creature — Devil 5/5
> Whenever you sacrifice a permanent, this creature deals 1 damage to any target.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P166a** — for `sac-outlet` the engine would bring:
**Blood Aspirant** {1}{R} — Creature — Satyr Berserker 1/1
> Whenever you sacrifice a permanent, put a +1/+1 counter on this creature.
> {1}{R}, {T}, Sacrifice a creature or enchantment: This creature deals 1 damage to target creature. That creature can't block this turn.

**P166b** — for `sac-outlet` the engine would bring:
**Elite Headhunter** {B/R}{B/R}{B/R}{B/R} — Creature — Human Knight 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {B/R}{B/R}{B/R}, Sacrifice another creature or an artifact: This creature deals 2 damage to target creature or planeswalker.

**P166c** — for `sacrifice` the engine would bring:
**Seize the Storm** {4}{R} — Sorcery
> Create a red Elemental creature token with trample and "This token's power and toughness are each equal to the number of instant and sorcery cards in your graveyard plus the number of cards with flashback you own in exile."
> Flashback {6}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P166d** — for `sacrifice` the engine would bring:
**Ceremonial Knife** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature deals combat damage, create a Blood token." (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C167
**Arcbound Worker** {1} — Artifact Creature — Construct 0/0
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

The engine says it looks for: `artifacts`

**P167a** — for `artifacts` the engine would bring:
**Servo Schematic** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a 1/1 colorless Servo artifact creature token.

**P167b** — for `artifacts` the engine would bring:
**Yes Man, Personal Securitron** {2}{W} — Legendary Artifact Creature — Robot 2/2
> {T}: Target opponent gains control of Yes Man. When they do, you draw two cards and put a quest counter on Yes Man. Activate only during your turn.
> Wild Card — When Yes Man leaves the battlefield, its owner creates a tapped 1/1 white Soldier creature token for each quest counter on it.

---

### C168
**Nethergoyf** {B} — Creature — Lhurgoyf */1+*
> Nethergoyf's power is equal to the number of card types among cards in your graveyard and its toughness is equal to that number plus 1.
> Escape—{2}{B}, Exile any number of other cards from your graveyard with four or more card types among them. (You may cast this card from your graveyard for its escape cost.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P168a** — for `mill` the engine would bring:
**Witherbloom Command** {B}{G} — Sorcery
> Choose two —
> • Target player mills three cards, then you return a land card from your graveyard to your hand.
> • Destroy target noncreature, nonland permanent with mana value 2 or less.
> • Target creature gets -3/-1 until end of turn.
> • Target opponent loses 2 life and you gain 2 life.

**P168b** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P168c** — for `discard` the engine would bring:
**Swordsman, Sharp Scoundrel** {1}{B} — Legendary Creature — Human Hero Villain 2/2
> Whenever another Villain you control enters, attach up to one target Equipment you control to target creature you control.
> Whenever an equipped creature you control attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P168d** — for `discard` the engine would bring:
**Urza's Guilt** {2}{U}{B} — Sorcery
> Each player draws two cards, then discards three cards, then loses 4 life.

**P168e** — for `graveyard` the engine would bring:
**Scurrilous Sentry** {3}{B} — Creature — Human Knight Rogue 2/3
> Menace
> Whenever this creature enters or attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P168f** — for `graveyard` the engine would bring:
**Pale Rider of Trostad** {1}{B} — Creature — Spirit 3/3
> Skulk (This creature can't be blocked by creatures with greater power.)
> When this creature enters, discard a card.

---

### C169
**Cabal Paladin** {3}{B} — Creature — Human Knight 4/2
> Whenever you cast a historic spell, this creature deals 2 damage to each opponent. (Artifacts, legendaries, and Sagas are historic.)

The engine says it looks for: `artifacts`

**P169a** — for `artifacts` the engine would bring:
**Atraxa's Skitterfang** {3} — Artifact Creature — Phyrexian Insect 2/2
> This creature enters with three oil counters on it.
> At the beginning of combat on your turn, you may remove an oil counter from this creature. When you do, target creature you control gains your choice of flying, vigilance, deathtouch, or lifelink until end of turn.

**P169b** — for `artifacts` the engine would bring:
**Alchemist's Vial** {2} — Artifact
> When this artifact enters, draw a card.
> {1}, {T}, Sacrifice this artifact: Target creature can't attack or block this turn.

---

### C170
**Leonin Den-Guard** {1}{W} — Creature — Cat Soldier 1/3
> As long as this creature is equipped, it gets +1/+1 and has vigilance.

The engine says it looks for: `equipment`

**P170a** — for `equipment` the engine would bring:
**Nazgûl Battle-Mace** {5} — Artifact — Equipment
> Equipped creature has menace, deathtouch, annihilator 1, and "Whenever an opponent sacrifices a nontoken permanent, put that card onto the battlefield under your control unless that player pays 3 life." (Whenever a creature with annihilator 1 attacks, defending player sacrifices a permanent of their choice.)
> Equip {3}

**P170b** — for `equipment` the engine would bring:
**Wrench** {W} — Artifact — Clue Equipment
> Equipped creature gets +1/+1 and has vigilance and "{3}, {T}: Tap target creature."
> {2}, Sacrifice this Equipment: Draw a card.
> Equip {2}
