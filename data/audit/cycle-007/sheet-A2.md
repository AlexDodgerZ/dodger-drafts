# Pairing audit cycle-007, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-007/A2.txt.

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

### C071
**Shinen of Life's Roar** {1}{G} — Creature — Spirit 1/2
> All creatures able to block this creature do so.
> Channel — {2}{G}{G}, Discard this card: All creatures able to block target creature this turn do so.

The engine says it looks for: `has:creature+deathtouch`

**P071a** — for `has:creature+deathtouch` the engine would bring:
**Walltop Sentries** {2}{G} — Creature — Human Soldier Ally 2/3
> Reach, deathtouch
> When this creature dies, if there's a Lesson card in your graveyard, you gain 2 life.

**P071b** — for `has:creature+deathtouch` the engine would bring:
**Arcane Amphisbaena** {1}{G} — Creature — Snake 1/1
> Deathtouch
> When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

---

### C072
**There's Coffee in that Nebula** {1}{W} — Sorcery
> Look at the top five cards of your library. You may reveal a Plains card or nonland permanent card with mana value 3 or less from among them and put it into your hand. Put the rest on the bottom in a random order.
> Beam me up {2}{W} (You may cast this card from your graveyard for {2}{W} if you also return a creature you control to its owner's hand. Then exile this spell.)

The engine says it looks for: `discard`, `mill`, `etb`

**P072a** — for `etb` the engine would bring:
**Kor Hookmaster** {2}{W} — Creature — Kor Soldier 2/2
> When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

**P072b** — for `etb` the engine would bring:
**Angel of Finality** {3}{W} — Creature — Angel 3/4
> Flying
> When this creature enters, exile target player's graveyard.

**P072c** — for `discard` the engine would bring:
**Diamond Lion** {2} — Artifact Creature — Cat 2/2
> {T}, Discard your hand, Sacrifice this creature: Add three mana of any one color. Activate only as an instant.

**P072d** — for `discard` the engine would bring:
**Wandering Champion** {1}{W} — Creature — Human Monk 3/1
> Whenever this creature deals combat damage to a player, if you control a blue or red permanent, you may discard a card. If you do, draw a card.

**P072e** — for `mill` the engine would bring:
**Tayam, Luminous Enigma** {1}{W}{B}{G} — Legendary Creature — Nightmare Beast 3/3
> Each other creature you control enters with an additional vigilance counter on it.
> {3}, Remove three counters from among creatures you control: Mill three cards, then return a permanent card with mana value 3 or less from your graveyard to the battlefield.

**P072f** — for `mill` the engine would bring:
**Airlift Chaplain** {2}{W} — Creature — Human Cleric 1/1
> Flying
> When this creature enters, mill three cards. You may put a Plains card or a creature card with mana value 3 or less from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

---

### C073
**Dreadful as the Storm** {2}{U} — Instant
> Target creature has base power and toughness 5/5 until end of turn. The Ring tempts you.

The engine says it looks for: `ring`

**P073a** — for `ring` the engine would bring:
**Bilbo, Retired Burglar** {1}{U}{R} — Legendary Creature — Halfling Rogue 1/3
> When Bilbo enters or leaves the battlefield, the Ring tempts you.
> Whenever Bilbo deals combat damage to a player, create a Treasure token.

**P073b** — for `ring` the engine would bring:
**Gandalf, Friend of the Shire** {3}{U} — Legendary Creature — Avatar Wizard 2/4
> Flash
> You may cast sorcery spells as though they had flash.
> Whenever the Ring tempts you, if you chose a creature other than Gandalf as your Ring-bearer, draw a card.

---

### C074
**Perimeter Captain** {W} — Creature — Human Soldier 0/4
> Defender
> Whenever a creature you control with defender blocks, you may gain 2 life.

The engine says it looks for: `defender`

**P074a** — for `defender` the engine would bring:
**Walking Bulwark** {1} — Artifact Creature — Golem 0/3
> Defender
> {2}: Until end of turn, target creature with defender gains haste, can attack as though it didn't have defender, and assigns combat damage equal to its toughness rather than its power. Activate only as a sorcery.

**P074b** — for `defender` the engine would bring:
**Novice Knight** {W} — Creature — Human Knight 2/3
> Defender (This creature can't attack.)
> As long as this creature is enchanted or equipped, it can attack as though it didn't have defender.

---

### C075
**Bristling Hydra** {2}{G}{G} — Creature — Hydra 4/3
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}{E}{E}: Put a +1/+1 counter on this creature. It gains hexproof until end of turn.

The engine says it looks for: `energy`

**P075a** — for `energy` the engine would bring:
**Greenbelt Rampager** {G} — Creature — Elephant 3/4
> When this creature enters, pay {E}{E} (two energy counters). If you can't, return this creature to its owner's hand and you get {E}.

**P075b** — for `energy` the engine would bring:
**Woodweaver's Puzzleknot** {2} — Artifact
> When this artifact enters, you gain 3 life and get {E}{E}{E} (three energy counters).
> {2}{G}, Sacrifice this artifact: You gain 3 life and get {E}{E}{E}.

---

### C076
**Thundering Raiju** {2}{R}{R} — Creature — Spirit 3/3
> Haste
> Whenever this creature attacks, put a +1/+1 counter on target creature you control. Then this creature deals X damage to each opponent, where X is the number of modified creatures you control other than this creature. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `counters`, `equipment`

**P076a** — for `equipment` the engine would bring:
**Brotherhood Regalia** {2} — Artifact — Equipment
> Equipped creature has ward {2}, is an Assassin in addition to its other types, and can't be blocked.
> Equip legendary creature {1}
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P076b** — for `equipment` the engine would bring:
**Wolfhunter's Quiver** {1} — Artifact — Equipment
> Equipped creature has "{T}: This creature deals 1 damage to any target" and "{T}: This creature deals 3 damage to target Werewolf creature."
> Equip {5}

**P076c** — for `counters` the engine would bring:
**Human Torch, Johnny Storm** {2}{R} — Legendary Creature — Human Hero 2/2
> Flying
> Whenever you draw a card, if you control another Hero, Human Torch deals 1 damage to target opponent.
> Power-up — {6}{R}: Put three +1/+1 counters on Human Torch. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

**P076d** — for `counters` the engine would bring:
**Magus Lucea Kane** {1}{G}{U}{R} — Legendary Creature — Human Tyranid Wizard 1/1
> Spiritual Leader — At the beginning of combat on your turn, put a +1/+1 counter on target creature.
> Psychic Stimulus — {T}: Add {C}{C}. When you next cast a spell with {X} in its mana cost or activate an ability with {X} in its activation cost this turn, copy that spell or ability. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

---

### C077
**Balthor the Defiled** {2}{B}{B} — Legendary Creature — Zombie Dwarf 2/2
> Minion creatures get +1/+1.
> {B}{B}{B}, Exile Balthor: Each player returns all black and all red creature cards from their graveyard to the battlefield.

The engine says it looks for: `tribe-minion`, `mill`, `discard`

**P077a** — for `mill` the engine would bring:
**Carrion Grub** {3}{B} — Creature — Insect 0/5
> This creature gets +X/+0, where X is the greatest power among creature cards in your graveyard.
> When this creature enters, mill four cards. (Put the top four cards of your library into your graveyard.)

**P077b** — for `mill` the engine would bring:
**Raul, Trouble Shooter** {1}{U}{B} — Legendary Creature — Zombie Mutant Rogue 1/4
> Once during each of your turns, you may cast a spell from among cards in your graveyard that were milled this turn.
> {T}: Each player mills a card. (They each put the top card of their library into their graveyard.)

**P077c** — for `tribe-minion` the engine would bring:
**Rooftop Percher** {5} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> Flying
> When this creature enters, exile up to two target cards from graveyards. You gain 3 life.

**P077d** — for `tribe-minion` the engine would bring:
**Phyrexian Broodlings** {1}{B}{B} — Creature — Phyrexian Minion 2/2
> {1}, Sacrifice a creature: Put a +1/+1 counter on this creature.

**P077e** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

**P077f** — for `discard` the engine would bring:
**Miasmic Mummy** {1}{B} — Creature — Zombie Jackal 2/2
> When this creature enters, each player discards a card.

---

### C078
**Glimpse the Cosmos** {1}{U} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.
> As long as you control a Giant, you may cast this card from your graveyard by paying {U} rather than paying its mana cost. If you cast this card this way and it would be put into your graveyard, exile it instead.

The engine says it looks for: `tribe-giant`, `discard`, `mill`

**P078a** — for `discard` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

**P078b** — for `discard` the engine would bring:
**Muse Seeker** {1}{U} — Creature — Elf Wizard 1/2
> Opus — Whenever you cast an instant or sorcery spell, draw a card. Then discard a card unless five or more mana was spent to cast that spell.

**P078c** — for `mill` the engine would bring:
**Madame Web, Clairvoyant** {4}{U}{U} — Legendary Creature — Mutant Advisor 4/4
> You may look at the top card of your library any time.
> You may cast Spider spells and noncreature spells from the top of your library.
> Whenever you attack, you may mill a card. (You may put the top card of your library into your graveyard.)

**P078d** — for `mill` the engine would bring:
**Most Decrepit Old Bird // Speak Secrets** {U} // {1}{U} — Creature — Bird // Sorcery — Adventure 1/1
> Flying
> Threshold — This creature gets +1/+1 as long as there are seven or more cards in your graveyard. // Mill four cards, then put an instant or sorcery card from among them into your hand.

**P078e** — for `tribe-giant` the engine would bring:
**Undersea Invader** {4}{U}{U} — Creature — Giant Rogue 5/6
> Flash (You may cast this spell any time you could cast an instant.)
> This creature enters tapped.

**P078f** — for `tribe-giant` the engine would bring:
**Benthic Giant** {5}{U} — Creature — Giant 4/5
> Hexproof (This creature can't be the target of spells or abilities your opponents control.)

---

### C079
**Kami's Flare** {1}{R} — Instant
> Kami's Flare deals 3 damage to target creature or planeswalker. Kami's Flare also deals 2 damage to that permanent's controller if you control a modified creature. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `counters`, `equipment`

**P079a** — for `equipment` the engine would bring:
**The Masamune** {3} — Legendary Artifact — Equipment
> As long as equipped creature is attacking, it has first strike and must be blocked if able.
> Equipped creature has "If a creature dying causes a triggered ability of this creature or an emblem you own to trigger, that ability triggers an additional time."
> Equip {2}

**P079b** — for `equipment` the engine would bring:
**Obsidian Battle-Axe** {3} — Kindred Artifact — Warrior Equipment
> Equipped creature gets +2/+1 and has haste.
> Whenever a Warrior creature enters, you may attach this Equipment to it.
> Equip {3}

**P079c** — for `counters` the engine would bring:
**Jiang Yanggu, Alone** {4}{R} — Legendary Creature — Human Berserker 4/4
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever a creature you control attacks a player alone, discard a card, then draw a card. Then put a +1/+1 counter on that creature for each card you've discarded this turn.

**P079d** — for `counters` the engine would bring:
**Wojek Bodyguard** {2}{R} — Creature — Human Soldier 3/3
> Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
> This creature can't attack or block alone.

---

### C080
**The Destined White Mage** {2}{W} — Legendary Creature — Human Cleric 2/3
> Lifelink
> {W}, {T}: Another target creature you control gains lifelink until end of turn.
> Whenever you gain life, put a +1/+1 counter on target creature you control. If you have a full party, put three +1/+1 counters on that creature instead.

The engine says it looks for: `lifegain`, `tribe-cleric|rogue|warrior|wizard`

**P080a** — for `lifegain` the engine would bring:
**Savai Thundermane** {R}{W} — Creature — Elemental Cat 3/2
> Whenever you cycle a card, you may pay {2}. When you do, this creature deals 2 damage to target creature and you gain 2 life.

**P080b** — for `lifegain` the engine would bring:
**Arashin Cleric** {1}{W} — Creature — Human Cleric 1/3
> When this creature enters, you gain 3 life.

**P080c** — for `tribe-cleric|rogue|warrior|wizard` the engine would bring:
**Arashin Sunshield** {3}{W} — Creature — Human Warrior 3/4
> When this creature enters, exile up to two target cards from a single graveyard.
> {W}, {T}: Tap target creature.

**P080d** — for `tribe-cleric|rogue|warrior|wizard` the engine would bring:
**Militant Inquisitor** {2}{W} — Creature — Human Cleric 2/3
> This creature gets +1/+0 for each Equipment you control.

---

### C081
**Moorland Drifter** {1}{W} — Creature — Spirit 2/2
> Delirium — This creature has flying as long as there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P081a** — for `discard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

**P081b** — for `discard` the engine would bring:
**Resilient Wanderer** {2}{W}{W} — Creature — Human Nomad 2/3
> First strike
> Discard a card: This creature gains protection from the color of your choice until end of turn.

**P081c** — for `graveyard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P081d** — for `graveyard` the engine would bring:
**Starfighter Pilot** {1}{W} — Creature — Human Pilot 2/2
> Whenever this creature becomes tapped, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P081e** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P081f** — for `mill` the engine would bring:
**Space-Time Anomaly** {2}{W}{U} — Sorcery
> Target player mills cards equal to your life total.

---

### C082
**Bloodstone Goblin** {1}{R} — Creature — Goblin Warrior 2/2
> Whenever you cast a spell, if that spell was kicked, this creature gets +1/+1 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

The engine says it looks for: `kicker`

**P082a** — for `kicker` the engine would bring:
**Roil Eruption** {1}{R} — Sorcery
> Kicker {5} (You may pay an additional {5} as you cast this spell.)
> Roil Eruption deals 3 damage to any target. If this spell was kicked, it deals 5 damage instead.

**P082b** — for `kicker` the engine would bring:
**Ghitu Chronicler** {1}{R} — Creature — Human Wizard 1/3
> Kicker {3}{R} (You may pay an additional {3}{R} as you cast this spell.)
> When this creature enters, if it was kicked, return target instant or sorcery card from your graveyard to your hand.

---

### C083
**Impetuous Protege** {2}{R} — Creature — Human Warrior 0/4
> Partner with Proud Mentor (When this creature enters, target player may put Proud Mentor into their hand from their library, then shuffle.)
> Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the greatest power among tapped creatures your opponents control.

The engine says it looks for: `card:Proud_Mentor`, `tapper`

**P083a** — for `card:Proud_Mentor` the engine would bring:
**Proud Mentor** {2}{W} — Creature — Human Warrior 1/1
> Partner with Impetuous Protege (When this creature enters, target player may put Impetuous Protege into their hand from their library, then shuffle.)
> {W}, {T}: Tap target creature.

**P083c** — for `tapper` the engine would bring:
**Sonic Assault** {1}{U}{R} — Instant
> Tap target creature. Sonic Assault deals 2 damage to that creature's controller.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P083d** — for `tapper` the engine would bring:
**Amber Prison** {4} — Artifact
> You may choose not to untap this artifact during your untap step.
> {4}, {T}: Tap target artifact, creature, or land. That permanent doesn't untap during its controller's untap step for as long as this artifact remains tapped.

---

### C084
**Silkweaver Elite** {2}{G} — Creature — Elf Archer 2/2
> Reach (This creature can block creatures with flying.)
> Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, draw a card.

The engine says it looks for: `sacrifice`, `sac-outlet`, `food`

**P084a** — for `food` the engine would bring:
**Eager Trufflesnout** {2}{G} — Creature — Boar 4/2
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> Whenever this creature deals combat damage to a player, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P084b** — for `food` the engine would bring:
**Revive the Shire** {1}{G} — Sorcery
> Return target permanent card from your graveyard to your hand. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P084c** — for `sacrifice` the engine would bring:
**MACO Strike Team** {G} — Creature — Human Soldier 2/1
> Whenever a creature you control becomes the target of a spell or ability an opponent controls, create a tapped 1/1 red Officer creature token.

**P084d** — for `sacrifice` the engine would bring:
**Inexorable Blob** {2}{G} — Creature — Ooze 3/3
> Delirium — Whenever this creature attacks, if there are four or more card types among cards in your graveyard, create a 3/3 green Ooze creature token that's tapped and attacking.

**P084e** — for `sac-outlet` the engine would bring:
**Golgari Rotwurm** {3}{B}{G} — Creature — Zombie Wurm 5/4
> {B}, Sacrifice a creature: Target player loses 1 life.

**P084f** — for `sac-outlet` the engine would bring:
**Quagmire Druid** {2}{B} — Creature — Zombie Druid 2/2
> {G}, {T}, Sacrifice a creature: Destroy target enchantment.

---

### C085
**Ivorytusk Fortress** {2}{W}{B}{G} — Creature — Elephant 5/7
> Untap each creature you control with a +1/+1 counter on it during each other player's untap step.

The engine says it looks for: `counters`

**P085a** — for `counters` the engine would bring:
**Zuko, Seeking Honor** {2}{B/R} — Legendary Creature — Human Noble 2/2
> Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
> Whenever you cast a noncreature spell, Zuko gains first strike until end of turn.
> Whenever Zuko deals combat damage to a player, put a +1/+1 counter on him.

**P085b** — for `counters` the engine would bring:
**Song of Freyalise** {1}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Until your next turn, creatures you control gain "{T}: Add one mana of any color."
> III — Put a +1/+1 counter on each creature you control. Those creatures gain vigilance, trample, and indestructible until end of turn.

---

### C086
**Battle of Hoover Dam** {3}{W} — Enchantment
> As this enchantment enters, choose NCR or Legion.
> • NCR — At the beginning of your end step, return target creature card with mana value 3 or less from your graveyard to the battlefield with a finality counter on it.
> • Legion — Whenever a creature you control dies, put two +1/+1 counters on target creature you control.

The engine says it looks for: `graveyard`, `sac-outlet`, `tokens`, `discard`, `mill`

**P086a** — for `sac-outlet` the engine would bring:
**Flamewright** {R}{W} — Creature — Human Artificer 1/1
> {1}, {T}: Create a 1/1 colorless Construct artifact creature token with defender.
> {T}, Sacrifice a creature with defender: This creature deals 1 damage to any target.

**P086b** — for `sac-outlet` the engine would bring:
**Aron, Benalia's Ruin** {W}{W}{B} — Legendary Creature — Phyrexian Human 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {W}{B}, {T}, Sacrifice another creature: Put a +1/+1 counter on each creature you control.

**P086c** — for `graveyard` the engine would bring:
**Nezumi Freewheeler // Hideous Fleshwheeler** {3}{B} — Creature — Rat Samurai // Creature — Phyrexian Rat 3/3
> Menace
> When this creature enters, each player mills three cards. (To mill three cards, a player puts the top three cards of their library into their graveyard.)
> {5}{W/P}: Transform this creature. Activate only as a sorcery. ({W/P} can be paid with either {W} or 2 life.) // Menace (This creature can't be blocked except by two or more creatures.)
> When this creature transforms into Hideous Fleshwheeler, put target permanent card with mana value 2 or less from a graveyard onto the battlefield under your control.

**P086d** — for `graveyard` the engine would bring:
**Anurid Brushhopper** {1}{G}{W} — Creature — Frog Beast 3/4
> Discard two cards: Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

**P086e** — for `tokens` the engine would bring:
**Watchful Giant** {5}{W} — Creature — Giant Soldier 3/6
> When this creature enters, create a 1/1 white Human creature token.

**P086f** — for `tokens` the engine would bring:
**Flayer Husk** {1} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Equip {2}

---

### C087
**Vulturous Zombie** {3}{B}{G} — Creature — Plant Zombie 3/3
> Flying
> Whenever a card is put into an opponent's graveyard from anywhere, put a +1/+1 counter on this creature.

The engine says it looks for: `mill`, `opp-discard`

**P087a** — for `opp-discard` the engine would bring:
**Eriette's Whisper** {3}{B} — Sorcery
> Target opponent discards two cards. Create a Wicked Role token attached to up to one target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1. When this token is put into a graveyard, each opponent loses 1 life.)

**P087b** — for `opp-discard` the engine would bring:
**Grief** {2}{B}{B} — Creature — Elemental Incarnation 3/2
> Menace
> When this creature enters, target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
> Evoke—Exile a black card from your hand.

**P087c** — for `mill` the engine would bring:
**Flotsam // Jetsam** {1}{G/U} // {4}{U/B}{U/B} — Instant // Sorcery
> Mill three cards. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.") // Each opponent mills three cards, then you may cast a spell from each opponent's graveyard without paying its mana cost. If a spell cast this way would be put into a graveyard, exile it instead.

**P087d** — for `mill` the engine would bring:
**Snooping Newsie** {U}{B} — Creature — Human Rogue 2/2
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there are five or more mana values among cards in your graveyard, this creature gets +1/+1 and has lifelink.

---

### C088
**Wave of Reckoning** {4}{W} — Sorcery
> Each creature deals damage to itself equal to its power.

The engine says it looks for: `high-toughness`

**P088a** — for `high-toughness` the engine would bring:
**Arashin Cleric** {1}{W} — Creature — Human Cleric 1/3
> When this creature enters, you gain 3 life.

**P088b** — for `high-toughness` the engine would bring:
**Ironfist Crusher** {4}{W} — Creature — Human Soldier 2/4
> This creature can block any number of creatures.
> Morph {3}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C089
**Thunderwolf Cavalry** {4}{W} — Creature — Astartes Warrior 4/4
> First strike
> Crushing Teeth — Whenever this creature deals combat damage to a player, put a +1/+1 counter on each other creature you control.

The engine says it looks for: `evasion-granting`

**P089a** — for `evasion-granting` the engine would bring:
**Vorrac Battlehorns** {2} — Artifact — Equipment
> Equipped creature has trample and can't be blocked by more than one creature.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P089b** — for `evasion-granting` the engine would bring:
**Landroval, Horizon Witness** {4}{W} — Legendary Creature — Bird Noble 3/4
> Flying
> Whenever two or more creatures you control attack a player, target attacking creature without flying gains flying until end of turn.

---

### C090
**Pestilent Spirit** {2}{B} — Creature — Spirit 3/2
> Menace, deathtouch
> Instant and sorcery spells you control have deathtouch. (Any amount of damage they deal to a creature is enough to destroy it.)

The engine says it looks for: `spells`

**P090a** — for `spells` the engine would bring:
**Shrouded Lore** {B} — Sorcery
> Target opponent chooses a card in your graveyard. You may pay {B}. If you do, repeat this process except that opponent can't choose a card already chosen for Shrouded Lore. Then put the last chosen card into your hand.

**P090b** — for `spells` the engine would bring:
**Morgue Burst** {4}{B}{R} — Sorcery
> Return target creature card from your graveyard to your hand. Morgue Burst deals damage to any target equal to the power of the card returned this way.

---

### C091
**Arnim Zola, Bio-Fanatic** {2}{B} — Legendary Artifact Creature — Scientist Villain 2/3
> {3}, {T}: Create a tapped 2/1 black Villain creature token with menace. Activate only if there are two or more creature cards in your graveyard. (It can't be blocked except by two or more creatures.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P091a** — for `discard` the engine would bring:
**Casting of Bones** {2}{B} — Enchantment — Aura
> Enchant creature
> When enchanted creature dies, draw three cards, then discard one of them.

**P091b** — for `discard` the engine would bring:
**Prowler, Clawed Thief** {1}{U}{B} — Legendary Creature — Human Rogue Villain 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever another Villain you control enters, Prowler connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P091c** — for `graveyard` the engine would bring:
**Deepcavern Imp** {2}{B} — Creature — Imp Rebel 2/2
> Flying, haste
> Echo—Discard a card. (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

**P091d** — for `graveyard` the engine would bring:
**Appendage Amalgam** {2}{B} — Enchantment Creature — Horror 3/2
> Flash
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P091e** — for `mill` the engine would bring:
**Another Chance** {2}{B} — Instant
> You may mill two cards. Then return up to two creature cards from your graveyard to your hand. (To mill two cards, put the top two cards of your library into your graveyard.)

**P091f** — for `mill` the engine would bring:
**Morgue Thrull** {2}{B} — Creature — Thrull 2/2
> Sacrifice this creature: Mill three cards.

---

### C092
**Rat Colony** {1}{B} — Creature — Rat 2/1
> This creature gets +1/+0 for each other Rat you control.
> A deck can have any number of cards named Rat Colony.

The engine says it looks for: `tribe-rat`, `card:Rat_Colony`

(no card in the pool supplies `card:Rat_Colony`)

**P092c** — for `tribe-rat` the engine would bring:
**Kuro's Taken** {1}{B} — Creature — Rat Samurai 1/1
> Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
> {1}{B}: Regenerate this creature.

**P092d** — for `tribe-rat` the engine would bring:
**Totentanz, Swarm Piper** {1}{B}{R} — Legendary Creature — Human Warlock Bard 2/3
> Whenever Totentanz or another nontoken creature you control dies, create a 1/1 black Rat creature token with "This token can't block."
> {1}{B}: Target attacking Rat you control gains deathtouch until end of turn.

---

### C093
**Moonblade Shinobi** {3}{U} — Creature — Human Ninja 3/2
> Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, create a 1/1 blue Illusion creature token with flying.

The engine says it looks for: `evasion-granting`, `etb`, `fliers`

**P093a** — for `fliers` the engine would bring:
**Chorus of the Tides** {3}{U} — Creature — Siren 3/2
> Flying
> Heroic — Whenever you cast a spell that targets this creature, scry 1. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

**P093b** — for `fliers` the engine would bring:
**Merfolk Skyscout** {2}{U}{U} — Creature — Merfolk Scout 2/3
> Flying
> Whenever this creature attacks or blocks, untap target permanent.

**P093c** — for `evasion-granting` the engine would bring:
**Aether Tunnel** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+0 and can't be blocked.

**P093d** — for `evasion-granting` the engine would bring:
**Zenith Seeker** {3}{U} — Creature — Bird Wizard 2/2
> Flying
> Whenever you cycle or discard a card, target creature gains flying until end of turn.

**P093e** — for `etb` the engine would bring:
**Saiba Cryptomancer** {1}{U} — Creature — Moonfolk Ninja 0/1
> Flash
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Hexproof

**P093f** — for `etb` the engine would bring:
**Alpharael, Dreaming Acolyte** {1}{U}{B} — Legendary Creature — Human Cleric 2/3
> When Alpharael enters, draw two cards. Then discard two cards unless you discard an artifact card.
> During your turn, Alpharael has deathtouch.

---

### C094
**Saruman of Many Colors** {3}{W}{U}{B} — Legendary Creature — Avatar Wizard 5/4
> Ward—Discard an enchantment, instant, or sorcery card.
> Whenever you cast your second spell each turn, each opponent mills two cards. When one or more cards are milled this way, exile target enchantment, instant, or sorcery card with equal or lesser mana value than that spell from an opponent's graveyard. Copy the exiled card. You may cast the copy without paying its mana cost.

The engine says it looks for: `spells`, `second-spell`

**P094a** — for `second-spell` the engine would bring:
**Auroral Procession** {G}{U} — Instant
> Return target card from your graveyard to your hand.

**P094b** — for `second-spell` the engine would bring:
**Ebony Charm** {B} — Instant
> Choose one —
> • Target opponent loses 1 life and you gain 1 life.
> • Exile up to three target cards from a single graveyard.
> • Target creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

**P094c** — for `spells` the engine would bring:
**Spinning Darkness** {4}{B}{B} — Instant
> You may exile the top three black cards of your graveyard rather than pay this spell's mana cost.
> Spinning Darkness deals 3 damage to target nonblack creature. You gain 3 life.

**P094d** — for `spells` the engine would bring:
**Qilin's Blessing** {W} — Instant
> Target creature gets +2/+2 until end of turn.

---

### C095
**Kayla's Reconstruction** {X}{W}{W}{W} — Sorcery
> Look at the top seven cards of your library. Put up to X artifact and/or creature cards with mana value 3 or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `has:artifact+mv<=3`, `has:creature+mv<=3`

**P095a** — for `has:artifact+mv<=3` the engine would bring:
**Birthing Boughs** {3} — Artifact
> {4}, {T}: Create a 2/2 colorless Shapeshifter creature token with changeling. (It is every creature type.)

**P095b** — for `has:artifact+mv<=3` the engine would bring:
**Mercadian Lift** {2} — Artifact
> {1}, {T}: Put a winch counter on this artifact.
> {T}, Remove X winch counters from this artifact: You may put a creature card with mana value X from your hand onto the battlefield.

**P095c** — for `has:creature+mv<=3` the engine would bring:
**Skyblade of the Legion** {1}{W} — Creature — Vampire Soldier 1/3
> Flying

**P095d** — for `has:creature+mv<=3` the engine would bring:
**Lagonna-Band Elder** {2}{W} — Creature — Centaur Advisor 3/2
> When this creature enters, if you control an enchantment, you gain 3 life.

---

### C096
**Shadowed Caravel** {2} — Artifact — Vehicle 2/2
> Whenever a creature you control explores, put a +1/+1 counter on this Vehicle.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `explore`

**P096a** — for `explore` the engine would bring:
**Merfolk Cave-Diver** {2}{U} — Creature — Merfolk Scout 2/4
> Whenever a creature you control explores, this creature gets +1/+0 until end of turn and can't be blocked this turn.

**P096b** — for `explore` the engine would bring:
**Sunrise Seeker** {4}{W} — Creature — Human Scout 3/3
> Vigilance
> When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

---

### C097
**Felidar Guardian** {3}{W} — Creature — Cat Beast 1/4
> When this creature enters, you may exile another target permanent you control, then return that card to the battlefield under its owner's control.

The engine says it looks for: `etb`

**P097a** — for `etb` the engine would bring:
**Enduring Bondwarden** {W} — Creature — Human Scout 0/1
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> When this creature dies, put its counters on target creature you control.

**P097b** — for `etb` the engine would bring:
**Unassuming Sage** {1}{W} — Creature — Human Peasant Wizard 2/2
> When this creature enters, you may pay {2}. If you do, create a Sorcerer Role token attached to it. (Enchanted creature gets +1/+1 and has "Whenever this creature attacks, scry 1.")

---

### C098
**Unruly Mob** {1}{W} — Creature — Human 1/1
> Whenever another creature you control dies, put a +1/+1 counter on this creature.

The engine says it looks for: `sac-outlet`, `tokens`

**P098a** — for `sac-outlet` the engine would bring:
**Denethor, Ruling Steward** {1}{W}{B} — Legendary Creature — Human Noble 2/4
> At the beginning of your end step, if a creature died under your control this turn, create a 1/1 white Human Soldier creature token.
> {2}, Sacrifice another creature: Each opponent loses 1 life and you gain 1 life.

**P098b** — for `sac-outlet` the engine would bring:
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

**P098c** — for `tokens` the engine would bring:
**Mobilization** {2}{W} — Enchantment
> Soldier creatures have vigilance.
> {2}{W}: Create a 1/1 white Soldier creature token.

**P098d** — for `tokens` the engine would bring:
**Bishop of Wings** {W}{W} — Creature — Human Cleric 1/4
> Whenever an Angel you control enters, you gain 4 life.
> Whenever an Angel you control dies, create a 1/1 white Spirit creature token with flying.

---

### C099
**Quirion Ranger** {G} — Creature — Elf Ranger 1/1
> Return a Forest you control to its owner's hand: Untap target creature. Activate only once each turn.

The engine says it looks for: `tap-ability`

**P099a** — for `tap-ability` the engine would bring:
**Karametra's Acolyte** {3}{G} — Creature — Human Druid 1/4
> {T}: Add an amount of {G} equal to your devotion to green. (Each {G} in the mana costs of permanents you control counts toward your devotion to green.)

**P099b** — for `tap-ability` the engine would bring:
**Dowsing Shaman** {4}{G} — Creature — Centaur Shaman 3/4
> {2}{G}, {T}: Return target enchantment card from your graveyard to your hand.

---

### C100
**Zulaport Cutthroat** {1}{B} — Creature — Human Rogue Ally 1/1
> Whenever this creature or another creature you control dies, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P100a** — for `sac-outlet` the engine would bring:
**Lethal Throwdown** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or sacrifice a modified creature. (Equipment, Auras you control, and counters are modifications.)
> Destroy target creature or planeswalker. If the modified creature was sacrificed, draw a card.

**P100b** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

**P100c** — for `sacrifice` the engine would bring:
**Luxurious Locomotive** {5} — Artifact — Vehicle 6/5
> Whenever this Vehicle attacks, create a Treasure token for each creature that crewed it this turn. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
> Crew 1. Activate only once each turn. (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P100d** — for `sacrifice` the engine would bring:
**Koma's Faithful** {2}{B} — Creature — Elf Cleric 3/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature dies, each player mills three cards. (They each put the top three cards of their library into their graveyard.)

---

### C101
**Eagle's Rescue** {2}{W/U}{W/U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying.
> {2}{W/U}{W/U}: Return this card from your graveyard to the battlefield attached to target creature you control with power 1 or less. Activate only as a sorcery.

The engine says it looks for: `discard`, `mill`, `saboteur`, `has:creature+pow<=1`

**P101a** — for `saboteur` the engine would bring:
**Nimble Brigand** {2}{U} — Creature — Human Rogue 1/3
> This creature can't be blocked if you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
> Whenever this creature deals combat damage to a player, draw a card.

**P101b** — for `saboteur` the engine would bring:
**Thrummingbird** {1}{U} — Creature — Phyrexian Bird Horror 1/1
> Flying
> Whenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P101c** — for `discard` the engine would bring:
**Banon, the Returners' Leader** {R}{W} — Legendary Creature — Human Cleric Rebel 1/3
> Pray — Once during each of your turns, you may cast a creature spell from among cards in your graveyard that were put there from anywhere other than the battlefield this turn.
> Whenever you attack, you may pay {1} and discard a card. If you do, draw a card.

**P101d** — for `discard` the engine would bring:
**Sound the Trumpets** {1}{U}{U} — Instant
> Counter target spell. If that spell's mana value was 2 or less, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P101e** — for `mill` the engine would bring:
**Platypus-Bear** {1}{G/U} — Creature — Platypus Bear 2/3
> Defender
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there is a Lesson card in your graveyard, this creature can attack as though it didn't have defender.

**P101f** — for `mill` the engine would bring:
**Psychic Drain** {X}{U}{B} — Sorcery
> Target player mills X cards and you gain X life.

---

### C102
**Mirror of Galadriel** {2} — Legendary Artifact
> {5}, {T}: Scry 1, then draw a card. This ability costs {1} less to activate for each legendary creature you control.

The engine says it looks for: `has:legendary+creature`

**P102a** — for `has:legendary+creature` the engine would bring:
**The Whizzer, Classic Speedster** {3}{R} — Legendary Creature — Human Hero 3/3
> First strike, haste

**P102b** — for `has:legendary+creature` the engine would bring:
**Yoshimaru, Scrappy Stray** {1}{G} — Legendary Creature — Dog 1/1
> When Yoshimaru enters, another target creature you control fights up to one target creature an opponent controls. (Each deals damage equal to its power to the other.)
> {6}: Put a +1/+1 counter on target nonlegendary creature.

---

### C103
**Hellish Sideswipe** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Destroy target creature or Vehicle. If the sacrificed permanent was a Vehicle, draw a card.

The engine says it looks for: `sacrifice`, `death-trigger`, `vehicles`

**P103a** — for `sacrifice` the engine would bring:
**Baron Bertram Graywater** {2}{W}{B} — Legendary Creature — Vampire Noble 3/4
> Whenever one or more tokens you control enter, create a 1/1 black Vampire Rogue creature token with lifelink. This ability triggers only once each turn.
> {1}{B}, Sacrifice another creature or artifact: Draw a card.

**P103b** — for `sacrifice` the engine would bring:
**Hornet Harasser** {2}{B}{B} — Creature — Goblin Shaman 2/2
> When this creature dies, target creature gets -2/-2 until end of turn.

**P103c** — for `vehicles` the engine would bring:
**Irontread Crusher** {4} — Artifact — Vehicle 6/6
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P103d** — for `vehicles` the engine would bring:
**Mole Module** {5} — Artifact — Vehicle 6/6
> Menace
> Whenever this Vehicle deals combat damage to a player, mill four cards. You may put a permanent card from among them onto the battlefield.
> Crew 2

**P103e** — for `death-trigger` the engine would bring:
**Maalfeld Twins** {5}{B} — Creature — Zombie 4/4
> When this creature dies, create two 2/2 black Zombie creature tokens.

**P103f** — for `death-trigger` the engine would bring:
**Morcant's Loyalist** {1}{B}{G} — Creature — Elf Warrior 3/2
> Other Elves you control get +1/+1.
> When this creature dies, return another target Elf card from your graveyard to your hand.

---

### C104
**Harness by Force** {1}{R}{R} — Sorcery
> Strive — This spell costs {2}{R} more to cast for each target beyond the first.
> Gain control of any number of target creatures until end of turn. Untap those creatures. They gain haste until end of turn.

The engine says it looks for: `sac-outlet`

**P104a** — for `sac-outlet` the engine would bring:
**Rune-Brand Juggler** {B}{R} — Creature — Human Shaman 2/2
> When this creature enters, suspect up to one target creature you control. (A suspected creature has menace and can't block.)
> {3}{B}{R}, Sacrifice a suspected creature: Target creature gets -5/-5 until end of turn.

**P104b** — for `sac-outlet` the engine would bring:
**Final Flare** {2}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature or enchantment.
> Final Flare deals 5 damage to target creature.

---

### C105
**Back in Town** {X}{2}{B} — Sorcery
> Return X target outlaw creature cards from your graveyard to the battlefield. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

The engine says it looks for: `tribe-assassin|mercenary|pirate|rogue|warlock`, `mill`, `discard`

**P105a** — for `discard` the engine would bring:
**Liliana of the Veil** {1}{B}{B} — Legendary Planeswalker — Liliana
> +1: Each player discards a card.
> −2: Target player sacrifices a creature.
> −6: Separate all permanents target player controls into two piles. That player sacrifices all permanents in the pile of their choice.

**P105b** — for `discard` the engine would bring:
**Lim-Dûl's Paladin** {2}{B}{R} — Creature — Human Knight 0/3
> Trample
> At the beginning of your upkeep, you may discard a card. If you don't, sacrifice this creature and draw a card.
> Whenever this creature becomes blocked, it gets +6/+3 until end of turn.
> Whenever this creature attacks and isn't blocked, it assigns no combat damage this turn and defending player loses 4 life.

**P105c** — for `mill` the engine would bring:
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

**P105d** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P105e** — for `tribe-assassin|mercenary|pirate|rogue|warlock` the engine would bring:
**Gonti, Canny Acquisitor** {2}{B}{G}{U} — Legendary Creature — Aetherborn Rogue 5/5
> Spells you cast but don't own cost {1} less to cast.
> Whenever one or more creatures you control deal combat damage to a player, look at the top card of that player's library, then exile it face down. You may play that card for as long as it remains exiled, and mana of any type can be spent to cast that spell.

**P105f** — for `tribe-assassin|mercenary|pirate|rogue|warlock` the engine would bring:
**Gas Guzzler** {B} — Creature — Vampire Rogue 2/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> This creature enters tapped.
> Max speed — {B}, Sacrifice another creature or Vehicle: Draw a card.

---

### C106
**High Sentinels of Arashin** {3}{W} — Creature — Bird Soldier 3/4
> Flying
> This creature gets +1/+1 for each other creature you control with a +1/+1 counter on it.
> {3}{W}: Put a +1/+1 counter on target creature.

The engine says it looks for: `counters`

**P106a** — for `counters` the engine would bring:
**Abzan Charm** {W}{B}{G} — Instant
> Choose one —
> • Exile target creature with power 3 or greater.
> • You draw two cards and you lose 2 life.
> • Distribute two +1/+1 counters among one or two target creatures.

**P106b** — for `counters` the engine would bring:
**Myr Prototype** {5} — Artifact Creature — Myr 2/2
> At the beginning of your upkeep, put a +1/+1 counter on this creature.
> This creature can't attack or block unless you pay {1} for each +1/+1 counter on it.

---

### C107
**Common Crook** {1}{B} — Creature — Human Rogue Villain 2/2
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `sac-outlet`

**P107a** — for `sac-outlet` the engine would bring:
**Eaten Alive** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or pay {3}{B}.
> Exile target creature or planeswalker.

**P107b** — for `sac-outlet` the engine would bring:
**Ichor Explosion** {5}{B}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> All creatures get -X/-X until end of turn, where X is the sacrificed creature's power.

---

### C108
**Practiced Offense** {2}{W} — Sorcery
> Put a +1/+1 counter on each creature target player controls. Target creature gains your choice of double strike or lifelink until end of turn.
> Flashback {1}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P108a** — for `discard` the engine would bring:
**Urza's Tome** {2} — Artifact — Book
> {3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

**P108b** — for `discard` the engine would bring:
**Fodder Tosser** {3} — Artifact
> {T}, Discard a card: This artifact deals 2 damage to target player or planeswalker.

**P108c** — for `mill` the engine would bring:
**Wondrous Crucible** {7} — Artifact
> Permanents you control have ward {2}.
> At the beginning of your end step, mill two cards, then exile a nonland card at random from your graveyard. Copy it. You may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

**P108d** — for `mill` the engine would bring:
**Airlift Chaplain** {2}{W} — Creature — Human Cleric 1/1
> Flying
> When this creature enters, mill three cards. You may put a Plains card or a creature card with mana value 3 or less from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

---

### C109
**Shaile, Dean of Radiance // Embrose, Dean of Shadow** {1}{W} — Legendary Creature — Bird Cleric // Legendary Creature — Human Warlock 1/1
> Flying, vigilance
> {T}: Put a +1/+1 counter on each creature that entered the battlefield under your control this turn. // {T}: Put a +1/+1 counter on another target creature, then Embrose deals 2 damage to that creature.
> Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

The engine says it looks for: `counters`, `sacrifice`, `tokens`

**P109a** — for `counters` the engine would bring:
**Ghost Lantern // Bind Spirit** {B} // {1}{B} — Artifact — Equipment // Instant — Adventure
> Whenever a creature you control dies, put a +1/+1 counter on equipped creature.
> Equip {1} // Return target creature card from your graveyard to your hand. (Then exile this card. You may cast the artifact later from exile.)

**P109b** — for `counters` the engine would bring:
**Hero of Bretagard** {2}{W} — Creature — Human Warrior 1/1
> Whenever one or more cards are put into exile from your hand or a spell or ability you control exiles one or more permanents from the battlefield, put that many +1/+1 counters on this creature.
> As long as this creature has five or more counters on it, it has flying and is an Angel in addition to its other types.
> As long as this creature has ten or more counters on it, it has indestructible and is a God in addition to its other types.

**P109c** — for `sacrifice` the engine would bring:
**Ramirez DePietro, Pillager** {2}{U}{B} — Legendary Creature — Human Pirate 4/3
> When Ramirez DePietro enters, you lose 2 life and create two Treasure tokens.
> Whenever one or more Pirates you control deal combat damage to a player, exile the top card of that player's library. You may cast that card for as long as it remains exiled.

**P109d** — for `sacrifice` the engine would bring:
**Steadfast Sentinel** {3}{W} — Creature — Human Cleric 2/3
> Vigilance
> Eternalize {4}{W}{W} ({4}{W}{W}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Cleric with no mana cost. Eternalize only as a sorcery.)

**P109e** — for `tokens` the engine would bring:
**Gideon's Phalanx** {5}{W}{W} — Instant
> Create four 2/2 white Knight creature tokens with vigilance.
> Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, creatures you control gain indestructible until end of turn.

**P109f** — for `tokens` the engine would bring:
**Wedding Announcement // Wedding Festivity** {2}{W} — Enchantment // Enchantment
> At the beginning of your end step, put an invitation counter on this enchantment. If you attacked with two or more creatures this turn, draw a card. Otherwise, create a 1/1 white Human creature token. Then if this enchantment has three or more invitation counters on it, transform it. // Creatures you control get +1/+1.

---

### C110
**Evolution Witness** {2}{G} — Creature — Elf Shaman Mutant 2/1
> {1}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
> Whenever one or more +1/+1 counters are put on this creature, return target permanent card from your graveyard to your hand.

The engine says it looks for: `counters`, `mill`, `discard`

**P110a** — for `counters` the engine would bring:
**Sumala Sentry** {G}{W} — Creature — Elf Archer 1/3
> Reach
> Whenever a face-down permanent you control is turned face up, put a +1/+1 counter on it and a +1/+1 counter on this creature.

**P110b** — for `counters` the engine would bring:
**Rhizome Lurcher** {2}{B}{G} — Creature — Fungus Zombie 2/2
> Undergrowth — This creature enters with a number of +1/+1 counters on it equal to the number of creature cards in your graveyard.

**P110c** — for `discard` the engine would bring:
**Crashing Centaur** {4}{G}{G} — Creature — Centaur 3/4
> {G}, Discard a card: This creature gains trample until end of turn.
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +2/+2 and has shroud. (It can't be the target of spells or abilities.)

**P110d** — for `discard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P110e** — for `mill` the engine would bring:
**Seedship Broodtender** {B}{G} — Creature — Insect Citizen 2/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{B}{G}, Sacrifice this creature: Return target creature or Spacecraft card from your graveyard to the battlefield. Activate only as a sorcery.

**P110f** — for `mill` the engine would bring:
**Temporal Conqueror** {2}{G} — Creature — Na'kuhl Warrior 2/3
> When this creature enters, mill three cards. Then return a land card from your graveyard to your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C111
**Wanderwine Prophets** {4}{U}{U} — Creature — Merfolk Wizard 4/4
> Champion a Merfolk (When this enters, sacrifice it unless you exile another Merfolk you control. When this leaves the battlefield, that card returns to the battlefield.)
> Whenever this creature deals combat damage to a player, you may sacrifice a Merfolk. If you do, take an extra turn after this one.

The engine says it looks for: `sacrifice`, `tribe-merfolk`, `evasion-granting`

**P111a** — for `tribe-merfolk` the engine would bring:
**Skyclave Aerialist // Skyclave Invader** {1}{U} — Creature — Merfolk Scout // Creature — Phyrexian Merfolk Scout 2/1
> Flying
> {4}{G/P}: Transform this creature. Activate only as a sorcery. ({G/P} can be paid with either {G} or 2 life.) // Flying
> When this creature transforms into Skyclave Invader, look at the top card of your library. If it's a land card, you may put it onto the battlefield. If you don't put the card onto the battlefield, put it into your hand.

**P111b** — for `tribe-merfolk` the engine would bring:
**Frostwind Invoker** {4}{U} — Creature — Merfolk Wizard 3/3
> Flying
> {8}: Creatures you control gain flying until end of turn.

**P111c** — for `sacrifice` the engine would bring:
**Mindeye Drake** {4}{U} — Creature — Drake 2/5
> Flying
> When this creature dies, target player mills five cards.

**P111d** — for `sacrifice` the engine would bring:
**Emrakul's Messenger** {1}{U} — Creature — Eldrazi Faerie Rogue 2/1
> Devoid (This card has no color.)
> Flying
> Whenever you draw your second card each turn, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

**P111e** — for `evasion-granting` the engine would bring:
**Maximize Altitude** {U} — Sorcery
> Target creature gets +1/+1 and gains flying until end of turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P111f** — for `evasion-granting` the engine would bring:
**Flitterstep Eidolon** {1}{U} — Enchantment Creature — Spirit 1/1
> Bestow {5}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> This creature can't be blocked.
> Enchanted creature gets +1/+1 and can't be blocked.

---

### C112
**Pheres-Band Thunderhoof** {4}{G} — Creature — Centaur Warrior 3/4
> Heroic — Whenever you cast a spell that targets this creature, put two +1/+1 counters on this creature.

The engine says it looks for: `heroic`

**P112a** — for `heroic` the engine would bring:
**Blitzball Shot** {1}{G} — Instant
> Target creature gets +3/+3 and gains trample until end of turn.

**P112b** — for `heroic` the engine would bring:
**Maze's Mantle** {2}{G} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, if enchanted creature has toxic, that creature gains hexproof until end of turn.
> Enchanted creature gets +2/+2.

---

### C113
**Ruthless Negotiation** {B} — Sorcery
> Target opponent exiles a card from their hand. If this spell was cast from a graveyard, draw a card.
> Flashback {4}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P113a** — for `discard` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P113b** — for `discard` the engine would bring:
**Hollow Marauder** {6}{B} — Creature — Specter Rogue 4/2
> This spell costs {1} less to cast for each creature card in your graveyard.
> Flying
> When this creature enters, any number of target opponents each discard a card. For each of those opponents who didn't discard a card with mana value 4 or greater, draw a card.

**P113c** — for `mill` the engine would bring:
**Dark Matter Manipulator** {B} — Creature — Human Warlock 1/2
> When this creature enters, mill three cards.
> This creature gets +2/+0 for every seven cards in your graveyard.

**P113d** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

---

### C114
**Ecstatic Awakener // Awoken Demon** {B} — Creature — Human Wizard // Creature — Demon 1/1
> {2}{B}, Sacrifice another creature: Draw a card, then transform this creature. Activate only once each turn. // 

The engine says it looks for: `death-trigger`, `tokens`

**P114a** — for `tokens` the engine would bring:
**Thalisse, Reverent Medium** {3}{W}{B} — Legendary Creature — Human Cleric 3/4
> At the beginning of each end step, create X 1/1 white Spirit creature tokens with flying, where X is the number of tokens you created this turn.

**P114b** — for `tokens` the engine would bring:
**Angrath, Captain of Chaos** {2}{B/R}{B/R} — Legendary Planeswalker — Angrath
> Creatures you control have menace.
> −2: Amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P114c** — for `death-trigger` the engine would bring:
**Grakmaw, Skyclave Ravager** {1}{B}{G} — Legendary Creature — Hydra Horror 0/0
> Grakmaw enters with three +1/+1 counters on it.
> Whenever another creature you control dies, if it had a +1/+1 counter on it, put a +1/+1 counter on Grakmaw.
> When Grakmaw dies, create an X/X black and green Hydra creature token, where X is the number of +1/+1 counters on Grakmaw.

**P114d** — for `death-trigger` the engine would bring:
**Common Crook** {1}{B} — Creature — Human Rogue Villain 2/2
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C115
**Thor, God of Thunder** {3}{R}{R} — Legendary Creature — God Warrior Hero 5/5
> Flying
> When Thor enters, exile target Equipment, instant, or sorcery card from your graveyard. Until the end of your next turn, you may play that card.
> Whenever you cast a noncreature spell, Thor deals damage equal to that spell's mana value to any target.

The engine says it looks for: `spells`, `equipment`

**P115a** — for `equipment` the engine would bring:
**Inventor's Axe** {R} — Artifact — Equipment
> Flash
> When this Equipment enters, you get {E}{E} (two energy counters).
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +2/+0.
> Equip—Pay {E}{E}.

**P115b** — for `equipment` the engine would bring:
**Skinwing** {4} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +2/+2 and has flying.
> Equip {6}

**P115c** — for `spells` the engine would bring:
**Explosive Shot** {1}{R} — Sorcery
> Explosive Shot deals 4 damage to target creature.

**P115d** — for `spells` the engine would bring:
**Burning Cloak** {R} — Sorcery
> Target creature gets +2/+0 until end of turn. Burning Cloak deals 2 damage to that creature.

---

### C116
**Digsite Conservator** {2} — Artifact Creature — Gnome 2/1
> Sacrifice this creature: Exile up to four target cards from a single graveyard. Activate only as a sorcery.
> When this creature dies, you may pay {4}. If you do, discover 4. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

The engine says it looks for: `sac-outlet`

**P116a** — for `sac-outlet` the engine would bring:
**Etchings of the Chosen** {1}{W}{B} — Enchantment
> As this enchantment enters, choose a creature type.
> Creatures you control of the chosen type get +1/+1.
> {1}, Sacrifice a creature of the chosen type: Target creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P116b** — for `sac-outlet` the engine would bring:
**Witch's Cauldron** {B} — Artifact
> {1}{B}, {T}, Sacrifice a creature: You gain 1 life and draw a card.

---

### C117
**Corpse Traders** {3}{B} — Creature — Human Rogue 3/3
> {2}{B}, Sacrifice a creature: Target opponent reveals their hand. You choose a card from it. That player discards that card. Activate only as a sorcery.

The engine says it looks for: `death-trigger`, `tokens`

**P117a** — for `tokens` the engine would bring:
**Way of the Necromancer** {1}{B} — Legendary Enchantment
> When Way of the Necromancer enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Whenever a creature you control dies, put a loyalty counter on each planeswalker you control.

**P117b** — for `tokens` the engine would bring:
**Madame Hydra** {2}{B}{R} — Legendary Creature — Human Villain 2/3
> Whenever you cast a Villain spell, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

**P117c** — for `death-trigger` the engine would bring:
**Mister Gutsy** {2} — Artifact Creature — Robot Soldier 1/1
> Whenever you cast an Aura or Equipment spell, put a +1/+1 counter on this creature.
> When this creature dies, create X Junk tokens, where X is the number of +1/+1 counters on it. (They're artifacts with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

**P117d** — for `death-trigger` the engine would bring:
**Doomed Dissenter** {1}{B} — Creature — Human 1/1
> When this creature dies, create a 2/2 black Zombie creature token.

---

### C118
**Raven Guild Initiate** {2}{U} — Creature — Human Wizard 1/4
> Morph—Return a Bird you control to its owner's hand. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

The engine says it looks for: `tribe-bird`, `morph`

**P118a** — for `morph` the engine would bring:
**Glacial Stalker** {5}{U} — Creature — Elemental 4/5
> Morph {4}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P118b** — for `morph` the engine would bring:
**Icefeather Aven** {G}{U} — Creature — Bird Shaman 2/2
> Flying
> Morph {1}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, you may return another target creature to its owner's hand.

**P118c** — for `tribe-bird` the engine would bring:
**Echo Inspector** {3}{U} — Creature — Bird Rogue 2/3
> Flying
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P118d** — for `tribe-bird` the engine would bring:
**Frost Raptor** {2}{U} — Snow Creature — Bird 2/2
> Flying
> {S}{S}: This creature gains shroud until end of turn. ({S} can be paid with one mana from a snow source. A creature with shroud can't be the target of spells or abilities.)

---

### C119
**Thriving Skyclaw** {2}{R}{R} — Creature — Cat Dragon 3/2
> Flying
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Whenever this creature attacks, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on it.

The engine says it looks for: `energy`

**P119a** — for `energy` the engine would bring:
**Inventor's Axe** {R} — Artifact — Equipment
> Flash
> When this Equipment enters, you get {E}{E} (two energy counters).
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +2/+0.
> Equip—Pay {E}{E}.

**P119b** — for `energy` the engine would bring:
**Harnessed Lightning** {1}{R} — Instant
> Choose target creature. You get {E}{E}{E} (three energy counters), then you may pay any amount of {E}. Harnessed Lightning deals that much damage to that creature.

---

### C120
**Arcane Heist** {2}{U}{U} — Sorcery
> You may cast target instant or sorcery card from an opponent's graveyard without paying its mana cost. If that spell would be put into their graveyard, exile it instead.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

The engine says it looks for: `fliers`, `evasion-granting`

**P120a** — for `evasion-granting` the engine would bring:
**Predator, Flagship** {5} — Legendary Artifact
> {2}: Target creature gains flying until end of turn.
> {5}, {T}: Destroy target creature with flying.

**P120b** — for `evasion-granting` the engine would bring:
**Tatyova, Steward of Tides** {G}{G}{U} — Legendary Creature — Merfolk Druid 3/3
> Land creatures you control have flying.
> Whenever a land you control enters, if you control seven or more lands, up to one target land you control becomes a 3/3 Elemental creature with haste. It's still a land.

**P120c** — for `fliers` the engine would bring:
**Shadowstorm Vizier** {U}{B} — Creature — Human Cleric 1/3
> Flying
> Whenever you cycle or discard a card, this creature gets +1/+1 until end of turn.

**P120d** — for `fliers` the engine would bring:
**Oboro Breezecaller** {1}{U} — Creature — Moonfolk Wizard 1/1
> Flying
> {2}, Return a land you control to its owner's hand: Untap target land.
