# Pairing audit cycle-007, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-007/A1.txt.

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

### C021
**Apocalypse Runner** {2}{B}{R} — Artifact — Vehicle 6/5
> {T}: Target creature you control with power 2 or less gains lifelink until end of turn and can't be blocked this turn.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `has:creature+pow<=2`

**P021a** — for `has:creature+pow<=2` the engine would bring:
**Rabid Rats** {1}{B} — Creature — Rat 1/1
> {T}: Target blocking creature gets -1/-1 until end of turn.

**P021b** — for `has:creature+pow<=2` the engine would bring:
**Brimstone Mage** {2}{R} — Creature — Human Shaman 2/2
> Level up {3}{R} ({3}{R}: Put a level counter on this. Level up only as a sorcery.)
> LEVEL 1-2
> 2/3
> {T}: This creature deals 1 damage to any target.
> LEVEL 3+
> 2/4
> {T}: This creature deals 3 damage to any target.

---

### C022
**Lightwheel Enhancements** {W} — Enchantment — Aura
> Enchant creature or Vehicle
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Enchanted permanent gets +1/+1 and has vigilance.
> Max speed — You may cast this card from your graveyard.

The engine says it looks for: `discard`, `mill`, `speed`, `vehicles`

**P022a** — for `mill` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

**P022b** — for `mill` the engine would bring:
**Devoted Grafkeeper // Departed Soulkeeper** {W}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> When this creature enters, mill two cards.
> Whenever you cast a spell from your graveyard, tap target creature you don't control.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> This creature can block only creatures with flying.
> If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

**P022c** — for `discard` the engine would bring:
**Collector's Vault** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P022d** — for `discard` the engine would bring:
**Bag of Holding** {1} — Artifact
> Whenever you discard a card, exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {4}, {T}, Sacrifice this artifact: Return all cards exiled with this artifact to their owner's hand.

**P022e** — for `speed` the engine would bring:
**Walking Sarcophagus** {2} — Artifact Creature — Zombie Cat 2/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — This creature gets +1/+2.

**P022f** — for `speed` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

---

### C023
**Blessing of Frost** {3}{G} — Snow Sorcery
> Distribute X +1/+1 counters among any number of creatures you control, where X is the amount of {S} spent to cast this spell. Then draw a card for each creature you control with power 4 or greater.

The engine says it looks for: `snow`

**P023a** — for `snow` the engine would bring:
**Sculptor of Winter** {1}{G} — Snow Creature — Elf Rogue 2/2
> {T}: Untap target snow land.

**P023b** — for `snow` the engine would bring:
**Svella, Ice Shaper** {1}{R}{G} — Legendary Snow Creature — Troll Warrior 2/4
> {3}, {T}: Create a colorless snow artifact token named Icy Manalith with "{T}: Add one mana of any color."
> {6}{R}{G}, {T}: Look at the top four cards of your library. You may cast a spell from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

---

### C024
**Siona, Captain of the Pyleas** {1}{G}{W} — Legendary Creature — Human Soldier 2/2
> When Siona enters, look at the top seven cards of your library. You may reveal an Aura card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Whenever an Aura you control becomes attached to a creature you control, create a 1/1 white Human Soldier creature token.

The engine says it looks for: `auras`

**P024a** — for `auras` the engine would bring:
**Sigil of the Nayan Gods** {1}{G}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 for each creature you control.
> Cycling {G/W} ({G/W}, Discard this card: Draw a card.)

**P024b** — for `auras` the engine would bring:
**Sangrite Backlash** {B/G}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/-3.

---

### C025
**Borg Scout Sphere** {2}{U} — Artifact — Spacecraft 5/5
> When this Spacecraft enters, draw a card.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
> 6+ | Artifact creatures you control have flying.

The engine says it looks for: `saboteur`, `has:artifact+creature`

**P025a** — for `saboteur` the engine would bring:
**Etrata, Deadly Fugitive** {1}{U}{B} — Legendary Creature — Vampire Assassin 1/4
> Deathtouch
> Face-down creatures you control have "{2}{U}{B}: Turn this creature face up. If you can't, exile it, then you may cast the exiled card without paying its mana cost."
> Whenever an Assassin you control deals combat damage to an opponent, cloak the top card of that player's library.

**P025b** — for `saboteur` the engine would bring:
**Sedraxis Specter** {U}{B}{R} — Creature — Specter 3/2
> Flying
> Whenever this creature deals combat damage to a player, that player discards a card.
> Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P025c** — for `has:artifact+creature` the engine would bring:
**Assembly-Worker** {3} — Artifact Creature — Assembly-Worker 2/2
> {T}: Target Assembly-Worker creature gets +1/+1 until end of turn.

**P025d** — for `has:artifact+creature` the engine would bring:
**Prophet of the Peak** {6} — Artifact Creature — Cat 5/5
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C026
**Overwhelmed Archivist // Archive Haunt** {2}{U} — Creature — Human Wizard // Creature — Spirit Wizard 3/2
> When this creature enters, draw a card, then discard a card.
> Disturb {3}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> Whenever this creature attacks, draw a card, then discard a card.
> If Archive Haunt would be put into a graveyard from anywhere, exile it instead.

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P026a** — for `mill` the engine would bring:
**Song of Stupefaction** {1}{U} — Enchantment — Aura
> Enchant creature or Vehicle
> When this Aura enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
> Fathomless descent — Enchanted permanent gets -X/-0, where X is the number of permanent cards in your graveyard.

**P026b** — for `mill` the engine would bring:
**Enigma Eidolon** {3}{U} — Creature — Spirit 2/2
> {U}, Sacrifice this creature: Target player mills three cards.
> Whenever you cast a multicolored spell, you may return this card from your graveyard to your hand.

**P026c** — for `graveyard-ability` the engine would bring:
**Kitesail Skirmisher** {3}{U} — Creature — Human Pirate 3/1
> Flying
> Whenever this creature attacks, another target creature attacking the same player or planeswalker gains flying until end of turn.
> Encore {4}{U} ({4}{U}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

**P026d** — for `graveyard-ability` the engine would bring:
**Gravestone Strider** {2} — Artifact Creature — Golem 1/3
> {1}: Add one mana of any color. Activate only once each turn.
> {2}, Exile this card from your graveyard: Exile target card from a graveyard.

**P026e** — for `discard` the engine would bring:
**Doc Ock's Henchmen** {2}{U} — Creature — Human Villain 2/1
> Flash
> Whenever this creature attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P026f** — for `discard` the engine would bring:
**Rain of Revelation** {3}{U} — Instant
> Draw three cards, then discard a card.

---

### C027
**Aid the Fallen** {1}{B} — Sorcery
> Choose one or both —
> • Return target creature card from your graveyard to your hand.
> • Return target planeswalker card from your graveyard to your hand.

The engine says it looks for: `mill`, `discard`, `planeswalkers`

**P027a** — for `planeswalkers` the engine would bring:
**Ob Nixilis, the Hate-Twisted** {3}{B}{B} — Legendary Planeswalker — Nixilis
> Whenever an opponent draws a card, Ob Nixilis deals 1 damage to that player.
> −2: Destroy target creature. Its controller draws two cards.

**P027b** — for `planeswalkers` the engine would bring:
**Nissa of Shadowed Boughs** {2}{B}{G} — Legendary Planeswalker — Nissa
> Landfall — Whenever a land you control enters, put a loyalty counter on Nissa.
> +1: Untap target land you control. You may have it become a 3/3 Elemental creature with haste and menace until end of turn. It's still a land.
> −5: You may put a creature card with mana value less than or equal to the number of lands you control onto the battlefield from your hand or graveyard with two +1/+1 counters on it.

**P027c** — for `mill` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

**P027d** — for `mill` the engine would bring:
**Scarblade Scout** {1}{B} — Creature — Elf Scout 2/2
> Lifelink
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)

