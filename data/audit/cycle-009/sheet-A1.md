# Pairing audit cycle-009, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-009/A1.txt.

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

### C021
**Vexing Sphinx** {1}{U}{U} — Creature — Sphinx 4/4
> Flying
> Cumulative upkeep—Discard a card. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> When this creature dies, draw a card for each age counter on it.

The engine says it looks for: `sac-outlet`, `graveyard-ability`

**P021a** — for `sac-outlet` the engine would bring:
**Ertai, the Corrupted** {2}{W}{U}{B} — Legendary Creature — Phyrexian Human Wizard 3/4
> {U}, {T}, Sacrifice a creature or enchantment: Counter target spell.

**P021b** — for `sac-outlet` the engine would bring:
**Phyrexian Vault** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.

**P021c** — for `graveyard-ability` the engine would bring:
**Memories Returning** {2}{U}{U} — Sorcery
> Reveal the top five cards of your library. Put one of them into your hand. Then choose an opponent. They put one on the bottom of your library. Then you put one into your hand. Then they put one on the bottom of your library. Put the other into your hand.
> Flashback {7}{U}{U}

**P021d** — for `graveyard-ability` the engine would bring:
**Sleep of the Dead** {U} — Sorcery
> Tap target creature. It doesn't untap during its controller's next untap step.
> Escape—{2}{U}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

---

### C022
**Vivi Ornitier** {1}{U}{R} — Legendary Creature — Wizard 0/3
> {0}: Add X mana in any combination of {U} and/or {R}, where X is Vivi Ornitier's power. Activate only during your turn and only once each turn.
> Whenever you cast a noncreature spell, put a +1/+1 counter on Vivi Ornitier and it deals 1 damage to each opponent.

The engine says it looks for: `noncreature`

**P022a** — for `noncreature` the engine would bring:
**Price of Loyalty** {2}{R} — Sorcery
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. If mana from a Treasure was spent to cast this spell, that creature gets +2/+0 until end of turn.

**P022b** — for `noncreature` the engine would bring:
**Final Flare** {2}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature or enchantment.
> Final Flare deals 5 damage to target creature.

---

### C023
**Nico Minoru, Runaway** {3}{R} — Legendary Creature — Human Warlock Hero 2/4
> Whenever you cast a spell from anywhere other than your hand, Nico Minoru deals 2 damage to each opponent.
> {2}{R}, {T}, Discard a card: Exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P023a** — for `cast-from-exile` the engine would bring:
**Muerra, Trash Tactician** {1}{R}{G} — Legendary Creature — Raccoon Warrior 2/4
> At the beginning of your first main phase, add {R} or {G} for each Raccoon you control.
> Whenever you expend 4, you gain 3 life. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)
> Whenever you expend 8, exile the top two cards of your library. Until the end of your next turn, you may play those cards.

