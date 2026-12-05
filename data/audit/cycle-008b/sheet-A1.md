# Pairing audit cycle-008b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-008b/A1.txt.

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

### C021
**Curie, Emergent Intelligence** {1}{U} — Legendary Artifact Creature — Robot 1/3
> Whenever Curie deals combat damage to a player, draw cards equal to its base power.
> {1}{U}, Exile another nontoken artifact creature you control: Curie becomes a copy of the exiled creature, except it has "Whenever this creature deals combat damage to a player, draw cards equal to its base power."

The engine says it looks for: `evasion-granting`, `has:artifact+creature`

**P021a** — for `has:artifact+creature` the engine would bring:
**Hollow One** {5} — Artifact Creature — Golem 4/4
> This spell costs {2} less to cast for each card you've cycled or discarded this turn.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P021b** — for `has:artifact+creature` the engine would bring:
**Watchful Automaton** {3} — Artifact Creature — Construct 2/2
> {2}{U}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P021c** — for `evasion-granting` the engine would bring:
**Gutter Skulker // Gutter Shortcut** {3}{U} — Creature — Spirit // Enchantment — Aura 3/3
> This creature can't be blocked as long as it's attacking alone.
> Disturb {3}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature can't be blocked as long as it's attacking alone.
> If Gutter Shortcut would be put into a graveyard from anywhere, exile it instead.

**P021d** — for `evasion-granting` the engine would bring:
**Psychic Paper** {2} — Artifact — Equipment
> As this Equipment becomes attached to a creature, choose a creature card name and a creature type.
> Equipped creature has ward {1}, it can't be blocked, and its name and creature type are the last chosen name and creature type.
> Equip {2}

---

### C022
**Knighted Myr** {2}{W} — Artifact Creature — Myr Knight 2/2
> {2}{W}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever one or more +1/+1 counters are put on this creature, it gains double strike until end of turn.

The engine says it looks for: `counter-giver`

**P022a** — for `counter-giver` the engine would bring:
**Ajani, Inspiring Leader** {4}{W}{W} — Legendary Planeswalker — Ajani
> +2: You gain 2 life. Put two +1/+1 counters on up to one target creature.
> −3: Exile target creature. Its controller gains 2 life.
> −10: Creatures you control gain flying and double strike until end of turn.

**P022b** — for `counter-giver` the engine would bring:
**Sunrise Cavalier** {1}{R}{W} — Creature — Human Knight 3/3
> Trample, haste
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, put a +1/+1 counter on target creature you control.

---

### C023
**Sky Cycle** {4}{R} — Artifact — Vehicle 4/3
> Flying
> When this Vehicle enters, it deals X damage to up to one target creature, where X is twice the number of Vehicles you control.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `vehicles`

**P023a** — for `vehicles` the engine would bring:
**Gastal Thrillroller** {2}{R} — Artifact — Vehicle 4/2
> Trample, haste
> When this Vehicle enters, it becomes an artifact creature until end of turn.
> Crew 2
> {2}{R}, Discard a card: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only as a sorcery.

**P023b** — for `vehicles` the engine would bring:
**Cloudspire Skycycle** {2}{R}{W} — Artifact — Vehicle 2/3
> Flying
> When this Vehicle enters, distribute two +1/+1 counters among one or two other target Vehicles and/or creatures you control.
> Crew 1

---

### C024
**Suki, Courageous Rescuer** {1}{W}{W} — Legendary Creature — Human Warrior Ally 2/4
> Other creatures you control get +1/+0.
> Whenever another permanent you control leaves the battlefield during your turn, create a 1/1 white Ally creature token. This ability triggers only once each turn.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P024a** — for `sac-outlet` the engine would bring:
**Helm of Possession** {4} — Artifact
> You may choose not to untap this artifact during your untap step.
> {2}, {T}, Sacrifice a creature: Gain control of target creature for as long as you control this artifact and this artifact remains tapped.

**P024b** — for `sac-outlet` the engine would bring:
**Altar of Bone** {G}{W} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Search your library for a creature card, reveal it, put it into your hand, then shuffle.

**P024c** — for `sacrifice` the engine would bring:
**Make Your Mark** {R/W} — Instant
> Target creature gets +1/+0 until end of turn. When that creature dies this turn, create a 3/2 red and white Spirit creature token.

**P024d** — for `sacrifice` the engine would bring:
**Summon: Good King Mog XII** {4}{W} — Enchantment Creature — Saga Moogle 4/4
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I — Create two 1/2 white Moogle creature tokens with lifelink.
> II, III — Whenever you cast a noncreature spell this turn, create a token that's a copy of a non-Saga token you control.
> IV — Put two +1/+1 counters on each other Moogle you control.
> Flying, lifelink

---

### C025
**Elephant Ambush** {2}{G}{G} — Instant
> Create a 3/3 green Elephant creature token.
> Flashback {6}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P025a** — for `discard` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P025b** — for `discard` the engine would bring:
**Centaur Veteran** {5}{G} — Creature — Centaur 3/3
> Trample
> {G}, Discard a card: Regenerate this creature.

**P025c** — for `mill` the engine would bring:
**Acolyte of Affliction** {2}{B}{G} — Creature — Human Cleric 2/3
> When this creature enters, mill two cards, then you may return a permanent card from your graveyard to your hand.

**P025d** — for `mill` the engine would bring:
**Say Its Name** {1}{G} — Sorcery
> Mill three cards. Then you may return a creature or land card from your graveyard to your hand.
> Exile this card and two other cards named Say Its Name from your graveyard: Search your graveyard, hand, and/or library for a card named Altanak, the Thrice-Called and put it onto the battlefield. If you search your library this way, shuffle. Activate only as a sorcery.

---

### C026
**Photon, Mighty Marvel** {3}{R} — Legendary Creature — Human Hero 2/4
> Flying
> Whenever Photon deals combat damage to a player, add that much mana of any one color. Until end of turn, you don't lose this mana as steps and phases end.

The engine says it looks for: `mana-sink`

**P026a** — for `mana-sink` the engine would bring:
**Legion Guildmage** {R}{W} — Creature — Human Wizard 2/2
> {5}{R}, {T}: This creature deals 3 damage to each opponent.
> {2}{W}, {T}: Tap another target creature.

