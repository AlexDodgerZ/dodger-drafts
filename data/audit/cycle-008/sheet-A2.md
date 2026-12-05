# Pairing audit cycle-008, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-008/A2.txt.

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

### C071
**Twinscroll Shaman** {2}{R} — Creature — Dwarf Shaman 1/2
> Double strike

The engine says it looks for: `equipment`

**P071a** — for `equipment` the engine would bring:
**Blade of the Bloodchief** {1} — Artifact — Equipment
> Whenever a creature dies, put a +1/+1 counter on equipped creature. If equipped creature is a Vampire, put two +1/+1 counters on it instead.
> Equip {1}

**P071b** — for `equipment` the engine would bring:
**Honed Khopesh** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C072
**Leo's Guidance** {2}{W} — Instant
> Put a +1/+1 counter on each of up to three target creatures. Untap them.

The engine says it looks for: `tap-ability`

**P072a** — for `tap-ability` the engine would bring:
**Picard, Leading by Example** {1}{W} — Legendary Creature — Human Officer 2/2
> {1}, {T}: Another target creature gets +X/+X until end of turn, where X is Picard's power. Activate only as a sorcery.

**P072b** — for `tap-ability` the engine would bring:
**Ramosian Commander** {2}{W}{W} — Creature — Human Rebel 2/4
> {6}, {T}: Search your library for a Rebel permanent card with mana value 5 or less, put it onto the battlefield, then shuffle.

---

### C073
**Ogre Battlecaster** {2}{R} — Creature — Ogre Shaman 3/3
> First strike
> Whenever this creature attacks, you may cast target instant or sorcery card from your graveyard by paying {R}{R} in addition to its other costs. If that spell would be put into a graveyard, exile it instead. When you cast that spell, this creature gets +X/+0 until end of turn, where X is that spell's mana value.

The engine says it looks for: `graveyard`, `spells`, `mill`, `discard`

**P073a** — for `discard` the engine would bring:
**Shriek, Treblemaker** {2}{B/R} — Legendary Creature — Mutant Villain 2/3
> At the beginning of your first main phase, you may discard a card. When you do, target creature can't block this turn.
> Sonic Blast — Whenever a creature an opponent controls dies, Shriek deals 1 damage to that player.

**P073b** — for `discard` the engine would bring:
**Tormenting Voice** {1}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards.

**P073c** — for `mill` the engine would bring:
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

**P073d** — for `mill` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P073e** — for `spells` the engine would bring:
**Faithless Salvaging** {1}{R} — Instant
> Discard a card, then draw a card.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P073f** — for `spells` the engine would bring:
**How to Start a Riot** {2}{R} — Instant — Lesson
> Target creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)
> Creatures target player controls get +2/+0 until end of turn.

---

### C074
**Brought Back** {W}{W} — Instant
> Choose up to two target permanent cards in your graveyard that were put there from the battlefield this turn. Return them to the battlefield tapped.

The engine says it looks for: `graveyard`, `sacrifice`, `etb`, `sac-outlet`

**P074a** — for `graveyard` the engine would bring:
**Urza's Tome** {2} — Artifact — Book
> {3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

**P074b** — for `graveyard` the engine would bring:
**Cybernetic Specialist** {2} — Artifact Creature — Human Scientist 2/1
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {1}, {T}: Put target card from your graveyard on the bottom of your library.

**P074c** — for `etb` the engine would bring:
**Eclipsed Merrow** {W/U}{W/U}{W/U} — Creature — Merfolk Scout 2/3
> When this creature enters, look at the top four cards of your library. You may reveal a Merfolk, Plains, or Island card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P074d** — for `etb` the engine would bring:
**Thran Spider** {3} — Artifact Creature — Spider 2/4
> Reach
> When this creature enters, you and target opponent each create a tapped Powerstone token.
> {7}: Look at the top four cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P074e** — for `sacrifice` the engine would bring:
**Dragoon's Lance** {1}{W} — Artifact — Equipment
> Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
> Equipped creature gets +1/+0 and is a Knight in addition to its other types.
> During your turn, equipped creature has flying.
> Gae Bolg — Equip {4}

**P074f** — for `sacrifice` the engine would bring:
**Knight of Doves** {2}{W} — Creature — Human Knight 1/3
> Whenever an enchantment you control is put into a graveyard from the battlefield, create a 1/1 white Bird creature token with flying.

---

### C075
**Red XIII, Proud Warrior** {1}{R}{G} — Legendary Creature — Beast Warrior 3/3
> Vigilance, trample
> Other modified creatures you control have vigilance and trample. (Equipment, Auras you control, and counters are modifications.)
> Cosmo Memory — When Red XIII enters, return target Aura or Equipment card from your graveyard to your hand.

The engine says it looks for: `equipment`, `counters`, `auras`

**P075a** — for `auras` the engine would bring:
**Quicksilver Dagger** {1}{U}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "{T}: This creature deals 1 damage to target player or planeswalker. You draw a card."

**P075b** — for `auras` the engine would bring:
**Call of the Full Moon** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+2 and has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)
> At the beginning of each upkeep, if a player cast two or more spells last turn, sacrifice this Aura.

**P075c** — for `equipment` the engine would bring:
**Trusty Machete** {1} — Artifact — Equipment
> Equipped creature gets +2/+1.
> Equip {2}

**P075d** — for `equipment` the engine would bring:
**Sword of War and Peace** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has protection from red and from white.
> Whenever equipped creature deals combat damage to a player, this Equipment deals damage to that player equal to the number of cards in their hand and you gain 1 life for each card in your hand.
> Equip {2}

