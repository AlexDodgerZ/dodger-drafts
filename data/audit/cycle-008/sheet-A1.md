# Pairing audit cycle-008, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-008/A1.txt.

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

### C021
**Curie, Emergent Intelligence** {1}{U} — Legendary Artifact Creature — Robot 1/3
> Whenever Curie deals combat damage to a player, draw cards equal to its base power.
> {1}{U}, Exile another nontoken artifact creature you control: Curie becomes a copy of the exiled creature, except it has "Whenever this creature deals combat damage to a player, draw cards equal to its base power."

The engine says it looks for: `evasion-granting`, `has:artifact+creature`

**P021a** — for `evasion-granting` the engine would bring:
**Voyager Drake** {3}{U} — Creature — Drake 3/3
> Multikicker {U} (You may pay an additional {U} any number of times as you cast this spell.)
> Flying
> When this creature enters, up to X target creatures gain flying until end of turn, where X is the number of times this creature was kicked.

**P021b** — for `evasion-granting` the engine would bring:
**Crafty Pathmage** {2}{U} — Creature — Human Wizard 1/1
> {T}: Target creature with power 2 or less can't be blocked this turn.

**P021c** — for `has:artifact+creature` the engine would bring:
**Field Creeper** {2} — Artifact Creature — Scarecrow 2/1
> 

**P021d** — for `has:artifact+creature` the engine would bring:
**Mine Worker** {2} — Artifact Creature — Assembly-Worker 2/1
> {T}: You gain 1 life. If you control creatures named Power Plant Worker and Tower Worker, you gain 3 life instead.

---

### C022
**Knighted Myr** {2}{W} — Artifact Creature — Myr Knight 2/2
> {2}{W}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever one or more +1/+1 counters are put on this creature, it gains double strike until end of turn.

The engine says it looks for: `counter-giver`

**P022a** — for `counter-giver` the engine would bring:
**Aerie Auxiliary** {3}{W} — Creature — Bird Soldier 3/3
> Flying
> When this creature enters, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

**P022b** — for `counter-giver` the engine would bring:
**Shrewd Storyteller** {1}{G}{W} — Creature — Human Survivor 3/3
> Survival — At the beginning of your second main phase, if this creature is tapped, put a +1/+1 counter on target creature.

---

### C023
**Sky Cycle** {4}{R} — Artifact — Vehicle 4/3
> Flying
> When this Vehicle enters, it deals X damage to up to one target creature, where X is twice the number of Vehicles you control.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `vehicles`

**P023a** — for `vehicles` the engine would bring:
**Fire Nation Warship** {3} — Artifact — Vehicle 4/4
> Reach
> When this Vehicle dies, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P023b** — for `vehicles` the engine would bring:
**Unlicensed Hearse** {2} — Artifact — Vehicle */*
> {T}: Exile up to two target cards from a single graveyard.
> Unlicensed Hearse's power and toughness are each equal to the number of cards exiled with it.
> Crew 2

---

### C024
**Suki, Courageous Rescuer** {1}{W}{W} — Legendary Creature — Human Warrior Ally 2/4
> Other creatures you control get +1/+0.
> Whenever another permanent you control leaves the battlefield during your turn, create a 1/1 white Ally creature token. This ability triggers only once each turn.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P024a** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

**P024b** — for `sac-outlet` the engine would bring:
**Cartel Aristocrat** {W}{B} — Creature — Human Advisor 2/2
> Sacrifice another creature: This creature gains protection from the color of your choice until end of turn.

**P024c** — for `sacrifice` the engine would bring:
**Kinsbaile Courier** {2}{W} — Creature — Kithkin Soldier 2/1
> When this creature enters, put a +1/+1 counter on target creature.
> Encore {2}{W} ({2}{W}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

**P024d** — for `sacrifice` the engine would bring:
**Cartographer's Companion** {3} — Artifact Creature — Gnome 2/1
> When this creature enters, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

---

### C025
**Elephant Ambush** {2}{G}{G} — Instant
> Create a 3/3 green Elephant creature token.
> Flashback {6}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P025a** — for `mill` the engine would bring:
**Acolyte of Affliction** {2}{B}{G} — Creature — Human Cleric 2/3
> When this creature enters, mill two cards, then you may return a permanent card from your graveyard to your hand.

**P025b** — for `mill` the engine would bring:
**First Contact** {1}{G} — Instant
> Mill four cards. You may put a permanent card from among them into your hand. If this spell is the first spell you've cast this game, you gain 2 life. (To mill four cards, put the top four cards of your library into your graveyard.)

**P025c** — for `discard` the engine would bring:
**Fauna Shaman** {1}{G} — Creature — Elf Shaman 2/2
> {G}, {T}, Discard a creature card: Search your library for a creature card, reveal it, put it into your hand, then shuffle.

**P025d** — for `discard` the engine would bring:
**Erstwhile Trooper** {1}{B}{G} — Creature — Zombie Soldier 2/2
> Discard a creature card: This creature gets +2/+2 and gains trample until end of turn. Activate only once each turn.

---

### C026
**Photon, Mighty Marvel** {3}{R} — Legendary Creature — Human Hero 2/4
> Flying
> Whenever Photon deals combat damage to a player, add that much mana of any one color. Until end of turn, you don't lose this mana as steps and phases end.

The engine says it looks for: `mana-sink`

**P026a** — for `mana-sink` the engine would bring:
**Knollspine Invocation** {1}{R}{R} — Enchantment
> {X}, Discard a card with mana value X: This enchantment deals X damage to any target.

**P026b** — for `mana-sink` the engine would bring:
**Intelligence Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {5}, {T}: Draw X cards, where X is the number of Bobbleheads you control.

---

### C027
**Curse of Fool's Wisdom** {4}{B}{B} — Enchantment — Aura Curse
> Enchant player
> Whenever enchanted player draws a card, they lose 2 life and you gain 2 life.
> Madness {3}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

The engine says it looks for: `discard`

**P027a** — for `discard` the engine would bring:
**Eyetwitch** {B} — Creature — Eye Bat 1/1
> Flying
> When this creature dies, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P027b** — for `discard` the engine would bring:
**Face of Fear** {5}{B} — Creature — Horror 3/4
> {2}{B}, Discard a card: This creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

---

### C028
**Gate Colossus** {8} — Artifact Creature — Construct 8/8
> Affinity for Gates (This spell costs {1} less to cast for each Gate you control.)
> This creature can't be blocked by creatures with power 2 or less.
> Whenever a Gate you control enters, you may put this card from your graveyard on top of your library.

The engine says it looks for: `has:gate`, `discard`, `mill`

(no card in the pool supplies `has:gate`)

**P028c** — for `discard` the engine would bring:
**Copycrook** {2}{U}{U} — Creature — Shapeshifter Rogue 0/0
> You may have this creature enter as a copy of any creature on the battlefield, except it has "Whenever this creature attacks, it connives." (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P028d** — for `discard` the engine would bring:
**Dragonborn Looter** {1}{U} — Creature — Dragon Rogue 1/2
> {1}, {T}: Draw a card, then discard a card.

**P028e** — for `mill` the engine would bring:
**Minister of Inquiries** {U} — Creature — Vedalken Advisor 1/2
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Target player mills three cards.

**P028f** — for `mill` the engine would bring:
**Mental Note** {U} — Instant
> Mill two cards.
> Draw a card.

---

### C029
**Shortcut to Mushrooms** {1}{G} — Enchantment
> When this enchantment enters, the Ring tempts you.
> At the beginning of your end step, if a permanent you controlled left the battlefield this turn, put a +1/+1 counter on target creature you control.

The engine says it looks for: `sacrifice`, `food`, `ring`

**P029a** — for `ring` the engine would bring:
**Dúnedain Rangers** {3}{G} — Creature — Human Ranger 4/4
> Landfall — Whenever a land you control enters, if you don't control a Ring-bearer, the Ring tempts you.

**P029b** — for `ring` the engine would bring:
**Mirrormere Guardian** {2}{G} — Creature — Dwarf Soldier 4/2
> When this creature dies, the Ring tempts you.

**P029c** — for `sacrifice` the engine would bring:
**Brood Weaver** {3}{G} — Creature — Spider 2/4
> Reach
> When this creature dies, create a 1/2 green Spider creature token with reach.

**P029d** — for `sacrifice` the engine would bring:
**Elven Ambush** {3}{G} — Instant
> Create a 1/1 green Elf Warrior creature token for each Elf you control.

**P029e** — for `food` the engine would bring:
**Bosco, Just a Bear** {4}{G} — Legendary Creature — Bear 4/4
> When Bosco enters, create a Food token for each legendary creature you control. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{G}, Sacrifice a Food: Put two +1/+1 counters on Bosco. He gains trample until end of turn.

**P029f** — for `food` the engine would bring:
**Jandor, Fortuned Traveler** {1}{R}{G}{W} — Legendary Creature — Human Citizen 2/4
> Each Beast, Camel, Horse, Elephant, and Wolf creature you control is a Mount in addition to its other types and has saddle 2. (Tap any number of other creatures you control with total power 2 or more: That Mount becomes saddled until end of turn. Saddle only as a sorcery.)
> Whenever a saddled creature you control attacks, it gets +2/+2 until end of turn. Draw a card. Create a Food token.

---

### C030
**Zenith Festival** {X}{R}{R} — Sorcery
> Exile the top X cards of your library. You may play them until the end of your next turn.
> Harmonize {X}{R}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by an amount of generic mana equal to its power. Then exile this spell.)

The engine says it looks for: `discard`, `mill`

**P030a** — for `discard` the engine would bring:
**Skoa, Embermage** {4}{R}{R} — Legendary Creature — Goblin Wizard 4/4
> When Skoa enters, it deals 4 damage to any target.
> Grandeur — Discard another card named Skoa, Embermage, Sacrifice two Mountains: Skoa deals 4 damage to any target.

**P030b** — for `discard` the engine would bring:
**Faithless Salvaging** {1}{R} — Instant
> Discard a card, then draw a card.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P030c** — for `mill` the engine would bring:
**Charmed Pendant** {4} — Artifact
> {T}, Mill a card: For each colored mana symbol in the milled card's mana cost, add one mana of that color. (Activate only as an instant. For example, if the card's mana cost is {3}{U}{U}{B}, you add {U}{U}{B}.)

**P030d** — for `mill` the engine would bring:
**Kirol, History Buff // Pack a Punch** {R}{W} // {1}{R}{W} — Legendary Creature — Vampire Cleric // Sorcery 2/3
> Whenever one or more cards leave your graveyard, Kirol becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill a card. Put two +1/+1 counters on target creature. It gains trample until end of turn.

---

### C031
**Ketramose, the New Dawn** {1}{W}{B} — Legendary Creature — God 4/4
> Menace, lifelink, indestructible
> Ketramose can't attack or block unless there are seven or more cards in exile.
> Whenever one or more cards are put into exile from graveyards and/or the battlefield during your turn, you draw a card and lose 1 life.

The engine says it looks for: `graveyard`, `opp-exile`

**P031a** — for `opp-exile` the engine would bring:
**Lazav, Familiar Stranger** {1}{U}{B} — Legendary Creature — Shapeshifter 1/4
> Whenever you commit a crime, put a +1/+1 counter on Lazav. Then you may exile a card from a graveyard. If a creature card was exiled this way, you may have Lazav become a copy of that card until end of turn. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

**P031b** — for `opp-exile` the engine would bring:
**Perfect Intimidation** {3}{B} — Sorcery
> Choose one or both —
> • Target opponent exiles two cards from their hand.
> • Remove all counters from target creature.

**P031c** — for `graveyard` the engine would bring:
**Desperate Bloodseeker** {1}{B} — Creature — Vampire 2/2
> Lifelink
> When this creature enters, target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P031d** — for `graveyard` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

---

### C032
**Shambling Suit** {3} — Artifact Creature — Construct */3
> Shambling Suit's power is equal to the number of artifacts and/or enchantments you control.