**P023b** — for `cast-from-exile` the engine would bring:
**Judoon Enforcers** {5}{R}{W} — Creature — Alien Rhino Soldier 8/8
> Trample
> No more than one creature can attack you each combat.
> Suspend 6—{1}{R}{W} (Rather than cast this card from your hand, you may pay {1}{R}{W} and exile it with six time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

**P023c** — for `graveyard-ability` the engine would bring:
**Wild Hunger** {2}{G} — Instant
> Target creature gets +3/+1 and gains trample until end of turn.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P023d** — for `graveyard-ability` the engine would bring:
**Laughing Mad** {2}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

---

### C024
**Aerie Worshippers** {3}{U} — Creature — Human Cleric 2/4
> Inspired — Whenever this creature becomes untapped, you may pay {2}{U}. If you do, create a 2/2 blue Bird enchantment creature token with flying.

The engine says it looks for: `untap`

**P024a** — for `untap` the engine would bring:
**Thassa's Ire** {U} — Enchantment
> {3}{U}: You may tap or untap target creature.

**P024b** — for `untap` the engine would bring:
**North Pole Patrol** {2}{U} — Creature — Human Soldier Ally 2/3
> {T}: Untap another target permanent you control.
> Waterbend {3}, {T}: Tap target creature an opponent controls. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

---

### C025
**Skithiryx, the Blight Dragon** {3}{B}{B} — Legendary Creature — Phyrexian Dragon Skeleton 4/4
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {B}: Skithiryx gains haste until end of turn.
> {B}{B}: Regenerate Skithiryx.

The engine says it looks for: `poison`

**P025a** — for `poison` the engine would bring:
**Necrogen Rotpriest** {2}{B}{G} — Creature — Phyrexian Zombie Cleric 1/5
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
> Whenever a creature you control with toxic deals combat damage to a player, that player gets an additional poison counter.
> {1}{B}{G}: Target creature you control with toxic gains deathtouch until end of turn.

**P025b** — for `poison` the engine would bring:
**Decimator Web** {4} — Artifact
> {4}, {T}: Target opponent loses 2 life, gets a poison counter, then mills six cards.

---

### C026
**Shreds of Sanity** {2}{R} — Sorcery
> Return up to one target instant card and up to one target sorcery card from your graveyard to your hand, then discard a card. Exile Shreds of Sanity.

The engine says it looks for: `spells`

**P026a** — for `spells` the engine would bring:
**Zuko's Offense** {R} — Sorcery
> Zuko's Offense deals 2 damage to any target.

**P026b** — for `spells` the engine would bring:
**Goblin Surprise** {2}{R} — Instant
> Choose one —
> • Creatures you control get +2/+0 until end of turn.
> • Create two 1/1 red Goblin creature tokens.

---

### C027
**Inspiration from Beyond** {2}{U} — Sorcery
> Mill three cards, then return an instant or sorcery card from your graveyard to your hand.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `spells`, `discard`, `mill`

**P027a** — for `spells` the engine would bring:
**Fading Hope** {U} — Instant
> Return target creature to its owner's hand. If its mana value was 3 or less, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P027b** — for `spells` the engine would bring:
**Dimir Charm** {U}{B} — Instant
> Choose one —
> • Counter target sorcery spell.
> • Destroy target creature with power 2 or less.
> • Look at the top three cards of target player's library. Put one back and the rest into that player's graveyard.

**P027c** — for `discard` the engine would bring:
**Pulsating Illusion** {4}{U} — Creature — Illusion 0/1
> Flying
> Discard a card: This creature gets +4/+4 until end of turn. Activate only once each turn.

**P027d** — for `discard` the engine would bring:
**Shipwreck Sifters** {1}{U} — Creature — Spirit 1/2
> When this creature enters, draw a card, then discard a card.
> Whenever you discard a Spirit card or a card with disturb, put a +1/+1 counter on this creature.

**P027e** — for `mill` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P027f** — for `mill` the engine would bring:
**Merfolk Secretkeeper // Venture Deeper** {U} // {U} — Creature — Merfolk Wizard // Sorcery — Adventure 0/4
>  // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

---

### C028
**Psychic Frog** {U}{B} — Creature — Frog 1/2
> Whenever this creature deals combat damage to a player or planeswalker, draw a card.
> Discard a card: Put a +1/+1 counter on this creature.
> Exile three cards from your graveyard: This creature gains flying until end of turn.

The engine says it looks for: `graveyard`, `evasion-granting`, `graveyard-ability`, `mill`

**P028a** — for `evasion-granting` the engine would bring:
**Mask of Riddles** {U}{B} — Artifact — Equipment
> Equipped creature has fear. (It can't be blocked except by artifact creatures and/or black creatures.)
> Whenever equipped creature deals combat damage to a player, you may draw a card.
> Equip {2}

**P028b** — for `evasion-granting` the engine would bring:
**Agility Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {3}, {T}: Up to X target creatures you control each gain haste until end of turn and can't be blocked this turn except by creatures with haste, where X is the number of Bobbleheads you control as you activate this ability.

**P028c** — for `mill` the engine would bring:
**Inspiration from Beyond** {2}{U} — Sorcery
> Mill three cards, then return an instant or sorcery card from your graveyard to your hand.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P028d** — for `mill` the engine would bring:
**Emry, Lurker of the Loch** {2}{U} — Legendary Creature — Merfolk Wizard 1/2
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> When Emry enters, mill four cards.
> {T}: Choose target artifact card in your graveyard. You may cast that card this turn. (You still pay its costs. Timing rules still apply.)

**P028e** — for `graveyard-ability` the engine would bring:
**Eerie Soultender** {2}{B} — Creature — Spirit Cleric 3/1
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {4}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

**P028f** — for `graveyard-ability` the engine would bring:
**Genju of the Falls** {U} — Enchantment — Aura
> Enchant Island
> {2}: Enchanted Island becomes a 3/2 blue Spirit creature with flying until end of turn. It's still a land.
> When enchanted Island is put into a graveyard, you may return this card from your graveyard to your hand.

---

### C029
**Fiery Encore** {4}{R} — Sorcery
> Discard a card, then draw a card. When you discard a nonland card this way, Fiery Encore deals damage equal to that card's mana value to target creature or planeswalker.
> Storm (When you cast this spell, copy it for each spell cast before it this turn.)

The engine says it looks for: `spells`, `second-spell`, `graveyard-ability`

**P029a** — for `second-spell` the engine would bring:
**Infuriate** {R} — Instant
> Target creature gets +3/+2 until end of turn.

**P029b** — for `second-spell` the engine would bring:
**Terminate** {B}{R} — Instant
> Destroy target creature. It can't be regenerated.

**P029c** — for `graveyard-ability` the engine would bring:
**Duel Tactics** {R} — Sorcery
> Duel Tactics deals 1 damage to target creature. It can't block this turn.
> Flashback {1}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P029d** — for `graveyard-ability` the engine would bring:
**Sonic Assault** {1}{U}{R} — Instant
> Tap target creature. Sonic Assault deals 2 damage to that creature's controller.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P029e** — for `spells` the engine would bring:
**Play with Fire** {R} — Instant
> Play with Fire deals 2 damage to any target. If a player is dealt damage this way, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P029f** — for `spells` the engine would bring:
**Aang's Journey** {2} — Sorcery — Lesson
> Kicker {2} (You may pay an additional {2} as you cast this spell.)
> Search your library for a basic land card. If this spell was kicked, instead search your library for a basic land card and a Shrine card. Reveal those cards, put them into your hand, then shuffle.
> You gain 2 life.

---

### C030
**Entomber Exarch** {2}{B}{B} — Creature — Phyrexian Cleric 2/2
> When this creature enters, choose one —
> • Return target creature card from your graveyard to your hand.
> • Target opponent reveals their hand. You choose a noncreature card from it. That player discards that card.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P030a** — for `discard` the engine would bring:
**Fanatic of the Harrowing** {3}{B} — Creature — Human Cleric 2/2
> When this creature enters, each player discards a card. If you discarded a card this way, draw a card.

**P030b** — for `discard` the engine would bring:
**Diamond Lion** {2} — Artifact Creature — Cat 2/2
> {T}, Discard your hand, Sacrifice this creature: Add three mana of any one color. Activate only as an instant.

**P030c** — for `graveyard` the engine would bring:
**Revel Ruiner** {3}{B} — Creature — Octopus Rogue 3/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P030d** — for `graveyard` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P030e** — for `mill` the engine would bring:
**Venomized Cat** {2}{B} — Creature — Symbiote Cat Villain 2/3
> Deathtouch
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)

**P030f** — for `mill` the engine would bring:
**Technomancer** {5}{B}{B} — Artifact Creature — Necron Wizard 5/1
> When this creature enters, mill three cards, then return any number of artifact creature cards with total mana value 6 or less from your graveyard to the battlefield.

---

### C031
**Trawler Drake** {2}{U} — Creature — Phyrexian Drake 0/0
> Flying
> This creature enters with an oil counter on it.
> This creature gets +1/+1 for each oil counter on it.
> Whenever you cast a noncreature spell, put an oil counter on this creature.

The engine says it looks for: `noncreature`, `proliferate`

**P031a** — for `proliferate` the engine would bring:
**Mesmerizing Dose** {1}{U}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, tap enchanted creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Enchanted creature doesn't untap during its controller's untap step.

**P031b** — for `proliferate` the engine would bring:
**Voidwing Hybrid** {U}{B} — Creature — Phyrexian Bat 2/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When you proliferate, return this card from your graveyard to your hand.

**P031c** — for `noncreature` the engine would bring:
**Moonglove Extract** {3} — Artifact
> Sacrifice this artifact: It deals 2 damage to any target.

**P031d** — for `noncreature` the engine would bring:
**Silverskin Armor** {2} — Artifact — Equipment
> Equipped creature gets +1/+1 and is an artifact in addition to its other types.
> Equip {2}

---

### C032
**Winnowing** {4}{W}{W} — Sorcery
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> For each player, you choose a creature that player controls. Then each player sacrifices all other creatures they control that don't share a creature type with the chosen creature they control.

The engine says it looks for: `tribe-any`

**P032a** — for `tribe-any` the engine would bring:
**Photon, Lady of Light** {3}{W} — Legendary Creature — Human Hero 3/3
> Flying
> Whenever Photon attacks, exile up to one other target creature you control, then return that card to the battlefield under its owner's control.

**P032b** — for `tribe-any` the engine would bring:
**Selfless Savior** {W} — Creature — Dog 1/1
> Sacrifice this creature: Another target creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

---

### C033
**Command the Stage** {2}{R} — Sorcery
> Create a 2/2 colorless Wizard Soldier creature token named Cadet, then put a +1/+1 counter on each other Wizard token you control.
> At the beginning of each upkeep, if an opponent was dealt noncombat damage last turn, return this card from your graveyard to your hand.

The engine says it looks for: `discard`, `mill`, `tribe-wizard`

**P033a** — for `discard` the engine would bring:
**Flaring Cinder** {1}{U/R}{U/R} — Creature — Elemental Sorcerer 3/2
> When this creature enters and whenever you cast a spell with mana value 4 or greater, you may discard a card. If you do, draw a card.

**P033b** — for `discard` the engine would bring:
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

**P033c** — for `tribe-wizard` the engine would bring:
**Fire-Belly Changeling** {1}{R} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> {R}: This creature gets +1/+0 until end of turn. Activate no more than twice each turn.

**P033d** — for `tribe-wizard` the engine would bring:
**Wojek Embermage** {3}{R} — Creature — Human Wizard 1/2
> Radiance — {T}: This creature deals 1 damage to target creature and each other creature that shares a color with it.

**P033e** — for `mill` the engine would bring:
**Tomakul Scrapsmith** {2}{R} — Creature — Human Artificer 2/1
> When this creature enters, mill three cards. You may put an artifact card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P033f** — for `mill` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

---

### C034
**Kami of Restless Shadows** {4}{B} — Creature — Spirit 3/3
> When this creature enters, choose one —
> • Return up to one target Ninja or Rogue creature card from your graveyard to your hand.
> • Put target creature card from your graveyard on top of your library.

The engine says it looks for: `graveyard`, `tribe-ninja|rogue`, `discard`, `mill`

**P034a** — for `mill` the engine would bring:
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

**P034b** — for `mill` the engine would bring:
**Unseal the Necropolis** {2}{B} — Instant
> Each player mills three cards. Then you return up to two creature cards from your graveyard to your hand. (To mill three cards, a player puts the top three cards of their library into their graveyard.)

**P034c** — for `discard` the engine would bring:
**Razormane Masticore** {5} — Artifact Creature — Masticore 5/5
> First strike (This creature deals combat damage before creatures without first strike.)
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> At the beginning of your draw step, you may have this creature deal 3 damage to target creature.

**P034d** — for `discard` the engine would bring:
**Exiled Boggart** {1}{B} — Creature — Goblin Rogue 2/2
> When this creature dies, discard a card.

**P034e** — for `tribe-ninja|rogue` the engine would bring:
**Sootwalkers** {2}{B/R}{B/R} — Creature — Elemental Rogue 3/3
> This creature can't be blocked by white creatures.

**P034f** — for `tribe-ninja|rogue` the engine would bring:
**Definitely Not a Turtle** {3} — Creature — Mutant Ninja Turtle 3/2
> When this creature dies, look at the top six cards of your library. You may reveal a land or legendary Turtle card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

---

### C035
**Corrupted Conscience** {3}{U}{U} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> Enchanted creature has infect. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

The engine says it looks for: `poison`

**P035a** — for `poison` the engine would bring:
**Unctus's Retrofitter** {2}{U} — Creature — Phyrexian Artificer 2/3
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, up to one target artifact you control becomes an artifact creature with base power and toughness 4/4 for as long as this creature remains on the battlefield.

**P035b** — for `poison` the engine would bring:
**Aspirant's Ascent** {U} — Instant
> Until end of turn, target creature gets +1/+3 and gains flying and toxic 1. (Players dealt combat damage by that creature also get a poison counter.)

---

### C036
**Hawkeye, Bowslinger** {2}{W} — Legendary Creature — Human Archer Hero 3/3
> Reach, vigilance
> Whenever you cast a spell that targets a creature, put a +1/+1 counter on Hawkeye. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `heroic`, `interaction`

**P036a** — for `interaction` the engine would bring:
**Dismantling Blow** {2}{W} — Instant
> Kicker {2}{U} (You may pay an additional {2}{U} as you cast this spell.)
> Destroy target artifact or enchantment. If this spell was kicked, draw two cards.

**P036b** — for `interaction` the engine would bring:
**Temporal Isolation** {1}{W} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature has shadow. (It can block or be blocked by only creatures with shadow.)
> Prevent all damage that would be dealt by enchanted creature.

**P036c** — for `heroic` the engine would bring:
**Stoneskin** {2}{W} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets +0/+10.

**P036d** — for `heroic` the engine would bring:
**Mabel's Mettle** {1}{W} — Instant
> Target creature gets +2/+2 until end of turn. Up to one other target creature gets +1/+1 until end of turn.

---

### C037
**Hewed Stone Retainers** {3} — Artifact Creature — Golem 4/4
> Cast this spell only if you've cast another spell this turn.

The engine says it looks for: `spells`, `second-spell`

**P037a** — for `second-spell` the engine would bring:
**Barrin's Unmaking** {1}{U} — Instant
> Return target permanent to its owner's hand if that permanent shares a color with the most common color among all permanents or a color tied for most common.

**P037b** — for `second-spell` the engine would bring:
**Larger Than Life** {1}{G} — Sorcery
> Target creature gets +4/+4 and gains trample until end of turn.

**P037c** — for `spells` the engine would bring:
**Suffer the Past** {X}{B} — Instant
> Exile X target cards from target player's graveyard. For each card exiled this way, that player loses 1 life and you gain 1 life.

**P037d** — for `spells` the engine would bring:
**Strength of Cedars** {4}{G} — Instant — Arcane
> Target creature gets +X/+X until end of turn, where X is the number of lands you control.

---

### C038
**Sword of the Meek** {2} — Artifact — Equipment
> Equipped creature gets +1/+2.
> Equip {2}
> Whenever a 1/1 creature you control enters, you may return this card from your graveyard to the battlefield, then attach it to that creature.

The engine says it looks for: `tokens`, `discard`, `mill`, `has:creature+pow<=1+tou<=1`

**P038a** — for `tokens` the engine would bring:
**Grakmaw, Skyclave Ravager** {1}{B}{G} — Legendary Creature — Hydra Horror 0/0
> Grakmaw enters with three +1/+1 counters on it.
> Whenever another creature you control dies, if it had a +1/+1 counter on it, put a +1/+1 counter on Grakmaw.
> When Grakmaw dies, create an X/X black and green Hydra creature token, where X is the number of +1/+1 counters on Grakmaw.

**P038b** — for `tokens` the engine would bring:
**Sek'Kuar, Deathkeeper** {2}{B}{R}{G} — Legendary Creature — Orc Shaman 4/3
> Whenever another nontoken creature you control dies, create a 3/1 black and red Graveborn creature token with haste.

**P038c** — for `discard` the engine would bring:
**Windrider Wizard** {2}{U} — Creature — Human Wizard 2/2
> Flying
> Whenever you cast an instant, sorcery, or Wizard spell, you may draw a card. If you do, discard a card.

**P038d** — for `discard` the engine would bring:
**Hawkeye, Master Marksman** {1}{R} — Legendary Creature — Human Archer Hero 2/2
> Reach, first strike
> Trick Arrows — Whenever Hawkeye becomes tapped, you may pay {1} up to three times. When you do, choose up to that many —
> • Net — Target creature can't block this turn.
> • Explosive — Hawkeye deals 2 damage to target player.
> • Boomerang — Discard a card, then draw a card.

**P038e** — for `mill` the engine would bring:
**Crawling Infestation** {2}{G} — Enchantment
> At the beginning of your upkeep, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
> Whenever one or more creature cards are put into your graveyard from anywhere during your turn, create a 1/1 green Insect creature token. This ability triggers only once each turn.

**P038f** — for `mill` the engine would bring:
**Iceberg Cancrix** {1}{U} — Snow Creature — Crab 0/4
> Whenever another snow permanent you control enters, you may have target player mill two cards.

---

### C039
**Cosmos Elixir** {4} — Artifact
> At the beginning of your end step, draw a card if your life total is greater than your starting life total. Otherwise, you gain 2 life.

The engine says it looks for: `lifegain`

**P039a** — for `lifegain` the engine would bring:
**Sheltering Word** {1}{G} — Instant
> Target creature you control gains hexproof until end of turn. You gain life equal to that creature's toughness. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

**P039b** — for `lifegain` the engine would bring:
**Nutrient Block** {1} — Artifact — Food
> Indestructible (Effects that say "destroy" don't destroy this artifact.)
> {2}, {T}, Sacrifice this artifact: You gain 3 life.
> When this artifact is put into a graveyard from the battlefield, draw a card.

---

### C040
**Taigam, Ojutai Master** {2}{W}{U} — Legendary Creature — Human Monk 3/4
> Instant, sorcery, and Dragon spells you control can't be countered.
> Whenever you cast an instant or sorcery spell from your hand, if Taigam attacked this turn, that spell gains rebound. (Exile the spell as it resolves. At the beginning of your next upkeep, you may cast that card from exile without paying its mana cost.)

The engine says it looks for: `spells`, `has:dragon`

**P040a** — for `has:dragon` the engine would bring:
**Teeka's Dragon** {9} — Artifact Creature — Dragon 5/5
> Flying; trample; rampage 4 (Whenever this creature becomes blocked, it gets +4/+4 until end of turn for each creature blocking it beyond the first.)

**P040b** — for `has:dragon` the engine would bring:
**Dirgur Island Dragon // Skimming Strike** {5}{U} // {1}{U} — Creature — Dragon // Instant — Omen 4/4
> Flying
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.) // Tap up to one target creature. Draw a card. (Then shuffle this card into its owner's library.)

**P040c** — for `spells` the engine would bring:
**Silverstrike** {3}{W} — Instant
> Destroy target attacking creature. You gain 3 life.

**P040d** — for `spells` the engine would bring:
**Sultai Charm** {B}{G}{U} — Instant
> Choose one —
> • Destroy target monocolored creature.
> • Destroy target artifact or enchantment.
> • Draw two cards, then discard a card.

---

### C041
**Foundry Assembler** {5} — Artifact Creature — Assembly-Worker 3/3
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)

