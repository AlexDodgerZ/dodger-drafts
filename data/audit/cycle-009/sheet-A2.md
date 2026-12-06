# Pairing audit cycle-009, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-009/A2.txt.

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

### C071
**Might Makes Right** {5}{R} — Enchantment
> At the beginning of combat on your turn, if you control each creature on the battlefield with the greatest power, gain control of target creature an opponent controls until end of turn. Untap that creature. It gains haste until end of turn. (It can attack and {T} this turn.)

The engine says it looks for: `sac-outlet`

**P071a** — for `sac-outlet` the engine would bring:
**Blazing Hellhound** {2}{B}{R} — Creature — Elemental Dog 4/3
> {1}, Sacrifice another creature: This creature deals 1 damage to any target.

**P071b** — for `sac-outlet` the engine would bring:
**Phyrexian Vault** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.

---

### C072
**Soul Separator** {3} — Artifact
> {5}, {T}, Sacrifice this artifact: Exile target creature card from your graveyard. Create a token that's a copy of that card, except it's 1/1, it's a Spirit in addition to its other types, and it has flying. Create a black Zombie creature token with power equal to that card's power and toughness equal to that card's toughness.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P072a** — for `graveyard` the engine would bring:
**Sibsig Icebreakers** {2}{B} — Creature — Zombie 2/3
> When this creature enters, each player discards a card.

**P072b** — for `graveyard` the engine would bring:
**Sylvia Tilly, Joy of Discovery** {2}{G} — Legendary Creature — Human Scientist Artificer 2/2
> When Sylvia Tilly enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> At the beginning of combat on your turn, you may pay {1} and exile a card from your graveyard. When you do, put a +1/+1 counter on target creature.

**P072c** — for `discard` the engine would bring:
**Mog, Moogle Warrior** {1}{R}{W} — Legendary Creature — Moogle Warrior 1/2
> Lifelink
> Dance — At the beginning of your end step, each player may discard a card. Each player who discarded a card this way draws a card. If a creature card was discarded this way, you create a 1/2 white Moogle creature token with lifelink. Then if a noncreature card was discarded this way, put a +1/+1 counter on each Moogle you control.

**P072d** — for `discard` the engine would bring:
**Valentina Allegra de Fontaine** {2}{B} — Legendary Creature — Human Spy Villain 2/3
> Other Villains you control are Heroes in addition to their other types.
> {T}: Target Hero you control connives. Activate only as a sorcery. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P072e** — for `mill` the engine would bring:
**Mysterio's Phantasm** {1}{U} — Creature — Illusion Villain 1/3
> Flying, vigilance
> Whenever this creature attacks, mill a card. (Put the top card of your library into your graveyard.)

**P072f** — for `mill` the engine would bring:
**Aftermath Analyst** {1}{G} — Creature — Elf Detective 1/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{G}, Sacrifice this creature: Return all land cards from your graveyard to the battlefield tapped.

---

### C073
**Dream Strix** {2}{U} — Creature — Bird Illusion 3/2
> Flying
> When this creature becomes the target of a spell, sacrifice it.
> When this creature dies, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

The engine says it looks for: `sac-outlet`, `lessons`

**P073a** — for `lessons` the engine would bring:
**Lost Days** {4}{U} — Instant — Lesson
> The owner of target creature or enchantment puts it into their library second from the top or on the bottom. You create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P073b** — for `lessons` the engine would bring:
**Abandon Attachments** {1}{U/R} — Instant — Lesson
> You may discard a card. If you do, draw two cards.

**P073c** — for `sac-outlet` the engine would bring:
**Grafted Identity** {2}{U}{U} — Enchantment — Aura
> As an additional cost to cast this spell, sacrifice a creature.
> Enchant creature
> You control enchanted creature.
> Enchanted creature gets +1/+1.

**P073d** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

---

### C074
**Proft, Consulting Detective** {1}{U} — Legendary Creature — Human Detective 2/2
> Whenever you scry or surveil, you may pay {2}. If you do, put a +1/+1 counter on Proft and draw a card. (Draw after you scry or surveil.)

The engine says it looks for: `scry`

