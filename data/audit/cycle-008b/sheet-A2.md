# Pairing audit cycle-008b, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-008b/A2.txt.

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

### C071
**Twinscroll Shaman** {2}{R} — Creature — Dwarf Shaman 1/2
> Double strike

The engine says it looks for: `equipment`

**P071a** — for `equipment` the engine would bring:
**Witches' Eye** {1} — Artifact — Equipment
> Equipped creature has "{1}, {T}: Scry 1." (To scry 1, look at the top card of your library, then you may put that card on the bottom.)
> Equip {1}

**P071b** — for `equipment` the engine would bring:
**Aeronaut's Wings** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C072
**Leo's Guidance** {2}{W} — Instant
> Put a +1/+1 counter on each of up to three target creatures. Untap them.

The engine says it looks for: `tap-ability`

**P072a** — for `tap-ability` the engine would bring:
**Femeref Healer** {1}{W} — Creature — Human Cleric 1/1
> {T}: Prevent the next 1 damage that would be dealt to any target this turn.

**P072b** — for `tap-ability` the engine would bring:
**Prehistoric Pet** {W} — Creature — Dinosaur Ninja 1/2
> This creature can't be blocked by creatures with greater power.
> {1}{W}, {T}: Return another target creature you control to its owner's hand. Activate only during your turn.

---

### C073
**Ogre Battlecaster** {2}{R} — Creature — Ogre Shaman 3/3
> First strike
> Whenever this creature attacks, you may cast target instant or sorcery card from your graveyard by paying {R}{R} in addition to its other costs. If that spell would be put into a graveyard, exile it instead. When you cast that spell, this creature gets +X/+0 until end of turn, where X is that spell's mana value.

The engine says it looks for: `graveyard`, `spells`, `mill`, `discard`

**P073a** — for `mill` the engine would bring:
**Random Encounter** {4}{R}{R} — Sorcery
> Shuffle your library, then mill four cards. Put each creature card milled this way onto the battlefield. They gain haste. At the beginning of the next end step, return those creatures to their owner's hand.
> Flashback {6}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P073b** — for `mill` the engine would bring:
**Ark of Hunger** {2}{R}{W} — Artifact
> Whenever one or more cards leave your graveyard, this artifact deals 1 damage to each opponent and you gain 1 life.
> {T}: Mill a card. You may play that card this turn.

**P073c** — for `graveyard` the engine would bring:
**Grab the Prize** {1}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards. If the discarded card wasn't a land card, Grab the Prize deals 2 damage to each opponent.

**P073d** — for `graveyard` the engine would bring:
**Cybernetic Specialist** {2} — Artifact Creature — Human Scientist 2/1
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {1}, {T}: Put target card from your graveyard on the bottom of your library.

---

### C074
**Brought Back** {W}{W} — Instant
> Choose up to two target permanent cards in your graveyard that were put there from the battlefield this turn. Return them to the battlefield tapped.

The engine says it looks for: `graveyard`, `sacrifice`, `etb`, `sac-outlet`

**P074a** — for `sac-outlet` the engine would bring:
**Reaper of Flight Moonsilver** {3}{W}{W} — Creature — Angel 3/3
> Flying
> Delirium — Sacrifice another creature: This creature gets +2/+1 until end of turn. Activate only if there are four or more card types among cards in your graveyard.

**P074b** — for `sac-outlet` the engine would bring:
**Teysa, Orzhov Scion** {1}{W}{B} — Legendary Creature — Human Advisor 2/3
> Sacrifice three white creatures: Exile target creature.
> Whenever another black creature you control dies, create a 1/1 white Spirit creature token with flying.

**P074c** — for `etb` the engine would bring:
**Kemba's Skyguard** {1}{W}{W} — Creature — Cat Knight 2/2
> Flying
> When this creature enters, you gain 2 life.

**P074d** — for `etb` the engine would bring:
**Farsight Adept** {2}{W} — Creature — Kor Wizard 3/3
> When this creature enters, you and target opponent each draw a card.

---

### C075
**Red XIII, Proud Warrior** {1}{R}{G} — Legendary Creature — Beast Warrior 3/3
> Vigilance, trample
> Other modified creatures you control have vigilance and trample. (Equipment, Auras you control, and counters are modifications.)
> Cosmo Memory — When Red XIII enters, return target Aura or Equipment card from your graveyard to your hand.

The engine says it looks for: `equipment`, `counters`, `auras`

**P075a** — for `equipment` the engine would bring:
**Ace's Baseball Bat** {2} — Legendary Artifact — Equipment
> Equipped creature gets +3/+0.
> As long as equipped creature is attacking, it has first strike and must be blocked by a Dalek if able.
> Equip legendary creature {1}
> Equip {3}

**P075b** — for `equipment` the engine would bring:
**Stitcher's Graft** {1} — Artifact — Equipment
> Equipped creature gets +3/+3.
> Whenever equipped creature attacks, it doesn't untap during its controller's next untap step.
> Whenever this Equipment becomes unattached from a permanent, sacrifice that permanent.
> Equip {2}

**P075c** — for `counters` the engine would bring:
**Chaotic Goo** {2}{R}{R} — Creature — Ooze 0/0
> This creature enters with three +1/+1 counters on it.
> At the beginning of your upkeep, you may flip a coin. If you win the flip, put a +1/+1 counter on this creature. If you lose the flip, remove a +1/+1 counter from this creature.