The engine says it looks for: `artifacts`

**P041a** — for `artifacts` the engine would bring:
**Ticket Tortoise** {2} — Artifact Creature — Turtle 3/1
> Defender
> When this creature enters, if an opponent controls more lands than you, you create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P041b** — for `artifacts` the engine would bring:
**Phoenix Down** {W} — Artifact
> {1}{W}, {T}, Exile this artifact: Choose one —
> • Return target creature card with mana value 4 or less from your graveyard to the battlefield tapped.
> • Exile target Skeleton, Spirit, or Zombie.

---

### C042
**Sarcatog** {1}{B}{R} — Creature — Atog 1/2
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.
> Sacrifice an artifact: This creature gets +1/+1 until end of turn.

The engine says it looks for: `artifacts`, `graveyard`, `mill`

**P042a** — for `artifacts` the engine would bring:
**Gisa's Favorite Shovel** {1}{B} — Legendary Artifact — Equipment
> Equipped creature gets +2/+0 and has menace.
> Whenever equipped creature attacks, defending player sacrifices a creature of their choice. If they do, you create a Walker token.
> Equip {4}

**P042b** — for `artifacts` the engine would bring:
**Gate Colossus** {8} — Artifact Creature — Construct 8/8
> Affinity for Gates (This spell costs {1} less to cast for each Gate you control.)
> This creature can't be blocked by creatures with power 2 or less.
> Whenever a Gate you control enters, you may put this card from your graveyard on top of your library.