The engine says it looks for: `artifacts`, `enchantments`

**P032a** — for `enchantments` the engine would bring:
**Snake Umbra** {2}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has "Whenever this creature deals damage to an opponent, you may draw a card."
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

**P032b** — for `enchantments` the engine would bring:
**Chime of Night** {1}{B} — Enchantment — Aura
> Enchant creature
> When this Aura is put into a graveyard from the battlefield, destroy target nonblack creature.

**P032c** — for `artifacts` the engine would bring:
**Clockwork Hydra** {5} — Artifact Creature — Hydra 0/0
> This creature enters with four +1/+1 counters on it.
> Whenever this creature attacks or blocks, remove a +1/+1 counter from it. If you do, it deals 1 damage to any target.
> {T}: Put a +1/+1 counter on this creature.

**P032d** — for `artifacts` the engine would bring:
**Rakdos Keyrune** {3} — Artifact
> {T}: Add {B} or {R}.
> {B}{R}: This artifact becomes a 3/1 black and red Devil artifact creature with first strike until end of turn.

---

### C033
**Elite Headhunter** {B/R}{B/R}{B/R}{B/R} — Creature — Human Knight 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {B/R}{B/R}{B/R}, Sacrifice another creature or an artifact: This creature deals 2 damage to target creature or planeswalker.

The engine says it looks for: `death-trigger`, `tokens`, `artifacts`

**P033a** — for `death-trigger` the engine would bring:
**Ruination Rioter** {R}{G} — Creature — Human Berserker 2/2
> When this creature dies, you may have it deal damage to any target equal to the number of land cards in your graveyard.