**P075d** — for `counters` the engine would bring:
**Stormcrag Elemental** {5}{R} — Creature — Elemental 5/5
> Trample
> Megamorph {4}{R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

---

### C076
**Displacer Beast** {2}{U} — Creature — Cat Beast 3/2
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Displacement — {3}{U}: Return this creature to its owner's hand.

The engine says it looks for: `venture`

**P076a** — for `venture` the engine would bring:
**Fly** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying and "Whenever this creature deals combat damage to a player, venture into the dungeon." (Enter the first room or advance to the next room.)

**P076b** — for `venture` the engine would bring:
**Secret Door** {U} — Artifact Creature — Wall 0/4
> Defender
> {4}{U}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

---

### C077
**Purple Dragon Punks** {1}{R} — Creature — Human Rogue 2/2
> {T}: Add {R}. Spend this mana only to cast an artifact spell or to activate an ability.

The engine says it looks for: `artifacts`, `activated-ability`

**P077a** — for `activated-ability` the engine would bring:
**Wall of Lava** {1}{R}{R} — Creature — Wall 1/3
> Defender (This creature can't attack.)
> {R}: This creature gets +1/+1 until end of turn.

**P077b** — for `activated-ability` the engine would bring:
**Orcish Vandal** {1}{R} — Creature — Orc Warrior 1/1
> {T}, Sacrifice an artifact: This creature deals 2 damage to any target.

**P077c** — for `artifacts` the engine would bring:
**Guild Globe** {2} — Artifact
> When this artifact enters, draw a card.
> {2}, {T}, Sacrifice this artifact: Add two mana of different colors.

**P077d** — for `artifacts` the engine would bring:
**K'Vort-Class Raider** {4} — Artifact — Spacecraft 5/3
> During your turn, this Spacecraft and creatures you control have hexproof.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.)
> 4+ | Flying, menace, haste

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
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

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

**P080a** — for `tribe-warrior` the engine would bring:
**Dauntless Dourbark** {3}{G} — Creature — Treefolk Warrior */*
> Dauntless Dourbark's power and toughness are each equal to the number of Forests you control plus the number of Treefolk you control.
> This creature has trample as long as you control another Treefolk.

**P080b** — for `tribe-warrior` the engine would bring:
**Kashi-Tribe Warriors** {3}{G}{G} — Creature — Snake Warrior 2/4
> Whenever this creature deals combat damage to a creature, tap that creature and it doesn't untap during its controller's next untap step.

**P080c** — for `counters` the engine would bring:
**Energizer** {4} — Artifact Creature — Juggernaut 2/2
> {2}, {T}: Put a +1/+1 counter on this creature.

**P080d** — for `counters` the engine would bring:
**Metallic Mimic** {2} — Artifact Creature — Shapeshifter 2/1
> As this creature enters, choose a creature type.
> This creature is the chosen type in addition to its other types.
> Each other creature you control of the chosen type enters with an additional +1/+1 counter on it.

---

### C081
**Phyrexian Seedling** {2}{G} — Creature — Phyrexian Plant 0/0
> Phyrexian Seedling enters the battlefield with a +1/+1 counter on it.
> Proliferatelink (Damage dealt by this creature also causes you to proliferate that many times. You proliferate before checking for lethal damage on creatures.)

The engine says it looks for: `counters`

**P081a** — for `counters` the engine would bring:
**Sigardian Paladin** {2}{G}{W} — Creature — Human Knight 4/4
> As long as you've put one or more +1/+1 counters on a creature this turn, this creature has trample and lifelink.
> {1}{G}{W}: Target creature you control with a +1/+1 counter on it gains trample and lifelink until end of turn.

**P081b** — for `counters` the engine would bring:
**Meltstrider Eulogist** {2}{G} — Creature — Insect Soldier 3/3
> Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

---

### C082
**Indulgent Aristocrat** {B} — Creature — Vampire Noble 1/1
> Lifelink
> {2}, Sacrifice a creature: Put a +1/+1 counter on each Vampire you control.

The engine says it looks for: `tribe-vampire`, `death-trigger`, `tokens`

**P082a** — for `death-trigger` the engine would bring:
**Enduring Tenacity** {2}{B}{B} — Enchantment Creature — Snake Glimmer 4/3
> Whenever you gain life, target opponent loses that much life.
> When Enduring Tenacity dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

**P082b** — for `death-trigger` the engine would bring:
**Butcher Ghoul** {1}{B} — Creature — Zombie 1/1
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P082c** — for `tokens` the engine would bring:
**Promise of Aclazotz // Foul Rebirth** {1}{B} // {2}{B} — Enchantment // Sorcery — Adventure
> At the beginning of your end step, you may sacrifice a non-Demon creature. If you do, populate. (Create a token that's a copy of a creature token you control.) // Sacrifice a non-Demon creature. If you do, create a 4/3 white and black Vampire Demon creature token with flying.

**P082d** — for `tokens` the engine would bring:
**Sauron, the Necromancer** {3}{B}{B} — Legendary Creature — Avatar Horror 4/4
> Menace
> Whenever Sauron attacks, exile target creature card from your graveyard. Create a tapped and attacking token that's a copy of that card, except it's a 3/3 black Wraith with menace. At the beginning of the next end step, exile that token unless Sauron is your Ring-bearer.

---

### C083
**Oketra the True** {3}{W} — Legendary Creature — God 3/6
> Double strike, indestructible
> Oketra can't attack or block unless you control at least three other creatures.
> {3}{W}: Create a 1/1 white Warrior creature token with vigilance.

The engine says it looks for: `tokens`

**P083a** — for `tokens` the engine would bring:
**Master's Guide-Mural // Master's Manufactory** {3}{W}{U} — Artifact // Artifact
> When this artifact enters, create a 4/4 white and blue Golem artifact creature token.
> Craft with artifact {4}{W}{W}{U} ({4}{W}{W}{U}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // {T}: Create a 4/4 white and blue Golem artifact creature token. Activate only if this artifact or another artifact entered the battlefield under your control this turn.

**P083b** — for `tokens` the engine would bring:
**Ulamog's Dreadsire** {10} — Creature — Eldrazi 10/10
> Vigilance
> Ward—Sacrifice a permanent with mana value 1 or greater.
> {T}: Create a 10/10 colorless Eldrazi creature token.

---

### C084
**Pyroconvergence** {4}{R} — Enchantment
> Whenever you cast a multicolored spell, this enchantment deals 2 damage to any target.

The engine says it looks for: `gold`

**P084a** — for `gold` the engine would bring:
**Commander William Riker** {1}{R}{W} — Legendary Creature — Human Officer 3/3
> Vigilance, haste
> {1}, {T}: You and target opponent each draw two cards.

**P084b** — for `gold` the engine would bring:
**Lucius the Eternal** {3}{B}{R} — Legendary Creature — Astartes Warrior 5/3
> Haste
> Armour of Shrieking Souls — When Lucius the Eternal dies, exile it and choose target creature an opponent controls. When that creature leaves the battlefield, return this card from exile to the battlefield under its owner's control.

---

### C085
**Solstice Zealot** {2}{W} — Creature — Rhino Cleric 2/3
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Tap target creature.

The engine says it looks for: `energy`

**P085a** — for `energy` the engine would bring:
**Riddle Gate Gargoyle** {W}{U} — Artifact Creature — Gargoyle 2/2
> Flying
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Whenever you attack, you may pay {E}{E}. When you do, target creature you control gains lifelink until end of turn.

**P085b** — for `energy` the engine would bring:
**Behemoth of Vault 0** {6} — Artifact Creature — Robot 6/6
> Trample
> When this creature enters, you get {E}{E}{E}{E} (four energy counters).
> When this creature dies, you may pay an amount of {E} equal to target nonland permanent's mana value. When you do, destroy that permanent.

---

### C086
**Prismatic Strands** {2}{W} — Instant
> Prevent all damage that sources of the color of your choice would deal this turn.
> Flashback—Tap an untapped white creature you control. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`, `has:creature+white`

**P086a** — for `has:creature+white` the engine would bring:
**Dusk Legion Duelist** {1}{W} — Creature — Vampire Soldier 2/2
> Vigilance
> Whenever one or more +1/+1 counters are put on this creature, draw a card. This ability triggers only once each turn.

**P086b** — for `has:creature+white` the engine would bring:
**Gary Clone** {1}{W} — Creature — Human Citizen 1/3
> Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
> Whenever this creature attacks, each creature you control named Gary Clone gets +1/+0 until end of turn.

**P086c** — for `mill` the engine would bring:
**Death's Oasis** {W}{B}{G} — Enchantment
> Whenever a nontoken creature you control dies, mill two cards. Then return a creature card with lesser mana value than the creature that died from your graveyard to your hand.
> {1}, Sacrifice this enchantment: You gain life equal to the greatest mana value among creatures you control.

**P086d** — for `mill` the engine would bring:
**Leyline Dowser** {2} — Artifact
> {1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
> Tap an untapped legendary creature you control: Untap this artifact.

---

### C087
**Hotshot Mechanic** {W} — Artifact Creature — Fox Pilot 2/1
> This creature crews Vehicles as though its power were 2 greater.

The engine says it looks for: `vehicles`

**P087a** — for `vehicles` the engine would bring:
**Salvation Engine** {4}{W} — Artifact — Vehicle 6/10
> Other artifact creatures you control get +2/+2.
> Whenever this Vehicle attacks, return up to one target artifact card from your graveyard to the battlefield.
> Crew 6

**P087b** — for `vehicles` the engine would bring:
**Bomat Bazaar Barge** {4} — Artifact — Vehicle 5/5
> When this Vehicle enters, draw a card.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C088
**Suq'Ata Assassin** {1}{B}{B} — Creature — Human Assassin 1/1
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Whenever this creature attacks and isn't blocked, defending player gets a poison counter. (A player with ten or more poison counters loses the game.)

The engine says it looks for: `poison`

**P088a** — for `poison` the engine would bring:
**Bilious Skulldweller** {B} — Creature — Phyrexian Insect 1/1
> Deathtouch
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)

**P088b** — for `poison` the engine would bring:
**Nimraiser Paladin** {4}{B} — Creature — Phyrexian Knight 4/4
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
> When this creature enters, return target creature card with mana value 3 or less from your graveyard to your hand.

---

### C089
**Resourceful Defense** {2}{W} — Enchantment
> Whenever a permanent you control leaves the battlefield, if it had counters on it, put those counters on target permanent you control.
> {4}{W}: Move any number of counters from target permanent you control onto a second target permanent you control.

The engine says it looks for: `counters`

**P089a** — for `counters` the engine would bring:
**Emblazoned Golem** {2} — Artifact Creature — Golem 1/2
> Kicker {X} (You may pay an additional {X} as you cast this spell.)
> Spend only colored mana on X. No more than one mana of each color may be spent this way.
> If this creature was kicked, it enters with X +1/+1 counters on it.

**P089b** — for `counters` the engine would bring:
**Silverflame Ritual** {3}{W} — Sorcery
> Put a +1/+1 counter on each creature you control.
> Adamant — If at least three white mana was spent to cast this spell, creatures you control gain vigilance until end of turn.

---

### C090
**Ancestral Statue** {4} — Artifact Creature — Golem 3/4
> When this creature enters, return a nonland permanent you control to its owner's hand.

The engine says it looks for: `etb`

**P090a** — for `etb` the engine would bring:
**Thundercloud Shaman** {3}{R}{R} — Creature — Giant Shaman 4/4
> When this creature enters, it deals damage equal to the number of Giants you control to each non-Giant creature.

**P090b** — for `etb` the engine would bring:
**Reclusive Artificer** {2}{U}{R} — Creature — Human Artificer 2/3
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> When this creature enters, you may have it deal damage to target creature equal to the number of artifacts you control.

---

### C091
**Agatha of the Vile Cauldron** {R}{G} — Legendary Creature — Human Warlock 1/1
> Activated abilities of creatures you control cost {X} less to activate, where X is Agatha's power. This effect can't reduce the mana in that cost to less than one mana.
> {4}{R}{G}: Other creatures you control get +1/+1 and gain trample and haste until end of turn.

The engine says it looks for: `activated-ability`

**P091a** — for `activated-ability` the engine would bring:
**Deepwood Denizen** {2}{G} — Creature — Elf Warrior 3/2
> Vigilance (Attacking doesn't cause this creature to tap.)
> {5}{G}, {T}: Draw a card. This ability costs {1} less to activate for each +1/+1 counter on creatures you control.

**P091b** — for `activated-ability` the engine would bring:
**Red Herring** {1}{R} — Artifact Creature — Clue Fish 2/2
> Haste
> This creature attacks each combat if able.
> {2}, Sacrifice this creature: Draw a card.

---

### C092
**Snapping Creeper** {2}{G} — Creature — Plant 2/3
> Landfall — Whenever a land you control enters, this creature gains vigilance until end of turn.

The engine says it looks for: `landfall`

**P092a** — for `landfall` the engine would bring:
**Slimefoot's Survey** {4}{G} — Sorcery
> Domain — Search your library for up to two land cards that each have a basic land type, put them onto the battlefield tapped, then shuffle. Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to one of them on top of your library and the rest on the bottom of your library in a random order.

**P092b** — for `landfall` the engine would bring:
**Edge of Autumn** {1}{G} — Sorcery
> If you control four or fewer lands, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Cycling—Sacrifice a land. (Sacrifice a land, Discard this card: Draw a card.)

---

### C093
**Sparkcaster** {2}{R}{G} — Creature — Kavu 5/3
> When this creature enters, return a red or green creature you control to its owner's hand.
> When this creature enters, it deals 1 damage to target player or planeswalker.

The engine says it looks for: `etb`, `has:creature+red|green`

**P093a** — for `etb` the engine would bring:
**Embermage Goblin** {3}{R} — Creature — Goblin Wizard 1/1
> When this creature enters, you may search your library for a card named Embermage Goblin, reveal it, put it into your hand, then shuffle.
> {T}: This creature deals 1 damage to any target.

**P093b** — for `etb` the engine would bring:
**Bronze Walrus** {3} — Artifact Creature — Walrus 2/2
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> {T}: Add one mana of any color.

**P093c** — for `has:creature+red|green` the engine would bring:
**Sultai Soothsayer** {2}{B}{G}{U} — Creature — Snake Shaman 2/5
> When this creature enters, look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.

**P093d** — for `has:creature+red|green` the engine would bring:
**Devil Dinosaur** {2}{G}{G} — Legendary Creature — Dinosaur 5/5
> Trample
> Other Dinosaurs you control get +1/+1 and have hexproof. (They can't be the targets of spells or abilities your opponents control.)

---

### C094
**Abominable Treefolk** {2}{G}{U} — Snow Creature — Treefolk */*
> Trample
> Abominable Treefolk's power and toughness are each equal to the number of snow permanents you control.
> When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

The engine says it looks for: `snow`, `has:permanent+snow`

**P094a** — for `has:permanent+snow` the engine would bring:
**Iceberg Cancrix** {1}{U} — Snow Creature — Crab 0/4
> Whenever another snow permanent you control enters, you may have target player mill two cards.

**P094b** — for `has:permanent+snow` the engine would bring:
**Berg Strider** {4}{U} — Snow Creature — Giant Wizard 4/4
> When this creature enters, tap target artifact or creature an opponent controls. If {S} was spent to cast this spell, that permanent doesn't untap during its controller's next untap step. ({S} is mana from a snow source.)

**P094c** — for `snow` the engine would bring:
**Svella, Ice Shaper** {1}{R}{G} — Legendary Snow Creature — Troll Warrior 2/4
> {3}, {T}: Create a colorless snow artifact token named Icy Manalith with "{T}: Add one mana of any color."
> {6}{R}{G}, {T}: Look at the top four cards of your library. You may cast a spell from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

**P094d** — for `snow` the engine would bring:
**Saddled Rimestag** {1}{G} — Snow Creature — Elk 2/2
> This creature gets +2/+2 as long as you had another creature enter the battlefield under your control this turn.

---

### C095
**Yuan-Ti Fang-Blade** {2}{B} — Creature — Snake Rogue 2/2
> Deathtouch
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `evasion-granting`, `venture`

**P095a** — for `venture` the engine would bring:
**Fates' Reversal** {1}{B} — Sorcery
> Return up to one target creature card from your graveyard to your hand. Venture into the dungeon. (Enter the first room or advance to the next room.)

**P095b** — for `venture` the engine would bring:
**Precipitous Drop** {2}{B} — Enchantment — Aura
> Enchant creature
> When this Aura enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Enchanted creature gets -2/-2. It gets -5/-5 instead as long as you've completed a dungeon.

**P095c** — for `evasion-granting` the engine would bring:
**Sonic Screwdriver** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}: Untap another target artifact.
> {2}, {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {3}, {T}: Target creature can't be blocked this turn.

**P095d** — for `evasion-granting` the engine would bring:
**Thieves' Tools** {1}{B} — Artifact — Equipment
> When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equipped creature can't be blocked as long as its power is 3 or less.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C096
**Captain America, Living Legend** {1}{W}{U} — Legendary Creature — Human Soldier Hero 3/4
> Vigilance
> Whenever a creature you control becomes tapped during your turn, if it's the first time that creature has become tapped this turn, untap it.

The engine says it looks for: `tap-ability`, `vehicles`

**P096a** — for `tap-ability` the engine would bring:
**Inquisitor Greyfax** {1}{W}{U}{B} — Legendary Creature — Human Inquisitor 3/3
> Vigilance
> Unquestionable Wisdom — Other creatures you control get +1/+0 and have vigilance.
> Hunt for Heresy — {1}, {T}: Tap target creature an opponent controls. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P096b** — for `tap-ability` the engine would bring:
**Shipwreck Singer** {U}{B} — Creature — Siren 1/2
> Flying
> {1}{U}: Target creature an opponent controls attacks this turn if able.
> {1}{B}, {T}: Attacking creatures get -1/-1 until end of turn.

**P096c** — for `vehicles` the engine would bring:
**Unidentified Hovership** {1}{W}{W} — Artifact — Vehicle 2/2
> Flying
> When this Vehicle enters, exile up to one target creature with toughness 5 or less.
> When this Vehicle leaves the battlefield, the exiled card's owner manifests dread.
> Crew 1

**P096d** — for `vehicles` the engine would bring:
**Broadcast Rambler** {4}{W} — Artifact — Vehicle 5/4
> When this Vehicle enters, create a 1/1 colorless Thopter artifact creature token with flying.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C097
**Sally Sparrow** {2}{W}{U} — Legendary Creature — Human Detective 2/3
> You may cast creature spells as though they had flash.
> Whenever one or more other creatures you control leave the battlefield, investigate. This ability triggers only once each turn. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

The engine says it looks for: `sac-outlet`, `sacrifice`

**P097a** — for `sac-outlet` the engine would bring:
**Bound by Moonsilver** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack, block, or transform.
> Sacrifice another permanent: Attach this Aura to target creature. Activate only as a sorcery and only once each turn.

**P097b** — for `sac-outlet` the engine would bring:
**Bartolomé del Presidio** {W}{B} — Legendary Creature — Vampire Knight 2/1
> Sacrifice another creature or artifact: Put a +1/+1 counter on Bartolomé del Presidio.

**P097c** — for `sacrifice` the engine would bring:
**Vilespawn Spider** {G}{U} — Creature — Spider 2/3
> Reach
> At the beginning of your upkeep, mill a card. (Put the top card of your library into your graveyard.)
> {2}{G}{U}, {T}, Sacrifice this creature: Create a 1/1 green Insect creature token for each creature card in your graveyard. Activate only as a sorcery.

**P097d** — for `sacrifice` the engine would bring:
**Drownyard Lurker** {7} — Creature — Eldrazi Trilobite 7/7
> Vigilance
> When you cast or cycle Drownyard Lurker, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."
> Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)