**P042c** — for `graveyard` the engine would bring:
**Jiang Yanggu, Alone** {4}{R} — Legendary Creature — Human Berserker 4/4
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever a creature you control attacks a player alone, discard a card, then draw a card. Then put a +1/+1 counter on that creature for each card you've discarded this turn.

**P042d** — for `graveyard` the engine would bring:
**Coastal Bulwark** {2} — Artifact Creature — Wall 1/3
> Defender
> This creature gets +2/+0 as long as you control an Island.
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

**P042e** — for `mill` the engine would bring:
**Duskmantle Guildmage** {U}{B} — Creature — Human Wizard 2/2
> {1}{U}{B}: Whenever a card is put into an opponent's graveyard from anywhere this turn, that player loses 1 life.
> {2}{U}{B}: Target player mills two cards.

**P042f** — for `mill` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

---

### C043
**Prince of Thralls** {4}{U}{B}{B}{R} — Creature — Demon 7/7
> Whenever a permanent an opponent controls is put into a graveyard, put that card onto the battlefield under your control unless that opponent pays 3 life.

The engine says it looks for: `interaction`

**P043a** — for `interaction` the engine would bring:
**Voldaren Ambusher** {2}{R} — Creature — Vampire Archer 2/2
> When this creature enters, if an opponent lost life this turn, it deals X damage to up to one target creature or planeswalker, where X is the number of Vampires you control.

**P043b** — for `interaction` the engine would bring:
**Explosive Prodigy** {1}{R} — Creature — Elemental Sorcerer 1/1
> Vivid — When this creature enters, it deals X damage to target creature an opponent controls, where X is the number of colors among permanents you control.

---

### C044
**Trench Behemoth** {5}{U}{U} — Creature — Kraken 7/7
> Return a land you control to its owner's hand: Untap this creature. It gains hexproof until end of turn.
> Landfall — Whenever a land you control enters, target creature an opponent controls attacks during its controller's next combat phase if able.

The engine says it looks for: `landfall`

**P044a** — for `landfall` the engine would bring:
**Planar Genesis** {G}{U} — Instant
> Look at the top four cards of your library. You may put a land card from among them onto the battlefield tapped. If you don't, put a card from among them into your hand. Put the rest on the bottom of your library in a random order.

**P044b** — for `landfall` the engine would bring:
**Dreamscape Artist** {1}{U} — Creature — Human Spellshaper 1/1
> {2}{U}, {T}, Discard a card, Sacrifice a land: Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

---

### C045
**Wheel of Torture** {3} — Artifact
> At the beginning of each opponent's upkeep, this artifact deals X damage to that player, where X is 3 minus the number of cards in their hand.

The engine says it looks for: `opp-discard`

**P045a** — for `opp-discard` the engine would bring:
**Augur of Skulls** {1}{B} — Creature — Skeleton Wizard 1/1
> {1}{B}: Regenerate this creature.
> Sacrifice this creature: Target player discards two cards. Activate only during your upkeep.

**P045b** — for `opp-discard` the engine would bring:
**Oona's Blackguard** {1}{B} — Creature — Faerie Rogue 1/1
> Flying
> Each other Rogue creature you control enters with an additional +1/+1 counter on it.
> Whenever a creature you control with a +1/+1 counter on it deals combat damage to a player, that player discards a card.

---

