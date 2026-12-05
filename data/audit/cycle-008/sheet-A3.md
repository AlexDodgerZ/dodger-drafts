# Pairing audit cycle-008, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-008/A3.txt.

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
**Novice Knight** {W} — Creature — Human Knight 2/3
> Defender (This creature can't attack.)
> As long as this creature is enchanted or equipped, it can attack as though it didn't have defender.

The engine says it looks for: `equipment`, `auras`

**P001a** — for `auras` the engine would bring:
**Ephara's Enlightenment** {1}{W}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, put a +1/+1 counter on enchanted creature.
> Enchanted creature has flying.
> Whenever a creature you control enters, you may return this Aura to its owner's hand.

**P001b** — for `auras` the engine would bring:
**Sentinel's Eyes** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has vigilance.
> Escape—{W}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P001c** — for `equipment` the engine would bring:
**Prying Blade** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P001d** — for `equipment` the engine would bring:
**Ceremonial Knife** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature deals combat damage, create a Blood token." (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C002
**Assault Intercessor** {1}{W}{B} — Creature — Astartes Warrior 3/2
> First strike, menace
> Chainsword — Whenever a creature an opponent controls dies, that player loses 2 life.

The engine says it looks for: `removal`, `interaction`

**P002a** — for `interaction` the engine would bring:
**Evangelize** {4}{W} — Sorcery
> Buyback {2}{W}{W} (You may pay an additional {2}{W}{W} as you cast this spell. If you do, put this card into your hand as it resolves.)
> Gain control of target creature of an opponent's choice they control.

**P002b** — for `interaction` the engine would bring:
**Rank Rat** {1}{B} — Creature — Zombie Rat 1/1
> When this creature enters, each opponent discards a card.

**P002c** — for `removal` the engine would bring:
**Feebleness** {1}{B} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets -2/-1.

**P002d** — for `removal` the engine would bring:
**Death Grasp** {X}{W}{B} — Sorcery
> Death Grasp deals X damage to any target. You gain X life.

---

### C003
**Monstrify** {3}{G} — Sorcery
> Target creature gets +4/+4 until end of turn.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

The engine says it looks for: `discard`, `mill`

**P003a** — for `discard` the engine would bring:
**Thranduil, the Elvenking** {2}{B}{G}{U} — Legendary Creature — Elf Noble 5/6
> Thranduil has all activated abilities of all Elf cards in your graveyard.
> Whenever another legendary Elf you control enters, draw two cards, then discard a card.

**P003b** — for `discard` the engine would bring:
**Anthropede** {3}{G} — Creature — Insect 3/4
> Reach
> When this creature enters, you may discard a card or pay {2}. When you do, destroy target Room.

**P003c** — for `mill` the engine would bring:
**Colossal Badger // Dig Deep** {5}{G} // {1}{G} — Creature — Badger // Sorcery — Adventure 6/5
> When this creature enters, you gain 3 life. // Choose target creature. Mill four cards, then put a +1/+1 counter on that creature for each creature card milled this way.

**P003d** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

---

### C004
**Hero of the Nyxborn** {1}{R}{W} — Enchantment Creature — Human Soldier 2/2
> When this creature enters, create a 1/1 white Human Soldier creature token.
> Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

The engine says it looks for: `heroic`

**P004a** — for `heroic` the engine would bring:
**Heart of Light** {2}{W} — Enchantment — Aura
> Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
> Prevent all damage that would be dealt to and dealt by enchanted creature.

**P004b** — for `heroic` the engine would bring:
**Aerial Modification** {4}{W} — Enchantment — Aura
> Enchant creature or Vehicle
> As long as enchanted permanent is a Vehicle, it's a creature in addition to its other types.
> Enchanted creature gets +2/+2 and has flying.

---

### C005
**Lavinia, Foil to Conspiracy** {1}{W/U}{W/U} — Legendary Creature — Human Detective 2/3
> Vigilance
> Whenever you cast your second spell each turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {T}: Add {C}{C}. Activate only during an opponent's turn.

The engine says it looks for: `second-spell`

**P005a** — for `second-spell` the engine would bring:
**Dromoka's Command** {G}{W} — Instant
> Choose two —
> • Prevent all damage target instant or sorcery spell would deal this turn.
> • Target player sacrifices an enchantment of their choice.
> • Put a +1/+1 counter on target creature.
> • Target creature you control fights target creature you don't control.

**P005b** — for `second-spell` the engine would bring:
**Thermal Flux** {U} — Instant
> Choose one —
> • Target nonsnow permanent becomes snow until end of turn.
> • Target snow permanent isn't snow until end of turn.
> Draw a card at the beginning of the next turn's upkeep.

---

### C006
**Recoup** {1}{R} — Sorcery
> Target sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (Mana cost includes color.)
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `spells`, `discard`, `mill`

**P006a** — for `mill` the engine would bring:
**Locke, Treasure Hunter** {1}{B}{R} — Legendary Creature — Human Rogue 2/3
> Locke can't be blocked by creatures with greater power.
> Mug — Whenever Locke attacks, each player mills a card. If a land card was milled this way, create a Treasure token. Until end of turn, you may cast a spell from among those cards.

**P006b** — for `mill` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

**P006c** — for `discard` the engine would bring:
**Tether Technician** {4}{R} — Creature — Minotaur Artificer 4/5
> Reach
> When this creature enters, you may discard a card. When you do, this creature deals 2 damage to any target.

**P006d** — for `discard` the engine would bring:
**Razormane Masticore** {5} — Artifact Creature — Masticore 5/5
> First strike (This creature deals combat damage before creatures without first strike.)
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> At the beginning of your draw step, you may have this creature deal 3 damage to target creature.

**P006e** — for `spells` the engine would bring:
**Elemental Summoning** {3}{U/R}{U/R} — Sorcery — Lesson
> Create a 4/4 blue and red Elemental creature token.

**P006f** — for `spells` the engine would bring:
**Mishra's Command** {X}{R} — Sorcery
> Choose two —
> • Choose target player. They may discard up to X cards. Then they draw a card for each card discarded this way.
> • This spell deals X damage to target creature.
> • This spell deals X damage to target planeswalker.
> • Target creature gets +X/+0 and gains haste until end of turn.

---

### C007
**Council's Deliberation** {1}{U} — Instant
> Draw a card.
> Whenever you scry, if you control an Island, you may exile this card from your graveyard. If you do, draw a card.

The engine says it looks for: `scry`, `discard`, `mill`

**P007a** — for `scry` the engine would bring:
**Urza's Command** {2}{U}{U} — Instant
> Choose two —
> • Creatures you don't control get -2/-0 until end of turn.
> • Create a tapped Powerstone token.
> • Create a tapped 0/0 colorless Construct artifact creature token with "This token gets +1/+1 for each artifact you control."
> • Scry 1, then draw a card.

**P007b** — for `scry` the engine would bring:
**Sigiled Starfish** {1}{U} — Creature — Starfish 0/3
> {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P007c** — for `mill` the engine would bring:
**Sage's Row Denizen** {2}{U} — Creature — Vedalken Wizard 2/3
> Whenever another blue creature you control enters, target player mills two cards.

**P007d** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P007e** — for `discard` the engine would bring:
**Atlantean Skirmisher** {1}{U} — Creature — Merfolk Rogue 1/2
> Whenever this creature attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P007f** — for `discard` the engine would bring:
**Coralhelm Chronicler** {2}{U} — Creature — Merfolk Wizard 2/2
> Whenever you cast a kicked spell, draw a card, then discard a card.
> When this creature enters, look at the top five cards of your library. You may reveal a card with a kicker ability from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

---

### C008
**Shambling Cie'th** {2}{B} — Creature — Mutant Horror 3/3
> This creature enters tapped.
> Whenever you cast a noncreature spell, you may pay {B}. If you do, return this card from your graveyard to your hand.

The engine says it looks for: `noncreature`, `discard`, `mill`

**P008a** — for `discard` the engine would bring:
**Dralnu's Pet** {1}{U}{U} — Creature — Shapeshifter 2/2
> Kicker—{2}{B}, Discard a creature card. (You may pay {2}{B} and discard a creature card in addition to any other costs as you cast this spell.)
> If this creature was kicked, it enters with flying and with X +1/+1 counters on it, where X is the discarded card's mana value.

**P008b** — for `discard` the engine would bring:
**Ruthless Sniper** {B} — Creature — Human Archer 1/2
> Whenever you cycle or discard a card, you may pay {1}. If you do, put a -1/-1 counter on target creature.

**P008c** — for `noncreature` the engine would bring:
**Return to Action** {1}{B} — Instant
> Until end of turn, target creature gets +1/+0 and gains lifelink and "When this creature dies, return it to the battlefield tapped under its owner's control."

**P008d** — for `noncreature` the engine would bring:
**Damnable Pact** {X}{B}{B} — Sorcery
> Target player draws X cards and loses X life.

**P008e** — for `mill` the engine would bring:
**Eerie Soultender** {2}{B} — Creature — Spirit Cleric 3/1
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {4}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

**P008f** — for `mill` the engine would bring:
**Horrifying Revelation** {B} — Sorcery
> Target player discards a card, then mills a card.

---

### C009
**Vazi, Keen Negotiator** {2}{B}{R}{G} — Legendary Creature — Human Advisor 3/3
> Haste
> {T}: Target opponent creates X Treasure tokens, where X is the number of Treasure tokens you created this turn.
> Whenever an opponent casts a spell or activates an ability, if mana from a Treasure was spent to cast it or activate it, put a +1/+1 counter on target creature, then draw a card.

The engine says it looks for: `treasure`

**P009a** — for `treasure` the engine would bring:
**Prosperous Innkeeper** {1}{G} — Creature — Halfling Citizen 1/1
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever another creature you control enters, you gain 1 life.

**P009b** — for `treasure` the engine would bring:
**Tavern Scoundrel** {1}{R} — Creature — Human Rogue 1/3
> Whenever you win a coin flip, create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
> {1}, {T}, Sacrifice another permanent: Flip a coin.

---

### C010
**Hunt for Specimens** {1}{B} — Sorcery
> Create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

The engine says it looks for: `lessons`, `graveyard-ability`

**P010a** — for `lessons` the engine would bring:
**Energybending** {2} — Instant — Lesson
> Lands you control gain all basic land types until end of turn.
> Draw a card.

**P010b** — for `lessons` the engine would bring:
**Environmental Sciences** {2} — Sorcery — Lesson
> Search your library for a basic land card, reveal it, put it into your hand, then shuffle. You gain 2 life.

**P010c** — for `graveyard-ability` the engine would bring:
**Merchant of Many Hats** {1}{B} — Creature — Human Peasant Ally 2/2
> {2}{B}: Return this card from your graveyard to your hand.

**P010d** — for `graveyard-ability` the engine would bring:
**Sand Golem** {5} — Artifact Creature — Golem 3/3
> When a spell or ability an opponent controls causes you to discard this card, return this card from your graveyard to the battlefield with a +1/+1 counter on it at the beginning of the next end step.

---

### C011
**Pipsqueak, Rebel Strongarm** {2}{W} — Legendary Creature — Human Rebel Ally 4/4
> Pipsqueak can't attack alone unless he has a +1/+1 counter on him.

The engine says it looks for: `counters`

**P011a** — for `counters` the engine would bring:
**Venat, Heart of Hydaelyn // Hydaelyn, the Mothercrystal** {1}{W}{W} — Legendary Creature — Elder Wizard // Legendary Creature — God 3/3
> Whenever you cast a legendary spell, draw a card. This ability triggers only once each turn.
> Hero's Sundering — {7}, {T}: Exile target nonland permanent. Transform Venat. Activate only as a sorcery. // Indestructible
> Blessing of Light — At the beginning of combat on your turn, put a +1/+1 counter on another target creature you control. Until your next turn, it gains indestructible. If that creature is legendary, draw a card.

**P011b** — for `counters` the engine would bring:
**Felidar Retreat** {3}{W} — Enchantment
> Landfall — Whenever a land you control enters, choose one —
> • Create a 2/2 white Cat Beast creature token.
> • Put a +1/+1 counter on each creature you control. Those creatures gain vigilance until end of turn.

---

### C012
**Basal Sliver** {2}{B} — Creature — Sliver 2/2
> All Slivers have "Sacrifice this permanent: Add {B}{B}."

The engine says it looks for: `tribe-sliver`, `death-trigger`

**P012a** — for `death-trigger` the engine would bring:
**Cathodion** {3} — Artifact Creature — Construct 3/3
> When this creature dies, add {C}{C}{C}.

**P012b** — for `death-trigger` the engine would bring:
**Vengeful Strangler // Strangling Grasp** {1}{B} — Creature — Human Rogue // Enchantment — Aura 2/1
> This creature can't block.
> When this creature dies, return it to the battlefield transformed under your control attached to target creature or planeswalker an opponent controls. // Enchant creature or planeswalker an opponent controls
> At the beginning of your upkeep, enchanted permanent's controller sacrifices a nonland permanent of their choice, then that player loses 1 life.

**P012c** — for `tribe-sliver` the engine would bring:
**Ghostflame Sliver** {B}{R} — Creature — Sliver 2/2
> All Slivers are colorless.

**P012d** — for `tribe-sliver` the engine would bring:
**Sliver Construct** {3} — Artifact Creature — Sliver Construct 2/2
> 

---

### C013
**Sleep of the Dead** {U} — Sorcery
> Tap target creature. It doesn't untap during its controller's next untap step.
> Escape—{2}{U}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P013a** — for `mill` the engine would bring:
**Cephalid Illusionist** {1}{U} — Creature — Octopus Wizard 1/1
> Whenever this creature becomes the target of a spell or ability, mill three cards.
> {2}{U}, {T}: Prevent all combat damage that would be dealt to and dealt by target creature you control this turn.

**P013b** — for `mill` the engine would bring:
**Extract from Darkness** {3}{U}{B} — Sorcery
> Each player mills two cards. Then you put a creature card from a graveyard onto the battlefield under your control.

**P013c** — for `graveyard` the engine would bring:
**Notion Rain** {1}{U}{B} — Sorcery
> Surveil 2, then draw two cards. Notion Rain deals 2 damage to you. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P013d** — for `graveyard` the engine would bring:
**Paradox Shaper // Omit Variables** {1}{U/B} // {U/B} — Creature — Octopus Wizard // Sorcery 1/3
> At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared.
> {2}: Put target card from your graveyard on the bottom of your library. // Mill three cards. (Put the top three cards of your library into your graveyard.)

**P013e** — for `discard` the engine would bring:
**Tempest Harvester** {1}{U} — Creature — Merfolk Wizard 2/1
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Draw a card, then discard a card.

**P013f** — for `discard` the engine would bring:
**Windfall** {2}{U} — Sorcery
> Each player discards their hand, then draws cards equal to the greatest number of cards a player discarded this way.

---

### C014
**Kavu Mauler** {4}{G}{G} — Creature — Kavu 4/4
> Trample
> Whenever this creature attacks, it gets +1/+1 until end of turn for each other attacking Kavu.

The engine says it looks for: `tribe-kavu`

**P014a** — for `tribe-kavu` the engine would bring:
**Kavu Climber** {3}{G}{G} — Creature — Kavu 3/3
> When this creature enters, draw a card.

**P014b** — for `tribe-kavu` the engine would bring:
**Littjara Glade-Warden** {3}{G} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> {2}{G}, {T}, Exile a creature card from your graveyard: Put two +1/+1 counters on target creature. Activate only as a sorcery.

---

### C015
**Quiet Contemplation** {2}{U} — Enchantment
> Whenever you cast a noncreature spell, you may pay {1}. If you do, tap target creature an opponent controls and it doesn't untap during its controller's next untap step.

The engine says it looks for: `noncreature`

**P015a** — for `noncreature` the engine would bring:
**Lapis Orb of Dragonkind** {2}{U} — Artifact
> {T}: Add {U}. When you spend this mana to cast a Dragon creature spell, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P015b** — for `noncreature` the engine would bring:
**Sudden Substitution** {2}{U}{U} — Instant
> Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
> Exchange control of target noncreature spell and target creature. Then the spell's controller may choose new targets for it.

---

### C016
**Ragost, Deft Gastronaut** {R}{W} — Legendary Creature — Lobster Citizen 2/2
> Artifacts you control are Foods in addition to their other types and have "{2}, {T}, Sacrifice this artifact: You gain 3 life."
> {1}, {T}, Sacrifice a Food: Ragost deals 3 damage to each opponent.
> At the beginning of each end step, if you gained life this turn, untap Ragost.

The engine says it looks for: `artifacts`, `sacrifice`, `food`, `lifegain`

**P016a** — for `food` the engine would bring:
**Cat Collector** {2}{W} — Creature — Human Citizen 3/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever you gain life for the first time during each of your turns, create a 1/1 white Cat creature token.

**P016b** — for `food` the engine would bring:
**Survivor's Med Kit** {1} — Artifact
> {1}, {T}: Choose one that hasn't been chosen —
> • Stimpak — Draw a card.
> • Fancy Lads Snack Cakes — Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> • RadAway — Target player loses all rad counters. Sacrifice this artifact.

**P016c** — for `artifacts` the engine would bring:
**Stonecoil Serpent** {X} — Artifact Creature — Snake 0/0
> Reach, trample, protection from multicolored
> This creature enters with X +1/+1 counters on it.

**P016d** — for `artifacts` the engine would bring:
**Bonesplitter** {1} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Equip {1}

**P016e** — for `sacrifice` the engine would bring:
**Grand Entryway // Elegant Rotunda** {1}{W} // {2}{W} — Enchantment — Room // Enchantment — Room
> When you unlock this door, create a 1/1 white Glimmer enchantment creature token.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, put a +1/+1 counter on each of up to two target creatures.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P016f** — for `sacrifice` the engine would bring:
**Invisible Woman, Sue Storm** {4}{W} — Legendary Creature — Human Hero 2/5
> Lifelink
> Whenever you put one or more +1/+1 counters on one or more other Heroes you control, you may create a 0/4 colorless Wall creature token with defender.

---

### C017
**Saffi Eriksdotter** {G}{W} — Legendary Creature — Human Scout 2/2
> Sacrifice Saffi Eriksdotter: When target creature is put into your graveyard this turn, return that card to the battlefield.

The engine says it looks for: `etb`, `sac-outlet`

**P017a** — for `sac-outlet` the engine would bring:
**Tend the Pests** {B}{G} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Create X 1/1 black and green Pest creature tokens with "When this token dies, you gain 1 life," where X is the sacrificed creature's power.

**P017b** — for `sac-outlet` the engine would bring:
**Prime Speaker Vannifar** {2}{G}{U} — Legendary Creature — Elf Ooze Wizard 2/4
> {T}, Sacrifice another creature: Search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put that card onto the battlefield, then shuffle. Activate only as a sorcery.

**P017c** — for `etb` the engine would bring:
**Eyeless Watcher** {3}{G} — Creature — Eldrazi Drone 1/1
> Devoid (This card has no color.)
> When this creature enters, create two 1/1 colorless Eldrazi Scion creature tokens. They have "Sacrifice this token: Add {C}."

**P017d** — for `etb` the engine would bring:
**Rhino, Terrible Trampler** {4}{G}{G} — Legendary Creature — Human Villain 7/6
> Trample
> When Rhino enters, destroy target artifact or land. Distribute three +1/+1 counters among up to three other target creatures. They gain trample until end of turn.

---

### C018
**Bile-Vial Boggart** {B} — Creature — Goblin Assassin 1/1
> When this creature dies, put a -1/-1 counter on up to one target creature.

The engine says it looks for: `sac-outlet`

**P018a** — for `sac-outlet` the engine would bring:
**Ertai, the Corrupted** {2}{W}{U}{B} — Legendary Creature — Phyrexian Human Wizard 3/4
> {U}, {T}, Sacrifice a creature or enchantment: Counter target spell.

**P018b** — for `sac-outlet` the engine would bring:
**Grim Reaper's Scythe** {2}{B} — Legendary Artifact
> Whenever one or more creature cards leave your graveyard, create a 2/2 black Zombie creature token.
> {3}{B}, {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield with a finality counter on it. Activate only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

---

### C019
**Master Piandao** {4}{W} — Legendary Creature — Human Warrior Ally 4/4
> First strike
> Whenever Master Piandao attacks, look at the top four cards of your library. You may reveal an Ally, Equipment, or Lesson card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `equipment`, `tribe-ally`, `lessons`

**P019a** — for `lessons` the engine would bring:
**Introduction to Annihilation** {5} — Sorcery — Lesson
> Exile target nonland permanent. Its controller draws a card.

**P019b** — for `lessons` the engine would bring:
**That's Rough Buddy** {1}{W} — Instant — Lesson
> Put a +1/+1 counter on target creature. Put two +1/+1 counters on that creature instead if a creature left the battlefield under your control this turn.
> Draw a card.

**P019c** — for `equipment` the engine would bring:
**Team Pennant** {1} — Artifact — Equipment
> Equipped creature gets +1/+1 and has vigilance and trample.
> Equip creature token {1}
> Equip {3}

**P019d** — for `equipment` the engine would bring:
**Combadge** {3} — Artifact — Communicator Equipment
> When you cast this spell, copy it. (The copy becomes a token.)
> Equipped creature has "Whenever this creature attacks while you control another creature with a Communicator attached to it, this creature can't be blocked this turn."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P019e** — for `tribe-ally` the engine would bring:
**Captain's Claws** {2} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, create a 1/1 white Kor Ally creature token that's tapped and attacking.
> Equip {1}

**P019f** — for `tribe-ally` the engine would bring:
**Angel of Renewal** {5}{W} — Creature — Angel Ally 4/4
> Flying
> When this creature enters, you gain 1 life for each creature you control.

---

### C020
**Nikko-Onna** {2}{W} — Creature — Spirit 2/2
> When this creature enters, destroy target enchantment.
> Whenever you cast a Spirit or Arcane spell, you may return this creature to its owner's hand.

The engine says it looks for: `tribe-spirit`, `has:arcane`

**P020a** — for `has:arcane` the engine would bring:
**Otherworldly Journey** {1}{W} — Instant — Arcane
> Exile target creature. At the beginning of the next end step, return that card to the battlefield under its owner's control with a +1/+1 counter on it.

**P020b** — for `has:arcane` the engine would bring:
**Terashi's Grasp** {2}{W} — Sorcery — Arcane
> Destroy target artifact or enchantment. You gain life equal to its mana value.

**P020c** — for `tribe-spirit` the engine would bring:
**Make Your Mark** {R/W} — Instant
> Target creature gets +1/+0 until end of turn. When that creature dies this turn, create a 3/2 red and white Spirit creature token.

**P020d** — for `tribe-spirit` the engine would bring:
**The Restoration of Eiganjo // Architect of Restoration** {2}{W} — Enchantment — Saga // Enchantment Creature — Fox Monk
> (As this Saga enters and after your draw step, add a lore counter.)
> I — Search your library for a basic Plains card, reveal it, put it into your hand, then shuffle.
> II — You may discard a card. When you do, return target permanent card with mana value 2 or less from your graveyard to the battlefield tapped.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // Vigilance
> Whenever this creature attacks or blocks, create a 1/1 colorless Spirit creature token.

---

### C121
**Healing Technique** {3}{G} — Sorcery
> Demonstrate (When you cast this spell, you may copy it. If you do, choose an opponent to also copy it. Players may choose new targets for their copies.)
> Return target card from your graveyard to your hand. You gain life equal to that card's mana value. Exile Healing Technique.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P121a** — for `mill` the engine would bring:
**Smuggler's Surprise** {G} — Instant
> Spree (Choose one or more additional costs.)
> + {2} — Mill four cards. You may put up to two creature and/or land cards from among the milled cards into your hand.
> + {4}{G} — You may put up to two creature cards from your hand onto the battlefield.
> + {1} — Creatures you control with power 4 or greater gain hexproof and indestructible until end of turn.

**P121b** — for `mill` the engine would bring:
**Aftermath Analyst** {1}{G} — Creature — Elf Detective 1/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{G}, Sacrifice this creature: Return all land cards from your graveyard to the battlefield tapped.

**P121c** — for `discard` the engine would bring:
**Aether Rift** {1}{R}{G} — Enchantment
> At the beginning of your upkeep, discard a card at random. If you discard a creature card this way, return it from your graveyard to the battlefield unless any player pays 5 life.

**P121d** — for `discard` the engine would bring:
**Bag of Holding** {1} — Artifact
> Whenever you discard a card, exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {4}, {T}, Sacrifice this artifact: Return all cards exiled with this artifact to their owner's hand.

**P121e** — for `graveyard` the engine would bring:
**Mineshaft Spider** {3}{G} — Creature — Spider 3/4
> Reach
> When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P121f** — for `graveyard` the engine would bring:
**Excavation Mole** {2}{G} — Creature — Mole 3/3
> Trample
> When this creature enters, mill three cards.

---

### C122
**Baron Strucker, HYDRA Overlord** {2}{B} — Legendary Creature — Human Villain 2/2
> Villain spells you cast cost {1} less to cast.
> Whenever another Villain you control enters, you may have it connive. Do this only once each turn. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

The engine says it looks for: `tribe-villain`

**P122a** — for `tribe-villain` the engine would bring:
**Hammerhead, Maggia Boss** {1}{B} — Legendary Creature — Human Rogue Villain 2/1
> Sacrifice another creature or artifact: Put a +1/+1 counter on Hammerhead.

**P122b** — for `tribe-villain` the engine would bring:
**Songbird, Sonic Screamer** {1}{B} — Legendary Creature — Human Villain 2/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Discard a card: Songbird gains flying until end of turn. (She can't be blocked except by creatures with flying or reach.)

---

### C123
**Korvold, Gleeful Glutton** {5}{B}{R}{G} — Legendary Creature — Dragon Noble 4/4
> This spell costs {1} less to cast for each card type among permanents you've sacrificed this turn.
> Flying, trample, haste
> Whenever Korvold deals combat damage to a player, put X +1/+1 counters on Korvold and draw X cards, where X is the number of permanent types among cards in your graveyard.

The engine says it looks for: `graveyard`, `sacrifice`, `mill`

**P123a** — for `graveyard` the engine would bring:
**Mishra, Excavation Prodigy** {2}{R} — Legendary Creature — Human Artificer 2/1
> Haste
> {1}, {T}, Discard a card: Draw a card.
> Whenever you discard one or more artifact cards, add {R}{R}. This ability triggers only once each turn.

**P123b** — for `graveyard` the engine would bring:
**Goblin Picker** {1}{R} — Creature — Goblin 2/2
> {R}, {T}, Discard a card: Draw a card.

**P123c** — for `sacrifice` the engine would bring:
**Marsh Flitter** {3}{B} — Creature — Faerie Rogue 1/1
> Flying
> When this creature enters, create two 1/1 black Goblin Rogue creature tokens.
> Sacrifice a Goblin: This creature has base power and toughness 3/3 until end of turn.

**P123d** — for `sacrifice` the engine would bring:
**Swarming of Moria** {2}{R} — Sorcery
> Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Amass Orcs 2. (Put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P123e** — for `mill` the engine would bring:
**Doom's Servo-Guards** {1}{B} — Artifact Creature — Robot Villain 2/2
> When this creature enters, you gain 2 life and mill two cards. (Put the top two cards of your library into your graveyard.)

**P123f** — for `mill` the engine would bring:
**Thranduil, Sindarin Liege // Silvan Rally** {2}{G/U}{G/U} // {1}{G/U}{G/U} — Legendary Creature — Elf Noble // Sorcery — Adventure 2/3
> Other Elves you control get +1/+1.
> Landfall — Whenever a land you control enters, create a 1/1 green Elf creature token. // Mill four cards, then put up to two land cards from among them into your hand. (Then exile this card. You may cast the creature later from exile.)

---

### C124
**Fighter Class** {R}{W} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, search your library for an Equipment card, reveal it, put it into your hand, then shuffle.
> {1}{R}{W}: Level 2
> Equip abilities you activate cost {2} less to activate.
> {3}{R}{W}: Level 3
> Whenever a creature you control attacks, up to one target creature blocks it this combat if able.

The engine says it looks for: `equipment`, `activated-ability`

**P124a** — for `equipment` the engine would bring:
**Sharpened Pitchfork** {2} — Artifact — Equipment
> Equipped creature has first strike.
> As long as equipped creature is a Human, it gets +1/+1.
> Equip {1}

**P124b** — for `equipment` the engine would bring:
**Ring of Kalonia** {2} — Artifact — Equipment
> Equipped creature has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)
> At the beginning of your upkeep, put a +1/+1 counter on equipped creature if it's green.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P124c** — for `activated-ability` the engine would bring:
**Pit Automaton** {2} — Artifact Creature — Construct 0/4
> Defender
> {T}: Add {C}{C}. Spend this mana only to activate abilities.
> {2}, {T}: When you next activate an exhaust ability that isn't a mana ability this turn, copy it. You may choose new targets for the copy.

**P124d** — for `activated-ability` the engine would bring:
**Knight of Dawn** {1}{W}{W} — Creature — Human Knight 2/2
> First strike
> {W}{W}: This creature gains protection from the color of your choice until end of turn.

---

### C125
**Earthshaker** {4}{R}{R} — Creature — Spirit 4/5
> Whenever you cast a Spirit or Arcane spell, this creature deals 2 damage to each creature without flying.

The engine says it looks for: `tribe-spirit|arcane`

**P125a** — for `tribe-spirit|arcane` the engine would bring:
**Intruding Soulrager** {U}{R} — Creature — Spirit 2/2
> Vigilance
> {T}, Sacrifice a Room: This creature deals 2 damage to each opponent. Draw a card.

**P125b** — for `tribe-spirit|arcane` the engine would bring:
**Changeling Berserker** {3}{R} — Creature — Shapeshifter 5/3
> Changeling (This card is every creature type.)
> Haste
> Champion a creature (When this enters, sacrifice it unless you exile another creature you control. When this leaves the battlefield, that card returns to the battlefield.)

---

### C126
**The Meathook Massacre** {X}{B}{B} — Legendary Enchantment
> When The Meathook Massacre enters, each creature gets -X/-X until end of turn.
> Whenever a creature you control dies, each opponent loses 1 life.
> Whenever a creature an opponent controls dies, you gain 1 life.

The engine says it looks for: `removal`, `sac-outlet`, `tokens`

**P126a** — for `removal` the engine would bring:
**Kuon, Ogre Ascendant // Kuon's Essence** {B}{B}{B} — Legendary Creature — Ogre Monk // Legendary Enchantment 2/4
> At the beginning of the end step, if three or more creatures died this turn, flip Kuon. // At the beginning of each player's upkeep, that player sacrifices a creature of their choice.

**P126b** — for `removal` the engine would bring:
**Tsabo's Assassin** {2}{B}{B} — Creature — Phyrexian Zombie Assassin 1/1
> {T}: Destroy target creature if it shares a color with the most common color among all permanents or a color tied for most common. A creature destroyed this way can't be regenerated.

**P126c** — for `tokens` the engine would bring:
**Send in the Pest** {1}{B} — Sorcery
> Each opponent discards a card. You create a 1/1 black and green Pest creature token with "Whenever this token attacks, you gain 1 life."

**P126d** — for `tokens` the engine would bring:
**Filigree Crawler** {4} — Artifact Creature — Insect 2/2
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.

**P126e** — for `sac-outlet` the engine would bring:
**Pitiless Pontiff** {W}{B} — Creature — Vampire Cleric 2/2
> {1}, Sacrifice another creature: This creature gains deathtouch and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P126f** — for `sac-outlet` the engine would bring:
**Gutless Ghoul** {2}{B} — Snow Creature — Zombie 2/2
> {1}, Sacrifice a creature: You gain 2 life.

---

### C127
**Sanctum of Tranquil Light** {W} — Legendary Enchantment — Shrine
> {5}{W}: Tap target creature. This ability costs {1} less to activate for each Shrine you control.

The engine says it looks for: `tribe-shrine`

**P127a** — for `tribe-shrine` the engine would bring:
**Honden of Cleansing Fire** {3}{W} — Legendary Enchantment — Shrine
> At the beginning of your upkeep, you gain 2 life for each Shrine you control.

**P127b** — for `tribe-shrine` the engine would bring:
**Go-Shintai of Shared Purpose** {3}{W} — Legendary Enchantment Creature — Shrine 1/3
> Vigilance
> At the beginning of your end step, you may pay {1}. If you do, create a 1/1 colorless Spirit creature token for each Shrine you control.

---

### C128
**Flamerush Rider** {4}{R} — Creature — Human Warrior 3/3
> Whenever this creature attacks, create a token that's a copy of another target attacking creature and that's tapped and attacking. Exile the token at end of combat.
> Dash {2}{R}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

The engine says it looks for: `etb`, `attack-trigger`

**P128a** — for `attack-trigger` the engine would bring:
**Iroh, Firebending Instructor** {2}{R} — Legendary Creature — Human Noble Ally 2/2
> Whenever Iroh attacks, attacking creatures get +1/+1 until end of turn.

**P128b** — for `attack-trigger` the engine would bring:
**Cruel Administrator** {3}{B}{R} — Creature — Human Soldier 5/4
> Raid — This creature enters with a +1/+1 counter on it if you attacked this turn.
> Whenever this creature attacks, create a 2/2 red Soldier creature token with firebending 1. (Whenever it attacks, add {R}. This mana lasts until end of combat.)

**P128c** — for `etb` the engine would bring:
**Reclusive Artificer** {2}{U}{R} — Creature — Human Artificer 2/3
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> When this creature enters, you may have it deal damage to target creature equal to the number of artifacts you control.

**P128d** — for `etb` the engine would bring:
**Petravark** {3}{R} — Creature — Nightmare Beast 2/2
> When this creature enters, exile target land.
> When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

---

### C129
**Armor Wars** {2}{U}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You may draw a card for each artifact you control. If you do, each opponent draws a card.
> II — Artifact spells you cast this turn cost {1} less to cast.
> III — This Saga deals X damage to target opponent, where X is the greatest mana value among artifacts you control.

The engine says it looks for: `artifacts`

**P129a** — for `artifacts` the engine would bring:
**Myr Scrapling** {1} — Artifact Creature — Myr 1/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.

**P129b** — for `artifacts` the engine would bring:
**Silver Myr** {2} — Artifact Creature — Myr 1/1
> {T}: Add {U}.

---

### C130
**Ezuri, Claw of Progress** {2}{G}{U} — Legendary Creature — Phyrexian Elf Warrior 3/3
> Whenever a creature you control with power 2 or less enters, you get an experience counter.
> At the beginning of combat on your turn, put X +1/+1 counters on another target creature you control, where X is the number of experience counters you have.

The engine says it looks for: `has:creature+pow<=2`, `tokens`

**P130a** — for `has:creature+pow<=2` the engine would bring:
**Lu Xun, Scholar General** {2}{U}{U} — Legendary Creature — Human Soldier 1/3
> Horsemanship (This creature can't be blocked except by creatures with horsemanship.)
> Whenever Lu Xun deals damage to an opponent, you may draw a card.

**P130b** — for `has:creature+pow<=2` the engine would bring:
**Highspire Artisan** {2}{G} — Creature — Elf Artificer 0/3
> Reach (This creature can block creatures with flying.)
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P130c** — for `tokens` the engine would bring:
**Blighted Burgeoning** {2}{G} — Enchantment — Aura
> Enchant land
> When this Aura enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Whenever enchanted land is tapped for mana, its controller adds an additional one mana of any color.

**P130d** — for `tokens` the engine would bring:
**Geist Snatch** {2}{U}{U} — Instant
> Counter target creature spell. Create a 1/1 blue Spirit creature token with flying.

---

### C131
**Taigam, Master Opportunist** {1}{U} — Legendary Creature — Human Monk 2/2
> Flurry — Whenever you cast your second spell each turn, copy it, then exile the spell you cast with four time counters on it. If it doesn't have suspend, it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may play it without paying its mana cost. If it's a creature, it has haste.)

The engine says it looks for: `second-spell`, `spells`

**P131a** — for `second-spell` the engine would bring:
**Shimmer of Possibility** {1}{U} — Sorcery
> Look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in a random order.

**P131b** — for `second-spell` the engine would bring:
**Winterthorn Blessing** {G}{U} — Sorcery
> Put a +1/+1 counter on up to one target creature you control. Tap up to one target creature you don't control, and that creature doesn't untap during its controller's next untap step.
> Flashback {1}{G}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P131c** — for `spells` the engine would bring:
**Frostveil Ambush** {3}{U}{U} — Instant
> Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.
> Cycling {1} ({1}, Discard this card: Draw a card.)

**P131d** — for `spells` the engine would bring:
**Secrets of the Golden City** {1}{U}{U} — Sorcery
> Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
> Draw two cards. If you have the city's blessing, draw three cards instead.

---

### C132
**Manascape Refractor** {3} — Artifact
> This artifact enters tapped.
> This artifact has all activated abilities of all lands on the battlefield.
> You may spend mana as though it were mana of any color to pay the activation costs of this artifact's abilities.

The engine says it looks for: `activated-ability`

**P132a** — for `activated-ability` the engine would bring:
**Transluminant** {1}{G} — Creature — Dryad Shaman 2/2
> {W}, Sacrifice this creature: Create a 1/1 white Spirit creature token with flying at the beginning of the next end step.

**P132b** — for `activated-ability` the engine would bring:
**Sundering Archaic** {6} — Creature — Avatar 3/3
> Converge — When this creature enters, exile target nonland permanent an opponent controls with mana value less than or equal to the number of colors of mana spent to cast this creature.
> {2}: Put target card from a graveyard on the bottom of its owner's library.

---

### C133
**Progenitor Mimic** {4}{G}{U} — Creature — Shapeshifter 0/0
> You may have this creature enter as a copy of any creature on the battlefield, except it has "At the beginning of your upkeep, if this creature isn't a token, create a token that's a copy of this creature."

The engine says it looks for: `etb`

**P133a** — for `etb` the engine would bring:
**Separatist Voidmage** {3}{U} — Creature — Human Wizard 2/2
> When this creature enters, you may return target creature to its owner's hand.

**P133b** — for `etb` the engine would bring:
**Cloud of Faeries** {1}{U} — Creature — Faerie 1/1
> Flying
> When this creature enters, untap up to two lands.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C134
**Unnatural Moonrise** {R}{G} — Sorcery
> It becomes night. Until end of turn, target creature gets +1/+0 and gains trample and "Whenever this creature deals combat damage to a player, draw a card."
> Flashback {2}{R}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P134a** — for `discard` the engine would bring:
**Page, Loose Leaf** {2} — Legendary Artifact Creature — Construct 0/2
> {T}: Add {C}.
> Grandeur — Discard another card named Page, Loose Leaf: Reveal cards from the top of your library until you reveal an instant or sorcery card. Put that card into your hand and the rest on the bottom of your library in a random order.

**P134b** — for `discard` the engine would bring:
**Incinerating Blast** {4}{R} — Sorcery
> Incinerating Blast deals 6 damage to target creature.
> You may discard a card. If you do, draw a card.

**P134c** — for `mill` the engine would bring:
**Burrowing Razormaw** {2}{G} — Creature — Beast 4/2
> When this creature dies, mill four cards. (Put the top four cards of your library into your graveyard.)

**P134d** — for `mill` the engine would bring:
**Tomakul Scrapsmith** {2}{R} — Creature — Human Artificer 2/1
> When this creature enters, mill three cards. You may put an artifact card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

---

### C135
**Bill Ferny, Bree Swindler** {1}{U} — Legendary Creature — Human Rogue 2/1
> Whenever Bill Ferny becomes blocked, choose one —
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> • Target opponent gains control of target Horse you control. If they do, remove Bill Ferny from combat and create three Treasure tokens.

The engine says it looks for: `tribe-horse`

**P135a** — for `tribe-horse` the engine would bring:
**Colorstorm Stallion** {1}{U}{R} — Creature — Elemental Horse 3/3
> Ward {1}, haste
> Opus — Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. If five or more mana was spent to cast that spell, create a token that's a copy of this creature.

**P135b** — for `tribe-horse` the engine would bring:
**Bloodline Pretender** {3} — Artifact Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> As this creature enters, choose a creature type.
> Whenever another creature you control of the chosen type enters, put a +1/+1 counter on this creature.

---

### C136
**Bellowing Tanglewurm** {3}{G}{G} — Creature — Wurm 4/4
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Other green creatures you control have intimidate.

The engine says it looks for: `has:creature+green`

**P136a** — for `has:creature+green` the engine would bring:
**Graf Mole** {2}{G} — Creature — Mole Beast 2/4
> Whenever you sacrifice a Clue, you gain 3 life.

**P136b** — for `has:creature+green` the engine would bring:
**Merfolk of the Depths** {4}{G/U}{G/U} — Creature — Merfolk Soldier 4/2
> Flash (You may cast this spell any time you could cast an instant.)

---

### C137
**Rampaging Raptor** {2}{R}{R} — Creature — Dinosaur 4/4
> Trample, haste
> {2}{R}: This creature gets +2/+0 until end of turn.
> Whenever this creature deals combat damage to an opponent, it deals that much damage to target planeswalker that player controls or battle that player protects.

The engine says it looks for: `evasion-granting`

**P137a** — for `evasion-granting` the engine would bring:
**Glaive of the Guildpact** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 for each Gate you control and has vigilance and menace. (A creature with menace can't be blocked except by two or more creatures.)
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P137b** — for `evasion-granting` the engine would bring:
**Atarka Pummeler** {4}{R} — Creature — Ogre Warrior 4/5
> Formidable — {3}{R}{R}: Creatures you control gain menace until end of turn. Activate only if creatures you control have total power 8 or greater. (They can't be blocked except by two or more creatures.)

---

### C138
**U.S.S. Enterprise-D, Galaxy-Class** {3} — Legendary Artifact — Spacecraft 4/5
> Whenever one or more charge counters are put on U.S.S. Enterprise-D for the first time each turn, exile the top card of your library. You may play that card this turn.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
> 7+ | Flying, vigilance

The engine says it looks for: `counter-giver`, `tokens`

**P138a** — for `counter-giver` the engine would bring:
**Three Tree Scribe** {1}{G} — Creature — Frog Druid 2/3
> Whenever this creature or another creature you control leaves the battlefield without dying, put a +1/+1 counter on target creature you control.

**P138b** — for `counter-giver` the engine would bring:
**Efflorescence** {2}{G} — Instant
> Put two +1/+1 counters on target creature.
> Infusion — If you gained life this turn, that creature also gains trample and indestructible until end of turn.

**P138c** — for `tokens` the engine would bring:
**Syndicate Messenger** {3}{W} — Creature — Bird 2/3
> Flying
> Afterlife 1 (When this creature dies, create a 1/1 white and black Spirit creature token with flying.)

**P138d** — for `tokens` the engine would bring:
**Pinnacle Starcage** {1}{W}{W} — Artifact
> When this artifact enters, exile all artifacts and creatures with mana value 2 or less until this artifact leaves the battlefield.
> {6}{W}{W}: Put each card exiled with this artifact into its owner's graveyard, then create a 2/2 colorless Robot artifact creature token for each card put into a graveyard this way. Sacrifice this artifact.

---

### C139
**Lich's Mastery** {3}{B}{B}{B} — Legendary Enchantment
> Hexproof
> You can't lose the game.
> Whenever you gain life, draw that many cards.
> Whenever you lose life, for each 1 life you lost, exile a permanent you control or a card from your hand or graveyard.
> When Lich's Mastery leaves the battlefield, you lose the game.

The engine says it looks for: `lifegain`

**P139a** — for `lifegain` the engine would bring:
**Let's Play a Game** {3}{B} — Sorcery
> Delirium — Choose one. If there are four or more card types among cards in your graveyard, choose one or more instead.
> • Creatures your opponents control get -1/-1 until end of turn.
> • Each opponent discards two cards.
> • Each opponent loses 3 life and you gain 3 life.

**P139b** — for `lifegain` the engine would bring:
**Corrupt** {5}{B} — Sorcery
> Corrupt deals damage to any target equal to the number of Swamps you control. You gain life equal to the damage dealt this way.

---

### C140
**Rotlung Reanimator** {2}{B} — Creature — Zombie Cleric 2/2
> Whenever this creature or another Cleric dies, create a 2/2 black Zombie creature token.

The engine says it looks for: `sacrifice`, `tribe-cleric`, `sac-outlet`

**P140a** — for `tribe-cleric` the engine would bring:
**Prideful Feastling** {2}{W/B} — Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Lifelink

**P140b** — for `tribe-cleric` the engine would bring:
**Malakir Blood-Priest** {1}{B} — Creature — Vampire Cleric 2/1
> When this creature enters, each opponent loses X life and you gain X life, where X is the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

**P140c** — for `sacrifice` the engine would bring:
**Ruthless Radrat** {1}{B}{B} — Creature — Rat Mutant 2/2
> Squad—Exile four cards from your graveyard. (As an additional cost to cast this spell, you may pay its squad cost any number of times. When this creature enters, create that many tokens that are copies of it.)
> Menace (This creature can't be blocked except by two or more creatures.)

**P140d** — for `sacrifice` the engine would bring:
**Kaito Shizuki** {1}{U}{B} — Legendary Planeswalker — Kaito
> At the beginning of your end step, if Kaito entered this turn, he phases out.
> +1: Draw a card. Then discard a card unless you attacked this turn.
> −2: Create a 1/1 blue Ninja creature token with "This token can't be blocked."
> −7: You get an emblem with "Whenever a creature you control deals combat damage to a player, search your library for a blue or black creature card, put it onto the battlefield, then shuffle."

**P140e** — for `sac-outlet` the engine would bring:
**Bushmeat Poacher** {3}{B} — Creature — Human Soldier 2/4
> {1}, {T}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness. Draw a card.

**P140f** — for `sac-outlet` the engine would bring:
**Skyclave Shadowcat** {3}{B} — Creature — Cat Horror 3/3
> {1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature.
> Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

---

### C141
**Vash, Freelance Archaeologist** {1}{B}{G} — Legendary Creature — Human Rogue Scientist 2/4
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Whenever a card leaves your graveyard, draw a card. This ability triggers only once each turn.

The engine says it looks for: `graveyard`, `graveyard-ability`, `reanimation`

**P141a** — for `reanimation` the engine would bring:
**It Doesn't Add Up** {3}{B}{B} — Instant
> Return target creature card from your graveyard to the battlefield. Suspect it. (It has menace and can't block.)

**P141b** — for `reanimation` the engine would bring:
**Unbreakable Bond** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield with a lifelink counter on it.

**P141c** — for `graveyard-ability` the engine would bring:
**Entropic Eidolon** {3}{B} — Creature — Spirit 2/2
> {B}, Sacrifice this creature: Target player loses 1 life and you gain 1 life.
> Whenever you cast a multicolored spell, you may return this card from your graveyard to your hand.

**P141d** — for `graveyard-ability` the engine would bring:
**Unshakable Tail** {2}{B} — Creature — Zombie Detective 3/2
> When this creature enters and at the beginning of your upkeep, surveil 1.
> Whenever one or more creature cards are put into your graveyard from your library, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {2}, Sacrifice a Clue: Return this card from your graveyard to your hand.

**P141e** — for `graveyard` the engine would bring:
**Rakdos Guildmage** {B/R}{B/R} — Creature — Zombie Shaman 2/2
> ({B/R} can be paid with either {B} or {R}.)
> {3}{B}, Discard a card: Target creature gets -2/-2 until end of turn.
> {3}{R}: Create a 2/1 red Goblin creature token with haste. Exile it at the beginning of the next end step.

**P141f** — for `graveyard` the engine would bring:
**Lim-Dûl's Paladin** {2}{B}{R} — Creature — Human Knight 0/3
> Trample
> At the beginning of your upkeep, you may discard a card. If you don't, sacrifice this creature and draw a card.
> Whenever this creature becomes blocked, it gets +6/+3 until end of turn.
> Whenever this creature attacks and isn't blocked, it assigns no combat damage this turn and defending player loses 4 life.

---

### C142
**Caradora, Heart of Alacria** {2}{G}{W} — Legendary Creature — Human Knight 4/2
> When Caradora enters, you may search your library for a Mount or Vehicle card, reveal it, put it into your hand, then shuffle.
> If one or more +1/+1 counters would be put on a creature or Vehicle you control, that many plus one +1/+1 counters are put on it instead.

The engine says it looks for: `counters`, `vehicles`, `tribe-mount`

**P142a** — for `vehicles` the engine would bring:
**Tangle Tumbler** {3} — Artifact — Vehicle 6/6
> Vigilance
> {3}, {T}: Put a +1/+1 counter on target creature.
> Tap two untapped tokens you control: This Vehicle becomes an artifact creature until end of turn.

**P142b** — for `vehicles` the engine would bring:
**Detention Chariot** {4}{W}{W} — Artifact — Vehicle 6/6
> When this Vehicle enters, exile target artifact or creature an opponent controls until this Vehicle leaves the battlefield.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)
> Cycling {W} ({W}, Discard this card: Draw a card.)

**P142c** — for `tribe-mount` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

**P142d** — for `tribe-mount` the engine would bring:
**Rooftop Percher** {5} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> Flying
> When this creature enters, exile up to two target cards from graveyards. You gain 3 life.

**P142e** — for `counters` the engine would bring:
**Somberwald Spider** {4}{G} — Creature — Spider 2/4
> Reach (This creature can block creatures with flying.)
> Morbid — This creature enters with two +1/+1 counters on it if a creature died this turn.

**P142f** — for `counters` the engine would bring:
**Warden of the Grove** {2}{G} — Creature — Hydra 2/2
> At the beginning of your end step, put a +1/+1 counter on this creature.
> Whenever another nontoken creature you control enters, it endures X, where X is the number of counters on this creature. (Put X +1/+1 counters on the creature that entered or create an X/X white Spirit creature token.)

---

### C143
**Fynn, the Fangbearer** {1}{G} — Legendary Creature — Human Warrior 1/3
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Whenever a creature you control with deathtouch deals combat damage to a player, that player gets two poison counters. (A player with ten or more poison counters loses the game.)

The engine says it looks for: `poison`, `has:creature+deathtouch`

**P143a** — for `poison` the engine would bring:
**Bloodroot Apothecary** {2}{G} — Creature — Squirrel Druid 3/3
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters. A player with ten or more poison counters loses the game.)
> When this creature enters, you and target opponent each create a Treasure token.
> Whenever an opponent sacrifices a noncreature token, that player gets two poison counters.

**P143b** — for `poison` the engine would bring:
**Tyrranax Atrocity** {3}{G}{G} — Creature — Phyrexian Dinosaur 4/4
> Haste
> Toxic 3 (Players dealt combat damage by this creature also get three poison counters.)

**P143c** — for `has:creature+deathtouch` the engine would bring:
**Arcane Amphisbaena** {1}{G} — Creature — Snake 1/1
> Deathtouch
> When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P143d** — for `has:creature+deathtouch` the engine would bring:
**Sluiceway Scorpion** {2}{B}{G} — Creature — Scorpion 2/2
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Scavenge {1}{B}{G} ({1}{B}{G}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

---

### C144
**Phyrexian Delver** {3}{B}{B} — Creature — Phyrexian Zombie 3/2
> When this creature enters, return target creature card from your graveyard to the battlefield. You lose life equal to that card's mana value.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P144a** — for `discard` the engine would bring:
**Strongarm Tactics** {1}{B} — Sorcery
> Each player discards a card. Then each player who didn't discard a creature card this way loses 4 life.

**P144b** — for `discard` the engine would bring:
**Thought Gorger** {2}{B}{B} — Creature — Horror 2/2
> Trample
> When this creature enters, put a +1/+1 counter on it for each card in your hand. If you do, discard your hand.
> When this creature leaves the battlefield, draw a card for each +1/+1 counter on it.

**P144c** — for `mill` the engine would bring:
**Sibsig Host** {4}{B} — Creature — Zombie 2/6
> When this creature enters, each player mills three cards.

**P144d** — for `mill` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

**P144e** — for `graveyard` the engine would bring:
**Eye Collector** {B} — Creature — Faerie 1/1
> Flying
> Whenever this creature deals combat damage to a player, each player mills a card. (Each player puts the top card of their library into their graveyard.)

**P144f** — for `graveyard` the engine would bring:
**Ceremonial Knife** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature deals combat damage, create a Blood token." (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C145
**Niko Aris** {X}{W}{U}{U} — Legendary Planeswalker — Niko
> When Niko Aris enters, create X Shard tokens. (They're enchantments with "{2}, Sacrifice this token: Scry 1, then draw a card.")
> +1: Up to one target creature you control can't be blocked this turn. Whenever that creature deals damage this turn, return it to its owner's hand.
> −1: Niko Aris deals 2 damage to target tapped creature for each card you've drawn this turn.
> −1: Create a Shard token.

The engine says it looks for: `saboteur`

**P145a** — for `saboteur` the engine would bring:
**Vanguard Suppressor** {3}{U} — Creature — Astartes Warrior 3/2
> Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
> Flying
> Suppressing Fire — Whenever this creature deals combat damage to a player, draw a card.

**P145b** — for `saboteur` the engine would bring:
**Memory Vampire** {4}{U}{B} — Creature — Vampire Detective 4/4
> Flying
> Whenever this creature deals combat damage to a player, any number of target players each mill that many cards. Then you may collect evidence 9. When you do, you may cast target nonland card from defending player's graveyard without paying its mana cost.

---

### C146
**Maestros Initiate** {2}{B} — Creature — Human Citizen 3/1
> {4}{U/R}, Exile this card from your graveyard: Draw two cards, then discard a card.

The engine says it looks for: `discard`, `mill`

**P146a** — for `discard` the engine would bring:
**Madame Masque** {4}{B} — Legendary Creature — Human Villain 3/2
> When Madame Masque enters, she connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you draw your second card each turn, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

**P146b** — for `discard` the engine would bring:
**Skull Rend** {3}{B}{R} — Sorcery
> Skull Rend deals 2 damage to each opponent. Those players each discard two cards at random.

**P146c** — for `mill` the engine would bring:
**Magus of the Chains** {1}{B} — Creature — Human Wizard 2/2
> If a player would draw a card except the first one they draw in each of their draw steps, that player discards a card instead. If the player discards a card this way, they draw a card. If the player doesn't discard a card this way, they mill a card.

**P146d** — for `mill` the engine would bring:
**HYDRA Troopers** {2}{B} — Creature — Human Soldier Villain 3/2
> When this creature enters, create a tapped 2/1 black Villain creature token with menace if there are two or more creature cards in your graveyard. Otherwise, mill two cards. (Put the top two cards of your library into your graveyard.)

---

### C147
**Sheoldred, Whispering One** {5}{B}{B} — Legendary Creature — Phyrexian Praetor 6/6
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> At the beginning of your upkeep, return target creature card from your graveyard to the battlefield.
> At the beginning of each opponent's upkeep, that player sacrifices a creature of their choice.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P147a** — for `mill` the engine would bring:
**Nezumi Freewheeler // Hideous Fleshwheeler** {3}{B} — Creature — Rat Samurai // Creature — Phyrexian Rat 3/3
> Menace
> When this creature enters, each player mills three cards. (To mill three cards, a player puts the top three cards of their library into their graveyard.)
> {5}{W/P}: Transform this creature. Activate only as a sorcery. ({W/P} can be paid with either {W} or 2 life.) // Menace (This creature can't be blocked except by two or more creatures.)
> When this creature transforms into Hideous Fleshwheeler, put target permanent card with mana value 2 or less from a graveyard onto the battlefield under your control.

**P147b** — for `mill` the engine would bring:
**The Mouth of Sauron** {3}{U}{B} — Legendary Creature — Human Advisor 3/4
> When The Mouth of Sauron enters, target player mills three cards. Then amass Orcs X, where X is the number of instant and sorcery cards in that player's graveyard. (Put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P147c** — for `discard` the engine would bring:
**Skirsdag Supplicant** {2}{B} — Creature — Human Cleric 2/3
> {B}, {T}, Discard a card: Each player loses 2 life.

**P147d** — for `discard` the engine would bring:
**Malfegor** {2}{B}{B}{R}{R} — Legendary Creature — Demon Dragon 6/6
> Flying
> When Malfegor enters, discard your hand. Each opponent sacrifices a creature of their choice for each card discarded this way.

**P147e** — for `graveyard` the engine would bring:
**Sludge Titan** {4}{B/G}{B/G} — Creature — Zombie Giant 6/6
> Trample
> Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

**P147f** — for `graveyard` the engine would bring:
**Page, Loose Leaf** {2} — Legendary Artifact Creature — Construct 0/2
> {T}: Add {C}.
> Grandeur — Discard another card named Page, Loose Leaf: Reveal cards from the top of your library until you reveal an instant or sorcery card. Put that card into your hand and the rest on the bottom of your library in a random order.

---

### C148
**Tainted Observer** {1}{G}{U} — Creature — Phyrexian Bird 2/3
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `poison`, `tokens`

**P148a** — for `tokens` the engine would bring:
**Squirrel Wrangler** {2}{G}{G} — Creature — Human Druid 2/2
> {1}{G}, Sacrifice a land: Create two 1/1 green Squirrel creature tokens.
> {1}{G}, Sacrifice a land: Squirrel creatures get +1/+1 until end of turn.

**P148b** — for `tokens` the engine would bring:
**Seraphic Steed** {G}{W} — Creature — Unicorn Mount 2/2
> First strike, lifelink
> Whenever this creature attacks while saddled, create a 3/3 white Angel creature token with flying.
> Saddle 4 (Tap any number of other creatures you control with total power 4 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

**P148c** — for `poison` the engine would bring:
**Viral Drake** {3}{U} — Creature — Phyrexian Drake 1/4
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {3}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P148d** — for `poison` the engine would bring:
**Hish of the Snake Cult** {2}{B}{G}{U} — Legendary Creature — Snake 2/5
> Nagas and Serpents you control are Snakes. (We'll errata this to be true.)
> Snakes you control have daunt, deathtouch, and poisonous 2. (A creature with daunt can't be blocked by creatures with power 2 or less. Whenever a creature with poisonous 2 deals combat damage to a player, that player gets two poison counters.)

**P148e** — for `counters` the engine would bring:
**Duskshell Crawler** {1}{G} — Creature — Insect 0/3
> When this creature enters, put a +1/+1 counter on target creature.
> Each creature you control with a +1/+1 counter on it has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

**P148f** — for `counters` the engine would bring:
**Korozda Monitor** {2}{G}{G} — Creature — Lizard 3/3
> Trample
> Scavenge {5}{G}{G} ({5}{G}{G}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

---

### C149
**Kolaghan Forerunners** {2}{R} — Creature — Human Berserker */3
> Trample
> Kolaghan Forerunners's power is equal to the number of creatures you control.
> Dash {2}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

The engine says it looks for: `tokens`

**P149a** — for `tokens` the engine would bring:
**Fire Nation Archers** {3}{R} — Creature — Human Archer 3/4
> Reach (This creature can block creatures with flying.)
> {5}: This creature deals 2 damage to each opponent. Create a 2/2 red Soldier creature token.

**P149b** — for `tokens` the engine would bring:
**Cleveland Booker, Empath** {2}{R/G}{R/G} — Legendary Creature — Kwejian Rogue 2/2
> Landfall — Whenever a land you control enters, create a 2/2 red and green Worm creature token with "This token can't block."
> {8}: Creatures you control get +2/+0 until end of turn.

---

### C150
**Piety Charm** {W} — Instant
> Choose one —
> • Destroy target Aura attached to a creature.
> • Target Soldier creature gets +2/+2 until end of turn.
> • Creatures you control gain vigilance until end of turn.

The engine says it looks for: `tribe-soldier`

**P150a** — for `tribe-soldier` the engine would bring:
**Taj-Nar Swordsmith** {3}{W} — Creature — Cat Soldier 2/3
> When this creature enters, you may pay {X}. If you do, search your library for an Equipment card with mana value X or less, put that card onto the battlefield, then shuffle.

**P150b** — for `tribe-soldier` the engine would bring:
**Water Tribe Rallier** {1}{W} — Creature — Human Soldier Ally 2/2
> Waterbend {5}: Look at the top four cards of your library. You may reveal a creature card with power 3 or less from among them and put it into your hand. Put the rest on the bottom of your library in a random order. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

---

### C151
**The Thirteenth Doctor** {1}{G}{U} — Legendary Creature — Time Lord Doctor 2/2
> Paradox — Whenever you cast a spell from anywhere other than your hand, put a +1/+1 counter on target creature.
> Team TARDIS — At the beginning of your end step, untap each creature you control with a counter on it.

The engine says it looks for: `adventure`, `cast-from-exile`, `counters`, `graveyard-ability`

**P151a** — for `cast-from-exile` the engine would bring:
**Outcaster Trailblazer** {2}{G} — Creature — Human Druid 4/2
> When this creature enters, add one mana of any color.
> Whenever another creature you control with power 4 or greater enters, draw a card.
> Plot {2}{G} (You may pay {2}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P151b** — for `cast-from-exile` the engine would bring:
**Slickshot Lockpicker** {2}{U} — Creature — Human Rogue 2/3
> When this creature enters, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)
> Plot {2}{U} (You may pay {2}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P151c** — for `counters` the engine would bring:
**Blighted Burgeoning** {2}{G} — Enchantment — Aura
> Enchant land
> When this Aura enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Whenever enchanted land is tapped for mana, its controller adds an additional one mana of any color.

**P151d** — for `counters` the engine would bring:
**Valentin, Dean of the Vein // Lisette, Dean of the Root** {B} — Legendary Creature — Vampire Warlock // Legendary Creature — Human Druid 1/1
> Menace, lifelink
> If a nontoken creature an opponent controls would die, exile it instead. When you do, you may pay {2}. If you do, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life." // Whenever you gain life, you may pay {1}. If you do, put a +1/+1 counter on each creature you control and those creatures gain trample until end of turn.

**P151e** — for `graveyard-ability` the engine would bring:
**Trove Tracker** {2}{U} — Creature — Human Pirate 2/2
> When this creature dies, draw a card.
> Encore {5}{U}{U} ({5}{U}{U}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

**P151f** — for `graveyard-ability` the engine would bring:
**Wild Hunger** {2}{G} — Instant
> Target creature gets +3/+1 and gains trample until end of turn.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C152
**Consuming Blob** {3}{G}{G} — Creature — Ooze */*+1
> Consuming Blob's power is equal to the number of card types among cards in your graveyard and its toughness is equal to that number plus 1.
> At the beginning of your end step, create a green Ooze creature token with "This token's power is equal to the number of card types among cards in your graveyard and its toughness is equal to that number plus 1."

The engine says it looks for: `graveyard`, `mill`, `discard`

**P152a** — for `discard` the engine would bring:
**Hazoret's Monument** {3} — Legendary Artifact
> Red creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, you may discard a card. If you do, draw a card.

**P152b** — for `discard` the engine would bring:
**Fodder Tosser** {3} — Artifact
> {T}, Discard a card: This artifact deals 2 damage to target player or planeswalker.

**P152c** — for `graveyard` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

**P152d** — for `graveyard` the engine would bring:
**Erstwhile Trooper** {1}{B}{G} — Creature — Zombie Soldier 2/2
> Discard a creature card: This creature gets +2/+2 and gains trample until end of turn. Activate only once each turn.

**P152e** — for `mill` the engine would bring:
**Dredger's Insight** {1}{G} — Enchantment
> Whenever one or more artifact and/or creature cards leave your graveyard, you gain 1 life.
> When this enchantment enters, mill four cards. You may put an artifact, creature, or land card from among the milled cards into your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

**P152f** — for `mill` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

---

### C153
**Tazri, Stalwart Survivor** {2}{W} — Legendary Creature — Human Warrior 3/3
> Each creature you control has "{T}: Add one mana of any of this creature's colors. Spend this mana only to activate an ability of a creature. Activate only if this creature has another activated ability."
> {W}{U}{B}{R}{G}, {T}: Mill five cards. Put all creature cards with activated abilities that aren't mana abilities from among the milled cards into your hand.

The engine says it looks for: `activated-ability`

**P153a** — for `activated-ability` the engine would bring:
**Garth One-Eye** {W}{U}{B}{R}{G} — Legendary Creature — Human Wizard 5/5
> {T}: Choose a card name that hasn't been chosen from among Disenchant, Braingeyser, Terror, Shivan Dragon, Regrowth, and Black Lotus. Create a copy of the card with the chosen name. You may cast the copy. (You still pay its costs.)

**P153b** — for `activated-ability` the engine would bring:
**Crowd Favorites** {6}{W} — Creature — Human Soldier 4/4
> {3}{W}: Tap target creature.
> {3}{W}: This creature gets +0/+5 until end of turn.

---

### C154
**Vorel of the Hull Clade** {1}{G}{U} — Legendary Creature — Human Merfolk 1/4
> {G}{U}, {T}: Double the number of each kind of counter on target artifact, creature, or land.

The engine says it looks for: `counters`

**P154a** — for `counters` the engine would bring:
**Assimilate Essence** {1}{U} — Instant
> Counter target creature or battle spell unless its controller pays {4}. If they do, you incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

**P154b** — for `counters` the engine would bring:
**Ravenous Leucrocota** {3}{G} — Creature — Beast 2/4
> Vigilance
> {6}{G}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)

---

### C155
**Blizzard Strix** {4}{U} — Snow Creature — Bird 3/2
> Flash
> Flying
> When this creature enters, if you control another snow permanent, exile target permanent other than this creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `snow`, `has:permanent+snow`, `etb`

**P155a** — for `snow` the engine would bring:
**Abominable Treefolk** {2}{G}{U} — Snow Creature — Treefolk */*
> Trample
> Abominable Treefolk's power and toughness are each equal to the number of snow permanents you control.
> When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

**P155b** — for `snow` the engine would bring:
**Berg Strider** {4}{U} — Snow Creature — Giant Wizard 4/4
> When this creature enters, tap target artifact or creature an opponent controls. If {S} was spent to cast this spell, that permanent doesn't untap during its controller's next untap step. ({S} is mana from a snow source.)

**P155c** — for `etb` the engine would bring:
**Happy Hogan, Bodyguard** {5}{U} — Legendary Creature — Human Advisor 3/3
> Vigilance
> When Happy Hogan enters, the owner of target creature an opponent controls puts it into their library second from the top or on the bottom.

**P155d** — for `etb` the engine would bring:
**Diminisher Witch** {2}{U} — Creature — Human Warlock 3/2
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> When this creature enters, if it was bargained, create a Cursed Role token attached to target creature an opponent controls. (If you control another Role on it, put that one into the graveyard. Enchanted creature is 1/1.)

**P155e** — for `has:permanent+snow` the engine would bring:
**Narfi, Betrayer King** {3}{U}{B} — Legendary Snow Creature — Zombie Wizard 4/3
> Other snow and Zombie creatures you control get +1/+1.
> {S}{S}{S}: Return this card from your graveyard to the battlefield tapped. ({S} can be paid with one mana from a snow source.)

**P155f** — for `has:permanent+snow` the engine would bring:
**Blizzard Specter** {2}{U}{B} — Snow Creature — Specter 2/3
> Flying
> Whenever this creature deals combat damage to a player, choose one —
> • That player returns a permanent they control to its owner's hand.
> • That player discards a card.

---

### C156
**Catapult Fodder // Catapult Captain** {2}{B} — Creature — Zombie // Creature — Zombie 1/5
> At the beginning of combat on your turn, if you control three or more creatures that each have toughness greater than their power, transform this creature. // {2}{B}, {T}, Sacrifice another creature: Target opponent loses life equal to the sacrificed creature's toughness.

The engine says it looks for: `high-toughness`, `death-trigger`, `tokens`

**P156a** — for `high-toughness` the engine would bring:
**Dirtwater Wraith** {3}{B} — Creature — Wraith 1/3
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> {B}: This creature gets +1/+0 until end of turn.

**P156b** — for `high-toughness` the engine would bring:
**Novice Occultist** {1}{B} — Creature — Human Wizard 1/2
> When this creature dies, you draw a card and you lose 1 life.

**P156c** — for `tokens` the engine would bring:
**Shamble Back** {B} — Sorcery
> Exile target creature card from a graveyard. Create a 2/2 black Zombie creature token. You gain 2 life.

**P156d** — for `tokens` the engine would bring:
**Stingerquill Charm** {B}{R} — Instant
> Choose one —
> • Stingerquill Charm deals 3 damage to any target.
> • Target creature gains first strike and deathtouch until end of turn.
> • Create a 2/2 colorless Wizard Soldier creature token named Cadet. It gains haste until end of turn.

**P156e** — for `death-trigger` the engine would bring:
**Tenacious Dead** {B} — Creature — Skeleton Warrior 1/1
> When this creature dies, you may pay {1}{B}. If you do, return it to the battlefield tapped under its owner's control.

**P156f** — for `death-trigger` the engine would bring:
**Vogar, Necropolis Tyrant** {3}{B}{B} — Legendary Creature — Zombie Giant 4/4
> Menace
> Whenever another creature dies during your turn, put a +1/+1 counter on Vogar.
> When Vogar dies, draw a card for each +1/+1 counter on it.

---

### C157
**Kumena, Tyrant of Orazca** {1}{G}{U} — Legendary Creature — Merfolk Shaman 2/4
> Tap another untapped Merfolk you control: Kumena can't be blocked this turn.
> Tap three untapped Merfolk you control: Draw a card.
> Tap five untapped Merfolk you control: Put a +1/+1 counter on each Merfolk you control.

The engine says it looks for: `tribe-merfolk`

**P157a** — for `tribe-merfolk` the engine would bring:
**Attuma, Atlantean Warlord** {2}{U}{U} — Legendary Creature — Merfolk Warrior Villain 3/4
> Other Merfolk you control get +1/+1.
> Whenever one or more Merfolk you control attack a player, draw a card.

**P157b** — for `tribe-merfolk` the engine would bring:
**Eclipsed Merrow** {W/U}{W/U}{W/U} — Creature — Merfolk Scout 2/3
> When this creature enters, look at the top four cards of your library. You may reveal a Merfolk, Plains, or Island card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

---

### C158
**Tempest Hawk** {2}{W} — Creature — Bird 2/2
> Flying
> Whenever this creature deals combat damage to a player, you may search your library for a card named Tempest Hawk, reveal it, put it into your hand, then shuffle.
> A deck can have any number of cards named Tempest Hawk.

The engine says it looks for: `card:Tempest_Hawk`

(no card in the pool supplies `card:Tempest_Hawk`)

---

### C159
**Bident of Thassa** {2}{U}{U} — Legendary Enchantment Artifact
> Whenever a creature you control deals combat damage to a player, you may draw a card.
> {1}{U}, {T}: Creatures your opponents control attack this turn if able.

The engine says it looks for: `fliers`, `evasion-granting`

**P159a** — for `evasion-granting` the engine would bring:
**Aerial Formation** {U} — Instant
> Strive — This spell costs {2}{U} more to cast for each target beyond the first.
> Any number of target creatures each get +1/+1 and gain flying until end of turn.

**P159b** — for `evasion-granting` the engine would bring:
**Zenith Seeker** {3}{U} — Creature — Bird Wizard 2/2
> Flying
> Whenever you cycle or discard a card, target creature gains flying until end of turn.

**P159c** — for `fliers` the engine would bring:
**Supreme Exemplar** {6}{U} — Creature — Elemental 10/10
> Flying
> Champion an Elemental (When this enters, sacrifice it unless you exile another Elemental you control. When this leaves the battlefield, that card returns to the battlefield.)

**P159d** — for `fliers` the engine would bring:
**Teo, Spirited Glider** {3}{U} — Legendary Creature — Human Pilot Ally 1/4
> Flying
> Whenever one or more creatures you control with flying attack, draw a card, then discard a card. When you discard a nonland card this way, put a +1/+1 counter on target creature you control.

---

### C160
**Flavor Disaster** {4}{G} — Enchantment Creature — Elemental Pirate 4/3
> Reach
> When Flavor Disaster enters the battlefield or when it's turned face up, target creature gets +X/+X until end of turn, where X is Flavor Disaster's power.
> Negamorph {1}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its negamorph cost and put a -1/-1 counter on it.)

The engine says it looks for: `morph`

**P160a** — for `morph` the engine would bring:
**Aerie Bowmasters** {2}{G}{G} — Creature — Dog Archer 3/4
> Reach (This creature can block creatures with flying.)
> Megamorph {5}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

**P160b** — for `morph` the engine would bring:
**Expert-Level Safe** {2} — Artifact
> When this artifact enters, exile the top two cards of your library face down.
> {1}, {T}: You and target opponent each secretly choose 1, 2, or 3. Then those choices are revealed. If they match, sacrifice this artifact and put all cards exiled with it into their owners' hands. Otherwise, exile the top card of your library face down.

---

### C161
**Gollum, Patient Plotter** {1}{B} — Legendary Creature — Halfling Horror 3/1
> When Gollum leaves the battlefield, the Ring tempts you.
> {B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

The engine says it looks for: `death-trigger`, `discard`, `mill`, `tokens`, `ring`

**P161a** — for `ring` the engine would bring:
**Sam's Desperate Rescue** {B} — Sorcery
> Return target creature card from your graveyard to your hand. The Ring tempts you.

**P161b** — for `ring` the engine would bring:
**Inherited Envelope** {3} — Artifact
> When this artifact enters, the Ring tempts you.
> {T}: Add one mana of any color.

**P161c** — for `death-trigger` the engine would bring:
**Dreadhorde Butcher** {B}{R} — Creature — Zombie Warrior 1/1
> Haste
> Whenever this creature deals combat damage to a player or planeswalker, put a +1/+1 counter on this creature.
> When this creature dies, it deals damage equal to its power to any target.

**P161d** — for `death-trigger` the engine would bring:
**Brotherhood Patriarch** {3}{B} — Creature — Human Assassin 4/1
> When this creature dies, each opponent loses 2 life and you gain 2 life.

**P161e** — for `discard` the engine would bring:
**Key to the City** {2} — Artifact
> {T}, Discard a card: Up to one target creature can't be blocked this turn.
> Whenever this artifact becomes untapped, you may pay {2}. If you do, draw a card.

**P161f** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

---

### C162
**Woodland Liege** {2}{G} — Creature — Elf Druid Noble 2/2
> Whenever a Beast you control enters, draw a card.

The engine says it looks for: `tribe-beast`

**P162a** — for `tribe-beast` the engine would bring:
**Icecave Crasher** {3}{G} — Creature — Beast 4/4
> Trample
> Landfall — Whenever a land you control enters, this creature gets +1/+0 until end of turn.

**P162b** — for `tribe-beast` the engine would bring:
**Altanak, the Thrice-Called** {5}{G}{G} — Legendary Creature — Insect Beast 9/9
> Trample
> Whenever Altanak becomes the target of a spell or ability an opponent controls, draw a card.
> {1}{G}, Discard this card: Return target land card from your graveyard to the battlefield tapped.

---

### C163
**Rhox Faithmender** {3}{W} — Creature — Rhino Monk 1/5
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> If you would gain life, you gain twice that much life instead.

The engine says it looks for: `lifegain`

**P163a** — for `lifegain` the engine would bring:
**Shepherd of Heroes** {4}{W} — Creature — Angel Cleric 3/4
> Flying
> When this creature enters, you gain 2 life for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

**P163b** — for `lifegain` the engine would bring:
**Divine Congregation** {3}{W} — Sorcery
> You gain 2 life for each creature target player controls.
> Suspend 5—{1}{W} (Rather than cast this card from your hand, you may pay {1}{W} and exile it with five time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

---

### C164
**Astor, Bearer of Blades** {2}{R}{W} — Legendary Creature — Human Warrior 4/4
> When Astor enters, look at the top seven cards of your library. You may reveal an Equipment or Vehicle card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Equipment you control have equip {1}.
> Vehicles you control have crew 1.

The engine says it looks for: `equipment`, `vehicles`

**P164a** — for `equipment` the engine would bring:
**Barbed Battlegear** {3} — Artifact — Equipment
> Equipped creature gets +4/-1.
> Equip {2}

**P164b** — for `equipment` the engine would bring:
**Andúril, Narsil Reforged** {2} — Legendary Artifact — Equipment
> Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
> Whenever equipped creature attacks, put a +1/+1 counter on each creature you control. If you have the city's blessing, put two +1/+1 counters on each creature you control instead.
> Equip {3}

**P164c** — for `vehicles` the engine would bring:
**Funeral Longboat** {2} — Artifact — Vehicle 3/3
> Vigilance
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P164d** — for `vehicles` the engine would bring:
**Midnight Crusader Shuttle** {4} — Artifact — Vehicle 3/4
> Midnight Entity — Whenever this Vehicle attacks, defending player faces a villainous choice — That player sacrifices a creature of their choice, or you gain control of a creature of your choice that player controls until end of turn. If you gain control of a creature this way, tap it, and it's attacking that player.
> Crew 2

---

### C165
**Battle Cry Goblin** {1}{R} — Creature — Goblin 2/2
> {1}{R}: Goblins you control get +1/+0 and gain haste until end of turn.
> Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, create a 1/1 red Goblin creature token that's tapped and attacking.

The engine says it looks for: `tribe-goblin`, `buff`

**P165a** — for `tribe-goblin` the engine would bring:
**Rabble-Rouser** {3}{R} — Creature — Goblin Shaman 1/1
> Bloodthirst 1 (If an opponent was dealt damage this turn, this creature enters with a +1/+1 counter on it.)
> {R}, {T}: Attacking creatures get +X/+0 until end of turn, where X is this creature's power.

**P165b** — for `tribe-goblin` the engine would bring:
**Swarming Goblins** {4}{R} — Creature — Goblin 4/3
> When this creature enters, roll a d20.
> 1—9 | Create a 1/1 red Goblin creature token.
> 10—19 | Create two of those tokens.
> 20 | Create three of those tokens.

**P165c** — for `buff` the engine would bring:
**Sangrite Backlash** {B/G}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/-3.

**P165d** — for `buff` the engine would bring:
**Cartouche of Zeal** {R} — Enchantment — Aura Cartouche
> Enchant creature you control
> When this Aura enters, target creature can't block this turn.
> Enchanted creature gets +1/+1 and has haste. (It can attack and {T} no matter when it came under your control.)

---

### C166
**Supplant Form** {4}{U}{U} — Instant
> Return target creature to its owner's hand. You create a token that's a copy of that creature.

The engine says it looks for: `etb`

**P166a** — for `etb` the engine would bring:
**Gryff Vanguard** {4}{U} — Creature — Human Knight 3/2
> Flying
> When this creature enters, draw a card.

**P166b** — for `etb` the engine would bring:
**Cartographer's Companion** {3} — Artifact Creature — Gnome 2/1
> When this creature enters, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

---

### C167
**Crowded Crypt** {2}{B} — Artifact
> {T}: Add {B}.
> Whenever a creature you control dies, put a corpse counter on this artifact.
> {4}{B}{B}, {T}, Sacrifice this artifact: Create a 2/2 black Zombie creature token with decayed for each corpse counter on this artifact. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

The engine says it looks for: `sac-outlet`, `tokens`

**P167a** — for `tokens` the engine would bring:
**Promise of Aclazotz // Foul Rebirth** {1}{B} // {2}{B} — Enchantment // Sorcery — Adventure
> At the beginning of your end step, you may sacrifice a non-Demon creature. If you do, populate. (Create a token that's a copy of a creature token you control.) // Sacrifice a non-Demon creature. If you do, create a 4/3 white and black Vampire Demon creature token with flying.

**P167b** — for `tokens` the engine would bring:
**Skirk Ridge Exhumer** {1}{B} — Creature — Zombie Spellshaper 1/1
> {B}, {T}, Discard a card: Create a 1/1 black Zombie Goblin creature token named Festering Goblin. It has "When this token dies, target creature gets -1/-1 until end of turn."

**P167c** — for `sac-outlet` the engine would bring:
**Gnawing Zombie** {1}{B} — Creature — Zombie 1/3
> {1}{B}, Sacrifice a creature: Target player loses 1 life and you gain 1 life.

**P167d** — for `sac-outlet` the engine would bring:
**Cabal Patriarch** {3}{B}{B}{B} — Legendary Creature — Human Wizard 5/5
> {2}{B}, Sacrifice a creature: Target creature gets -2/-2 until end of turn.
> {2}{B}, Exile a creature card from your graveyard: Target creature gets -2/-2 until end of turn.

---

### C168
**Dream Spoilers** {3}{B} — Creature — Faerie Warlock 2/2
> Flying
> Whenever you cast a spell during an opponent's turn, up to one target creature an opponent controls gets -1/-1 until end of turn.

The engine says it looks for: `spells`, `flash`

**P168a** — for `flash` the engine would bring:
**Offer Immortality** {1}{B} — Instant
> Target creature gains deathtouch and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P168b** — for `flash` the engine would bring:
**Dark Triumph** {4}{B} — Instant
> If you control a Swamp, you may sacrifice a creature rather than pay this spell's mana cost.
> Creatures you control get +2/+0 until end of turn.

**P168c** — for `spells` the engine would bring:
**Rat Out** {B} — Instant
> Up to one target creature gets -1/-1 until end of turn. You create a 1/1 black Rat creature token with "This token can't block."

**P168d** — for `spells` the engine would bring:
**Return to Action** {1}{B} — Instant
> Until end of turn, target creature gets +1/+0 and gains lifelink and "When this creature dies, return it to the battlefield tapped under its owner's control."

---

### C169
**Keeper of Secrets** {5}{R} — Creature — Demon 6/4
> First strike, haste
> Symphony of Pain — Whenever you cast a spell from anywhere other than your hand, this creature deals damage equal to that spell's mana value to target opponent.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P169a** — for `cast-from-exile` the engine would bring:
**Breeches, Eager Pillager** {2}{R} — Legendary Creature — Goblin Pirate 3/3
> First strike
> Whenever a Pirate you control attacks, choose one that hasn't been chosen this turn —
> • Create a Treasure token.
> • Target creature can't block this turn.
> • Exile the top card of your library. You may play it this turn.

**P169b** — for `cast-from-exile` the engine would bring:
**Silicate Surveyor** {4}{R} — Creature — Tholian Scout 4/4
> Reach
> When this creature enters, exile the top card of your library. Until the end of your next turn, you may play that card.

**P169c** — for `graveyard-ability` the engine would bring:
**Mishra's Research Desk** {1} — Artifact
> {1}, {T}, Sacrifice this artifact: Exile the top two cards of your library. Choose one of them. Until the end of your next turn, you may play that card.
> Unearth {1}{R} ({1}{R}: Return this card from your graveyard to the battlefield. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P169d** — for `graveyard-ability` the engine would bring:
**Ignite the Future** {3}{R} — Sorcery
> Exile the top three cards of your library. Until the end of your next turn, you may play those cards. If this spell was cast from a graveyard, you may play cards this way without paying their mana costs.
> Flashback {7}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C170
**Avacynian Missionaries // Lunarch Inquisitors** {3}{W} — Creature — Human Cleric // Creature — Human Cleric 3/3
> At the beginning of your end step, if this creature is equipped, transform it. // When this creature transforms into Lunarch Inquisitors, you may exile another target creature until this creature leaves the battlefield.

The engine says it looks for: `equipment`

**P170a** — for `equipment` the engine would bring:
**Thran Power Suit** {2} — Artifact — Equipment
> Equipped creature gets +1/+1 for each Aura and Equipment attached to it and has ward {2}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P170b** — for `equipment` the engine would bring:
**Squire's Lightblade** {W} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control. That creature gains first strike until end of turn.
> Equipped creature gets +1/+0.
> Equip {3}