**P074a** — for `scry` the engine would bring:
**Preordain** {U} — Sorcery
> Scry 2, then draw a card. (To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P074b** — for `scry` the engine would bring:
**Voyage's End** {1}{U} — Instant
> Return target creature to its owner's hand. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C075
**Elrond, Moon-Reader** {2}{U} — Legendary Creature — Elf Noble 3/3
> Whenever you activate an ability of a creature, draw a card. This ability triggers only once each turn.
> {5}{U}{U}: Exile up to two other target nonland permanents you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

The engine says it looks for: `activated-ability`, `etb`

**P075a** — for `activated-ability` the engine would bring:
**Survivor of the Unseen** {2}{U} — Creature — Human Wizard 2/1
> Cumulative upkeep {2} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> {T}: Draw two cards, then put a card from your hand on top of your library.

**P075b** — for `activated-ability` the engine would bring:
**Coastline Chimera** {3}{U} — Creature — Chimera 1/5
> Flying
> {1}{W}: This creature can block an additional creature this turn.

**P075c** — for `etb` the engine would bring:
**Merrow Skyswimmer** {3}{W/U}{W/U} — Creature — Merfolk Soldier 2/2
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Flying, vigilance
> When this creature enters, create a 1/1 white and blue Merfolk creature token.

**P075d** — for `etb` the engine would bring:
**Inspired Skypainter // Maestro's Gift** {U}{R} // {3}{U}{R} — Creature — Lizard Wizard // Sorcery 2/2
> Flying
> When this creature enters and whenever one or more creature tokens you control deal combat damage to a player, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a token that's a copy of target creature you control. That token gains haste until end of turn.

---

### C076
**Bark of Doran** {1}{W} — Artifact — Equipment
> Equipped creature gets +0/+1.
> As long as equipped creature's toughness is greater than its power, it assigns combat damage equal to its toughness rather than its power.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `high-toughness`

**P076a** — for `high-toughness` the engine would bring:
**Spectral Gateguards** {4}{W} — Creature — Spirit Soldier 2/5
> Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
> As long as this creature is paired with another creature, both creatures have vigilance.

**P076b** — for `high-toughness` the engine would bring:
**Shieldmage Advocate** {2}{W} — Creature — Human Cleric 1/3
> {T}: Return target card from an opponent's graveyard to their hand. Prevent all damage that would be dealt to any target this turn by a source of your choice.

---

### C077
**Colossal Rattlewurm** {2}{G}{G} — Creature — Wurm 6/5
> Colossal Rattlewurm has flash as long as you control a Desert.
> Trample
> {1}{G}, Exile this card from your graveyard: Search your library for a Desert card, put it onto the battlefield tapped, then shuffle.

The engine says it looks for: `discard`, `mill`, `has:desert`

(no card in the pool supplies `has:desert`)

**P077c** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P077d** — for `mill` the engine would bring:
**Kraven's Last Hunt** {3}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Mill five cards. When you do, this Saga deals damage equal to the greatest power among creature cards in your graveyard to target creature.
> II — Target creature you control gets +2/+2 until end of turn.
> III — Return target creature card from your graveyard to your hand.

**P077e** — for `discard` the engine would bring:
**Deepwood Drummer** {1}{G} — Creature — Human Spellshaper 1/1
> {G}, {T}, Discard a card: Target creature gets +2/+2 until end of turn.

**P077f** — for `discard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

---

### C078
**Marvin, Murderous Mimic** {2} — Legendary Artifact Creature — Toy 2/2
> Marvin has all activated abilities of creatures you control that don't have the same name as this creature.

The engine says it looks for: `activated-ability`

**P078a** — for `activated-ability` the engine would bring:
**Butch DeLoria, Tunnel Snake** {1}{B} — Legendary Creature — Human Rogue 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Tunnel Snakes Rule! — Whenever Butch DeLoria attacks, it gets +1/+1 until end of turn for each other Rogue and/or Snake you control.
> {1}{B}: Put a menace counter on another target creature. It becomes a Rogue in addition to its other types.

**P078b** — for `activated-ability` the engine would bring:
**Wick, the Whorled Mind** {3}{B} — Legendary Creature — Rat Warlock 2/4
> Whenever Wick or another Rat you control enters, create a 1/1 black Snail creature token if you don't control a Snail. Otherwise, put a +1/+1 counter on a Snail you control.
> {U}{B}{R}, Sacrifice a Snail: Wick deals damage equal to the sacrificed creature's power to each opponent. Then draw cards equal to the sacrificed creature's power.

---

### C079
**Brawn** {3}{G} — Creature — Incarnation 3/3
> Trample
> As long as this card is in your graveyard and you control a Forest, creatures you control have trample.

The engine says it looks for: `discard`, `mill`

**P079a** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P079b** — for `mill` the engine would bring:
**Nyx Weaver** {1}{B}{G} — Enchantment Creature — Spider 2/3
> Reach
> At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B}{G}, Exile this creature: Return target card from your graveyard to your hand.

**P079c** — for `discard` the engine would bring:
**Racers' Scoreboard** {4} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this artifact enters, draw two cards, then discard a card.
> Max speed — Spells you cast cost {1} less to cast.

**P079d** — for `discard` the engine would bring:
**Charnel Troll** {1}{B}{G} — Creature — Troll 4/4
> Trample
> At the beginning of your upkeep, exile a creature card from your graveyard. If you do, put a +1/+1 counter on this creature. Otherwise, sacrifice it.
> {B}{G}, Discard a creature card: Put a +1/+1 counter on this creature.

---

### C080
**Rimefeather Owl** {5}{U}{U} — Snow Creature — Bird */*
> Flying
> Rimefeather Owl's power and toughness are each equal to the number of snow permanents on the battlefield.
> {1}{S}: Put an ice counter on target permanent.
> Permanents with ice counters on them are snow.

The engine says it looks for: `snow`, `has:land+snow`, `has:permanent+snow`

**P080a** — for `snow` the engine would bring:
**Phyrexian Soulgorger** {3} — Snow Artifact Creature — Phyrexian Construct 8/8
> Cumulative upkeep—Sacrifice a creature. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

**P080b** — for `snow` the engine would bring:
**Ice-Fang Coatl** {G}{U} — Snow Creature — Snake 1/1
> Flash
> Flying
> When this creature enters, draw a card.
> This creature has deathtouch as long as you control at least three other snow permanents.

**P080c** — for `has:permanent+snow` the engine would bring:
**Phyrexian Soulgorger** {3} — Snow Artifact Creature — Phyrexian Construct 8/8
> Cumulative upkeep—Sacrifice a creature. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

**P080d** — for `has:permanent+snow` the engine would bring:
**Moritte of the Frost** {2}{G}{U}{U} — Legendary Snow Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> You may have Moritte enter as a copy of a permanent you control, except it's legendary and snow in addition to its other types and, if it's a creature, it enters with two additional +1/+1 counters on it and has changeling.

(no card in the pool supplies `has:land+snow`)

---

### C081
**Hanna, Ship's Navigator** {1}{W}{U} — Legendary Creature — Human Artificer 1/2
> {1}{W}{U}, {T}: Return target artifact or enchantment card from your graveyard to your hand.

The engine says it looks for: `artifacts`, `enchantments`

**P081a** — for `artifacts` the engine would bring:
**Corpse Cur** {4} — Artifact Creature — Phyrexian Dog 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature enters, you may return target creature card with infect from your graveyard to your hand.

**P081b** — for `artifacts` the engine would bring:
**Whirlermaker** {3} — Artifact
> {4}, {T}: Create a 1/1 colorless Thopter artifact creature token with flying.

**P081c** — for `enchantments` the engine would bring:
**The Day of the Doctor** {3}{R}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III — Exile cards from the top of your library until you exile a legendary card. You may play that card for as long as this Saga remains on the battlefield. Put the rest of those exiled cards on the bottom of your library in a random order.
> IV — Choose up to three Doctors. You may exile all other creatures. If you do, this Saga deals 13 damage to you.

**P081d** — for `enchantments` the engine would bring:
**Glory Bearers** {3}{W} — Enchantment Creature — Human Cleric 3/4
> Whenever another creature you control attacks, it gets +0/+1 until end of turn.

---

### C082
**Horses of the Bruinen** {3}{U}{U} — Sorcery
> Return up to two target creatures to their owners' hands. Scry 1. The Ring tempts you.

The engine says it looks for: `ring`

**P082a** — for `ring` the engine would bring:
**Lord of the Nazgûl** {3}{U}{B} — Legendary Creature — Wraith Noble 4/3
> Flying
> Wraiths you control have protection from Ring-bearers.
> Whenever you cast an instant or sorcery spell, create a 3/3 black Wraith creature token with menace. Then if you control nine or more Wraiths, Wraiths you control have base power and toughness 9/9 until end of turn.

**P082b** — for `ring` the engine would bring:
**Bilbo, Retired Burglar** {1}{U}{R} — Legendary Creature — Halfling Rogue 1/3
> When Bilbo enters or leaves the battlefield, the Ring tempts you.
> Whenever Bilbo deals combat damage to a player, create a Treasure token.

---

### C083
**Tunnel Tipster** {1}{G} — Creature — Mole Scout 1/1
> At the beginning of your end step, if a face-down creature entered the battlefield under your control this turn, put a +1/+1 counter on this creature.
> {T}: Add {G}.

The engine says it looks for: `morph`

**P083a** — for `morph` the engine would bring:
**Segmented Krotiq** {5}{G} — Creature — Insect 6/5
> Megamorph {6}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

**P083b** — for `morph` the engine would bring:
**Ethereal Ambush** {3}{G}{U} — Instant
> Manifest the top two cards of your library. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

---

### C084
**Spinal Centipede** {2}{B} — Creature — Insect 3/2
> When this creature dies, put a +1/+1 counter on target creature you control.

The engine says it looks for: `counters`, `sac-outlet`

**P084a** — for `sac-outlet` the engine would bring:
**Nasty End** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Draw two cards. If the sacrificed creature was legendary, draw three cards instead.

**P084b** — for `sac-outlet` the engine would bring:
**Blazing Hellhound** {2}{B}{R} — Creature — Elemental Dog 4/3
> {1}, Sacrifice another creature: This creature deals 1 damage to any target.

**P084c** — for `counters` the engine would bring:
**Myriad Construct** {4} — Artifact Creature — Construct 4/4
> Kicker {3}
> If this creature was kicked, it enters with a +1/+1 counter on it for each nonbasic land your opponents control.
> When this creature becomes the target of a spell, sacrifice it and create a number of 1/1 colorless Construct artifact creature tokens equal to its power.

**P084d** — for `counters` the engine would bring:
**Necropolis Regent** {3}{B}{B}{B} — Creature — Vampire 6/5
> Flying
> Whenever a creature you control deals combat damage to a player, put that many +1/+1 counters on it.

---

### C085
**Alpharael, Stonechosen** {3}{B}{B} — Legendary Creature — Human Cleric 3/3
> Ward—Discard a card at random.
> Void — Whenever Alpharael attacks, if a nonland permanent left the battlefield this turn or a spell was warped this turn, defending player loses half their life, rounded up.

The engine says it looks for: `sacrifice`, `interaction`

**P085a** — for `interaction` the engine would bring:
**Feed the Serpent** {2}{B}{B} — Instant
> Exile target creature or planeswalker.

**P085b** — for `interaction` the engine would bring:
**Refurbished Familiar** {3}{B} — Artifact Creature — Zombie Rat 2/1
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> Flying
> When this creature enters, each opponent discards a card. For each opponent who can't, you draw a card.

**P085c** — for `sacrifice` the engine would bring:
**June, Bounty Hunter** {1}{B} — Legendary Creature — Human Mercenary 2/2
> June can't be blocked as long as you've drawn two or more cards this turn.
> {1}, Sacrifice another creature: Create a Clue token. Activate only during your turn. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P085d** — for `sacrifice` the engine would bring:
**Raffine's Silencer** {2}{B} — Creature — Human Assassin 1/1
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> When this creature dies, target creature an opponent controls gets -X/-X until end of turn, where X is this creature's power.

---

### C086
**Willowdusk, Essence Seer** {1}{B}{G} — Legendary Creature — Dryad Druid 3/3
> {1}, {T}: Choose another target creature. Put a number of +1/+1 counters on it equal to the amount of life you gained this turn or the amount of life you lost this turn, whichever is greater. Activate only as a sorcery.

The engine says it looks for: `lifegain`

**P086a** — for `lifegain` the engine would bring:
**Daemogoth Woe-Eater** {1}{B}{B/G}{G} — Creature — Demon 7/6
> At the beginning of your upkeep, sacrifice a creature.
> When you sacrifice this creature, each opponent discards a card, you draw a card, and you gain 2 life.

**P086b** — for `lifegain` the engine would bring:
**Apothecary Stomper** {4}{G}{G} — Creature — Elephant 4/4
> Vigilance (Attacking doesn't cause this creature to tap.)
> When this creature enters, choose one —
> • Put two +1/+1 counters on target creature you control.
> • You gain 4 life.

---

### C087
**Farmstead Gleaner** {3} — Artifact Creature — Scarecrow 2/2
> This creature doesn't untap during your untap step.
> {2}, {Q}: Put a +1/+1 counter on this creature. ({Q} is the untap symbol.)

The engine says it looks for: `tap-ability`

**P087a** — for `tap-ability` the engine would bring:
**Cabal Torturer** {1}{B}{B} — Creature — Human Minion 1/1
> {B}, {T}: Target creature gets -1/-1 until end of turn.
> Threshold — {3}{B}{B}, {T}: Target creature gets -2/-2 until end of turn. Activate only if there are seven or more cards in your graveyard.

**P087b** — for `tap-ability` the engine would bring:
**Elite Arcanist** {3}{U} — Creature — Human Wizard 1/1
> When this creature enters, you may exile an instant card from your hand.
> {X}, {T}: Copy the exiled card. You may cast the copy without paying its mana cost. X is the mana value of the exiled card.

---

### C088
**Dawnhart Geist** {1}{W} — Creature — Spirit Warlock 1/3
> Whenever you cast an enchantment spell, you gain 2 life.

The engine says it looks for: `enchantments`

**P088a** — for `enchantments` the engine would bring:
**Historian's Boon** {3}{W} — Enchantment
> Whenever this enchantment or another nontoken enchantment you control enters, create a 1/1 white Soldier creature token.
> Whenever the final chapter ability of a Saga you control triggers, create a 4/4 white Angel creature token with flying and vigilance.

**P088b** — for `enchantments` the engine would bring:
**Righteous Authority** {3}{W}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 for each card in its controller's hand.
> At the beginning of the draw step of enchanted creature's controller, that player draws an additional card.

---

### C089
**Fiery Conclusion** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Fiery Conclusion deals 5 damage to target creature.

The engine says it looks for: `death-trigger`, `tokens`

**P089a** — for `death-trigger` the engine would bring:
**Dragonfly Swarm** {1}{U}{R} — Creature — Dragon Insect */3
> Flying, ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> This creature's power is equal to the number of noncreature, nonland cards in your graveyard.
> When this creature dies, if there's a Lesson card in your graveyard, draw a card.

**P089b** — for `death-trigger` the engine would bring:
**Filigree Crawler** {4} — Artifact Creature — Insect 2/2
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.

**P089c** — for `tokens` the engine would bring:
**Class-4 Tactical Cube** {4} — Artifact — Spacecraft 4/4
> When this Spacecraft enters, create two 1/1 colorless Borg artifact creature tokens.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
> 7+ | Flying
> Artifact creatures you control get +1/+1.

**P089d** — for `tokens` the engine would bring:
**Boarding Action** {1}{R} — Sorcery
> Create a 2/1 red Klingon Warrior creature token with haste.
> Beam me up {2}{R} (You may cast this card from your graveyard for {2}{R} if you also return a creature you control to its owner's hand. Then exile this spell.)

---

### C090
**Incisor Glider** {1}{W} — Artifact Creature — Phyrexian Construct 1/3
> Flying
> Corrupted — Whenever this creature attacks, if an opponent has three or more poison counters, creatures you control get +1/+1 until end of turn.

The engine says it looks for: `poison`

**P090a** — for `poison` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P090b** — for `poison` the engine would bring:
**Crawling Chorus** {W} — Creature — Phyrexian Horror 1/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

---

### C091
**Fury Charm** {1}{R} — Instant
> Choose one —
> • Destroy target artifact.
> • Target creature gets +1/+1 and gains trample until end of turn.
> • Remove two time counters from target permanent or suspended card.

The engine says it looks for: `time-counters`

**P091a** — for `time-counters` the engine would bring:
**Rusting Golem** {4} — Artifact Creature — Golem */*
> Fading 5 (This creature enters with five fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
> Rusting Golem's power and toughness are each equal to the number of fade counters on it.

**P091b** — for `time-counters` the engine would bring:
**Cursed Recording** {2}{R}{R} — Artifact
> Whenever you cast an instant or sorcery spell, put a time counter on this artifact. Then if there are seven or more time counters on it, remove those counters and it deals 20 damage to you.
> {T}: When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

---

### C092
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P092a** — for `graveyard` the engine would bring:
**Iron-Shield Elf** {1}{B} — Creature — Elf Warrior 3/1
> Discard a card: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

**P092b** — for `graveyard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

**P092c** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P092d** — for `mill` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P092e** — for `discard` the engine would bring:
**Gluttonous Guest** {2}{B} — Creature — Vampire 1/4
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Blood token, you gain 1 life.

**P092f** — for `discard` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

---

### C093
**Kor Entanglers** {4}{W} — Creature — Kor Soldier Ally 3/4
> Rally — Whenever this creature or another Ally you control enters, tap target creature an opponent controls.

The engine says it looks for: `tribe-ally`

**P093a** — for `tribe-ally` the engine would bring:
**Pretending Poxbearers** {1}{W/B} — Creature — Human Citizen Ally 2/1
> When this creature dies, create a 1/1 white Ally creature token.

**P093b** — for `tribe-ally` the engine would bring:
**Toph, the First Metalbender** {1}{R}{G}{W} — Legendary Creature — Human Warrior Ally 3/3
> Nontoken artifacts you control are lands in addition to their other types. (They don't gain the ability to {T} for mana.)
> At the beginning of your end step, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

---

### C094
**Dr. Madison Li** {U}{R}{W} — Legendary Creature — Human Scientist 2/3
> Whenever you cast an artifact spell, you get {E} (an energy counter).
> {T}, Pay {E}: Target creature gets +1/+0 and gains trample and haste until end of turn.
> {T}, Pay {E}{E}{E}: Draw a card.
> {T}, Pay {E}{E}{E}{E}{E}: Return target artifact card from your graveyard to the battlefield tapped.

The engine says it looks for: `artifacts`, `graveyard`, `energy`

**P094a** — for `energy` the engine would bring:
**Aether Inspector** {3}{W} — Creature — Dwarf Artificer 2/3
> Vigilance
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

**P094b** — for `energy` the engine would bring:
**Reservoir Walker** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you gain 3 life and get {E}{E}{E} (three energy counters).

**P094c** — for `artifacts` the engine would bring:
**Foundry Assembler** {5} — Artifact Creature — Assembly-Worker 3/3
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)

**P094d** — for `artifacts` the engine would bring:
**Umezawa's Jitte** {2} — Legendary Artifact — Equipment
> Whenever equipped creature deals combat damage, put two charge counters on Umezawa's Jitte.
> Remove a charge counter from Umezawa's Jitte: Choose one —
> • Equipped creature gets +2/+2 until end of turn.
> • Target creature gets -1/-1 until end of turn.
> • You gain 2 life.
> Equip {2}

**P094e** — for `graveyard` the engine would bring:
**Mission Briefing** {U}{U} — Instant
> Surveil 2, then choose an instant or sorcery card in your graveyard. You may cast it this turn. If that spell would be put into your graveyard, exile it instead. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P094f** — for `graveyard` the engine would bring:
**Ultimecia, Time Sorceress // Ultimecia, Omnipotent** {3}{U}{B} — Legendary Creature — Human Warlock // Legendary Creature — Nightmare Warlock 4/5
> Whenever Ultimecia enters or attacks, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> At the beginning of your end step, you may pay {4}{U}{U}{B}{B} and exile eight cards from your graveyard. If you do, transform Ultimecia. // Menace (This creature can't be blocked except by two or more creatures.)
> Time Compression — When this creature transforms into Ultimecia, Omnipotent, take an extra turn after this one.

---

### C095
**Beluna Grandsquall // Seek Thrills** {G}{U}{R} // {2}{G}{U}{R} — Legendary Creature — Giant Noble // Instant — Adventure 4/4
> Trample
> Permanent spells you cast that have an Adventure cost {1} less to cast. // Mill seven cards. Then put all cards that have an Adventure from among the milled cards into your hand.

The engine says it looks for: `adventure`

**P095a** — for `adventure` the engine would bring:
**Vantress Transmuter // Croaking Curse** {3}{U} // {1}{U} — Creature — Human Wizard // Sorcery — Adventure 3/4
>  // Tap target creature. Create a Cursed Role token attached to it. (Enchanted creature is 1/1.)

**P095b** — for `adventure` the engine would bring:
**Galvanic Giant // Storm Reading** {3}{U} // {5}{U}{U} — Creature — Giant Wizard // Instant — Adventure 3/3
> Whenever you cast a spell with mana value 5 or greater, tap target creature an opponent controls and put a stun counter on it. // Draw four cards, then discard two cards. (Then exile this card. You may cast the creature later from exile.)

---

### C096
**Vindictive Flamestoker** {R} — Creature — Phyrexian Wizard 1/2
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> {6}{R}, Sacrifice this creature: Discard your hand, then draw four cards. This ability costs {1} less to activate for each oil counter on this creature.

The engine says it looks for: `noncreature`, `graveyard-ability`

**P096a** — for `graveyard-ability` the engine would bring:
**Ancient Grudge** {1}{R} — Instant
> Destroy target artifact.
> Flashback {G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P096b** — for `graveyard-ability` the engine would bring:
**Convenient Target** {R} — Enchantment — Aura
> Enchant creature
> When this Aura enters, suspect enchanted creature. (It has menace and can't block.)
> Enchanted creature gets +1/+1.
> {2}{R}: Return this card from your graveyard to your hand.

**P096c** — for `noncreature` the engine would bring:
**Hungry Flames** {2}{R} — Instant
> Hungry Flames deals 3 damage to target creature and 2 damage to target player or planeswalker.

**P096d** — for `noncreature` the engine would bring:
**Ghitu War Cry** {2}{R} — Enchantment
> {R}: Target creature gets +1/+0 until end of turn.

---

### C097
**Shuttle Ace** {4}{W} — Creature — Kelpien Pilot 4/4
> During your turn, this creature has flying.
> Whenever this creature becomes tapped, you gain 2 life.

The engine says it looks for: `vehicles`, `tap-ability`

**P097a** — for `vehicles` the engine would bring:
**Broadcast Rambler** {4}{W} — Artifact — Vehicle 5/4
> When this Vehicle enters, create a 1/1 colorless Thopter artifact creature token with flying.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P097b** — for `vehicles` the engine would bring:
**Brute Suit** {3} — Artifact — Vehicle 4/3
> Vigilance
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P097c** — for `tap-ability` the engine would bring:
**Esquire of the King** {W} — Creature — Human Soldier 1/1
> {4}{W}, {T}: Creatures you control get +1/+1 until end of turn. This ability costs {2} less to activate if you control a legendary creature.

**P097d** — for `tap-ability` the engine would bring:
**Femeref Healer** {1}{W} — Creature — Human Cleric 1/1
> {T}: Prevent the next 1 damage that would be dealt to any target this turn.

---

### C098
**Ruthless Technomancer** {3}{B} — Creature — Human Wizard 2/4
> When this creature enters, you may sacrifice another creature you control. If you do, create a number of Treasure tokens equal to that creature's power.
> {2}{B}, Sacrifice X artifacts: Return target creature card with power X or less from your graveyard to the battlefield. X can't be 0.

The engine says it looks for: `artifacts`, `sacrifice`, `mill`

**P098a** — for `artifacts` the engine would bring:
**Bilbo's Ring** {3} — Legendary Artifact — Equipment
> During your turn, equipped creature has hexproof and can't be blocked.
> Whenever equipped creature attacks alone, you draw a card and you lose 1 life.
> Equip Halfling {1} ({1}: Attach to target Halfling you control. Equip only as a sorcery.)
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P098b** — for `artifacts` the engine would bring:
**Cogwork Archivist** {6} — Artifact Creature — Construct 4/5
> Reach
> {2}, {T}: Put target card from a graveyard on the bottom of its owner's library.

**P098c** — for `sacrifice` the engine would bring:
**Black Mage's Rod** {1}{B} — Artifact — Equipment
> Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
> Equipped creature gets +1/+0, has "Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent," and is a Wizard in addition to its other types.
> Equip {3}

**P098d** — for `sacrifice` the engine would bring:
**Great Goblin, Foul-Hearted** {3}{B}{R} — Legendary Creature — Goblin Noble 3/3
> Whenever Great Goblin enters or attacks, amass Goblins 3. (Put three +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
> Armies you control have trample.

**P098e** — for `mill` the engine would bring:
**Morgue Thrull** {2}{B} — Creature — Thrull 2/2
> Sacrifice this creature: Mill three cards.

**P098f** — for `mill` the engine would bring:
**Wondrous Crucible** {7} — Artifact
> Permanents you control have ward {2}.
> At the beginning of your end step, mill two cards, then exile a nonland card at random from your graveyard. Copy it. You may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

---

### C099
**Grixis Slavedriver** {5}{B} — Creature — Zombie Giant 4/4
> When this creature leaves the battlefield, create a 2/2 black Zombie creature token.
> Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `sac-outlet`, `discard`, `mill`

**P099a** — for `mill` the engine would bring:
**Doom's Servo-Guards** {1}{B} — Artifact Creature — Robot Villain 2/2
> When this creature enters, you gain 2 life and mill two cards. (Put the top two cards of your library into your graveyard.)

**P099b** — for `mill` the engine would bring:
**King Narfi's Betrayal** {1}{U}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Each player mills four cards. Then you may exile a creature or planeswalker card from each graveyard.
> II, III — Until end of turn, you may cast spells from among cards exiled with this Saga, and you may spend mana as though it were mana of any color to cast those spells.

**P099c** — for `sac-outlet` the engine would bring:
**Dusk Mangler** {5}{B}{B} — Creature — Horror 5/4
> As an additional cost to cast this spell, sacrifice a creature, discard a card, or pay 4 life.
> When this creature enters, each opponent sacrifices a creature of their choice, discards a card, and loses 4 life.

**P099d** — for `sac-outlet` the engine would bring:
**Vampire Warlord** {4}{B} — Creature — Vampire Warrior 4/2
> Sacrifice another creature: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

**P099e** — for `discard` the engine would bring:
**Conqueror's Galleon // Conqueror's Foothold** {4} — Artifact — Vehicle // Land 2/10
> When this Vehicle attacks, exile it at end of combat, then return it to the battlefield transformed under your control.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.) // (Transforms from Conqueror's Galleon.)
> {T}: Add {C}.
> {2}, {T}: Draw a card, then discard a card.
> {4}, {T}: Draw a card.
> {6}, {T}: Return target card from your graveyard to your hand.

**P099f** — for `discard` the engine would bring:
**Earsplitting Rats** {3}{B} — Creature — Rat 2/1
> When this creature enters, each player discards a card.
> Discard a card: Regenerate this creature.

---

### C100
**Volcanic Vision** {5}{R}{R} — Sorcery
> Return target instant or sorcery card from your graveyard to your hand. Volcanic Vision deals damage equal to that card's mana value to each creature your opponents control. Exile Volcanic Vision.

The engine says it looks for: `spells`

**P100a** — for `spells` the engine would bring:
**Strife Scholar // Awaken the Ages** {2}{R} // {5}{R} — Creature — Orc Sorcerer // Sorcery 3/2
> Ward—Pay 2 life.
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create two 2/2 red and white Spirit creature tokens.

**P100b** — for `spells` the engine would bring:
**Angrath's Rampage** {B}{R} — Sorcery
> Choose one —
> • Target player sacrifices an artifact of their choice.
> • Target player sacrifices a creature of their choice.
> • Target player sacrifices a planeswalker of their choice.

---

### C101
**All Will Be One** {3}{R}{R} — Enchantment
> Whenever you put one or more counters on a permanent or player, this enchantment deals that much damage to target opponent, creature an opponent controls, or planeswalker an opponent controls.

The engine says it looks for: `counters`, `enchantments`, `proliferate`, `poison`

**P101a** — for `proliferate` the engine would bring:
**Kilo, Apogee Mind** {U}{R}{W} — Legendary Artifact Creature — Robot Artificer 3/3
> Haste
> Whenever Kilo becomes tapped, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P101b** — for `proliferate` the engine would bring:
**Cacophony Scamp** {R} — Creature — Phyrexian Goblin Warrior 1/1
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> When this creature dies, it deals damage equal to its power to any target.

**P101c** — for `poison` the engine would bring:
**Decimator Web** {4} — Artifact
> {4}, {T}: Target opponent loses 2 life, gets a poison counter, then mills six cards.

**P101d** — for `poison` the engine would bring:
**Virulent Silencer** {3} — Artifact Creature — Robot Assassin 2/3
> Whenever a nontoken artifact creature you control deals combat damage to a player, that player gets two poison counters. (A player with ten or more poison counters loses the game.)

**P101e** — for `enchantments` the engine would bring:
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

**P101f** — for `enchantments` the engine would bring:
**Mardu Runemark** {2}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> Enchanted creature has first strike as long as you control a white or black permanent.

---

### C102
**Persistent Marshstalker** {1}{B} — Creature — Rat Berserker 3/1
> This creature gets +1/+0 for each other Rat you control.
> Threshold — Whenever you attack with one or more Rats, if there are seven or more cards in your graveyard, you may pay {2}{B}. If you do, return this card from your graveyard to the battlefield tapped and attacking.

The engine says it looks for: `graveyard`, `tribe-rat`, `discard`, `mill`

**P102a** — for `discard` the engine would bring:
**Fanatic of the Harrowing** {3}{B} — Creature — Human Cleric 2/2
> When this creature enters, each player discards a card. If you discarded a card this way, draw a card.

**P102b** — for `discard` the engine would bring:
**Lotleth Troll** {B}{G} — Creature — Zombie Troll 2/1
> Trample
> Discard a creature card: Put a +1/+1 counter on this creature.
> {B}: Regenerate this creature.

**P102c** — for `mill` the engine would bring:
**Wailing Ghoul** {1}{B} — Creature — Zombie 1/3
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)

**P102d** — for `mill` the engine would bring:
**Seedship Broodtender** {B}{G} — Creature — Insect Citizen 2/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{B}{G}, Sacrifice this creature: Return target creature or Spacecraft card from your graveyard to the battlefield. Activate only as a sorcery.

**P102e** — for `graveyard` the engine would bring:
**Snooping Newsie** {U}{B} — Creature — Human Rogue 2/2
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there are five or more mana values among cards in your graveyard, this creature gets +1/+1 and has lifelink.

**P102f** — for `graveyard` the engine would bring:
**Seedship Broodtender** {B}{G} — Creature — Insect Citizen 2/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{B}{G}, Sacrifice this creature: Return target creature or Spacecraft card from your graveyard to the battlefield. Activate only as a sorcery.

---

### C103
**Living Lore** {3}{U} — Creature — Avatar */*
> As this creature enters, exile an instant or sorcery card from your graveyard.
> Living Lore's power and toughness are each equal to the exiled card's mana value.
> Whenever this creature deals combat damage, you may sacrifice it. If you do, you may cast the exiled card without paying its mana cost.

The engine says it looks for: `spells`, `mill`, `discard`

**P103a** — for `spells` the engine would bring:
**Artificer's Epiphany** {2}{U} — Instant
> Draw two cards. If you control no artifacts, discard a card.

**P103b** — for `spells` the engine would bring:
**Deep Analysis** {3}{U} — Sorcery
> Target player draws two cards.
> Flashback—{1}{U}, Pay 3 life. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P103c** — for `mill` the engine would bring:
**Thassa's Bounty** {5}{U} — Sorcery
> Draw three cards. Target player mills three cards.

**P103d** — for `mill` the engine would bring:
**Compelling Argument** {1}{U} — Sorcery
> Target player mills five cards.
> Cycling {U} ({U}, Discard this card: Draw a card.)

**P103e** — for `discard` the engine would bring:
**Dihada's Ploy** {1}{U}{B} — Instant
> Draw two cards, then discard a card. You gain life equal to the number of cards you've discarded this turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P103f** — for `discard` the engine would bring:
**Rousing Read** {2}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, draw two cards, then discard a card.
> Enchanted creature gets +1/+1 and has flying.

---

### C104
**Mind Over Matter** {2}{U}{U}{U}{U} — Enchantment
> Discard a card: You may tap or untap target artifact, creature, or land.

The engine says it looks for: `graveyard-ability`, `tap-ability`

**P104a** — for `tap-ability` the engine would bring:
**Gomazoa** {2}{U} — Creature — Jellyfish 0/3
> Defender, flying
> {T}: Put this creature and each creature it's blocking on top of their owners' libraries, then those players shuffle.

**P104b** — for `tap-ability` the engine would bring:
**Bonded Fetch** {2}{U} — Creature — Homunculus 0/2
> Defender, haste
> {T}: Draw a card, then discard a card.

**P104c** — for `graveyard-ability` the engine would bring:
**Smoke Shroud** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has flying.
> When a Ninja you control enters, you may return this card from your graveyard to the battlefield attached to that creature.

**P104d** — for `graveyard-ability` the engine would bring:
**Screaming Swarm** {5}{U} — Creature — Bird Horror 4/4
> Flying
> Whenever you attack with one or more creatures, target player mills that many cards. (To mill a card, a player puts the top card of their library into their graveyard.)
> {2}{U}: Put this card from your graveyard into your library second from the top.

---

### C105
**Blinding Drone** {1}{U} — Creature — Eldrazi Drone 1/3
> Devoid (This card has no color.)
> {C}, {T}: Tap target creature. ({C} represents colorless mana.)

The engine says it looks for: `colorless-mana`

**P105a** — for `colorless-mana` the engine would bring:
**Honest Work** {U} — Enchantment — Aura
> Enchant creature an opponent controls
> When this Aura enters, tap enchanted creature and remove all counters from it.
> Enchanted creature loses all abilities and is a Citizen with base power and toughness 1/1 and "{T}: Add {C}" named Humble Merchant. (It loses all other creature types and names.)

**P105b** — for `colorless-mana` the engine would bring:
**Drownyard Lurker** {7} — Creature — Eldrazi Trilobite 7/7
> Vigilance
> When you cast or cycle Drownyard Lurker, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."
> Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)

---

### C106
**Cool but Rude** {1}{R} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> Whenever you attack, you may discard a card. If you do, draw a card.
> {1}{R}: Level 2
> Whenever you discard a card, this Class deals 2 damage to each opponent.
> {1}{R}: Level 3
> When this Class becomes level 3, search your library for a card, put it into your hand, shuffle, then discard a card at random.

The engine says it looks for: `graveyard-ability`, `discard`

**P106a** — for `discard` the engine would bring:
**Sazacap's Brew** {1}{R} — Instant
> Gift a tapped Fish (You may promise an opponent a gift as you cast this spell. If you do, they create a tapped 1/1 blue Fish creature token before its other effects.)
> As an additional cost to cast this spell, discard a card.
> Target player draws two cards. If the gift was promised, target creature you control gets +2/+0 until end of turn.

**P106b** — for `discard` the engine would bring:
**Key to the Side-Door** {1} — Artifact
> {2}, {T}: Target creature can't be blocked this turn.
> {1}, {T}, Discard a legendary card with the same name as a legendary permanent you control: Draw two cards.

**P106c** — for `graveyard-ability` the engine would bring:
**Illustrious Historian** {1}{R} — Creature — Human Shaman 2/1
> {5}, Exile this card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P106d** — for `graveyard-ability` the engine would bring:
**Claim // Fame** {B} // {1}{R} — Sorcery // Sorcery
> Return target creature card with mana value 2 or less from your graveyard to the battlefield. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Target creature gets +2/+0 and gains haste until end of turn.

---

### C107
**Strength of the Harvest // Haven of the Harvest** {2}{G/W} — Enchantment — Aura // Land
> Enchant creature
> Enchanted creature gets +1/+1 for each creature and/or enchantment you control. // This land enters tapped.
> {T}: Add {G} or {W}.

The engine says it looks for: `enchantments`

**P107a** — for `enchantments` the engine would bring:
**Nyx Weaver** {1}{B}{G} — Enchantment Creature — Spider 2/3
> Reach
> At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B}{G}, Exile this creature: Return target card from your graveyard to your hand.

**P107b** — for `enchantments` the engine would bring:
**Sun Clasp** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+3.
> {W}: Return enchanted creature to its owner's hand.

---

### C108
**Nick Fury, Agent of S.H.I.E.L.D.** {W} — Legendary Creature — Human Spy Hero 2/1
> Power-up — {W}{U}{B}{R}{G}: Put two +1/+1 counters on Nick Fury, then look at the top seven cards of your library. You may put a Hero, Equipment, or Vehicle card from among them onto the battlefield. If it's a double-faced card, you may transform it. Put the rest on the bottom of your library in a random order. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

The engine says it looks for: `equipment`, `vehicles`

**P108a** — for `equipment` the engine would bring:
**True-Faith Censer** {2} — Artifact — Equipment
> Equipped creature gets +1/+1 and has vigilance.
> As long as equipped creature is a Human, it gets an additional +1/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P108b** — for `equipment` the engine would bring:
**The Black Arrow** {3} — Legendary Artifact — Equipment
> Flash
> When The Black Arrow enters, it deals 1 damage to any target. If a Dragon is dealt damage this way, destroy it.
> Equipped creature gets +1/+1 and has reach.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P108c** — for `vehicles` the engine would bring:
**Night Scythe** {3} — Artifact — Vehicle 3/1
> Flying
> Invasion Beams — When this Vehicle enters, create a 2/2 black Necron Warrior artifact creature token.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P108d** — for `vehicles` the engine would bring:
**N'Yami-Class Mother Ship** {6} — Artifact — Vehicle 5/7
> Flying, vigilance, haste
> Whenever this Vehicle deals combat damage to a player, look at the top card of your library. If it's a permanent card, you may put it onto the battlefield. If you don't put it onto the battlefield, put it into your hand.
> Crew 3

---

### C109
**Involuntary Employment** {3}{R} — Sorcery
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `sac-outlet`

**P109a** — for `sac-outlet` the engine would bring:
**Phyrexian Vault** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.

**P109b** — for `sac-outlet` the engine would bring:
**Betrayer's Bargain** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature or enchantment or pay {2}.
> Betrayer's Bargain deals 5 damage to target creature. If that creature would die this turn, exile it instead.

---

### C110
**Bazaar Trademage** {2}{U} — Creature — Human Wizard 3/4
> Flying
> When this creature enters, draw two cards, then discard three cards.

The engine says it looks for: `reanimation`, `graveyard-ability`

**P110a** — for `reanimation` the engine would bring:
**Mirko, Obsessive Theorist** {1}{U}{B} — Legendary Creature — Vampire Detective 1/3
> Flying, vigilance
> Whenever you surveil, put a +1/+1 counter on Mirko.
> At the beginning of your end step, you may return target creature card with power less than Mirko's from your graveyard to the battlefield with a finality counter on it. (If it would die, exile it instead.)

**P110b** — for `reanimation` the engine would bring:
**Yore-Tiller Nephilim** {W}{U}{B}{R} — Creature — Nephilim 2/2
> Whenever this creature attacks, return target creature card from your graveyard to the battlefield tapped and attacking.

**P110c** — for `graveyard-ability` the engine would bring:
**Aven Initiate** {3}{U} — Creature — Bird Warrior 3/2
> Flying
> Embalm {6}{U} ({6}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Bird Warrior with no mana cost. Embalm only as a sorcery.)

**P110d** — for `graveyard-ability` the engine would bring:
**Brackwater Elemental** {2}{U} — Creature — Elemental 4/4
> When this creature attacks or blocks, sacrifice it at the beginning of the next end step.
> Unearth {2}{U} ({2}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C111
**Greater Mossdog** {3}{G} — Creature — Plant Dog 3/3
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

The engine says it looks for: `discard`, `mill`

**P111a** — for `discard` the engine would bring:
**Krosan Archer** {3}{G} — Creature — Centaur Archer 2/3
> Reach (This creature can block creatures with flying.)
> {G}, Discard a card: This creature gets +0/+2 until end of turn.

**P111b** — for `discard` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P111c** — for `mill` the engine would bring:
**Patient Naturalist** {2}{G} — Creature — Human Scout 2/3
> When this creature enters, mill three cards. Put a land card from among the milled cards into your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

**P111d** — for `mill` the engine would bring:
**Dogmeat, Ever Loyal** {R}{G}{W} — Legendary Creature — Dog 3/3
> When Dogmeat enters, mill five cards, then return an Aura or Equipment card from your graveyard to your hand.
> Whenever a creature you control that's enchanted or equipped attacks, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

---

### C112
**Kodama of the West Tree** {2}{G} — Legendary Creature — Spirit 3/3
> Reach
> Modified creatures you control have trample. (Equipment, Auras you control, and counters are modifications.)
> Whenever a modified creature you control deals combat damage to a player, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

The engine says it looks for: `counters`, `equipment`

**P112a** — for `counters` the engine would bring:
**Sigardian Paladin** {2}{G}{W} — Creature — Human Knight 4/4
> As long as you've put one or more +1/+1 counters on a creature this turn, this creature has trample and lifelink.
> {1}{G}{W}: Target creature you control with a +1/+1 counter on it gains trample and lifelink until end of turn.

**P112b** — for `counters` the engine would bring:
**Clockwork Vorrac** {5} — Artifact Creature — Boar Beast 0/0
> Trample
> This creature enters with four +1/+1 counters on it.
> Whenever this creature attacks or blocks, remove a +1/+1 counter from it at end of combat.
> {T}: Put a +1/+1 counter on this creature.

**P112c** — for `equipment` the engine would bring:
**Chariot of Victory** {3} — Artifact — Equipment
> Equipped creature has first strike, trample, and haste.
> Equip {1}

**P112d** — for `equipment` the engine would bring:
**Rocket-Powered Goblin Glider** {3} — Artifact — Equipment
> When this Equipment enters, if it was cast from your graveyard, attach it to target creature you control.
> Equipped creature gets +2/+0 and has flying and haste.
> Equip {2}
> Mayhem {2}

---

### C113
**Ebondeath, Dracolich** {2}{B}{B} — Legendary Creature — Zombie Dragon 5/2
> Flash
> Flying
> Ebondeath enters tapped.
> You may cast this card from your graveyard if a creature not named Ebondeath, Dracolich died this turn.

The engine says it looks for: `discard`, `mill`, `sacrifice`

**P113a** — for `sacrifice` the engine would bring:
**Drainpipe Vermin** {B} — Creature — Rat 1/1
> When this creature dies, you may pay {B}. If you do, target player discards a card.

**P113b** — for `sacrifice` the engine would bring:
**Din of the Fireherd** {5}{B/R}{B/R}{B/R} — Sorcery
> Create a 5/5 black and red Elemental creature token. Target opponent sacrifices a creature of their choice for each black creature you control, then sacrifices a land of their choice for each red creature you control.

**P113c** — for `discard` the engine would bring:
**Rakdos Headliner** {B}{R} — Creature — Devil 3/3
> Haste
> Echo—Discard a card. (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

**P113d** — for `discard` the engine would bring:
**Hallway Heckler // Vicious Verse** {2}{R} // {B/R} — Creature — Elemental Sorcerer // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}, Discard a card: Draw a card. // Vicious Verse deals 1 damage to target opponent.

**P113e** — for `mill` the engine would bring:
**Gisa and Geralf** {2}{U}{B} — Legendary Creature — Human Wizard 4/4
> When Gisa and Geralf enters, mill four cards.
> Once during each of your turns, you may cast a Zombie creature spell from your graveyard.

**P113f** — for `mill` the engine would bring:
**Black Widow, Daring Operative** {4}{B} — Legendary Creature — Human Spy Hero 3/4
> Menace (This creature can't be blocked except by two or more creatures.)
> When Black Widow enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> Whenever Black Widow deals combat damage to a player, each opponent loses life equal to the number of creature cards in your graveyard.

---

### C114
**Burn at the Stake** {2}{R}{R}{R} — Sorcery
> As an additional cost to cast this spell, tap any number of untapped creatures you control.
> Burn at the Stake deals damage to any target equal to three times the number of creatures tapped this way.

The engine says it looks for: `tokens`

**P114a** — for `tokens` the engine would bring:
**Akoum Stonewaker** {1}{R} — Creature — Human Shaman 2/1
> Landfall — Whenever a land you control enters, you may pay {2}{R}. If you do, create a 3/1 red Elemental creature token with trample and haste. Exile that token at the beginning of the next end step.

**P114b** — for `tokens` the engine would bring:
**Conversion Chamber** {3} — Artifact
> {2}, {T}: Exile target artifact card from a graveyard. Put a charge counter on this artifact.
> {2}, {T}, Remove a charge counter from this artifact: Create a 3/3 colorless Phyrexian Golem artifact creature token.

---

### C115
**Gravebreaker Lamia** {4}{B} — Enchantment Creature — Snake Lamia 4/4
> Lifelink
> When this creature enters, search your library for a card, put it into your graveyard, then shuffle.
> Spells you cast from your graveyard cost {1} less to cast.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P115a** — for `graveyard` the engine would bring:
**Discovery // Dispersal** {1}{U/B} // {3}{U}{B} — Sorcery // Instant
> Surveil 2, then draw a card. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.) // Each opponent returns a nonland permanent they control with the greatest mana value among permanents they control to its owner's hand, then discards a card.

**P115b** — for `graveyard` the engine would bring:
**Breach the Multiverse** {5}{B}{B} — Sorcery
> Each player mills ten cards. For each player, choose a creature or planeswalker card in that player's graveyard. Put those cards onto the battlefield under your control. Then each creature you control becomes a Phyrexian in addition to its other types.

**P115c** — for `graveyard-ability` the engine would bring:
**Fires of Undeath** {2}{R} — Instant
> Fires of Undeath deals 2 damage to any target.
> Flashback {5}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P115d** — for `graveyard-ability` the engine would bring:
**Grim Repriser** {B}{R} — Creature — Zombie Bard 2/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> {B}{R}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if an opponent has been dealt noncombat damage this turn. (If a creature with a finality counter on it would die, exile it instead.)

---

### C116
**Troyan, Gutsy Explorer** {1}{G}{U} — Legendary Creature — Vedalken Scout 1/3
> {T}: Add {G}{U}. Spend this mana only to cast spells with mana value 5 or greater or spells with {X} in their mana costs.
> {U}, {T}: Draw a card, then discard a card.

The engine says it looks for: `has:card+mv>=5`, `x-spells`, `graveyard-ability`

**P116a** — for `x-spells` the engine would bring:
**Untamed Might** {X}{G} — Instant
> Target creature gets +X/+X until end of turn.

**P116b** — for `x-spells` the engine would bring:
**Awakened Awareness** {X}{U}{U} — Enchantment — Aura
> Enchant artifact or creature
> When this Aura enters, put X +1/+1 counters on enchanted permanent.
> As long as enchanted permanent is a creature, it has base power and toughness 1/1.

**P116c** — for `has:card+mv>=5` the engine would bring:
**Ghoultree** {7}{G} — Creature — Zombie Treefolk 10/10
> This spell costs {1} less to cast for each creature card in your graveyard.

**P116d** — for `has:card+mv>=5` the engine would bring:
**Witness of the Ages** {6} — Artifact Creature — Golem 4/4
> Morph {5} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P116e** — for `graveyard-ability` the engine would bring:
**Fervent Denial** {3}{U}{U} — Instant
> Counter target spell.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P116f** — for `graveyard-ability` the engine would bring:
**Feeling of Dread** {1}{W} — Instant
> Tap up to two target creatures.
> Flashback {1}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C117
**Sephiroth, Planet's Heir** {4}{U}{B} — Legendary Creature — Human Avatar Soldier 4/4
> Vigilance (Attacking doesn't cause this creature to tap.)
> When Sephiroth enters, creatures your opponents control get -2/-2 until end of turn.
> Whenever a creature an opponent controls dies, put a +1/+1 counter on Sephiroth.

The engine says it looks for: `sacrifice`, `removal`

**P117a** — for `removal` the engine would bring:
**Zealous Persecution** {W}{B} — Instant
> Until end of turn, creatures you control get +1/+1 and creatures your opponents control get -1/-1.

**P117b** — for `removal` the engine would bring:
**Enchanted River's Grasp** {2}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, tap enchanted creature and remove all counters from it.
> Enchanted creature loses all abilities and doesn't untap during its controller's untap step.

**P117c** — for `sacrifice` the engine would bring:
**Genku, Future Shaper** {2}{W}{U} — Legendary Creature — Moonfolk Wizard 2/5
> Whenever another nontoken permanent you control leaves the battlefield, choose one that hasn't been chosen this turn. Create a creature token with those characteristics.
> • 2/2 white Fox with vigilance.
> • 1/2 blue Moonfolk with flying.
> • 1/1 black Rat with lifelink.
> {3}{W}{U}: Put a +1/+1 counter on each creature you control.

**P117d** — for `sacrifice` the engine would bring:
**Guardian Automaton** {4} — Artifact Creature — Construct 3/3
> When this creature dies, you gain 3 life.

---

### C118
**Coastal Wizard** {2}{U}{U} — Creature — Human Wizard 1/1
> {T}: Return this creature and another target creature to their owners' hands. Activate only during your turn, before attackers are declared.

The engine says it looks for: `etb`

**P118a** — for `etb` the engine would bring:
**Reflector Mage** {1}{W}{U} — Creature — Human Wizard 2/3
> When this creature enters, return target creature an opponent controls to its owner's hand. That creature's owner can't cast spells with the same name as that creature until your next turn.

**P118b** — for `etb` the engine would bring:
**Council of Echoes** {4}{U}{U} — Creature — Spirit Advisor 4/4
> Flying
> Descend 4 — When this creature enters, if there are four or more permanent cards in your graveyard, return up to one target nonland permanent other than this creature to its owner's hand.

---

### C119
**Whiptail Moloch** {4}{R} — Creature — Lizard 6/3
> When this creature enters, it deals 3 damage to target creature you control.

The engine says it looks for: `high-toughness`

**P119a** — for `high-toughness` the engine would bring:
**Kavaron Skywarden** {4}{R} — Creature — Kavu Soldier 4/5
> Reach
> Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, put a +1/+1 counter on this creature.

**P119b** — for `high-toughness` the engine would bring:
**Equilibrium Adept** {3}{R} — Creature — Dog Monk 2/4
> When this creature enters, exile the top card of your library. Until the end of your next turn, you may play that card.
> Flurry — Whenever you cast your second spell each turn, this creature gains double strike until end of turn.

---

### C120
**Mercurial Spelldancer** {1}{U} — Creature — Phyrexian Rogue 2/1
> This creature can't be blocked.
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> Whenever this creature deals combat damage to a player, you may remove two oil counters from it. If you do, when you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

The engine says it looks for: `spells`

**P120a** — for `spells` the engine would bring:
**Mystic Denial** {1}{U}{U} — Instant
> Counter target creature or sorcery spell.

**P120b** — for `spells` the engine would bring:
**Stall Out** {1}{U} — Sorcery
> Tap target creature or Vehicle, then put three stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> Cycling {2} ({2}, Discard this card: Draw a card.)