### C046
**Unholy Heat** {R} — Instant
> Unholy Heat deals 2 damage to target creature or planeswalker.
> Delirium — Unholy Heat deals 6 damage instead if there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`

**P046a** — for `graveyard` the engine would bring:
**Plundering Predator** {4}{R} — Creature — Dragon 3/3
> Flying
> When this creature enters, you may discard a card. If you do, draw a card.

**P046b** — for `graveyard` the engine would bring:
**Twinned Vision** {1}{U/R} — Instant
> Draw a card. If this spell wasn't cast from your hand, draw two cards instead.
> Flashback—{1}{U/R}{U/R}, Discard a card. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P046c** — for `mill` the engine would bring:
**Locke, Treasure Hunter** {1}{B}{R} — Legendary Creature — Human Rogue 2/3
> Locke can't be blocked by creatures with greater power.
> Mug — Whenever Locke attacks, each player mills a card. If a land card was milled this way, create a Treasure token. Until end of turn, you may cast a spell from among those cards.

**P046d** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

---

### C047
**Harness by Force** {1}{R}{R} — Sorcery
> Strive — This spell costs {2}{R} more to cast for each target beyond the first.
> Gain control of any number of target creatures until end of turn. Untap those creatures. They gain haste until end of turn.

The engine says it looks for: `sac-outlet`

**P047a** — for `sac-outlet` the engine would bring:
**Body Dropper** {B}{R} — Creature — Devil Warrior 2/2
> Whenever you sacrifice another creature, put a +1/+1 counter on this creature.
> {B}{R}, Sacrifice another creature: This creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

**P047b** — for `sac-outlet` the engine would bring:
**Skirsdag Cultist** {2}{R}{R} — Creature — Human Shaman 2/2
> {R}, {T}, Sacrifice a creature: This creature deals 2 damage to any target.

---

### C048
**Bloodshot Trainee** {3}{R} — Creature — Goblin Warrior 2/3
> {T}: This creature deals 4 damage to target creature. Activate only if this creature's power is 4 or greater.

The engine says it looks for: `equipment`, `buff`

**P048a** — for `buff` the engine would bring:
**Chief of the Foundry** {3} — Artifact Creature — Construct 2/3
> Other artifact creatures you control get +1/+1.

**P048b** — for `buff` the engine would bring:
**Raven Wings** {2} — Artifact — Equipment
> Equipped creature gets +1/+0, has flying, and is a Bird in addition to its other types.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P048c** — for `equipment` the engine would bring:
**Sigiled Sword of Valeron** {3} — Artifact — Equipment
> Equipped creature gets +2/+0, has vigilance, and is a Knight in addition to its other types.
> Whenever equipped creature attacks, create a 2/2 white Knight creature token with vigilance that's attacking.
> Equip {3}

**P048d** — for `equipment` the engine would bring:
**Mask of Avacyn** {2} — Artifact — Equipment
> Equipped creature gets +1/+2 and has hexproof. (It can't be the target of spells or abilities your opponents control.)
> Equip {3}

---

### C049
**Tortured Existence** {B} — Enchantment
> {B}, Discard a creature card: Return target creature card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `graveyard-ability`, `mill`

**P049a** — for `graveyard-ability` the engine would bring:
**Eviscerator's Insight** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Draw two cards.
> Flashback {4}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

**P049b** — for `graveyard-ability` the engine would bring:
**Narfi, Betrayer King** {3}{U}{B} — Legendary Snow Creature — Zombie Wizard 4/3
> Other snow and Zombie creatures you control get +1/+1.
> {S}{S}{S}: Return this card from your graveyard to the battlefield tapped. ({S} can be paid with one mana from a snow source.)

**P049c** — for `mill` the engine would bring:
**Sibsig Host** {4}{B} — Creature — Zombie 2/6
> When this creature enters, each player mills three cards.

**P049d** — for `mill` the engine would bring:
**Eerie Soultender** {2}{B} — Creature — Spirit Cleric 3/1
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {4}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

**P049e** — for `graveyard` the engine would bring:
**Plague Reaver** {2}{B} — Creature — Beast 6/5
> At the beginning of your end step, sacrifice each other creature you control.
> Discard two cards, Sacrifice this creature: Choose target opponent. Return this creature to the battlefield under that player's control at the beginning of their next upkeep.

**P049f** — for `graveyard` the engine would bring:
**Transpose** {2}{B} — Instant
> Draw a card, then discard a card. You lose 1 life. If this spell was cast from your hand, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

---

### C050
**Matter Reshaper** {2}{C} — Creature — Eldrazi 3/2
> ({C} represents colorless mana.)
> When this creature dies, reveal the top card of your library. You may put that card onto the battlefield if it's a permanent card with mana value 3 or less. Otherwise, put that card into your hand.

The engine says it looks for: `sac-outlet`, `colorless-mana`

**P050a** — for `colorless-mana` the engine would bring:
**Warped Tusker** {7} — Creature — Eldrazi Boar Beast 6/8
> Reach
> When you cast or cycle Warped Tusker, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."
> Cycling {2}{G} ({2}{G}, Discard this card: Draw a card.)

**P050b** — for `colorless-mana` the engine would bring:
**Scion Summoner** {2}{G} — Creature — Eldrazi Drone 2/2
> Devoid (This card has no color.)
> When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}." ({C} represents colorless mana.)

**P050c** — for `sac-outlet` the engine would bring:
**Fleshtaker** {W}{B} — Creature — Human Assassin 2/2
> Whenever you sacrifice another creature, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn.

**P050d** — for `sac-outlet` the engine would bring:
**Skeletal Kathari** {4}{B} — Creature — Bird Skeleton 3/2
> Flying
> {B}, Sacrifice a creature: Regenerate this creature.

---

### C051
**Take for a Ride** {2}{R} — Sorcery
> Take for a Ride has flash as long as you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.

The engine says it looks for: `sac-outlet`, `interaction`

**P051a** — for `interaction` the engine would bring:
**Bottle-Cap Blast** {4}{R} — Instant
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> Bottle-Cap Blast deals 5 damage to any target. If excess damage was dealt to a permanent this way, create that many tapped Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

**P051b** — for `interaction` the engine would bring:
**Gandalf the Grey** {3}{U}{R} — Legendary Creature — Avatar Wizard 3/4
> Whenever you cast an instant or sorcery spell, choose one that hasn't been chosen —
> • You may tap or untap target permanent.
> • Gandalf deals 3 damage to each opponent.
> • Copy target instant or sorcery spell you control. You may choose new targets for the copy.
> • Put Gandalf on top of its owner's library.

**P051c** — for `sac-outlet` the engine would bring:
**Skophos Warleader** {4}{R} — Creature — Minotaur Warrior 4/5
> {R}, Sacrifice another creature or an enchantment: This creature gets +1/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

**P051d** — for `sac-outlet` the engine would bring:
**Dark-Dweller Oracle** {1}{R} — Creature — Goblin Shaman 2/2
> {1}, Sacrifice a creature: Exile the top card of your library. You may play that card this turn. (You still pay its costs. You can play a land this way only if you have an available land play remaining.)

---

### C052
**Evereth, Viceroy of Plunder** {2}{B} — Legendary Creature — Vampire Soldier 2/2
> Flying
> Sacrifice another creature or artifact: Put a +1/+1 counter on Evereth. If the sacrificed permanent was a Treasure, Evereth gains lifelink until end of turn. Activate only as a sorcery.
> When Evereth dies, you may pay {1}{B/R}. When you do, Evereth deals damage equal to its power to each opponent.

The engine says it looks for: `death-trigger`, `tokens`, `treasure`

**P052a** — for `treasure` the engine would bring:
**Piggy Bank** {1}{R} — Artifact Creature — Boar Toy 3/2
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P052b** — for `treasure` the engine would bring:
**Strike It Rich** {R} — Sorcery
> Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P052c** — for `death-trigger` the engine would bring:
**Soulstinger** {3}{B} — Creature — Scorpion Demon 4/5
> When this creature enters, put two -1/-1 counters on target creature you control.
> When this creature dies, you may put a -1/-1 counter on target creature for each -1/-1 counter on this creature.

**P052d** — for `death-trigger` the engine would bring:
**Tattered Mummy** {1}{B} — Creature — Zombie Jackal 1/2
> When this creature dies, each opponent loses 2 life.

**P052e** — for `tokens` the engine would bring:
**Ponyback Brigade** {3}{R}{W}{B} — Creature — Goblin Warrior 2/2
> When this creature enters or is turned face up, create three 1/1 red Goblin creature tokens.
> Morph {2}{R}{W}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P052f** — for `tokens` the engine would bring:
**Phyrexian Warhorse** {3}{B} — Creature — Phyrexian Horse 3/3
> Kicker {W} (You may pay an additional {W} as you cast this spell.)
> When this creature enters, if it was kicked, create a 1/1 white Soldier creature token.
> {1}, Sacrifice another creature: This creature gets +2/+1 until end of turn.

---

### C053
**Gryff's Boon** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+0 and has flying.
> {3}{W}: Return this card from your graveyard to the battlefield attached to target creature. Activate only as a sorcery.

The engine says it looks for: `discard`, `mill`, `saboteur`

**P053a** — for `saboteur` the engine would bring:
**Harnessed Snubhorn** {3}{W} — Creature — Dinosaur 2/5
> Vigilance
> Whenever this creature deals combat damage to a player, return target artifact or enchantment card from your graveyard to the battlefield.

**P053b** — for `saboteur` the engine would bring:
**Snooping Page** {1}{W}{B} — Creature — Human Cleric 2/3
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature can't be blocked this turn.
> Whenever this creature deals combat damage to a player, you draw a card and lose 1 life.

**P053c** — for `mill` the engine would bring:
**Kirol, History Buff // Pack a Punch** {R}{W} // {1}{R}{W} — Legendary Creature — Vampire Cleric // Sorcery 2/3
> Whenever one or more cards leave your graveyard, Kirol becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill a card. Put two +1/+1 counters on target creature. It gains trample until end of turn.

**P053d** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P053e** — for `discard` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P053f** — for `discard` the engine would bring:
**Patient Instructor** {2}{W/U} — Creature — Human Citizen 2/2
> Vigilance
> When this creature enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

---

### C054
**Master Transmuter** {3}{U} — Artifact Creature — Human Artificer 1/2
> {U}, {T}, Return an artifact you control to its owner's hand: You may put an artifact card from your hand onto the battlefield.

The engine says it looks for: `artifacts`, `etb`

**P054a** — for `etb` the engine would bring:
**Spotter Thopter** {8} — Artifact Creature — Thopter 4/5
> Prototype {3}{U} — 2/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
> Flying
> When this creature enters, scry X, where X is its power.

**P054b** — for `etb` the engine would bring:
**Fogwalker** {1}{U} — Creature — Spirit 1/3
> Skulk (This creature can't be blocked by creatures with greater power.)
> When this creature enters, target creature an opponent controls doesn't untap during its controller's next untap step.

**P054c** — for `artifacts` the engine would bring:
**Basalt Monolith** {3} — Artifact
> This artifact doesn't untap during your untap step.
> {T}: Add {C}{C}{C}.
> {3}: Untap this artifact.

**P054d** — for `artifacts` the engine would bring:
**Mithril Coat** {3} — Legendary Artifact — Equipment
> Flash
> Indestructible
> When Mithril Coat enters, attach it to target legendary creature you control.
> Equipped creature has indestructible.
> Equip {3}

---

### C055
**On Wings of Gold** {3}{W} — Enchantment
> Creatures you control that are Zombies and/or tokens get +1/+1 and have flying.
> Whenever one or more cards leave your graveyard, create a 1/1 white Zombie creature token.

The engine says it looks for: `tokens`, `tribe-zombie`, `graveyard-ability`

**P055a** — for `tokens` the engine would bring:
**Toby, Beastie Befriender** {2}{W} — Legendary Creature — Human Wizard 1/1
> When Toby enters, create a 4/4 white Beast creature token with "This token can't attack or block alone."
> As long as you control four or more creature tokens, creature tokens you control have flying.

**P055b** — for `tokens` the engine would bring:
**Indebted Spirit** {W} — Enchantment Creature — Spirit 1/1
> Bestow {2}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Afterlife 1 (When this permanent is put into a graveyard from the battlefield, create a 1/1 white and black Spirit creature token with flying.)
> Enchanted creature gets +1/+1 and has afterlife 1.

**P055c** — for `tribe-zombie` the engine would bring:
**Nevinyrral, Urborg Tyrant** {3}{W}{U}{B} — Legendary Creature — Zombie Wizard 3/6
> Hexproof from artifacts, creatures, and enchantments
> When Nevinyrral enters, create a tapped 2/2 black Zombie creature token for each creature that died this turn.
> When Nevinyrral dies, you may pay {1}. When you do, destroy all artifacts, creatures, and enchantments.

**P055d** — for `tribe-zombie` the engine would bring:
**Walking Sarcophagus** {2} — Artifact Creature — Zombie Cat 2/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — This creature gets +1/+2.

**P055e** — for `graveyard-ability` the engine would bring:
**Twinblade Geist // Twinblade Invocation** {1}{W} — Creature — Spirit Warrior // Enchantment — Aura 1/1
> Double strike
> Disturb {2}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature has double strike.
> If Twinblade Invocation would be put into a graveyard from anywhere, exile it instead.

**P055f** — for `graveyard-ability` the engine would bring:
**Thrill of the Hunt** {G} — Instant
> Target creature gets +1/+2 until end of turn.
> Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C056
**High-Flying Ace** {2}{W} — Creature — Bird Mutant 2/3
> Flying
> {3}{W}: Target creature without flying gains flying until end of turn. Activate only as a sorcery.

The engine says it looks for: `saboteur`

**P056a** — for `saboteur` the engine would bring:
**Jenny, Generated Anomaly** {2}{R}{W} — Legendary Creature — Time Lord Soldier 2/3
> Double strike
> Whenever Jenny deals combat damage to a player, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P056b** — for `saboteur` the engine would bring:
**Niv-Mizzet, Guildpact** {W}{U}{B}{R}{G} — Legendary Creature — Dragon Avatar 6/6
> Flying, hexproof from multicolored
> Whenever Niv-Mizzet deals combat damage to a player, it deals X damage to any target, target player draws X cards, and you gain X life, where X is the number of different color pairs among permanents you control that are exactly two colors.

---

### C057
**Magmatic Channeler** {1}{R} — Creature — Human Wizard 1/3
> As long as there are four or more instant and/or sorcery cards in your graveyard, this creature gets +3/+1.
> {T}, Discard a card: Exile the top two cards of your library, then choose one of them. You may play that card this turn.

The engine says it looks for: `spells`, `mill`

**P057a** — for `spells` the engine would bring:
**Fissure Vent** {3}{R}{R} — Sorcery
> Choose one or both —
> • Destroy target artifact.
> • Destroy target nonbasic land.

**P057b** — for `spells` the engine would bring:
**Rise from the Nether** {6}{R} — Sorcery — Arcane
> Create a 3/1 black Mindless-One creature token for each noncreature, nonland card in your graveyard.

**P057c** — for `mill` the engine would bring:
**Tablet of Discovery** {2}{R} — Artifact
> When this artifact enters, mill a card. You may play that card this turn. (To mill a card, put the top card of your library into your graveyard.)
> {T}: Add {R}.
> {T}: Add {R}{R}. Spend this mana only to cast instant and sorcery spells.

**P057d** — for `mill` the engine would bring:
**Beluna Grandsquall // Seek Thrills** {G}{U}{R} // {2}{G}{U}{R} — Legendary Creature — Giant Noble // Instant — Adventure 4/4
> Trample
> Permanent spells you cast that have an Adventure cost {1} less to cast. // Mill seven cards. Then put all cards that have an Adventure from among the milled cards into your hand.

---

### C058
**Restless Dreams** {B} — Sorcery
> As an additional cost to cast this spell, discard X cards.
> Return X target creature cards from your graveyard to your hand.

The engine says it looks for: `graveyard`, `graveyard-ability`, `mill`

**P058a** — for `mill` the engine would bring:
**Villainous Syndication** {1}{B} — Enchantment — Plan
> Tap an untapped Villain you control: Mill a card. Put a plan counter on this enchantment. Activate only as a sorcery. (To mill a card, put the top card of your library into your graveyard.)
> When the fourth plan counter is put on this enchantment, sacrifice it. When you do, return target creature card from your graveyard to the battlefield.

**P058b** — for `mill` the engine would bring:
**Gnawing Vermin** {B} — Creature — Rat 1/1
> When this creature enters, target player mills two cards.
> When this creature dies, target creature you don't control gets -1/-1 until end of turn.

**P058c** — for `graveyard-ability` the engine would bring:
**Green Goblin, Back for More** {3}{B}{B} — Legendary Creature — Goblin Human Villain 4/4
> Flying, menace
> At the beginning of combat on your turn, you may discard a card. If you do, each opponent discards a card.
> Mayhem {3}{B}{B} (You may cast this card from your graveyard for {3}{B}{B} if you discarded it this turn. Timing rules still apply.)

**P058d** — for `graveyard-ability` the engine would bring:
**Fires of Undeath** {2}{R} — Instant
> Fires of Undeath deals 2 damage to any target.
> Flashback {5}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P058e** — for `graveyard` the engine would bring:
**Tomb Robber** {2}{B} — Creature — Human Pirate 1/1
> Menace
> {1}, Discard a card: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P058f** — for `graveyard` the engine would bring:
**Kardur's Vicious Return** {2}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You may sacrifice a creature. When you do, this Saga deals 3 damage to any target.
> II — Each player discards a card.
> III — Return target creature card from your graveyard to the battlefield. Put a +1/+1 counter on it. It gains haste until your next turn.

---

### C059
**Mental Discipline** {1}{U}{U} — Enchantment
> {1}{U}, Discard a card: Draw a card.

The engine says it looks for: `graveyard-ability`

**P059a** — for `graveyard-ability` the engine would bring:
**Mass Diminish** {1}{U} — Sorcery
> Until your next turn, creatures target player controls have base power and toughness 1/1.
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P059b** — for `graveyard-ability` the engine would bring:
**Aven Initiate** {3}{U} — Creature — Bird Warrior 3/2
> Flying
> Embalm {6}{U} ({6}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Bird Warrior with no mana cost. Embalm only as a sorcery.)

---

### C060
**Feed the Infection** {3}{B} — Sorcery
> You draw three cards and you lose 3 life.
> Corrupted — Each opponent who has three or more poison counters loses 3 life.

The engine says it looks for: `poison`

**P060a** — for `poison` the engine would bring:
**Infectious Inquiry** {2}{B} — Sorcery
> You draw two cards and you lose 2 life. Each opponent gets a poison counter.

**P060b** — for `poison` the engine would bring:
**Blightbelly Rat** {1}{B} — Creature — Phyrexian Rat 2/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C061
**Slickshot Show-Off** {1}{R} — Creature — Bird Wizard 1/2
> Flying, haste
> Whenever you cast a noncreature spell, this creature gets +2/+0 until end of turn.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `noncreature`, `plot`

**P061a** — for `plot` the engine would bring:
**Demonic Ruckus** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has menace and trample.
> When this Aura is put into a graveyard from the battlefield, draw a card.
> Plot {R} (You may pay {R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P061b** — for `plot` the engine would bring:
**Brimstone Roundup** {1}{R} — Enchantment
> Whenever you cast your second spell each turn, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P061c** — for `noncreature` the engine would bring:
**Jeskai Monument** {2} — Artifact
> When this artifact enters, search your library for a basic Island, Mountain, or Plains card, reveal it, put it into your hand, then shuffle.
> {1}{U}{R}{W}, {T}, Sacrifice this artifact: Create two 1/1 white Bird creature tokens with flying. Activate only as a sorcery.

**P061d** — for `noncreature` the engine would bring:
**Vulshok Splitter** {3}{R} — Artifact — Equipment
> For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
> Equipped creature gets +2/+0.
> Equip {2}{R} ({2}{R}: Attach to target creature you control. Equip only as a sorcery.)

---

### C062
**Pardic Arsonist** {2}{R}{R} — Creature — Human Barbarian 3/3
> Threshold — As long as there are seven or more cards in your graveyard, this creature has "When this creature enters, it deals 3 damage to any target."

The engine says it looks for: `graveyard`, `mill`

**P062a** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P062b** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P062c** — for `graveyard` the engine would bring:
**Pumpkin Bombardment** {B/R} — Sorcery
> As an additional cost to cast this spell, discard a card or pay {2}.
> Pumpkin Bombardment deals 3 damage to target creature.

**P062d** — for `graveyard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