**P027e** — for `discard` the engine would bring:
**Volrath's Dungeon** {2}{B}{B} — Enchantment
> Pay 5 life: Destroy this enchantment. Any player may activate this ability but only during their turn.
> Discard a card: Target player puts a card from their hand on top of their library. Activate only as a sorcery.

**P027f** — for `discard` the engine would bring:
**Emmessi Tome** {4} — Artifact — Book
> {5}, {T}: Draw two cards, then discard a card.

---

### C028
**Fungal Behemoth** {3}{G} — Creature — Fungus */*
> Fungal Behemoth's power and toughness are each equal to the number of +1/+1 counters on creatures you control.
> Suspend X—{X}{G}{G}. X can't be 0. (Rather than cast this card from your hand, you may pay {X}{G}{G} and exile it with X time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
> Whenever a time counter is removed from this card while it's exiled, you may put a +1/+1 counter on target creature.

The engine says it looks for: `counters`

**P028a** — for `counters` the engine would bring:
**Forerunner of the Heralds** {3}{G} — Creature — Merfolk Scout 3/2
> When this creature enters, you may search your library for a Merfolk card, reveal it, then shuffle and put that card on top.
> Whenever another Merfolk you control enters, put a +1/+1 counter on this creature.

**P028b** — for `counters` the engine would bring:
**Skyreach Manta** {5} — Artifact Creature — Fish 0/0
> Sunburst (This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.)
> Flying

---

### C029
**Shalai and Hallar** {1}{R}{G}{W} — Legendary Creature — Angel Elf 3/3
> Flying, vigilance
> Whenever one or more +1/+1 counters are put on a creature you control, Shalai and Hallar deals that much damage to target opponent.

The engine says it looks for: `counters`, `proliferate`

**P029a** — for `proliferate` the engine would bring:
**Contagion Engine** {6} — Artifact
> When this artifact enters, put a -1/-1 counter on each creature target player controls.
> {4}, {T}: Proliferate twice. (Choose any number of permanents and/or players, then give each another counter of each kind already there. Then do it again.)

**P029b** — for `proliferate` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P029c** — for `counters` the engine would bring:
**Hunting Moa** {2}{G} — Creature — Bird Beast 3/2
> Echo {2}{G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> When this creature enters or dies, put a +1/+1 counter on target creature.

**P029d** — for `counters` the engine would bring:
**Rhizome Lurcher** {2}{B}{G} — Creature — Fungus Zombie 2/2
> Undergrowth — This creature enters with a number of +1/+1 counters on it equal to the number of creature cards in your graveyard.

---

### C030
**Gatewatch Beacon** {2}{W} — Artifact
> This artifact enters with three loyalty counters on it.
> {T}: Add {W}.
> Whenever a planeswalker you control enters, if this artifact has loyalty counters on it, you may move a loyalty counter from this artifact onto that planeswalker.

The engine says it looks for: `planeswalkers`

**P030a** — for `planeswalkers` the engine would bring:
**Elspeth, Sun's Nemesis** {2}{W}{W} — Legendary Planeswalker — Elspeth
> −1: Up to two target creatures you control each get +2/+1 until end of turn.
> −2: Create two 1/1 white Human Soldier creature tokens.
> −3: You gain 5 life.
> Escape—{4}{W}{W}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P030b** — for `planeswalkers` the engine would bring:
**The Wanderer** {3}{W} — Legendary Planeswalker
> Prevent all noncombat damage that would be dealt to you and other permanents you control.
> −2: Exile target creature with power 4 or greater.

---

### C031
**Hexgold Slith** {1}{W} — Creature — Slith 2/1
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, it gains first strike until end of turn.
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

The engine says it looks for: `evasion-granting`

**P031a** — for `evasion-granting` the engine would bring:
**Manifold Key** {1} — Artifact
> {1}, {T}: Untap another target artifact.
> {3}, {T}: Target creature can't be blocked this turn.

**P031b** — for `evasion-granting` the engine would bring:
**Hexgold Hoverwings** {3}{W} — Artifact — Equipment
> For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
> Equipped creature has flying.
> Creatures you control that are equipped get +1/+0.
> Equip {2}{W}

---

### C032
**Hulkbuster Armor** {4} — Legendary Artifact — Equipment
> Equipped creature has base power and toughness 9/9 and has flying.
> Equip Hero {3}
> Equip {6}

The engine says it looks for: `tribe-hero`, `saboteur`

**P032a** — for `tribe-hero` the engine would bring:
**Moritte of the Frost** {2}{G}{U}{U} — Legendary Snow Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> You may have Moritte enter as a copy of a permanent you control, except it's legendary and snow in addition to its other types and, if it's a creature, it enters with two additional +1/+1 counters on it and has changeling.

**P032b** — for `tribe-hero` the engine would bring:
**Webweaver Changeling** {3}{G}{G} — Creature — Shapeshifter 3/5
> Changeling (This card is every creature type.)
> Reach
> When this creature enters, if there are three or more creature cards in your graveyard, you gain 5 life.

**P032c** — for `saboteur` the engine would bring:
**Lyra, Tolarian Archangel** {1}{U}{U} — Legendary Creature — Angel Wizard 3/3
> Flying
> At the beginning of each end step, if you've drawn three or more cards this turn, create a 3/3 blue Angel creature token with flying.
> {3}{U}{U}: Until end of turn, whenever Lyra deals combat damage to a player, draw two cards.

**P032d** — for `saboteur` the engine would bring:
**Sauron, the Dark Lord** {3}{U}{B}{R} — Legendary Creature — Avatar Horror 7/6
> Ward—Sacrifice a legendary artifact or legendary creature.
> Whenever an opponent casts a spell, amass Orcs 1.
> Whenever an Army you control deals combat damage to a player, the Ring tempts you.
> Whenever the Ring tempts you, you may discard your hand. If you do, draw four cards.

---

### C033
**U.S.S. Excelsior, Cutting Edge** {3}{W} — Legendary Artifact — Spacecraft 4/4
> When U.S.S. Excelsior enters, destroy target tapped creature an opponent controls.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
> 8+ | Flying

The engine says it looks for: `tapper`

**P033a** — for `tapper` the engine would bring:
**Stern Constable** {W} — Creature — Human Soldier 1/1
> {T}, Discard a card: Tap target creature.

**P033b** — for `tapper` the engine would bring:
**Depose // Deploy** {1}{W/U} // {2}{W}{U} — Instant // Instant
> Tap target creature.
> Draw a card. // Create two 1/1 colorless Thopter artifact creature tokens with flying, then you gain 1 life for each creature you control.

---

### C034
**Covetous Castaway // Ghostly Castigator** {1}{U} — Creature — Human // Creature — Spirit 1/3
> When this creature dies, mill three cards. (Put the top three cards of your library into your graveyard.)
> Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> When this creature enters, you may shuffle up to three target cards from your graveyard into your library.
> If Ghostly Castigator would be put into a graveyard from anywhere, exile it instead.

The engine says it looks for: `graveyard`, `sac-outlet`, `discard`, `mill`

**P034a** — for `mill` the engine would bring:
**Weight of Memory** {3}{U}{U} — Sorcery
> Draw three cards. Target player mills three cards.

**P034b** — for `mill` the engine would bring:
**Cephalid Illusionist** {1}{U} — Creature — Octopus Wizard 1/1
> Whenever this creature becomes the target of a spell or ability, mill three cards.
> {2}{U}, {T}: Prevent all combat damage that would be dealt to and dealt by target creature you control this turn.

**P034c** — for `graveyard` the engine would bring:
**Trickster's Stratagem** {3}{U} — Sorcery
> The owner of target creature an opponent controls puts it into their library second from the top or on the bottom. Then up to one target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P034d** — for `graveyard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P034e** — for `sac-outlet` the engine would bring:
**Ashnod's Altar** {3} — Artifact
> Sacrifice a creature: Add {C}{C}.

**P034f** — for `sac-outlet` the engine would bring:
**Jason Bright, Glowing Prophet** {2}{U} — Legendary Creature — Zombie Mutant Advisor 2/3
> Whenever a Zombie or Mutant you control dies, if its power was different from its base power, draw a card.
> Come Fly With Me — {2}, Sacrifice a creature: Put a +1/+1 counter on target creature you control. It gains flying until end of turn.

---

### C035
**Rush of Inspiration // Crackling Falls** {1}{U/R}{U/R} — Instant // Land
> Draw two cards. Then discard a card at random unless you pay {E}{E} (two energy counters). // This land enters tapped.
> {T}: Add {U} or {R}.

The engine says it looks for: `energy`

**P035a** — for `energy` the engine would bring:
**Roil Cartographer** {1}{U} — Creature — Merfolk Rogue 1/3
> Landfall — Whenever a land you control enters, you get {E} (an energy counter).
> {T}, Pay six {E}: Draw three cards.

**P035b** — for `energy` the engine would bring:
**Voltaic Brawler** {R}{G} — Creature — Human Warrior 3/2
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}. If you do, it gets +1/+1 and gains trample until end of turn.

---

### C036
**James, Wandering Dad // Follow Him** {2}{U} // {X}{U}{U} — Legendary Creature — Human Scientist // Instant — Adventure 2/4
> {T}: Add {C}{C}. Spend this mana only to activate abilities. // Investigate X times. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `activated-ability`, `mana-sink`

**P036a** — for `activated-ability` the engine would bring:
**Dream Thrush** {1}{U} — Creature — Bird 1/1
> Flying
> {T}: Target land becomes the basic land type of your choice until end of turn.

**P036b** — for `activated-ability` the engine would bring:
**Savage Knuckleblade** {G}{U}{R} — Creature — Ogre Warrior 4/4
> {2}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.
> {2}{U}: Return this creature to its owner's hand.
> {R}: This creature gains haste until end of turn.

**P036c** — for `mana-sink` the engine would bring:
**Oscorp Research Team** {3}{U} — Creature — Human Scientist 1/5
> {6}{U}: Draw two cards.

**P036d** — for `mana-sink` the engine would bring:
**Brawn, Amadeus Cho** {1}{G/U} — Legendary Creature — Gamma Scientist Hero 1/1
> When Brawn enters, draw a card.
> Power-up — {4}{G/U}: Put a +1/+1 counter on Brawn for each card in your hand. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

---

### C037
**Scout for Survivors** {2}{W} — Sorcery
> Return up to three target creature cards with total mana value 3 or less from your graveyard to the battlefield. Put a +1/+1 counter on each of them.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv<=1`

**P037a** — for `discard` the engine would bring:
**Emmessi Tome** {4} — Artifact — Book
> {5}, {T}: Draw two cards, then discard a card.

**P037b** — for `discard` the engine would bring:
**Balancing Act** {2}{W}{W} — Sorcery
> Each player chooses a number of permanents they control equal to the number of permanents controlled by the player who controls the fewest, then sacrifices the rest. Each player discards cards the same way.

**P037c** — for `has:creature+mv<=1` the engine would bring:
**City Pigeon** {W} — Creature — Bird 1/1
> Flying
> When this creature leaves the battlefield, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P037d** — for `has:creature+mv<=1` the engine would bring:
**Trained Caracal** {W} — Creature — Cat 1/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)

**P037e** — for `graveyard` the engine would bring:
**Wandering Champion** {1}{W} — Creature — Human Monk 3/1
> Whenever this creature deals combat damage to a player, if you control a blue or red permanent, you may discard a card. If you do, draw a card.

**P037f** — for `graveyard` the engine would bring:
**Foraging Wickermaw** {2} — Artifact Creature — Scarecrow 1/3
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {1}: Add one mana of any color. This creature becomes that color until end of turn. Activate only once each turn.

---

### C038
**Necrogoyf** {3}{B}{B} — Creature — Lhurgoyf */4
> Necrogoyf's power is equal to the number of creature cards in all graveyards.
> At the beginning of each player's upkeep, that player discards a card.
> Madness {1}{B}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