**P033b** — for `death-trigger` the engine would bring:
**Shady Informant** {3}{B}{R} — Creature — Ogre Rogue 4/2
> When this creature dies, it deals 2 damage to any target.
> Disguise {2}{B/R}{B/R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P033c** — for `tokens` the engine would bring:
**Reigning Victor** {2/R}{2/W}{2/B} — Creature — Orc Warrior 3/3
> Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
> When this creature enters, target creature gets +1/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P033d** — for `tokens` the engine would bring:
**Doom Foretold** {2}{W}{B} — Enchantment
> At the beginning of each player's upkeep, that player sacrifices a nonland, nontoken permanent of their choice. If that player can't, they discard a card, they lose 2 life, you draw a card, you gain 2 life, you create a 2/2 white Knight creature token with vigilance, then you sacrifice this enchantment.

**P033e** — for `artifacts` the engine would bring:
**Crooked Scales** {4} — Artifact
> {4}, {T}: Flip a coin. If you win the flip, destroy target creature an opponent controls. If you lose the flip, destroy target creature you control unless you pay {3} and repeat this process.

**P033f** — for `artifacts` the engine would bring:
**Walking Sarcophagus** {2} — Artifact Creature — Zombie Cat 2/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — This creature gets +1/+2.

---

### C034
**Bloodbriar** {2}{G} — Creature — Plant Elemental 2/3
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

The engine says it looks for: `sacrifice`, `sac-outlet`, `food`

**P034a** — for `food` the engine would bring:
**The Art of Tea** {1}{G} — Instant — Lesson
> Put a +1/+1 counter on up to one target creature you control. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P034b** — for `food` the engine would bring:
**Cache Grab** {1}{G} — Instant
> Mill four cards. You may put a permanent card from among the cards milled this way into your hand. If you control a Squirrel or returned a Squirrel card to your hand this way, create a Food token. (To mill four cards, put the top four cards of your library into your graveyard. A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P034c** — for `sacrifice` the engine would bring:
**Luck Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {1}, {T}: Roll X six-sided dice, where X is the number of Bobbleheads you control. Create a tapped Treasure token for each even result. If you rolled 6 exactly seven times, you win the game.

**P034d** — for `sacrifice` the engine would bring:
**Enatu Golem** {6} — Artifact Creature — Golem 3/5
> When this creature dies, you gain 4 life.

**P034e** — for `sac-outlet` the engine would bring:
**Pyre of Heroes** {2} — Artifact
> {2}, {T}, Sacrifice a creature: Search your library for a creature card that shares a creature type with the sacrificed creature and has mana value equal to 1 plus that creature's mana value. Put that card onto the battlefield, then shuffle. Activate only as a sorcery.

**P034f** — for `sac-outlet` the engine would bring:
**Bayou Groff** {1}{G} — Creature — Plant Dog 5/4
> As an additional cost to cast this spell, sacrifice a creature or pay {3}.

---

### C035
**Renowned Weaponsmith** {1}{U} — Creature — Human Artificer 1/3
> {T}: Add {C}{C}. Spend this mana only to cast artifact spells or activate abilities of artifacts.
> {U}, {T}: Search your library for a card named Heart-Piercer Bow or Vial of Dragonfire, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `artifacts`, `card:Heart-Piercer_Bow`, `card:Vial_of_Dragonfire`

**P035a** — for `card:Heart-Piercer_Bow` the engine would bring:
**Heart-Piercer Bow** {2} — Artifact — Equipment
> Whenever equipped creature attacks, this Equipment deals 1 damage to target creature defending player controls.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P035c** — for `artifacts` the engine would bring:
**Instruments of War** {4} — Artifact
> Flash
> As this artifact enters, choose a creature type.
> Creatures you control of the chosen type get +1/+1.

**P035d** — for `artifacts` the engine would bring:
**Three Bowls of Porridge** {2} — Artifact — Food
> {2}, {T}: Choose one that hasn't been chosen —
> • This artifact deals 2 damage to target creature.
> • Tap target creature.
> • Sacrifice this artifact. You gain 3 life.

**P035e** — for `card:Vial_of_Dragonfire` the engine would bring:
**Vial of Dragonfire** {2} — Artifact
> {2}, {T}, Sacrifice this artifact: It deals 2 damage to target creature.

---

### C036
**Okaun, Eye of Chaos** {4}{R} — Legendary Creature — Cyclops Berserker 3/3
> Partner with Zndrsplt, Eye of Wisdom (When this creature enters, target player may put Zndrsplt into their hand from their library, then shuffle.)
> At the beginning of combat on your turn, flip a coin until you lose a flip.
> Whenever a player wins a coin flip, double Okaun's power and toughness until end of turn.

The engine says it looks for: `card:Zndrsplt,_Eye_of_Wisdom`

**P036a** — for `card:Zndrsplt,_Eye_of_Wisdom` the engine would bring:
**Zndrsplt, Eye of Wisdom** {4}{U} — Legendary Creature — Homunculus 1/4
> Partner with Okaun, Eye of Chaos (When this creature enters, target player may put Okaun into their hand from their library, then shuffle.)
> At the beginning of combat on your turn, flip a coin until you lose a flip.
> Whenever a player wins a coin flip, draw a card.

---

### C037
**Intrepid Ace** {R} — Creature — Human Pilot 2/1
> This creature gets +2/+0 as long as it isn't attacking or blocking.

The engine says it looks for: `vehicles`

**P037a** — for `vehicles` the engine would bring:
**Flywheel Racer** {2} — Artifact — Vehicle 3/2
> Vigilance
> {T}: Add one mana of any color. Activate only if this permanent is a creature.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P037b** — for `vehicles` the engine would bring:
**TARDIS** {2} — Artifact — Vehicle 2/4
> Flying
> Whenever this Vehicle attacks, if you control a Time Lord, the next spell you cast this turn has cascade and you may planeswalk.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C038
**Covetous Dragon** {4}{R} — Creature — Dragon 6/5
> Flying
> When you control no artifacts, sacrifice this creature.

The engine says it looks for: `artifacts`

**P038a** — for `artifacts` the engine would bring:
**Navigation Orb** {3} — Artifact
> {2}, {T}, Sacrifice this artifact: Search your library for up to two basic land cards and/or Gate cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.

**P038b** — for `artifacts` the engine would bring:
**God-Pharaoh's Gift** {7} — Artifact
> At the beginning of combat on your turn, you may exile a creature card from your graveyard. If you do, create a token that's a copy of that card, except it's a 4/4 black Zombie. It gains haste until end of turn.

---

### C039
**Daydream** {W} — Sorcery
> Exile target creature you control, then return that card to the battlefield under its owner's control with a +1/+1 counter on it.
> Flashback {2}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `etb`, `discard`, `mill`

**P039a** — for `etb` the engine would bring:
**Ampryn Tactician** {2}{W}{W} — Creature — Human Soldier 3/3
> When this creature enters, creatures you control get +1/+1 until end of turn.

**P039b** — for `etb` the engine would bring:
**Sunrise Seeker** {4}{W} — Creature — Human Scout 3/3
> Vigilance
> When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P039c** — for `mill` the engine would bring:
**Kirol, History Buff // Pack a Punch** {R}{W} // {1}{R}{W} — Legendary Creature — Vampire Cleric // Sorcery 2/3
> Whenever one or more cards leave your graveyard, Kirol becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill a card. Put two +1/+1 counters on target creature. It gains trample until end of turn.

**P039d** — for `mill` the engine would bring:
**Mole Module** {5} — Artifact — Vehicle 6/6
> Menace
> Whenever this Vehicle deals combat damage to a player, mill four cards. You may put a permanent card from among them onto the battlefield.
> Crew 2

**P039e** — for `discard` the engine would bring:
**Giott, King of the Dwarves** {R}{W} — Legendary Creature — Dwarf Noble 1/1
> Double strike
> Whenever Giott or another Dwarf you control enters and whenever an Equipment you control enters, you may discard a card. If you do, draw a card.

**P039f** — for `discard` the engine would bring:
**Netter en-Dal** {W} — Creature — Human Spellshaper 1/1
> {W}, {T}, Discard a card: Target creature can't attack this turn.

---

### C040
**Spontaneous Artist** {3}{R} — Creature — Human Rogue 3/3
> When this creature enters, you get {E} (an energy counter).
> Pay {E}: Target creature gains haste until end of turn.

The engine says it looks for: `energy`

**P040a** — for `energy` the engine would bring:
**Aether Revolt** {2}{R}{R} — Enchantment
> Revolt — As long as a permanent left the battlefield under your control this turn, if a source you control would deal noncombat damage to an opponent or a permanent an opponent controls, it deals that much damage plus 2 instead.
> Whenever you get one or more {E}, this enchantment deals that much damage to any target.

**P040b** — for `energy` the engine would bring:
**Solar Transformer** {2} — Artifact
> This artifact enters tapped.
> When this artifact enters, you get {E}{E}{E} (three energy counters).
> {T}: Add {C}.
> {T}, Pay {E}: Add one mana of any color.

---

### C041
**Snooping Page** {1}{W}{B} — Creature — Human Cleric 2/3
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature can't be blocked this turn.
> Whenever this creature deals combat damage to a player, you draw a card and lose 1 life.

The engine says it looks for: `spells`, `interaction`

**P041a** — for `interaction` the engine would bring:
**Termination Facilitator** {1}{B} — Creature — Human Assassin 1/3
> {T}: Put a bounty counter on target creature or planeswalker. Activate only as a sorcery.
> Whenever a creature or planeswalker an opponent controls with a bounty counter on it is dealt damage, destroy it.

**P041b** — for `interaction` the engine would bring:
**Fraying Line** {4} — Artifact
> When this artifact enters, put a rope counter on target creature you control.
> At the beginning of each player's upkeep, that player may pay {2}. If they do, they put a rope counter on a creature they control. Otherwise, exile this artifact and each creature without a rope counter on it, then remove all rope counters from all creatures.

**P041c** — for `spells` the engine would bring:
**Besotted Knight // Betroth the Beast** {3}{W} // {W} — Creature — Human Knight // Sorcery — Adventure 3/3
>  // Create a Royal Role token attached to target creature you control. (Enchanted creature gets +1/+1 and has ward {1}.)

**P041d** — for `spells` the engine would bring:
**Ob Nixilis's Cruelty** {2}{B} — Instant
> Target creature gets -5/-5 until end of turn. If that creature would die this turn, exile it instead.

---

### C042
**Arbor Adherent** {3}{G} — Creature — Dog Druid 2/4
> {T}: Add one mana of any color.
> {T}: Add X mana of any one color, where X is the greatest toughness among other creatures you control.

The engine says it looks for: `high-toughness`

**P042a** — for `high-toughness` the engine would bring:
**Silver Deputy** {2} — Artifact Creature — Mercenary 1/2
> When this creature enters, you may search your library for a basic land card or a Desert card, reveal it, then shuffle and put it on top.
> {T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery.

**P042b** — for `high-toughness` the engine would bring:
**Rampaging Hippo** {4}{G}{G} — Creature — Hippo 5/6
> Trample
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C043
**Hazoret's Favor** {2}{R} — Enchantment
> At the beginning of combat on your turn, you may have target creature you control get +2/+0 and gain haste until end of turn. If you do, sacrifice it at the beginning of the next end step.

The engine says it looks for: `sacrifice`, `death-trigger`

**P043a** — for `sacrifice` the engine would bring:
**Lukka, Bound to Ruin** {2}{R}{R/G/P}{G} — Legendary Planeswalker — Lukka
> Compleated ({R/G/P} can be paid with {R}, {G}, or 2 life. If life was paid, this planeswalker enters with two fewer loyalty counters.)
> +1: Add {R}{G}. Spend this mana only to cast creature spells or activate abilities of creatures.
> −1: Create a 3/3 green Phyrexian Beast creature token with toxic 1.
> −4: Lukka deals X damage divided as you choose among any number of target creatures and/or planeswalkers, where X is the greatest power among creatures you control as you activate this ability.

**P043b** — for `sacrifice` the engine would bring:
**Vraska, Soul of Stone** {U}{R}{W} — Legendary Creature — Gorgon Wizard 3/3
> Artifact creatures you control have vigilance.
> Whenever you cast a noncreature spell, create a 1/1 colorless Sculpture Treasure artifact creature token with "{T}, Sacrifice this token: Add one mana of any color."

**P043c** — for `death-trigger` the engine would bring:
**Enatu Golem** {6} — Artifact Creature — Golem 3/5
> When this creature dies, you gain 4 life.

**P043d** — for `death-trigger` the engine would bring:
**Lucius the Eternal** {3}{B}{R} — Legendary Creature — Astartes Warrior 5/3
> Haste
> Armour of Shrieking Souls — When Lucius the Eternal dies, exile it and choose target creature an opponent controls. When that creature leaves the battlefield, return this card from exile to the battlefield under its owner's control.

---

### C044
**Subira, Tulzidi Caravanner** {2}{R} — Legendary Creature — Human Shaman 2/3
> Haste
> {1}: Another target creature with power 2 or less can't be blocked this turn.
> {1}{R}, {T}, Discard your hand: Until end of turn, whenever a creature you control with power 2 or less deals combat damage to a player, draw a card.

The engine says it looks for: `saboteur`, `has:creature+pow<=2`, `graveyard-ability`

**P044a** — for `graveyard-ability` the engine would bring:
**Thunderblade Charge** {1}{R}{R} — Sorcery
> Thunderblade Charge deals 3 damage to any target.
> Whenever one or more creatures you control deal combat damage to a player, if this card is in your graveyard, you may pay {2}{R}{R}{R}. If you do, you may cast it without paying its mana cost.

**P044b** — for `graveyard-ability` the engine would bring:
**Desperate Ravings** {1}{R} — Instant
> Draw two cards, then discard a card at random.
> Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P044c** — for `has:creature+pow<=2` the engine would bring:
**Marauding Mako** {R} — Creature — Shark Pirate 1/1
> Whenever you discard one or more cards, put that many +1/+1 counters on this creature.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P044d** — for `has:creature+pow<=2` the engine would bring:
**Thorncaster Sliver** {4}{R} — Creature — Sliver 2/2
> Sliver creatures you control have "Whenever this creature attacks, it deals 1 damage to any target."

**P044e** — for `saboteur` the engine would bring:
**Terra, Herald of Hope** {R}{W}{B} — Legendary Creature — Human Wizard Warrior 3/3
> Trance — At the beginning of combat on your turn, mill two cards. Terra gains flying until end of turn.
> Whenever Terra deals combat damage to a player, you may pay {2}. When you do, return target creature card with power 3 or less from your graveyard to the battlefield tapped.

**P044f** — for `saboteur` the engine would bring:
**Bladewing, Deathless Tyrant** {5}{B}{R} — Legendary Creature — Dragon Skeleton 6/6
> Flying, haste
> Whenever Bladewing deals combat damage to a player or planeswalker, for each creature card in your graveyard, create a 2/2 black Zombie Knight creature token with menace.

---

### C045
**Dihada's Ploy** {1}{U}{B} — Instant
> Draw two cards, then discard a card. You gain life equal to the number of cards you've discarded this turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P045a** — for `discard` the engine would bring:
**Stern Lesson** {2}{U} — Instant
> Draw two cards, then discard a card. Create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

**P045b** — for `discard` the engine would bring:
**Sinuous Striker** {2}{U} — Creature — Snake Warrior 2/2
> {U}: This creature gets +1/-1 until end of turn.
> Eternalize—{3}{U}{U}, Discard a card. ({3}{U}{U}, Discard a card, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Snake Warrior with no mana cost. Eternalize only as a sorcery.)

**P045c** — for `mill` the engine would bring:
**Paradox Shaper // Omit Variables** {1}{U/B} // {U/B} — Creature — Octopus Wizard // Sorcery 1/3
> At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared.
> {2}: Put target card from your graveyard on the bottom of your library. // Mill three cards. (Put the top three cards of your library into your graveyard.)

**P045d** — for `mill` the engine would bring:
**Morgue Thrull** {2}{B} — Creature — Thrull 2/2
> Sacrifice this creature: Mill three cards.

**P045e** — for `graveyard-ability` the engine would bring:
**Symbiote Spider-Man** {2}{U/B} — Legendary Creature — Symbiote Spider Hero 2/4
> Whenever this creature deals combat damage to a player, look at that many cards from the top of your library. Put one of them into your hand and the rest into your graveyard.
> Find New Host — {2}{U/B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature you control. It gains this card's other abilities. Activate only as a sorcery.

**P045f** — for `graveyard-ability` the engine would bring:
**Aven Initiate** {3}{U} — Creature — Bird Warrior 3/2
> Flying
> Embalm {6}{U} ({6}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Bird Warrior with no mana cost. Embalm only as a sorcery.)

---

### C046
**Bloodline Shaman** {1}{G} — Creature — Elf Wizard Shaman 1/1
> {T}: Choose a creature type. Reveal the top card of your library. If that card is a creature card of the chosen type, put it into your hand. Otherwise, put it into your graveyard.

The engine says it looks for: `tribe-any`, `graveyard-ability`

**P046a** — for `graveyard-ability` the engine would bring:
**Mister Immortal** {1}{G} — Legendary Creature — Mutant Hero 2/1
> {2}{G}: Return this card from your graveyard or from exile to the battlefield tapped.

**P046b** — for `graveyard-ability` the engine would bring:
**Chainweb Aracnir** {G} — Creature — Spider 1/2
> Reach
> When this creature enters, it deals damage equal to its power to target creature with flying an opponent controls.
> Escape—{3}{G}{G}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with three +1/+1 counters on it.

**P046c** — for `tribe-any` the engine would bring:
**Geometer's Arthropod** {G}{U} — Creature — Fractal Crab 1/4
> Whenever you cast a spell with {X} in its mana cost, look at the top X cards of your library. Put one of them into your hand and the rest on the bottom of your library in a random order.

**P046d** — for `tribe-any` the engine would bring:
**Quick Sliver** {1}{G} — Creature — Sliver 1/1
> Flash
> Any player may cast Sliver spells as though they had flash.

---

### C047
**Wild Guess** {R}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards.

The engine says it looks for: `graveyard-ability`

**P047a** — for `graveyard-ability` the engine would bring:
**Vithian Stinger** {2}{R} — Creature — Human Shaman 0/1
> {T}: This creature deals 1 damage to any target.
> Unearth {1}{R} ({1}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P047b** — for `graveyard-ability` the engine would bring:
**Seize the Day** {3}{R} — Sorcery
> Untap target creature. After this main phase, there is an additional combat phase followed by an additional main phase.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C048
**Gelid Shackles** {W} — Snow Enchantment — Aura
> Enchant creature
> Enchanted creature can't block, and its activated abilities can't be activated.
> {S}: Enchanted creature gains defender until end of turn. ({S} can be paid with one mana from a snow source.)

The engine says it looks for: `has:land+snow`

(no card in the pool supplies `has:land+snow`)

---

### C049
**Lurking Roper** {2}{G} — Creature — Horror 4/5
> This creature doesn't untap during your untap step.
> Whenever you gain life, untap this creature.

The engine says it looks for: `lifegain`

**P049a** — for `lifegain` the engine would bring:
**Bloombrute** {2}{G}{W} — Creature — Plant Elemental 4/4
> Whenever you gain life, draw a card. This ability triggers only once each turn.
> {4}{G}{W}: Target creature gains trample and lifelink until end of turn.

**P049b** — for `lifegain` the engine would bring:
**Hollowhenge Scavenger** {3}{G}{G} — Creature — Elemental 4/5
> Morbid — When this creature enters, if a creature died this turn, you gain 5 life.

---

### C050
**Beast Attack** {2}{G}{G}{G} — Instant
> Create a 4/4 green Beast creature token.
> Flashback {2}{G}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P050a** — for `discard` the engine would bring:
**Lesser Masticore** {2} — Artifact Creature — Masticore 2/2
> As an additional cost to cast this spell, discard a card.
> {4}: This creature deals 1 damage to target creature.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P050b** — for `discard` the engine would bring:
**Anthropede** {3}{G} — Creature — Insect 3/4
> Reach
> When this creature enters, you may discard a card or pay {2}. When you do, destroy target Room.

**P050c** — for `mill` the engine would bring:
**Burrowing Razormaw** {2}{G} — Creature — Beast 4/2
> When this creature dies, mill four cards. (Put the top four cards of your library into your graveyard.)

**P050d** — for `mill` the engine would bring:
**Vanille, Cheerful l'Cie** {3}{G} — Legendary Creature — Human Cleric 3/2
> When Vanille enters, mill two cards, then return a permanent card from your graveyard to your hand.
> At the beginning of your first main phase, if you both own and control Vanille and a creature named Fang, Fearless l'Cie, you may pay {3}{B}{G}. If you do, exile them, then meld them into Ragnarok, Divine Deliverance.

---

### C051
**Dawn Evangel** {2}{W} — Enchantment Creature — Human Cleric 2/3
> Whenever a creature dies, if an Aura you controlled was attached to it, return target creature card with mana value 2 or less from your graveyard to your hand.

The engine says it looks for: `auras`, `has:creature+mv<=2`

**P051a** — for `auras` the engine would bring:
**Abzan Runemark** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> Enchanted creature has vigilance as long as you control a black or green permanent.

**P051b** — for `auras` the engine would bring:
**Mammoth Umbra** {4}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+3 and has vigilance.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

**P051c** — for `has:creature+mv<=2` the engine would bring:
**Pit Automaton** {2} — Artifact Creature — Construct 0/4
> Defender
> {T}: Add {C}{C}. Spend this mana only to activate abilities.
> {2}, {T}: When you next activate an exhaust ability that isn't a mana ability this turn, copy it. You may choose new targets for the copy.

**P051d** — for `has:creature+mv<=2` the engine would bring:
**Foraging Wickermaw** {2} — Artifact Creature — Scarecrow 1/3
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {1}: Add one mana of any color. This creature becomes that color until end of turn. Activate only once each turn.

---

### C052
**Read the Runes** {X}{U} — Instant
> Draw X cards. For each card drawn this way, discard a card unless you sacrifice a permanent.

The engine says it looks for: `sacrifice`, `graveyard-ability`

**P052a** — for `sacrifice` the engine would bring:
**Gleaming Barrier** {2} — Artifact Creature — Wall 0/4
> Defender
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P052b** — for `sacrifice` the engine would bring:
**Noble Benefactor** {2}{U} — Creature — Human Cleric 2/2
> When this creature dies, each player may search their library for a card and put that card into their hand. Then each player who searched their library this way shuffles.

**P052c** — for `graveyard-ability` the engine would bring:
**Retrieve the Esper** {3}{U} — Sorcery
> Create a 3/3 blue Robot Warrior artifact creature token. Then if this spell was cast from a graveyard, put two +1/+1 counters on that token.
> Flashback {5}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P052d** — for `graveyard-ability` the engine would bring:
**Corpse Cobble** {U}{B} — Instant
> As an additional cost to cast this spell, sacrifice any number of creatures.
> Create an X/X blue and black Zombie creature token with menace, where X is the total power of the sacrificed creatures.
> Flashback {3}{U}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

---

### C053
**Hakim, Loreweaver** {3}{U}{U} — Legendary Creature — Human Wizard 2/4
> Flying
> {U}{U}: Return target Aura card from your graveyard to the battlefield attached to Hakim. Activate only during your upkeep and only if Hakim isn't enchanted.
> {U}{U}, {T}: Destroy all Auras attached to Hakim.

The engine says it looks for: `auras`, `discard`, `mill`

**P053a** — for `discard` the engine would bring:
**Abandon Attachments** {1}{U/R} — Instant — Lesson
> You may discard a card. If you do, draw two cards.

**P053b** — for `discard` the engine would bring:
**Grafted Skullcap** {4} — Artifact
> At the beginning of your draw step, draw an additional card.
> At the beginning of your end step, discard your hand.

**P053c** — for `auras` the engine would bring:
**Fly** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying and "Whenever this creature deals combat damage to a player, venture into the dungeon." (Enter the first room or advance to the next room.)

**P053d** — for `auras` the engine would bring:
**Wind Zendikon** {U} — Enchantment — Aura
> Enchant land
> Enchanted land is a 2/2 blue Elemental creature with flying. It's still a land.
> When enchanted land dies, return that card to its owner's hand.

**P053e** — for `mill` the engine would bring:
**Selhoff Occultist** {2}{U} — Creature — Human Rogue 2/3
> Whenever this creature or another creature dies, target player mills a card.

**P053f** — for `mill` the engine would bring:
**Thassa's Bounty** {5}{U} — Sorcery
> Draw three cards. Target player mills three cards.

---

### C054
**Axgard Artisan** {1}{R} — Creature — Dwarf Artificer 2/1
> Whenever one or more +1/+1 counters are put on this creature for the first time each turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `counter-giver`, `buff`

**P054a** — for `buff` the engine would bring:
**Consuming Ferocity** {1}{R} — Enchantment — Aura
> Enchant non-Wall creature
> Enchanted creature gets +1/+0.
> At the beginning of your upkeep, put a +1/+0 counter on enchanted creature. If that creature has three or more +1/+0 counters on it, it deals damage equal to its power to its controller, then destroy that creature and it can't be regenerated.

**P054b** — for `buff` the engine would bring:
**Baxter Stockman** {3}{U}{R} — Legendary Creature — Human Scientist 3/3
> When Baxter Stockman enters, create a 1/1 colorless Robot artifact creature token.
> At the beginning of combat on your turn, target artifact creature you control gets +3/+0 and gains first strike and vigilance until end of turn.

**P054c** — for `counter-giver` the engine would bring:
**Ecologist's Terrarium** {2} — Artifact
> When this artifact enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}, Sacrifice this artifact: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P054d** — for `counter-giver` the engine would bring:
**Halana and Alena, Partners** {2}{R}{G} — Legendary Creature — Human Ranger 2/3
> Reach (This creature can block creatures with flying.)
> First strike (This creature deals combat damage before creatures without first strike.)
> At the beginning of combat on your turn, put X +1/+1 counters on another target creature you control, where X is Halana and Alena's power. That creature gains haste until end of turn.

---

### C055
**Incubation Sac** {G} — Artifact
> This artifact enters with three oil counters on it.
> {4}, {T}, Remove an oil counter from this artifact: Create a 3/3 colorless Phyrexian Golem artifact creature token. Activate only as a sorcery.

The engine says it looks for: `oil`, `proliferate`

**P055a** — for `proliferate` the engine would bring:
**Quarry Hauler** {3}{G} — Creature — Camel 4/3
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

**P055b** — for `proliferate` the engine would bring:
**Venomous Brutalizer** {2}{G}{G} — Creature — Phyrexian Knight 4/4
> Toxic 3 (Players dealt combat damage by this creature also get three poison counters.)
> When this creature enters, you may pay {1}{G}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P055c** — for `oil` the engine would bring:
**Evolving Adaptive** {G} — Creature — Phyrexian Warrior 0/0
> This creature enters with an oil counter on it.
> This creature gets +1/+1 for each oil counter on it.
> Whenever another creature you control enters, if that creature has greater power or toughness than this creature, put an oil counter on this creature.

**P055d** — for `oil` the engine would bring:
**Atraxa's Skitterfang** {3} — Artifact Creature — Phyrexian Insect 2/2
> This creature enters with three oil counters on it.
> At the beginning of combat on your turn, you may remove an oil counter from this creature. When you do, target creature you control gains your choice of flying, vigilance, deathtouch, or lifelink until end of turn.

---

### C056
**Filigree Sages** {3}{U} — Artifact Creature — Vedalken Wizard 2/3
> {2}{U}: Untap target artifact.

The engine says it looks for: `artifacts`, `tap-ability`

**P056a** — for `tap-ability` the engine would bring:
**Avid Reclaimer** {2}{G} — Creature — Human Druid 2/2
> {T}: Add {G} or {U}. If you control a Nissa planeswalker, you gain 2 life.

**P056b** — for `tap-ability` the engine would bring:
**Doorkeeper** {1}{U} — Creature — Homunculus 0/4
> Defender
> {2}{U}, {T}: Target player mills X cards, where X is the number of creatures you control with defender.

**P056c** — for `artifacts` the engine would bring:
**Crashing Drawbridge** {2} — Artifact Creature — Wall 0/4
> Defender
> {T}: Creatures you control gain haste until end of turn.

**P056d** — for `artifacts` the engine would bring:
**Pilgrim of the Fires** {7} — Artifact Creature — Golem 6/4
> First strike, trample

---

### C057
**Tinybones, Pocket Nuisance** {2}{B} — Legendary Creature — Skeleton Rogue 2/1
> When Tinybones enters, each opponent discards a card.
> Whenever a player discards one or more cards, Tinybones deals 1 damage to each opponent.

The engine says it looks for: `discard`, `opp-discard`

**P057a** — for `opp-discard` the engine would bring:
**Delirium Skeins** {2}{B} — Sorcery
> Each player discards three cards.

**P057b** — for `opp-discard` the engine would bring:
**Rottenheart Ghoul** {3}{B} — Creature — Zombie 2/4
> When this creature dies, target player discards a card.

**P057c** — for `discard` the engine would bring:
**Oblivion Crown** {1}{B} — Enchantment — Aura
> Flash (You may cast this spell any time you could cast an instant.)
> Enchant creature
> Enchanted creature has "Discard a card: This creature gets +1/+1 until end of turn."

**P057d** — for `discard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C058
**Surge to Victory** {4}{R}{R} — Sorcery
> Exile target instant or sorcery card from your graveyard. Creatures you control get +X/+0 until end of turn, where X is that card's mana value. Whenever a creature you control deals combat damage to a player this turn, copy the exiled card. You may cast the copy without paying its mana cost.

The engine says it looks for: `spells`

**P058a** — for `spells` the engine would bring:
**Finale of Promise** {X}{R}{R} — Sorcery
> You may cast up to one target instant card and/or up to one target sorcery card from your graveyard each with mana value X or less without paying their mana costs. If a spell cast this way would be put into your graveyard, exile it instead. If X is 10 or more, copy each of those spells twice. You may choose new targets for the copies.

**P058b** — for `spells` the engine would bring:
**Unsubtle Mockery** {2}{R} — Instant
> Unsubtle Mockery deals 4 damage to target creature. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

---

### C059
**Celestial Enforcer** {2}{W} — Creature — Human Cleric 2/3
> {1}{W}, {T}: Tap target creature. Activate only if you control a creature with flying.

The engine says it looks for: `fliers`

**P059a** — for `fliers` the engine would bring:
**Toucan-Puffin** {2}{W} — Creature — Bird 2/2
> Flying
> When this creature enters, target creature you control gets +2/+0 until end of turn.

**P059b** — for `fliers` the engine would bring:
**Tura Kennerüd, Skyknight** {2}{W}{U}{U} — Legendary Creature — Human Knight 3/3
> Flying
> Whenever you cast an instant or sorcery spell, create a 1/1 white Soldier creature token.

---

### C060
**Kalastria Highborn** {B}{B} — Creature — Vampire Shaman 2/2
> Whenever this creature or another Vampire you control dies, you may pay {B}. If you do, target player loses 2 life and you gain 2 life.

The engine says it looks for: `sacrifice`, `tribe-vampire`, `sac-outlet`

**P060a** — for `sacrifice` the engine would bring:
**Callous Inspector** {B} — Creature — Human Soldier 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature dies, it deals 1 damage to you. Create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P060b** — for `sacrifice` the engine would bring:
**Tombstone Stairwell** {2}{B}{B} — World Enchantment
> Cumulative upkeep {1}{B} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> At the beginning of each upkeep, if this enchantment is on the battlefield, each player creates a 2/2 black Zombie creature token with haste named Tombspawn for each creature card in their graveyard.
> At the beginning of each end step and when this enchantment leaves the battlefield, destroy all tokens created with this enchantment. They can't be regenerated.

**P060c** — for `tribe-vampire` the engine would bring:
**Cruel Celebrant** {W}{B} — Creature — Vampire 1/2
> Whenever this creature or another creature or planeswalker you control dies, each opponent loses 1 life and you gain 1 life.

**P060d** — for `tribe-vampire` the engine would bring:
**Markov Baron** {2}{B} — Creature — Vampire Noble 2/2
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Lifelink
> Other Vampires you control get +1/+1.
> Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P060e** — for `sac-outlet` the engine would bring:
**Sidequest: Hunt the Mark // Yiazmat, Ultimate Mark** {3}{B}{B} — Enchantment // Legendary Creature — Dragon
> When this enchantment enters, destroy up to one target creature.
> At the beginning of your end step, if a creature died under an opponent's control this turn, create a Treasure token. Then if you control three or more Treasures, transform this enchantment. // {1}{B}, Sacrifice another creature or artifact: Yiazmat gains indestructible until end of turn. Tap it.

**P060f** — for `sac-outlet` the engine would bring:
**Silence the Echo** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or planeswalker or pay {3}.
> Destroy target creature or planeswalker.

---

### C061
**Brood of Cockroaches** {1}{B} — Creature — Insect 1/1
> When this creature is put into your graveyard from the battlefield, at the beginning of the next end step, you lose 1 life and return this card to your hand.

The engine says it looks for: `sac-outlet`

**P061a** — for `sac-outlet` the engine would bring:
**Pious Evangel // Wayward Disciple** {2}{W} — Creature — Human Cleric // Creature — Human Cleric 2/2
> Whenever this creature or another creature you control enters, you gain 1 life.
> {2}, {T}, Sacrifice another permanent: Transform this creature. // Whenever this creature or another creature you control dies, target opponent loses 1 life and you gain 1 life.

**P061b** — for `sac-outlet` the engine would bring:
**Bone Shards** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or discard a card.
> Destroy target creature or planeswalker.

---

### C062
**Farideh, Devil's Chosen** {2}{U}{R} — Legendary Creature — Tiefling Warlock 3/3
> Dark One's Own Luck — Whenever you roll one or more dice, Farideh gains flying and menace until end of turn. If any of those results was 10 or higher, draw a card.

The engine says it looks for: `dice`

**P062a** — for `dice` the engine would bring:
**Chira, All In** {3}{R} — Legendary Creature — Human Rogue 3/3
> Whenever you discard one or more cards at random, select one or more targets at random, choose one or more modes at random, flip one or more coins, or roll one or more dice, put a +1/+1 counter on Chira and create a tapped Treasure token.

**P062b** — for `dice` the engine would bring:
**Ebony Fly** {2} — Artifact
> This artifact enters tapped.
> {T}: Add {C}.
> {4}: Roll a d6. Until end of turn, you may have this artifact become an X/X Insect artifact creature with flying, where X is the result.
> Whenever this artifact attacks, another target attacking creature gains flying until end of turn.

---

### C063
**Vadrik, Astral Archmage** {1}{U}{R} — Legendary Creature — Human Wizard 1/2
> If it's neither day nor night, it becomes day as Vadrik enters.
> Instant and sorcery spells you cast cost {X} less to cast, where X is Vadrik's power.
> Whenever day becomes night or night becomes day, put a +1/+1 counter on Vadrik.

The engine says it looks for: `spells`, `buff`

**P063a** — for `buff` the engine would bring:
**Bard the Bowman** {1}{W}{U} — Legendary Creature — Human Archer 1/3
> Reach
> Whenever you draw your second card each turn, put a +1/+1 counter on target creature. It gains lifelink until end of turn.

**P063b** — for `buff` the engine would bring:
**Thief's Knife** {2}{U} — Artifact — Equipment
> Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
> Equipped creature gets +1/+1, has "Whenever this creature deals combat damage to a player, draw a card," and is a Rogue in addition to its other types.
> Equip {4}

**P063c** — for `spells` the engine would bring:
**Otterball Antics** {1}{U} — Sorcery
> Create a 1/1 blue and red Otter creature token with prowess. If this spell was cast from anywhere other than your hand, put a +1/+1 counter on that creature. (Whenever you cast a noncreature spell, a creature with prowess gets +1/+1 until end of turn.)
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P063d** — for `spells` the engine would bring:
**Gone Missing** {4}{U} — Sorcery
> Put target permanent on top of its owner's library.
> Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C064
**Thopter Architect** {3}{W} — Creature — Human Artificer 2/3
> Whenever an artifact you control enters, target creature gains flying until end of turn.

The engine says it looks for: `artifacts`, `saboteur`

**P064a** — for `artifacts` the engine would bring:
**Graaz, Unstoppable Juggernaut** {8} — Legendary Artifact Creature — Juggernaut 7/5
> Juggernauts you control attack each combat if able.
> Juggernauts you control can't be blocked by Walls.
> Other creatures you control have base power and toughness 5/3 and are Juggernauts in addition to their other creature types.

**P064b** — for `artifacts` the engine would bring:
**Golos, Tireless Pilgrim** {5} — Legendary Artifact Creature — Scout 3/5
> When Golos enters, you may search your library for a land card, put that card onto the battlefield tapped, then shuffle.
> {2}{W}{U}{B}{R}{G}: Exile the top three cards of your library. You may play them this turn without paying their mana costs.

**P064c** — for `saboteur` the engine would bring:
**Brago, King Eternal** {2}{W}{U} — Legendary Creature — Spirit Noble 2/4
> Flying
> Whenever Brago deals combat damage to a player, exile any number of target nonland permanents you control, then return those cards to the battlefield under their owner's control.

**P064d** — for `saboteur` the engine would bring:
**Wayfaring Temple** {1}{G}{W} — Creature — Elemental */*
> Wayfaring Temple's power and toughness are each equal to the number of creatures you control.
> Whenever this creature deals combat damage to a player, populate. (Create a token that's a copy of a creature token you control.)

---

### C065
**Mausoleum Wanderer** {U} — Creature — Spirit 1/1
> Flying
> Whenever another Spirit you control enters, this creature gets +1/+1 until end of turn.
> Sacrifice this creature: Counter target instant or sorcery spell unless its controller pays {X}, where X is this creature's power.

The engine says it looks for: `tribe-spirit`

**P065a** — for `tribe-spirit` the engine would bring:
**Mistwalker** {2}{U} — Creature — Shapeshifter 1/4
> Changeling (This card is every creature type.)
> Flying
> {1}{U}: This creature gets +1/-1 until end of turn.

**P065b** — for `tribe-spirit` the engine would bring:
**Sky Spirit** {1}{W}{U} — Creature — Spirit 2/2
> Flying, first strike

---

### C066
**Arvinox, the Mind Flail** {4}{B}{B}{B} — Legendary Enchantment Creature — Horror 9/9
> Arvinox isn't a creature unless you control three or more permanents you don't own.
> At the beginning of your end step, exile the bottom card of each opponent's library face down. For as long as those cards remain exiled, you may look at them, you may cast permanent spells from among them, and you may spend mana as though it were mana of any color to cast those spells.

The engine says it looks for: `steal`

**P066a** — for `steal` the engine would bring:
**Karrthus, Tyrant of Jund** {4}{B}{R}{G} — Legendary Creature — Dragon 7/7
> Flying, haste
> When Karrthus enters, gain control of all Dragons, then untap all Dragons.
> Other Dragon creatures you control have haste.

**P066b** — for `steal` the engine would bring:
**Sliver Overlord** {W}{U}{B}{R}{G} — Legendary Creature — Sliver Mutant 7/7
> {3}: Search your library for a Sliver card, reveal that card, put it into your hand, then shuffle.
> {3}: Gain control of target Sliver. (This effect lasts indefinitely.)

---

### C067
**Krond the Dawn-Clad** {G}{G}{G}{W}{W}{W} — Legendary Creature — Archon 6/6
> Flying, vigilance
> Whenever Krond attacks, if it's enchanted, exile target permanent.

The engine says it looks for: `enchantments`, `auras`

**P067a** — for `auras` the engine would bring:
**Gift of Paradise** {2}{G} — Enchantment — Aura
> Enchant land
> When this Aura enters, you gain 3 life.
> Enchanted land has "{T}: Add two mana of any one color."

**P067b** — for `auras` the engine would bring:
**Serpent Skin** {2}{G} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets +1/+1.
> {G}: Regenerate enchanted creature.

**P067c** — for `enchantments` the engine would bring:
**Nissa's Zendikon** {3}{G} — Enchantment — Aura
> Enchant land
> Enchanted land is a 4/4 Elemental creature with reach and haste. It's still a land.
> When enchanted land dies, return that card to its owner's hand.

**P067d** — for `enchantments` the engine would bring:
**Reach for the Sky** {3}{G} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets +3/+2 and has reach.
> When this Aura is put into a graveyard from the battlefield, draw a card.

---

### C068
**Topiary Lecturer** {2}{G} — Creature — Elf Druid 1/2
> Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
> {T}: Add an amount of {G} equal to this creature's power.

The engine says it looks for: `counters`

**P068a** — for `counters` the engine would bring:
**Hulkling, Burgeoning Bruiser** {2}{G} — Legendary Creature — Kree Skrull Hero 2/3
> Vigilance
> Whenever another creature you control enters, if it has greater power or toughness than Hulkling, put a +1/+1 counter on Hulkling.

**P068b** — for `counters` the engine would bring:
**Arcus Acolyte** {G}{W} — Creature — Human Cleric Archer 2/2
> Reach, lifelink
> Outlast {G/W} ({G/W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
> Each other creature you control without a +1/+1 counter on it has outlast {G/W}.

---

### C069
**Edgar, Moonlit Sovereign** {3}{G}{G} — Legendary Creature — Werewolf Noble 4/4
> Flash
> At the beginning of your end step, if you didn't cast a spell this turn, put two +1/+1 counters on Edgar.
> {4}{G}: Put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

The engine says it looks for: `counters`

**P069a** — for `counters` the engine would bring:
**Ascendant Acolyte** {4}{G} — Creature — Human Monk 1/1
> This creature enters with a +1/+1 counter on it for each +1/+1 counter among other creatures you control.
> At the beginning of your upkeep, double the number of +1/+1 counters on this creature.

**P069b** — for `counters` the engine would bring:
**Inspirited Vanguard** {4}{G} — Creature — Human Soldier 3/2
> Whenever this creature enters or attacks, it endures 2. (Put two +1/+1 counters on it or create a 2/2 white Spirit creature token.)

---

### C070
**Sword of Once and Future** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has protection from blue and from black.
> Whenever equipped creature deals combat damage to a player, surveil 2. Then you may cast an instant or sorcery spell with mana value 2 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.
> Equip {2}

The engine says it looks for: `spells`, `second-spell`, `mill`

**P070a** — for `second-spell` the engine would bring:
**Abzan Advantage** {1}{W} — Instant
> Target player sacrifices an enchantment of their choice. Bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

**P070b** — for `second-spell` the engine would bring:
**Revelation of Power** {1}{W} — Instant
> Target creature gets +2/+2 until end of turn. If it has a counter on it, it also gains flying and lifelink until end of turn.

**P070c** — for `mill` the engine would bring:
**Doorkeeper** {1}{U} — Creature — Homunculus 0/4
> Defender
> {2}{U}, {T}: Target player mills X cards, where X is the number of creatures you control with defender.

**P070d** — for `mill` the engine would bring:
**Midnight Tilling** {1}{G} — Instant
> Mill four cards, then you may return a permanent card from among them to your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

**P070e** — for `spells` the engine would bring:
**Stress Dream** {3}{U}{R} — Instant
> Stress Dream deals 5 damage to up to one target creature. Look at the top two cards of your library. Put one of those cards into your hand and the other on the bottom of your library.

**P070f** — for `spells` the engine would bring:
**Explosive Welcome** {7}{R} — Instant
> Explosive Welcome deals 5 damage to any target and 3 damage to any other target. Add {R}{R}{R}.