---

### C063
**Godo, Bandit Warlord** {5}{R} — Legendary Creature — Human Barbarian 3/3
> When Godo enters, you may search your library for an Equipment card, put it onto the battlefield, then shuffle.
> Whenever Godo attacks for the first time each turn, untap it and all Samurai you control. After this phase, there is an additional combat phase.

The engine says it looks for: `equipment`, `tribe-samurai`

**P063a** — for `equipment` the engine would bring:
**Cloak of the Bat** {2} — Artifact — Equipment
> Equipped creature has flying and haste.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P063b** — for `equipment` the engine would bring:
**Sword of Fire and Ice** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has protection from red and from blue.
> Whenever equipped creature deals combat damage to a player, this Equipment deals 2 damage to any target and you draw a card.
> Equip {2}

**P063c** — for `tribe-samurai` the engine would bring:
**Runed Stalactite** {1} — Artifact — Equipment
> Equipped creature gets +1/+1 and is every creature type.
> Equip {2}

**P063d** — for `tribe-samurai` the engine would bring:
**Ronin Cliffrider** {3}{R}{R} — Creature — Human Samurai 2/2
> Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
> Whenever this creature attacks, you may have it deal 1 damage to each creature defending player controls.

---

### C064
**Batroc the Leaper** {1}{R} — Legendary Creature — Human Villain 2/2
> Multikicker {2} (You may pay an additional {2} any number of times as you cast this spell.)
> Batroc enters with a +1/+1 counter on him for each time he was kicked.
> When Batroc enters, he deals damage equal to his power to each of up to X targets, where X is the number of times he was kicked.

