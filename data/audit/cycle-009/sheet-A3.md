# Pairing audit cycle-009, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-009/A3.txt.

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
**Erstwhile Trooper** {1}{B}{G} — Creature — Zombie Soldier 2/2
> Discard a creature card: This creature gets +2/+2 and gains trample until end of turn. Activate only once each turn.

The engine says it looks for: `reanimation`, `graveyard-ability`

**P001a** — for `reanimation` the engine would bring:
**Ascent of the Worthy** {1}{W}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Choose a creature you control. Until your next turn, all damage that would be dealt to creatures you control is dealt to that creature instead.
> III — Return target creature card from your graveyard to the battlefield with a flying counter on it. That creature is an Angel Warrior in addition to its other types.

**P001b** — for `reanimation` the engine would bring:
**No One Left Behind** {4}{B} — Sorcery
> This spell costs {3} less to cast if it targets a creature card with mana value 3 or less.
> Return target creature card from your graveyard to the battlefield.

**P001c** — for `graveyard-ability` the engine would bring:
**Bladewing's Thrall** {2}{B}{B} — Creature — Zombie 3/3
> This creature has flying as long as you control a Dragon.
> When a Dragon enters, you may return this card from your graveyard to the battlefield.

**P001d** — for `graveyard-ability` the engine would bring:
**Dregscape Sliver** {1}{B} — Creature — Sliver 2/2
> Each Sliver creature card in your graveyard has unearth {2}.
> Unearth {2} ({2}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C002
**Urborg Panther** {2}{B} — Creature — Nightstalker Cat 2/2
> {B}, Sacrifice this creature: Destroy target creature blocking it.
> Sacrifice a creature named Feral Shadow, a creature named Breathstealer, and this creature: Search your library for a card named Spirit of the Night, put that card onto the battlefield, then shuffle.

The engine says it looks for: `death-trigger`, `tokens`, `card:Feral_Shadow`, `card:Breathstealer`, `card:Spirit_of_the_Night`

**P002a** — for `card:Feral_Shadow` the engine would bring:
**Feral Shadow** {2}{B} — Creature — Nightstalker 2/1
> Flying

**P002c** — for `card:Spirit_of_the_Night` the engine would bring:
**Spirit of the Night** {6}{B}{B}{B} — Legendary Creature — Demon Spirit 6/5
> Flying, trample, haste, protection from black
> Spirit of the Night has first strike as long as it's attacking.

**P002e** — for `card:Breathstealer` the engine would bring:
**Breathstealer** {2}{B} — Creature — Nightstalker 2/2
> {B}: This creature gets +1/-1 until end of turn.

---

### C003
**Companion of the Trials** {2}{W} — Creature — Bird Soldier 2/2
> Flying
> {1}{W}: Untap target creature. Activate only if you control a Gideon planeswalker.

The engine says it looks for: `tap-ability`, `has:planeswalker+gideon`

**P003a** — for `tap-ability` the engine would bring:
**Clockwork Vorrac** {5} — Artifact Creature — Boar Beast 0/0
> Trample
> This creature enters with four +1/+1 counters on it.
> Whenever this creature attacks or blocks, remove a +1/+1 counter from it at end of combat.
> {T}: Put a +1/+1 counter on this creature.

**P003b** — for `tap-ability` the engine would bring:
**Assembly-Worker** {3} — Artifact Creature — Assembly-Worker 2/2
> {T}: Target Assembly-Worker creature gets +1/+1 until end of turn.

**P003c** — for `has:planeswalker+gideon` the engine would bring:
**Gideon Jura** {3}{W}{W} — Legendary Planeswalker — Gideon
> +2: During target opponent's next turn, creatures that player controls attack Gideon Jura if able.
> −2: Destroy target tapped creature.
> 0: Until end of turn, Gideon Jura becomes a 6/6 Human Soldier creature that's still a planeswalker. Prevent all damage that would be dealt to him this turn.

**P003d** — for `has:planeswalker+gideon` the engine would bring:
**Gideon, Ally of Zendikar** {2}{W}{W} — Legendary Planeswalker — Gideon
> +1: Until end of turn, Gideon becomes a 5/5 Human Soldier Ally creature with indestructible that's still a planeswalker. Prevent all damage that would be dealt to him this turn.
> 0: Create a 2/2 white Knight Ally creature token.
> −4: You get an emblem with "Creatures you control get +1/+1."

---

### C004
**Contaminant Grafter** {4}{G} — Creature — Phyrexian Druid 5/5
> Trample, toxic 1
> Whenever one or more creatures you control deal combat damage to one or more players, proliferate.
> Corrupted — At the beginning of your end step, if an opponent has three or more poison counters, draw a card, then you may put a land card from your hand onto the battlefield.

The engine says it looks for: `counters`, `poison`

**P004a** — for `poison` the engine would bring:
**Carrion Call** {3}{G} — Instant
> Create two 1/1 green Phyrexian Insect creature tokens with infect. (They deal damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P004b** — for `poison` the engine would bring:
**Tyrranax Atrocity** {3}{G}{G} — Creature — Phyrexian Dinosaur 4/4
> Haste
> Toxic 3 (Players dealt combat damage by this creature also get three poison counters.)

**P004c** — for `counters` the engine would bring:
**Wildwood Mentor** {2}{G} — Creature — Treefolk 1/1
> Whenever a token you control enters, put a +1/+1 counter on this creature.
> Whenever this creature attacks, another target attacking creature gets +X/+X until end of turn, where X is this creature's power.

**P004d** — for `counters` the engine would bring:
**Restorative Technique** {2}{G} — Sorcery
> Target player gains 2 life, then searches their library for a basic land card, puts it onto the battlefield tapped, then shuffles. Put a +1/+1 counter on up to one target creature.

---

### C005
**Dauntless Unity** {1}{W} — Instant
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> Creatures you control get +1/+1 until end of turn. If this spell was kicked, those creatures get +2/+1 until end of turn instead.

The engine says it looks for: `tokens`

**P005a** — for `tokens` the engine would bring:
**Raise the Alarm** {1}{W} — Instant
> Create two 1/1 white Soldier creature tokens.

**P005b** — for `tokens` the engine would bring:
**Extricator of Sin // Extricator of Flesh** {2}{W} — Creature — Human Cleric // Creature — Eldrazi Horror 0/3
> When this creature enters, you may sacrifice another permanent. If you do, create a 3/2 colorless Eldrazi Horror creature token.
> Delirium — At the beginning of your upkeep, if there are four or more card types among cards in your graveyard, transform this creature. // Eldrazi you control have vigilance.
> {2}, {T}, Sacrifice a non-Eldrazi creature: Create a 3/2 colorless Eldrazi Horror creature token.

---

### C006
**Scarscale Ritual** {1}{U/B} — Sorcery
> As an additional cost to cast this spell, put a -1/-1 counter on a creature you control.
> Draw two cards.

The engine says it looks for: `minus-counters`, `tokens`

**P006a** — for `minus-counters` the engine would bring:
**Antler Skulkin** {5} — Artifact Creature — Scarecrow 3/3
> {2}: Target white creature gains persist until end of turn. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P006b** — for `minus-counters` the engine would bring:
**Cultbrand Cinder** {4}{B/R} — Creature — Elemental Shaman 3/3
> When this creature enters, put a -1/-1 counter on target creature.

**P006c** — for `tokens` the engine would bring:
**Tivash, Gloom Summoner** {4}{B} — Legendary Creature — Human Warlock 4/4
> Lifelink
> At the beginning of your end step, if you gained life this turn, you may pay X life, where X is the amount of life you gained this turn. If you do, create an X/X black Demon creature token with flying.

**P006d** — for `tokens` the engine would bring:
**Phyrexian Warhorse** {3}{B} — Creature — Phyrexian Horse 3/3
> Kicker {W} (You may pay an additional {W} as you cast this spell.)
> When this creature enters, if it was kicked, create a 1/1 white Soldier creature token.
> {1}, Sacrifice another creature: This creature gets +2/+1 until end of turn.

---

### C007
**Grapeshot** {1}{R} — Sorcery
> Grapeshot deals 1 damage to any target.
> Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

The engine says it looks for: `spells`, `second-spell`

**P007a** — for `second-spell` the engine would bring:
**Boltfire** {R} — Sorcery
> Boltfire deals 2 damage to any target.
> Flashforward {4}{R} (You may cast this card from exile for its flashforward cost. Then put it on the bottom of your library.)

**P007b** — for `second-spell` the engine would bring:
**Collateral Damage** {R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Collateral Damage deals 3 damage to any target.

**P007c** — for `spells` the engine would bring:
**Hordeling Outburst** {1}{R}{R} — Sorcery
> Create three 1/1 red Goblin creature tokens.

**P007d** — for `spells` the engine would bring:
**Gravitic Punch** {3}{R} — Sorcery
> Target creature you control deals damage equal to its power to target player.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

---

### C008
**Calix, Guided by Fate** {1}{G}{W} — Legendary Enchantment Creature — Human Druid 2/2
> Constellation — Whenever Calix or another enchantment you control enters, put a +1/+1 counter on target creature.
> Whenever Calix or an enchanted creature you control deals combat damage to a player, you may create a token that's a copy of a nonlegendary enchantment you control. Do this only once each turn.

The engine says it looks for: `enchantments`

**P008a** — for `enchantments` the engine would bring:
**Nylea's Presence** {1}{G} — Enchantment — Aura
> Enchant land
> When this Aura enters, draw a card.
> Enchanted land is every basic land type in addition to its other types.

**P008b** — for `enchantments` the engine would bring:
**Deathreap Ritual** {2}{B}{G} — Enchantment
> Morbid — At the beginning of each end step, if a creature died this turn, you may draw a card.

---

### C009
**Arvinox, the Mind Flail** {4}{B}{B}{B} — Legendary Enchantment Creature — Horror 9/9
> Arvinox isn't a creature unless you control three or more permanents you don't own.
> At the beginning of your end step, exile the bottom card of each opponent's library face down. For as long as those cards remain exiled, you may look at them, you may cast permanent spells from among them, and you may spend mana as though it were mana of any color to cast those spells.

The engine says it looks for: `steal`

**P009a** — for `steal` the engine would bring:
**Murderous Spoils** {5}{B} — Instant
> Destroy target nonblack creature. It can't be regenerated. You gain control of all Equipment that were attached to it. (This effect lasts indefinitely.)

**P009b** — for `steal` the engine would bring:
**Eriette's Tempting Apple** {4} — Legendary Artifact — Food
> When Eriette's Tempting Apple enters, gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.
> {2}, {T}, Sacrifice Eriette's Tempting Apple: You gain 3 life.
> {2}, {T}, Sacrifice Eriette's Tempting Apple: Target opponent loses 3 life.

---

### C010
**Mortarpod** {2} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +0/+1 and has "Sacrifice this creature: This creature deals 1 damage to any target."
> Equip {2}

The engine says it looks for: `death-trigger`, `tokens`

**P010a** — for `tokens` the engine would bring:
**Regna, the Redeemer** {5}{W} — Legendary Creature — Angel 4/4
> Partner with Krav, the Unredeemed (When this creature enters, target player may put Krav into their hand from their library, then shuffle.)
> Flying
> At the beginning of each end step, if your team gained life this turn, create two 1/1 white Warrior creature tokens.

**P010b** — for `tokens` the engine would bring:
**Coursers' Accord** {4}{G}{W} — Sorcery
> Create a 3/3 green Centaur creature token, then populate. (Create a token that's a copy of a creature token you control.)

**P010c** — for `death-trigger` the engine would bring:
**Dwarven Castle Guard** {1}{W} — Creature — Dwarf Soldier 2/1
> When this creature dies, create a 1/1 colorless Hero creature token.

**P010d** — for `death-trigger` the engine would bring:
**Indebted Spirit** {W} — Enchantment Creature — Spirit 1/1
> Bestow {2}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Afterlife 1 (When this permanent is put into a graveyard from the battlefield, create a 1/1 white and black Spirit creature token with flying.)
> Enchanted creature gets +1/+1 and has afterlife 1.

---

### C011
**Hero of Precinct One** {1}{W} — Creature — Human Warrior 2/2
> Whenever you cast a multicolored spell, create a 1/1 white Human creature token.

The engine says it looks for: `gold`

**P011a** — for `gold` the engine would bring:
**Sigardian Paladin** {2}{G}{W} — Creature — Human Knight 4/4
> As long as you've put one or more +1/+1 counters on a creature this turn, this creature has trample and lifelink.
> {1}{G}{W}: Target creature you control with a +1/+1 counter on it gains trample and lifelink until end of turn.

**P011b** — for `gold` the engine would bring:
**Grasping Thrull** {3}{W}{B} — Creature — Thrull 3/3
> Flying
> When this creature enters, it deals 2 damage to each opponent and you gain 2 life.

---

### C012
**Doc Samson, Super Psychiatrist** {4}{G} — Legendary Creature — Gamma Doctor Hero 3/6
> If you would put one or more counters on a permanent you control, put that many plus one of each of those kinds of counters on that permanent instead.
> {T}: Add X mana of any one color, where X is Doc Samson's power.

The engine says it looks for: `counters`, `proliferate`

**P012a** — for `proliferate` the engine would bring:
**Glistening Sphere** {3} — Artifact
> This artifact enters tapped.
> When this artifact enters, proliferate.
> {T}: Add one mana of any color.
> Corrupted — {T}: Add three mana of any one color. Activate only if an opponent has three or more poison counters.

**P012b** — for `proliferate` the engine would bring:
**Expand the Sphere** {3}{G} — Sorcery
> Look at the top six cards of your library. Put up to two land cards from among them onto the battlefield tapped and the rest on the bottom of your library in a random order. If you put fewer than two lands onto the battlefield this way, proliferate a number of times equal to the difference. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P012c** — for `counters` the engine would bring:
**Vigorbloom Vanguard // Seed Suture** {1}{G/W} // {G/W} — Creature — Troll Druid // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> Each creature you control with a +1/+1 counter on it has vigilance. // Put a +1/+1 counter on target creature. You gain 1 life.

**P012d** — for `counters` the engine would bring:
**Inspired Tethermage** {2}{G} — Creature — Elf Warrior 3/2
> Whenever you put one or more loyalty counters on a planeswalker, put a +1/+1 counter on this creature.
> {6}: Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

---

### C013
**Blightbelly Rat** {1}{B} — Creature — Phyrexian Rat 2/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `poison`, `sac-outlet`, `counters`

**P013a** — for `poison` the engine would bring:
**Pestilent Syphoner** {1}{B} — Creature — Phyrexian Insect 1/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)

**P013b** — for `poison` the engine would bring:
**Virulent Wound** {B} — Instant
> Put a -1/-1 counter on target creature. When that creature dies this turn, its controller gets a poison counter.

**P013c** — for `counters` the engine would bring:
**Bloodflow Connoisseur** {2}{B} — Creature — Vampire 1/1
> Sacrifice a creature: Put a +1/+1 counter on this creature.

**P013d** — for `counters` the engine would bring:
**Myr Scrapling** {1} — Artifact Creature — Myr 1/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.

**P013e** — for `sac-outlet` the engine would bring:
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

**P013f** — for `sac-outlet` the engine would bring:
**Acolyte of Aclazotz** {2}{B} — Creature — Vampire Cleric 1/4
> {T}, Sacrifice another creature or artifact: Each opponent loses 1 life and you gain 1 life.

---

### C014
**Cacophodon** {3}{G} — Creature — Dinosaur 2/5
> Enrage — Whenever this creature is dealt damage, untap target permanent.

The engine says it looks for: `tap-ability`

**P014a** — for `tap-ability` the engine would bring:
**Whisperer of the Wilds** {1}{G} — Creature — Human Shaman 0/2
> {T}: Add {G}.
> Ferocious — {T}: Add {G}{G}. Activate only if you control a creature with power 4 or greater.

**P014b** — for `tap-ability` the engine would bring:
**Heartwood Crafter // Soul Tether** {G} // {2}{R/G} — Creature — Elf Artificer // Sorcery 1/1
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}: Add {C}. This mana can't be spent to cast spells from your hand. // Create a Heartwood token. (It's a red and green artifact with "{T}: Add {R} or {G}.")

---

### C015
**Mutant's Prey** {G} — Instant
> Target creature you control with a +1/+1 counter on it fights target creature an opponent controls. (Each deals damage equal to its power to the other.)

The engine says it looks for: `counters`

**P015a** — for `counters` the engine would bring:
**Iron Apprentice** {1} — Artifact Creature — Construct 0/0
> This creature enters with a +1/+1 counter on it.
> When this creature dies, if it had counters on it, put those counters on target creature you control.

**P015b** — for `counters` the engine would bring:
**Kinetic Ooze** {X}{G} — Creature — Ooze 0/0
> This creature enters with X +1/+1 counters on it.
> When this creature enters, destroy up to one target artifact or enchantment with mana value X or less. If X is 5 or more, you draw a card. If X is 10 or more, double the number of +1/+1 counters on any number of other target creatures.

---

### C016
**Icatian Crier** {2}{W} — Creature — Human Spellshaper 1/1
> {1}{W}, {T}, Discard a card: Create two 1/1 white Citizen creature tokens.

The engine says it looks for: `graveyard-ability`

**P016a** — for `graveyard-ability` the engine would bring:
**Molten Note** {X}{R}{W} — Sorcery
> Molten Note deals damage to target creature equal to the amount of mana spent to cast this spell. Untap all creatures you control.
> Flashback {6}{R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P016b** — for `graveyard-ability` the engine would bring:
**Rite of the Moth** {1}{W}{B}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)
> Flashback {3}{W}{W}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C017
**Moira Brown, Guide Author** {1}{R}{W} — Legendary Creature — Human Citizen 2/3
> When Moira Brown enters, create a colorless Book Equipment artifact token named Wasteland Survival Guide with "Equipped creature gets +1/+1 for each quest counter among permanents you control" and equip {1}.
> Whenever you attack, put a quest counter on target nonland permanent you control.

The engine says it looks for: `proliferate`

**P017a** — for `proliferate` the engine would bring:
**Filigree Vector** {3}{W} — Artifact Creature — Phyrexian Construct 1/1
> When this creature enters, put a +1/+1 counter on each of any number of target creatures and a charge counter on each of any number of target artifacts.
> {1}, {T}, Sacrifice another artifact: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P017b** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

---

### C018
**Shambling Suit** {3} — Artifact Creature — Construct */3
> Shambling Suit's power is equal to the number of artifacts and/or enchantments you control.

The engine says it looks for: `artifacts`, `enchantments`

**P018a** — for `enchantments` the engine would bring:
**Merseine** {2}{U}{U} — Enchantment — Aura
> Enchant creature
> This Aura enters with three net counters on it.
> Enchanted creature doesn't untap during its controller's untap step if this Aura has a net counter on it.
> Pay enchanted creature's mana cost: Remove a net counter from this Aura. Only the controller of the enchanted creature may activate this ability.

**P018b** — for `enchantments` the engine would bring:
**Well of Ideas** {5}{U} — Enchantment
> When this enchantment enters, draw two cards.
> At the beginning of each other player's draw step, that player draws an additional card.
> At the beginning of your draw step, draw two additional cards.

**P018c** — for `artifacts` the engine would bring:
**Experimental Armor** {2}{R} — Artifact — Equipment
> Equipped creature gets +1/+1 and has flying and haste. (It can't be blocked except by creatures with flying or reach. It can attack and {T} as soon as it comes under your control.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P018d** — for `artifacts` the engine would bring:
**Gimli's Axe** {2}{R} — Artifact — Equipment
> Equipped creature gets +3/+0.
> As long as equipped creature is legendary, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C019
**War Historian** {2}{G} — Creature — Human Monk 3/3
> Reach
> This creature has indestructible as long as it attacked a battle this turn.

The engine says it looks for: `has:battle`

**P019a** — for `has:battle` the engine would bring:
**Invasion of Lorwyn // Winnowing Forces** {4}{B}{G} — Battle — Siege // Creature — Elf Warrior
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, destroy target non-Elf creature an opponent controls with power X or less, where X is the number of lands you control. // Winnowing Forces's power and toughness are each equal to the number of lands you control.

**P019b** — for `has:battle` the engine would bring:
**Invasion of Zendikar // Awakened Skyclave** {3}{G} — Battle — Siege // Creature — Elemental
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle. // Vigilance, haste
> As long as this creature is on the battlefield, it's a land in addition to its other types.
> {T}: Add one mana of any color.

---

### C020
**Dream Spoilers** {3}{B} — Creature — Faerie Warlock 2/2
> Flying
> Whenever you cast a spell during an opponent's turn, up to one target creature an opponent controls gets -1/-1 until end of turn.

The engine says it looks for: `flash`

**P020a** — for `flash` the engine would bring:
**Fatal Push** {B} — Instant
> Destroy target creature if it has mana value 2 or less.
> Revolt — Destroy that creature if it has mana value 4 or less instead if a permanent left the battlefield under your control this turn.

**P020b** — for `flash` the engine would bring:
**Breath of Malfegor** {3}{B}{R} — Instant
> Breath of Malfegor deals 5 damage to each opponent.

---

### C121
**Bog-Strider Ash** {3}{G} — Creature — Treefolk Shaman 2/4
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> Whenever a player casts a Goblin spell, you may pay {G}. If you do, you gain 2 life.

The engine says it looks for: `has:goblin`

**P121a** — for `has:goblin` the engine would bring:
**Gravel-Hide Goblin** {1}{R} — Creature — Goblin Shaman 2/1
> {3}{G}: This creature gets +2/+2 until end of turn.

**P121b** — for `has:goblin` the engine would bring:
**Moritte of the Frost** {2}{G}{U}{U} — Legendary Snow Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> You may have Moritte enter as a copy of a permanent you control, except it's legendary and snow in addition to its other types and, if it's a creature, it enters with two additional +1/+1 counters on it and has changeling.

---

### C122
**Essence Flux** {U} — Instant
> Exile target creature you control, then return that card to the battlefield under its owner's control. If it's a Spirit, put a +1/+1 counter on it.

The engine says it looks for: `etb`, `tribe-spirit`

**P122a** — for `tribe-spirit` the engine would bring:
**Jetting Glasskite** {4}{U}{U} — Creature — Spirit 4/4
> Flying
> Whenever this creature becomes the target of a spell or ability for the first time each turn, counter that spell or ability.

**P122b** — for `tribe-spirit` the engine would bring:
**Searchlight Companion** {3} — Artifact Creature — Drone 1/1
> Flying
> When this creature enters, create a 1/1 colorless Spirit creature token.

**P122c** — for `etb` the engine would bring:
**Sky Swallower** {3}{U}{U} — Creature — Leviathan 8/8
> Flying
> When this creature enters, target opponent gains control of all other permanents you control.

**P122d** — for `etb` the engine would bring:
**Kishla Trawlers** {2}{U} — Creature — Human Citizen 3/2
> When this creature enters, you may exile a creature card from your graveyard. When you do, return target instant or sorcery card from your graveyard to your hand.

---

### C123
**Profaner of the Dead** {3}{U} — Creature — Snake Wizard 3/3
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, return to their owners' hands all creatures your opponents control with toughness less than the exploited creature's toughness.

The engine says it looks for: `sacrifice`, `high-toughness`

**P123a** — for `high-toughness` the engine would bring:
**Sky Ruin Drake** {4}{U} — Creature — Drake 2/5
> Flying

**P123b** — for `high-toughness` the engine would bring:
**Wizard Replica** {3} — Artifact Creature — Wizard 1/3
> Flying
> {U}, Sacrifice this creature: Counter target spell unless its controller pays {2}.

**P123c** — for `sacrifice` the engine would bring:
**Filigree Crawler** {4} — Artifact Creature — Insect 2/2
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.

**P123d** — for `sacrifice` the engine would bring:
**Fractal Summoning** {X}{G/U}{G/U} — Sorcery — Lesson
> Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it.

---

### C124
**Ulna Alley Shopkeep** {2}{B} — Creature — Goblin Warlock 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Infusion — This creature gets +2/+0 as long as you gained life this turn.

The engine says it looks for: `lifegain`

**P124a** — for `lifegain` the engine would bring:
**Foot Ninjas** {4}{W/B}{W/B} — Creature — Human Ninja 5/5
> Sneak {3}{W/B} (You may cast this spell for {3}{W/B} if you also return an unblocked attacker you control to hand during the declare blockers step. It enters tapped and attacking.)
> When this creature enters, you gain 3 life.

**P124b** — for `lifegain` the engine would bring:
**Oni-Cult Anvil** {B}{R} — Artifact
> Whenever one or more artifacts you control leave the battlefield during your turn, create a 1/1 colorless Construct artifact creature token. This ability triggers only once each turn.
> {T}, Sacrifice an artifact: This artifact deals 1 damage to each opponent. You gain 1 life.

---

### C125
**Tip the Scales** {2}{B} — Sorcery
> Sacrifice a creature. When you do, all creatures get -X/-X until end of turn, where X is the sacrificed creature's toughness.

The engine says it looks for: `tokens`, `high-toughness`, `death-trigger`

**P125a** — for `high-toughness` the engine would bring:
**Phyrexian Battleflies** {B} — Creature — Phyrexian Insect 0/1
> Flying
> {B}: This creature gets +1/+0 until end of turn. Activate no more than twice each turn.

**P125b** — for `high-toughness` the engine would bring:
**Agate-Blade Assassin** {1}{B} — Creature — Lizard Assassin 1/3
> Whenever this creature attacks, defending player loses 1 life and you gain 1 life.

**P125c** — for `death-trigger` the engine would bring:
**Gleaming Barrier** {2} — Artifact Creature — Wall 0/4
> Defender
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P125d** — for `death-trigger` the engine would bring:
**Noxious Toad** {2}{B} — Creature — Frog 1/1
> When this creature dies, each opponent discards a card.

**P125e** — for `tokens` the engine would bring:
**Parasitic Implant** {3}{B} — Enchantment — Aura
> Enchant creature
> At the beginning of your upkeep, enchanted creature's controller sacrifices it and you create a 1/1 colorless Phyrexian Myr artifact creature token.

**P125f** — for `tokens` the engine would bring:
**Zombie Infestation** {1}{B} — Enchantment
> Discard two cards: Create a 2/2 black Zombie creature token.

---

### C126
**Mine Worker** {2} — Artifact Creature — Assembly-Worker 2/1
> {T}: You gain 1 life. If you control creatures named Power Plant Worker and Tower Worker, you gain 3 life instead.

The engine says it looks for: `card:Power_Plant_Worker`, `card:Tower_Worker`

**P126a** — for `card:Power_Plant_Worker` the engine would bring:
**Power Plant Worker** {5} — Artifact Creature — Assembly-Worker 4/4
> {3}: This creature gets +2/+2 until end of turn. If you control creatures named Mine Worker and Tower Worker, put two +1/+1 counters on this creature instead. Activate only once each turn.

**P126c** — for `card:Tower_Worker` the engine would bring:
**Tower Worker** {3} — Artifact Creature — Assembly-Worker 1/3
> Reach
> {T}: Add {C}. If you control creatures named Mine Worker and Power Plant Worker, add {C}{C}{C} instead.

---

### C127
**Corridor Monitor** {1}{U} — Artifact Creature — Construct 1/4
> When this creature enters, untap target artifact or creature you control.

The engine says it looks for: `tap-ability`

**P127a** — for `tap-ability` the engine would bring:
**Seeker of Insight** {1}{U} — Creature — Human Wizard 1/3
> {T}: Draw a card, then discard a card. Activate only if you've cast a noncreature spell this turn.

**P127b** — for `tap-ability` the engine would bring:
**Guidelight Optimizer** {1}{U} — Artifact Creature — Robot 2/1
> {T}: Add {U}. Spend this mana only to cast an artifact spell or activate an ability.

---

### C128
**Reaper of Night // Harvest Fear** {5}{B}{B} // {3}{B} — Creature — Specter // Sorcery — Adventure 4/5
> Whenever this creature attacks, if defending player has two or fewer cards in hand, it gains flying until end of turn. // Target opponent discards two cards. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `opp-discard`

**P128a** — for `opp-discard` the engine would bring:
**Null Summoner** {2}{U}{B} — Creature — Human Warlock 4/2
> When this creature enters, if you cast it, target opponent reveals their hand. You choose a nonland card from it. Exile that card.
> Threshold — As long as there are seven or more cards in your graveyard, you may cast the exiled card, and mana of any type can be spent to cast that spell.

**P128b** — for `opp-discard` the engine would bring:
**Mind Burst** {1}{B} — Sorcery
> Target player discards X cards, where X is one plus the number of cards named Mind Burst in all graveyards.

---

### C129
**Sultai Ascendancy** {B}{G}{U} — Enchantment
> At the beginning of your upkeep, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

The engine says it looks for: `graveyard`, `graveyard-ability`

**P129a** — for `graveyard` the engine would bring:
**Nightblade Brigade** {2}{B} — Creature — Goblin Soldier 1/3
> Deathtouch
> Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P129b** — for `graveyard` the engine would bring:
**Rona, Herald of Invasion // Rona, Tolarian Obliterator** {1}{U} — Legendary Creature — Human Wizard // Legendary Creature — Phyrexian Wizard 1/3
> Whenever you cast a legendary spell, untap Rona.
> {T}: Draw a card, then discard a card.
> {5}{B/P}: Transform Rona. Activate only as a sorcery. ({B/P} can be paid with either {B} or 2 life.) // Trample
> Whenever a source deals damage to Rona, that source's controller exiles a card from their hand at random. If it's a land card, you may put it onto the battlefield under your control. Otherwise, you may cast it without paying its mana cost.

**P129c** — for `graveyard-ability` the engine would bring:
**Smiting Helix** {3}{B} — Sorcery
> Smiting Helix deals 3 damage to any target and you gain 3 life.
> Flashback {R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P129d** — for `graveyard-ability` the engine would bring:
**Rite of Harmony** {G}{W} — Instant
> Whenever a creature or enchantment you control enters this turn, draw a card.
> Flashback {2}{G}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C130
**Spider-Gwen, Free Spirit** {2}{R} — Legendary Creature — Spider Human Hero 2/3
> Reach
> Whenever Spider-Gwen becomes tapped, you may discard a card. If you do, draw a card.

The engine says it looks for: `graveyard-ability`

**P130a** — for `graveyard-ability` the engine would bring:
**Fire Nation Attacks** {4}{R} — Instant
> Create two 2/2 red Soldier creature tokens with firebending 1. (Whenever a creature with firebending 1 attacks, add {R}. This mana lasts until end of combat.)
> Flashback {8}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P130b** — for `graveyard-ability` the engine would bring:
**Direct Current** {1}{R}{R} — Sorcery
> Direct Current deals 2 damage to any target.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

---

### C131
**Preacher of the Schism** {2}{B} — Creature — Vampire Cleric 2/4
> Deathtouch
> Whenever this creature attacks the player with the most life or tied for most life, create a 1/1 white Vampire creature token with lifelink.
> Whenever this creature attacks while you have the most life or are tied for most life, you draw a card and you lose 1 life.

The engine says it looks for: `lifegain`

**P131a** — for `lifegain` the engine would bring:
**Desperate Farmer // Depraved Harvester** {2}{B} — Creature — Human Peasant // Creature — Human Knight 2/2
> Lifelink
> When another creature you control dies, transform this creature. // Lifelink

**P131b** — for `lifegain` the engine would bring:
**Taborax, Hope's Demise** {2}{B} — Legendary Creature — Demon Cleric 2/2
> Flying
> Taborax has lifelink as long as it has five or more +1/+1 counters on it.
> Whenever another nontoken creature you control dies, put a +1/+1 counter on Taborax. If that creature was a Cleric, you may draw a card. If you do, you lose 1 life.

---

### C132
**Bramblewood Paragon** {1}{G} — Creature — Elf Warrior 2/2
> Each other Warrior creature you control enters with an additional +1/+1 counter on it.
> Each creature you control with a +1/+1 counter on it has trample.

The engine says it looks for: `tribe-warrior`, `counters`

**P132a** — for `counters` the engine would bring:
**Gruff Triplets** {3}{G}{G}{G} — Creature — Satyr Warrior 3/3
> Trample
> When this creature enters, if it isn't a token, create two tokens that are copies of it.
> When this creature dies, put a number of +1/+1 counters equal to its power on each creature you control named Gruff Triplets.

**P132b** — for `counters` the engine would bring:
**Fairgrounds Trumpeter** {2}{G} — Creature — Elephant 2/2
> At the beginning of each end step, if a +1/+1 counter was put on a permanent under your control this turn, put a +1/+1 counter on this creature.

**P132c** — for `tribe-warrior` the engine would bring:
**Icehide Troll** {2}{G} — Snow Creature — Troll Warrior 2/3
> {S}{S}: This creature gets +2/+0 and gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. {S} can be paid with one mana from a snow source.)

**P132d** — for `tribe-warrior` the engine would bring:
**Tajuru Pathwarden** {4}{G} — Creature — Elf Warrior Ally 5/4
> Vigilance (Attacking doesn't cause this creature to tap.)
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)

---

### C133
**Jace, Vryn's Prodigy // Jace, Telepath Unbound** {1}{U} — Legendary Creature — Human Wizard // Legendary Planeswalker — Jace 0/2
> {T}: Draw a card, then discard a card. If there are five or more cards in your graveyard, exile Jace, then return him to the battlefield transformed under his owner's control. // +1: Up to one target creature gets -2/-0 until your next turn.
> −3: You may cast target instant or sorcery card from your graveyard this turn. If that spell would be put into your graveyard, exile it instead.
> −9: You get an emblem with "Whenever you cast a spell, target opponent mills five cards."

The engine says it looks for: `spells`, `graveyard-ability`

**P133a** — for `graveyard-ability` the engine would bring:
**Advanced Stitchwing** {3}{U}{U} — Creature — Zombie Horror 3/4
> Flying
> {2}{U}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P133b** — for `graveyard-ability` the engine would bring:
**Stitchwing Skaab** {3}{U} — Creature — Zombie Horror 3/1
> Flying
> {1}{U}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P133c** — for `spells` the engine would bring:
**Rookie Mistake** {U} — Instant
> Until end of turn, target creature gets +0/+2 and another target creature gets -2/-0.

**P133d** — for `spells` the engine would bring:
**Reality Shift** {1}{U} — Instant
> Exile target creature. Its controller manifests the top card of their library. (That player puts the top card of their library onto the battlefield face down as a 2/2 creature. If it's a creature card, it can be turned face up any time for its mana cost.)

---

### C134
**Mystic Familiar** {1}{W} — Creature — Bird 1/2
> Flying
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has protection from black.

The engine says it looks for: `graveyard`, `mill`

**P134a** — for `mill` the engine would bring:
**Airlift Chaplain** {2}{W} — Creature — Human Cleric 1/1
> Flying
> When this creature enters, mill three cards. You may put a Plains card or a creature card with mana value 3 or less from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P134b** — for `mill` the engine would bring:
**Leyline Dowser** {2} — Artifact
> {1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
> Tap an untapped legendary creature you control: Untap this artifact.

**P134c** — for `graveyard` the engine would bring:
**Illuminator Virtuoso** {1}{W} — Creature — Human Rogue 1/1
> Double strike
> Whenever this creature becomes the target of a spell you control, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P134d** — for `graveyard` the engine would bring:
**Currency Converter** {1} — Artifact
> Whenever you discard a card, you may exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {T}: Put a card exiled with this artifact into its owner's graveyard. If it's a land card, create a Treasure token. If it's a nonland card, create a 2/2 black Rogue creature token.

---

### C135
**Mr. House, President and CEO** {R}{W}{B} — Legendary Artifact Creature — Human 0/4
> Whenever you roll a 4 or higher, create a 3/3 colorless Robot artifact creature token. If you rolled 6 or higher, instead create that token and a Treasure token.
> {4}, {T}: Roll a six-sided die plus an additional six-sided die for each mana from Treasures spent to activate this ability.

The engine says it looks for: `has:artifact+creature`, `dice`

**P135a** — for `dice` the engine would bring:
**Pokey, the Scallywagg** {U}{R} — Legendary Creature — Brushwagg Pirate 2/2
> Menace
> If you would flip a coin, you may instead roll a d20. 1−10 is tails and 11−20 is heads. (It counts as rolling a die, not flipping a coin.)
> If you would roll a d20, you may instead flip a coin. Tails is 1 and heads is 20. (It counts as flipping a coin, not rolling a die.)

**P135b** — for `dice` the engine would bring:
**Delina, Wild Mage** {3}{R} — Legendary Creature — Elf Shaman 3/2
> Whenever Delina attacks, choose target creature you control, then roll a d20.
> 1—14 | Create a tapped and attacking token that's a copy of that creature, except it's not legendary and it has "At end of combat, exile this token."
> 15—20 | Create one of those tokens. You may roll again.

**P135c** — for `has:artifact+creature` the engine would bring:
**Furnace Hellkite** {5}{R}{R} — Artifact Creature — Dragon 5/5
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> Flying
> {R}: This creature gets +1/+0 until end of turn.

**P135d** — for `has:artifact+creature` the engine would bring:
**Tezzeret's Simulacrum** {3} — Artifact Creature — Golem 2/3
> {T}: Target opponent loses 1 life. If you control a Tezzeret planeswalker, that player loses 3 life instead.

---

### C136
**Jenny Flint** {1}{U}{R} — Legendary Creature — Human Detective 2/2
> Partner with Madame Vastra
> First strike
> Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
> Whenever you sacrifice a Clue or Food, put a +1/+1 counter on another target creature you control.

The engine says it looks for: `artifacts`, `card:Madame_Vastra`, `food`

**P136a** — for `card:Madame_Vastra` the engine would bring:
**Madame Vastra** {2}{G}{U} — Legendary Creature — Lizard Detective 3/3
> Partner with Jenny Flint (When this creature enters, target player may put Jenny Flint into their hand from their library, then shuffle.)
> Madame Vastra must be blocked if able.
> Whenever a creature dealt damage by Madame Vastra this turn dies, create a Clue token and a Food token.

**P136c** — for `food` the engine would bring:
**The Third Doctor** {2}{G}{U} — Legendary Creature — Time Lord Doctor 2/2
> Trample
> The Third Doctor gets +1/+1 for each noncreature token you control.
> When The Third Doctor enters, create your choice of a Clue token, a Food token, or a Treasure token.

**P136d** — for `food` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

**P136e** — for `artifacts` the engine would bring:
**Uthros Research Craft** {2}{U} — Artifact — Spacecraft 0/8
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 12+.)
> 3+ | Whenever you cast an artifact spell, draw a card. Put a charge counter on this Spacecraft.
> 12+ | Flying
> This Spacecraft gets +1/+0 for each artifact you control.

**P136f** — for `artifacts` the engine would bring:
**Puppet Conjurer** {1}{B} — Artifact Creature — Human Wizard 1/2
> {U}, {T}: Create a 0/1 blue Homunculus artifact creature token.
> At the beginning of your upkeep, sacrifice a Homunculus.

---

### C137
**Vela the Night-Clad** {4}{U}{B} — Legendary Creature — Human Wizard 4/4
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Other creatures you control have intimidate.
> Whenever Vela or another creature you control leaves the battlefield, each opponent loses 1 life.

The engine says it looks for: `saboteur`, `sac-outlet`, `sacrifice`

**P137a** — for `sac-outlet` the engine would bring:
**Vampire Warlord** {4}{B} — Creature — Vampire Warrior 4/2
> Sacrifice another creature: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

**P137b** — for `sac-outlet` the engine would bring:
**Viscera Seer** {B} — Creature — Vampire Wizard 1/1
> Sacrifice a creature: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P137c** — for `sacrifice` the engine would bring:
**Cold Case Cracker** {3}{U} — Creature — Spirit Detective 3/3
> Flying
> When this creature dies, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P137d** — for `sacrifice` the engine would bring:
**Transpose** {2}{B} — Instant
> Draw a card, then discard a card. You lose 1 life. If this spell was cast from your hand, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P137e** — for `saboteur` the engine would bring:
**Headless Specter** {1}{B}{B} — Creature — Specter 2/2
> Flying
> Hellbent — Whenever this creature deals combat damage to a player, if you have no cards in hand, that player discards a card at random.

**P137f** — for `saboteur` the engine would bring:
**Ferropede** {3} — Artifact Creature — Insect 1/1
> This creature can't be blocked.
> Whenever this creature deals combat damage to a player, you may remove a counter from target permanent.

---

### C138
**Seal Away** {1}{W} — Enchantment
> Flash
> When this enchantment enters, exile target tapped creature an opponent controls until this enchantment leaves the battlefield.

The engine says it looks for: `tapper`

**P138a** — for `tapper` the engine would bring:
**Alaborn Cavalier** {2}{W}{W} — Creature — Human Knight 2/2
> Whenever this creature attacks, you may tap target creature.

**P138b** — for `tapper` the engine would bring:
**Blinding Souleater** {3} — Artifact Creature — Phyrexian Cleric 1/3
> {W/P}, {T}: Tap target creature. ({W/P} can be paid with either {W} or 2 life.)

---

### C139
**Fate of the Sun-Cryst** {4}{W} — Instant
> This spell costs {2} less to cast if it targets a tapped creature.
> Destroy target nonland permanent.

The engine says it looks for: `tapper`

**P139a** — for `tapper` the engine would bring:
**Vizier of the True** {3}{W} — Creature — Human Cleric 3/2
> You may exert this creature as it attacks. (It won't untap during your next untap step.)
> Whenever you exert a creature, tap target creature an opponent controls.

**P139b** — for `tapper` the engine would bring:
**Akroan Jailer** {W} — Creature — Human Soldier 1/1
> {2}{W}, {T}: Tap target creature.

---

### C140
**Battle Frenzy** {2}{R} — Instant
> Green creatures you control get +1/+1 until end of turn.
> Nongreen creatures you control get +1/+0 until end of turn.

The engine says it looks for: `has:creature+green`, `tokens`

**P140a** — for `tokens` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

**P140b** — for `tokens` the engine would bring:
**Bothersome Noisemaker** {1}{R} — Creature — Goblin Bard 2/2
> Whenever you cast a noncreature spell, amass Goblins 1. (Put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

**P140c** — for `has:creature+green` the engine would bring:
**Warden of the Chained** {1}{R}{G} — Creature — Minotaur Warrior 4/4
> Trample
> This creature can't attack unless you control another creature with power 4 or greater.

**P140d** — for `has:creature+green` the engine would bring:
**Foxfire Oak** {5}{G} — Creature — Treefolk Shaman 3/6
> {R/G}{R/G}{R/G}: This creature gets +3/+0 until end of turn.

---

### C141
**Cosmic Epiphany** {4}{U}{U} — Sorcery
> Draw cards equal to the number of instant and sorcery cards in your graveyard.

The engine says it looks for: `graveyard`, `spells`, `mill`

**P141a** — for `spells` the engine would bring:
**Rime Chill** {6}{U} — Instant
> Vivid — This spell costs {1} less to cast for each color among permanents you control.
> Tap up to two target creatures. Put a stun counter on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> Draw a card.

**P141b** — for `spells` the engine would bring:
**Slick Sequence** {U}{R} — Instant
> Slick Sequence deals 2 damage to any target. If you've cast another spell this turn, draw a card.

**P141c** — for `mill` the engine would bring:
**Compelling Argument** {1}{U} — Sorcery
> Target player mills five cards.
> Cycling {U} ({U}, Discard this card: Draw a card.)

**P141d** — for `mill` the engine would bring:
**Picklock Prankster // Free the Fae** {1}{U} // {1}{U} — Creature — Faerie Rogue // Instant — Adventure 1/3
> Flying, vigilance // Mill four cards. Then put an instant, sorcery, or Faerie card from among the milled cards into your hand.

**P141e** — for `graveyard` the engine would bring:
**Marina Vendrell's Grimoire** {5}{U} — Legendary Artifact — Book
> When Marina Vendrell's Grimoire enters, if you cast it, draw five cards.
> You have no maximum hand size and don't lose the game for having 0 or less life.
> Whenever you gain life, draw that many cards.
> Whenever you lose life, discard that many cards. Then if you have no cards in hand, you lose the game.

**P141f** — for `graveyard` the engine would bring:
**Serum-Core Chimera** {2}{U}{R} — Creature — Phyrexian Chimera 2/4
> Flying
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> Remove three oil counters from this creature: Draw a card. Then you may discard a nonland card. When you discard a card this way, this creature deals 3 damage to target creature or planeswalker. Activate only as a sorcery.

---

### C142
**Thunderous Velocipede** {1}{G}{G} — Artifact — Vehicle 5/5
> Trample
> Each other Vehicle and creature you control enters with an additional +1/+1 counter on it if its mana value is 4 or less. Otherwise, it enters with three additional +1/+1 counters on it.
> Crew 3

The engine says it looks for: `vehicles`

**P142a** — for `vehicles` the engine would bring:
**Esika's Chariot** {3}{G} — Legendary Artifact — Vehicle 4/4
> When Esika's Chariot enters, create two 2/2 green Cat creature tokens.
> Whenever Esika's Chariot attacks, create a token that's a copy of target token you control.
> Crew 4

**P142b** — for `vehicles` the engine would bring:
**Thunderhawk Gunship** {6} — Artifact — Vehicle 6/6
> Flying
> When this Vehicle enters, create two 2/2 white Astartes Warrior creature tokens with vigilance.
> Whenever this Vehicle attacks, attacking creatures you control gain flying until end of turn.
> Crew 2

---

### C143
**Herald of War** {3}{W}{W} — Creature — Angel 3/3
> Flying
> Whenever this creature attacks, put a +1/+1 counter on it.
> Angel spells and Human spells you cast cost {1} less to cast for each +1/+1 counter on this creature.

The engine says it looks for: `tribe-angel|human`

**P143a** — for `tribe-angel|human` the engine would bring:
**Zack Fair** {W} — Legendary Creature — Human Soldier 0/1
> Zack Fair enters with a +1/+1 counter on it.
> {1}, Sacrifice Zack Fair: Target creature you control gains indestructible until end of turn. Put Zack Fair's counters on that creature and attach an Equipment that was attached to Zack Fair to that creature.

**P143b** — for `tribe-angel|human` the engine would bring:
**Tura Kennerüd, Skyknight** {2}{W}{U}{U} — Legendary Creature — Human Knight 3/3
> Flying
> Whenever you cast an instant or sorcery spell, create a 1/1 white Soldier creature token.

---

### C144
**Shizuko, Caller of Autumn** {1}{G}{G} — Legendary Creature — Snake Shaman 2/3
> At the beginning of each player's upkeep, that player adds {G}{G}{G}. Until end of turn, they don't lose this mana as steps and phases end.

The engine says it looks for: `x-spells`, `mana-sink`

**P144a** — for `mana-sink` the engine would bring:
**Beorn's Hospitality** {1}{G} — Enchantment
> Landfall — Whenever a land you control enters, put a +1/+1 counter on target creature you control.
> {5}{G}{G}: This enchantment becomes a Bear creature in addition to its other types and gains "This creature's power and toughness are each equal to the number of lands you control." (This effect doesn't end.)

**P144b** — for `mana-sink` the engine would bring:
**Boom Scholar** {1}{R}{G} — Creature — Goblin Advisor 3/3
> Exhaust abilities of other permanents you control cost {2} less to activate.
> Exhaust — {4}{R}{G}: Creatures and Vehicles you control gain trample until end of turn. Put two +1/+1 counters on this creature. (Activate each exhaust ability only once.)

**P144c** — for `x-spells` the engine would bring:
**Gelatinous Genesis** {X}{X}{G} — Sorcery
> Create X X/X green Ooze creature tokens.

**P144d** — for `x-spells` the engine would bring:
**Molder** {X}{G} — Instant
> Destroy target artifact or enchantment with mana value X. It can't be regenerated. You gain X life.

---

### C145
**Vren, the Relentless** {2}{U}{B} — Legendary Creature — Rat Rogue 3/4
> Ward {2}
> If a creature an opponent controls would die, exile it instead.
> At the beginning of each end step, create X 1/1 black Rat creature tokens with "This token gets +1/+1 for each other Rat you control," where X is the number of creatures that were exiled under your opponents' control this turn.

The engine says it looks for: `tribe-rat`, `interaction`

**P145a** — for `interaction` the engine would bring:
**Fleshformer** {2}{B} — Creature — Human Wizard 2/2
> {W}{U}{B}{R}{G}: This creature gets +2/+2 and gains fear until end of turn. Target creature gets -2/-2 until end of turn. Activate only during your turn. (A creature with fear can't be blocked except by artifact creatures and/or black creatures.)

**P145b** — for `interaction` the engine would bring:
**Blustersquall** {U} — Instant
> Tap target creature you don't control.
> Overload {3}{U} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

**P145c** — for `tribe-rat` the engine would bring:
**Carrion Rats** {B} — Creature — Rat 2/1
> Whenever this creature attacks or blocks, any player may exile a card from their graveyard. If a player does, this creature assigns no combat damage this turn.

**P145d** — for `tribe-rat` the engine would bring:
**Septic Rats** {1}{B}{B} — Creature — Phyrexian Rat 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this creature attacks, if defending player is poisoned, it gets +1/+1 until end of turn.

---

### C146
**Me, the Immortal** {2}{G}{U}{R} — Legendary Creature — Human Rogue 3/3
> At the beginning of combat on your turn, put your choice of a +1/+1, first strike, vigilance, or menace counter on Me.
> Counters remain on Me as it moves to any zone other than a player's hand or library.
> You may cast this card from your graveyard by discarding two cards in addition to paying its other costs.

The engine says it looks for: `discard`, `mill`

**P146a** — for `mill` the engine would bring:
**Drownyard Amalgam** {4}{U} — Creature — Zombie Horror 3/6
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {2}{U}: This creature can't be blocked this turn.

**P146b** — for `mill` the engine would bring:
**Eccentric Farmer** {2}{G} — Creature — Human Peasant 2/3
> When this creature enters, mill three cards, then you may return a land card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

**P146c** — for `discard` the engine would bring:
**Irreverent Gremlin** {1}{R} — Creature — Gremlin 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever another creature you control with power 2 or less enters, you may discard a card. If you do, draw a card. Do this only once each turn.

**P146d** — for `discard` the engine would bring:
**Latulla, Keldon Overseer** {3}{R}{R} — Legendary Creature — Human Spellshaper 3/3
> {X}{R}, {T}, Discard two cards: Latulla deals X damage to any target.

---

### C147
**Nemata, Grove Guardian** {4}{G}{G} — Legendary Creature — Treefolk 4/5
> {2}{G}: Create a 1/1 green Saproling creature token.
> Sacrifice a Saproling: Saproling creatures get +1/+1 until end of turn.

The engine says it looks for: `tribe-saproling`

**P147a** — for `tribe-saproling` the engine would bring:
**Gangly Stompling** {2}{R/G} — Creature — Shapeshifter 4/2
> Changeling (This card is every creature type.)
> Trample

**P147b** — for `tribe-saproling` the engine would bring:
**Seed Spark** {3}{W} — Instant
> Destroy target artifact or enchantment. If {G} was spent to cast this spell, create two 1/1 green Saproling creature tokens.

---

### C148
**Harbinger of the Hunt** {3}{R}{G} — Creature — Dragon 5/3
> Flying
> {2}{R}: This creature deals 1 damage to each creature without flying.
> {2}{G}: This creature deals 1 damage to each other creature with flying.

The engine says it looks for: `fliers`

**P148a** — for `fliers` the engine would bring:
**Goblin Dirigible** {6} — Artifact Creature — Construct 4/4
> Flying
> This creature doesn't untap during your untap step.
> At the beginning of your upkeep, you may pay {4}. If you do, untap this creature.

**P148b** — for `fliers` the engine would bring:
**Fleetfeather Cockatrice** {3}{G}{U} — Creature — Cockatrice 3/3
> Flash (You may cast this spell any time you could cast an instant.)
> Flying, deathtouch
> {5}{G}{U}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)

---

### C149
**Vraska, the Silencer** {1}{B}{G} — Legendary Creature — Gorgon Assassin 3/3
> Deathtouch
> Whenever a nontoken creature an opponent controls dies, you may pay {1}. If you do, return that card to the battlefield tapped under your control. It's a Treasure artifact with "{T}, Sacrifice this artifact: Add one mana of any color," and it loses all other card types.

The engine says it looks for: `removal`

**P149a** — for `removal` the engine would bring:
**Ichor Slick** {2}{B} — Sorcery
> Target creature gets -3/-3 until end of turn.
> Cycling {2} ({2}, Discard this card: Draw a card.)
> Madness {3}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P149b** — for `removal` the engine would bring:
**Parallax Dementia** {1}{B} — Enchantment — Aura
> Enchant creature
> Fading 1 (This enchantment enters with one fade counter on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
> Enchanted creature gets +3/+2.
> When this Aura leaves the battlefield, destroy enchanted creature. That creature can't be regenerated.

---

### C150
**Gorion, Wise Mentor** {G}{W}{U} — Legendary Creature — Human Wizard 3/4
> Vigilance
> Whenever you cast an Adventure spell, you may copy it. You may choose new targets for the copy.

The engine says it looks for: `adventure`

**P150a** — for `adventure` the engine would bring:
**Bofur, Reliable Guardian // Concerted Care** {W} // {1}{W} — Legendary Creature — Dwarf Scout // Instant — Adventure 1/1
> Lifelink // Target artifact or creature you control gains hexproof and indestructible until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P150b** — for `adventure` the engine would bring:
**Curious Pair // Treats to Share** {1}{G} // {G} — Creature — Human Peasant // Sorcery — Adventure 1/3
>  // Create a Food token. (Then exile this card. You may cast the creature later from exile. A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C151
**Shagrat, Loot Bearer** {2}{B}{R} — Legendary Creature — Orc Soldier 4/4
> Whenever Shagrat attacks, attach up to one target Equipment to it. Then amass Orcs X, where X is the number of Equipment attached to Shagrat. (Control of the Equipment doesn't change. To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

The engine says it looks for: `equipment`

**P151a** — for `equipment` the engine would bring:
**Fishing Pole** {1} — Artifact — Equipment
> Equipped creature has "{1}, {T}, Tap Fishing Pole: Put a bait counter on Fishing Pole."
> Whenever equipped creature becomes untapped, remove a bait counter from this Equipment. If you do, create a 1/1 blue Fish creature token.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P151b** — for `equipment` the engine would bring:
**Vorrac Battlehorns** {2} — Artifact — Equipment
> Equipped creature has trample and can't be blocked by more than one creature.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C152
**Bilbo, Retired Burglar** {1}{U}{R} — Legendary Creature — Halfling Rogue 1/3
> When Bilbo enters or leaves the battlefield, the Ring tempts you.
> Whenever Bilbo deals combat damage to a player, create a Treasure token.

The engine says it looks for: `evasion-granting`, `ring`, `etb`

**P152a** — for `ring` the engine would bring:
**Ranger's Firebrand** {R} — Sorcery
> Ranger's Firebrand deals 2 damage to any target. The Ring tempts you.

**P152b** — for `ring` the engine would bring:
**Glorious Gale** {1}{U} — Instant
> Counter target creature spell. If it was a legendary spell, the Ring tempts you.

**P152c** — for `evasion-granting` the engine would bring:
**Ahn-Crop Crasher** {2}{R} — Creature — Minotaur Warrior 3/2
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> You may exert this creature as it attacks. When you do, target creature can't block this turn. (An exerted creature won't untap during your next untap step.)

**P152d** — for `evasion-granting` the engine would bring:
**Suspicious Bookcase** {2} — Artifact Creature — Wall 0/4
> Defender
> {3}, {T}: Target creature can't be blocked this turn.

**P152e** — for `etb` the engine would bring:
**Dwarven Recruiter** {2}{R} — Creature — Dwarf 2/2
> When this creature enters, search your library for any number of Dwarf cards, reveal them, then shuffle and put those cards on top in any order.

**P152f** — for `etb` the engine would bring:
**Quicksmith Spy** {3}{U} — Creature — Human Artificer 2/3
> When this creature enters, target artifact you control gains "{T}: Draw a card" for as long as you control this creature.

---

### C153
**Gilder Bairn** {1}{G/U}{G/U} — Creature — Ouphe 1/3
> {2}{G/U}, {Q}: Double the number of each kind of counter on target permanent. ({Q} is the untap symbol.)

The engine says it looks for: `counters`, `tap-ability`

**P153a** — for `tap-ability` the engine would bring:
**Puppet Conjurer** {1}{B} — Artifact Creature — Human Wizard 1/2
> {U}, {T}: Create a 0/1 blue Homunculus artifact creature token.
> At the beginning of your upkeep, sacrifice a Homunculus.

**P153b** — for `tap-ability` the engine would bring:
**Stalking Assassin** {1}{U}{B} — Creature — Human Assassin 1/1
> {3}{U}, {T}: Tap target creature.
> {3}{B}, {T}: Destroy target tapped creature.

**P153c** — for `counters` the engine would bring:
**Duskwatch Hunter** {2}{B/G} — Creature — Wolf 3/1
> This creature can't be blocked by tokens.
> When this creature enters, put a +1/+1 counter on target creature.

**P153d** — for `counters` the engine would bring:
**Cult of Skaro** {1}{U}{B}{R} — Legendary Artifact Creature — Dalek 4/4
> Whenever Cult of Skaro attacks, choose one at random —
> • Thay — Put a +1/+1 counter on each artifact creature you control.
> • Caan — Draw two cards.
> • Sec — Create a 3/3 black Dalek artifact creature token with menace.
> • Jast — Each opponent loses 4 life.

---

### C154
**Daring Saboteur** {1}{U} — Creature — Human Pirate 2/1
> {2}{U}: This creature can't be blocked this turn.
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.

The engine says it looks for: `graveyard-ability`

**P154a** — for `graveyard-ability` the engine would bring:
**Winterthorn Blessing** {G}{U} — Sorcery
> Put a +1/+1 counter on up to one target creature you control. Tap up to one target creature you don't control, and that creature doesn't untap during its controller's next untap step.
> Flashback {1}{G}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P154b** — for `graveyard-ability` the engine would bring:
**Grasp of Phantoms** {3}{U} — Sorcery
> Put target creature on top of its owner's library.
> Flashback {7}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C155
**Manaplasm** {2}{G} — Creature — Ooze 1/1
> Whenever you cast a spell, this creature gets +X/+X until end of turn, where X is that spell's mana value.

The engine says it looks for: `spells`

**P155a** — for `spells` the engine would bring:
**Peerless Recycling** {1}{G} — Instant
> Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.)
> Return target permanent card from your graveyard to your hand. If the gift was promised, instead return two target permanent cards from your graveyard to your hand.

**P155b** — for `spells` the engine would bring:
**Deathsprout** {1}{B}{B}{G} — Instant
> Destroy target creature. Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

---

### C156
**Combine Chrysalis** {G}{U} — Artifact
> Creature tokens you control have flying.
> {2}{G}{U}, {T}, Sacrifice a token: Create a 4/4 green Beast creature token. Activate only as a sorcery.

The engine says it looks for: `tokens`

**P156a** — for `tokens` the engine would bring:
**Prince Imrahil the Fair** {W}{U} — Legendary Creature — Human Noble 2/2
> Whenever you draw your second card each turn, create a 1/1 white Human Soldier creature token.

**P156b** — for `tokens` the engine would bring:
**Trumpeting Herd** {2}{G}{G} — Sorcery
> Create a 3/3 green Elephant creature token.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

---

### C157
**Grandmother Goby** {2}{U}{U} — Legendary Creature — Merfolk Wizard 2/2
> Whenever you cast a noncreature spell, counter that spell. Create a number of 1/1 blue Merfolk creature tokens equal to the amount of mana spent to cast that spell.

The engine says it looks for: `noncreature`

**P157a** — for `noncreature` the engine would bring:
**Call of the Nightwing** {2}{U}{B} — Sorcery
> Create a 1/1 blue and black Horror creature token with flying.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

**P157b** — for `noncreature` the engine would bring:
**Bag End Banquet** {6} — Artifact
> When this artifact enters, create three Food tokens.
> {T}: Add {C} for each Food you control.

---

### C158
**Clay-Fired Bricks // Cosmium Kiln** {1}{W} — Artifact // Artifact
> When this artifact enters, search your library for a basic Plains card, reveal it, put it into your hand, then shuffle. You gain 2 life.
> Craft with artifact {5}{W}{W} ({5}{W}{W}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this artifact enters, create two 1/1 colorless Gnome artifact creature tokens.
> Creatures you control get +1/+1.

The engine says it looks for: `artifacts`, `graveyard`

**P158a** — for `graveyard` the engine would bring:
**Elaborate Firecannon** {2} — Artifact
> This artifact doesn't untap during your untap step.
> {4}, {T}: This artifact deals 2 damage to any target.
> At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

**P158b** — for `graveyard` the engine would bring:
**Dakkon, Shadow Slayer** {W}{U}{B} — Legendary Planeswalker — Dakkon
> Dakkon enters with a number of loyalty counters on him equal to the number of lands you control.
> +1: Surveil 2.
> −3: Exile target creature.
> −6: You may put an artifact card from your hand or graveyard onto the battlefield.

**P158c** — for `artifacts` the engine would bring:
**Veteran's Powerblade** {3} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Equip Soldier {W}
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P158d** — for `artifacts` the engine would bring:
**Explosive Apparatus** {1} — Artifact
> {3}, {T}, Sacrifice this artifact: It deals 2 damage to any target.

---

### C159
**James, Wandering Dad // Follow Him** {2}{U} // {X}{U}{U} — Legendary Creature — Human Scientist // Instant — Adventure 2/4
> {T}: Add {C}{C}. Spend this mana only to activate abilities. // Investigate X times. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `activated-ability`, `mana-sink`

**P159a** — for `activated-ability` the engine would bring:
**Cromat** {W}{U}{B}{R}{G} — Legendary Creature — Illusion 5/5
> {W}{B}: Destroy target creature blocking or blocked by Cromat.
> {U}{R}: Cromat gains flying until end of turn.
> {B}{G}: Regenerate Cromat.
> {R}{W}: Cromat gets +1/+1 until end of turn.
> {G}{U}: Put Cromat on top of its owner's library.

**P159b** — for `activated-ability` the engine would bring:
**New Prahv Guildmage** {W}{U} — Creature — Human Wizard 2/2
> {W}{U}: Target creature gains flying until end of turn.
> {3}{W}{U}: Detain target nonland permanent an opponent controls. (Until your next turn, that permanent can't attack or block and its activated abilities can't be activated.)

**P159c** — for `mana-sink` the engine would bring:
**Helvault** {3} — Legendary Artifact
> {1}, {T}: Exile target creature you control.
> {7}, {T}: Exile target creature you don't control.
> When Helvault is put into a graveyard from the battlefield, return all cards exiled with it to the battlefield under their owners' control.

**P159d** — for `mana-sink` the engine would bring:
**Mystic Skull // Mystic Monstrosity** {2} — Artifact // Artifact Creature — Construct
> {1}, {T}: Add one mana of any color.
> {5}, {T}: Transform this artifact. // Lands you control have "{T}: Add one mana of any color."

---

### C160
**Fecund Greenshell** {3}{G}{G} — Creature — Elemental Turtle 4/6
> Reach
> As long as you control ten or more lands, creatures you control get +2/+2.
> Whenever this creature or another creature you control with toughness greater than its power enters, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped. Otherwise, put it into your hand.

The engine says it looks for: `high-toughness`

**P160a** — for `high-toughness` the engine would bring:
**Ornithopter of Paradise** {2} — Artifact Creature — Thopter 0/2
> Flying
> {T}: Add one mana of any color.

**P160b** — for `high-toughness` the engine would bring:
**Silhana Starfletcher** {2}{G} — Creature — Elf Druid Archer 1/3
> Reach (This creature can block creatures with flying.)
> As this creature enters, choose a color.
> {T}: Add one mana of the chosen color.

---

### C161
**Aesi, Tyrant of Gyre Strait** {4}{G}{U} — Legendary Creature — Serpent 5/5
> You may play an additional land on each of your turns.
> Landfall — Whenever a land you control enters, you may draw a card.

The engine says it looks for: `landfall`

**P161a** — for `landfall` the engine would bring:
**Journey of Discovery** {2}{G} — Sorcery
> Choose one —
> • Search your library for up to two basic land cards, reveal them, put them into your hand, then shuffle.
> • You may play up to two additional lands this turn.
> Entwine {2}{G} (Choose both if you pay the entwine cost.)

**P161b** — for `landfall` the engine would bring:
**Slimefoot's Survey** {4}{G} — Sorcery
> Domain — Search your library for up to two land cards that each have a basic land type, put them onto the battlefield tapped, then shuffle. Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to one of them on top of your library and the rest on the bottom of your library in a random order.

---

### C162
**Spitebellows** {5}{R} — Creature — Elemental 6/1
> When this creature leaves the battlefield, it deals 6 damage to target creature.
> Evoke {1}{R}{R} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

The engine says it looks for: `sac-outlet`

**P162a** — for `sac-outlet` the engine would bring:
**Fiery Conclusion** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Fiery Conclusion deals 5 damage to target creature.

**P162b** — for `sac-outlet` the engine would bring:
**Eye of Yawgmoth** {3} — Artifact
> {3}, {T}, Sacrifice a creature: Reveal a number of cards from the top of your library equal to the sacrificed creature's power. Put one into your hand and exile the rest.

---

### C163
**Sling-Gang Lieutenant** {3}{B} — Creature — Goblin 1/1
> When this creature enters, create two 1/1 red Goblin creature tokens.
> Sacrifice a Goblin: Target player loses 1 life and you gain 1 life.

The engine says it looks for: `sacrifice`, `tribe-goblin`

**P163a** — for `sacrifice` the engine would bring:
**Drainpipe Vermin** {B} — Creature — Rat 1/1
> When this creature dies, you may pay {B}. If you do, target player discards a card.

**P163b** — for `sacrifice` the engine would bring:
**Precursor Golem** {5} — Artifact Creature — Golem 3/3
> When this creature enters, create two 3/3 colorless Golem artifact creature tokens.
> Whenever a player casts an instant or sorcery spell that targets only a single Golem, that player copies that spell for each other Golem that spell could target. Each copy targets a different one of those Golems.

**P163c** — for `tribe-goblin` the engine would bring:
**Warren Weirding** {1}{B} — Kindred Sorcery — Goblin
> Target player sacrifices a creature of their choice. If a Goblin is sacrificed this way, that player creates two 1/1 black Goblin Rogue creature tokens, and those tokens gain haste until end of turn.

**P163d** — for `tribe-goblin` the engine would bring:
**Ultimate Green Goblin** {1}{B/R}{B/R} — Legendary Creature — Goblin Villain 5/4
> At the beginning of your upkeep, discard a card, then create a Treasure token.
> Mayhem {2}{B/R} (You may cast this card from your graveyard for {2}{B/R} if you discarded it this turn. Timing rules still apply.)

---

### C164
**Pegasus Courser** {2}{W} — Creature — Pegasus 1/3
> Flying
> Whenever this creature attacks, another target attacking creature gains flying until end of turn.

The engine says it looks for: `saboteur`

**P164a** — for `saboteur` the engine would bring:
**Precinct Captain** {W}{W} — Creature — Human Soldier 2/2
> First strike
> Whenever this creature deals combat damage to a player, create a 1/1 white Soldier creature token.

**P164b** — for `saboteur` the engine would bring:
**Grateful Apparition** {1}{W} — Creature — Spirit 1/1
> Flying
> Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C165
**Daredevil's Billy Club** {1}{R} — Artifact — Equipment
> When this Equipment enters, it deals 2 damage to any target and 1 damage to you.
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `saboteur`

**P165a** — for `saboteur` the engine would bring:
**Jenny, Generated Anomaly** {2}{R}{W} — Legendary Creature — Time Lord Soldier 2/3
> Double strike
> Whenever Jenny deals combat damage to a player, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P165b** — for `saboteur` the engine would bring:
**Azra Oddsmaker** {1}{B}{R} — Creature — Azra Warrior 3/3
> At the beginning of combat on your turn, you may discard a card. If you do, choose a creature. Whenever that creature deals combat damage to a player this turn, you draw two cards.

---

### C166
**Springing Tiger** {3}{G} — Creature — Cat 3/3
> Threshold — This creature gets +2/+2 as long as there are seven or more cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`

**P166a** — for `graveyard` the engine would bring:
**Elaborate Firecannon** {2} — Artifact
> This artifact doesn't untap during your untap step.
> {4}, {T}: This artifact deals 2 damage to any target.
> At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

**P166b** — for `graveyard` the engine would bring:
**Golgari Brownscale** {1}{G}{G} — Creature — Lizard 2/3
> When this card is put into your hand from your graveyard, you gain 2 life.
> Dredge 2 (If you would draw a card, you may mill two cards instead. If you do, return this card from your graveyard to your hand.)

**P166c** — for `mill` the engine would bring:
**Lammastide Weave** {1}{G} — Instant
> Choose a card name, then target player mills a card. If a card with the chosen name was milled this way, you gain life equal to its mana value.
> Draw a card.

**P166d** — for `mill` the engine would bring:
**Glowing One** {2}{G} — Creature — Zombie Mutant 2/2
> Deathtouch
> Whenever this creature deals combat damage to a player, they get four rad counters.
> Whenever a player mills a nonland card, you gain 1 life.

---

### C167
**Seasoned Pyromancer** {1}{R}{R} — Creature — Human Shaman 2/2
> When this creature enters, discard two cards, then draw two cards. For each nonland card discarded this way, create a 1/1 red Elemental creature token.
> {3}{R}{R}, Exile this card from your graveyard: Create two 1/1 red Elemental creature tokens.

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P167a** — for `discard` the engine would bring:
**Casey Jones, Vigilante** {1}{R}{R} — Legendary Creature — Human Berserker 4/3
> When Casey Jones enters, draw three cards. At the beginning of your next upkeep, discard three cards at random.

**P167b** — for `discard` the engine would bring:
**Goramou the Coral-Taken** {1}{R}{G} — Legendary Creature — Shark 3/4
> When Goramou enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you discard one or more land cards, you may exile one of them from your graveyard. If you do, put that card onto the battlefield tapped at the beginning of the next end step.

**P167c** — for `graveyard-ability` the engine would bring:
**Arcane Infusion** {U}{R} — Instant
> Look at the top four cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Flashback {3}{U}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P167d** — for `graveyard-ability` the engine would bring:
**Kindle the Inner Flame** {3}{R} — Kindred Sorcery — Elemental
> Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
> Flashback—{1}{R}, Behold three Elementals. (You may cast this card from your graveyard for its flashback cost. Then exile it. To behold an Elemental, choose an Elemental you control or reveal an Elemental card from your hand.)

**P167e** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P167f** — for `mill` the engine would bring:
**The Warring Triad** {3} — Legendary Artifact Creature — God 5/5
> Flying, trample, haste
> As long as there are fewer than eight cards in your graveyard, The Warring Triad isn't a creature.
> {T}, Mill a card: Target player adds one mana of any color. (Activate only as an instant.)

---

### C168
**Monoskelion** {2} — Artifact Creature — Construct 1/1
> This creature enters with a +1/+1 counter on it.
> {1}, Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

The engine says it looks for: `counters`, `proliferate`

**P168a** — for `proliferate` the engine would bring:
**Serum Snare** {1}{U} — Instant
> Return target nonland permanent to its owner's hand. If that permanent had mana value 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P168b** — for `proliferate` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P168c** — for `counters` the engine would bring:
**Pharika's Spawn** {3}{B} — Creature — Gorgon 3/4
> Escape—{5}{B}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with two +1/+1 counters on it. When it enters this way, each opponent sacrifices a non-Gorgon creature of their choice.

**P168d** — for `counters` the engine would bring:
**Awaken the Inferno** {4}{R} — Sorcery
> Awaken the Inferno deals 6 damage to target creature or planeswalker an opponent controls. Put a +1/+1 counter on up to one target creature you control.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

---

### C169
**Bloodfire Enforcers** {3}{R} — Creature — Human Monk 5/2
> This creature has first strike and trample as long as an instant card and a sorcery card are in your graveyard.

The engine says it looks for: `spells`, `discard`, `mill`

**P169a** — for `discard` the engine would bring:
**Twinned Vision** {1}{U/R} — Instant
> Draw a card. If this spell wasn't cast from your hand, draw two cards instead.
> Flashback—{1}{U/R}{U/R}, Discard a card. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P169b** — for `discard` the engine would bring:
**Dangerous Wager** {1}{R} — Instant
> Discard your hand, then draw two cards.

**P169c** — for `mill` the engine would bring:
**Grub's Command** {3}{B}{R} — Kindred Sorcery — Goblin
> Choose two —
> • Create a token that's a copy of target Goblin you control.
> • Creatures target player controls get +1/+1 and gain haste until end of turn.
> • Destroy target artifact or creature.
> • Target player mills five cards, then puts each Goblin card milled this way into their hand.

**P169d** — for `mill` the engine would bring:
**Tablet of Discovery** {2}{R} — Artifact
> When this artifact enters, mill a card. You may play that card this turn. (To mill a card, put the top card of your library into your graveyard.)
> {T}: Add {R}.
> {T}: Add {R}{R}. Spend this mana only to cast instant and sorcery spells.

**P169e** — for `spells` the engine would bring:
**Break Out** {R}{G} — Sorcery
> Look at the top six cards of your library. You may reveal a creature card from among them. If that card has mana value 2 or less, you may put it onto the battlefield and it gains haste until end of turn. If you didn't put the revealed card onto the battlefield this way, put it into your hand. Put the rest on the bottom of your library in a random order.

**P169f** — for `spells` the engine would bring:
**Cast into the Fire** {1}{R} — Instant
> Choose one —
> • Cast into the Fire deals 1 damage to each of up to two target creatures.
> • Exile target artifact.

---

### C170
**La Forge, Thoughtful as Ever** {3}{U} — Legendary Creature — Human Artificer 2/4
> {T}: For each permanent you control that you've put a counter on this turn, create a 1/1 blue Faerie creature token with flying.

The engine says it looks for: `counters`, `proliferate`

**P170a** — for `proliferate` the engine would bring:
**Gitaxian Anatomist** {3}{U} — Creature — Phyrexian Wizard 2/5
> When this creature enters, you may tap it. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P170b** — for `proliferate` the engine would bring:
**Flux Channeler** {2}{U} — Creature — Human Wizard 2/2
> Whenever you cast a noncreature spell, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P170c** — for `counters` the engine would bring:
**Eternal Skylord** {4}{U} — Creature — Zombie Wizard 3/3
> When this creature enters, amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)
> Zombie tokens you control have flying.

**P170d** — for `counters` the engine would bring:
**Arcbound Worker** {1} — Artifact Creature — Construct 0/0
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)