**P026b** — for `mana-sink` the engine would bring:
**Vildin-Pack Outcast // Dronepack Kindred** {4}{R} — Creature — Werewolf Horror // Creature — Eldrazi Werewolf 4/4
> Trample
> {R}: This creature gets +1/-1 until end of turn.
> {5}{R}{R}: Transform this creature. // Trample
> {1}: This creature gets +1/+0 until end of turn.

---

### C027
**Curse of Fool's Wisdom** {4}{B}{B} — Enchantment — Aura Curse
> Enchant player
> Whenever enchanted player draws a card, they lose 2 life and you gain 2 life.
> Madness {3}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

The engine says it looks for: `discard`

**P027a** — for `discard` the engine would bring:
**Enemy of Enlightenment** {5}{B} — Enchantment Creature — Demon 5/5
> Flying
> This creature gets -1/-1 for each card in your opponents' hands.
> At the beginning of your upkeep, each player discards a card.

**P027b** — for `discard` the engine would bring:
**Call the Bloodline** {1}{B} — Enchantment
> {1}, Discard a card: Create a 1/1 black Vampire Knight creature token with lifelink. Activate only once each turn.

---

### C028
**Gate Colossus** {8} — Artifact Creature — Construct 8/8
> Affinity for Gates (This spell costs {1} less to cast for each Gate you control.)
> This creature can't be blocked by creatures with power 2 or less.
> Whenever a Gate you control enters, you may put this card from your graveyard on top of your library.

The engine says it looks for: `has:gate`, `discard`, `mill`

**P028a** — for `mill` the engine would bring:
**Town Greeter** {1}{G} — Creature — Human Citizen 1/1
> When this creature enters, mill four cards. You may put a land card from among them into your hand. If you put a Town card into your hand this way, you gain 2 life. (To mill four cards, a player puts the top four cards of their library into their graveyard.)

**P028b** — for `mill` the engine would bring:
**Undead Butler** {1}{B} — Creature — Zombie 1/2
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> When this creature dies, you may exile it. When you do, return target creature card from your graveyard to your hand.

**P028c** — for `discard` the engine would bring:
**Windrider Wizard** {2}{U} — Creature — Human Wizard 2/2
> Flying
> Whenever you cast an instant, sorcery, or Wizard spell, you may draw a card. If you do, discard a card.

**P028d** — for `discard` the engine would bring:
**Jagged Poppet** {1}{B}{R} — Creature — Ogre Warrior 3/4
> Whenever this creature is dealt damage, discard that many cards.
> Hellbent — Whenever this creature deals combat damage to a player, if you have no cards in hand, that player discards cards equal to the damage.

---

### C029
**Shortcut to Mushrooms** {1}{G} — Enchantment
> When this enchantment enters, the Ring tempts you.
> At the beginning of your end step, if a permanent you controlled left the battlefield this turn, put a +1/+1 counter on target creature you control.

The engine says it looks for: `sacrifice`, `food`, `ring`

**P029a** — for `sacrifice` the engine would bring:
**Perilous Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> When this creature dies, it deals 2 damage to any target.

**P029b** — for `sacrifice` the engine would bring:
**Jungleborn Pioneer** {2}{G} — Creature — Merfolk Scout 2/2
> When this creature enters, create a 1/1 blue Merfolk creature token with hexproof. (It can't be the target of spells or abilities your opponents control.)

**P029c** — for `ring` the engine would bring:
**Enraged Huorn** {4}{G} — Creature — Treefolk 4/5
> Trample
> When this creature enters, the Ring tempts you.

**P029d** — for `ring` the engine would bring:
**Frodo Baggins** {G}{W} — Legendary Creature — Halfling Scout 1/3
> Whenever Frodo Baggins or another legendary creature you control enters, the Ring tempts you.
> As long as Frodo Baggins is your Ring-bearer, it must be blocked if able.

---

### C030
**Zenith Festival** {X}{R}{R} — Sorcery
> Exile the top X cards of your library. You may play them until the end of your next turn.
> Harmonize {X}{R}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by an amount of generic mana equal to its power. Then exile this spell.)

The engine says it looks for: `discard`, `mill`

**P030a** — for `mill` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P030b** — for `mill` the engine would bring:
**Tomakul Scrapsmith** {2}{R} — Creature — Human Artificer 2/1
> When this creature enters, mill three cards. You may put an artifact card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P030c** — for `discard` the engine would bring:
**Shriek, Treblemaker** {2}{B/R} — Legendary Creature — Mutant Villain 2/3
> At the beginning of your first main phase, you may discard a card. When you do, target creature can't block this turn.
> Sonic Blast — Whenever a creature an opponent controls dies, Shriek deals 1 damage to that player.

**P030d** — for `discard` the engine would bring:
**Thrill of Possibility** {1}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards.

---

### C031
**Ketramose, the New Dawn** {1}{W}{B} — Legendary Creature — God 4/4
> Menace, lifelink, indestructible
> Ketramose can't attack or block unless there are seven or more cards in exile.
> Whenever one or more cards are put into exile from graveyards and/or the battlefield during your turn, you draw a card and lose 1 life.

The engine says it looks for: `graveyard`, `opp-exile`

**P031a** — for `graveyard` the engine would bring:
**Bloodtithe Harvester** {B}{R} — Creature — Vampire 3/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

**P031b** — for `graveyard` the engine would bring:
**Gnawing Vermin** {B} — Creature — Rat 1/1
> When this creature enters, target player mills two cards.
> When this creature dies, target creature you don't control gets -1/-1 until end of turn.

**P031c** — for `opp-exile` the engine would bring:
**Final Death** {4}{B} — Instant
> Exile target creature.

**P031d** — for `opp-exile` the engine would bring:
**Boneclad Necromancer** {3}{B}{B} — Creature — Human Wizard 3/3
> When this creature enters, you may exile target creature card from a graveyard. If you do, create a 2/2 black Zombie creature token.

---

### C032
**Shambling Suit** {3} — Artifact Creature — Construct */3
> Shambling Suit's power is equal to the number of artifacts and/or enchantments you control.

The engine says it looks for: `artifacts`, `enchantments`

**P032a** — for `artifacts` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P032b** — for `artifacts` the engine would bring:
**Soldier Replica** {3} — Artifact Creature — Soldier 1/3
> {1}{W}, Sacrifice this creature: It deals 3 damage to target attacking or blocking creature.