The engine says it looks for: `counters`

**P064a** — for `counters` the engine would bring:
**Writhing Chrysalis** {2}{R}{G} — Creature — Eldrazi Drone 2/3
> Devoid (This card has no color.)
> When you cast this spell, create two 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
> Reach
> Whenever you sacrifice another Eldrazi, put a +1/+1 counter on this creature.

**P064b** — for `counters` the engine would bring:
**Apocalypse Hydra** {X}{R}{G} — Creature — Hydra 0/0
> This creature enters with X +1/+1 counters on it. If X is 5 or more, it enters with an additional X +1/+1 counters on it.
> {1}{R}, Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

---

### C065
**Release the Dogs** {3}{W} — Sorcery
> Create four 1/1 white Dog creature tokens.

The engine says it looks for: `buff`

**P065a** — for `buff` the engine would bring:
**Citizen's Crowbar** {1}{W} — Artifact — Equipment
> When this Equipment enters, create a 1/1 green and white Citizen creature token, then attach this Equipment to it.
> Equipped creature gets +1/+1 and has "{W}, {T}, Sacrifice Citizen's Crowbar: Destroy target artifact or enchantment."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P065b** — for `buff` the engine would bring:
**Stand United** {1}{G/W} — Instant
> Target creature gets +2/+2 until end of turn. If it's an Ally, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C066
**Kiora, the Rising Tide** {2}{U} — Legendary Creature — Merfolk Noble 3/2
> When Kiora enters, draw two cards, then discard two cards.
> Threshold — Whenever Kiora attacks, if there are seven or more cards in your graveyard, you may create Scion of the Deep, a legendary 8/8 blue Octopus creature token.