---

### C098
**Osseous Sticktwister** {1}{B} — Artifact Creature — Scarecrow 2/2
> Lifelink
> Delirium — At the beginning of your end step, if there are four or more card types among cards in your graveyard, each opponent may sacrifice a nonland permanent of their choice or discard a card. Then this creature deals damage equal to its power to each opponent who didn't sacrifice a permanent or discard a card this way.

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`

**P098a** — for `graveyard-ability` the engine would bring:
**Forbidden Alchemy** {2}{U} — Instant
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P098b** — for `graveyard-ability` the engine would bring:
**Start // Finish** {2}{W} // {2}{B} — Instant // Sorcery
> Create two 1/1 white Warrior creature tokens with vigilance. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> As an additional cost to cast this spell, sacrifice a creature.
> Destroy target creature.

**P098c** — for `mill` the engine would bring:
**Atrocious Experiment** {2}{B} — Sorcery
> Target player mills two cards, draws two cards, and loses 2 life. (To mill a card, a player puts the top card of their library into their graveyard.)

**P098d** — for `mill` the engine would bring:
**Necron Deathmark** {3}{B}{B} — Artifact Creature — Necron 5/3
> Flash
> Synaptic Disintegrator — When this creature enters, destroy up to one target creature and target player mills three cards.

---

### C099
**Demigod of Revenge** {B/R}{B/R}{B/R}{B/R}{B/R} — Creature — Spirit Avatar 5/4
> When you cast this spell, return all cards named Demigod of Revenge from your graveyard to the battlefield.
> Flying, haste

The engine says it looks for: `card:Demigod_of_Revenge`, `discard`, `mill`

**P099a** — for `mill` the engine would bring:
**Summons of Saruman** {X}{U}{R} — Sorcery
> Amass Orcs X. Mill X cards. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. (To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
> Flashback—{3}{U}{R}, Exile X cards from your graveyard.

**P099b** — for `mill` the engine would bring:
**Cauldron's Gift** {4}{B} — Sorcery
> Adamant — If at least three black mana was spent to cast this spell, mill four cards.
> You may choose a creature card in your graveyard. If you do, return it to the battlefield with an additional +1/+1 counter on it.

**P099c** — for `discard` the engine would bring:
**Hanabi Blast** {1}{R}{R} — Instant
> Hanabi Blast deals 2 damage to any target. Return Hanabi Blast to its owner's hand, then discard a card at random.

**P099d** — for `discard` the engine would bring:
**Old Rutstein** {1}{B}{G} — Legendary Creature — Human Peasant 1/4
> When Old Rutstein enters and at the beginning of your upkeep, mill a card. If a land card is milled this way, create a Treasure token. If a creature card is milled this way, create a 1/1 green Insect creature token. If a noncreature, nonland card is milled this way, create a Blood token.

---

### C100
**Timeless Dragon** {3}{W}{W} — Creature — Dragon 5/5
> Flying
> Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)
> Eternalize {2}{W}{W} ({2}{W}{W}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Dragon with no mana cost. Eternalize only as a sorcery.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P100a** — for `graveyard` the engine would bring:
**Tricorder** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P100b** — for `graveyard` the engine would bring:
**Senate Guildmage** {W}{U} — Creature — Human Wizard 2/2
> {W}, {T}: You gain 2 life.
> {U}, {T}: Draw a card, then discard a card.

**P100c** — for `discard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P100d** — for `discard` the engine would bring:
**Urza's Tome** {2} — Artifact — Book
> {3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

---

### C101
**White Lotus Reinforcements** {1}{G}{W} — Creature — Human Soldier Ally 2/3
> Vigilance
> Other Allies you control get +1/+1.

The engine says it looks for: `tribe-ally`

**P101a** — for `tribe-ally` the engine would bring:
**Glider Kids** {2}{W} — Creature — Human Pilot Ally 2/3
> Flying
> When this creature enters, scry 1. (Look at the top card of your library. You may put it on the bottom.)

**P101b** — for `tribe-ally` the engine would bring:
**Woodland Changeling** {1}{G} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)