The engine says it looks for: `discard`, `mill`

**P038a** — for `mill` the engine would bring:
**Dawnhand Eulogist** {3}{B} — Creature — Elf Warlock 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill three cards. Then if there is an Elf card in your graveyard, each opponent loses 2 life and you gain 2 life. (To mill three cards, put the top three cards of your library into your graveyard.)

**P038b** — for `mill` the engine would bring:
**Corpse Churn** {1}{B} — Instant
> Mill three cards, then you may return a creature card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

**P038c** — for `discard` the engine would bring:
**Doom Foretold** {2}{W}{B} — Enchantment
> At the beginning of each player's upkeep, that player sacrifices a nonland, nontoken permanent of their choice. If that player can't, they discard a card, they lose 2 life, you draw a card, you gain 2 life, you create a 2/2 white Knight creature token with vigilance, then you sacrifice this enchantment.

**P038d** — for `discard` the engine would bring:
**Minion Missile** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or discard a card.
> Destroy target creature. Minion Missile deals 2 damage to that creature's controller.

---

### C039
**Deepwood Drummer** {1}{G} — Creature — Human Spellshaper 1/1
> {G}, {T}, Discard a card: Target creature gets +2/+2 until end of turn.

The engine says it looks for: `graveyard-ability`

**P039a** — for `graveyard-ability` the engine would bring:
**Jungle Creeper** {1}{B}{G} — Creature — Elemental 3/3
> {3}{B}{G}: Return this card from your graveyard to your hand.

