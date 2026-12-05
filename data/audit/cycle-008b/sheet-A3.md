# Pairing audit cycle-008b, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-008b/A3.txt.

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
- `time-counters`: Moves time counters on other things (Rift Elemental, Timecrafting, Jhoira's Timebug): wants cards that carry them.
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

**P001a** — for `equipment` the engine would bring:
**Basilisk Collar** {1} — Artifact — Equipment
> Equipped creature has deathtouch and lifelink. (Any amount of damage it deals to a creature is enough to destroy it. Damage dealt by this creature also causes you to gain that much life.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P001b** — for `equipment` the engine would bring:
**O-Naginata** {1} — Artifact — Equipment
> This Equipment can be attached only to a creature with power 3 or greater.
> Equipped creature gets +3/+0 and has trample.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P001c** — for `auras` the engine would bring:
**Siegecraft** {3}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+4.

**P001d** — for `auras` the engine would bring:
**Roadside Assistance** {2}{W} — Enchantment — Aura
> Enchant creature or Vehicle
> When this Aura enters, create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater."
> Enchanted permanent gets +1/+1 and has lifelink.

---

### C002
**Assault Intercessor** {1}{W}{B} — Creature — Astartes Warrior 3/2
> First strike, menace
> Chainsword — Whenever a creature an opponent controls dies, that player loses 2 life.

The engine says it looks for: `removal`

**P002a** — for `removal` the engine would bring:
**Quarry Colossus** {5}{W}{W} — Creature — Giant 5/6
> When this creature enters, put target creature into its owner's library just beneath the top X cards of that library, where X is the number of Plains you control.

**P002b** — for `removal` the engine would bring:
**Ronom Unicorn** {1}{W} — Creature — Unicorn 2/2
> Sacrifice this creature: Destroy target enchantment.

---

### C003
**Monstrify** {3}{G} — Sorcery
> Target creature gets +4/+4 until end of turn.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

The engine says it looks for: `discard`, `mill`

**P003a** — for `mill` the engine would bring:
**Deadbridge Chant** {4}{B}{G} — Enchantment
> When this enchantment enters, mill ten cards.
> At the beginning of your upkeep, choose a card at random in your graveyard. If it's a creature card, put it onto the battlefield. Otherwise, put it into your hand.

**P003b** — for `mill` the engine would bring:
**Temporal Conqueror** {2}{G} — Creature — Na'kuhl Warrior 2/3
> When this creature enters, mill three cards. Then return a land card from your graveyard to your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

**P003c** — for `discard` the engine would bring:
**Elaborate Firecannon** {2} — Artifact
> This artifact doesn't untap during your untap step.
> {4}, {T}: This artifact deals 2 damage to any target.
> At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

**P003d** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

---

### C004
**Hero of the Nyxborn** {1}{R}{W} — Enchantment Creature — Human Soldier 2/2
> When this creature enters, create a 1/1 white Human Soldier creature token.
> Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

The engine says it looks for: `heroic`

**P004a** — for `heroic` the engine would bring:
**Exhilarating Elocution** {2}{W}{B} — Sorcery
> Put two +1/+1 counters on target creature you control. Other creatures you control get +1/+1 until end of turn.

**P004b** — for `heroic` the engine would bring:
**Felidar Umbra** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has lifelink.
> {1}{W}: Attach this Aura to target creature you control.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

---

### C005
**Lavinia, Foil to Conspiracy** {1}{W/U}{W/U} — Legendary Creature — Human Detective 2/3
> Vigilance
> Whenever you cast your second spell each turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {T}: Add {C}{C}. Activate only during an opponent's turn.

The engine says it looks for: `second-spell`

**P005a** — for `second-spell` the engine would bring:
**Permission Denied** {W}{U} — Instant
> Counter target noncreature spell. Your opponents can't cast noncreature spells this turn.

**P005b** — for `second-spell` the engine would bring:
**Gods Willing** {W} — Instant
> Target creature you control gains protection from the color of your choice until end of turn. (It can't be blocked, targeted, dealt damage, enchanted, or equipped by anything of that color.)
> Scry 1.

---

### C006
**Recoup** {1}{R} — Sorcery
> Target sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (Mana cost includes color.)
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `has:sorcery`, `discard`, `mill`

**P006a** — for `has:sorcery` the engine would bring:
**Ready to Rumble** {4}{R} — Sorcery
> Choose one —
> • Ready to Rumble deals 5 damage to target creature or planeswalker.
> • Destroy target artifact.

**P006b** — for `has:sorcery` the engine would bring:
**Hazardous Blast** {3}{R} — Sorcery
> Hazardous Blast deals 1 damage to each creature your opponents control. Creatures your opponents control can't block this turn.

**P006c** — for `discard` the engine would bring:
**Flamecache Gecko** {1}{R} — Creature — Lizard Warlock 2/2
> When this creature enters, if an opponent lost life this turn, add {B}{R}.
> {1}{R}, Discard a card: Draw a card.

**P006d** — for `discard` the engine would bring:
**Tormenting Voice** {1}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards.

---

### C007
**Council's Deliberation** {1}{U} — Instant
> Draw a card.
> Whenever you scry, if you control an Island, you may exile this card from your graveyard. If you do, draw a card.

The engine says it looks for: `scry`, `discard`, `mill`

**P007a** — for `discard` the engine would bring:
**A.I.M. Scientists** {3}{U} — Creature — Human Scientist Villain 3/3
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P007b** — for `discard` the engine would bring:
**Hapless Researcher** {U} — Creature — Human Wizard 1/1
> Sacrifice this creature: Draw a card, then discard a card.

**P007c** — for `scry` the engine would bring:
**Nobody** {1}{U/R}{U/R} — Artifact Creature — Human Hero 3/2
> When this creature enters, return up to one other target artifact you control to its owner's hand. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P007d** — for `scry` the engine would bring:
**Multiple Choice** {X}{U} — Sorcery
> If X is 1, scry 1, then draw a card.
> If X is 2, you may choose a player. They return a creature they control to its owner's hand.
> If X is 3, create a 4/4 blue and red Elemental creature token.
> If X is 4 or more, do all of the above.

---

### C008
**Shambling Cie'th** {2}{B} — Creature — Mutant Horror 3/3
> This creature enters tapped.
> Whenever you cast a noncreature spell, you may pay {B}. If you do, return this card from your graveyard to your hand.

The engine says it looks for: `noncreature`, `discard`, `mill`

**P008a** — for `noncreature` the engine would bring:
**Phyrexian Espionage** {2}{U} — Sorcery
> Kicker {1}{B} (You may pay an additional {1}{B} as you cast this spell.)
> Draw two cards. If this spell was kicked, each opponent discards a card.

**P008b** — for `noncreature` the engine would bring:
**Feed the Infection** {3}{B} — Sorcery
> You draw three cards and you lose 3 life.
> Corrupted — Each opponent who has three or more poison counters loses 3 life.

**P008c** — for `mill` the engine would bring:
**Extractor Demon** {4}{B}{B} — Creature — Demon 5/5
> Flying
> Whenever another creature leaves the battlefield, you may have target player mill two cards.
> Unearth {2}{B} ({2}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P008d** — for `mill` the engine would bring:
**Heirloom Mirror // Inherited Fiend** {1}{B} — Artifact // Creature — Demon
> {1}, {T}, Pay 1 life, Discard a card: Draw a card, mill a card, then put a ritual counter on this artifact. Then if it has three or more ritual counters on it, remove them and transform it. Activate only as a sorcery. // Flying
> {2}{B}: Exile target creature card from a graveyard. Put a +1/+1 counter on this creature.

---

### C009
**Vazi, Keen Negotiator** {2}{B}{R}{G} — Legendary Creature — Human Advisor 3/3
> Haste
> {T}: Target opponent creates X Treasure tokens, where X is the number of Treasure tokens you created this turn.
> Whenever an opponent casts a spell or activates an ability, if mana from a Treasure was spent to cast it or activate it, put a +1/+1 counter on target creature, then draw a card.

The engine says it looks for: `treasure`

**P009a** — for `treasure` the engine would bring:
**Contract Killing** {3}{B}{B} — Sorcery
> Destroy target creature. Create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

**P009b** — for `treasure` the engine would bring:
**Goldvein Hydra** {X}{G} — Creature — Hydra 0/0
> Vigilance, trample, haste
> This creature enters with X +1/+1 counters on it.
> When this creature dies, create a number of tapped Treasure tokens equal to its power.

---

### C010
**Hunt for Specimens** {1}{B} — Sorcery
> Create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

The engine says it looks for: `lessons`, `graveyard-ability`

**P010a** — for `graveyard-ability` the engine would bring:
**Viscera Dragger** {3}{B} — Creature — Zombie Ogre Warrior 3/3
> Cycling {2} ({2}, Discard this card: Draw a card.)
> Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P010b** — for `graveyard-ability` the engine would bring:
**Consign // Oblivion** {1}{U} // {4}{B} — Instant // Sorcery
> Return target nonland permanent to its owner's hand. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Target opponent discards two cards.

**P010c** — for `lessons` the engine would bring:
**Energybending** {2} — Instant — Lesson
> Lands you control gain all basic land types until end of turn.
> Draw a card.

**P010d** — for `lessons` the engine would bring:
**Introduction to Annihilation** {5} — Sorcery — Lesson
> Exile target nonland permanent. Its controller draws a card.

---

### C011
**Pipsqueak, Rebel Strongarm** {2}{W} — Legendary Creature — Human Rebel Ally 4/4
> Pipsqueak can't attack alone unless he has a +1/+1 counter on him.

The engine says it looks for: `counters`

**P011a** — for `counters` the engine would bring:
**Araña, Heart of the Spider** {1}{R}{W} — Legendary Creature — Spider Human Hero 3/3
> Whenever you attack, put a +1/+1 counter on target attacking creature.
> Whenever a modified creature you control deals combat damage to a player, exile the top card of your library. You may play that card this turn. (Equipment, Auras you control, and counters are modifications.)

**P011b** — for `counters` the engine would bring:
**Tidus, Blitzball Star** {1}{W}{U} — Legendary Creature — Human Warrior 2/1
> Whenever an artifact you control enters, put a +1/+1 counter on Tidus.
> Whenever Tidus attacks, tap target creature an opponent controls.

---

### C012
**Basal Sliver** {2}{B} — Creature — Sliver 2/2
> All Slivers have "Sacrifice this permanent: Add {B}{B}."

The engine says it looks for: `tribe-sliver`

**P012a** — for `tribe-sliver` the engine would bring:
**Graveshifter** {3}{B} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> When this creature enters, you may return target creature card from your graveyard to your hand.

**P012b** — for `tribe-sliver` the engine would bring:
**Cairn Wanderer** {4}{B} — Creature — Shapeshifter 4/4
> Changeling (This card is every creature type.)
> As long as a creature card with flying is in a graveyard, this creature has flying. The same is true for fear, first strike, double strike, deathtouch, haste, landwalk, lifelink, protection, reach, trample, shroud, and vigilance.

---

### C013
**Sleep of the Dead** {U} — Sorcery
> Tap target creature. It doesn't untap during its controller's next untap step.
> Escape—{2}{U}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P013a** — for `mill` the engine would bring:
**Extract from Darkness** {3}{U}{B} — Sorcery
> Each player mills two cards. Then you put a creature card from a graveyard onto the battlefield under your control.

**P013b** — for `mill` the engine would bring:
**Theorix Charm** {U}{B} — Instant
> Choose one —
> • Counter target noncreature spell unless its controller pays {2}.
> • Target creature gets -2/-2 until end of turn.
> • Mill three cards, then draw a card. (To mill three cards, put the top three cards of your library into your graveyard.)

**P013c** — for `graveyard` the engine would bring:
**Wurmwall Sweeper** {2} — Artifact — Spacecraft 2/2
> When this Spacecraft enters, surveil 2.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.)
> 4+ | Flying

**P013d** — for `graveyard` the engine would bring:
**Snooping Newsie** {U}{B} — Creature — Human Rogue 2/2
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there are five or more mana values among cards in your graveyard, this creature gets +1/+1 and has lifelink.

---

### C014
**Kavu Mauler** {4}{G}{G} — Creature — Kavu 4/4
> Trample
> Whenever this creature attacks, it gets +1/+1 until end of turn for each other attacking Kavu.

The engine says it looks for: `tribe-kavu`

**P014a** — for `tribe-kavu` the engine would bring:
**Guardian Gladewalker** {1}{G} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> When this creature enters, put a +1/+1 counter on target creature.

**P014b** — for `tribe-kavu` the engine would bring:
**Alpha Kavu** {2}{G} — Creature — Kavu 2/2
> {1}{G}: Target Kavu creature gets -1/+1 until end of turn.

---

### C015
**Quiet Contemplation** {2}{U} — Enchantment
> Whenever you cast a noncreature spell, you may pay {1}. If you do, tap target creature an opponent controls and it doesn't untap during its controller's next untap step.

The engine says it looks for: `noncreature`

**P015a** — for `noncreature` the engine would bring:
**Decoction Module** {2} — Artifact
> Whenever a creature you control enters, you get {E} (an energy counter).
> {4}, {T}: Return target creature you control to its owner's hand.

**P015b** — for `noncreature` the engine would bring:
**Gift of Tusks** {U} — Instant
> Until end of turn, target creature loses all abilities and becomes a green Elephant with base power and toughness 3/3.

---

### C016
**Ragost, Deft Gastronaut** {R}{W} — Legendary Creature — Lobster Citizen 2/2
> Artifacts you control are Foods in addition to their other types and have "{2}, {T}, Sacrifice this artifact: You gain 3 life."
> {1}, {T}, Sacrifice a Food: Ragost deals 3 damage to each opponent.
> At the beginning of each end step, if you gained life this turn, untap Ragost.

The engine says it looks for: `artifacts`, `sacrifice`, `food`, `lifegain`

**P016a** — for `artifacts` the engine would bring:
**Geist-Fueled Scarecrow** {4} — Artifact Creature — Scarecrow 4/4
> Creature spells you cast cost {1} more to cast.

**P016b** — for `artifacts` the engine would bring:
**Sand Golem** {5} — Artifact Creature — Golem 3/3
> When a spell or ability an opponent controls causes you to discard this card, return this card from your graveyard to the battlefield with a +1/+1 counter on it at the beginning of the next end step.

**P016c** — for `sacrifice` the engine would bring:
**Star Athlete** {1}{R}{R} — Creature — Human Warrior 3/2
> Menace
> Whenever this creature attacks, choose up to one target nonland permanent. Its controller may sacrifice it. If they don't, this creature deals 5 damage to that player.
> Blitz {3}{R} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

**P016d** — for `sacrifice` the engine would bring:
**Scurry of Gremlins** {2}{R}{W} — Enchantment
> When this enchantment enters, create two 1/1 red Gremlin creature tokens. Then you get an amount of {E} (energy counters) equal to the number of creatures you control.
> Pay {E}{E}{E}{E}: Creatures you control get +1/+0 and gain haste until end of turn.

---

### C017
**Saffi Eriksdotter** {G}{W} — Legendary Creature — Human Scout 2/2
> Sacrifice Saffi Eriksdotter: When target creature is put into your graveyard this turn, return that card to the battlefield.

The engine says it looks for: `etb`, `sac-outlet`

**P017a** — for `sac-outlet` the engine would bring:
**Ashnod's Altar** {3} — Artifact
> Sacrifice a creature: Add {C}{C}.

**P017b** — for `sac-outlet` the engine would bring:
**Denethor, Ruling Steward** {1}{W}{B} — Legendary Creature — Human Noble 2/4
> At the beginning of your end step, if a creature died under your control this turn, create a 1/1 white Human Soldier creature token.
> {2}, Sacrifice another creature: Each opponent loses 1 life and you gain 1 life.

**P017c** — for `etb` the engine would bring:
**Orzhov Pontiff** {1}{W}{B} — Creature — Human Cleric 1/1
> Haunt (When this creature dies, exile it haunting target creature.)
> When this creature enters or the creature it haunts dies, choose one —
> • Creatures you control get +1/+1 until end of turn.
> • Creatures you don't control get -1/-1 until end of turn.

**P017d** — for `etb` the engine would bring:
**Borderland Ranger** {2}{G} — Creature — Human Scout Ranger 2/2
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

---

### C018
**Bile-Vial Boggart** {B} — Creature — Goblin Assassin 1/1
> When this creature dies, put a -1/-1 counter on up to one target creature.

The engine says it looks for: `sac-outlet`

**P018a** — for `sac-outlet` the engine would bring:
**Edgar, Ancient Bloodlord** {W}{B} — Legendary Creature — Vampire Noble 2/3
> Whenever another creature or planeswalker you control dies, you gain 1 life.
> {2}, Sacrifice another creature or planeswalker: Put a +1/+1 counter on Edgar. He gains menace until end of turn. (He can't be blocked except by two or more creatures.)

**P018b** — for `sac-outlet` the engine would bring:
**Voracious Null** {2}{B} — Creature — Zombie 2/2
> {1}{B}, Sacrifice another creature: Put two +1/+1 counters on this creature. Activate only as a sorcery.

---

### C019
**Master Piandao** {4}{W} — Legendary Creature — Human Warrior Ally 4/4
> First strike
> Whenever Master Piandao attacks, look at the top four cards of your library. You may reveal an Ally, Equipment, or Lesson card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `equipment`, `tribe-ally`, `lessons`

**P019a** — for `tribe-ally` the engine would bring:
**Relief Captain** {2}{W}{W} — Creature — Kor Knight Ally 3/2
> When this creature enters, support 3. (Put a +1/+1 counter on each of up to three other target creatures.)

**P019b** — for `tribe-ally` the engine would bring:
**Changeling Sentinel** {3}{W} — Creature — Shapeshifter 3/2
> Changeling (This card is every creature type.)
> Vigilance

**P019c** — for `equipment` the engine would bring:
**Goldwarden's Helm** {2}{W} — Artifact — Equipment
> For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
> Equipped creature gets +0/+1.
> Equip {1}{W} ({1}{W}: Attach to target creature you control. Equip only as a sorcery.)

**P019d** — for `equipment` the engine would bring:
**Quietus Spike** {3} — Artifact — Equipment
> Equipped creature has deathtouch.
> Whenever equipped creature deals combat damage to a player, that player loses half their life, rounded up.
> Equip {3}

---

### C020
**Nikko-Onna** {2}{W} — Creature — Spirit 2/2
> When this creature enters, destroy target enchantment.
> Whenever you cast a Spirit or Arcane spell, you may return this creature to its owner's hand.

The engine says it looks for: `has:spirit`, `has:arcane`

**P020a** — for `has:arcane` the engine would bring:
**Shining Shoal** {X}{W}{W} — Instant — Arcane
> You may exile a white card with mana value X from your hand rather than pay this spell's mana cost.
> The next X damage that a source of your choice would deal to you and/or creatures you control this turn is dealt to any target instead.

**P020b** — for `has:arcane` the engine would bring:
**Terashi's Verdict** {1}{W} — Instant — Arcane
> Destroy target attacking creature with power 3 or less.

**P020c** — for `has:spirit` the engine would bring:
**Torii Watchward** {4}{W} — Creature — Spirit 3/3
> Vigilance (Attacking doesn't cause this creature to tap.)
> Soulshift 4 (When this creature dies, you may return target Spirit card with mana value 4 or less from your graveyard to your hand.)

**P020d** — for `has:spirit` the engine would bring:
**Tallowisp** {1}{W} — Creature — Spirit 1/3
> Whenever you cast a Spirit or Arcane spell, you may search your library for an Aura card with enchant creature, reveal it, put it into your hand, then shuffle.

---

### C121
**Healing Technique** {3}{G} — Sorcery
> Demonstrate (When you cast this spell, you may copy it. If you do, choose an opponent to also copy it. Players may choose new targets for their copies.)
> Return target card from your graveyard to your hand. You gain life equal to that card's mana value. Exile Healing Technique.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P121a** — for `mill` the engine would bring:
**Rapid Rescue** {G} — Instant
> Mill two cards. You may put a permanent card from among the milled cards into your hand. You gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

**P121b** — for `mill` the engine would bring:
**Crawling Infestation** {2}{G} — Enchantment
> At the beginning of your upkeep, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
> Whenever one or more creature cards are put into your graveyard from anywhere during your turn, create a 1/1 green Insect creature token. This ability triggers only once each turn.

**P121c** — for `discard` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P121d** — for `discard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

---

### C122
**Baron Strucker, HYDRA Overlord** {2}{B} — Legendary Creature — Human Villain 2/2
> Villain spells you cast cost {1} less to cast.
> Whenever another Villain you control enters, you may have it connive. Do this only once each turn. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

The engine says it looks for: `tribe-villain`

**P122a** — for `tribe-villain` the engine would bring:
**Crossbones, Malicious Mercenary** {3}{B} — Legendary Creature — Human Mercenary Villain 3/3
> Deathtouch
> Whenever another Villain you control enters, put a +1/+1 counter on Crossbones. He deals 2 damage to each opponent. This ability triggers only once each turn.

**P122b** — for `tribe-villain` the engine would bring:
**The Masters of Evil** {5}{B} — Legendary Creature — Human Villain 5/6
> Other Villains you control get +2/+1.
> {1}{B}, Discard this card: Search your library for a Plan card, reveal it, put it into your hand, then shuffle.

---

### C123
**Korvold, Gleeful Glutton** {5}{B}{R}{G} — Legendary Creature — Dragon Noble 4/4
> This spell costs {1} less to cast for each card type among permanents you've sacrificed this turn.
> Flying, trample, haste
> Whenever Korvold deals combat damage to a player, put X +1/+1 counters on Korvold and draw X cards, where X is the number of permanent types among cards in your graveyard.

The engine says it looks for: `graveyard`, `sacrifice`, `mill`

**P123a** — for `graveyard` the engine would bring:
**Inti, Seneschal of the Sun** {1}{R} — Legendary Creature — Human Knight 2/2
> Whenever you attack, you may discard a card. When you do, put a +1/+1 counter on target attacking creature. It gains trample until end of turn.
> Whenever you discard one or more cards, exile the top card of your library. You may play that card until your next end step.

**P123b** — for `graveyard` the engine would bring:
**Whisper Agent** {1}{U/B}{U/B} — Creature — Human Rogue 3/2
> Flash
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P123c** — for `sacrifice` the engine would bring:
**Bothersome Noisemaker** {1}{R} — Creature — Goblin Bard 2/2
> Whenever you cast a noncreature spell, amass Goblins 1. (Put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

**P123d** — for `sacrifice` the engine would bring:
**Deadly Derision** {2}{B}{B} — Instant
> Destroy target creature or planeswalker. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C124
**Fighter Class** {R}{W} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, search your library for an Equipment card, reveal it, put it into your hand, then shuffle.
> {1}{R}{W}: Level 2
> Equip abilities you activate cost {2} less to activate.
> {3}{R}{W}: Level 3
> Whenever a creature you control attacks, up to one target creature blocks it this combat if able.

The engine says it looks for: `equipment`

**P124a** — for `equipment` the engine would bring:
**Avarice Amulet** {4} — Artifact — Equipment
> Equipped creature gets +2/+0 and has vigilance and "At the beginning of your upkeep, draw a card."
> Whenever equipped creature dies, target opponent gains control of this Equipment.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P124b** — for `equipment` the engine would bring:
**Vanquisher's Axe** {1} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C125
**Earthshaker** {4}{R}{R} — Creature — Spirit 4/5
> Whenever you cast a Spirit or Arcane spell, this creature deals 2 damage to each creature without flying.

The engine says it looks for: `tribe-spirit|arcane`

**P125a** — for `tribe-spirit|arcane` the engine would bring:
**Sizzling Changeling** {2}{R} — Creature — Shapeshifter 3/2
> Changeling (This card is every creature type.)
> When this creature dies, exile the top card of your library. Until the end of your next turn, you may play that card.

**P125b** — for `tribe-spirit|arcane` the engine would bring:
**Ugin's Conjurant** {X} — Creature — Spirit Monk 0/0
> This creature enters with X +1/+1 counters on it.
> If damage would be dealt to this creature while it has a +1/+1 counter on it, prevent that damage and remove that many +1/+1 counters from this creature.

---

### C126
**The Meathook Massacre** {X}{B}{B} — Legendary Enchantment
> When The Meathook Massacre enters, each creature gets -X/-X until end of turn.
> Whenever a creature you control dies, each opponent loses 1 life.
> Whenever a creature an opponent controls dies, you gain 1 life.

The engine says it looks for: `removal`, `sac-outlet`, `tokens`

**P126a** — for `tokens` the engine would bring:
**Umbral Juke** {2}{B} — Instant
> Choose one —
> • Target player sacrifices a creature or planeswalker of their choice.
> • Create a 2/1 white and black Inkling creature token with flying.

**P126b** — for `tokens` the engine would bring:
**Rakdos Guildmage** {B/R}{B/R} — Creature — Zombie Shaman 2/2
> ({B/R} can be paid with either {B} or {R}.)
> {3}{B}, Discard a card: Target creature gets -2/-2 until end of turn.
> {3}{R}: Create a 2/1 red Goblin creature token with haste. Exile it at the beginning of the next end step.

**P126c** — for `sac-outlet` the engine would bring:
**Golgari Rotwurm** {3}{B}{G} — Creature — Zombie Wurm 5/4
> {B}, Sacrifice a creature: Target player loses 1 life.

**P126d** — for `sac-outlet` the engine would bring:
**Skeletal Kathari** {4}{B} — Creature — Bird Skeleton 3/2
> Flying
> {B}, Sacrifice a creature: Regenerate this creature.

---

### C127
**Sanctum of Tranquil Light** {W} — Legendary Enchantment — Shrine
> {5}{W}: Tap target creature. This ability costs {1} less to activate for each Shrine you control.

The engine says it looks for: `tribe-shrine`

**P127a** — for `tribe-shrine` the engine would bring:
**Southern Air Temple** {3}{W} — Legendary Enchantment — Shrine
> When Southern Air Temple enters, put X +1/+1 counters on each creature you control, where X is the number of Shrines you control.
> Whenever another Shrine you control enters, put a +1/+1 counter on each creature you control.

**P127b** — for `tribe-shrine` the engine would bring:
**Go-Shintai of Shared Purpose** {3}{W} — Legendary Enchantment Creature — Shrine 1/3
> Vigilance
> At the beginning of your end step, you may pay {1}. If you do, create a 1/1 colorless Spirit creature token for each Shrine you control.

---

### C128
**Flamerush Rider** {4}{R} — Creature — Human Warrior 3/3
> Whenever this creature attacks, create a token that's a copy of another target attacking creature and that's tapped and attacking. Exile the token at end of combat.
> Dash {2}{R}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

The engine says it looks for: `etb`

**P128a** — for `etb` the engine would bring:
**Fanatic of Mogis** {3}{R} — Creature — Minotaur Shaman 4/2
> When this creature enters, it deals damage to each opponent equal to your devotion to red. (Each {R} in the mana costs of permanents you control counts toward your devotion to red.)

**P128b** — for `etb` the engine would bring:
**Stangg** {4}{R}{G} — Legendary Creature — Human Warrior 3/4
> When Stangg enters, create Stangg Twin, a legendary 3/4 red and green Human Warrior creature token. Exile that token when Stangg leaves the battlefield. Sacrifice Stangg when that token leaves the battlefield.

---

### C129
**Armor Wars** {2}{U}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You may draw a card for each artifact you control. If you do, each opponent draws a card.
> II — Artifact spells you cast this turn cost {1} less to cast.
> III — This Saga deals X damage to target opponent, where X is the greatest mana value among artifacts you control.

The engine says it looks for: `artifacts`

**P129a** — for `artifacts` the engine would bring:
**Prismatic Geoscope** {5} — Artifact
> This artifact enters tapped.
> Domain — {T}: Add X mana in any combination of colors, where X is the number of basic land types among lands you control.

**P129b** — for `artifacts` the engine would bring:
**Oreplate Pangolin** {1}{R} — Artifact Creature — Robot Pangolin 2/2
> Whenever another artifact you control enters, you may pay {1}. If you do, put a +1/+1 counter on this creature.

---

### C130
**Ezuri, Claw of Progress** {2}{G}{U} — Legendary Creature — Phyrexian Elf Warrior 3/3
> Whenever a creature you control with power 2 or less enters, you get an experience counter.
> At the beginning of combat on your turn, put X +1/+1 counters on another target creature you control, where X is the number of experience counters you have.

The engine says it looks for: `has:creature+pow<=2`, `tokens`

**P130a** — for `has:creature+pow<=2` the engine would bring:
**Emerald Oryx** {3}{G} — Creature — Antelope 2/3
> Forestwalk (This creature can't be blocked as long as defending player controls a Forest.)

**P130b** — for `has:creature+pow<=2` the engine would bring:
**Pouncing Jaguar** {G} — Creature — Cat 2/2
> Echo {G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

**P130c** — for `tokens` the engine would bring:
**Starforged Sword** {4} — Artifact — Equipment
> Gift a tapped Fish (You may promise an opponent a gift as you cast this spell. If you do, when it enters, they create a tapped 1/1 blue Fish creature token.)
> When this Equipment enters, if the gift was promised, attach this Equipment to target creature you control.
> Equipped creature gets +3/+3 and loses flying.
> Equip {3}

**P130d** — for `tokens` the engine would bring:
**News Helicopter** {3} — Artifact Creature — Construct 1/1
> Flying
> When this creature enters, create a 1/1 green and white Human Citizen creature token.

---

### C131
**Taigam, Master Opportunist** {1}{U} — Legendary Creature — Human Monk 2/2
> Flurry — Whenever you cast your second spell each turn, copy it, then exile the spell you cast with four time counters on it. If it doesn't have suspend, it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may play it without paying its mana cost. If it's a creature, it has haste.)

The engine says it looks for: `second-spell`, `spells`

**P131a** — for `second-spell` the engine would bring:
**Scarscale Ritual** {1}{U/B} — Sorcery
> As an additional cost to cast this spell, put a -1/-1 counter on a creature you control.
> Draw two cards.

**P131b** — for `second-spell` the engine would bring:
**Dizzy Spell** {U} — Instant
> Target creature gets -3/-0 until end of turn.
> Transmute {1}{U}{U} ({1}{U}{U}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

**P131c** — for `spells` the engine would bring:
**Adverse Conditions** {3}{U} — Instant
> Devoid (This card has no color.)
> Tap up to two target creatures. Those creatures don't untap during their controller's next untap step. Create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

**P131d** — for `spells` the engine would bring:
**Esper Charm** {W}{U}{B} — Instant
> Choose one —
> • Destroy target enchantment.
> • Draw two cards.
> • Target player discards two cards.

---

### C132
**Manascape Refractor** {3} — Artifact
> This artifact enters tapped.
> This artifact has all activated abilities of all lands on the battlefield.
> You may spend mana as though it were mana of any color to pay the activation costs of this artifact's abilities.

The engine says it looks for: nothing

---

### C133
**Progenitor Mimic** {4}{G}{U} — Creature — Shapeshifter 0/0
> You may have this creature enter as a copy of any creature on the battlefield, except it has "At the beginning of your upkeep, if this creature isn't a token, create a token that's a copy of this creature."

The engine says it looks for: `etb`

**P133a** — for `etb` the engine would bring:
**Tenacious Pup** {G} — Creature — Wolf 1/2
> When this creature enters, you gain 1 life. You get a one-time boon with "When you cast a creature spell, that creature enters with an additional +1/+1 counter, trample counter, and vigilance counter on it."

**P133b** — for `etb` the engine would bring:
**Elephant-Mandrill** {2}{G} — Creature — Elephant Monkey 3/2
> Reach
> When this creature enters, each player creates a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> At the beginning of combat on your turn, this creature gets +1/+1 until end of turn for each artifact your opponents control.

---

### C134
**Unnatural Moonrise** {R}{G} — Sorcery
> It becomes night. Until end of turn, target creature gets +1/+0 and gains trample and "Whenever this creature deals combat damage to a player, draw a card."
> Flashback {2}{R}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P134a** — for `mill` the engine would bring:
**Moldgraf Millipede** {4}{G} — Creature — Insect Horror 2/2
> When this creature enters, mill three cards, then put a +1/+1 counter on this creature for each creature card in your graveyard. (To mill three cards, put the top three cards of your library into your graveyard.)

**P134b** — for `mill` the engine would bring:
**Platypus-Bear** {1}{G/U} — Creature — Platypus Bear 2/3
> Defender
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there is a Lesson card in your graveyard, this creature can attack as though it didn't have defender.

**P134c** — for `discard` the engine would bring:
**Neheb, Dreadhorde Champion** {2}{R}{R} — Legendary Creature — Zombie Minotaur Warrior 5/4
> Trample
> Whenever Neheb deals combat damage to a player or planeswalker, you may discard any number of cards. If you do, draw that many cards and add that much {R}. Until end of turn, you don't lose this mana as steps and phases end.

**P134d** — for `discard` the engine would bring:
**Surge of Strength** {R}{G} — Instant
> As an additional cost to cast this spell, discard a red or green card.
> Target creature gains trample and gets +X/+0 until end of turn, where X is that creature's mana value.

---

### C135
**Bill Ferny, Bree Swindler** {1}{U} — Legendary Creature — Human Rogue 2/1
> Whenever Bill Ferny becomes blocked, choose one —
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> • Target opponent gains control of target Horse you control. If they do, remove Bill Ferny from combat and create three Treasure tokens.

The engine says it looks for: `tribe-horse`

**P135a** — for `tribe-horse` the engine would bring:
**Turtleshell Changeling** {3}{U} — Creature — Shapeshifter 1/4
> Changeling (This card is every creature type.)
> {1}{U}: Switch this creature's power and toughness until end of turn.

**P135b** — for `tribe-horse` the engine would bring:
**Mothdust Changeling** {U} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> Tap an untapped creature you control: This creature gains flying until end of turn.

---

### C136
**Bellowing Tanglewurm** {3}{G}{G} — Creature — Wurm 4/4
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Other green creatures you control have intimidate.

The engine says it looks for: `has:creature+green`

**P136a** — for `has:creature+green` the engine would bring:
**Crossroads Watcher** {2}{G} — Creature — Kithkin Ranger 3/3
> Trample
> Whenever another creature you control enters, this creature gets +1/+0 until end of turn.

**P136b** — for `has:creature+green` the engine would bring:
**Fangren Marauder** {5}{G} — Creature — Beast 5/5
> Whenever an artifact is put into a graveyard from the battlefield, you may gain 5 life.

---

### C137
**Rampaging Raptor** {2}{R}{R} — Creature — Dinosaur 4/4
> Trample, haste
> {2}{R}: This creature gets +2/+0 until end of turn.
> Whenever this creature deals combat damage to an opponent, it deals that much damage to target planeswalker that player controls or battle that player protects.

The engine says it looks for: `evasion-granting`

**P137a** — for `evasion-granting` the engine would bring:
**Glarewielder** {4}{R} — Creature — Elemental Shaman 3/1
> Haste
> When this creature enters, up to two target creatures can't block this turn.
> Evoke {1}{R} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

**P137b** — for `evasion-granting` the engine would bring:
**Hazardous Blast** {3}{R} — Sorcery
> Hazardous Blast deals 1 damage to each creature your opponents control. Creatures your opponents control can't block this turn.

---

### C138
**U.S.S. Enterprise-D, Galaxy-Class** {3} — Legendary Artifact — Spacecraft 4/5
> Whenever one or more charge counters are put on U.S.S. Enterprise-D for the first time each turn, exile the top card of your library. You may play that card this turn.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
> 7+ | Flying, vigilance

The engine says it looks for: `tokens`

**P138a** — for `tokens` the engine would bring:
**Ferocious Pup** {2}{G} — Creature — Wolf 0/1
> When this creature enters, create a 2/2 green Wolf creature token.

**P138b** — for `tokens` the engine would bring:
**Ministrant of Obligation** {2}{W} — Creature — Human Cleric 2/1
> Afterlife 2 (When this creature dies, create two 1/1 white and black Spirit creature tokens with flying.)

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
**Blastoneuron** {3}{B} — Creature — Jellyfish Leech 2/2
> Flying
> When this creature enters, exile target creature card with mana value 3 or less from your graveyard. Create a token that's a copy of it. That token gains haste. Sacrifice it at the beginning of the next end step.
> Whenever one or more cards leave your graveyard, each opponent loses 1 life and you gain 1 life.

**P139b** — for `lifegain` the engine would bring:
**Vampire Scrivener** {4}{B} — Creature — Vampire Warlock 2/2
> Flying
> Whenever you gain life during your turn, put a +1/+1 counter on this creature.
> Whenever you lose life during your turn, put a +1/+1 counter on this creature.

---

### C140
**Rotlung Reanimator** {2}{B} — Creature — Zombie Cleric 2/2
> Whenever this creature or another Cleric dies, create a 2/2 black Zombie creature token.

The engine says it looks for: `tribe-cleric`, `sac-outlet`

**P140a** — for `sac-outlet` the engine would bring:
**Demon of Catastrophes** {2}{B}{B} — Creature — Demon 6/6
> As an additional cost to cast this spell, sacrifice a creature.
> Flying, trample

**P140b** — for `sac-outlet` the engine would bring:
**Evereth, Viceroy of Plunder** {2}{B} — Legendary Creature — Vampire Soldier 2/2
> Flying
> Sacrifice another creature or artifact: Put a +1/+1 counter on Evereth. If the sacrificed permanent was a Treasure, Evereth gains lifelink until end of turn. Activate only as a sorcery.
> When Evereth dies, you may pay {1}{B/R}. When you do, Evereth deals damage equal to its power to each opponent.

**P140c** — for `tribe-cleric` the engine would bring:
**Ragamuffyn** {2}{B} — Creature — Zombie Cleric 2/2
> Hellbent — {T}, Sacrifice a creature or land: Draw a card. Activate only if you have no cards in hand.

**P140d** — for `tribe-cleric` the engine would bring:
**Kalastria Healer** {1}{B} — Creature — Vampire Cleric Ally 1/2
> Rally — Whenever this creature or another Ally you control enters, each opponent loses 1 life and you gain 1 life.

---

### C141
**Vash, Freelance Archaeologist** {1}{B}{G} — Legendary Creature — Human Rogue Scientist 2/4
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Whenever a card leaves your graveyard, draw a card. This ability triggers only once each turn.

The engine says it looks for: `graveyard`, `graveyard-ability`, `reanimation`

**P141a** — for `graveyard` the engine would bring:
**Anthropede** {3}{G} — Creature — Insect 3/4
> Reach
> When this creature enters, you may discard a card or pay {2}. When you do, destroy target Room.

**P141b** — for `graveyard` the engine would bring:
**Gutwrencher Oni** {3}{B}{B} — Creature — Demon Spirit 5/4
> Trample
> At the beginning of your upkeep, discard a card if you don't control an Ogre.

**P141c** — for `graveyard-ability` the engine would bring:
**Siphon Insight** {U}{B} — Instant
> Look at the top two cards of target opponent's library. Exile one of them face down and put the other on the bottom of that library. You may play the exiled card for as long as it remains exiled, and you may spend mana as though it were mana of any color to cast that spell.
> Flashback {1}{U}{B}

**P141d** — for `graveyard-ability` the engine would bring:
**Dregscape Sliver** {1}{B} — Creature — Sliver 2/2
> Each Sliver creature card in your graveyard has unearth {2}.
> Unearth {2} ({2}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C142
**Caradora, Heart of Alacria** {2}{G}{W} — Legendary Creature — Human Knight 4/2
> When Caradora enters, you may search your library for a Mount or Vehicle card, reveal it, put it into your hand, then shuffle.
> If one or more +1/+1 counters would be put on a creature or Vehicle you control, that many plus one +1/+1 counters are put on it instead.

The engine says it looks for: `counters`, `vehicles`, `has:mount`

**P142a** — for `vehicles` the engine would bring:
**Skybox Ferry** {5} — Artifact — Vehicle 4/4
> Flying
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P142b** — for `vehicles` the engine would bring:
**Dependable Quinjet** {3} — Artifact — Vehicle 3/3
> Flying
> {T}: Add one mana of any color.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P142c** — for `counters` the engine would bring:
**Earth Rumble** {3}{G} — Sorcery
> Earthbend 2. When you do, up to one target creature you control fights target creature an opponent controls. (To earthbend 2, target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped. Creatures that fight each deal damage equal to their power to the other.)

**P142d** — for `counters` the engine would bring:
**Herald of the Sun** {4}{W}{W} — Creature — Angel 4/4
> Flying
> {3}{W}: Put a +1/+1 counter on another target creature with flying.

---

### C143
**Fynn, the Fangbearer** {1}{G} — Legendary Creature — Human Warrior 1/3
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Whenever a creature you control with deathtouch deals combat damage to a player, that player gets two poison counters. (A player with ten or more poison counters loses the game.)

The engine says it looks for: `poison`, `has:creature+deathtouch`

**P143a** — for `poison` the engine would bring:
**Bloated Contaminator** {2}{G} — Creature — Phyrexian Beast 4/4
> Trample
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P143b** — for `poison` the engine would bring:
**Glistener Elf** {G} — Creature — Phyrexian Elf Warrior 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P143c** — for `has:creature+deathtouch` the engine would bring:
**Tajuru Blightblade** {G} — Creature — Elf Rogue 1/1
> Deathtouch

**P143d** — for `has:creature+deathtouch` the engine would bring:
**Sultai Devotee** {1}{G} — Creature — Zombie Snake Druid 2/1
> Deathtouch
> {1}: Add {B}, {G}, or {U}. Activate only once each turn.

---

### C144
**Phyrexian Delver** {3}{B}{B} — Creature — Phyrexian Zombie 3/2
> When this creature enters, return target creature card from your graveyard to the battlefield. You lose life equal to that card's mana value.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P144a** — for `mill` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

**P144b** — for `mill` the engine would bring:
**Returned Centaur** {3}{B} — Creature — Zombie Centaur 2/4
> When this creature enters, target player mills four cards.

**P144c** — for `discard` the engine would bring:
**Locke Cole** {1}{U}{B} — Legendary Creature — Human Rogue 2/3
> Deathtouch, lifelink
> Whenever Locke Cole deals combat damage to a player, draw a card, then discard a card.

**P144d** — for `discard` the engine would bring:
**Earsplitting Rats** {3}{B} — Creature — Rat 2/1
> When this creature enters, each player discards a card.
> Discard a card: Regenerate this creature.

---

### C145
**Niko Aris** {X}{W}{U}{U} — Legendary Planeswalker — Niko
> When Niko Aris enters, create X Shard tokens. (They're enchantments with "{2}, Sacrifice this token: Scry 1, then draw a card.")
> +1: Up to one target creature you control can't be blocked this turn. Whenever that creature deals damage this turn, return it to its owner's hand.
> −1: Niko Aris deals 2 damage to target tapped creature for each card you've drawn this turn.
> −1: Create a Shard token.

The engine says it looks for: `saboteur`

**P145a** — for `saboteur` the engine would bring:
**Beast, Erudite Aerialist** {3}{G/U} — Legendary Creature — Mutant Scientist Hero 3/3
> As long as you've put one or more +1/+1 counters on Beast this turn, he has flying.
> Whenever Beast deals combat damage to a player, draw a card.

**P145b** — for `saboteur` the engine would bring:
**Ninja of the Deep Hours** {3}{U} — Creature — Human Ninja 2/2
> Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may draw a card.

---

### C146
**Maestros Initiate** {2}{B} — Creature — Human Citizen 3/1
> {4}{U/R}, Exile this card from your graveyard: Draw two cards, then discard a card.

The engine says it looks for: `discard`, `mill`

**P146a** — for `mill` the engine would bring:
**Returned Centaur** {3}{B} — Creature — Zombie Centaur 2/4
> When this creature enters, target player mills four cards.

**P146b** — for `mill` the engine would bring:
**Cruel Somnophage // Can't Wake Up** {1}{B} // {1}{U} — Creature — Nightmare // Sorcery — Adventure */*
> Cruel Somnophage's power and toughness are each equal to the number of creature cards in all graveyards. // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

**P146c** — for `discard` the engine would bring:
**Blood Fountain** {B} — Artifact
> When this artifact enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {3}{B}, {T}, Sacrifice this artifact: Return up to two target creature cards from your graveyard to your hand.

**P146d** — for `discard` the engine would bring:
**Fledgling Imp** {2}{B} — Creature — Imp 2/2
> {B}, Discard a card: This creature gains flying until end of turn.

---

### C147
**Sheoldred, Whispering One** {5}{B}{B} — Legendary Creature — Phyrexian Praetor 6/6
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> At the beginning of your upkeep, return target creature card from your graveyard to the battlefield.
> At the beginning of each opponent's upkeep, that player sacrifices a creature of their choice.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P147a** — for `graveyard` the engine would bring:
**Rise of Extus** {4}{W/B}{W/B} — Sorcery
> Exile target creature. Exile up to one target instant or sorcery card from a graveyard.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P147b** — for `graveyard` the engine would bring:
**Basilica Stalker** {5}{B} — Creature — Vampire Detective 3/4
> Flying
> Whenever this creature deals combat damage to a player, you gain 1 life and surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Disguise {4}{B} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P147c** — for `discard` the engine would bring:
**Horrid Shadowspinner** {1}{U}{B} — Creature — Horror 2/3
> Lifelink
> Whenever this creature attacks, you may draw cards equal to its power. If you do, discard that many cards.

**P147d** — for `discard` the engine would bring:
**Rix Maadi Reveler** {1}{R} — Creature — Human Shaman 2/2
> Spectacle {2}{B}{R} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
> When this creature enters, discard a card, then draw a card. If this creature's spectacle cost was paid, instead discard your hand, then draw three cards.

---

### C148
**Tainted Observer** {1}{G}{U} — Creature — Phyrexian Bird 2/3
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `poison`, `tokens`

**P148a** — for `counters` the engine would bring:
**Forcemage Advocate** {1}{G} — Creature — Centaur Shaman 2/1
> {T}: Return target card from an opponent's graveyard to their hand. Put a +1/+1 counter on target creature.

**P148b** — for `counters` the engine would bring:
**Saiba Cryptomancer** {1}{U} — Creature — Moonfolk Ninja 0/1
> Flash
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Hexproof

**P148c** — for `poison` the engine would bring:
**Mox Poison** {0} — Artifact
> {T}: Add one mana of any color. You get two poison counters.

**P148d** — for `poison` the engine would bring:
**Tel-Jilad Fallen** {2}{G}{G} — Creature — Phyrexian Elf Warrior 3/1
> Protection from artifacts
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

---

### C149
**Kolaghan Forerunners** {2}{R} — Creature — Human Berserker */3
> Trample
> Kolaghan Forerunners's power is equal to the number of creatures you control.
> Dash {2}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

The engine says it looks for: `tokens`

**P149a** — for `tokens` the engine would bring:
**Elder Auntie** {2}{R} — Creature — Goblin Warlock 2/2
> When this creature enters, create a 1/1 black and red Goblin creature token.

**P149b** — for `tokens` the engine would bring:
**Broodmate Dragon** {3}{B}{R}{G} — Creature — Dragon 4/4
> Flying
> When this creature enters, create a 4/4 red Dragon creature token with flying.

---

### C150
**Piety Charm** {W} — Instant
> Choose one —
> • Destroy target Aura attached to a creature.
> • Target Soldier creature gets +2/+2 until end of turn.
> • Creatures you control gain vigilance until end of turn.

The engine says it looks for: `tribe-soldier`

**P150a** — for `tribe-soldier` the engine would bring:
**Brightblade Stoat** {1}{W} — Creature — Weasel Soldier 2/2
> First strike, lifelink

**P150b** — for `tribe-soldier` the engine would bring:
**Cho-Arrim Legate** {2}{W} — Creature — Human Soldier 1/2
> If an opponent controls a Swamp and you control a Plains, you may cast this spell without paying its mana cost.
> Protection from black

---

### C151
**The Thirteenth Doctor** {1}{G}{U} — Legendary Creature — Time Lord Doctor 2/2
> Paradox — Whenever you cast a spell from anywhere other than your hand, put a +1/+1 counter on target creature.
> Team TARDIS — At the beginning of your end step, untap each creature you control with a counter on it.

The engine says it looks for: `adventure`, `cast-from-exile`, `counters`, `graveyard-ability`

**P151a** — for `cast-from-exile` the engine would bring:
**Sinister Cryologist** {2}{U} — Creature — Jellyfish Wizard 2/3
> When this creature enters, target creature an opponent controls gets -3/-0 until end of turn.
> Warp {U} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

**P151b** — for `cast-from-exile` the engine would bring:
**Meria, Scholar of Antiquity** {1}{R}{G} — Legendary Creature — Elf Artificer 3/3
> Tap an untapped nontoken artifact you control: Add {G}.
> Tap two untapped nontoken artifacts you control: Exile the top card of your library. You may play it this turn.

**P151c** — for `adventure` the engine would bring:
**Frolicking Familiar // Blow Off Steam** {2}{U} // {R} — Creature — Otter Wizard // Instant — Adventure 2/2
> Flying
> Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. // Blow Off Steam deals 1 damage to any target. (Then exile this card. You may cast the creature later from exile.)

**P151d** — for `adventure` the engine would bring:
**Beluna's Gatekeeper // Entry Denied** {5}{U} // {1}{U} — Creature — Giant Soldier // Sorcery — Adventure 6/5
>  // Return target creature you don't control with mana value 3 or less to its owner's hand. (Then exile this card. You may cast the creature later from exile.)

---

### C152
**Consuming Blob** {3}{G}{G} — Creature — Ooze */*+1
> Consuming Blob's power is equal to the number of card types among cards in your graveyard and its toughness is equal to that number plus 1.
> At the beginning of your end step, create a green Ooze creature token with "This token's power is equal to the number of card types among cards in your graveyard and its toughness is equal to that number plus 1."

The engine says it looks for: `graveyard`, `mill`, `discard`

**P152a** — for `graveyard` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P152b** — for `graveyard` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P152c** — for `mill` the engine would bring:
**Icetill Explorer** {2}{G}{G} — Creature — Insect Scout 2/4
> You may play an additional land on each of your turns.
> You may play lands from your graveyard.
> Landfall — Whenever a land you control enters, mill a card.

**P152d** — for `mill` the engine would bring:
**Moldgraf Millipede** {4}{G} — Creature — Insect Horror 2/2
> When this creature enters, mill three cards, then put a +1/+1 counter on this creature for each creature card in your graveyard. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C153
**Tazri, Stalwart Survivor** {2}{W} — Legendary Creature — Human Warrior 3/3
> Each creature you control has "{T}: Add one mana of any of this creature's colors. Spend this mana only to activate an ability of a creature. Activate only if this creature has another activated ability."
> {W}{U}{B}{R}{G}, {T}: Mill five cards. Put all creature cards with activated abilities that aren't mana abilities from among the milled cards into your hand.

The engine says it looks for: `activated-ability`

**P153a** — for `activated-ability` the engine would bring:
**Jousting Dummy** {2} — Artifact Creature — Scarecrow Knight 2/1
> {3}: This creature gets +1/+0 until end of turn.

**P153b** — for `activated-ability` the engine would bring:
**Crowd of True Believers** {W} — Creature — Human Citizen 1/2
> {T}: Target creature you control that's attacking alone gets +1/+0 until end of turn. You gain 1 life.

---

### C154
**Vorel of the Hull Clade** {1}{G}{U} — Legendary Creature — Human Merfolk 1/4
> {G}{U}, {T}: Double the number of each kind of counter on target artifact, creature, or land.

The engine says it looks for: `counters`

**P154a** — for `counters` the engine would bring:
**Workshop Elders** {6}{U} — Creature — Human Artificer 4/4
> Artifact creatures you control have flying.
> At the beginning of combat on your turn, you may have target noncreature artifact you control become a 0/0 artifact creature. If you do, put four +1/+1 counters on it.

**P154b** — for `counters` the engine would bring:
**Scuttlegator** {4}{G/U}{G/U} — Creature — Crab Turtle Crocodile 6/6
> Defender
> {6}{G/U}{G/U}: Adapt 3. (If this creature has no +1/+1 counters on it, put three +1/+1 counters on it.)
> As long as this creature has a +1/+1 counter on it, it can attack as though it didn't have defender.

---

### C155
**Blizzard Strix** {4}{U} — Snow Creature — Bird 3/2
> Flash
> Flying
> When this creature enters, if you control another snow permanent, exile target permanent other than this creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `snow`, `has:permanent+snow`, `etb`

**P155a** — for `snow` the engine would bring:
**Arcum's Astrolabe** {S} — Snow Artifact
> ({S} can be paid with one mana from a snow source.)
> When this artifact enters, draw a card.
> {1}, {T}: Add one mana of any color.

**P155b** — for `snow` the engine would bring:
**Avalanche Caller** {1}{U} — Snow Creature — Human Wizard 1/3
> {2}: Target snow land you control becomes a 4/4 Elemental creature with hexproof and haste until end of turn. It's still a land. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

**P155c** — for `has:permanent+snow` the engine would bring:
**Frostpeak Yeti** {3}{U} — Snow Creature — Yeti 3/3
> {1}{S}: This creature can't be blocked this turn. ({S} can be paid with one mana from a snow source.)

**P155d** — for `has:permanent+snow` the engine would bring:
**Adarkar Windform** {4}{U} — Snow Creature — Illusion 3/3
> Flying
> {1}{S}: Target creature loses flying until end of turn. ({S} can be paid with one mana from a snow source.)

---

### C156
**Catapult Fodder // Catapult Captain** {2}{B} — Creature — Zombie // Creature — Zombie 1/5
> At the beginning of combat on your turn, if you control three or more creatures that each have toughness greater than their power, transform this creature. // {2}{B}, {T}, Sacrifice another creature: Target opponent loses life equal to the sacrificed creature's toughness.

The engine says it looks for: `high-toughness`, `death-trigger`, `tokens`

**P156a** — for `high-toughness` the engine would bring:
**Gibbering Barricade** {2}{B} — Creature — Nightmare Wall 2/4
> Defender
> {2}{B}, Sacrifice a creature: You gain 1 life and draw a card.

**P156b** — for `high-toughness` the engine would bring:
**Diregraf Horde** {4}{B} — Creature — Zombie 3/4
> When this creature enters, create two 2/2 black Zombie creature tokens with decayed. When you do, exile up to two target cards from graveyards. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

**P156c** — for `death-trigger` the engine would bring:
**Noxious Dragon** {4}{B}{B} — Creature — Dragon 4/4
> Flying
> When this creature dies, you may destroy target creature with mana value 3 or less.

**P156d** — for `death-trigger` the engine would bring:
**Runed Servitor** {2} — Artifact Creature — Construct 2/2
> When this creature dies, each player draws a card.

---

### C157
**Kumena, Tyrant of Orazca** {1}{G}{U} — Legendary Creature — Merfolk Shaman 2/4
> Tap another untapped Merfolk you control: Kumena can't be blocked this turn.
> Tap three untapped Merfolk you control: Draw a card.
> Tap five untapped Merfolk you control: Put a +1/+1 counter on each Merfolk you control.

The engine says it looks for: `tribe-merfolk`

**P157a** — for `tribe-merfolk` the engine would bring:
**Waker of the Wilds** {2}{G}{G} — Creature — Merfolk Shaman 3/3
> {X}{G}{G}: Put X +1/+1 counters on target land you control. That land becomes a 0/0 Elemental creature with haste. It's still a land.

**P157b** — for `tribe-merfolk` the engine would bring:
**Swimmer in Nightmares** {2}{U} — Creature — Nightmare Merfolk 1/4
> This creature gets +3/+0 as long as there are ten or more cards in a single graveyard.
> This creature can't be blocked as long as you control an Ashiok planeswalker.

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

**P159a** — for `fliers` the engine would bring:
**Voyager Drake** {3}{U} — Creature — Drake 3/3
> Multikicker {U} (You may pay an additional {U} any number of times as you cast this spell.)
> Flying
> When this creature enters, up to X target creatures gain flying until end of turn, where X is the number of times this creature was kicked.

**P159b** — for `fliers` the engine would bring:
**Cloudsculpt Technician** {2}{U} — Creature — Jellyfish Artificer 1/4
> Flying
> As long as you control an artifact, this creature gets +1/+0.

**P159c** — for `evasion-granting` the engine would bring:
**Senator Peacock** {3}{U}{U} — Legendary Creature — Human Advisor 3/4
> Artifacts you control are Clues in addition to their other types and have "{2}, Sacrifice this artifact: Draw a card."
> Whenever you sacrifice a Clue, target creature can't be blocked this turn.

**P159d** — for `evasion-granting` the engine would bring:
**Krang, Utrom Warlord** {9} — Legendary Artifact Creature — Utrom Robot 9/9
> Flying, trample, indestructible, haste
> Other artifact creatures you control have flying, trample, indestructible, and haste.

---

### C160
**Flavor Disaster** {4}{G} — Enchantment Creature — Elemental Pirate 4/3
> Reach
> When Flavor Disaster enters the battlefield or when it's turned face up, target creature gets +X/+X until end of turn, where X is Flavor Disaster's power.
> Negamorph {1}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its negamorph cost and put a -1/-1 counter on it.)

The engine says it looks for: `morph`

**P160a** — for `morph` the engine would bring:
**Witness of the Ages** {6} — Artifact Creature — Golem 4/4
> Morph {5} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P160b** — for `morph` the engine would bring:
**Yedora, Grave Gardener** {4}{G} — Legendary Creature — Treefolk Druid 5/5
> Whenever another nontoken creature you control dies, you may return it to the battlefield face down under its owner's control. It's a Forest land. (It has no other types or abilities.)

---

### C161
**Gollum, Patient Plotter** {1}{B} — Legendary Creature — Halfling Horror 3/1
> When Gollum leaves the battlefield, the Ring tempts you.
> {B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

The engine says it looks for: `death-trigger`, `discard`, `mill`, `tokens`, `ring`

**P161a** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P161b** — for `mill` the engine would bring:
**Rot Farm Skeleton** {2}{B}{G} — Creature — Plant Skeleton 4/1
> This creature can't block.
> {2}{B}{G}, Mill four cards: Return this card from your graveyard to the battlefield. Activate only as a sorcery.

**P161c** — for `discard` the engine would bring:
**Grixis Battlemage** {2}{B} — Creature — Human Wizard 2/2
> {U}, {T}: Draw a card, then discard a card.
> {R}, {T}: Target creature can't block this turn.

**P161d** — for `discard` the engine would bring:
**Enemy of Enlightenment** {5}{B} — Enchantment Creature — Demon 5/5
> Flying
> This creature gets -1/-1 for each card in your opponents' hands.
> At the beginning of your upkeep, each player discards a card.

---

### C162
**Woodland Liege** {2}{G} — Creature — Elf Druid Noble 2/2
> Whenever a Beast you control enters, draw a card.

The engine says it looks for: `tribe-beast`

**P162a** — for `tribe-beast` the engine would bring:
**Clockwork Vorrac** {5} — Artifact Creature — Boar Beast 0/0
> Trample
> This creature enters with four +1/+1 counters on it.
> Whenever this creature attacks or blocks, remove a +1/+1 counter from it at end of combat.
> {T}: Put a +1/+1 counter on this creature.

**P162b** — for `tribe-beast` the engine would bring:
**Axebane Beast** {3}{G} — Creature — Beast 3/4
> 

---

### C163
**Rhox Faithmender** {3}{W} — Creature — Rhino Monk 1/5
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> If you would gain life, you gain twice that much life instead.

The engine says it looks for: `lifegain`

**P163a** — for `lifegain` the engine would bring:
**Shuttle Ace** {4}{W} — Creature — Kelpien Pilot 4/4
> During your turn, this creature has flying.
> Whenever this creature becomes tapped, you gain 2 life.

**P163b** — for `lifegain` the engine would bring:
**Campaign of Vengeance** {3}{W}{B} — Enchantment
> Whenever a creature you control attacks, defending player loses 1 life and you gain 1 life.

---

### C164
**Astor, Bearer of Blades** {2}{R}{W} — Legendary Creature — Human Warrior 4/4
> When Astor enters, look at the top seven cards of your library. You may reveal an Equipment or Vehicle card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Equipment you control have equip {1}.
> Vehicles you control have crew 1.

The engine says it looks for: `equipment`, `vehicles`

**P164a** — for `equipment` the engine would bring:
**Glimmerlight** {2} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Glimmer enchantment creature token.
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P164b** — for `equipment` the engine would bring:
**Prying Blade** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P164c** — for `vehicles` the engine would bring:
**Aerial Surveyor** {2}{W} — Artifact — Vehicle 3/4
> Flying
> Whenever this Vehicle attacks, if defending player controls more lands than you, search your library for a basic Plains card, put it onto the battlefield tapped, then shuffle.
> Crew 2

**P164d** — for `vehicles` the engine would bring:
**Honeymoon Hearse** {2}{R} — Artifact — Vehicle 5/5
> Trample
> Tap two untapped creatures you control: This Vehicle becomes an artifact creature until end of turn.

---

### C165
**Battle Cry Goblin** {1}{R} — Creature — Goblin 2/2
> {1}{R}: Goblins you control get +1/+0 and gain haste until end of turn.
> Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, create a 1/1 red Goblin creature token that's tapped and attacking.

The engine says it looks for: `tribe-goblin`, `buff`

**P165a** — for `buff` the engine would bring:
**Spearpoint Oread** {2}{R} — Enchantment Creature — Nymph 2/2
> Bestow {5}{R} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> First strike
> Enchanted creature gets +2/+2 and has first strike.

**P165b** — for `buff` the engine would bring:
**Spider-Suit** {1} — Artifact — Equipment
> Equipped creature gets +2/+2 and is a Spider Hero in addition to its other types.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P165c** — for `tribe-goblin` the engine would bring:
**Torch Slinger** {2}{R} — Creature — Goblin Shaman 2/2
> Kicker {1}{R} (You may pay an additional {1}{R} as you cast this spell.)
> When this creature enters, if it was kicked, it deals 2 damage to target creature.

**P165d** — for `tribe-goblin` the engine would bring:
**Goblin Bangchuckers** {2}{R}{R} — Creature — Goblin Warrior 2/2
> {T}: Flip a coin. If you win the flip, this creature deals 2 damage to any target. If you lose the flip, this creature deals 2 damage to itself.

---

### C166
**Supplant Form** {4}{U}{U} — Instant
> Return target creature to its owner's hand. You create a token that's a copy of that creature.

The engine says it looks for: `etb`

**P166a** — for `etb` the engine would bring:
**Shipwreck Moray** {3}{U} — Creature — Fish 0/5
> When this creature enters, you get {E}{E}{E}{E} (four energy counters).
> Pay {E}: This creature gets +2/-2 until end of turn.

**P166b** — for `etb` the engine would bring:
**Ugin's Construct** {4} — Artifact Creature — Construct 4/5
> When this creature enters, sacrifice a permanent that's one or more colors.

---

### C167
**Crowded Crypt** {2}{B} — Artifact
> {T}: Add {B}.
> Whenever a creature you control dies, put a corpse counter on this artifact.
> {4}{B}{B}, {T}, Sacrifice this artifact: Create a 2/2 black Zombie creature token with decayed for each corpse counter on this artifact. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

The engine says it looks for: `sac-outlet`, `tokens`

**P167a** — for `sac-outlet` the engine would bring:
**Call for Blood** {4}{B} — Instant — Arcane
> As an additional cost to cast this spell, sacrifice a creature.
> Target creature gets -X/-X until end of turn, where X is the sacrificed creature's power.

**P167b** — for `sac-outlet` the engine would bring:
**Popular Egotist** {2}{B} — Creature — Human Rogue 3/2
> {1}{B}, Sacrifice another creature or enchantment: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)
> Whenever you sacrifice a permanent, target opponent loses 1 life and you gain 1 life.

**P167c** — for `tokens` the engine would bring:
**Rage into the Valley** {2}{B} — Sorcery
> You draw a card and lose 1 life.
> Amass Goblins 2. (Put two +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

**P167d** — for `tokens` the engine would bring:
**Dino DNA** {1} — Artifact
> Imprint — {1}, {T}: Exile target creature card from a graveyard. Activate only as a sorcery.
> {6}: Create a token that's a copy of target creature card exiled with this artifact, except it's a 6/6 green Dinosaur creature with trample. Activate only as a sorcery.

---

### C168
**Dream Spoilers** {3}{B} — Creature — Faerie Warlock 2/2
> Flying
> Whenever you cast a spell during an opponent's turn, up to one target creature an opponent controls gets -1/-1 until end of turn.

The engine says it looks for: `flash`

**P168a** — for `flash` the engine would bring:
**Fire Covenant** {1}{B}{R} — Instant
> As an additional cost to cast this spell, pay X life.
> Fire Covenant deals X damage divided as you choose among any number of target creatures.

**P168b** — for `flash` the engine would bring:
**Vile Rebirth** {B} — Instant
> Exile target creature card from a graveyard. Create a 2/2 black Zombie creature token.

---

### C169
**Keeper of Secrets** {5}{R} — Creature — Demon 6/4
> First strike, haste
> Symphony of Pain — Whenever you cast a spell from anywhere other than your hand, this creature deals damage equal to that spell's mana value to target opponent.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P169a** — for `graveyard-ability` the engine would bring:
**Asgardian Inspiration** {R} — Sorcery
> Exile the top card of your library. You may play it this turn.
> Whenever a source you control deals noncombat damage to an opponent, you may pay {2}. If you do, return this card from your graveyard to your hand.

**P169b** — for `graveyard-ability` the engine would bring:
**Jund 'Em Out** {B}{R}{G} — Sorcery
> Retrace (Sorry, no room for reminder text.)
> Choose one at random. Create a copy of the chosen card. You may cast the copy without paying its mana cost.
> • Abrupt Decay
> • Blightning
> • Bloodbraid Elf
> • Lightning Bolt
> • Liliana of the Veil
> • Tarmogoyf

**P169c** — for `cast-from-exile` the engine would bring:
**Hex Magic** {2}{R} — Sorcery — Arcane
> Exile all the cards from your hand, then draw that many cards. Until the end of your next turn, you may play cards exiled this way.

**P169d** — for `cast-from-exile` the engine would bring:
**Act on Impulse** {2}{R} — Sorcery
> Exile the top three cards of your library. Until end of turn, you may play those cards. (If you cast a spell this way, you still pay its costs. You can play a land this way only if you have an available land play remaining.)

---

### C170
**Avacynian Missionaries // Lunarch Inquisitors** {3}{W} — Creature — Human Cleric // Creature — Human Cleric 3/3
> At the beginning of your end step, if this creature is equipped, transform it. // When this creature transforms into Lunarch Inquisitors, you may exile another target creature until this creature leaves the battlefield.

The engine says it looks for: `equipment`

**P170a** — for `equipment` the engine would bring:
**Veteran's Sidearm** {2} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P170b** — for `equipment` the engine would bring:
**Ogre's Cleaver** {2} — Artifact — Equipment
> Equipped creature gets +5/+0.
> Equip {5}
