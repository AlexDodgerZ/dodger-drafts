# Pairing audit cycle-009b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-009b/A1.txt.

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

**P001a** — for `graveyard-ability` the engine would bring:
**Old One Eye** {5}{G} — Legendary Creature — Tyranid 6/6
> Trample
> Other creatures you control have trample.
> When Old One Eye enters, create a 5/5 green Tyranid creature token.
> Fast Healing — At the beginning of your first main phase, you may discard two cards. If you do, return this card from your graveyard to your hand.

**P001b** — for `graveyard-ability` the engine would bring:
**Symbiote Spider-Man** {2}{U/B} — Legendary Creature — Symbiote Spider Hero 2/4
> Whenever this creature deals combat damage to a player, look at that many cards from the top of your library. Put one of them into your hand and the rest into your graveyard.
> Find New Host — {2}{U/B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature you control. It gains this card's other abilities. Activate only as a sorcery.

**P001c** — for `reanimation` the engine would bring:
**Makeshift Mannequin** {3}{B} — Instant
> Return target creature card from your graveyard to the battlefield with a mannequin counter on it. For as long as that creature has a mannequin counter on it, it has "When this creature becomes the target of a spell or ability, sacrifice it."

**P001d** — for `reanimation` the engine would bring:
**Badlands Revival** {3}{B}{G} — Sorcery
> Return up to one target creature card from your graveyard to the battlefield. Return up to one target permanent card from your graveyard to your hand.

---

### C002
**Urborg Panther** {2}{B} — Creature — Nightstalker Cat 2/2
> {B}, Sacrifice this creature: Destroy target creature blocking it.
> Sacrifice a creature named Feral Shadow, a creature named Breathstealer, and this creature: Search your library for a card named Spirit of the Night, put that card onto the battlefield, then shuffle.

The engine says it looks for: `card:Feral_Shadow`, `card:Breathstealer`, `card:Spirit_of_the_Night`

**P002a** — for `card:Feral_Shadow` the engine would bring:
**Feral Shadow** {2}{B} — Creature — Nightstalker 2/1
> Flying

**P002c** — for `card:Breathstealer` the engine would bring:
**Breathstealer** {2}{B} — Creature — Nightstalker 2/2
> {B}: This creature gets +1/-1 until end of turn.

---

### C003
**Companion of the Trials** {2}{W} — Creature — Bird Soldier 2/2
> Flying
> {1}{W}: Untap target creature. Activate only if you control a Gideon planeswalker.

The engine says it looks for: `tap-ability`, `has:planeswalker+gideon`

**P003a** — for `has:planeswalker+gideon` the engine would bring:
**Gideon, Ally of Zendikar** {2}{W}{W} — Legendary Planeswalker — Gideon
> +1: Until end of turn, Gideon becomes a 5/5 Human Soldier Ally creature with indestructible that's still a planeswalker. Prevent all damage that would be dealt to him this turn.
> 0: Create a 2/2 white Knight Ally creature token.
> −4: You get an emblem with "Creatures you control get +1/+1."

**P003b** — for `has:planeswalker+gideon` the engine would bring:
**Gideon Blackblade** {1}{W}{W} — Legendary Planeswalker — Gideon
> During your turn, Gideon Blackblade is a 4/4 Human Soldier creature with indestructible that's still a planeswalker.
> Prevent all damage that would be dealt to Gideon Blackblade during your turn.
> +1: Up to one other target creature you control gains your choice of vigilance, lifelink, or indestructible until end of turn.
> −6: Exile target nonland permanent.

**P003c** — for `tap-ability` the engine would bring:
**Agent Phil Coulson** {1}{W} — Legendary Creature — Human Spy Hero 2/2
> Vigilance
> {T}: Put a +1/+1 counter on each other Hero you control.

**P003d** — for `tap-ability` the engine would bring:
**Triad of Fates** {2}{W}{B} — Legendary Creature — Human Wizard 3/3
> {1}, {T}: Put a fate counter on another target creature.
> {W}, {T}: Exile target creature that has a fate counter on it, then return it to the battlefield under its owner's control.
> {B}, {T}: Exile target creature that has a fate counter on it. Its controller draws two cards.

---

### C004
**Contaminant Grafter** {4}{G} — Creature — Phyrexian Druid 5/5
> Trample, toxic 1
> Whenever one or more creatures you control deal combat damage to one or more players, proliferate.
> Corrupted — At the beginning of your end step, if an opponent has three or more poison counters, draw a card, then you may put a land card from your hand onto the battlefield.

The engine says it looks for: `counters`, `poison`

**P004a** — for `poison` the engine would bring:
**Tel-Jilad Fallen** {2}{G}{G} — Creature — Phyrexian Elf Warrior 3/1
> Protection from artifacts
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P004b** — for `poison` the engine would bring:
**Putrefax** {3}{G}{G} — Creature — Phyrexian Horror 5/3
> Trample, haste
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> At the beginning of the end step, sacrifice this creature.

**P004c** — for `counters` the engine would bring:
**Pterafractyl** {X}{G}{U} — Creature — Dinosaur Fractal 1/0
> Flying
> This creature enters with X +1/+1 counters on it.
> When this creature enters, you gain 2 life.

**P004d** — for `counters` the engine would bring:
**Needletooth Pack** {3}{G}{G} — Creature — Dinosaur 4/5
> Morbid — At the beginning of your end step, if a creature died this turn, put two +1/+1 counters on target creature you control.

---

### C005
**Dauntless Unity** {1}{W} — Instant
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> Creatures you control get +1/+1 until end of turn. If this spell was kicked, those creatures get +2/+1 until end of turn instead.

The engine says it looks for: `tokens`

**P005a** — for `tokens` the engine would bring:
**Clay-Fired Bricks // Cosmium Kiln** {1}{W} — Artifact // Artifact
> When this artifact enters, search your library for a basic Plains card, reveal it, put it into your hand, then shuffle. You gain 2 life.
> Craft with artifact {5}{W}{W} ({5}{W}{W}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this artifact enters, create two 1/1 colorless Gnome artifact creature tokens.
> Creatures you control get +1/+1.

**P005b** — for `tokens` the engine would bring:
**Dutiful Replicator** {3} — Artifact Creature — Assembly-Worker 3/2
> When this creature enters, you may pay {1}. When you do, create a token that's a copy of target token you control not named Dutiful Replicator.

---

### C006
**Scarscale Ritual** {1}{U/B} — Sorcery
> As an additional cost to cast this spell, put a -1/-1 counter on a creature you control.
> Draw two cards.

The engine says it looks for: `tokens`

**P006a** — for `tokens` the engine would bring:
**Tend the Pests** {B}{G} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Create X 1/1 black and green Pest creature tokens with "When this token dies, you gain 1 life," where X is the sacrificed creature's power.

**P006b** — for `tokens` the engine would bring:
**Eldrazi Skyspawner** {2}{U} — Creature — Eldrazi Drone 2/1
> Devoid (This card has no color.)
> Flying
> When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

---

### C007
**Grapeshot** {1}{R} — Sorcery
> Grapeshot deals 1 damage to any target.
> Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

The engine says it looks for: `spells`, `second-spell`

**P007a** — for `spells` the engine would bring:
**Searing Blaze** {R}{R} — Instant
> Searing Blaze deals 1 damage to target player or planeswalker and 1 damage to target creature that player or that planeswalker's controller controls.
> Landfall — If you had a land enter the battlefield under your control this turn, Searing Blaze deals 3 damage to that player or planeswalker and 3 damage to that creature instead.

**P007b** — for `spells` the engine would bring:
**Urza's Rage** {2}{R} — Instant
> Kicker {8}{R} (You may pay an additional {8}{R} as you cast this spell.)
> This spell can't be countered.
> Urza's Rage deals 3 damage to any target. If this spell was kicked, instead it deals 10 damage to that permanent or player and the damage can't be prevented.

**P007c** — for `second-spell` the engine would bring:
**Barge In** {R} — Instant
> Target attacking creature gets +2/+2 until end of turn. Each attacking non-Human creature gains trample until end of turn.

**P007d** — for `second-spell` the engine would bring:
**Ancient Grudge** {1}{R} — Instant
> Destroy target artifact.
> Flashback {G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C008
**Calix, Guided by Fate** {1}{G}{W} — Legendary Enchantment Creature — Human Druid 2/2
> Constellation — Whenever Calix or another enchantment you control enters, put a +1/+1 counter on target creature.
> Whenever Calix or an enchanted creature you control deals combat damage to a player, you may create a token that's a copy of a nonlegendary enchantment you control. Do this only once each turn.

The engine says it looks for: `enchantments`

**P008a** — for `enchantments` the engine would bring:
**Gift of the Deity** {4}{B/G} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is black, it gets +1/+1 and has deathtouch. (Any amount of damage it deals to a creature is enough to destroy that creature.)
> As long as enchanted creature is green, it gets +1/+1 and all creatures able to block it do so.

**P008b** — for `enchantments` the engine would bring:
**Preferred Selection** {2}{G}{G} — Enchantment
> At the beginning of your upkeep, look at the top two cards of your library. You may sacrifice this enchantment and pay {2}{G}{G}. If you do, put one of those cards into your hand. If you don't, put one of those cards on the bottom of your library.

---

### C009
**Arvinox, the Mind Flail** {4}{B}{B}{B} — Legendary Enchantment Creature — Horror 9/9
> Arvinox isn't a creature unless you control three or more permanents you don't own.
> At the beginning of your end step, exile the bottom card of each opponent's library face down. For as long as those cards remain exiled, you may look at them, you may cast permanent spells from among them, and you may spend mana as though it were mana of any color to cast those spells.

The engine says it looks for: `steal`

**P009a** — for `steal` the engine would bring:
**Rags // Riches** {2}{B}{B} // {5}{U}{U} — Sorcery // Sorcery
> All creatures get -2/-2 until end of turn. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Each opponent chooses a creature they control. You gain control of those creatures.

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

**P010a** — for `death-trigger` the engine would bring:
**Sightless Ghoul** {3}{B} — Creature — Zombie Soldier 2/2
> This creature can't block.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P010b** — for `death-trigger` the engine would bring:
**Ministrant of Obligation** {2}{W} — Creature — Human Cleric 2/1
> Afterlife 2 (When this creature dies, create two 1/1 white and black Spirit creature tokens with flying.)

**P010c** — for `tokens` the engine would bring:
**Hunting Pack** {5}{G}{G} — Instant
> Create a 4/4 green Beast creature token.
> Storm (When you cast this spell, copy it for each spell cast before it this turn.)

**P010d** — for `tokens` the engine would bring:
**Illustrious Historian** {1}{R} — Creature — Human Shaman 2/1
> {5}, Exile this card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

---

### C011
**Hero of Precinct One** {1}{W} — Creature — Human Warrior 2/2
> Whenever you cast a multicolored spell, create a 1/1 white Human creature token.

The engine says it looks for: `gold`

**P011a** — for `gold` the engine would bring:
**Underworld Coinsmith** {W}{B} — Enchantment Creature — Human Cleric 2/2
> Constellation — Whenever this creature or another enchantment you control enters, you gain 1 life.
> {W}{B}, Pay 1 life: Each opponent loses 1 life.

**P011b** — for `gold` the engine would bring:
**Sigil Blessing** {G}{W} — Instant
> Until end of turn, target creature you control gets +3/+3 and other creatures you control get +1/+1.

---

### C012
**Doc Samson, Super Psychiatrist** {4}{G} — Legendary Creature — Gamma Doctor Hero 3/6
> If you would put one or more counters on a permanent you control, put that many plus one of each of those kinds of counters on that permanent instead.
> {T}: Add X mana of any one color, where X is Doc Samson's power.

The engine says it looks for: `counters`, `proliferate`

**P012a** — for `counters` the engine would bring:
**Training Regimen** {3}{G} — Enchantment
> Creatures you control with +1/+1 counters on them have trample.
> At the beginning of combat on your turn, put a +1/+1 counter on target creature you control.

**P012b** — for `counters` the engine would bring:
**Battering Krasis** {2}{G} — Creature — Shark Beast 2/1
> Trample
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)

**P012c** — for `proliferate` the engine would bring:
**Smell Fear** {1}{G} — Sorcery
> Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Target creature you control fights up to one target creature you don't control.

**P012d** — for `proliferate` the engine would bring:
**Thirsting Roots** {G} — Sorcery
> Choose one —
> • Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> • Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C013
**Blightbelly Rat** {1}{B} — Creature — Phyrexian Rat 2/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `poison`, `sac-outlet`, `counters`

**P013a** — for `counters` the engine would bring:
**Gix's Command** {3}{B}{B} — Sorcery
> Choose two —
> • Put two +1/+1 counters on up to one creature. It gains lifelink until end of turn.
> • Destroy each creature with power 2 or less.
> • Return up to two creature cards from your graveyard to your hand.
> • Each opponent sacrifices a creature with the greatest power among creatures they control.

**P013b** — for `counters` the engine would bring:
**Lo and Li, Royal Advisors** {2}{B}{B} — Legendary Creature — Human Advisor 3/3
> Whenever an opponent discards a card or mills one or more cards, put a +1/+1 counter on each Advisor you control.
> {2}{U/B}: Target player mills four cards. (They put the top four cards of their library into their graveyard.)

**P013c** — for `sac-outlet` the engine would bring:
**Bartolomé del Presidio** {W}{B} — Legendary Creature — Vampire Knight 2/1
> Sacrifice another creature or artifact: Put a +1/+1 counter on Bartolomé del Presidio.

**P013d** — for `sac-outlet` the engine would bring:
**Sawblade Skinripper** {1}{B}{R} — Creature — Human Assassin 3/2
> Menace
> {2}, Sacrifice another creature or enchantment: Put a +1/+1 counter on this creature.
> At the beginning of your end step, if you sacrificed one or more permanents this turn, this creature deals that much damage to any target.

---

### C014
**Cacophodon** {3}{G} — Creature — Dinosaur 2/5
> Enrage — Whenever this creature is dealt damage, untap target permanent.

The engine says it looks for: `tap-ability`

**P014a** — for `tap-ability` the engine would bring:
**Kozilek's Channeler** {5} — Creature — Eldrazi 4/4
> {T}: Add {C}{C}.

**P014b** — for `tap-ability` the engine would bring:
**Nullmage Advocate** {2}{G} — Creature — Insect Druid 2/3
> {T}: Return two target cards from an opponent's graveyard to their hand. Destroy target artifact or enchantment.

---

### C015
**Mutant's Prey** {G} — Instant
> Target creature you control with a +1/+1 counter on it fights target creature an opponent controls. (Each deals damage equal to its power to the other.)

The engine says it looks for: `counters`

**P015a** — for `counters` the engine would bring:
**Cait, Cage Brawler** {R}{G} — Legendary Creature — Human Warrior 1/1
> During your turn, Cait has indestructible.
> Whenever Cait attacks, you and defending player each draw a card, then discard a card. Put two +1/+1 counters on Cait if you discarded the card with the greatest mana value among those cards or tied for greatest.

**P015b** — for `counters` the engine would bring:
**Trollbred Guardian** {4}{G} — Creature — Troll Frog Warrior 5/5
> {2}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
> Each creature you control with a +1/+1 counter on it has trample.

---

### C016
**Icatian Crier** {2}{W} — Creature — Human Spellshaper 1/1
> {1}{W}, {T}, Discard a card: Create two 1/1 white Citizen creature tokens.

The engine says it looks for: `graveyard-ability`

**P016a** — for `graveyard-ability` the engine would bring:
**Tocasia's Onulet** {5} — Artifact Creature — Construct 4/4
> When this creature leaves the battlefield, you gain 2 life.
> Unearth {3}{W} ({3}{W}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P016b** — for `graveyard-ability` the engine would bring:
**Lightwheel Enhancements** {W} — Enchantment — Aura
> Enchant creature or Vehicle
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Enchanted permanent gets +1/+1 and has vigilance.
> Max speed — You may cast this card from your graveyard.

---

### C017
**Moira Brown, Guide Author** {1}{R}{W} — Legendary Creature — Human Citizen 2/3
> When Moira Brown enters, create a colorless Book Equipment artifact token named Wasteland Survival Guide with "Equipped creature gets +1/+1 for each quest counter among permanents you control" and equip {1}.
> Whenever you attack, put a quest counter on target nonland permanent you control.

The engine says it looks for: `proliferate`

**P017a** — for `proliferate` the engine would bring:
**Grateful Apparition** {1}{W} — Creature — Spirit 1/1
> Flying
> Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P017b** — for `proliferate` the engine would bring:
**Kilo, Apogee Mind** {U}{R}{W} — Legendary Artifact Creature — Robot Artificer 3/3
> Haste
> Whenever Kilo becomes tapped, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C018
**Shambling Suit** {3} — Artifact Creature — Construct */3
> Shambling Suit's power is equal to the number of artifacts and/or enchantments you control.

The engine says it looks for: `artifacts`, `enchantments`

**P018a** — for `enchantments` the engine would bring:
**Immolation** {R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/-2.

**P018b** — for `enchantments` the engine would bring:
**Dreamshaper Shaman** {5}{R} — Enchantment Creature — Minotaur Shaman 5/4
> At the beginning of your end step, you may pay {2}{R} and sacrifice a nonland permanent. If you do, reveal cards from the top of your library until you reveal a nonland permanent card. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

**P018c** — for `artifacts` the engine would bring:
**Mechanical Glider** {1} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature has flying. (It can't be blocked except by creatures with flying or reach.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P018d** — for `artifacts` the engine would bring:
**Cloak of the Bat** {2} — Artifact — Equipment
> Equipped creature has flying and haste.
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
**Invasion of Ergamon // Truga Cliffcharger** {R}{G} — Battle — Siege // Creature — Rhino
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, create a Treasure token. Then you may discard a card. If you do, draw a card. // Trample
> When this creature enters, you may discard a card. If you do, search your library for a land or battle card, reveal it, put it into your hand, then shuffle.

---

### C020
**Dream Spoilers** {3}{B} — Creature — Faerie Warlock 2/2
> Flying
> Whenever you cast a spell during an opponent's turn, up to one target creature an opponent controls gets -1/-1 until end of turn.

The engine says it looks for: `flash`

**P020a** — for `flash` the engine would bring:
**Zareth San, the Trickster** {3}{U}{B} — Legendary Creature — Merfolk Rogue 4/4
> Flash
> {2}{U}{B}, Return an unblocked attacking Rogue you control to its owner's hand: Put this card from your hand onto the battlefield tapped and attacking.
> Whenever Zareth San deals combat damage to a player, you may put target permanent card from that player's graveyard onto the battlefield under your control.

**P020b** — for `flash` the engine would bring:
**Masked Blackguard** {1}{B} — Creature — Human Rogue 2/1
> Flash (You may cast this spell any time you could cast an instant.)
> {2}{B}: This creature gets +1/+1 until end of turn.

---

### C021
**Vexing Sphinx** {1}{U}{U} — Creature — Sphinx 4/4
> Flying
> Cumulative upkeep—Discard a card. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> When this creature dies, draw a card for each age counter on it.

The engine says it looks for: `sac-outlet`, `graveyard-ability`

**P021a** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

**P021b** — for `sac-outlet` the engine would bring:
**Eye of Yawgmoth** {3} — Artifact
> {3}, {T}, Sacrifice a creature: Reveal a number of cards from the top of your library equal to the sacrificed creature's power. Put one into your hand and exile the rest.

**P021c** — for `graveyard-ability` the engine would bring:
**Temporal Tribulation** {2}{U} — Instant
> Exile two target permanents you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.
> Flashback {5}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P021d** — for `graveyard-ability` the engine would bring:
**Vizier of Many Faces** {2}{U}{U} — Creature — Shapeshifter Cleric 0/0
> You may have this creature enter as a copy of any creature on the battlefield, except if this creature was embalmed, the token has no mana cost, it's white, and it's a Zombie in addition to its other types.
> Embalm {3}{U}{U}

---

### C022
**Vivi Ornitier** {1}{U}{R} — Legendary Creature — Wizard 0/3
> {0}: Add X mana in any combination of {U} and/or {R}, where X is Vivi Ornitier's power. Activate only during your turn and only once each turn.
> Whenever you cast a noncreature spell, put a +1/+1 counter on Vivi Ornitier and it deals 1 damage to each opponent.

The engine says it looks for: `noncreature`

**P022a** — for `noncreature` the engine would bring:
**Dwarven Reinforcements** {3}{R} — Sorcery
> Create two 2/1 red Dwarf Berserker creature tokens.
> Foretell {1}{R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

**P022b** — for `noncreature` the engine would bring:
**Mindstatic** {3}{U} — Instant
> Counter target spell unless its controller pays {6}.

---

### C023
**Nico Minoru, Runaway** {3}{R} — Legendary Creature — Human Warlock Hero 2/4
> Whenever you cast a spell from anywhere other than your hand, Nico Minoru deals 2 damage to each opponent.
> {2}{R}, {T}, Discard a card: Exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P023a** — for `graveyard-ability` the engine would bring:
**Solstice Revelations** {2}{R} — Instant — Lesson
> Exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost if the spell's mana value is less than the number of Mountains you control. If you don't cast that card this way, put it into your hand.
> Flashback {6}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P023b** — for `graveyard-ability` the engine would bring:
**Abandon the Post** {1}{R} — Sorcery
> Up to two target creatures can't block this turn.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P023c** — for `cast-from-exile` the engine would bring:
**Dinosaurs on a Spaceship** {4}{R}{W} — Creature — Dinosaur 7/7
> Vigilance, trample
> Other Dinosaurs you control get +1/+1 and have vigilance and trample.
> Suspend 4—{3}{R}{W}
> Whenever a time counter is removed from this card while it's exiled, create a 2/2 red and white Dinosaur creature token with flying and haste.

**P023d** — for `cast-from-exile` the engine would bring:
**Warehouse Thief** {3}{R} — Creature — Tiefling Rogue 4/2
> {2}, {T}, Sacrifice an artifact or creature: Exile the top card of your library. Until the end of your next turn, you may play that card.

---

### C024
**Aerie Worshippers** {3}{U} — Creature — Human Cleric 2/4
> Inspired — Whenever this creature becomes untapped, you may pay {2}{U}. If you do, create a 2/2 blue Bird enchantment creature token with flying.

The engine says it looks for: `untap`

**P024a** — for `untap` the engine would bring:
**Unbender Tine** {2}{W}{U} — Artifact
> {T}: Untap another target permanent.

**P024b** — for `untap` the engine would bring:
**Mirran Spy** {2}{U} — Creature — Drone 1/3
> Flying
> Whenever you cast an artifact spell, you may untap target creature.

---

### C025
**Skithiryx, the Blight Dragon** {3}{B}{B} — Legendary Creature — Phyrexian Dragon Skeleton 4/4
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {B}: Skithiryx gains haste until end of turn.
> {B}{B}: Regenerate Skithiryx.

The engine says it looks for: `poison`

**P025a** — for `poison` the engine would bring:
**Contagious Nim** {2}{B} — Creature — Phyrexian Zombie 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P025b** — for `poison` the engine would bring:
**Persuasive Interrogators** {4}{B}{B} — Creature — Gorgon Detective 5/6
> When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Clue, target opponent gets two poison counters. (A player with ten or more poison counters loses the game.)

---

### C026
**Shreds of Sanity** {2}{R} — Sorcery
> Return up to one target instant card and up to one target sorcery card from your graveyard to your hand, then discard a card. Exile Shreds of Sanity.

The engine says it looks for: `spells`

**P026a** — for `spells` the engine would bring:
**Blades of Velis Vel** {1}{R} — Kindred Instant — Shapeshifter
> Changeling (This card is every creature type.)
> Up to two target creatures each get +2/+0 and gain all creature types until end of turn.

**P026b** — for `spells` the engine would bring:
**Hungry Flames** {2}{R} — Instant
> Hungry Flames deals 3 damage to target creature and 2 damage to target player or planeswalker.

---

### C027
**Inspiration from Beyond** {2}{U} — Sorcery
> Mill three cards, then return an instant or sorcery card from your graveyard to your hand.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `spells`, `discard`, `mill`

**P027a** — for `spells` the engine would bring:
**Scattering Stroke** {2}{U}{U} — Instant
> Counter target spell. Clash with an opponent. If you win, at the beginning of your next main phase, you may add an amount of {C} equal to that spell's mana value. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

**P027b** — for `spells` the engine would bring:
**Johann's Stopgap** {3}{U} — Sorcery
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> This spell costs {2} less to cast if it's bargained.
> Return target nonland permanent to its owner's hand. Draw a card.

**P027c** — for `discard` the engine would bring:
**Boosted Sloop** {1}{U}{R} — Artifact — Vehicle 3/3
> Menace
> Whenever you attack, draw a card, then discard a card.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P027d** — for `discard` the engine would bring:
**Tolarian Sentinel** {3}{U} — Creature — Human Spellshaper 1/3
> Flying
> {U}, {T}, Discard a card: Return target permanent you control to its owner's hand.

---

### C028
**Psychic Frog** {U}{B} — Creature — Frog 1/2
> Whenever this creature deals combat damage to a player or planeswalker, draw a card.
> Discard a card: Put a +1/+1 counter on this creature.
> Exile three cards from your graveyard: This creature gains flying until end of turn.

The engine says it looks for: `graveyard`, `evasion-granting`, `graveyard-ability`, `mill`

**P028a** — for `mill` the engine would bring:
**Vessel of Paramnesia** {1}{U} — Enchantment
> {U}, Sacrifice this enchantment: Target player mills three cards. Draw a card.

**P028b** — for `mill` the engine would bring:
**Fell Gravship** {2}{B} — Artifact — Spacecraft 3/2
> When this Spacecraft enters, mill three cards, then return a creature or Spacecraft card from your graveyard to your hand.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
> 8+ | Flying, lifelink

**P028c** — for `graveyard-ability` the engine would bring:
**Rot-Curse Rakshasa** {1}{B} — Creature — Demon 5/5
> Trample
> Decayed (This creature can't block. When it attacks, sacrifice it at end of combat.)
> Renew — {X}{B}{B}, Exile this card from your graveyard: Put a decayed counter on each of X target creatures. Activate only as a sorcery.

**P028d** — for `graveyard-ability` the engine would bring:
**Claim // Fame** {B} // {1}{R} — Sorcery // Sorcery
> Return target creature card with mana value 2 or less from your graveyard to the battlefield. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Target creature gets +2/+0 and gains haste until end of turn.

---

### C029
**Fiery Encore** {4}{R} — Sorcery
> Discard a card, then draw a card. When you discard a nonland card this way, Fiery Encore deals damage equal to that card's mana value to target creature or planeswalker.
> Storm (When you cast this spell, copy it for each spell cast before it this turn.)

The engine says it looks for: `spells`, `second-spell`, `graveyard-ability`

**P029a** — for `second-spell` the engine would bring:
**Faithless Looting** {R} — Sorcery
> Draw two cards, then discard two cards.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P029b** — for `second-spell` the engine would bring:
**Kami's Flare** {1}{R} — Instant
> Kami's Flare deals 3 damage to target creature or planeswalker. Kami's Flare also deals 2 damage to that permanent's controller if you control a modified creature. (Equipment, Auras you control, and counters are modifications.)

**P029c** — for `spells` the engine would bring:
**Incinerate** {1}{R} — Instant
> Incinerate deals 3 damage to any target. A creature dealt damage this way can't be regenerated this turn.

**P029d** — for `spells` the engine would bring:
**Hungry for More** {B}{R} — Sorcery
> Create a 3/1 black and red Vampire creature token with trample, lifelink, and haste. Sacrifice it at the beginning of the next end step.
> Flashback {1}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C030
**Entomber Exarch** {2}{B}{B} — Creature — Phyrexian Cleric 2/2
> When this creature enters, choose one —
> • Return target creature card from your graveyard to your hand.
> • Target opponent reveals their hand. You choose a noncreature card from it. That player discards that card.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P030a** — for `mill` the engine would bring:
**Commune with Evil** {2}{B} — Sorcery
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain 3 life.

**P030b** — for `mill` the engine would bring:
**Glowspore Shaman** {B}{G} — Creature — Elf Shaman 3/1
> When this creature enters, mill three cards. You may put a land card from your graveyard on top of your library. (To mill a card, put the top card of your library into your graveyard.)

**P030c** — for `discard` the engine would bring:
**Transpose** {2}{B} — Instant
> Draw a card, then discard a card. You lose 1 life. If this spell was cast from your hand, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P030d** — for `discard` the engine would bring:
**Phantasmagorian** {5}{B}{B} — Creature — Horror 6/6
> When you cast this spell, any player may discard three cards. If a player does, counter Phantasmagorian.
> Discard three cards: Return this card from your graveyard to your hand.

---

### C031
**Trawler Drake** {2}{U} — Creature — Phyrexian Drake 0/0
> Flying
> This creature enters with an oil counter on it.
> This creature gets +1/+1 for each oil counter on it.
> Whenever you cast a noncreature spell, put an oil counter on this creature.

The engine says it looks for: `noncreature`, `proliferate`

**P031a** — for `proliferate` the engine would bring:
**Thrummingbird** {1}{U} — Creature — Phyrexian Bird Horror 1/1
> Flying
> Whenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P031b** — for `proliferate` the engine would bring:
**Viral Drake** {3}{U} — Creature — Phyrexian Drake 1/4
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {3}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P031c** — for `noncreature` the engine would bring:
**Chemister's Insight** {3}{U} — Instant
> Draw two cards.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P031d** — for `noncreature` the engine would bring:
**Reviving Vapors** {2}{W}{U} — Instant
> Reveal the top three cards of your library and put one of them into your hand. You gain life equal to that card's mana value. Put all other cards revealed this way into your graveyard.

---

### C032
**Winnowing** {4}{W}{W} — Sorcery
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> For each player, you choose a creature that player controls. Then each player sacrifices all other creatures they control that don't share a creature type with the chosen creature they control.

The engine says it looks for: `tribe-any`

**P032a** — for `tribe-any` the engine would bring:
**Priest of Ancient Lore** {2}{W} — Creature — Dwarf Cleric 2/1
> When this creature enters, you gain 1 life and draw a card.

**P032b** — for `tribe-any` the engine would bring:
**Granite Witness** {2}{W}{U} — Artifact Creature — Gargoyle Detective 3/2
> Flying, vigilance
> Disguise {W/U}{W/U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> When this creature is turned face up, you may tap or untap target creature.

---

### C033
**Command the Stage** {2}{R} — Sorcery
> Create a 2/2 colorless Wizard Soldier creature token named Cadet, then put a +1/+1 counter on each other Wizard token you control.
> At the beginning of each upkeep, if an opponent was dealt noncombat damage last turn, return this card from your graveyard to your hand.

The engine says it looks for: `discard`, `mill`, `tribe-wizard`

**P033a** — for `tribe-wizard` the engine would bring:
**Ghitu Lavarunner** {R} — Creature — Human Wizard 1/2
> As long as there are two or more instant and/or sorcery cards in your graveyard, this creature gets +1/+0 and has haste. (It can attack and {T} as soon as it comes under your control.)

**P033b** — for `tribe-wizard` the engine would bring:
**Boros Reckoner** {R/W}{R/W}{R/W} — Creature — Minotaur Wizard 3/3
> Whenever this creature is dealt damage, it deals that much damage to any target.
> {R/W}: This creature gains first strike until end of turn.

**P033c** — for `discard` the engine would bring:
**Goblin Picker** {1}{R} — Creature — Goblin 2/2
> {R}, {T}, Discard a card: Draw a card.

**P033d** — for `discard` the engine would bring:
**Misty Knight, Hero for Hire** {1}{R} — Legendary Creature — Human Detective Hero 3/1
> {2}, {T}, Discard a card: Draw a card for each card you've discarded this turn.

---

### C034
**Kami of Restless Shadows** {4}{B} — Creature — Spirit 3/3
> When this creature enters, choose one —
> • Return up to one target Ninja or Rogue creature card from your graveyard to your hand.
> • Put target creature card from your graveyard on top of your library.

The engine says it looks for: `graveyard`, `tribe-ninja|rogue`, `discard`, `mill`

**P034a** — for `discard` the engine would bring:
**Bone Shards** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or discard a card.
> Destroy target creature or planeswalker.

**P034b** — for `discard` the engine would bring:
**Heir of Falkenrath // Heir to the Night** {1}{B} — Creature — Vampire // Creature — Vampire Berserker 2/1
> Discard a card: Transform this creature. Activate only once each turn. // Flying

**P034c** — for `tribe-ninja|rogue` the engine would bring:
**Raul, Trouble Shooter** {1}{U}{B} — Legendary Creature — Zombie Mutant Rogue 1/4
> Once during each of your turns, you may cast a spell from among cards in your graveyard that were milled this turn.
> {T}: Each player mills a card. (They each put the top card of their library into their graveyard.)

**P034d** — for `tribe-ninja|rogue` the engine would bring:
**Exiled Boggart** {1}{B} — Creature — Goblin Rogue 2/2
> When this creature dies, discard a card.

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
**Ribskiff** {4} — Artifact — Vehicle 4/4
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
> When this Vehicle enters, draw a card.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C036
**Hawkeye, Bowslinger** {2}{W} — Legendary Creature — Human Archer Hero 3/3
> Reach, vigilance
> Whenever you cast a spell that targets a creature, put a +1/+1 counter on Hawkeye. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `heroic`, `interaction`

**P036a** — for `heroic` the engine would bring:
**Center Soul** {1}{W} — Instant
> Target creature you control gains protection from the color of your choice until end of turn.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P036b** — for `heroic` the engine would bring:
**Thrill of the Hunt** {G} — Instant
> Target creature gets +1/+2 until end of turn.
> Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P036c** — for `interaction` the engine would bring:
**Wrath of Leknif** {1}{W}{W}{U} — Sorcery
> Destroy all creatures. They can't be regenerated. Untap up to four lands you control.

**P036d** — for `interaction` the engine would bring:
**Treva's Charm** {G}{W}{U} — Instant
> Choose one —
> • Destroy target enchantment.
> • Exile target attacking creature.
> • Draw a card, then discard a card.

---

### C037
**Hewed Stone Retainers** {3} — Artifact Creature — Golem 4/4
> Cast this spell only if you've cast another spell this turn.

The engine says it looks for: `spells`, `second-spell`

**P037a** — for `spells` the engine would bring:
**Niveous Wisps** {W} — Instant
> Target creature becomes white until end of turn. Tap that creature.
> Draw a card.

**P037b** — for `spells` the engine would bring:
**Unholy Heat** {R} — Instant
> Unholy Heat deals 2 damage to target creature or planeswalker.
> Delirium — Unholy Heat deals 6 damage instead if there are four or more card types among cards in your graveyard.

**P037c** — for `second-spell` the engine would bring:
**Aang's Journey** {2} — Sorcery — Lesson
> Kicker {2} (You may pay an additional {2} as you cast this spell.)
> Search your library for a basic land card. If this spell was kicked, instead search your library for a basic land card and a Shrine card. Reveal those cards, put them into your hand, then shuffle.
> You gain 2 life.

**P037d** — for `second-spell` the engine would bring:
**Mystic Speculation** {U} — Sorcery
> Buyback {2} (You may pay an additional {2} as you cast this spell. If you do, put this card into your hand as it resolves.)
> Scry 3. (Look at the top three cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C038
**Sword of the Meek** {2} — Artifact — Equipment
> Equipped creature gets +1/+2.
> Equip {2}
> Whenever a 1/1 creature you control enters, you may return this card from your graveyard to the battlefield, then attach it to that creature.

The engine says it looks for: `tokens`, `discard`, `mill`, `has:creature+pow<=1+tou<=1`

**P038a** — for `has:creature+pow<=1+tou<=1` the engine would bring:
**Manor Skeleton** {1}{B} — Creature — Skeleton 1/1
> Haste
> {1}{B}: Regenerate this creature.

**P038b** — for `has:creature+pow<=1+tou<=1` the engine would bring:
**Nectar Faerie** {1}{B} — Creature — Faerie Wizard 1/1
> Flying
> {B}, {T}: Target Faerie or Elf gains lifelink until end of turn. (Damage dealt by the creature also causes its controller to gain that much life.)

**P038c** — for `mill` the engine would bring:
**Visage of Dread // Dread Osseosaur** {1}{B} — Artifact // Creature — Dinosaur Skeleton Horror
> When this artifact enters, target opponent reveals their hand. You choose an artifact or creature card from it. That player discards that card.
> Craft with two creatures {5}{B} ({5}{B}, Exile this artifact, Exile the two from among creatures you control and/or creature cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace
> Whenever this creature enters or attacks, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P038d** — for `mill` the engine would bring:
**Vanille, Cheerful l'Cie** {3}{G} — Legendary Creature — Human Cleric 3/2
> When Vanille enters, mill two cards, then return a permanent card from your graveyard to your hand.
> At the beginning of your first main phase, if you both own and control Vanille and a creature named Fang, Fearless l'Cie, you may pay {3}{B}{G}. If you do, exile them, then meld them into Ragnarok, Divine Deliverance.

---

### C039
**Cosmos Elixir** {4} — Artifact
> At the beginning of your end step, draw a card if your life total is greater than your starting life total. Otherwise, you gain 2 life.

The engine says it looks for: `lifegain`

**P039a** — for `lifegain` the engine would bring:
**Pull from the Grave** {2}{B} — Sorcery
> Return up to two target creature cards from your graveyard to your hand. You gain 2 life.

**P039b** — for `lifegain` the engine would bring:
**Blind Hunter** {2}{W}{B} — Creature — Bat 2/2
> Flying
> Haunt (When this creature dies, exile it haunting target creature.)
> When this creature enters or the creature it haunts dies, target player loses 2 life and you gain 2 life.

---

### C040
**Taigam, Ojutai Master** {2}{W}{U} — Legendary Creature — Human Monk 3/4
> Instant, sorcery, and Dragon spells you control can't be countered.
> Whenever you cast an instant or sorcery spell from your hand, if Taigam attacked this turn, that spell gains rebound. (Exile the spell as it resolves. At the beginning of your next upkeep, you may cast that card from exile without paying its mana cost.)

The engine says it looks for: `spells`, `has:dragon`

**P040a** — for `has:dragon` the engine would bring:
**Boulderborn Dragon** {5} — Artifact Creature — Dragon 3/3
> Flying, vigilance
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P040b** — for `has:dragon` the engine would bring:
**Phantasmal Dragon** {2}{U}{U} — Creature — Dragon Illusion 5/5
> Flying
> When this creature becomes the target of a spell or ability, sacrifice it.

**P040c** — for `spells` the engine would bring:
**Serpentine Curve** {3}{U} — Sorcery
> Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is one plus the total number of instant and sorcery cards you own in exile and in your graveyard.

**P040d** — for `spells` the engine would bring:
**Thirst for Meaning** {2}{U} — Instant
> Draw three cards. Then discard two cards unless you discard an enchantment card.

---

### C041
**Foundry Assembler** {5} — Artifact Creature — Assembly-Worker 3/3
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)

The engine says it looks for: `artifacts`

**P041a** — for `artifacts` the engine would bring:
**Obelisk of Alara** {6} — Artifact
> {1}{W}, {T}: You gain 5 life.
> {1}{U}, {T}: Draw a card, then discard a card.
> {1}{B}, {T}: Target creature gets -2/-2 until end of turn.
> {1}{R}, {T}: This artifact deals 3 damage to target player or planeswalker.
> {1}{G}, {T}: Target creature gets +4/+4 until end of turn.

**P041b** — for `artifacts` the engine would bring:
**Auriok Siege Sled** {6} — Artifact Creature — Juggernaut 3/5
> {1}: Target artifact creature blocks this creature this turn if able.
> {1}: Target artifact creature can't block this creature this turn.

---

### C042
**Sarcatog** {1}{B}{R} — Creature — Atog 1/2
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.
> Sacrifice an artifact: This creature gets +1/+1 until end of turn.

The engine says it looks for: `artifacts`, `graveyard`, `mill`

**P042a** — for `mill` the engine would bring:
**Shadow Prophecy** {2}{B} — Instant
> Domain — Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to two of them into your hand and the rest into your graveyard. You lose 2 life.

**P042b** — for `mill` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

**P042c** — for `graveyard` the engine would bring:
**Collector's Vault** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P042d** — for `graveyard` the engine would bring:
**Sanitation Automaton** {2} — Artifact Creature — Construct 2/1
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

---

### C043
**Prince of Thralls** {4}{U}{B}{B}{R} — Creature — Demon 7/7
> Whenever a permanent an opponent controls is put into a graveyard, put that card onto the battlefield under your control unless that opponent pays 3 life.

The engine says it looks for: `interaction`

**P043a** — for `interaction` the engine would bring:
**Tweeze** {2}{R} — Instant
> Tweeze deals 3 damage to any target. You may discard a card. If you do, draw a card.

**P043b** — for `interaction` the engine would bring:
**Springjaw Trap** {1} — Artifact
> Flash
> {4}, {T}, Sacrifice this artifact: It deals 3 damage to any target.

---

### C044
**Trench Behemoth** {5}{U}{U} — Creature — Kraken 7/7
> Return a land you control to its owner's hand: Untap this creature. It gains hexproof until end of turn.
> Landfall — Whenever a land you control enters, target creature an opponent controls attacks during its controller's next combat phase if able.

The engine says it looks for: `landfall`

**P044a** — for `landfall` the engine would bring:
**Growth Spiral** {G}{U} — Instant
> Draw a card. You may put a land card from your hand onto the battlefield.

**P044b** — for `landfall` the engine would bring:
**Lt. Arex, Ever-Adapting** {5}{G}{U} — Legendary Creature — Edosian Officer */*
> Trample
> Strange new worlds — Lt. Arex's power and toughness are each equal to the number of differently named lands you control.
> When Lt. Arex enters, draw three cards. You may put up to three land cards from your hand onto the battlefield tapped.

---

### C045
**Wheel of Torture** {3} — Artifact
> At the beginning of each opponent's upkeep, this artifact deals X damage to that player, where X is 3 minus the number of cards in their hand.

The engine says it looks for: `opp-discard`

**P045a** — for `opp-discard` the engine would bring:
**Noxious Toad** {2}{B} — Creature — Frog 1/1
> When this creature dies, each opponent discards a card.

**P045b** — for `opp-discard` the engine would bring:
**Dreams of Steel and Oil** {B} — Sorcery
> Target opponent reveals their hand. You choose an artifact or creature card from it, then choose an artifact or creature card from their graveyard. Exile the chosen cards.

---

### C046
**Unholy Heat** {R} — Instant
> Unholy Heat deals 2 damage to target creature or planeswalker.
> Delirium — Unholy Heat deals 6 damage instead if there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`

**P046a** — for `graveyard` the engine would bring:
**Naktamun Lorespinner // Wheel of Fortune** {2}{R} // {2}{R} — Creature — Jackal Wizard // Sorcery 3/3
> At the beginning of your upkeep, if a player has one or fewer cards in hand, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Each player discards their hand, then draws seven cards.

**P046b** — for `graveyard` the engine would bring:
**Decaying Time Loop** {3}{R} — Instant
> Discard all the cards in your hand, then draw that many cards.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P046c** — for `mill` the engine would bring:
**Maestros Charm** {U}{B}{R} — Instant
> Choose one —
> • Look at the top five cards of your library. Put one of those cards into your hand and the rest into your graveyard.
> • Each opponent loses 3 life and you gain 3 life.
> • Maestros Charm deals 5 damage to target creature or planeswalker.

**P046d** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

---

### C047
**Harness by Force** {1}{R}{R} — Sorcery
> Strive — This spell costs {2}{R} more to cast for each target beyond the first.
> Gain control of any number of target creatures until end of turn. Untap those creatures. They gain haste until end of turn.

The engine says it looks for: `sac-outlet`

**P047a** — for `sac-outlet` the engine would bring:
**Kazuul's Fury // Kazuul's Cliffs** {2}{R} — Instant // Land
> As an additional cost to cast this spell, sacrifice a creature.
> Kazuul's Fury deals damage equal to the sacrificed creature's power to any target. // This land enters tapped.
> {T}: Add {R}.

**P047b** — for `sac-outlet` the engine would bring:
**Fiery Conclusion** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Fiery Conclusion deals 5 damage to target creature.

---

### C048
**Bloodshot Trainee** {3}{R} — Creature — Goblin Warrior 2/3
> {T}: This creature deals 4 damage to target creature. Activate only if this creature's power is 4 or greater.

The engine says it looks for: `equipment`, `buff`

**P048a** — for `equipment` the engine would bring:
**Javelin of Lightning** {1}{R} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control.
> During your turn, equipped creature gets +2/+0 and has first strike.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P048b** — for `equipment` the engine would bring:
**Cliffhaven Kitesail** {1} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P048c** — for `buff` the engine would bring:
**Invasion of Mercadia // Kyren Flamewright** {1}{R} — Battle — Siege // Creature — Goblin Spellshaper
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, you may discard a card. If you do, draw two cards. // {2}{R}, {T}, Discard a card: Create two 1/1 blue and red Elemental creature tokens. Creatures you control get +1/+0 and gain haste until end of turn.

**P048d** — for `buff` the engine would bring:
**Stalactite Dagger** {2} — Artifact — Equipment
> When this Equipment enters, create a 1/1 colorless Shapeshifter creature token with changeling. (It's every creature type.)
> Equipped creature gets +1/+1 and is all creature types.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C049
**Tortured Existence** {B} — Enchantment
> {B}, Discard a creature card: Return target creature card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `graveyard-ability`, `mill`

**P049a** — for `graveyard-ability` the engine would bring:
**Stinkweed Imp** {2}{B} — Creature — Imp 1/2
> Flying
> Whenever this creature deals combat damage to a creature, destroy that creature.
> Dredge 5 (If you would draw a card, you may mill five cards instead. If you do, return this card from your graveyard to your hand.)

**P049b** — for `graveyard-ability` the engine would bring:
**Crippling Fatigue** {1}{B}{B} — Sorcery
> Target creature gets -2/-2 until end of turn.
> Flashback—{1}{B}, Pay 3 life. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P049c** — for `graveyard` the engine would bring:
**Sterling Hound** {3} — Artifact Creature — Dog 3/2
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P049d** — for `graveyard` the engine would bring:
**The War in Heaven** {3}{B}{B}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You draw three cards and you lose 3 life.
> II — Mill three cards.
> III — Choose up to three target creature cards with total mana value 8 or less in your graveyard. Return each of them to the battlefield with a necrodermis counter on it. They're artifacts in addition to their other types.

---

### C050
**Matter Reshaper** {2}{C} — Creature — Eldrazi 3/2
> ({C} represents colorless mana.)
> When this creature dies, reveal the top card of your library. You may put that card onto the battlefield if it's a permanent card with mana value 3 or less. Otherwise, put that card into your hand.

The engine says it looks for: `sac-outlet`, `colorless-mana`

**P050a** — for `sac-outlet` the engine would bring:
**Tavern Scoundrel** {1}{R} — Creature — Human Rogue 1/3
> Whenever you win a coin flip, create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
> {1}, {T}, Sacrifice another permanent: Flip a coin.

**P050b** — for `sac-outlet` the engine would bring:
**Barrage Tyrant** {4}{R} — Creature — Eldrazi 5/3
> Devoid (This card has no color.)
> {2}{R}, Sacrifice another colorless creature: This creature deals damage equal to the sacrificed creature's power to any target.

**P050c** — for `colorless-mana` the engine would bring:
**H.E.R.B.I.E., Lovable Robot** {2} — Legendary Artifact Creature — Robot Scout 1/1
> Flying
> At the beginning of combat on your turn, if you've cast a noncreature spell this turn, surveil 1.
> {T}: Add {C}.
> {1}, {T}: Add one mana of any color.

**P050d** — for `colorless-mana` the engine would bring:
**Fractured Powerstone** {2} — Artifact
> {T}: Add {C}.
> {T}: Roll the planar die. Activate only as a sorcery.

---

### C051
**Take for a Ride** {2}{R} — Sorcery
> Take for a Ride has flash as long as you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.

The engine says it looks for: `sac-outlet`, `interaction`

**P051a** — for `interaction` the engine would bring:
**Vikya, Scorching Stalwart** {2}{W} — Legendary Creature — Human Warrior 2/4
> Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
> {4}{R}, {Q}, Discard a card: Vikya, Scorching Stalwart deals damage equal to its power to any target. If excess damage was dealt to a creature this way, draw a card. ({Q} is the untap symbol.)

**P051b** — for `interaction` the engine would bring:
**Spawn-Gang Commander** {3}{R}{R} — Creature — Eldrazi Goblin 2/2
> Devoid (This card has no color.)
> When you cast this spell, create three 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
> {1}{C}, Sacrifice an Eldrazi: This creature deals 2 damage to any target.

**P051c** — for `sac-outlet` the engine would bring:
**Heartfire** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature or planeswalker.
> Heartfire deals 4 damage to any target.

**P051d** — for `sac-outlet` the engine would bring:
**Tymaret, the Murder King** {B}{R} — Legendary Creature — Zombie Warrior 2/2
> {1}{R}, Sacrifice another creature: Tymaret deals 2 damage to target player or planeswalker.
> {1}{B}, Sacrifice a creature: Return this card from your graveyard to your hand.

---

### C052
**Evereth, Viceroy of Plunder** {2}{B} — Legendary Creature — Vampire Soldier 2/2
> Flying
> Sacrifice another creature or artifact: Put a +1/+1 counter on Evereth. If the sacrificed permanent was a Treasure, Evereth gains lifelink until end of turn. Activate only as a sorcery.
> When Evereth dies, you may pay {1}{B/R}. When you do, Evereth deals damage equal to its power to each opponent.

The engine says it looks for: `death-trigger`, `tokens`, `treasure`

**P052a** — for `tokens` the engine would bring:
**Briarblade Adept** {4}{B} — Creature — Elf Assassin 3/4
> Whenever this creature attacks, target creature an opponent controls gets -1/-1 until end of turn.
> Encore {3}{B} ({3}{B}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

**P052b** — for `tokens` the engine would bring:
**Call the Bloodline** {1}{B} — Enchantment
> {1}, Discard a card: Create a 1/1 black Vampire Knight creature token with lifelink. Activate only once each turn.

**P052c** — for `death-trigger` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P052d** — for `death-trigger` the engine would bring:
**Murderous Redcap** {2}{B/R}{B/R} — Creature — Goblin Assassin 2/2
> When this creature enters, it deals damage equal to its power to any target.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

---

### C053
**Gryff's Boon** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+0 and has flying.
> {3}{W}: Return this card from your graveyard to the battlefield attached to target creature. Activate only as a sorcery.

The engine says it looks for: `discard`, `mill`, `saboteur`

**P053a** — for `saboteur` the engine would bring:
**Jeskai Shrinekeeper** {2}{U}{R}{W} — Creature — Dragon 3/3
> Flying, haste
> Whenever this creature deals combat damage to a player, you gain 1 life and draw a card.

**P053b** — for `saboteur` the engine would bring:
**Hexgold Slith** {1}{W} — Creature — Slith 2/1
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, it gains first strike until end of turn.
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

**P053c** — for `mill` the engine would bring:
**Stirring Honormancer** {2}{W}{W/B}{B} — Creature — Rhino Bard 4/5
> When this creature enters, look at the top X cards of your library, where X is the number of creatures you control. Put one of those cards into your hand and the rest into your graveyard.

**P053d** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

---

### C054
**Master Transmuter** {3}{U} — Artifact Creature — Human Artificer 1/2
> {U}, {T}, Return an artifact you control to its owner's hand: You may put an artifact card from your hand onto the battlefield.

The engine says it looks for: `artifacts`, `etb`

**P054a** — for `etb` the engine would bring:
**Hidetsugu and Kairi** {2}{U}{U}{B} — Legendary Creature — Ogre Demon Dragon 5/4
> Flying
> When Hidetsugu and Kairi enters, draw three cards, then put two cards from your hand on top of your library in any order.
> When Hidetsugu and Kairi dies, exile the top card of your library. Target opponent loses life equal to its mana value. If it's an instant or sorcery card, you may cast it without paying its mana cost.

**P054b** — for `etb` the engine would bring:
**Cloudblazer** {3}{W}{U} — Creature — Human Scout 2/2
> Flying
> When this creature enters, you gain 2 life and draw two cards.

**P054c** — for `artifacts` the engine would bring:
**Mycosynth Wellspring** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P054d** — for `artifacts` the engine would bring:
**Empowered Autogenerator** {4} — Artifact
> This artifact enters tapped.
> {T}: Put a charge counter on this artifact. Add X mana of any one color, where X is the number of charge counters on this artifact.

---

### C055
**On Wings of Gold** {3}{W} — Enchantment
> Creatures you control that are Zombies and/or tokens get +1/+1 and have flying.
> Whenever one or more cards leave your graveyard, create a 1/1 white Zombie creature token.

The engine says it looks for: `tokens`, `tribe-zombie`, `graveyard-ability`

**P055a** — for `tokens` the engine would bring:
**Gremlin Tamer** {W}{U} — Creature — Human Scout 2/2
> Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, create a 1/1 red Gremlin creature token.

**P055b** — for `tokens` the engine would bring:
**Stalactite Dagger** {2} — Artifact — Equipment
> When this Equipment enters, create a 1/1 colorless Shapeshifter creature token with changeling. (It's every creature type.)
> Equipped creature gets +1/+1 and is all creature types.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P055c** — for `tribe-zombie` the engine would bring:
**Embalmed Ascendant** {1}{W}{B} — Creature — Zombie 1/2
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this creature enters, create a 2/2 black Zombie creature token.
> Max speed — Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

**P055d** — for `tribe-zombie` the engine would bring:
**Mummy Paramount** {1}{W} — Creature — Zombie 2/2
> Whenever another Zombie you control enters, this creature gets +1/+1 until end of turn.

---

### C056
**High-Flying Ace** {2}{W} — Creature — Bird Mutant 2/3
> Flying
> {3}{W}: Target creature without flying gains flying until end of turn. Activate only as a sorcery.

The engine says it looks for: `saboteur`

**P056a** — for `saboteur` the engine would bring:
**Tempest Hawk** {2}{W} — Creature — Bird 2/2
> Flying
> Whenever this creature deals combat damage to a player, you may search your library for a card named Tempest Hawk, reveal it, put it into your hand, then shuffle.
> A deck can have any number of cards named Tempest Hawk.

**P056b** — for `saboteur` the engine would bring:
**Silver Surfer, Galactus's Herald** {5} — Legendary Creature — Alien Hero 4/5
> Flying
> When Silver Surfer enters, you may search your library for a card named Galactus, Devourer of Worlds, reveal it, put it into your hand, then shuffle.
> Whenever Silver Surfer deals combat damage to a player, until the end of your next turn, target creature attacks that player each combat if able.

---

### C057
**Magmatic Channeler** {1}{R} — Creature — Human Wizard 1/3
> As long as there are four or more instant and/or sorcery cards in your graveyard, this creature gets +3/+1.
> {T}, Discard a card: Exile the top two cards of your library, then choose one of them. You may play that card this turn.

The engine says it looks for: `spells`, `mill`

**P057a** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P057b** — for `mill` the engine would bring:
**Summons of Saruman** {X}{U}{R} — Sorcery
> Amass Orcs X. Mill X cards. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. (To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
> Flashback—{3}{U}{R}, Exile X cards from your graveyard.

**P057c** — for `spells` the engine would bring:
**Hurloon Battle Hymn** {2}{R} — Instant
> Kicker {W} (You may pay an additional {W} as you cast this spell.)
> Hurloon Battle Hymn deals 4 damage to target creature or planeswalker. If this spell was kicked, you gain 4 life.

**P057d** — for `spells` the engine would bring:
**Fire // Ice** {1}{R} // {1}{U} — Instant // Instant
> Fire deals 2 damage divided as you choose among one or two targets. // Tap target permanent.
> Draw a card.

---

### C058
**Restless Dreams** {B} — Sorcery
> As an additional cost to cast this spell, discard X cards.
> Return X target creature cards from your graveyard to your hand.

The engine says it looks for: `graveyard`, `graveyard-ability`, `mill`

**P058a** — for `graveyard` the engine would bring:
**Polygraph Orb** {4}{B} — Artifact
> When this artifact enters, look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard. You lose 2 life.
> {2}, {T}, Collect evidence 3: Each opponent loses 3 life unless they discard a card or sacrifice a creature. (To collect evidence 3, exile cards with total mana value 3 or greater from your graveyard.)

**P058b** — for `graveyard` the engine would bring:
**Notorious Assassin** {3}{B} — Creature — Human Spellshaper Assassin 2/2
> {2}{B}, {T}, Discard a card: Destroy target nonblack creature. It can't be regenerated.

**P058c** — for `graveyard-ability` the engine would bring:
**Screams from Within** {1}{B}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets -1/-1.
> When enchanted creature dies, return this card from your graveyard to the battlefield.

**P058d** — for `graveyard-ability` the engine would bring:
**Tenacious Underdog** {1}{B} — Creature — Human Warrior 3/2
> Blitz—{2}{B}{B}, Pay 2 life. (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)
> You may cast this card from your graveyard using its blitz ability.

---

### C059
**Mental Discipline** {1}{U}{U} — Enchantment
> {1}{U}, Discard a card: Draw a card.

The engine says it looks for: `graveyard-ability`

**P059a** — for `graveyard-ability` the engine would bring:
**Rona, Sheoldred's Faithful** {1}{U}{B}{B} — Legendary Creature — Human Wizard 3/4
> Whenever you cast an instant or sorcery spell, each opponent loses 1 life.
> You may cast this card from your graveyard by discarding two cards in addition to paying its other costs.

**P059b** — for `graveyard-ability` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

---

### C060
**Feed the Infection** {3}{B} — Sorcery
> You draw three cards and you lose 3 life.
> Corrupted — Each opponent who has three or more poison counters loses 3 life.

The engine says it looks for: `poison`

**P060a** — for `poison` the engine would bring:
**Reaper of Sheoldred** {4}{B} — Creature — Phyrexian Horror 2/5
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever a source deals damage to this creature, that source's controller gets a poison counter.

**P060b** — for `poison` the engine would bring:
**Tainted Strike** {B} — Instant
> Target creature gets +1/+0 and gains infect until end of turn. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

---

### C061
**Slickshot Show-Off** {1}{R} — Creature — Bird Wizard 1/2
> Flying, haste
> Whenever you cast a noncreature spell, this creature gets +2/+0 until end of turn.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `noncreature`, `plot`

**P061a** — for `noncreature` the engine would bring:
**Creative Technique** {4}{R} — Sorcery
> Demonstrate (When you cast this spell, you may copy it. If you do, choose an opponent to also copy it.)
> Shuffle your library, then reveal cards from the top of it until you reveal a nonland card. Exile that card and put the rest on the bottom of your library in a random order. You may cast the exiled card without paying its mana cost.

**P061b** — for `noncreature` the engine would bring:
**Pillar of Origins** {2} — Artifact
> As this artifact enters, choose a creature type.
> {T}: Add one mana of any color. Spend this mana only to cast a creature spell of the chosen type.

**P061c** — for `plot` the engine would bring:
**Cunning Coyote** {1}{R} — Creature — Coyote 2/2
> Haste
> When this creature enters, another target creature you control gets +1/+1 and gains haste until end of turn.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P061d** — for `plot` the engine would bring:
**Brimstone Roundup** {1}{R} — Enchantment
> Whenever you cast your second spell each turn, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C062
**Pardic Arsonist** {2}{R}{R} — Creature — Human Barbarian 3/3
> Threshold — As long as there are seven or more cards in your graveyard, this creature has "When this creature enters, it deals 3 damage to any target."

The engine says it looks for: `graveyard`, `mill`

**P062a** — for `mill` the engine would bring:
**The Fifteenth Doctor** {2}{U}{R} — Legendary Creature — Time Lord Doctor 3/3
> Whenever The Fifteenth Doctor enters or attacks, mill three cards. You may put an artifact card with mana value 2 or 3 from among them into your hand.
> The first nonartifact spell you cast each turn has improvise. (Your artifacts can help cast that spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)

**P062b** — for `mill` the engine would bring:
**Corpse Appraiser** {U}{B}{R} — Creature — Vampire Rogue 3/3
> When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

**P062c** — for `graveyard` the engine would bring:
**Mad Prophet** {3}{R} — Creature — Human Shaman 2/2
> Haste
> {T}, Discard a card: Draw a card.

**P062d** — for `graveyard` the engine would bring:
**Masked Meower** {R} — Creature — Spider Cat Hero 1/1
> Haste
> Discard a card, Sacrifice this creature: Draw a card.

---

### C063
**Godo, Bandit Warlord** {5}{R} — Legendary Creature — Human Barbarian 3/3
> When Godo enters, you may search your library for an Equipment card, put it onto the battlefield, then shuffle.
> Whenever Godo attacks for the first time each turn, untap it and all Samurai you control. After this phase, there is an additional combat phase.

The engine says it looks for: `equipment`, `tribe-samurai`

**P063a** — for `equipment` the engine would bring:
**Red Mage's Rapier** {1}{R} — Artifact — Equipment
> Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
> Equipped creature has "Whenever you cast a noncreature spell, this creature gets +2/+0 until end of turn" and is a Wizard in addition to its other types.
> Equip {3}

**P063b** — for `equipment` the engine would bring:
**Explorer's Scope** {1} — Artifact — Equipment
> Whenever equipped creature attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P063c** — for `tribe-samurai` the engine would bring:
**Heiko Yamazaki, the General** {3}{R} — Legendary Creature — Human Samurai 3/3
> Trample
> Whenever a Samurai or Warrior you control attacks alone, you may cast target artifact card from your graveyard this turn.

**P063d** — for `tribe-samurai` the engine would bring:
**Taurean Mauler** {2}{R} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Whenever an opponent casts a spell, you may put a +1/+1 counter on this creature.

---

### C064
**Batroc the Leaper** {1}{R} — Legendary Creature — Human Villain 2/2
> Multikicker {2} (You may pay an additional {2} any number of times as you cast this spell.)
> Batroc enters with a +1/+1 counter on him for each time he was kicked.
> When Batroc enters, he deals damage equal to his power to each of up to X targets, where X is the number of times he was kicked.

The engine says it looks for: `counters`

**P064a** — for `counters` the engine would bring:
**Bloodcrazed Neonate** {1}{R} — Creature — Vampire 2/1
> This creature attacks each combat if able.
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

**P064b** — for `counters` the engine would bring:
**Rockslide Elemental** {2}{R} — Creature — Elemental 1/1
> First strike
> Whenever another creature dies, you may put a +1/+1 counter on this creature.

---

### C065
**Release the Dogs** {3}{W} — Sorcery
> Create four 1/1 white Dog creature tokens.

The engine says it looks for: `buff`

**P065a** — for `buff` the engine would bring:
**Minthara, Merciless Soul** {2}{W}{B} — Legendary Creature — Elf Cleric 2/2
> Minthara has ward {X}, where X is the number of experience counters you have.
> At the beginning of your end step, if a permanent you controlled left the battlefield this turn, you get an experience counter.
> Creatures you control get +1/+0 for each experience counter you have.

**P065b** — for `buff` the engine would bring:
**Blossom-Blessed Angel // Seed Suture** {3}{W} // {G/W} — Creature — Angel Cleric // Sorcery 2/4
> Flying, vigilance
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Put a +1/+1 counter on target creature. You gain 1 life.

---

### C066
**Kiora, the Rising Tide** {2}{U} — Legendary Creature — Merfolk Noble 3/2
> When Kiora enters, draw two cards, then discard two cards.
> Threshold — Whenever Kiora attacks, if there are seven or more cards in your graveyard, you may create Scion of the Deep, a legendary 8/8 blue Octopus creature token.

The engine says it looks for: `graveyard`, `graveyard-ability`, `mill`

**P066a** — for `graveyard` the engine would bring:
**Reckless Scholar** {2}{U} — Creature — Human Wizard 2/1
> {T}: Target player draws a card, then discards a card.

**P066b** — for `graveyard` the engine would bring:
**Unstable Experiment** {1}{U} — Instant
> Target player draws a card, then up to one target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P066c** — for `graveyard-ability` the engine would bring:
**Phyrexian Triniform** {9} — Artifact Creature — Phyrexian Golem 9/9
> When this creature dies, create three 3/3 colorless Phyrexian Golem artifact creature tokens.
> Encore {12} ({12}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

**P066d** — for `graveyard-ability` the engine would bring:
**Subterfuge** {4}{U} — Creature — Elemental Incarnation 3/5
> When this creature enters, target creature gains flying and "Whenever this creature deals combat damage to a player, draw that many cards" until end of turn.
> Encore {7}{U}{U} ({7}{U}{U}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

---

### C067
**Gogo, Mysterious Mime** {3}{R} — Legendary Creature — Wizard 2/2
> At the beginning of combat on your turn, you may have Gogo become a copy of another target creature you control until end of turn, except its name is Gogo, Mysterious Mime. If you do, Gogo and that creature each get +2/+0 and gain haste until end of turn and attack this turn if able.

The engine says it looks for: `attack-trigger`

**P067a** — for `attack-trigger` the engine would bring:
**Rhino, Barreling Brute** {3}{R}{R}{G}{G} — Legendary Creature — Human Villain 6/7
> Vigilance, trample, haste
> Whenever Rhino attacks, if you've cast a spell with mana value 4 or greater this turn, draw a card.

**P067b** — for `attack-trigger` the engine would bring:
**Skyknight Vanguard** {R}{W} — Creature — Human Knight 1/2
> Flying
> Whenever this creature attacks, create a 1/1 white Soldier creature token that's tapped and attacking.

---

### C068
**Clamavus** {4}{G} — Creature — Human Tyranid Artificer 3/3
> Proclamator Hailer — Each creature you control gets +1/+1 for each +1/+1 counter on it.

The engine says it looks for: `counters`

**P068a** — for `counters` the engine would bring:
**Song of Freyalise** {1}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Until your next turn, creatures you control gain "{T}: Add one mana of any color."
> III — Put a +1/+1 counter on each creature you control. Those creatures gain vigilance, trample, and indestructible until end of turn.

**P068b** — for `counters` the engine would bring:
**Sumala Sentry** {G}{W} — Creature — Elf Archer 1/3
> Reach
> Whenever a face-down permanent you control is turned face up, put a +1/+1 counter on it and a +1/+1 counter on this creature.

---

### C069
**Rousing Refrain** {3}{R}{R} — Sorcery
> Add {R} for each card in target opponent's hand. Until end of turn, you don't lose this mana as steps and phases end. Exile Rousing Refrain with three time counters on it.
> Suspend 3—{1}{R} (Rather than cast this card from your hand, you may pay {1}{R} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

The engine says it looks for: `x-spells`

**P069a** — for `x-spells` the engine would bring:
**Lunar Frenzy** {X}{R} — Instant
> Target creature you control gets +X/+0 and gains first strike and trample until end of turn.

**P069b** — for `x-spells` the engine would bring:
**Balduvian Rage** {X}{R} — Instant
> Target attacking creature gets +X/+0 until end of turn.
> Draw a card at the beginning of the next turn's upkeep.

---

### C070
**Sutina, Speaker of the Tajuru** {2}{G} — Legendary Creature — Elf Scout 2/2
> When Sutina enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Whenever Sutina attacks, you may return a land you control to its owner's hand. When you do, put a +1/+1 counter on target creature.

The engine says it looks for: `landfall`

**P070a** — for `landfall` the engine would bring:
**Elanor Gardner** {3}{G} — Legendary Creature — Halfling Scout 2/4
> When Elanor enters, create a Food token.
> At the beginning of your end step, if you sacrificed a Food this turn, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

**P070b** — for `landfall` the engine would bring:
**Bramble Familiar // Fetch Quest** {1}{G} // {5}{G}{G} — Creature — Elemental Raccoon // Sorcery — Adventure 2/2
> {T}: Add {G}.
> {1}{G}, {T}, Discard a card: Return this creature to its owner's hand. // Mill seven cards. Then put a creature, enchantment, or land card from among the milled cards onto the battlefield.