---

### C102
**Dreamtide Whale** {2}{U} — Creature — Whale 7/5
> Vanishing 2 (This creature enters with two time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
> Whenever a player casts their second spell each turn, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `second-spell`

**P102a** — for `second-spell` the engine would bring:
**Reject** {1}{U} — Instant
> Counter target creature or planeswalker spell unless its controller pays {3}. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

**P102b** — for `second-spell` the engine would bring:
**Champion's Victory** {U} — Instant
> Cast this spell only during the declare attackers step and only if you've been attacked this step.
> Return target attacking creature to its owner's hand.

**P102c** — for `counters` the engine would bring:
**Shapers of Nature** {1}{G}{U} — Creature — Merfolk Shaman 3/3
> {3}{G}: Put a +1/+1 counter on target creature.
> {2}{U}, Remove a +1/+1 counter from a creature you control: Draw a card.

**P102d** — for `counters` the engine would bring:
**Arcbound Stinger** {2} — Artifact Creature — Insect 0/0
> Flying
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

---

### C103
**Paradox Shaper // Omit Variables** {1}{U/B} // {U/B} — Creature — Octopus Wizard // Sorcery 1/3
> At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared.
> {2}: Put target card from your graveyard on the bottom of your library. // Mill three cards. (Put the top three cards of your library into your graveyard.)

The engine says it looks for: `graveyard-ability`

**P103a** — for `graveyard-ability` the engine would bring:
**Persistent Specimen** {B} — Creature — Skeleton 1/1
> {2}{B}: Return this card from your graveyard to the battlefield tapped.

**P103b** — for `graveyard-ability` the engine would bring:
**Galedrifter // Waildrifter** {3}{U} — Creature — Hippogriff // Creature — Hippogriff Spirit 3/2
> Flying
> Disturb {4}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> If Waildrifter would be put into a graveyard from anywhere, exile it instead.

---

### C104
**Zimone, All-Questioning** {1}{G}{U} — Legendary Creature — Human Wizard 1/1
> At the beginning of your end step, if a land entered the battlefield under your control this turn and you control a prime number of lands, create Primo, the Indivisible, a legendary 0/0 green and blue Fractal creature token, then put that many +1/+1 counters on it. (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, and 31 are prime numbers.)

The engine says it looks for: `landfall`

**P104a** — for `landfall` the engine would bring:
**Joint Exploration** {1}{U} — Instant
> Kicker {G} (You may pay an additional {G} as you cast this spell.)
> Scry 2, then draw a card. If this spell was kicked, you may put a land card from your hand onto the battlefield.

**P104b** — for `landfall` the engine would bring:
**Scaretiller** {4} — Artifact Creature — Scarecrow 1/4
> Whenever this creature becomes tapped, choose one —
> • You may put a land card from your hand onto the battlefield tapped.
> • Return target land card from your graveyard to the battlefield tapped.

---

### C105
**Balshan Griffin** {3}{U}{U} — Creature — Griffin 3/2
> Flying
> {1}{U}, Discard a card: Return this creature to its owner's hand.

The engine says it looks for: `graveyard-ability`

**P105a** — for `graveyard-ability` the engine would bring:
**Winterthorn Blessing** {G}{U} — Sorcery
> Put a +1/+1 counter on up to one target creature you control. Tap up to one target creature you don't control, and that creature doesn't untap during its controller's next untap step.
> Flashback {1}{G}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P105b** — for `graveyard-ability` the engine would bring:
**Gate Colossus** {8} — Artifact Creature — Construct 8/8
> Affinity for Gates (This spell costs {1} less to cast for each Gate you control.)
> This creature can't be blocked by creatures with power 2 or less.
> Whenever a Gate you control enters, you may put this card from your graveyard on top of your library.

---

### C106
**Tymaret, the Murder King** {B}{R} — Legendary Creature — Zombie Warrior 2/2
> {1}{R}, Sacrifice another creature: Tymaret deals 2 damage to target player or planeswalker.
> {1}{B}, Sacrifice a creature: Return this card from your graveyard to your hand.

The engine says it looks for: `death-trigger`, `discard`, `mill`, `tokens`

**P106a** — for `mill` the engine would bring:
**Dreadhound** {4}{B}{B} — Creature — Demon Dog 6/6
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> Whenever a creature dies or a creature card is put into a graveyard from a library, each opponent loses 1 life.

**P106b** — for `mill` the engine would bring:
**Fell Gravship** {2}{B} — Artifact — Spacecraft 3/2
> When this Spacecraft enters, mill three cards, then return a creature or Spacecraft card from your graveyard to your hand.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
> 8+ | Flying, lifelink

**P106c** — for `discard` the engine would bring:
**Charging Strifeknight** {2}{R} — Creature — Spirit Knight 3/3
> Haste
> {T}, Discard a card: Draw a card.

**P106d** — for `discard` the engine would bring:
**Ceremonial Knife** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature deals combat damage, create a Blood token." (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C107
**Noctis, Heir Apparent** {W}{U}{B} — Legendary Creature — Human Noble 2/3
> Whenever a creature you control enters during combat, you may attach target Equipment you control to target creature you control.
> Warp-Strike — {3}: Exile Noctis. Return it to the battlefield under its owner's control tapped and attacking at the beginning of that player's next declare attackers step. It can't be blocked that combat.

The engine says it looks for: `equipment`, `flash`

**P107a** — for `flash` the engine would bring:
**Frantic Inventory** {1}{U} — Instant
> Draw a card, then draw cards equal to the number of cards named Frantic Inventory in your graveyard.

**P107b** — for `flash` the engine would bring:
**Ob Nixilis's Cruelty** {2}{B} — Instant
> Target creature gets -5/-5 until end of turn. If that creature would die this turn, exile it instead.

**P107c** — for `equipment` the engine would bring:
**Rogue's Gloves** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you may draw a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P107d** — for `equipment` the engine would bring:
**Spy Kit** {2} — Artifact — Equipment
> Equipped creature gets +1/+1 and has all names of nonlegendary creature cards in addition to its name.
> Equip {2}

---

### C108
**Biomancer's Familiar** {G}{U} — Creature — Mutant 2/2
> Activated abilities of creatures you control cost {2} less to activate. This effect can't reduce the mana in that cost to less than one mana.
> {T}: The next time target creature adapts this turn, it adapts as though it had no +1/+1 counters on it.

The engine says it looks for: `activated-ability`

**P108a** — for `activated-ability` the engine would bring:
**Frost Raptor** {2}{U} — Snow Creature — Bird 2/2
> Flying
> {S}{S}: This creature gains shroud until end of turn. ({S} can be paid with one mana from a snow source. A creature with shroud can't be the target of spells or abilities.)

**P108b** — for `activated-ability` the engine would bring:
**Combat Courier** {1} — Artifact Creature — Construct 1/1
> {2}, Sacrifice this creature: Draw a card.
> Unearth {U} ({U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C109
**Forsaken Miner** {B} — Creature — Skeleton Rogue 2/2
> This creature can't block.
> Whenever you commit a crime, you may pay {B}. If you do, return this card from your graveyard to the battlefield. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

The engine says it looks for: `discard`, `mill`, `interaction`

**P109a** — for `discard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P109b** — for `discard` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P109c** — for `mill` the engine would bring:
**Extract from Darkness** {3}{U}{B} — Sorcery
> Each player mills two cards. Then you put a creature card from a graveyard onto the battlefield under your control.

**P109d** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

---

### C110
**Rivaz of the Claw** {1}{B}{R} — Legendary Creature — Lizard Warlock 3/3
> Menace
> {T}: Add two mana in any combination of colors. Spend this mana only to cast Dragon creature spells.
> Once during each of your turns, you may cast a Dragon creature spell from your graveyard.
> Whenever you cast a Dragon creature spell from your graveyard, it gains "When this creature dies, exile it."

The engine says it looks for: `has:dragon`, `discard`, `mill`

**P110a** — for `discard` the engine would bring:
**Locke Cole** {1}{U}{B} — Legendary Creature — Human Rogue 2/3
> Deathtouch, lifelink
> Whenever Locke Cole deals combat damage to a player, draw a card, then discard a card.

**P110b** — for `discard` the engine would bring:
**Sonic Burst** {1}{R} — Instant
> As an additional cost to cast this spell, discard a card at random.
> Sonic Burst deals 4 damage to any target.

**P110c** — for `has:dragon` the engine would bring:
**Taurean Mauler** {2}{R} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Whenever an opponent casts a spell, you may put a +1/+1 counter on this creature.

**P110d** — for `has:dragon` the engine would bring:
**Changeling Outcast** {B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> This creature can't block and can't be blocked.

---

### C111
**Genji Glove** {5} — Artifact — Equipment
> Equipped creature has double strike.
> Whenever equipped creature attacks, if it's the first combat phase of the turn, untap it. After this phase, there is an additional combat phase.
> Equip {3}

The engine says it looks for: `saboteur`, `attack-trigger`

**P111a** — for `saboteur` the engine would bring:
**Reno and Rude** {1}{B} — Legendary Creature — Human Assassin 2/1
> Menace
> Whenever Reno and Rude deals combat damage to a player, exile the top card of that player's library. Then you may sacrifice another creature or artifact. If you do, you may play the exiled card this turn, and mana of any type can be spent to cast it.

**P111b** — for `saboteur` the engine would bring:
**Hoard Robber** {1}{B} — Creature — Tiefling Rogue 1/3
> Whenever this creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P111c** — for `attack-trigger` the engine would bring:
**Niblis of the Urn** {1}{W} — Creature — Spirit 1/1
> Flying
> Whenever this creature attacks, you may tap target creature.

**P111d** — for `attack-trigger` the engine would bring:
**Gemini Engine** {6} — Artifact Creature — Construct 3/4
> Whenever this creature attacks, create a colorless Construct artifact creature token named Twin that's attacking. Its power is equal to this creature's power and its toughness is equal to this creature's toughness. Sacrifice the token at end of combat.

---

### C112
**Escape Protocol** {1}{U} — Enchantment
> Whenever you cycle a card, you may pay {1}. When you do, exile target artifact or creature you control, then return it to the battlefield under its owner's control.

The engine says it looks for: `cycling`, `etb`

**P112a** — for `etb` the engine would bring:
**Cloistered Telepath** {1}{U} — Creature — Talosian Advisor 2/1
> Flash
> When this creature enters, draw a card, then discard a card.

**P112b** — for `etb` the engine would bring:
**Keeper of the Quiet Hour** {3} — Artifact Creature — Chimera 3/2
> When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P112c** — for `cycling` the engine would bring:
**Humpback Whales** {4}{U}{U} — Creature — Whale 5/6
> Vigilance, ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P112d** — for `cycling` the engine would bring:
**Neutralize** {1}{U}{U} — Instant
> Counter target spell.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C113
**Tezzeret's Simulacrum** {3} — Artifact Creature — Golem 2/3
> {T}: Target opponent loses 1 life. If you control a Tezzeret planeswalker, that player loses 3 life instead.

The engine says it looks for: `has:planeswalker+tezzeret`, `card:Tezzeret,_Cruel_Machinist`

**P113a** — for `has:planeswalker+tezzeret` the engine would bring:
**Tezzeret, Artifice Master** {3}{U}{U} — Legendary Planeswalker — Tezzeret
> +1: Create a 1/1 colorless Thopter artifact creature token with flying.
> 0: Draw a card. If you control three or more artifacts, draw two cards instead.
> −9: You get an emblem with "At the beginning of your end step, search your library for a permanent card, put it onto the battlefield, then shuffle."

**P113b** — for `has:planeswalker+tezzeret` the engine would bring:
**Tezzeret the Seeker** {3}{U}{U} — Legendary Planeswalker — Tezzeret
> +1: Untap up to two target artifacts.
> −X: Search your library for an artifact card with mana value X or less, put it onto the battlefield, then shuffle.
> −5: Artifacts you control become artifact creatures with base power and toughness 5/5 until end of turn.

**P113c** — for `card:Tezzeret,_Cruel_Machinist` the engine would bring:
**Tezzeret, Cruel Machinist** {4}{U}{U} — Legendary Planeswalker — Tezzeret
> +1: Draw a card.
> 0: Until your next turn, target artifact you control becomes a 5/5 creature in addition to its other types.
> −7: Put any number of cards from your hand onto the battlefield face down. They're 5/5 artifact creatures.

---

### C114
**Lurking Chupacabra** {3}{B} — Creature — Beast Horror 2/3
> Whenever a creature you control explores, target creature an opponent controls gets -2/-2 until end of turn.

The engine says it looks for: `explore`

**P114a** — for `explore` the engine would bring:
**Fanatical Offering** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Draw two cards and create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

**P114b** — for `explore` the engine would bring:
**Legion Vanguard** {1}{B} — Creature — Vampire Soldier 2/2
> {1}, Sacrifice another creature: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

---

### C115
**Ostrich-Horse** {2}{G} — Creature — Bird Horse 3/1
> When this creature enters, mill three cards. You may put a land card from among them into your hand. If you don't, put a +1/+1 counter on this creature. (To mill three cards, put the top three cards of your library into your graveyard.)

The engine says it looks for: `graveyard-ability`

**P115a** — for `graveyard-ability` the engine would bring:
**Dreg Mangler** {1}{B}{G} — Creature — Plant Zombie 3/3
> Haste
> Scavenge {3}{B}{G} ({3}{B}{G}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

**P115b** — for `graveyard-ability` the engine would bring:
**Appeal // Authority** {G} // {1}{W} — Sorcery // Sorcery
> Until end of turn, target creature gains trample and gets +X/+X, where X is the number of creatures you control. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Tap up to two target creatures your opponents control. Creatures you control gain vigilance until end of turn.

---

### C116
**Wyleth, Soul of Steel** {1}{R}{W} — Legendary Creature — Human Warrior 2/2
> Trample
> Whenever Wyleth attacks, draw a card for each Aura and Equipment attached to it.

The engine says it looks for: `equipment`, `auras`

**P116a** — for `auras` the engine would bring:
**Staggering Insight** {W}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has lifelink and "Whenever this creature deals combat damage to a player, draw a card."

**P116b** — for `auras` the engine would bring:
**Genju of the Fields** {W} — Enchantment — Aura
> Enchant Plains
> {2}: Until end of turn, enchanted Plains becomes a 2/5 white Spirit creature with "Whenever this creature deals damage, its controller gains that much life." It's still a land.
> When enchanted Plains is put into a graveyard, you may return this card from your graveyard to your hand.

**P116c** — for `equipment` the engine would bring:
**Ravager's Mace** {1}{B}{R} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +1/+0 for each creature in your party and has menace. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)
> Equip {2}{B}{R}

**P116d** — for `equipment` the engine would bring:
**Darksteel Axe** {1} — Artifact — Equipment
> Indestructible (Effects that say "destroy" don't destroy this Equipment.)
> Equipped creature gets +2/+0.
> Equip {2}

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
**Puppet Strings** {3} — Artifact
> {2}, {T}: You may tap or untap target creature.

---

### C118
**Grand Nagus Zek** {2}{B} — Legendary Creature — Ferengi Noble 1/1
> Grand Nagus Zek gets +1/+1 for each Treasure you control.
> Whenever another creature dies, create a Treasure token. This ability triggers only once each turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `tokens`, `sac-outlet`

**P118a** — for `tokens` the engine would bring:
**Stoic Grove-Guide** {4}{B/G} — Creature — Elf Druid 5/4
> {1}{B/G}, Exile this card from your graveyard: Create a 2/2 black and green Elf creature token. Activate only as a sorcery.

**P118b** — for `tokens` the engine would bring:
**Start // Finish** {2}{W} // {2}{B} — Instant // Sorcery
> Create two 1/1 white Warrior creature tokens with vigilance. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> As an additional cost to cast this spell, sacrifice a creature.
> Destroy target creature.

**P118c** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

**P118d** — for `sac-outlet` the engine would bring:
**Elite Headhunter** {B/R}{B/R}{B/R}{B/R} — Creature — Human Knight 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {B/R}{B/R}{B/R}, Sacrifice another creature or an artifact: This creature deals 2 damage to target creature or planeswalker.

---

### C119
**Thran Spider** {3} — Artifact Creature — Spider 2/4
> Reach
> When this creature enters, you and target opponent each create a tapped Powerstone token.
> {7}: Look at the top four cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `artifacts`

**P119a** — for `artifacts` the engine would bring:
**Shardless Outlander** {7} — Artifact Creature — Construct Scout 6/5
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P119b** — for `artifacts` the engine would bring:
**Neurok Hoversail** {1} — Artifact — Equipment
> Equipped creature has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C120
**Planar Guide** {W} — Creature — Human Cleric 1/1
> {3}{W}, Exile this creature: Exile all creatures. At the beginning of the next end step, return those cards to the battlefield under their owners' control.

The engine says it looks for: `etb`

**P120a** — for `etb` the engine would bring:
**Atraxi Warden** {4}{W}{W} — Creature — Alien Eye 6/6
> Flying
> When this creature enters, exile up to one target tapped creature.
> Suspend 5—{1}{W} (Rather than cast this card from your hand, you may pay {1}{W} and exile it with five time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

**P120b** — for `etb` the engine would bring:
**Chrome Cat** {3} — Artifact Creature — Cat 3/2
> When this creature enters, scry 1.