**P032c** — for `enchantments` the engine would bring:
**Enduring Courage** {2}{R}{R} — Enchantment Creature — Dog Glimmer 3/3
> Whenever another creature you control enters, it gets +2/+0 and gains haste until end of turn.
> When Enduring Courage dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

**P032d** — for `enchantments` the engine would bring:
**Awaken the Sky Tyrant** {3}{R} — Enchantment
> When a source an opponent controls deals damage to you, sacrifice this enchantment. If you do, create a 5/5 red Dragon creature token with flying.

---

### C033
**Elite Headhunter** {B/R}{B/R}{B/R}{B/R} — Creature — Human Knight 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {B/R}{B/R}{B/R}, Sacrifice another creature or an artifact: This creature deals 2 damage to target creature or planeswalker.

The engine says it looks for: `death-trigger`, `tokens`, `artifacts`

**P033a** — for `death-trigger` the engine would bring:
**Undercity Dire Rat** {1}{B} — Creature — Rat 2/2
> Rat Tail — When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P033b** — for `death-trigger` the engine would bring:
**Hoarding Dragon** {3}{R}{R} — Creature — Dragon 4/4
> Flying
> When this creature enters, you may search your library for an artifact card, exile it, then shuffle.
> When this creature dies, you may put the exiled card into its owner's hand.

**P033c** — for `tokens` the engine would bring:
**Heroes of the Revel** {4}{R} — Creature — Satyr Soldier 4/4
> When this creature enters, create a 1/1 red Satyr creature token with "This token can't block."
> Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

**P033d** — for `tokens` the engine would bring:
**Goblin Offensive** {X}{1}{R}{R} — Sorcery
> Create X 1/1 red Goblin creature tokens.

---

### C034
**Bloodbriar** {2}{G} — Creature — Plant Elemental 2/3
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

The engine says it looks for: `sacrifice`, `sac-outlet`, `food`

**P034a** — for `sacrifice` the engine would bring:
**Pack Guardian** {2}{G}{G} — Creature — Wolf Spirit 4/3
> Flash
> When this creature enters, you may discard a land card. If you do, create a 2/2 green Wolf creature token.

**P034b** — for `sacrifice` the engine would bring:
**Glacier Godmaw** {5}{G}{G} — Creature — Leviathan 6/6
> Trample
> When this creature enters, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
> Landfall — Whenever a land you control enters, creatures you control get +1/+1 and gain vigilance and haste until end of turn.

**P034c** — for `sac-outlet` the engine would bring:
**Perilous Forays** {3}{G}{G} — Enchantment
> {1}, Sacrifice a creature: Search your library for a land card with a basic land type, put it onto the battlefield tapped, then shuffle.

**P034d** — for `sac-outlet` the engine would bring:
**Tom, Bert, and William** {3}{B}{G} — Legendary Creature — Troll 5/5
> {1}, Sacrifice another creature: Draw cards equal to the sacrificed creature's power, then discard a card.
> When Tom, Bert, and William die, if they were a creature, return them to the battlefield. They're an artifact. (They're no longer a creature.)

---

### C035
**Renowned Weaponsmith** {1}{U} — Creature — Human Artificer 1/3
> {T}: Add {C}{C}. Spend this mana only to cast artifact spells or activate abilities of artifacts.
> {U}, {T}: Search your library for a card named Heart-Piercer Bow or Vial of Dragonfire, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `artifacts`, `card:Heart-Piercer_Bow`, `card:Vial_of_Dragonfire`

**P035a** — for `artifacts` the engine would bring:
**Nightmare Lash** {4} — Artifact — Equipment
> Equipped creature gets +1/+1 for each Swamp you control.
> Equip—Pay 3 life. (Pay 3 life: Attach to target creature you control. Equip only as a sorcery.)

**P035b** — for `artifacts` the engine would bring:
**Strixhaven Stadium** {3} — Artifact
> {T}: Add {C}. Put a point counter on this artifact.
> Whenever a creature deals combat damage to you, remove a point counter from this artifact.
> Whenever a creature you control deals combat damage to an opponent, put a point counter on this artifact. Then if it has ten or more point counters on it, remove them all and that player loses the game.

**P035c** — for `card:Heart-Piercer_Bow` the engine would bring:
**Heart-Piercer Bow** {2} — Artifact — Equipment
> Whenever equipped creature attacks, this Equipment deals 1 damage to target creature defending player controls.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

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
**Tangle Tumbler** {3} — Artifact — Vehicle 6/6
> Vigilance
> {3}, {T}: Put a +1/+1 counter on target creature.
> Tap two untapped tokens you control: This Vehicle becomes an artifact creature until end of turn.

**P037b** — for `vehicles` the engine would bring:
**Spire Mechcycle** {4}{R} — Artifact — Vehicle 5/4
> Haste
> Exhaust — Tap another untapped Mount or Vehicle you control: This Vehicle becomes an artifact creature. Put a +1/+1 counter on it for each Mount and/or Vehicle you control other than this Vehicle. (Activate each exhaust ability only once.)
> Crew 2

---

### C038
**Covetous Dragon** {4}{R} — Creature — Dragon 6/5
> Flying
> When you control no artifacts, sacrifice this creature.

The engine says it looks for: `artifacts`

**P038a** — for `artifacts` the engine would bring:
**Angelic Armaments** {3} — Artifact — Equipment
> Equipped creature gets +2/+2, has flying, and is a white Angel in addition to its other colors and types.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P038b** — for `artifacts` the engine would bring:
**Pit Trap** {2} — Artifact
> {2}, {T}, Sacrifice this artifact: Destroy target attacking creature without flying. It can't be regenerated.

---

### C039
**Daydream** {W} — Sorcery
> Exile target creature you control, then return that card to the battlefield under its owner's control with a +1/+1 counter on it.
> Flashback {2}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `etb`, `discard`, `mill`