The engine says it looks for: `graveyard`, `graveyard-ability`, `mill`

**P066a** — for `mill` the engine would bring:
**Traumatize** {3}{U}{U} — Sorcery
> Target player mills half their library, rounded down.

**P066b** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P066c** — for `graveyard-ability` the engine would bring:
**Spitting Image** {4}{G/U}{G/U} — Sorcery
> Create a token that's a copy of target creature.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P066d** — for `graveyard-ability` the engine would bring:
**Canoptek Tomb Sentinel** {4} — Artifact Creature — Insect 4/3
> Vigilance
> Exile Cannon — When this creature enters from a graveyard, exile up to one target nonland permanent.
> Unearth {7} ({7}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P066e** — for `graveyard` the engine would bring:
**Merfolk Looter** {1}{U} — Creature — Merfolk Rogue 1/1
> {T}: Draw a card, then discard a card.

**P066f** — for `graveyard` the engine would bring:
**Mindeye Drake** {4}{U} — Creature — Drake 2/5
> Flying
> When this creature dies, target player mills five cards.

---

### C067
**Gogo, Mysterious Mime** {3}{R} — Legendary Creature — Wizard 2/2
> At the beginning of combat on your turn, you may have Gogo become a copy of another target creature you control until end of turn, except its name is Gogo, Mysterious Mime. If you do, Gogo and that creature each get +2/+0 and gain haste until end of turn and attack this turn if able.

The engine says it looks for: `attack-trigger`

**P067a** — for `attack-trigger` the engine would bring:
**Fortress Cyclops** {3}{R}{W} — Creature — Cyclops Soldier 3/3
> Whenever this creature attacks, it gets +3/+0 until end of turn.
> Whenever this creature blocks, it gets +0/+3 until end of turn.

**P067b** — for `attack-trigger` the engine would bring:
**Loafing Giant** {4}{R} — Creature — Giant 4/6
> Whenever this creature attacks or blocks, mill a card. If a land card was milled this way, prevent all combat damage this creature would deal this turn.

---

### C068
**Clamavus** {4}{G} — Creature — Human Tyranid Artificer 3/3
> Proclamator Hailer — Each creature you control gets +1/+1 for each +1/+1 counter on it.

The engine says it looks for: `counters`

**P068a** — for `counters` the engine would bring:
**Untethered Express** {4} — Artifact — Vehicle 4/4
> Trample
> Whenever this Vehicle attacks, put a +1/+1 counter on it.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P068b** — for `counters` the engine would bring:
**Ravenous Leucrocota** {3}{G} — Creature — Beast 2/4
> Vigilance
> {6}{G}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)

---

### C069
**Rousing Refrain** {3}{R}{R} — Sorcery
> Add {R} for each card in target opponent's hand. Until end of turn, you don't lose this mana as steps and phases end. Exile Rousing Refrain with three time counters on it.
> Suspend 3—{1}{R} (Rather than cast this card from your hand, you may pay {1}{R} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

The engine says it looks for: `x-spells`

**P069a** — for `x-spells` the engine would bring:
**Expansion // Explosion** {U/R}{U/R} // {X}{U}{U}{R}{R} — Instant // Instant
> Copy target instant or sorcery spell with mana value 4 or less. You may choose new targets for the copy. // Explosion deals X damage to any target. Target player draws X cards.

**P069b** — for `x-spells` the engine would bring:
**Ajani's Anguish** {X}{R} — Enchantment
> When this enchantment enters, it deals X damage to any target.
> Creatures you control have trample.

---

### C070
**Sutina, Speaker of the Tajuru** {2}{G} — Legendary Creature — Elf Scout 2/2
> When Sutina enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Whenever Sutina attacks, you may return a land you control to its owner's hand. When you do, put a +1/+1 counter on target creature.

The engine says it looks for: `landfall`

**P070a** — for `landfall` the engine would bring:
**Map the Wastes** {2}{G} — Sorcery
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. Bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

**P070b** — for `landfall` the engine would bring:
**Dance of the Tumbleweeds** {1}{G} — Sorcery
> Spree (Choose one or more additional costs.)
> + {1} — Search your library for a basic land card or a Desert card, put it onto the battlefield, then shuffle.
> + {3} — Create an X/X green Elemental creature token, where X is the number of lands you control.