**P039b** — for `graveyard-ability` the engine would bring:
**Rise of the Ants** {4}{G}{G} — Sorcery
> Create two 3/3 green Insect creature tokens. You gain 2 life.
> Flashback {6}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C040
**Feed the Cycle** {1}{B} — Instant
> As an additional cost to cast this spell, forage or pay {B}. (To forage, exile three cards from your graveyard or sacrifice a Food.)
> Destroy target creature or planeswalker.

The engine says it looks for: `graveyard`, `food`, `mill`

**P040a** — for `graveyard` the engine would bring:
**Thought Erasure** {U}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
> Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P040b** — for `graveyard` the engine would bring:
**Alpharael, Dreaming Acolyte** {1}{U}{B} — Legendary Creature — Human Cleric 2/3
> When Alpharael enters, draw two cards. Then discard two cards unless you discard an artifact card.
> During your turn, Alpharael has deathtouch.

**P040c** — for `mill` the engine would bring:
**Daggerfang Duo** {2}{B} — Creature — Rat Squirrel 3/2
> Deathtouch
> When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P040d** — for `mill` the engine would bring:
**Void Extrapolator // Omit Variables** {1}{B} // {U/B} — Creature — Aetherborn Warlock // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> Threshold — This creature gets +1/+1 as long as there are seven or more cards in your graveyard. // Mill three cards. (Put the top three cards of your library into your graveyard.)

**P040e** — for `food` the engine would bring:
**Voracious Fell Beast** {4}{B}{B} — Creature — Drake Beast 4/4
> Flying
> When this creature enters, each opponent sacrifices a creature of their choice. Create a Food token for each creature sacrificed this way. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P040f** — for `food` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

---

### C041
**Reptilian Recruiter** {3}{R}{R} — Creature — Lizard Warrior 4/2
> Trample
> When this creature enters, choose target creature. If that creature's power is 2 or less or if you control another Lizard, gain control of that creature until end of turn, untap it, and it gains haste until end of turn.

The engine says it looks for: `tribe-lizard`, `sac-outlet`

**P041a** — for `sac-outlet` the engine would bring:
**Scorched Rusalka** {R} — Creature — Spirit 1/1
> {R}, Sacrifice a creature: This creature deals 1 damage to target player or planeswalker.