**P039a** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P039b** — for `mill` the engine would bring:
**Leyline Dowser** {2} — Artifact
> {1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
> Tap an untapped legendary creature you control: Untap this artifact.

**P039c** — for `etb` the engine would bring:
**Geist-Honored Monk** {3}{W}{W} — Creature — Human Monk */*
> Vigilance
> Geist-Honored Monk's power and toughness are each equal to the number of creatures you control.
> When this creature enters, create two 1/1 white Spirit creature tokens with flying.

**P039d** — for `etb` the engine would bring:
**Griffnaut Tracker** {3}{W} — Creature — Human Detective 3/2
> Flying
> When this creature enters, exile up to two target cards from a single graveyard.

---

### C040
**Spontaneous Artist** {3}{R} — Creature — Human Rogue 3/3
> When this creature enters, you get {E} (an energy counter).
> Pay {E}: Target creature gains haste until end of turn.

The engine says it looks for: `energy`

**P040a** — for `energy` the engine would bring:
**Thriving Grubs** {1}{R} — Creature — Gremlin 2/1
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

**P040b** — for `energy` the engine would bring:
**Aethertorch Renegade** {2}{R} — Creature — Human Rogue 1/2
> When this creature enters, you get {E}{E}{E}{E} (four energy counters).
> {T}, Pay {E}{E}: This creature deals 1 damage to target creature.
> {T}, Pay eight {E}: This creature deals 6 damage to target player or planeswalker.

---

### C041
**Snooping Page** {1}{W}{B} — Creature — Human Cleric 2/3
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature can't be blocked this turn.
> Whenever this creature deals combat damage to a player, you draw a card and lose 1 life.

The engine says it looks for: `spells`, `interaction`

**P041a** — for `spells` the engine would bring:
**Poison the Well** {2}{B/R}{B/R} — Sorcery
> Destroy target land. Poison the Well deals 2 damage to that land's controller.

**P041b** — for `spells` the engine would bring:
**Despise** {B} — Sorcery
> Target opponent reveals their hand. You choose a creature or planeswalker card from it. That player discards that card.

**P041c** — for `interaction` the engine would bring:
**Deepfire Elemental** {4}{B}{R} — Creature — Elemental 4/4
> {X}{X}{1}: Destroy target artifact or creature with mana value X.

**P041d** — for `interaction` the engine would bring:
**Plague Wight** {1}{B} — Creature — Zombie 2/1
> Whenever this creature becomes blocked, each creature blocking it gets -1/-1 until end of turn.

---

### C042
**Arbor Adherent** {3}{G} — Creature — Dog Druid 2/4
> {T}: Add one mana of any color.
> {T}: Add X mana of any one color, where X is the greatest toughness among other creatures you control.

The engine says it looks for: `high-toughness`

**P042a** — for `high-toughness` the engine would bring:
**Boartusk Liege** {1}{R/G}{R/G}{R/G} — Creature — Goblin Knight 3/4
> Trample
> Other red creatures you control get +1/+1.
> Other green creatures you control get +1/+1.

**P042b** — for `high-toughness` the engine would bring:
**Gravestone Strider** {2} — Artifact Creature — Golem 1/3
> {1}: Add one mana of any color. Activate only once each turn.
> {2}, Exile this card from your graveyard: Exile target card from a graveyard.

---

### C043
**Hazoret's Favor** {2}{R} — Enchantment
> At the beginning of combat on your turn, you may have target creature you control get +2/+0 and gain haste until end of turn. If you do, sacrifice it at the beginning of the next end step.

The engine says it looks for: `sacrifice`, `death-trigger`

**P043a** — for `death-trigger` the engine would bring:
**Fireblade Charger** {R} — Creature — Goblin Warrior 1/1
> As long as this creature is equipped, it has haste.
> When this creature dies, it deals damage equal to its power to any target.

**P043b** — for `death-trigger` the engine would bring:
**Goblin Gardener** {3}{R} — Creature — Goblin 2/1
> When this creature dies, destroy target land.

**P043c** — for `sacrifice` the engine would bring:
**Steampath Charger** {1}{R} — Creature — Lizard Warlock 2/1
> Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> When this creature dies, it deals 1 damage to target player.

**P043d** — for `sacrifice` the engine would bring:
**Young Red Dragon // Bathe in Gold** {3}{R} // {1}{R} — Creature — Dragon // Instant — Adventure 3/2
> Flying
> This creature can't block. // Create a Treasure token. (Then exile this card. You may cast the creature later from exile.)

---

### C044
**Subira, Tulzidi Caravanner** {2}{R} — Legendary Creature — Human Shaman 2/3
> Haste
> {1}: Another target creature with power 2 or less can't be blocked this turn.
> {1}{R}, {T}, Discard your hand: Until end of turn, whenever a creature you control with power 2 or less deals combat damage to a player, draw a card.

The engine says it looks for: `has:creature+saboteur+pow<=2`, `has:creature+pow<=2`, `graveyard-ability`

**P044a** — for `graveyard-ability` the engine would bring:
**Undead Leotau** {5}{B} — Creature — Zombie Cat 3/4
> {R}: This creature gets +1/-1 until end of turn.
> Unearth {2}{B} ({2}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P044b** — for `graveyard-ability` the engine would bring:
**Firebolt** {R} — Sorcery
> Firebolt deals 2 damage to any target.
> Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P044c** — for `has:creature+pow<=2` the engine would bring:
**Pack Mastiff** {1}{R} — Creature — Dog 2/2
> {1}{R}: Each creature you control named Pack Mastiff gets +1/+0 until end of turn.

**P044d** — for `has:creature+pow<=2` the engine would bring:
**Horde Ambusher** {1}{R} — Creature — Human Berserker 2/2
> Whenever this creature blocks, it deals 1 damage to you.
> Morph—Reveal a red card in your hand. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, target creature can't block this turn.

---

### C045
**Dihada's Ploy** {1}{U}{B} — Instant
> Draw two cards, then discard a card. You gain life equal to the number of cards you've discarded this turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P045a** — for `graveyard-ability` the engine would bring:
**Rotten Reunion** {B} — Instant
> Exile up to one target card from a graveyard. Create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)
> Flashback {1}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P045b** — for `graveyard-ability` the engine would bring:
**Momentary Blink** {1}{W} — Instant
> Exile target creature you control, then return it to the battlefield under its owner's control.
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P045c** — for `mill` the engine would bring:
**Pelargir Survivor** {1}{U} — Creature — Human Peasant 1/3
> {T}: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell.
> {5}{U}, {T}: Target player mills three cards. (They put the top three cards of their library into their graveyard.)

**P045d** — for `mill` the engine would bring:
**Festerleech** {B} — Creature — Zombie Leech 1/1
> Whenever this creature deals combat damage to a player, you mill two cards.
> {1}{B}: This creature gets +2/+2 until end of turn. Activate only once each turn.

---

### C046
**Bloodline Shaman** {1}{G} — Creature — Elf Wizard Shaman 1/1
> {T}: Choose a creature type. Reveal the top card of your library. If that card is a creature card of the chosen type, put it into your hand. Otherwise, put it into your graveyard.

The engine says it looks for: `tribe-any`, `graveyard-ability`

**P046a** — for `graveyard-ability` the engine would bring:
**Thrill of the Hunt** {G} — Instant
> Target creature gets +1/+2 until end of turn.
> Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P046b** — for `graveyard-ability` the engine would bring:
**Hormagaunt Horde** {X}{G} — Creature — Tyranid 1/1
> Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
> Endless Swarm — Whenever a land you control enters, you may pay {2}{G}. If you do, return this card from your graveyard to your hand.

**P046c** — for `tribe-any` the engine would bring:
**Spinneret Sliver** {1}{G} — Creature — Sliver 2/2
> All Sliver creatures have reach.

**P046d** — for `tribe-any` the engine would bring:
**Silhana Ledgewalker** {1}{G} — Creature — Elf Rogue 1/1
> Hexproof (This creature can't be the target of spells or abilities your opponents control.)
> This creature can't be blocked except by creatures with flying.

---

### C047
**Wild Guess** {R}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards.

The engine says it looks for: `graveyard-ability`

**P047a** — for `graveyard-ability` the engine would bring:
**Firecat Blitz** {X}{R}{R} — Sorcery
> Create X 1/1 red Elemental Cat creature tokens with haste. Exile them at the beginning of the next end step.
> Flashback—{R}{R}, Sacrifice X Mountains. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P047b** — for `graveyard-ability` the engine would bring:
**Summons of Saruman** {X}{U}{R} — Sorcery
> Amass Orcs X. Mill X cards. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. (To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
> Flashback—{3}{U}{R}, Exile X cards from your graveyard.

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
**Springsage Ritual** {3}{G} — Instant
> Destroy target artifact or enchantment. You gain 4 life.

**P049b** — for `lifegain` the engine would bring:
**Cosmic Rebirth** {1}{G}{W} — Instant
> Choose target permanent card in your graveyard. If it has mana value 3 or less, you may put it onto the battlefield. If you don't put it onto the battlefield, put it into your hand.
> You gain 3 life.

---

### C050
**Beast Attack** {2}{G}{G}{G} — Instant
> Create a 4/4 green Beast creature token.
> Flashback {2}{G}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P050a** — for `mill` the engine would bring:
**Crawling Infestation** {2}{G} — Enchantment
> At the beginning of your upkeep, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
> Whenever one or more creature cards are put into your graveyard from anywhere during your turn, create a 1/1 green Insect creature token. This ability triggers only once each turn.

**P050b** — for `mill` the engine would bring:
**Tyvar, Jubilant Brawler** {1}{B}{G} — Legendary Planeswalker — Tyvar
> You may activate abilities of creatures you control as though those creatures had haste.
> +1: Untap up to one target creature.
> −2: Mill three cards, then you may return a creature card with mana value 2 or less from your graveyard to the battlefield.

**P050c** — for `discard` the engine would bring:
**Tom, Bert, and William** {3}{B}{G} — Legendary Creature — Troll 5/5
> {1}, Sacrifice another creature: Draw cards equal to the sacrificed creature's power, then discard a card.
> When Tom, Bert, and William die, if they were a creature, return them to the battlefield. They're an artifact. (They're no longer a creature.)

**P050d** — for `discard` the engine would bring:
**Erstwhile Trooper** {1}{B}{G} — Creature — Zombie Soldier 2/2
> Discard a creature card: This creature gets +2/+2 and gains trample until end of turn. Activate only once each turn.

---

### C051
**Dawn Evangel** {2}{W} — Enchantment Creature — Human Cleric 2/3
> Whenever a creature dies, if an Aura you controlled was attached to it, return target creature card with mana value 2 or less from your graveyard to your hand.

The engine says it looks for: `auras`, `has:creature+mv<=2`

**P051a** — for `auras` the engine would bring:
**Kindly Ancestor // Ancestor's Embrace** {2}{W} — Creature — Spirit // Enchantment — Aura 2/3
> Lifelink
> Disturb {1}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature has lifelink.
> If Ancestor's Embrace would be put into a graveyard from anywhere, exile it instead.

**P051b** — for `auras` the engine would bring:
**Hyena Umbra** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has first strike.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

**P051c** — for `has:creature+mv<=2` the engine would bring:
**Expedition Envoy** {W} — Creature — Human Scout Ally 2/1
> 

**P051d** — for `has:creature+mv<=2` the engine would bring:
**Lagorin, Soul of Alacria** {G}{W} — Legendary Creature — Beast Mount 1/1
> Flying
> Whenever Lagorin attacks while saddled, put a +1/+1 counter on each of up to two target Mounts and/or Vehicles.
> Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

---

### C052
**Read the Runes** {X}{U} — Instant
> Draw X cards. For each card drawn this way, discard a card unless you sacrifice a permanent.

The engine says it looks for: `sacrifice`, `graveyard-ability`

**P052a** — for `graveyard-ability` the engine would bring:
**Farm // Market** {2}{W} // {2}{U} — Instant // Sorcery
> Destroy target attacking or blocking creature. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Draw two cards, then discard two cards.

**P052b** — for `graveyard-ability` the engine would bring:
**Forbidden Alchemy** {2}{U} — Instant
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P052c** — for `sacrifice` the engine would bring:
**Bill Ferny, Bree Swindler** {1}{U} — Legendary Creature — Human Rogue 2/1
> Whenever Bill Ferny becomes blocked, choose one —
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> • Target opponent gains control of target Horse you control. If they do, remove Bill Ferny from combat and create three Treasure tokens.

**P052d** — for `sacrifice` the engine would bring:
**Confirm Suspicions** {3}{U}{U} — Instant
> Counter target spell.
> Investigate three times. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C053
**Hakim, Loreweaver** {3}{U}{U} — Legendary Creature — Human Wizard 2/4
> Flying
> {U}{U}: Return target Aura card from your graveyard to the battlefield attached to Hakim. Activate only during your upkeep and only if Hakim isn't enchanted.
> {U}{U}, {T}: Destroy all Auras attached to Hakim.

The engine says it looks for: `auras`, `discard`, `mill`

**P053a** — for `discard` the engine would bring:
**Immobilizing Ink** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature doesn't untap during its controller's untap step.
> Enchanted creature has "{1}, Discard a card: Untap this creature."

**P053b** — for `discard` the engine would bring:
**Pilfering Hawk** {1}{U} — Snow Creature — Bird 1/2
> Flying
> {S}, {T}: Draw a card, then discard a card. ({S} can be paid with one mana from a snow source.)

**P053c** — for `auras` the engine would bring:
**Combat Research** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "Whenever this creature deals combat damage to a player, draw a card."
> As long as enchanted creature is legendary, it gets +1/+1 and has ward {1}. (Whenever enchanted creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)

**P053d** — for `auras` the engine would bring:
**Wings of Hope** {W}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+3 and has flying.

---

### C054
**Axgard Artisan** {1}{R} — Creature — Dwarf Artificer 2/1
> Whenever one or more +1/+1 counters are put on this creature for the first time each turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `counter-giver`

**P054a** — for `counter-giver` the engine would bring:
**Explosive Entry** {1}{R} — Sorcery
> Destroy up to one target artifact. Put a +1/+1 counter on up to one target creature.

**P054b** — for `counter-giver` the engine would bring:
**Clockwork Dragon** {7} — Artifact Creature — Dragon 0/0
> Flying
> This creature enters with six +1/+1 counters on it.
> Whenever this creature attacks or blocks, remove a +1/+1 counter from it at end of combat.
> {3}: Put a +1/+1 counter on this creature.

---

### C055
**Incubation Sac** {G} — Artifact
> This artifact enters with three oil counters on it.
> {4}, {T}, Remove an oil counter from this artifact: Create a 3/3 colorless Phyrexian Golem artifact creature token. Activate only as a sorcery.

The engine says it looks for: `oil`, `proliferate`

**P055a** — for `oil` the engine would bring:
**Predation Steward** {1}{G} — Creature — Phyrexian Elf Warrior 2/2
> This creature enters with two oil counters on it.
> {2}{G}, {T}, Remove an oil counter from this creature: Target creature gets +2/+2 until end of turn. Activate only as a sorcery.

**P055b** — for `oil` the engine would bring:
**Lattice-Blade Mantis** {3}{G} — Creature — Phyrexian Insect 4/3
> This creature enters with two oil counters on it.
> Whenever this creature attacks, you may remove an oil counter from it. If you do, untap it and it gets +1/+1 until end of turn.

**P055c** — for `proliferate` the engine would bring:
**Contagion Clasp** {2} — Artifact
> When this artifact enters, put a -1/-1 counter on target creature.
> {4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P055d** — for `proliferate` the engine would bring:
**Expand the Sphere** {3}{G} — Sorcery
> Look at the top six cards of your library. Put up to two land cards from among them onto the battlefield tapped and the rest on the bottom of your library in a random order. If you put fewer than two lands onto the battlefield this way, proliferate a number of times equal to the difference. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C056
**Filigree Sages** {3}{U} — Artifact Creature — Vedalken Wizard 2/3
> {2}{U}: Untap target artifact.

The engine says it looks for: `artifacts`

**P056a** — for `artifacts` the engine would bring:
**Steel Overseer** {2} — Artifact Creature — Construct 1/1
> {T}: Put a +1/+1 counter on each artifact creature you control.

**P056b** — for `artifacts` the engine would bring:
**Filigree Attendant** {2}{U}{U} — Artifact Creature — Homunculus */3
> Flying
> Filigree Attendant's power is equal to the number of artifacts you control.

---

### C057
**Tinybones, Pocket Nuisance** {2}{B} — Legendary Creature — Skeleton Rogue 2/1
> When Tinybones enters, each opponent discards a card.
> Whenever a player discards one or more cards, Tinybones deals 1 damage to each opponent.

The engine says it looks for: `discard`, `opp-discard`

**P057a** — for `discard` the engine would bring:
**Heir of Falkenrath // Heir to the Night** {1}{B} — Creature — Vampire // Creature — Vampire Berserker 2/1
> Discard a card: Transform this creature. Activate only once each turn. // Flying

**P057b** — for `discard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P057c** — for `opp-discard` the engine would bring:
**Drill Bit** {2}{B} — Sorcery
> Spectacle {B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
> Target player reveals their hand. You choose a nonland card from it. That player discards that card.

**P057d** — for `opp-discard` the engine would bring:
**Soul Search** {W}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. Exile that card. If the card's mana value is 1 or less, create a 1/1 white and black Spirit creature token with flying.

---

### C058
**Surge to Victory** {4}{R}{R} — Sorcery
> Exile target instant or sorcery card from your graveyard. Creatures you control get +X/+0 until end of turn, where X is that card's mana value. Whenever a creature you control deals combat damage to a player this turn, copy the exiled card. You may cast the copy without paying its mana cost.

The engine says it looks for: `spells`

**P058a** — for `spells` the engine would bring:
**Searing Barrage** {4}{R} — Instant
> Searing Barrage deals 5 damage to target creature.
> Adamant — If at least three red mana was spent to cast this spell, Searing Barrage deals 3 damage to that creature's controller.

**P058b** — for `spells` the engine would bring:
**Ancient Grudge** {1}{R} — Instant
> Destroy target artifact.
> Flashback {G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C059
**Celestial Enforcer** {2}{W} — Creature — Human Cleric 2/3
> {1}{W}, {T}: Tap target creature. Activate only if you control a creature with flying.

The engine says it looks for: `fliers`

**P059a** — for `fliers` the engine would bring:
**War Falcon** {W} — Creature — Bird 2/1
> Flying
> This creature can't attack unless you control a Knight or a Soldier.

**P059b** — for `fliers` the engine would bring:
**Amazing Spider-Girl** {3}{W}{W} — Legendary Creature — Spider Human Hero 5/4
> Web-slinging {2}{W} (You may cast this spell for {2}{W} if you also return a tapped creature you control to its owner's hand.)
> Flying, vigilance

---

### C060
**Kalastria Highborn** {B}{B} — Creature — Vampire Shaman 2/2
> Whenever this creature or another Vampire you control dies, you may pay {B}. If you do, target player loses 2 life and you gain 2 life.

The engine says it looks for: `tribe-vampire`, `sac-outlet`

**P060a** — for `tribe-vampire` the engine would bring:
**Zagras, Thief of Heartbeats** {4}{B}{R} — Legendary Creature — Vampire Rogue 4/4
> This spell costs {1} less to cast for each creature in your party.
> Flying, deathtouch, haste
> Other creatures you control have deathtouch.
> Whenever a creature you control deals combat damage to a planeswalker, destroy that planeswalker.

**P060b** — for `tribe-vampire` the engine would bring:
**Stensian Sanguinist // Exsanguinate** {1}{B} // {X}{B}{B} — Creature — Vampire Cleric // Sorcery 2/2
> Whenever you attack, target creature gains deathtouch until end of turn. Whenever that creature deals combat damage to a player this combat, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Each opponent loses X life. You gain life equal to the life lost this way.

**P060c** — for `sac-outlet` the engine would bring:
**Vermin Gorger** {1}{B} — Creature — Vampire 2/2
> {T}, Sacrifice another creature: Each opponent loses 2 life and you gain 2 life.

**P060d** — for `sac-outlet` the engine would bring:
**Priest of Forgotten Gods** {1}{B} — Creature — Human Cleric 1/2
> {T}, Sacrifice two other creatures: Any number of target players each lose 2 life and sacrifice a creature of their choice. You add {B}{B} and draw a card. (Activate only as an instant.)

---

### C061
**Brood of Cockroaches** {1}{B} — Creature — Insect 1/1
> When this creature is put into your graveyard from the battlefield, at the beginning of the next end step, you lose 1 life and return this card to your hand.

The engine says it looks for: `sac-outlet`

**P061a** — for `sac-outlet` the engine would bring:
**Chittering Witch** {3}{B} — Creature — Human Warlock 2/2
> When this creature enters, create a number of 1/1 black Rat creature tokens equal to the number of opponents you have.
> {1}{B}, Sacrifice a creature: Target creature gets -2/-2 until end of turn.

**P061b** — for `sac-outlet` the engine would bring:
**Fiend Artisan** {B/G}{B/G} — Creature — Nightmare 1/1
> This creature gets +1/+1 for each creature card in your graveyard.
> {X}{B/G}, {T}, Sacrifice another creature: Search your library for a creature card with mana value X or less, put it onto the battlefield, then shuffle. Activate only as a sorcery.

---

### C062
**Farideh, Devil's Chosen** {2}{U}{R} — Legendary Creature — Tiefling Warlock 3/3
> Dark One's Own Luck — Whenever you roll one or more dice, Farideh gains flying and menace until end of turn. If any of those results was 10 or higher, draw a card.

The engine says it looks for: `dice`

**P062a** — for `dice` the engine would bring:
**Chaos Channeler** {2}{R}{R} — Creature — Human Shaman 4/3
> Wild Magic Surge — Whenever this creature attacks, roll a d20.
> 1—9 | Exile the top card of your library. You may play it this turn.
> 10—19 | Exile the top two cards of your library. You may play them this turn.
> 20 | Exile the top three cards of your library. You may play them this turn.

**P062b** — for `dice` the engine would bring:
**Djinni Windseer** {3}{U} — Creature — Djinn 3/3
> Flying
> When this creature enters, roll a d20.
> 1—9 | Scry 1.
> 10—19 | Scry 2.
> 20 | Scry 3.

---

### C063
**Vadrik, Astral Archmage** {1}{U}{R} — Legendary Creature — Human Wizard 1/2
> If it's neither day nor night, it becomes day as Vadrik enters.
> Instant and sorcery spells you cast cost {X} less to cast, where X is Vadrik's power.
> Whenever day becomes night or night becomes day, put a +1/+1 counter on Vadrik.

The engine says it looks for: `spells`, `buff`

**P063a** — for `spells` the engine would bring:
**Scent of Cinder** {1}{R} — Sorcery
> Reveal any number of red cards in your hand. Scent of Cinder deals X damage to any target, where X is the number of cards revealed this way.

**P063b** — for `spells` the engine would bring:
**Shimmering Mirage** {1}{U} — Instant
> Target land becomes the basic land type of your choice until end of turn.
> Draw a card.

**P063c** — for `buff` the engine would bring:
**Mask of Avacyn** {2} — Artifact — Equipment
> Equipped creature gets +1/+2 and has hexproof. (It can't be the target of spells or abilities your opponents control.)
> Equip {3}

**P063d** — for `buff` the engine would bring:
**Otherworldly Outburst** {R} — Instant
> Target creature gets +1/+0 until end of turn. When that creature dies this turn, create a 3/2 colorless Eldrazi Horror creature token.

---

### C064
**Thopter Architect** {3}{W} — Creature — Human Artificer 2/3
> Whenever an artifact you control enters, target creature gains flying until end of turn.

The engine says it looks for: `artifacts`, `saboteur`

**P064a** — for `artifacts` the engine would bring:
**Esper Stormblade** {W/B}{U} — Artifact Creature — Vedalken Wizard 2/1
> As long as you control another multicolored permanent, this creature gets +1/+1 and has flying.

**P064b** — for `artifacts` the engine would bring:
**Goblin Firebomb** {1} — Artifact
> Flash
> {7}, {T}, Sacrifice this artifact: Destroy target permanent.

**P064c** — for `saboteur` the engine would bring:
**Attentive Skywarden** {2}{W} — Creature — Phyrexian Kor 2/2
> Flying
> Whenever this creature deals combat damage to a player or battle, transform up to one target Incubator token you control.

**P064d** — for `saboteur` the engine would bring:
**Emissary of Hope** {1}{W}{W} — Creature — Spirit 2/1
> Flying
> Whenever this creature deals combat damage to a player, you gain 1 life for each artifact that player controls.

---

### C065
**Mausoleum Wanderer** {U} — Creature — Spirit 1/1
> Flying
> Whenever another Spirit you control enters, this creature gets +1/+1 until end of turn.
> Sacrifice this creature: Counter target instant or sorcery spell unless its controller pays {X}, where X is this creature's power.

The engine says it looks for: `tribe-spirit`

**P065a** — for `tribe-spirit` the engine would bring:
**The Unspeakable** {6}{U}{U}{U} — Legendary Creature — Spirit 6/7
> Flying, trample
> Whenever The Unspeakable deals combat damage to a player, you may return target Arcane card from your graveyard to your hand.

**P065b** — for `tribe-spirit` the engine would bring:
**Lantern Spirit** {2}{U} — Creature — Spirit 2/1
> Flying
> {U}: Return this creature to its owner's hand.

---

### C066
**Arvinox, the Mind Flail** {4}{B}{B}{B} — Legendary Enchantment Creature — Horror 9/9
> Arvinox isn't a creature unless you control three or more permanents you don't own.
> At the beginning of your end step, exile the bottom card of each opponent's library face down. For as long as those cards remain exiled, you may look at them, you may cast permanent spells from among them, and you may spend mana as though it were mana of any color to cast those spells.

The engine says it looks for: `steal`

**P066a** — for `steal` the engine would bring:
**In Thrall to the Pit** {3}{R} — Sorcery
> Kicker {2}{B} (You may pay an additional {2}{B} as you cast this spell.)
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. If this spell was kicked, sacrifice that creature at the beginning of the next end step.

**P066b** — for `steal` the engine would bring:
**The Trickster-God's Heist** {2}{U}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You may exchange control of two target creatures.
> II — You may exchange control of two target nonbasic, noncreature permanents that share a card type.
> III — Target player loses 3 life and you gain 3 life.

---

### C067
**Krond the Dawn-Clad** {G}{G}{G}{W}{W}{W} — Legendary Creature — Archon 6/6
> Flying, vigilance
> Whenever Krond attacks, if it's enchanted, exile target permanent.

The engine says it looks for: `enchantments`, `auras`

**P067a** — for `enchantments` the engine would bring:
**Suspension Field** {1}{W} — Enchantment
> When this enchantment enters, you may exile target creature with toughness 3 or greater until this enchantment leaves the battlefield. (That creature returns under its owner's control.)

**P067b** — for `enchantments` the engine would bring:
**Summon: Choco/Mog** {2}{W} — Enchantment Creature — Saga Bird Moogle 3/3
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III, IV — Stampede! — Other creatures you control get +1/+0 until end of turn.

**P067c** — for `auras` the engine would bring:
**Ethereal Armor** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 for each enchantment you control and has first strike.

**P067d** — for `auras` the engine would bring:
**Zealot's Conviction** {W} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets +1/+1.
> Corrupted — As long as an opponent has three or more poison counters, enchanted creature gets an additional +1/+0 and has first strike.

---

### C068
**Topiary Lecturer** {2}{G} — Creature — Elf Druid 1/2
> Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
> {T}: Add an amount of {G} equal to this creature's power.

The engine says it looks for: `counters`

**P068a** — for `counters` the engine would bring:
**Slithering Cryptid** {2}{G/U} — Creature — Fish Mutant 2/3
> When this creature enters, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

**P068b** — for `counters` the engine would bring:
**Tendril of the Mycotyrant** {1}{G} — Creature — Fungus Wizard 2/2
> {5}{G}{G}: Put seven +1/+1 counters on target noncreature land you control. It becomes a 0/0 Fungus creature with haste. It's still a land.

---

### C069
**Edgar, Moonlit Sovereign** {3}{G}{G} — Legendary Creature — Werewolf Noble 4/4
> Flash
> At the beginning of your end step, if you didn't cast a spell this turn, put two +1/+1 counters on Edgar.
> {4}{G}: Put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

The engine says it looks for: `counters`

**P069a** — for `counters` the engine would bring:
**Nath's Elite** {4}{G} — Creature — Elf Warrior 4/2
> All creatures able to block this creature do so.
> When this creature enters, clash with an opponent. If you win, put a +1/+1 counter on this creature. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

**P069b** — for `counters` the engine would bring:
**Biomathematician** {1}{G}{U} — Creature — Human Wizard 2/2
> When this creature enters, create a 0/0 green and blue Fractal creature token. Put a +1/+1 counter on each Fractal you control.

---

### C070
**Sword of Once and Future** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has protection from blue and from black.
> Whenever equipped creature deals combat damage to a player, surveil 2. Then you may cast an instant or sorcery spell with mana value 2 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.
> Equip {2}

The engine says it looks for: `has:instant|sorcery+mv<=2`, `second-spell`, `mill`

**P070a** — for `has:instant|sorcery+mv<=2` the engine would bring:
**Reject** {1}{U} — Instant
> Counter target creature or planeswalker spell unless its controller pays {3}. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

**P070b** — for `has:instant|sorcery+mv<=2` the engine would bring:
**Piercing Rays** {1}{W} — Sorcery
> Exile target tapped creature.
> Forecast — {2}{W}, Reveal this card from your hand: Tap target untapped creature. (Activate this ability only during your upkeep and only once each turn.)

**P070c** — for `mill` the engine would bring:
**Nezumi Freewheeler // Hideous Fleshwheeler** {3}{B} — Creature — Rat Samurai // Creature — Phyrexian Rat 3/3
> Menace
> When this creature enters, each player mills three cards. (To mill three cards, a player puts the top three cards of their library into their graveyard.)
> {5}{W/P}: Transform this creature. Activate only as a sorcery. ({W/P} can be paid with either {W} or 2 life.) // Menace (This creature can't be blocked except by two or more creatures.)
> When this creature transforms into Hideous Fleshwheeler, put target permanent card with mana value 2 or less from a graveyard onto the battlefield under your control.

**P070d** — for `mill` the engine would bring:
**Tawnos, Solemn Survivor** {1}{U} — Legendary Creature — Human Artificer 1/3
> {2}, {T}: Create a token that's a copy of up to one target artifact token you control. Mill two cards.
> {1}{W}{U}{B}, {T}, Sacrifice two artifact tokens, Exile an artifact or creature card from your graveyard: Create a token that's a copy of the exiled card, except it's an artifact in addition to its other types. Activate only as a sorcery.