**P075e** — for `counters` the engine would bring:
**Cytospawn Shambler** {6}{G} — Creature — Elemental Mutant 0/0
> Graft 6 (This creature enters with six +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
> {G}: Target creature with a +1/+1 counter on it gains trample until end of turn.

**P075f** — for `counters` the engine would bring:
**Forcemage Advocate** {1}{G} — Creature — Centaur Shaman 2/1
> {T}: Return target card from an opponent's graveyard to their hand. Put a +1/+1 counter on target creature.

---

### C076
**Displacer Beast** {2}{U} — Creature — Cat Beast 3/2
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Displacement — {3}{U}: Return this creature to its owner's hand.

The engine says it looks for: `venture`

**P076a** — for `venture` the engine would bring:
**Bar the Gate** {2}{U} — Instant
> Counter target creature or planeswalker spell. Venture into the dungeon. (Enter the first room or advance to the next room.)

**P076b** — for `venture` the engine would bring:
**Midnight Pathlighter** {2}{W}{U} — Creature — Human Wizard 2/3
> Creatures you control can't be blocked except by legendary creatures.
> Whenever one or more creatures you control deal combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

---

### C077
**Purple Dragon Punks** {1}{R} — Creature — Human Rogue 2/2
> {T}: Add {R}. Spend this mana only to cast an artifact spell or to activate an ability.

The engine says it looks for: `artifacts`, `activated-ability`

**P077a** — for `activated-ability` the engine would bring:
**Firehoof Cavalry** {W} — Creature — Human Berserker 1/1
> {3}{R}: This creature gets +2/+0 and gains trample until end of turn.

**P077b** — for `activated-ability` the engine would bring:
**Goblin Dynamo** {5}{R}{R} — Creature — Goblin Mutant 4/4
> {T}: This creature deals 1 damage to any target.
> {X}{R}, {T}, Sacrifice this creature: It deals X damage to any target.

**P077c** — for `artifacts` the engine would bring:
**Enatu Golem** {6} — Artifact Creature — Golem 3/5
> When this creature dies, you gain 4 life.

**P077d** — for `artifacts` the engine would bring:
**Manor Gargoyle** {5} — Artifact Creature — Gargoyle 4/4
> Defender
> This creature has indestructible as long as it has defender.
> {1}: Until end of turn, this creature loses defender and gains flying.

---

### C078
**Viridian Emissary** {1}{G} — Creature — Phyrexian Elf Scout 2/1
> When this creature dies, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

The engine says it looks for: `sac-outlet`

**P078a** — for `sac-outlet` the engine would bring:
**Ice Cream Kitty** {1}{B/G} — Artifact Creature — Food Cat Mutant 1/3
> {2}, Sacrifice another creature or token: Draw a card. Activate only as a sorcery.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P078b** — for `sac-outlet` the engine would bring:
**Starved Rusalka** {G} — Creature — Spirit 1/1
> {G}, Sacrifice a creature: You gain 1 life.

---

### C079
**Trynn, Champion of Freedom** {3}{W} — Legendary Creature — Human Soldier 3/3
> Partner with Silvar, Devourer of the Free (When this creature enters, target player may put Silvar into their hand from their library, then shuffle.)
> At the beginning of your end step, if you attacked this turn, create a 1/1 white Human Soldier creature token.

The engine says it looks for: `card:Silvar,_Devourer_of_the_Free`

**P079a** — for `card:Silvar,_Devourer_of_the_Free` the engine would bring:
**Silvar, Devourer of the Free** {3}{B}{R} — Legendary Creature — Cat Nightmare 4/2
> Partner with Trynn, Champion of Freedom (When this creature enters, target player may put Trynn into their hand from their library, then shuffle.)
> Menace
> Sacrifice a Human: Put a +1/+1 counter on Silvar. It gains indestructible until end of turn.

---

### C080
**Bramblewood Paragon** {1}{G} — Creature — Elf Warrior 2/2
> Each other Warrior creature you control enters with an additional +1/+1 counter on it.
> Each creature you control with a +1/+1 counter on it has trample.

The engine says it looks for: `tribe-warrior`, `counters`

**P080a** — for `counters` the engine would bring:
**Mutant Chain Reaction** {2}{G} — Sorcery
> Destroy up to one target artifact, enchantment, or creature with flying. Create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

**P080b** — for `counters` the engine would bring:
**Badgermole** {4}{G} — Creature — Badger Mole 4/4
> When this creature enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
> Creatures you control with +1/+1 counters on them have trample.

**P080c** — for `tribe-warrior` the engine would bring:
**Winnower Patrol** {2}{G} — Creature — Elf Warrior 3/2
> Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, put a +1/+1 counter on this creature.

**P080d** — for `tribe-warrior` the engine would bring:
**Relentless Hunter** {1}{R}{G} — Creature — Human Warrior 3/3
> {1}{R}{G}: This creature gets +1/+1 and gains trample until end of turn.

---

### C081
**Phyrexian Seedling** {2}{G} — Creature — Phyrexian Plant 0/0
> Phyrexian Seedling enters the battlefield with a +1/+1 counter on it.
> Proliferatelink (Damage dealt by this creature also causes you to proliferate that many times. You proliferate before checking for lethal damage on creatures.)

The engine says it looks for: `counters`

**P081a** — for `counters` the engine would bring:
**Streetwise Negotiator** {1}{G} — Creature — Cat Citizen 0/2
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> This creature assigns combat damage equal to its toughness rather than its power.

**P081b** — for `counters` the engine would bring:
**River Heralds' Boon** {1}{G} — Instant
> Put a +1/+1 counter on target creature and a +1/+1 counter on up to one target Merfolk.

---

### C082
**Indulgent Aristocrat** {B} — Creature — Vampire Noble 1/1
> Lifelink
> {2}, Sacrifice a creature: Put a +1/+1 counter on each Vampire you control.

The engine says it looks for: `tribe-vampire`, `death-trigger`, `tokens`

**P082a** — for `death-trigger` the engine would bring:
**Soulcage Fiend** {1}{B}{B} — Creature — Demon 3/2
> When this creature dies, each player loses 3 life.

**P082b** — for `death-trigger` the engine would bring:
**Eyeblight Cullers** {4}{B} — Creature — Elf Warrior 3/3
> When this creature dies, create three 1/1 green Elf Warrior creature tokens, then mill three cards. (Put the top three cards of your library into your graveyard.)

**P082c** — for `tribe-vampire` the engine would bring:
**Dusk Legion Sergeant** {1}{B} — Creature — Vampire Soldier 2/2
> Menace
> {1}{B}, Sacrifice this creature: Each nontoken Vampire creature you control gains persist until end of turn. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P082d** — for `tribe-vampire` the engine would bring:
**Ruthless Cullblade** {1}{B} — Creature — Vampire Warrior 2/1
> This creature gets +2/+1 as long as an opponent has 10 or less life.

**P082e** — for `tokens` the engine would bring:
**Rakish Crew** {2}{B} — Enchantment
> When this enchantment enters, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
> Whenever an outlaw you control dies, each opponent loses 1 life and you gain 1 life. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

**P082f** — for `tokens` the engine would bring:
**Midnight Ritual** {X}{2}{B} — Sorcery
> Exile X target creature cards from your graveyard. For each creature card exiled this way, create a 2/2 black Zombie creature token.

---

### C083
**Oketra the True** {3}{W} — Legendary Creature — God 3/6
> Double strike, indestructible
> Oketra can't attack or block unless you control at least three other creatures.
> {3}{W}: Create a 1/1 white Warrior creature token with vigilance.

The engine says it looks for: `tokens`

**P083a** — for `tokens` the engine would bring:
**Barbed Spike** {1}{W} — Artifact — Equipment
> When this Equipment enters, create a 1/1 colorless Thopter artifact creature token with flying, then attach this Equipment to it.
> Equipped creature gets +1/+0.
> Equip {2}

**P083b** — for `tokens` the engine would bring:
**Vraska, Soul of Stone** {U}{R}{W} — Legendary Creature — Gorgon Wizard 3/3
> Artifact creatures you control have vigilance.
> Whenever you cast a noncreature spell, create a 1/1 colorless Sculpture Treasure artifact creature token with "{T}, Sacrifice this token: Add one mana of any color."

---

### C084
**Pyroconvergence** {4}{R} — Enchantment
> Whenever you cast a multicolored spell, this enchantment deals 2 damage to any target.

The engine says it looks for: `gold`

**P084a** — for `gold` the engine would bring:
**Targ Nar, Demon-Fang Gnoll** {R}{G} — Legendary Creature — Gnoll 2/2
> Pack tactics — Whenever Targ Nar attacks, if you attacked with creatures with total power 6 or greater this combat, attacking creatures get +1/+0 until end of turn.
> {2}{R}{G}: Double Targ Nar's power and toughness until end of turn.

**P084b** — for `gold` the engine would bring:
**Bladewing the Risen** {3}{B}{B}{R}{R} — Legendary Creature — Zombie Dragon 4/4
> Flying
> When Bladewing enters, you may return target Dragon permanent card from your graveyard to the battlefield.
> {B}{R}: Dragon creatures get +1/+1 until end of turn.

---

### C085
**Solstice Zealot** {2}{W} — Creature — Rhino Cleric 2/3
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Tap target creature.

The engine says it looks for: `energy`

**P085a** — for `energy` the engine would bring:
**Satya, Aetherflux Genius** {1}{U}{R}{W} — Legendary Creature — Human Artificer 3/5
> Menace, haste
> Whenever Satya attacks, create a tapped and attacking token that's a copy of up to one other target nontoken creature you control. You get {E}{E} (two energy counters). At the beginning of the next end step, sacrifice that token unless you pay an amount of {E} equal to its mana value.

**P085b** — for `energy` the engine would bring:
**Emissary of Soulfire** {1}{W}{U} — Creature — Djinn Monk 1/4
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}{E}: Put an exalted counter on target creature you control. Activate only as a sorcery. (Whenever a creature you control attacks alone, it gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

---

### C086
**Prismatic Strands** {2}{W} — Instant
> Prevent all damage that sources of the color of your choice would deal this turn.
> Flashback—Tap an untapped white creature you control. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`, `has:creature+white`

**P086a** — for `has:creature+white` the engine would bring:
**Resolute Blademaster** {3}{R}{W} — Creature — Human Soldier Ally 2/2
> Rally — Whenever this creature or another Ally you control enters, creatures you control gain double strike until end of turn.

**P086b** — for `has:creature+white` the engine would bring:
**Frondland Felidar** {2}{G}{W} — Creature — Cat Beast 3/5
> Vigilance
> Creatures you control with vigilance have "{1}, {T}: Tap target creature."

**P086c** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P086d** — for `mill` the engine would bring:
**Tazri, Stalwart Survivor** {2}{W} — Legendary Creature — Human Warrior 3/3
> Each creature you control has "{T}: Add one mana of any of this creature's colors. Spend this mana only to activate an ability of a creature. Activate only if this creature has another activated ability."
> {W}{U}{B}{R}{G}, {T}: Mill five cards. Put all creature cards with activated abilities that aren't mana abilities from among the milled cards into your hand.

**P086e** — for `discard` the engine would bring:
**Goldmeadow Lookout** {3}{W} — Creature — Kithkin Spellshaper 2/2
> {W}, {T}, Discard a card: Create a 1/1 white Kithkin Soldier creature token named Goldmeadow Harrier. It has "{W}, {T}: Tap target creature."

**P086f** — for `discard` the engine would bring:
**Esgaroth Garrison** {4}{W} — Creature — Human Soldier */5
> Esgaroth Garrison's power is equal to the number of creatures you control.
> When this creature enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

---

### C087
**Hotshot Mechanic** {W} — Artifact Creature — Fox Pilot 2/1
> This creature crews Vehicles as though its power were 2 greater.

The engine says it looks for: `vehicles`

**P087a** — for `vehicles` the engine would bring:
**Mechtitan Core** {2} — Artifact — Vehicle 2/4
> {5}, Exile this Vehicle and four other artifact creatures and/or Vehicles you control: Create Mechtitan, a legendary 10/10 Construct artifact creature token with flying, vigilance, trample, lifelink, and haste that's all colors. When that token leaves the battlefield, return all cards exiled with this Vehicle except this card to the battlefield tapped under their owners' control.
> Crew 2

**P087b** — for `vehicles` the engine would bring:
**Daredevil Dragster** {3} — Artifact — Vehicle 4/4
> At end of combat, if this Vehicle attacked or blocked this combat, put a velocity counter on it. Then if it has two or more velocity counters on it, sacrifice it and draw two cards.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C088
**Suq'Ata Assassin** {1}{B}{B} — Creature — Human Assassin 1/1
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Whenever this creature attacks and isn't blocked, defending player gets a poison counter. (A player with ten or more poison counters loses the game.)

The engine says it looks for: `poison`

**P088a** — for `poison` the engine would bring:
**Blightbelly Rat** {1}{B} — Creature — Phyrexian Rat 2/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P088b** — for `poison` the engine would bring:
**Contagious Nim** {2}{B} — Creature — Phyrexian Zombie 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

---

### C089
**Resourceful Defense** {2}{W} — Enchantment
> Whenever a permanent you control leaves the battlefield, if it had counters on it, put those counters on target permanent you control.
> {4}{W}: Move any number of counters from target permanent you control onto a second target permanent you control.

The engine says it looks for: `counters`

**P089a** — for `counters` the engine would bring:
**Glorifier of Suffering** {2}{W} — Creature — Vampire Soldier 3/2
> When this creature enters, you may sacrifice another creature or artifact. When you do, put a +1/+1 counter on each of up to two target creatures.

**P089b** — for `counters` the engine would bring:
**Homestead Courage** {W} — Sorcery
> Put a +1/+1 counter on target creature you control. It gains vigilance until end of turn.
> Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C090
**Ancestral Statue** {4} — Artifact Creature — Golem 3/4
> When this creature enters, return a nonland permanent you control to its owner's hand.

The engine says it looks for: `etb`

**P090a** — for `etb` the engine would bring:
**Delivery Moogle** {3}{W} — Creature — Moogle 3/2
> Flying
> When this creature enters, search your library and/or graveyard for an artifact card with mana value 2 or less, reveal it, and put it into your hand. If you search your library this way, shuffle.

**P090b** — for `etb` the engine would bring:
**Hunted Wumpus** {3}{G} — Creature — Beast 6/6
> When this creature enters, each other player may put a creature card from their hand onto the battlefield.

---

### C091
**Agatha of the Vile Cauldron** {R}{G} — Legendary Creature — Human Warlock 1/1
> Activated abilities of creatures you control cost {X} less to activate, where X is Agatha's power. This effect can't reduce the mana in that cost to less than one mana.
> {4}{R}{G}: Other creatures you control get +1/+1 and gain trample and haste until end of turn.

The engine says it looks for: `activated-ability`

**P091a** — for `activated-ability` the engine would bring:
**Might Weaver** {1}{G} — Creature — Human Wizard 2/1
> {2}: Target red or white creature gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

**P091b** — for `activated-ability` the engine would bring:
**Zameck Guildmage** {G}{U} — Creature — Elf Wizard 2/2
> {G}{U}: This turn, each creature you control enters with an additional +1/+1 counter on it.
> {G}{U}, Remove a +1/+1 counter from a creature you control: Draw a card.

---

### C092
**Snapping Creeper** {2}{G} — Creature — Plant 2/3
> Landfall — Whenever a land you control enters, this creature gains vigilance until end of turn.

The engine says it looks for: `landfall`

**P092a** — for `landfall` the engine would bring:
**Reap and Sow** {3}{G} — Sorcery
> Choose one —
> • Destroy target land.
> • Search your library for a land card, put that card onto the battlefield, then shuffle.
> Entwine {1}{G} (Choose both if you pay the entwine cost.)

**P092b** — for `landfall` the engine would bring:
**Cultivate** {2}{G} — Sorcery
> Search your library for up to two basic land cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.

---

### C093
**Sparkcaster** {2}{R}{G} — Creature — Kavu 5/3
> When this creature enters, return a red or green creature you control to its owner's hand.
> When this creature enters, it deals 1 damage to target player or planeswalker.

The engine says it looks for: `etb`, `has:creature+red`

**P093a** — for `etb` the engine would bring:
**Bloodwater Entity** {1}{U}{R} — Creature — Elemental 2/2
> Flying
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, you may put target instant or sorcery card from your graveyard on top of your library.

**P093b** — for `etb` the engine would bring:
**Exhibition Magician** {2}{R} — Creature — Human Wizard 2/1
> When this creature enters, choose one —
> • Create a 1/1 green and white Citizen creature token.
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P093c** — for `has:creature+red` the engine would bring:
**Relentless Rohirrim** {3}{R} — Creature — Human Knight 4/3
> When this creature enters, the Ring tempts you.

**P093d** — for `has:creature+red` the engine would bring:
**Weftstalker Ardent** {2}{R} — Creature — Drix Artificer 2/3
> Whenever another creature or artifact you control enters, this creature deals 1 damage to each opponent.
> Warp {R} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

---

### C094
**Abominable Treefolk** {2}{G}{U} — Snow Creature — Treefolk */*
> Trample
> Abominable Treefolk's power and toughness are each equal to the number of snow permanents you control.
> When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

The engine says it looks for: `snow`, `has:permanent+snow`

**P094a** — for `snow` the engine would bring:
**Pilfering Hawk** {1}{U} — Snow Creature — Bird 1/2
> Flying
> {S}, {T}: Draw a card, then discard a card. ({S} can be paid with one mana from a snow source.)

**P094b** — for `snow` the engine would bring:
**Svella, Ice Shaper** {1}{R}{G} — Legendary Snow Creature — Troll Warrior 2/4
> {3}, {T}: Create a colorless snow artifact token named Icy Manalith with "{T}: Add one mana of any color."
> {6}{R}{G}, {T}: Look at the top four cards of your library. You may cast a spell from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

**P094c** — for `has:permanent+snow` the engine would bring:
**Moritte of the Frost** {2}{G}{U}{U} — Legendary Snow Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> You may have Moritte enter as a copy of a permanent you control, except it's legendary and snow in addition to its other types and, if it's a creature, it enters with two additional +1/+1 counters on it and has changeling.

**P094d** — for `has:permanent+snow` the engine would bring:
**Avalanche Caller** {1}{U} — Snow Creature — Human Wizard 1/3
> {2}: Target snow land you control becomes a 4/4 Elemental creature with hexproof and haste until end of turn. It's still a land. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

---

### C095
**Yuan-Ti Fang-Blade** {2}{B} — Creature — Snake Rogue 2/2
> Deathtouch
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `evasion-granting`, `venture`

**P095a** — for `venture` the engine would bring:
**Clattering Skeletons** {3}{B} — Creature — Skeleton 4/3
> When this creature dies, venture into the dungeon. (Enter the first room or advance to the next room.)

**P095b** — for `venture` the engine would bring:
**Precipitous Drop** {2}{B} — Enchantment — Aura
> Enchant creature
> When this Aura enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Enchanted creature gets -2/-2. It gets -5/-5 instead as long as you've completed a dungeon.

**P095c** — for `evasion-granting` the engine would bring:
**Driven // Despair** {1}{G} // {1}{B} — Sorcery // Sorcery
> Until end of turn, creatures you control gain trample and "Whenever this creature deals combat damage to a player, draw a card." // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Until end of turn, creatures you control gain menace and "Whenever this creature deals combat damage to a player, that player discards a card."

**P095d** — for `evasion-granting` the engine would bring:
**Sewers of Estark** {2}{B}{B} — Instant
> Choose target creature. If it's attacking, it can't be blocked this turn. If it's blocking, prevent all combat damage that would be dealt this combat by it and each creature it's blocking.

---

### C096
**Captain America, Living Legend** {1}{W}{U} — Legendary Creature — Human Soldier Hero 3/4
> Vigilance
> Whenever a creature you control becomes tapped during your turn, if it's the first time that creature has become tapped this turn, untap it.

The engine says it looks for: `tap-ability`, `vehicles`

**P096a** — for `vehicles` the engine would bring:
**Mole Module** {5} — Artifact — Vehicle 6/6
> Menace
> Whenever this Vehicle deals combat damage to a player, mill four cards. You may put a permanent card from among them onto the battlefield.
> Crew 2

**P096b** — for `vehicles` the engine would bring:
**Enchanted Carriage** {5} — Artifact — Vehicle 4/4
> When this Vehicle enters, create two 1/1 white Mouse creature tokens.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P096c** — for `tap-ability` the engine would bring:
**Callous Oppressor** {1}{U}{U} — Creature — Octopus 1/2
> You may choose not to untap this creature during your untap step.
> As this creature enters, an opponent chooses a creature type.
> {T}: Gain control of target creature that isn't of the chosen type for as long as this creature remains tapped.

**P096d** — for `tap-ability` the engine would bring:
**Woeleecher** {5}{W} — Creature — Elemental 3/5
> {W}, {T}: Remove a -1/-1 counter from target creature. If you do, you gain 2 life.

---

### C097
**Sally Sparrow** {2}{W}{U} — Legendary Creature — Human Detective 2/3
> You may cast creature spells as though they had flash.
> Whenever one or more other creatures you control leave the battlefield, investigate. This ability triggers only once each turn. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

The engine says it looks for: `sac-outlet`, `sacrifice`

**P097a** — for `sacrifice` the engine would bring:
**Matter Reshaper** {2}{C} — Creature — Eldrazi 3/2
> ({C} represents colorless mana.)
> When this creature dies, reveal the top card of your library. You may put that card onto the battlefield if it's a permanent card with mana value 3 or less. Otherwise, put that card into your hand.

**P097b** — for `sacrifice` the engine would bring:
**Deceive the Messenger** {U} — Instant
> Target creature gets -3/-0 until end of turn.
> Amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P097c** — for `sac-outlet` the engine would bring:
**Relic Vial** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.
> As long as you control a Cleric, this artifact has "Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life."

**P097d** — for `sac-outlet` the engine would bring:
**Cartel Aristocrat** {W}{B} — Creature — Human Advisor 2/2
> Sacrifice another creature: This creature gains protection from the color of your choice until end of turn.

---

### C098
**Osseous Sticktwister** {1}{B} — Artifact Creature — Scarecrow 2/2
> Lifelink
> Delirium — At the beginning of your end step, if there are four or more card types among cards in your graveyard, each opponent may sacrifice a nonland permanent of their choice or discard a card. Then this creature deals damage equal to its power to each opponent who didn't sacrifice a permanent or discard a card this way.

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`

**P098a** — for `graveyard` the engine would bring:
**Erstwhile Trooper** {1}{B}{G} — Creature — Zombie Soldier 2/2
> Discard a creature card: This creature gets +2/+2 and gains trample until end of turn. Activate only once each turn.

**P098b** — for `graveyard` the engine would bring:
**Plague Witch** {1}{B} — Creature — Elf Spellshaper 1/1
> {B}, {T}, Discard a card: Target creature gets -1/-1 until end of turn.

**P098c** — for `graveyard-ability` the engine would bring:
**Start // Finish** {2}{W} // {2}{B} — Instant // Sorcery
> Create two 1/1 white Warrior creature tokens with vigilance. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> As an additional cost to cast this spell, sacrifice a creature.
> Destroy target creature.

**P098d** — for `graveyard-ability` the engine would bring:
**Erebos's Titan** {1}{B}{B}{B} — Creature — Giant 5/5
> As long as your opponents control no creatures, this creature has indestructible. (Damage and effects that say "destroy" don't destroy it.)
> Whenever a creature card leaves an opponent's graveyard, you may discard a card. If you do, return this card from your graveyard to your hand.

**P098e** — for `mill` the engine would bring:
**Flayed One** {2}{B} — Artifact Creature — Necron 4/1
> Lifelink
> Flesh Flayer — When this creature enters, mill three cards.

**P098f** — for `mill` the engine would bring:
**Shinra Reinforcements** {2}{B} — Creature — Human Soldier 2/3
> When this creature enters, mill three cards and you gain 3 life. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C099
**Demigod of Revenge** {B/R}{B/R}{B/R}{B/R}{B/R} — Creature — Spirit Avatar 5/4
> When you cast this spell, return all cards named Demigod of Revenge from your graveyard to the battlefield.
> Flying, haste

The engine says it looks for: `card:Demigod_of_Revenge`, `discard`, `mill`

**P099a** — for `discard` the engine would bring:
**Sazacap's Brew** {1}{R} — Instant
> Gift a tapped Fish (You may promise an opponent a gift as you cast this spell. If you do, they create a tapped 1/1 blue Fish creature token before its other effects.)
> As an additional cost to cast this spell, discard a card.
> Target player draws two cards. If the gift was promised, target creature you control gets +2/+0 until end of turn.

**P099b** — for `discard` the engine would bring:
**Captain James T. Kirk** {2}{R} — Legendary Creature — Human Officer 2/2
> Whenever Captain Kirk enters or attacks, choose one. If you have no cards in hand, choose one or more instead.
> • Discard a card, then draw a card.
> • Create a 1/1 red Officer creature token.
> • Creatures you control get +1/+0 until end of turn.

**P099c** — for `mill` the engine would bring:
**Loafing Giant** {4}{R} — Creature — Giant 4/6
> Whenever this creature attacks or blocks, mill a card. If a land card was milled this way, prevent all combat damage this creature would deal this turn.

**P099d** — for `mill` the engine would bring:
**Quag Feast** {1}{B} — Sorcery
> Choose target creature, planeswalker, or Vehicle. Mill two cards, then destroy the chosen permanent if its mana value is less than or equal to the number of cards in your graveyard.

(no card in the pool supplies `card:Demigod_of_Revenge`)

---

### C100
**Timeless Dragon** {3}{W}{W} — Creature — Dragon 5/5
> Flying
> Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)
> Eternalize {2}{W}{W} ({2}{W}{W}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Dragon with no mana cost. Eternalize only as a sorcery.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P100a** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P100b** — for `mill` the engine would bring:
**Nezumi Freewheeler // Hideous Fleshwheeler** {3}{B} — Creature — Rat Samurai // Creature — Phyrexian Rat 3/3
> Menace
> When this creature enters, each player mills three cards. (To mill three cards, a player puts the top three cards of their library into their graveyard.)
> {5}{W/P}: Transform this creature. Activate only as a sorcery. ({W/P} can be paid with either {W} or 2 life.) // Menace (This creature can't be blocked except by two or more creatures.)
> When this creature transforms into Hideous Fleshwheeler, put target permanent card with mana value 2 or less from a graveyard onto the battlefield under your control.

**P100c** — for `graveyard` the engine would bring:
**Niambi, Esteemed Speaker** {W}{U} — Legendary Creature — Human Cleric 2/1
> Flash
> When Niambi enters, you may return another target creature you control to its owner's hand. If you do, you gain life equal to that creature's mana value.
> {1}{W}{U}, {T}, Discard a legendary card: Draw two cards.

**P100d** — for `graveyard` the engine would bring:
**Devoted Grafkeeper // Departed Soulkeeper** {W}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> When this creature enters, mill two cards.
> Whenever you cast a spell from your graveyard, tap target creature you don't control.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> This creature can block only creatures with flying.
> If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

**P100e** — for `discard` the engine would bring:
**Goldmeadow Lookout** {3}{W} — Creature — Kithkin Spellshaper 2/2
> {W}, {T}, Discard a card: Create a 1/1 white Kithkin Soldier creature token named Goldmeadow Harrier. It has "{W}, {T}: Tap target creature."

**P100f** — for `discard` the engine would bring:
**The Mountain-king's Return** {2}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)
> II — Return target creature card with mana value 3 or less from your graveyard to the battlefield.
> III — Put a +1/+1 counter on up to one target creature.

---

### C101
**White Lotus Reinforcements** {1}{G}{W} — Creature — Human Soldier Ally 2/3
> Vigilance
> Other Allies you control get +1/+1.

The engine says it looks for: `tribe-ally`

**P101a** — for `tribe-ally` the engine would bring:
**Hook Swords** {2}{R/W} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Ally creature token, then attach this Equipment to it.
> During your turn, equipped creature gets +1/+1 and has first strike.
> Equip {3}

**P101b** — for `tribe-ally` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

---

### C102
**Dreamtide Whale** {2}{U} — Creature — Whale 7/5
> Vanishing 2 (This creature enters with two time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
> Whenever a player casts their second spell each turn, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `second-spell`

**P102a** — for `second-spell` the engine would bring:
**Decisive Denial** {G}{U} — Instant
> Choose one —
> • Target creature you control fights target creature you don't control. (Each deals damage equal to its power to the other.)
> • Counter target noncreature spell unless its controller pays {3}.

**P102b** — for `second-spell` the engine would bring:
**Ideas Unbound** {U}{U} — Sorcery — Arcane
> Draw three cards. Discard three cards at the beginning of the next end step.

**P102c** — for `counters` the engine would bring:
**Siren Lookout** {2}{U} — Creature — Siren Pirate 1/2
> Flying
> When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P102d** — for `counters` the engine would bring:
**Hallowed Respite** {W}{U} — Sorcery
> Exile target nonlegendary creature, then return it to the battlefield under its owner's control. If it entered under your control, put a +1/+1 counter on it. Otherwise, tap it.
> Flashback {1}{W}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C103
**Paradox Shaper // Omit Variables** {1}{U/B} // {U/B} — Creature — Octopus Wizard // Sorcery 1/3
> At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared.
> {2}: Put target card from your graveyard on the bottom of your library. // Mill three cards. (Put the top three cards of your library into your graveyard.)

The engine says it looks for: `graveyard-ability`

**P103a** — for `graveyard-ability` the engine would bring:
**Sewer Shambler** {2}{B} — Creature — Zombie 2/1
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> Scavenge {2}{B} ({2}{B}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

**P103b** — for `graveyard-ability` the engine would bring:
**Pattern Buffer Preservation** {1}{B} — Sorcery
> Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.
> Beam me up {1}{B} (You may cast this card from your graveyard for {1}{B} if you also return a creature you control to its owner's hand. Then exile this spell.)

---

### C104
**Zimone, All-Questioning** {1}{G}{U} — Legendary Creature — Human Wizard 1/1
> At the beginning of your end step, if a land entered the battlefield under your control this turn and you control a prime number of lands, create Primo, the Indivisible, a legendary 0/0 green and blue Fractal creature token, then put that many +1/+1 counters on it. (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, and 31 are prime numbers.)

The engine says it looks for: `landfall`

**P104a** — for `landfall` the engine would bring:
**Nicanzil, Current Conductor** {G}{U} — Legendary Creature — Merfolk Scout 2/3
> Whenever a creature you control explores a land card, you may put a land card from your hand onto the battlefield tapped.
> Whenever a creature you control explores a nonland card, put a +1/+1 counter on Nicanzil.

**P104b** — for `landfall` the engine would bring:
**Krosan Wayfarer** {G} — Creature — Human Druid 1/1
> Sacrifice this creature: You may put a land card from your hand onto the battlefield.

---

### C105
**Balshan Griffin** {3}{U}{U} — Creature — Griffin 3/2
> Flying
> {1}{U}, Discard a card: Return this creature to its owner's hand.

The engine says it looks for: `graveyard-ability`

**P105a** — for `graveyard-ability` the engine would bring:
**Fear of Infinity** {1}{U}{B} — Enchantment Creature — Nightmare 2/2
> Flying, lifelink
> This creature can't block.
> Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, you may return this card from your graveyard to your hand.

**P105b** — for `graveyard-ability` the engine would bring:
**Halo Scarab** {2} — Artifact Creature — Insect 2/1
> {2}, Exile this card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C106
**Tymaret, the Murder King** {B}{R} — Legendary Creature — Zombie Warrior 2/2
> {1}{R}, Sacrifice another creature: Tymaret deals 2 damage to target player or planeswalker.
> {1}{B}, Sacrifice a creature: Return this card from your graveyard to your hand.

The engine says it looks for: `death-trigger`, `discard`, `mill`, `tokens`

**P106a** — for `death-trigger` the engine would bring:
**Shady Informant** {3}{B}{R} — Creature — Ogre Rogue 4/2
> When this creature dies, it deals 2 damage to any target.
> Disguise {2}{B/R}{B/R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P106b** — for `death-trigger` the engine would bring:
**Sparring Construct** {1} — Artifact Creature — Construct 1/1
> When this creature dies, put a +1/+1 counter on target creature you control.

**P106c** — for `tokens` the engine would bring:
**Tetzin, Gnome Champion // The Golden-Gear Colossus** {U}{R}{W} — Legendary Artifact Creature — Gnome // Legendary Artifact Creature — Gnome 2/2
> Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand.
> Craft with six artifacts {4} ({4}, Exile this artifact, Exile the six from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance, trample
> Whenever The Golden-Gear Colossus enters or attacks, transform up to one other target double-faced artifact you control. Create two 1/1 colorless Gnome artifact creature tokens.

**P106d** — for `tokens` the engine would bring:
**Regisaur Alpha** {3}{R}{G} — Creature — Dinosaur 4/4
> Other Dinosaurs you control have haste.
> When this creature enters, create a 3/3 green Dinosaur creature token with trample.

**P106e** — for `mill` the engine would bring:
**Grub's Command** {3}{B}{R} — Kindred Sorcery — Goblin
> Choose two —
> • Create a token that's a copy of target Goblin you control.
> • Creatures target player controls get +1/+1 and gain haste until end of turn.
> • Destroy target artifact or creature.
> • Target player mills five cards, then puts each Goblin card milled this way into their hand.

**P106f** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

---

### C107
**Noctis, Heir Apparent** {W}{U}{B} — Legendary Creature — Human Noble 2/3
> Whenever a creature you control enters during combat, you may attach target Equipment you control to target creature you control.
> Warp-Strike — {3}: Exile Noctis. Return it to the battlefield under its owner's control tapped and attacking at the beginning of that player's next declare attackers step. It can't be blocked that combat.

The engine says it looks for: `equipment`, `flash`

**P107a** — for `flash` the engine would bring:
**Orim's Chant** {W} — Instant
> Kicker {W} (You may pay an additional {W} as you cast this spell.)
> Target player can't cast spells this turn. If this spell was kicked, creatures can't attack this turn.

**P107b** — for `flash` the engine would bring:
**Quandrix Charm** {G}{U} — Instant
> Choose one —
> • Counter target spell unless its controller pays {2}.
> • Destroy target enchantment.
> • Target creature has base power and toughness 5/5 until end of turn.

**P107c** — for `equipment` the engine would bring:
**Enormous Energy Blade** {2}{B} — Artifact — Equipment
> Equipped creature gets +4/+0.
> Whenever this Equipment becomes attached to a creature, tap that creature.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P107d** — for `equipment` the engine would bring:
**Black Mage's Rod** {1}{B} — Artifact — Equipment
> Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
> Equipped creature gets +1/+0, has "Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent," and is a Wizard in addition to its other types.
> Equip {3}

---

### C108
**Biomancer's Familiar** {G}{U} — Creature — Mutant 2/2
> Activated abilities of creatures you control cost {2} less to activate. This effect can't reduce the mana in that cost to less than one mana.
> {T}: The next time target creature adapts this turn, it adapts as though it had no +1/+1 counters on it.

The engine says it looks for: `activated-ability`

**P108a** — for `activated-ability` the engine would bring:
**Mantis Engine** {5} — Artifact Creature — Insect 3/3
> {2}: This creature gains flying until end of turn. (It can't be blocked except by creatures with flying or reach.)
> {2}: This creature gains first strike until end of turn. (It deals combat damage before creatures without first strike.)

**P108b** — for `activated-ability` the engine would bring:
**Izzet Guildmage** {U/R}{U/R} — Creature — Human Wizard 2/2
> ({U/R} can be paid with either {U} or {R}.)
> {2}{U}: Copy target instant spell you control with mana value 2 or less. You may choose new targets for the copy.
> {2}{R}: Copy target sorcery spell you control with mana value 2 or less. You may choose new targets for the copy.

---

### C109
**Forsaken Miner** {B} — Creature — Skeleton Rogue 2/2
> This creature can't block.
> Whenever you commit a crime, you may pay {B}. If you do, return this card from your graveyard to the battlefield. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

The engine says it looks for: `discard`, `mill`, `interaction`

**P109a** — for `interaction` the engine would bring:
**Deadly Complication** {1}{B}{R} — Sorcery
> Choose one or both —
> • Destroy target creature.
> • Put a +1/+1 counter on target suspected creature you control. You may have it become no longer suspected.

**P109b** — for `interaction` the engine would bring:
**Wall of Distortion** {2}{B}{B} — Creature — Wall 1/3
> Defender (This creature can't attack.)
> {2}{B}, {T}: Target player discards a card. Activate only as a sorcery.

**P109c** — for `mill` the engine would bring:
**Dark Matter Manipulator** {B} — Creature — Human Warlock 1/2
> When this creature enters, mill three cards.
> This creature gets +2/+0 for every seven cards in your graveyard.

**P109d** — for `mill` the engine would bring:
**Glowspore Shaman** {B}{G} — Creature — Elf Shaman 3/1
> When this creature enters, mill three cards. You may put a land card from your graveyard on top of your library. (To mill a card, put the top card of your library into your graveyard.)

**P109e** — for `discard` the engine would bring:
**Skirk Ridge Exhumer** {1}{B} — Creature — Zombie Spellshaper 1/1
> {B}, {T}, Discard a card: Create a 1/1 black Zombie Goblin creature token named Festering Goblin. It has "When this token dies, target creature gets -1/-1 until end of turn."

**P109f** — for `discard` the engine would bring:
**Rakdos Headliner** {B}{R} — Creature — Devil 3/3
> Haste
> Echo—Discard a card. (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

---

### C110
**Rivaz of the Claw** {1}{B}{R} — Legendary Creature — Lizard Warlock 3/3
> Menace
> {T}: Add two mana in any combination of colors. Spend this mana only to cast Dragon creature spells.
> Once during each of your turns, you may cast a Dragon creature spell from your graveyard.
> Whenever you cast a Dragon creature spell from your graveyard, it gains "When this creature dies, exile it."

The engine says it looks for: `tribe-dragon`, `discard`, `mill`

**P110a** — for `discard` the engine would bring:
**Quarrel's End** {2}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards and create a 1/1 white Human Soldier creature token.

**P110b** — for `discard` the engine would bring:
**Faith of the Devoted** {2}{B} — Enchantment
> Whenever you cycle or discard a card, you may pay {1}. If you do, each opponent loses 2 life and you gain 2 life.

**P110c** — for `tribe-dragon` the engine would bring:
**Dragon Engine** {3} — Artifact Creature — Dragon Construct 1/3
> {2}: This creature gets +1/+0 until end of turn.

**P110d** — for `tribe-dragon` the engine would bring:
**Henge Guardian** {5} — Artifact Creature — Dragon Wurm 3/4
> {2}: This creature gains trample until end of turn.

**P110e** — for `mill` the engine would bring:
**Tasigur, the Golden Fang** {5}{B} — Legendary Creature — Human Shaman 4/5
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> {2}{G/U}{G/U}: Mill two cards, then return a nonland card of an opponent's choice from your graveyard to your hand.

**P110f** — for `mill` the engine would bring:
**Incarnation Technique** {4}{B} — Sorcery
> Demonstrate (When you cast this spell, you may copy it. If you do, choose an opponent to also copy it.)
> Mill five cards, then return a creature card from your graveyard to the battlefield.

---

### C111
**Genji Glove** {5} — Artifact — Equipment
> Equipped creature has double strike.
> Whenever equipped creature attacks, if it's the first combat phase of the turn, untap it. After this phase, there is an additional combat phase.
> Equip {3}

The engine says it looks for: `saboteur`, `attack-trigger`

**P111a** — for `saboteur` the engine would bring:
**Throat Slitter** {4}{B} — Creature — Rat Ninja 2/2
> Ninjutsu {2}{B} ({2}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, destroy target nonblack creature that player controls.

**P111b** — for `saboteur` the engine would bring:
**Ojer Kaslem, Deepest Growth // Temple of Cultivation** {3}{G}{G} — Legendary Creature — God // Land 6/5
> Trample
> Whenever Ojer Kaslem deals combat damage to a player, reveal that many cards from the top of your library. You may put a creature card and/or a land card from among them onto the battlefield. Put the rest on the bottom in a random order.
> When Ojer Kaslem dies, return it to the battlefield tapped and transformed under its owner's control. // (Transforms from Ojer Kaslem, Deepest Growth.)
> {T}: Add {G}.
> {2}{G}, {T}: Transform this land. Activate only if you control ten or more permanents and only as a sorcery.

**P111c** — for `attack-trigger` the engine would bring:
**Bloodvial Purveyor** {2}{B}{B} — Creature — Vampire 5/6
> Flying, trample
> Whenever an opponent casts a spell, that player creates a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever this creature attacks, it gets +1/+0 until end of turn for each Blood token defending player controls.

**P111d** — for `attack-trigger` the engine would bring:
**Archon of the Triumvirate** {5}{W}{U} — Creature — Archon 4/5
> Flying
> Whenever this creature attacks, detain up to two target nonland permanents your opponents control. (Until your next turn, those permanents can't attack or block and their activated abilities can't be activated.)

---

### C112
**Escape Protocol** {1}{U} — Enchantment
> Whenever you cycle a card, you may pay {1}. When you do, exile target artifact or creature you control, then return it to the battlefield under its owner's control.

The engine says it looks for: `cycling`, `etb`

**P112a** — for `cycling` the engine would bring:
**Stratosoarer** {4}{U} — Creature — Elemental 3/5
> Flying
> When this creature enters, target creature gains flying until end of turn.
> Basic landcycling {1}{U} ({1}{U}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P112b** — for `cycling` the engine would bring:
**Trade the Helm** {4}{U} — Sorcery
> Exchange control of target artifact or creature you control and target artifact or creature an opponent controls.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P112c** — for `etb` the engine would bring:
**Raven Familiar** {2}{U} — Creature — Bird 1/2
> Flying
> Echo {2}{U} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> When this creature enters, look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

**P112d** — for `etb` the engine would bring:
**Old Thrush** {2} — Creature — Bird 1/2
> Flying
> When this creature enters, you gain 2 life. You may search your library for a basic land card, reveal it, then shuffle and put that card on top.

---

### C113
**Tezzeret's Simulacrum** {3} — Artifact Creature — Golem 2/3
> {T}: Target opponent loses 1 life. If you control a Tezzeret planeswalker, that player loses 3 life instead.

The engine says it looks for: `has:planeswalker+tezzeret`, `card:Tezzeret,_Cruel_Machinist`

**P113a** — for `card:Tezzeret,_Cruel_Machinist` the engine would bring:
**Tezzeret, Cruel Machinist** {4}{U}{U} — Legendary Planeswalker — Tezzeret
> +1: Draw a card.
> 0: Until your next turn, target artifact you control becomes a 5/5 creature in addition to its other types.
> −7: Put any number of cards from your hand onto the battlefield face down. They're 5/5 artifact creatures.

**P113c** — for `has:planeswalker+tezzeret` the engine would bring:
**Tezzeret the Schemer** {2}{U}{B} — Legendary Planeswalker — Tezzeret
> +1: Create a colorless artifact token named Etherium Cell with "{T}, Sacrifice this token: Add one mana of any color."
> −2: Target creature gets +X/-X until end of turn, where X is the number of artifacts you control.
> −7: You get an emblem with "At the beginning of combat on your turn, target artifact you control becomes an artifact creature with base power and toughness 5/5."

**P113d** — for `has:planeswalker+tezzeret` the engine would bring:
**Tezzeret, Cruel Captain** {3} — Legendary Planeswalker — Tezzeret
> Whenever an artifact you control enters, put a loyalty counter on Tezzeret.
> 0: Untap target artifact or creature. If it's an artifact creature, put a +1/+1 counter on it.
> −3: Search your library for an artifact card with mana value 1 or less, reveal it, put it into your hand, then shuffle.
> −7: You get an emblem with "At the beginning of combat on your turn, put three +1/+1 counters on target artifact you control. If it's not a creature, it becomes a 0/0 Robot artifact creature."

---

### C114
**Lurking Chupacabra** {3}{B} — Creature — Beast Horror 2/3
> Whenever a creature you control explores, target creature an opponent controls gets -2/-2 until end of turn.

The engine says it looks for: `explore`

**P114a** — for `explore` the engine would bring:
**Defossilize** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield. That creature explores, then it explores again. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard. Then repeat this process.)

**P114b** — for `explore` the engine would bring:
**Dire Fleet Interloper** {3}{B} — Creature — Human Pirate 2/2
> Menace
> When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

---

### C115
**Ostrich-Horse** {2}{G} — Creature — Bird Horse 3/1
> When this creature enters, mill three cards. You may put a land card from among them into your hand. If you don't, put a +1/+1 counter on this creature. (To mill three cards, put the top three cards of your library into your graveyard.)

The engine says it looks for: `graveyard-ability`

**P115a** — for `graveyard-ability` the engine would bring:
**Simian Simulacrum** {3} — Artifact Creature — Ape 2/1
> When this creature enters, put two +1/+1 counters on target creature you control.
> Unearth {2}{G}{G} ({2}{G}{G}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P115b** — for `graveyard-ability` the engine would bring:
**Synchronized Charge** {1}{G} — Sorcery
> Distribute two +1/+1 counters among one or two target creatures you control. Creatures you control with counters on them gain vigilance and trample until end of turn.
> Harmonize {4}{G} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

---

### C116
**Wyleth, Soul of Steel** {1}{R}{W} — Legendary Creature — Human Warrior 2/2
> Trample
> Whenever Wyleth attacks, draw a card for each Aura and Equipment attached to it.

The engine says it looks for: `equipment`, `auras`

**P116a** — for `equipment` the engine would bring:
**Avarice Amulet** {4} — Artifact — Equipment
> Equipped creature gets +2/+0 and has vigilance and "At the beginning of your upkeep, draw a card."
> Whenever equipped creature dies, target opponent gains control of this Equipment.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P116b** — for `equipment` the engine would bring:
**Strider Harness** {3} — Artifact — Equipment
> Equipped creature gets +1/+1 and has haste.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P116c** — for `auras` the engine would bring:
**Frenzied Rage** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+1 and has menace. (It can't be blocked except by two or more creatures.)

**P116d** — for `auras` the engine would bring:
**Overencumbered** {1}{W} — Enchantment — Aura
> Enchant opponent
> When this Aura enters, enchanted opponent creates a Clue token, a Food token, and a Junk token.
> At the beginning of combat on enchanted opponent's turn, that player may pay {1} for each artifact they control. If they don't, creatures can't attack this combat.

---

### C117
**King Macar, the Gold-Cursed** {2}{B}{B} — Legendary Creature — Human Noble 2/3
> Inspired — Whenever King Macar becomes untapped, you may exile target creature. If you do, create a Gold token. (It's an artifact with "Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `untap`

**P117a** — for `untap` the engine would bring:
**T-45 Power Armor** {2} — Artifact — Equipment
> When this Equipment enters, you get {E}{E} (two energy counters).
> Equipped creature gets +3/+3 and doesn't untap during its controller's untap step.
> At the beginning of your upkeep, you may pay {E}. If you do, untap equipped creature, then put your choice of a menace, trample, or lifelink counter on it.
> Equip {3}

**P117b** — for `untap` the engine would bring:
**Esper Sojourners** {W}{U}{B} — Artifact Creature — Vedalken Wizard 2/3
> When you cycle this card and when this creature dies, you may tap or untap target permanent.
> Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)

---

### C118
**Grand Nagus Zek** {2}{B} — Legendary Creature — Ferengi Noble 1/1
> Grand Nagus Zek gets +1/+1 for each Treasure you control.
> Whenever another creature dies, create a Treasure token. This ability triggers only once each turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `sacrifice`, `sac-outlet`

**P118a** — for `sac-outlet` the engine would bring:
**Indulgent Aristocrat** {B} — Creature — Vampire Noble 1/1
> Lifelink
> {2}, Sacrifice a creature: Put a +1/+1 counter on each Vampire you control.

**P118b** — for `sac-outlet` the engine would bring:
**Hell's Caretaker** {3}{B} — Creature — Horror 1/1
> {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only during your upkeep.

**P118c** — for `sacrifice` the engine would bring:
**Warehouse Tabby** {B} — Creature — Cat 1/1
> Whenever an enchantment you control is put into a graveyard from the battlefield, create a 1/1 black Rat creature token with "This token can't block."
> {1}{B}: This creature gains deathtouch until end of turn.

**P118d** — for `sacrifice` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

---

### C119
**Thran Spider** {3} — Artifact Creature — Spider 2/4
> Reach
> When this creature enters, you and target opponent each create a tapped Powerstone token.
> {7}: Look at the top four cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `artifacts`

**P119a** — for `artifacts` the engine would bring:
**Angelic Armaments** {3} — Artifact — Equipment
> Equipped creature gets +2/+2, has flying, and is a white Angel in addition to its other colors and types.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P119b** — for `artifacts` the engine would bring:
**Kavaron Harrier** {R} — Artifact Creature — Robot Soldier 2/1
> Whenever this creature attacks, you may pay {2}. If you do, create a 2/2 colorless Robot artifact creature token that's tapped and attacking. Sacrifice that token at end of combat.

---

### C120
**Planar Guide** {W} — Creature — Human Cleric 1/1
> {3}{W}, Exile this creature: Exile all creatures. At the beginning of the next end step, return those cards to the battlefield under their owners' control.

The engine says it looks for: `etb`

**P120a** — for `etb` the engine would bring:
**Clarion Cathars** {3}{W} — Creature — Human Knight 3/3
> When this creature enters, create a 1/1 white Human creature token.

**P120b** — for `etb` the engine would bring:
**Glimmerpoint Stag** {2}{W}{W} — Creature — Elk 3/3
> Vigilance
> When this creature enters, exile another target permanent. Return that card to the battlefield under its owner's control at the beginning of the next end step.