**P041b** — for `sac-outlet` the engine would bring:
**Hobblefiend** {1}{R} — Creature — Devil 2/1
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> {1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

**P041c** — for `tribe-lizard` the engine would bring:
**Lathnu Sailback** {4}{R} — Creature — Lizard 5/4
> 

**P041d** — for `tribe-lizard` the engine would bring:
**Jund Sojourners** {B}{R}{G} — Creature — Lizard Shaman 3/2
> When you cycle this card and when this creature dies, you may have it deal 1 damage to any target.
> Cycling {2}{R} ({2}{R}, Discard this card: Draw a card.)

---

### C042
**Kickoff Celebrations** {1}{R} — Enchantment
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this enchantment enters, you may discard a card. If you do, draw two cards.
> Max speed — Sacrifice this enchantment: Creatures and Vehicles you control gain haste until end of turn.

The engine says it looks for: `speed`, `graveyard-ability`

**P042a** — for `speed` the engine would bring:
**Outpace Oblivion** {2}{R} — Enchantment
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this enchantment enters, it deals 5 damage to up to one target creature or planeswalker.
> {2}, Sacrifice this enchantment: It deals 2 damage to each player who doesn't have max speed.

**P042b** — for `speed` the engine would bring:
**Samut, the Driving Force** {3}{R}{G}{W} — Legendary Creature — Human Warrior Cleric 4/5
> First strike, vigilance, haste
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Other creatures you control get +X/+0, where X is your speed.
> Noncreature spells you cast cost {X} less to cast, where X is your speed.

**P042c** — for `graveyard-ability` the engine would bring:
**Satyr's Cunning** {R} — Sorcery
> Create a 1/1 red Satyr creature token with "This token can't block."
> Escape—{2}{R}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P042d** — for `graveyard-ability` the engine would bring:
**Electric Revelation** {2}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

---

### C043
**Thanos, Death's Consort** {2}{B}{B} — Legendary Creature — Eternal Villain 3/3
> Lifelink
> Whenever another creature dies, put a +1/+1 counter on Thanos.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P043a** — for `sac-outlet` the engine would bring:
**Silence the Echo** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or planeswalker or pay {3}.
> Destroy target creature or planeswalker.

**P043b** — for `sac-outlet` the engine would bring:
**June, Bounty Hunter** {1}{B} — Legendary Creature — Human Mercenary 2/2
> June can't be blocked as long as you've drawn two or more cards this turn.
> {1}, Sacrifice another creature: Create a Clue token. Activate only during your turn. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P043c** — for `sacrifice` the engine would bring:
**Agents of HYDRA** {1}{B} — Creature — Human Spy Villain 1/1
> When this creature dies, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

**P043d** — for `sacrifice` the engine would bring:
**Starscape Cleric** {1}{B} — Creature — Bat Cleric 2/1
> Offspring {2}{B} (You may pay an additional {2}{B} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> Flying
> This creature can't block.
> Whenever you gain life, each opponent loses 1 life.

---

### C044
**Diregraf Rebirth** {3}{B}{G} — Sorcery
> This spell costs {1} less to cast for each creature that died this turn.
> Return target creature card from your graveyard to the battlefield.
> Flashback {5}{B}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `graveyard`, `sacrifice`, `discard`, `mill`

**P044a** — for `sacrifice` the engine would bring:
**Debtors' Transport** {5}{B} — Creature — Thrull 5/3
> Afterlife 2 (When this creature dies, create two 1/1 white and black Spirit creature tokens with flying.)

**P044b** — for `sacrifice` the engine would bring:
**Gothmog, Morgul Lieutenant** {3}{B} — Legendary Creature — Human Soldier 3/3
> When Gothmog enters, amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
> Creature tokens you control have deathtouch.

**P044c** — for `graveyard` the engine would bring:
**Appendage Amalgam** {2}{B} — Enchantment Creature — Horror 3/2
> Flash
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P044d** — for `graveyard` the engine would bring:
**Found Footage** {1} — Artifact — Clue
> You may look at face-down creatures your opponents control any time.
> {2}, Sacrifice this artifact: Surveil 2, then draw a card. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P044e** — for `discard` the engine would bring:
**Ninja's Blades** {2}{B} — Artifact — Equipment
> Job select
> Equipped creature gets +1/+1, is a Ninja in addition to its other types, and has "Whenever this creature deals combat damage to a player, draw a card, then discard a card. That player loses life equal to the discarded card's mana value."
> Mutsunokami — Equip {2}

**P044f** — for `discard` the engine would bring:
**Old One Eye** {5}{G} — Legendary Creature — Tyranid 6/6
> Trample
> Other creatures you control have trample.
> When Old One Eye enters, create a 5/5 green Tyranid creature token.
> Fast Healing — At the beginning of your first main phase, you may discard two cards. If you do, return this card from your graveyard to your hand.

---

### C045
**Jason Bright, Glowing Prophet** {2}{U} — Legendary Creature — Zombie Mutant Advisor 2/3
> Whenever a Zombie or Mutant you control dies, if its power was different from its base power, draw a card.
> Come Fly With Me — {2}, Sacrifice a creature: Put a +1/+1 counter on target creature you control. It gains flying until end of turn.

The engine says it looks for: `tribe-zombie|mutant`, `death-trigger`, `saboteur`, `tokens`

**P045a** — for `tribe-zombie|mutant` the engine would bring:
**Runed Stalactite** {1} — Artifact — Equipment
> Equipped creature gets +1/+1 and is every creature type.
> Equip {2}

**P045b** — for `tribe-zombie|mutant` the engine would bring:
**Tattered Drake** {4}{U} — Creature — Zombie Drake 2/2
> Flying
> {B}: Regenerate this creature.

**P045c** — for `saboteur` the engine would bring:
**Treva, the Renewer** {3}{G}{W}{U} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Treva deals combat damage to a player, you may pay {2}{W}. If you do, choose a color, then you gain 1 life for each permanent of that color.

**P045d** — for `saboteur` the engine would bring:
**Surrakar Spellblade** {1}{U}{U} — Creature — Surrakar 2/1
> Whenever you cast an instant or sorcery spell, you may put a charge counter on this creature.
> Whenever this creature deals combat damage to a player, you may draw X cards, where X is the number of charge counters on it.

**P045e** — for `death-trigger` the engine would bring:
**Rotcrown Ghoul** {4}{U} — Creature — Zombie 3/3
> When this creature dies, target player mills five cards.

**P045f** — for `death-trigger` the engine would bring:
**Sparring Construct** {1} — Artifact Creature — Construct 1/1
> When this creature dies, put a +1/+1 counter on target creature you control.

---

### C046
**Conundrum Sphinx** {2}{U}{U} — Creature — Sphinx 4/4
> Flying
> Whenever this creature attacks, each player chooses a card name. Then each player reveals the top card of their library. If the card a player revealed has the name they chose, that player puts it into their hand. If it doesn't, that player puts it on the bottom of their library.

The engine says it looks for: `scry`

**P046a** — for `scry` the engine would bring:
**Moonfolk Puzzlemaker** {2}{U} — Artifact Creature — Moonfolk Wizard 1/4
> Flying
> Whenever this creature becomes tapped, scry 1.

**P046b** — for `scry` the engine would bring:
**Elrond, Lord of Rivendell** {2}{U} — Legendary Creature — Elf Noble 3/2
> Whenever Elrond or another creature you control enters, scry 1. If this is the second time this ability has resolved this turn, the Ring tempts you.

---

### C047
**Bedrock Tortoise** {3}{G} — Creature — Turtle 0/6
> During your turn, creatures you control have hexproof.
> Each creature you control with toughness greater than its power assigns combat damage equal to its toughness rather than its power.

The engine says it looks for: `high-toughness`

**P047a** — for `high-toughness` the engine would bring:
**Dwynen, Gilt-Leaf Daen** {2}{G}{G} — Legendary Creature — Elf Warrior 3/4
> Reach (This creature can block creatures with flying.)
> Other Elf creatures you control get +1/+1.
> Whenever Dwynen attacks, you gain 1 life for each attacking Elf you control.

**P047b** — for `high-toughness` the engine would bring:
**Nessian Asp** {4}{G} — Creature — Snake 4/5
> Reach
> {6}{G}: Monstrosity 4. (If this creature isn't monstrous, put four +1/+1 counters on it and it becomes monstrous.)

---

### C048
**War Machine, Legacy of Iron** {2}{R/W} — Legendary Artifact Creature — Human Hero 1/3
> Flying
> At the beginning of combat on your turn, another target creature you control gets +X/+0 until end of turn, where X is War Machine's power.

The engine says it looks for: `buff`

**P048a** — for `buff` the engine would bring:
**Dwarven Mattock** {2} — Artifact — Equipment
> When this Equipment enters, attach it to target Dwarf you control.
> Equipped creature gets +2/+2 and has ward {1}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P048b** — for `buff` the engine would bring:
**Warhorn Blast** {4}{W} — Instant
> Creatures you control get +2/+1 until end of turn.
> Foretell {2}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

---

### C049
**Bloodcrazed Paladin** {1}{B} — Creature — Vampire Knight 1/1
> Flash
> This creature enters with a +1/+1 counter on it for each creature that died this turn.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P049a** — for `sac-outlet` the engine would bring:
**Edgar, Ancient Bloodlord** {W}{B} — Legendary Creature — Vampire Noble 2/3
> Whenever another creature or planeswalker you control dies, you gain 1 life.
> {2}, Sacrifice another creature or planeswalker: Put a +1/+1 counter on Edgar. He gains menace until end of turn. (He can't be blocked except by two or more creatures.)

**P049b** — for `sac-outlet` the engine would bring:
**Blazing Hellhound** {2}{B}{R} — Creature — Elemental Dog 4/3
> {1}, Sacrifice another creature: This creature deals 1 damage to any target.

**P049c** — for `sacrifice` the engine would bring:
**Diregraf Horde** {4}{B} — Creature — Zombie 3/4
> When this creature enters, create two 2/2 black Zombie creature tokens with decayed. When you do, exile up to two target cards from graveyards. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

**P049d** — for `sacrifice` the engine would bring:
**Debtors' Transport** {5}{B} — Creature — Thrull 5/3
> Afterlife 2 (When this creature dies, create two 1/1 white and black Spirit creature tokens with flying.)

---

### C050
**Summon: Esper Ramuh** {2}{R}{R} — Enchantment Creature — Saga Wizard 3/3
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Judgment Bolt — This creature deals damage equal to the number of noncreature, nonland cards in your graveyard to target creature an opponent controls.
> II, III — Wizards you control get +1/+0 until end of turn.

The engine says it looks for: `graveyard`, `tribe-wizard`, `spells`

**P050a** — for `spells` the engine would bring:
**Electrolyze** {1}{U}{R} — Instant
> Electrolyze deals 2 damage divided as you choose among one or two targets.
> Draw a card.

**P050b** — for `spells` the engine would bring:
**Cunning Strike** {3}{U}{R} — Instant
> Cunning Strike deals 2 damage to target creature and 2 damage to target player or planeswalker.
> Draw a card.

**P050c** — for `tribe-wizard` the engine would bring:
**Umara Mystic** {1}{U}{R} — Creature — Merfolk Wizard 1/3
> Flying
> Whenever you cast an instant, sorcery, or Wizard spell, this creature gets +2/+0 until end of turn.

**P050d** — for `tribe-wizard` the engine would bring:
**Bloodline Pretender** {3} — Artifact Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> As this creature enters, choose a creature type.
> Whenever another creature you control of the chosen type enters, put a +1/+1 counter on this creature.

**P050e** — for `graveyard` the engine would bring:
**U.S.S. Enterprise-C, Time-Tossed** {5} — Legendary Artifact — Spacecraft 6/6
> When U.S.S. Enterprise-C enters or dies, you may discard your hand. If you do, draw a card for each card discarded this way.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 3+.)
> 3+ | Flying

**P050f** — for `graveyard` the engine would bring:
**Hoarder's Overflow** {1}{R} — Enchantment
> When this enchantment enters and whenever you expend 4, put a stash counter on it. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)
> {1}{R}, Sacrifice this enchantment: Discard your hand, then draw cards equal to the number of stash counters on this enchantment.

---

### C051
**Rowdy Crew** {2}{R}{R} — Creature — Human Pirate 3/3
> Trample
> When this creature enters, draw three cards, then discard two cards at random. If two cards that share a card type are discarded this way, put two +1/+1 counters on this creature.

The engine says it looks for: `graveyard-ability`

**P051a** — for `graveyard-ability` the engine would bring:
**Gravestone Strider** {2} — Artifact Creature — Golem 1/3
> {1}: Add one mana of any color. Activate only once each turn.
> {2}, Exile this card from your graveyard: Exile target card from a graveyard.

**P051b** — for `graveyard-ability` the engine would bring:
**Magma Phoenix** {3}{R}{R} — Creature — Phoenix 3/3
> Flying
> When this creature dies, it deals 3 damage to each creature and each player.
> {3}{R}{R}: Return this card from your graveyard to your hand.

---

### C052
**Mannichi, the Fevered Dream** {2}{R} — Legendary Creature — Spirit 1/2
> {1}{R}: Switch each creature's power and toughness until end of turn.

The engine says it looks for: `high-toughness`

**P052a** — for `high-toughness` the engine would bring:
**Scab-Clan Giant** {4}{R}{G} — Creature — Giant Warrior 4/5
> When this creature enters, it fights target creature an opponent controls chosen at random.

**P052b** — for `high-toughness` the engine would bring:
**Nova Hellkite** {3}{R}{R} — Creature — Dragon 4/5
> Flying, haste
> When this creature enters, it deals 1 damage to target creature an opponent controls.
> Warp {2}{R} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

---

### C053
**Odunos River Trawler** {2}{B} — Creature — Zombie 2/2
> When this creature enters, return target enchantment creature card from your graveyard to your hand.
> {W}, Sacrifice this creature: Return target enchantment creature card from your graveyard to your hand.

The engine says it looks for: `enchantments`, `has:enchantment+creature`

**P053a** — for `has:enchantment+creature` the engine would bring:
**Eidolon of Countless Battles** {1}{W}{W} — Enchantment Creature — Spirit 0/0
> Bestow {2}{W}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> This creature and enchanted creature each get +1/+1 for each creature you control and +1/+1 for each Aura you control.

**P053b** — for `has:enchantment+creature` the engine would bring:
**Summon: Anima** {4}{B}{B} — Enchantment Creature — Saga Horror 4/4
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III — Pain — You draw a card and you lose 1 life.
> IV — Oblivion — Each opponent sacrifices a creature of their choice and loses 3 life.
> Menace

**P053c** — for `enchantments` the engine would bring:
**Zealot's Conviction** {W} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets +1/+1.
> Corrupted — As long as an opponent has three or more poison counters, enchanted creature gets an additional +1/+0 and has first strike.

**P053d** — for `enchantments` the engine would bring:
**Reprobation** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature loses all abilities and is a Coward creature with base power and toughness 0/1. (It keeps all supertypes but loses all other types and creature types.)

---

### C054
**Pyre-Sledge Arsonist** {2}{R} — Creature — Lizard Shaman 2/2
> {1}, {T}: This creature deals X damage to any target, where X is the number of permanents you've sacrificed this turn.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P054a** — for `sac-outlet` the engine would bring:
**Chained Brute** {1}{R} — Creature — Devil 4/3
> This creature doesn't untap during your untap step.
> {1}, Sacrifice another creature: Untap this creature. Activate only during your turn.

**P054b** — for `sac-outlet` the engine would bring:
**Collateral Damage** {R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Collateral Damage deals 3 damage to any target.

**P054c** — for `sacrifice` the engine would bring:
**Unexpected Windfall** {2}{R}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards and create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

**P054d** — for `sacrifice` the engine would bring:
**Involuntary Employment** {3}{R} — Sorcery
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C055
**Sculptor of Winter** {1}{G} — Snow Creature — Elf Rogue 2/2
> {T}: Untap target snow land.

The engine says it looks for: `snow`

**P055a** — for `snow` the engine would bring:
**Boreal Druid** {G} — Snow Creature — Elf Druid 1/1
> {T}: Add {C}.

**P055b** — for `snow` the engine would bring:
**Boreal Outrider** {2}{G} — Snow Creature — Elf Warrior 3/2
> Whenever you cast a creature spell, if {S} of any of that spell's colors was spent to cast it, that creature enters with an additional +1/+1 counter on it. ({S} is mana from a snow source.)

---

### C056
**Inner Demons Gangsters** {3}{B} — Creature — Human Rogue Villain 3/4
> Discard a card: This creature gets +1/+0 and gains menace until end of turn. Activate only as a sorcery. (It can't be blocked except by two or more creatures.)

The engine says it looks for: `graveyard-ability`

**P056a** — for `graveyard-ability` the engine would bring:
**Veilborn Ghoul** {4}{B} — Creature — Zombie 4/1
> This creature can't block.
> Whenever a Swamp you control enters, you may return this card from your graveyard to your hand.

**P056b** — for `graveyard-ability` the engine would bring:
**Eviscerator's Insight** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Draw two cards.
> Flashback {4}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

---

### C057
**Brood Keeper** {3}{R} — Creature — Human Shaman 2/3
> Whenever an Aura becomes attached to this creature, create a 2/2 red Dragon creature token with flying. It has "{R}: This creature gets +1/+0 until end of turn."

The engine says it looks for: `auras`, `heroic`

**P057a** — for `heroic` the engine would bring:
**Lightning Reflexes** {1}{R} — Enchantment — Aura
> You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.
> Enchant creature
> Enchanted creature gets +1/+0 and has first strike.

**P057b** — for `heroic` the engine would bring:
**Slaughter Cry** {2}{R} — Instant
> Target creature gets +3/+0 and gains first strike until end of turn. (It deals combat damage before creatures without first strike.)

**P057c** — for `auras` the engine would bring:
**Clout of the Dominus** {U/R} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is blue, it gets +1/+1 and has shroud. (It can't be the target of spells or abilities.)
> As long as enchanted creature is red, it gets +1/+1 and has haste.

**P057d** — for `auras` the engine would bring:
**Steam Vines** {1}{R}{R} — Enchantment — Aura
> Enchant land
> When enchanted land becomes tapped, destroy it and this Aura deals 1 damage to that land's controller. That player attaches this Aura to a land of their choice.

---

### C058
**From Father to Son** {1}{W} — Sorcery
> Search your library for a Vehicle card, reveal it, and put it into your hand. If this spell was cast from a graveyard, put that card onto the battlefield instead. Then shuffle.
> Flashback {4}{W}{W}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `vehicles`, `discard`, `mill`

**P058a** — for `vehicles` the engine would bring:
**Funeral Longboat** {2} — Artifact — Vehicle 3/3
> Vigilance
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P058b** — for `vehicles` the engine would bring:
**Ribskiff** {4} — Artifact — Vehicle 4/4
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
> When this Vehicle enters, draw a card.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P058c** — for `discard` the engine would bring:
**Thrilling Discovery** {R}{W} — Sorcery
> You gain 2 life. Then you may discard two cards. If you do, draw three cards.

**P058d** — for `discard` the engine would bring:
**Patchwork Gnomes** {3} — Artifact Creature — Gnome 2/1
> Discard a card: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

**P058e** — for `mill` the engine would bring:
**The Eighth Doctor** {4}{W}{U} — Legendary Creature — Time Lord Doctor 4/4
> When The Eighth Doctor enters, mill three cards.
> Once during each of your turns, you may play a historic land or cast a historic permanent spell from your graveyard. If you do, it gains "If this permanent would leave the battlefield, exile it instead of putting it anywhere else."

**P058f** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C059
**Overgrown Battlement** {1}{G} — Creature — Wall 0/4
> Defender
> {T}: Add {G} for each creature you control with defender.

The engine says it looks for: `defender`

**P059a** — for `defender` the engine would bring:
**Floriferous Vinewall** {1}{G} — Creature — Plant Wall 0/2
> Defender
> When this creature enters, look at the top six cards of your library. You may reveal a land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P059b** — for `defender` the engine would bring:
**Skyclave Sentinel** {3} — Artifact Creature — Gargoyle 2/3
> Kicker {4} (You may pay an additional {4} as you cast this spell.)
> Flying, defender
> If this creature was kicked, it enters with two +1/+1 counters on it.
> As long as this creature has a +1/+1 counter on it, it can attack as though it didn't have defender.

---

### C060
**Dreamstealer** {2}{B} — Creature — Human Wizard 1/2
> Menace
> Whenever this creature deals combat damage to a player, that player discards that many cards.
> Eternalize {4}{B}{B} ({4}{B}{B}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Wizard with no mana cost. Eternalize only as a sorcery.)

The engine says it looks for: `discard`, `mill`

**P060a** — for `mill` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

**P060b** — for `mill` the engine would bring:
**Doom's Servo-Guards** {1}{B} — Artifact Creature — Robot Villain 2/2
> When this creature enters, you gain 2 life and mill two cards. (Put the top two cards of your library into your graveyard.)

**P060c** — for `discard` the engine would bring:
**Red Room Recruit** {1}{B} — Creature — Human Spy Villain 1/2
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P060d** — for `discard` the engine would bring:
**Hidden Horror** {1}{B}{B} — Creature — Horror 4/4
> When this creature enters, sacrifice it unless you discard a creature card.

---

### C061
**Ashiok's Adept** {2}{B} — Creature — Human Wizard 1/3
> Heroic — Whenever you cast a spell that targets this creature, each opponent discards a card.

The engine says it looks for: `heroic`

**P061a** — for `heroic` the engine would bring:
**Howling Fury** {2}{B} — Sorcery
> Target creature gets +4/+0 until end of turn.

**P061b** — for `heroic` the engine would bring:
**Lash of Malice** {B} — Instant
> Target creature gets +2/-2 until end of turn.

---

### C062
**Severed Strands** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> You gain life equal to the sacrificed creature's toughness. Destroy target creature an opponent controls.

The engine says it looks for: `death-trigger`, `tokens`

**P062a** — for `death-trigger` the engine would bring:
**Hornet Harasser** {2}{B}{B} — Creature — Goblin Shaman 2/2
> When this creature dies, target creature gets -2/-2 until end of turn.

**P062b** — for `death-trigger` the engine would bring:
**Elvish Doomsayer** {1}{B} — Creature — Elf Shaman 1/1
> When this creature dies, each opponent discards a card.

**P062c** — for `tokens` the engine would bring:
**Basalt Golem** {5} — Artifact Creature — Golem 2/4
> This creature can't be blocked by artifact creatures.
> Whenever this creature becomes blocked by a creature, that creature's controller sacrifices it at end of combat. If the player does, they create a 0/2 colorless Wall artifact creature token with defender.

**P062d** — for `tokens` the engine would bring:
**Fire Navy Trebuchet** {2}{B} — Artifact Creature — Wall 0/4
> Defender, reach
> Whenever you attack, create a 2/1 colorless Construct artifact creature token with flying named Ballistic Boulder that's tapped and attacking. Sacrifice that token at the beginning of the next end step.

---

### C063
**Flaring Flame-Kin** {2}{R} — Creature — Elemental Warrior 2/2
> As long as this creature is enchanted, it gets +2/+2, has trample, and has "{R}: This creature gets +1/+0 until end of turn."

The engine says it looks for: `auras`, `heroic`

**P063a** — for `heroic` the engine would bring:
**Gimli's Fury** {1}{R} — Instant
> Target creature gets +3/+2 until end of turn. If it's legendary, it also gains trample until end of turn.

**P063b** — for `heroic` the engine would bring:
**Emblem of the Warmind** {1}{R} — Enchantment — Aura
> Enchant creature you control
> Creatures you control have haste.

**P063c** — for `auras` the engine would bring:
**Inferno Fist** {1}{R} — Enchantment — Aura
> Enchant creature you control
> Enchanted creature gets +2/+0.
> {R}, Sacrifice this Aura: This Aura deals 2 damage to any target.

**P063d** — for `auras` the engine would bring:
**Immolation** {R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/-2.

---

### C064
**Reservoir Walker** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you gain 3 life and get {E}{E}{E} (three energy counters).

The engine says it looks for: `energy`

**P064a** — for `energy` the engine would bring:
**Scurry of Gremlins** {2}{R}{W} — Enchantment
> When this enchantment enters, create two 1/1 red Gremlin creature tokens. Then you get an amount of {E} (energy counters) equal to the number of creatures you control.
> Pay {E}{E}{E}{E}: Creatures you control get +1/+0 and gain haste until end of turn.

**P064b** — for `energy` the engine would bring:
**Phyrexian Ironworks** {2}{R} — Artifact
> Whenever you attack, you get {E} (an energy counter).
> {T}, Pay {E}{E}{E}: Create a 3/3 colorless Phyrexian Golem artifact creature token. Activate only as a sorcery.

---

### C065
**Anikthea, Hand of Erebos** {2}{W}{B}{G} — Legendary Enchantment Creature — Demigod 4/4
> Menace
> Other enchantment creatures you control have menace.
> Whenever Anikthea enters or attacks, exile up to one target non-Aura enchantment card from your graveyard. Create a token that's a copy of that card, except it's a 3/3 black Zombie creature in addition to its other types.

The engine says it looks for: `enchantments`, `graveyard`, `saboteur`, `mill`, `has:enchantment+creature`

**P065a** — for `enchantments` the engine would bring:
**Meltstrider's Resolve** {G} — Enchantment — Aura
> Enchant creature you control
> When this Aura enters, enchanted creature fights up to one target creature an opponent controls. (Each deals damage equal to its power to the other.)
> Enchanted creature gets +0/+2 and can't be blocked by more than one creature.

**P065b** — for `enchantments` the engine would bring:
**Jukai Naturalist** {G}{W} — Enchantment Creature — Human Monk 2/2
> Lifelink
> Enchantment spells you cast cost {1} less to cast.

**P065c** — for `saboteur` the engine would bring:
**Stronghold Rats** {2}{B} — Creature — Rat 2/1
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever this creature deals combat damage to a player, each player discards a card.

**P065d** — for `saboteur` the engine would bring:
**Eye Collector** {B} — Creature — Faerie 1/1
> Flying
> Whenever this creature deals combat damage to a player, each player mills a card. (Each player puts the top card of their library into their graveyard.)

**P065e** — for `has:enchantment+creature` the engine would bring:
**Enemy of Enlightenment** {5}{B} — Enchantment Creature — Demon 5/5
> Flying
> This creature gets -1/-1 for each card in your opponents' hands.
> At the beginning of your upkeep, each player discards a card.

**P065f** — for `has:enchantment+creature` the engine would bring:
**Soulreaper of Mogis** {2}{B} — Enchantment Creature — Minotaur Shaman 2/3
> {2}{B}, Sacrifice a creature: Draw a card.

---

### C066
**Fear of Infinity** {1}{U}{B} — Enchantment Creature — Nightmare 2/2
> Flying, lifelink
> This creature can't block.
> Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, you may return this card from your graveyard to your hand.

The engine says it looks for: `enchantments`, `discard`, `mill`, `has:room`

**P066a** — for `enchantments` the engine would bring:
**Tell Me What You See** {1}{B} — Enchantment
> When this enchantment enters, target opponent may have you draw a card. If they don't, they lose 4 life and you surveil 1.
> Whenever you face a dilemma, you may return this enchantment to its owner's hand. (You face a dilemma as you choose one or more modes for a spell or ability.)

**P066b** — for `enchantments` the engine would bring:
**Nyxborn Triton** {2}{U} — Enchantment Creature — Merfolk 2/3
> Bestow {4}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Enchanted creature gets +2/+3.

**P066c** — for `discard` the engine would bring:
**Likeness Looter** {U}{B} — Creature — Faerie Shapeshifter 1/1
> Flying
> {T}: Draw a card, then discard a card.
> {X}: This creature becomes a copy of target creature card in your graveyard with mana value X, except it has flying and this ability. Activate only as a sorcery.

**P066d** — for `discard` the engine would bring:
**Soratami Seer** {4}{U} — Creature — Moonfolk Wizard 2/3
> Flying
> {4}, Return two lands you control to their owner's hand: Discard all the cards in your hand, then draw that many cards.

**P066e** — for `mill` the engine would bring:
**Cauldron's Gift** {4}{B} — Sorcery
> Adamant — If at least three black mana was spent to cast this spell, mill four cards.
> You may choose a creature card in your graveyard. If you do, return it to the battlefield with an additional +1/+1 counter on it.

**P066f** — for `mill` the engine would bring:
**Doom's Servo-Guards** {1}{B} — Artifact Creature — Robot Villain 2/2
> When this creature enters, you gain 2 life and mill two cards. (Put the top two cards of your library into your graveyard.)

---

### C067
**Hekma Sentinels** {2}{U} — Creature — Human Cleric 2/3
> Whenever you cycle or discard a card, this creature gets +1/+1 until end of turn.

The engine says it looks for: `discard`, `cycling`

**P067a** — for `cycling` the engine would bring:
**Hollow One** {5} — Artifact Creature — Golem 4/4
> This spell costs {2} less to cast for each card you've cycled or discarded this turn.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P067b** — for `cycling` the engine would bring:
**Raugrin Crystal** {3} — Artifact
> {T}: Add {U}, {R}, or {W}.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P067c** — for `discard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P067d** — for `discard` the engine would bring:
**Benthic Biomancer** {U} — Creature — Merfolk Wizard Mutant 1/1
> {1}{U}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever one or more +1/+1 counters are put on this creature, draw a card, then discard a card.

---

### C068
**Bloodline Necromancer** {4}{B} — Creature — Vampire Wizard 3/2
> Lifelink
> When this creature enters, you may return target Vampire or Wizard creature card from your graveyard to the battlefield.

The engine says it looks for: `tribe-vampire|wizard`, `mill`, `discard`

**P068a** — for `tribe-vampire|wizard` the engine would bring:
**Bloodbond Vampire** {2}{B}{B} — Creature — Vampire Shaman Ally 3/3
> Whenever you gain life, put a +1/+1 counter on this creature.

**P068b** — for `tribe-vampire|wizard` the engine would bring:
**Olivia's Dragoon** {1}{B} — Creature — Vampire Berserker 2/2
> Discard a card: This creature gains flying until end of turn.

**P068c** — for `mill` the engine would bring:
**Snooping Newsie** {U}{B} — Creature — Human Rogue 2/2
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there are five or more mana values among cards in your graveyard, this creature gets +1/+1 and has lifelink.

**P068d** — for `mill` the engine would bring:
**Seedship Broodtender** {B}{G} — Creature — Insect Citizen 2/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{B}{G}, Sacrifice this creature: Return target creature or Spacecraft card from your graveyard to the battlefield. Activate only as a sorcery.

**P068e** — for `discard` the engine would bring:
**Psychic Frog** {U}{B} — Creature — Frog 1/2
> Whenever this creature deals combat damage to a player or planeswalker, draw a card.
> Discard a card: Put a +1/+1 counter on this creature.
> Exile three cards from your graveyard: This creature gains flying until end of turn.

**P068f** — for `discard` the engine would bring:
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

---

### C069
**Sprouting Vines** {2}{G} — Instant
> Search your library for a basic land card, reveal that card, put it into your hand, then shuffle.
> Storm (When you cast this spell, copy it for each spell cast before it this turn.)

The engine says it looks for: `spells`

**P069a** — for `spells` the engine would bring:
**Pinion Feast** {4}{G} — Instant
> Destroy target creature with flying. Bolster 2. (Choose a creature with the least toughness among creatures you control and put two +1/+1 counters on it.)

**P069b** — for `spells` the engine would bring:
**Awakening of Vitu-Ghazi** {3}{G}{G} — Instant
> Put nine +1/+1 counters on target land you control. It becomes a legendary 0/0 Elemental creature with haste named Vitu-Ghazi. It's still a land.

---

### C070
**With Great Power . . .** {3}{W} — Enchantment — Aura
> Enchant creature you control
> Enchanted creature gets +2/+2 for each Aura and Equipment attached to it.
> All damage that would be dealt to you is dealt to enchanted creature instead.

The engine says it looks for: `equipment`, `auras`

**P070a** — for `auras` the engine would bring:
**Asha's Favor** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying, first strike, and vigilance.

**P070b** — for `auras` the engine would bring:
**Ward of Lights** {W}{W} — Enchantment — Aura
> You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.
> Enchant creature
> As this Aura enters, choose a color.
> Enchanted creature has protection from the chosen color. This effect doesn't remove this Aura.

**P070c** — for `equipment` the engine would bring:
**Livewire Lash** {2} — Artifact — Equipment
> Equipped creature gets +2/+0 and has "Whenever this creature becomes the target of a spell, this creature deals 2 damage to any target."
> Equip {2}

**P070d** — for `equipment` the engine would bring:
**Rogue's Gloves** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you may draw a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)
