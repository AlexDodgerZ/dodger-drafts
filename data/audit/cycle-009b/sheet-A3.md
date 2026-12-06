# Pairing audit cycle-009b, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-009b/A3.txt.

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

### C121
**Bog-Strider Ash** {3}{G} — Creature — Treefolk Shaman 2/4
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> Whenever a player casts a Goblin spell, you may pay {G}. If you do, you gain 2 life.

The engine says it looks for: `has:goblin`

**P121a** — for `has:goblin` the engine would bring:
**Moritte of the Frost** {2}{G}{U}{U} — Legendary Snow Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> You may have Moritte enter as a copy of a permanent you control, except it's legendary and snow in addition to its other types and, if it's a creature, it enters with two additional +1/+1 counters on it and has changeling.

**P121b** — for `has:goblin` the engine would bring:
**Zhur-Taa Goblin** {R}{G} — Creature — Goblin Berserker 2/2
> Riot (This creature enters with your choice of a +1/+1 counter or haste.)

---

### C122
**Essence Flux** {U} — Instant
> Exile target creature you control, then return that card to the battlefield under its owner's control. If it's a Spirit, put a +1/+1 counter on it.

The engine says it looks for: `etb`, `tribe-spirit`

**P122a** — for `tribe-spirit` the engine would bring:
**Glitch Ghost Surveyor** {2}{U} — Creature — Spirit Scout 2/2
> Flying
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

**P122b** — for `tribe-spirit` the engine would bring:
**Ghost-Lit Drifter** {2}{U} — Creature — Spirit 2/2
> Flying
> {2}{U}: Another target creature gains flying until end of turn.
> Channel — {X}{U}, Discard this card: X target creatures gain flying until end of turn.

**P122c** — for `etb` the engine would bring:
**Phantom Steed** {3}{U} — Creature — Horse Illusion 4/3
> Flash
> When this creature enters, exile another target creature you control until this creature leaves the battlefield.
> Whenever this creature attacks, create a tapped and attacking token that's a copy of the exiled card, except it's an Illusion in addition to its other types. Sacrifice that token at end of combat.

**P122d** — for `etb` the engine would bring:
**Selfcraft Mechan** {3}{U} — Artifact Creature — Robot Artificer 3/4
> When this creature enters, you may sacrifice an artifact. When you do, put a +1/+1 counter on target creature and draw a card.

---

### C123
**Profaner of the Dead** {3}{U} — Creature — Snake Wizard 3/3
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, return to their owners' hands all creatures your opponents control with toughness less than the exploited creature's toughness.

The engine says it looks for: `tokens`, `high-toughness`

**P123a** — for `tokens` the engine would bring:
**Combine Chrysalis** {G}{U} — Artifact
> Creature tokens you control have flying.
> {2}{G}{U}, {T}, Sacrifice a token: Create a 4/4 green Beast creature token. Activate only as a sorcery.

**P123b** — for `tokens` the engine would bring:
**Essence Anchor** {2}{U} — Artifact
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {T}: Create a 2/2 black Zombie Druid creature token. Activate only during your turn and only if a card left your graveyard this turn.

**P123c** — for `high-toughness` the engine would bring:
**Kellan, Inquisitive Prodigy // Tail the Suspect** {2}{G}{U} // {G}{U} — Legendary Creature — Human Faerie Detective // Sorcery — Adventure 3/4
> Flying, vigilance
> Whenever Kellan attacks, destroy up to one target artifact. If you controlled that permanent, draw a card. // Investigate. You may play an additional land this turn. (Then exile this card. You may cast the creature later from exile.)

**P123d** — for `high-toughness` the engine would bring:
**Frontline Sage** {2}{U} — Creature — Human Wizard 0/1
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> {U}, {T}: Draw a card, then discard a card.

---

### C124
**Ulna Alley Shopkeep** {2}{B} — Creature — Goblin Warlock 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Infusion — This creature gets +2/+0 as long as you gained life this turn.

The engine says it looks for: `lifegain`

**P124a** — for `lifegain` the engine would bring:
**Exsanguinator Cavalry** {2}{B} — Creature — Vampire Knight 2/3
> Menace, lifelink
> Whenever a Knight you control deals combat damage to a player, put a +1/+1 counter on that creature and create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P124b** — for `lifegain` the engine would bring:
**Gift of Orzhova** {1}{W/B}{W/B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has flying and lifelink.

---

### C125
**Tip the Scales** {2}{B} — Sorcery
> Sacrifice a creature. When you do, all creatures get -X/-X until end of turn, where X is the sacrificed creature's toughness.

The engine says it looks for: `tokens`, `high-toughness`, `death-trigger`

**P125a** — for `death-trigger` the engine would bring:
**Orca, Siege Demon** {5}{B}{R} — Legendary Creature — Demon 5/5
> Trample
> Whenever another creature dies, put a +1/+1 counter on Orca.
> When Orca dies, it deals damage equal to its power divided as you choose among any number of targets.

**P125b** — for `death-trigger` the engine would bring:
**Synapse Necromage** {2}{B} — Creature — Fungus Wizard 3/1
> When this creature dies, create two 1/1 black Fungus creature tokens with "This token can't block."

**P125c** — for `high-toughness` the engine would bring:
**Rottenheart Ghoul** {3}{B} — Creature — Zombie 2/4
> When this creature dies, target player discards a card.

**P125d** — for `high-toughness` the engine would bring:
**Rakdos Trumpeter** {1}{B} — Creature — Human Shaman 1/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {3}{R}: This creature gets +2/+0 until end of turn.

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
**Coastal Bulwark** {2} — Artifact Creature — Wall 1/3
> Defender
> This creature gets +2/+0 as long as you control an Island.
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

**P127b** — for `tap-ability` the engine would bring:
**House Guildmage** {U}{B} — Creature — Human Wizard 2/2
> {1}{U}, {T}: Target creature doesn't untap during its controller's next untap step.
> {2}{B}, {T}: Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

---

### C128
**Reaper of Night // Harvest Fear** {5}{B}{B} // {3}{B} — Creature — Specter // Sorcery — Adventure 4/5
> Whenever this creature attacks, if defending player has two or fewer cards in hand, it gains flying until end of turn. // Target opponent discards two cards. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `opp-discard`

**P128a** — for `opp-discard` the engine would bring:
**Rakdos Ringleader** {4}{B}{R} — Creature — Skeleton Warrior 3/1
> First strike
> Whenever this creature deals combat damage to a player, that player discards a card at random.
> {B}: Regenerate this creature.

**P128b** — for `opp-discard` the engine would bring:
**Three Tragedies** {3}{B}{B} — Sorcery — Arcane
> Target player discards three cards.

---

### C129
**Sultai Ascendancy** {B}{G}{U} — Enchantment
> At the beginning of your upkeep, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

The engine says it looks for: `graveyard`, `graveyard-ability`

**P129a** — for `graveyard` the engine would bring:
**Gutless Plunderer** {2}{B} — Creature — Skeleton Pirate 2/2
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Raid — When this creature enters, if you attacked this turn, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

**P129b** — for `graveyard` the engine would bring:
**Mulch** {1}{G} — Sorcery
> Reveal the top four cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.

**P129c** — for `graveyard-ability` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P129d** — for `graveyard-ability` the engine would bring:
**Dreams of Laguna** {1}{U} — Instant
> Surveil 1, then draw a card. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C130
**Spider-Gwen, Free Spirit** {2}{R} — Legendary Creature — Spider Human Hero 2/3
> Reach
> Whenever Spider-Gwen becomes tapped, you may discard a card. If you do, draw a card.

The engine says it looks for: `graveyard-ability`

**P130a** — for `graveyard-ability` the engine would bring:
**Scavenged Brawler** {6} — Artifact Creature — Construct 4/4
> Flying, vigilance, trample, lifelink
> {5}, Exile this card from your graveyard: Choose target creature. Put four +1/+1 counters, a flying counter, a vigilance counter, a trample counter, and a lifelink counter on that creature. Activate only as a sorcery.

**P130b** — for `graveyard-ability` the engine would bring:
**Ultimate Green Goblin** {1}{B/R}{B/R} — Legendary Creature — Goblin Villain 5/4
> At the beginning of your upkeep, discard a card, then create a Treasure token.
> Mayhem {2}{B/R} (You may cast this card from your graveyard for {2}{B/R} if you discarded it this turn. Timing rules still apply.)

---

### C131
**Preacher of the Schism** {2}{B} — Creature — Vampire Cleric 2/4
> Deathtouch
> Whenever this creature attacks the player with the most life or tied for most life, create a 1/1 white Vampire creature token with lifelink.
> Whenever this creature attacks while you have the most life or are tied for most life, you draw a card and you lose 1 life.

The engine says it looks for: `lifegain`

**P131a** — for `lifegain` the engine would bring:
**Resolute Rider** {W/B}{W/B}{W/B}{W/B} — Creature — Human Knight 4/2
> {W/B}{W/B}: This creature gains lifelink until end of turn.
> {W/B}{W/B}{W/B}: This creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P131b** — for `lifegain` the engine would bring:
**Talara's Bane** {1}{B} — Sorcery
> Target opponent reveals their hand. You choose a green or white creature card from it. You gain life equal to that creature card's toughness, then that player discards that card.

---

### C132
**Bramblewood Paragon** {1}{G} — Creature — Elf Warrior 2/2
> Each other Warrior creature you control enters with an additional +1/+1 counter on it.
> Each creature you control with a +1/+1 counter on it has trample.

The engine says it looks for: `tribe-warrior`, `counters`

**P132a** — for `counters` the engine would bring:
**Biosynthic Burst** {1}{G} — Instant
> Put a +1/+1 counter on target creature you control. It gains reach, trample, and indestructible until end of turn. Untap it. (Damage and effects that say "destroy" don't destroy it.)

**P132b** — for `counters` the engine would bring:
**Kronch Wrangler** {1}{G} — Creature — Human Warrior 2/1
> Trample
> Whenever a creature you control with power 4 or greater enters, put a +1/+1 counter on this creature.

**P132c** — for `tribe-warrior` the engine would bring:
**Scuzzback Scrapper** {R/G} — Creature — Goblin Warrior 1/1
> Wither (This deals damage to creatures in the form of -1/-1 counters.)

**P132d** — for `tribe-warrior` the engine would bring:
**Simian Brawler** {3}{G} — Creature — Ape Warrior 3/3
> Discard a land card: This creature gets +1/+1 until end of turn.

---

### C133
**Jace, Vryn's Prodigy // Jace, Telepath Unbound** {1}{U} — Legendary Creature — Human Wizard // Legendary Planeswalker — Jace 0/2
> {T}: Draw a card, then discard a card. If there are five or more cards in your graveyard, exile Jace, then return him to the battlefield transformed under his owner's control. // +1: Up to one target creature gets -2/-0 until your next turn.
> −3: You may cast target instant or sorcery card from your graveyard this turn. If that spell would be put into your graveyard, exile it instead.
> −9: You get an emblem with "Whenever you cast a spell, target opponent mills five cards."

The engine says it looks for: `spells`, `graveyard-ability`

**P133a** — for `spells` the engine would bring:
**Geistwave** {1}{U} — Instant
> Return target nonland permanent to its owner's hand. If you controlled that permanent, draw a card.

**P133b** — for `spells` the engine would bring:
**Brilliant Plan** {4}{U} — Sorcery
> Draw three cards.

**P133c** — for `graveyard-ability` the engine would bring:
**Glitch Ghost Surveyor** {2}{U} — Creature — Spirit Scout 2/2
> Flying
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

**P133d** — for `graveyard-ability` the engine would bring:
**Galvanic Iteration** {U}{R} — Instant
> When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
> Flashback {1}{U}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C134
**Mystic Familiar** {1}{W} — Creature — Bird 1/2
> Flying
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has protection from black.

The engine says it looks for: `graveyard`, `mill`

**P134a** — for `mill` the engine would bring:
**Dogmeat, Ever Loyal** {R}{G}{W} — Legendary Creature — Dog 3/3
> When Dogmeat enters, mill five cards, then return an Aura or Equipment card from your graveyard to your hand.
> Whenever a creature you control that's enchanted or equipped attacks, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

**P134b** — for `mill` the engine would bring:
**Stirring Honormancer** {2}{W}{W/B}{B} — Creature — Rhino Bard 4/5
> When this creature enters, look at the top X cards of your library, where X is the number of creatures you control. Put one of those cards into your hand and the rest into your graveyard.

**P134c** — for `graveyard` the engine would bring:
**Icatian Crier** {2}{W} — Creature — Human Spellshaper 1/1
> {1}{W}, {T}, Discard a card: Create two 1/1 white Citizen creature tokens.

**P134d** — for `graveyard` the engine would bring:
**Illuminator Virtuoso** {1}{W} — Creature — Human Rogue 1/1
> Double strike
> Whenever this creature becomes the target of a spell you control, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

---

### C135
**Mr. House, President and CEO** {R}{W}{B} — Legendary Artifact Creature — Human 0/4
> Whenever you roll a 4 or higher, create a 3/3 colorless Robot artifact creature token. If you rolled 6 or higher, instead create that token and a Treasure token.
> {4}, {T}: Roll a six-sided die plus an additional six-sided die for each mana from Treasures spent to activate this ability.

The engine says it looks for: `has:artifact+creature`, `dice`

**P135a** — for `has:artifact+creature` the engine would bring:
**Rampaging Monument** {4} — Artifact Creature — Cleric 0/0
> Trample
> This creature enters with three +1/+1 counters on it.
> Whenever you cast a multicolored spell, put a +1/+1 counter on this creature.

**P135b** — for `has:artifact+creature` the engine would bring:
**Refurbished Familiar** {3}{B} — Artifact Creature — Zombie Rat 2/1
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> Flying
> When this creature enters, each opponent discards a card. For each opponent who can't, you draw a card.

**P135c** — for `dice` the engine would bring:
**Treasure Chest** {3} — Artifact
> {4}, Sacrifice this artifact: Roll a d20.
> 1 | Trapped! — You lose 3 life.
> 2—9 | Create five Treasure tokens.
> 10—19 | You gain 3 life and draw three cards.
> 20 | Search your library for a card. If it's an artifact card, you may put it onto the battlefield. Otherwise, put that card into your hand. Then shuffle.

**P135d** — for `dice` the engine would bring:
**Lightfoot Rogue** {1}{B} — Creature — Halfling Rogue 2/1
> Sneak Attack — Whenever this creature attacks, roll a d20.
> 1—9 | This creature gains deathtouch until end of turn.
> 10—19 | It gets +1/+0 and gains deathtouch until end of turn.
> 20 | It gets +3/+0 and gains first strike and deathtouch until end of turn.

---

### C136
**Jenny Flint** {1}{U}{R} — Legendary Creature — Human Detective 2/2
> Partner with Madame Vastra
> First strike
> Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
> Whenever you sacrifice a Clue or Food, put a +1/+1 counter on another target creature you control.

The engine says it looks for: `artifacts`, `card:Madame_Vastra`, `food`

**P136a** — for `artifacts` the engine would bring:
**Adventuring Gear** {1} — Artifact — Equipment
> Landfall — Whenever a land you control enters, equipped creature gets +2/+2 until end of turn.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P136b** — for `artifacts` the engine would bring:
**Utrom Scientists** {2}{U} — Artifact Creature — Utrom Robot Scientist 2/2
> When this creature enters, tap up to one target creature and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

**P136c** — for `card:Madame_Vastra` the engine would bring:
**Madame Vastra** {2}{G}{U} — Legendary Creature — Lizard Detective 3/3
> Partner with Jenny Flint (When this creature enters, target player may put Jenny Flint into their hand from their library, then shuffle.)
> Madame Vastra must be blocked if able.
> Whenever a creature dealt damage by Madame Vastra this turn dies, create a Clue token and a Food token.

---

### C137
**Vela the Night-Clad** {4}{U}{B} — Legendary Creature — Human Wizard 4/4
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Other creatures you control have intimidate.
> Whenever Vela or another creature you control leaves the battlefield, each opponent loses 1 life.

The engine says it looks for: `saboteur`, `sac-outlet`, `sacrifice`

**P137a** — for `saboteur` the engine would bring:
**Jeskai Elder** {1}{U} — Creature — Human Monk 1/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.

**P137b** — for `saboteur` the engine would bring:
**Haunted Cadaver** {3}{B} — Creature — Zombie 2/2
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, that player discards three cards.
> Morph {1}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P137c** — for `sac-outlet` the engine would bring:
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

**P137d** — for `sac-outlet` the engine would bring:
**Cabal Patriarch** {3}{B}{B}{B} — Legendary Creature — Human Wizard 5/5
> {2}{B}, Sacrifice a creature: Target creature gets -2/-2 until end of turn.
> {2}{B}, Exile a creature card from your graveyard: Target creature gets -2/-2 until end of turn.

---

### C138
**Seal Away** {1}{W} — Enchantment
> Flash
> When this enchantment enters, exile target tapped creature an opponent controls until this enchantment leaves the battlefield.

The engine says it looks for: `tapper`

**P138a** — for `tapper` the engine would bring:
**Web-Shooters** {1}{W} — Artifact — Equipment
> Equipped creature gets +1/+1 and has reach and "Whenever this creature attacks, tap target creature an opponent controls."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P138b** — for `tapper` the engine would bring:
**Elite Interceptor // Rejoinder** {W} // {1}{W} — Creature — Human Wizard // Sorcery 1/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // You may tap or untap target creature.
> Draw a card.

---

### C139
**Fate of the Sun-Cryst** {4}{W} — Instant
> This spell costs {2} less to cast if it targets a tapped creature.
> Destroy target nonland permanent.

The engine says it looks for: `tapper`

**P139a** — for `tapper` the engine would bring:
**Web-Shooters** {1}{W} — Artifact — Equipment
> Equipped creature gets +1/+1 and has reach and "Whenever this creature attacks, tap target creature an opponent controls."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P139b** — for `tapper` the engine would bring:
**Loxodon Mystic** {3}{W}{W} — Creature — Elephant Cleric 3/3
> {W}, {T}: Tap target creature.

---

### C140
**Battle Frenzy** {2}{R} — Instant
> Green creatures you control get +1/+1 until end of turn.
> Nongreen creatures you control get +1/+0 until end of turn.

The engine says it looks for: `has:creature+green`, `tokens`

**P140a** — for `tokens` the engine would bring:
**Camera Launcher** {3} — Artifact Creature — Construct 2/2
> Exhaust — {3}: Put a +1/+1 counter on this creature. Create a 1/1 colorless Thopter artifact creature token with flying. (Activate each exhaust ability only once.)

**P140b** — for `tokens` the engine would bring:
**Fishing Gear** {3} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, exile the top card of that player's library. If it's a permanent card, you may put it onto the battlefield under your control. If you don't, create a 1/1 blue Fish creature token.
> Equip {2}

**P140c** — for `has:creature+green` the engine would bring:
**Lithatog** {1}{R}{G} — Creature — Atog 1/2
> Sacrifice an artifact: This creature gets +1/+1 until end of turn.
> Sacrifice a land: This creature gets +1/+1 until end of turn.

**P140d** — for `has:creature+green` the engine would bring:
**Rydia, Summoner of Mist** {R}{G} — Legendary Creature — Human Shaman 1/2
> Landfall — Whenever a land you control enters, you may discard a card. If you do, draw a card.
> Summon — {X}, {T}: Return target Saga card with mana value X from your graveyard to the battlefield with a finality counter on it. It gains haste until end of turn. Activate only as a sorcery.

---

### C141
**Cosmic Epiphany** {4}{U}{U} — Sorcery
> Draw cards equal to the number of instant and sorcery cards in your graveyard.

The engine says it looks for: `graveyard`, `spells`, `mill`

**P141a** — for `graveyard` the engine would bring:
**Riddlesmith** {1}{U} — Creature — Human Artificer 2/1
> Whenever you cast an artifact spell, you may draw a card. If you do, discard a card.

**P141b** — for `graveyard` the engine would bring:
**Cruel Witness** {2}{U}{U} — Creature — Bird Horror 3/3
> Flying
> Whenever you cast a noncreature spell, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P141c** — for `spells` the engine would bring:
**Peer Pressure** {3}{U} — Sorcery
> Choose a creature type. If you control more creatures of that type than each other player, you gain control of all creatures of that type. (This effect lasts indefinitely.)

**P141d** — for `spells` the engine would bring:
**Reduce // Rubble** {2}{U} // {2}{R} — Instant // Sorcery
> Counter target spell unless its controller pays {3}. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Up to three target lands don't untap during their controller's next untap step.

---

### C142
**Thunderous Velocipede** {1}{G}{G} — Artifact — Vehicle 5/5
> Trample
> Each other Vehicle and creature you control enters with an additional +1/+1 counter on it if its mana value is 4 or less. Otherwise, it enters with three additional +1/+1 counters on it.
> Crew 3

The engine says it looks for: `vehicles`

**P142a** — for `vehicles` the engine would bring:
**Fleetwheel Cruiser** {4} — Artifact — Vehicle 5/3
> Trample, haste
> When this Vehicle enters, it becomes an artifact creature until end of turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P142b** — for `vehicles` the engine would bring:
**Skybox Ferry** {5} — Artifact — Vehicle 4/4
> Flying
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C143
**Herald of War** {3}{W}{W} — Creature — Angel 3/3
> Flying
> Whenever this creature attacks, put a +1/+1 counter on it.
> Angel spells and Human spells you cast cost {1} less to cast for each +1/+1 counter on this creature.

The engine says it looks for: `tribe-angel|human`

**P143a** — for `tribe-angel|human` the engine would bring:
**Hawkeye, Bowslinger** {2}{W} — Legendary Creature — Human Archer Hero 3/3
> Reach, vigilance
> Whenever you cast a spell that targets a creature, put a +1/+1 counter on Hawkeye. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P143b** — for `tribe-angel|human` the engine would bring:
**Sevinne, the Chronoclasm** {2}{U}{R}{W} — Legendary Creature — Human Wizard 2/2
> Prevent all damage that would be dealt to Sevinne.
> Whenever you cast your first instant or sorcery spell from your graveyard each turn, copy that spell. You may choose new targets for the copy.

---

### C144
**Shizuko, Caller of Autumn** {1}{G}{G} — Legendary Creature — Snake Shaman 2/3
> At the beginning of each player's upkeep, that player adds {G}{G}{G}. Until end of turn, they don't lose this mana as steps and phases end.

The engine says it looks for: `x-spells`, `mana-sink`

**P144a** — for `mana-sink` the engine would bring:
**Vitu-Ghazi Guildmage** {G}{W} — Creature — Dryad Shaman 2/2
> {4}{G}{W}: Create a 3/3 green Centaur creature token.
> {2}{G}{W}: Populate. (Create a token that's a copy of a creature token you control.)

**P144b** — for `mana-sink` the engine would bring:
**The Hive** {5} — Artifact
> {5}, {T}: Create a 1/1 colorless Insect artifact creature token with flying named Wasp. (It can't be blocked except by creatures with flying or reach.)

**P144c** — for `x-spells` the engine would bring:
**Fractal Summoning** {X}{G/U}{G/U} — Sorcery — Lesson
> Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it.

**P144d** — for `x-spells` the engine would bring:
**Wren's Run Hydra** {X}{G} — Creature — Hydra 0/0
> Reach
> This creature enters with X +1/+1 counters on it.
> Reinforce X—{X}{G}{G} ({X}{G}{G}, Discard this card: Put X +1/+1 counters on target creature.)

---

### C145
**Vren, the Relentless** {2}{U}{B} — Legendary Creature — Rat Rogue 3/4
> Ward {2}
> If a creature an opponent controls would die, exile it instead.
> At the beginning of each end step, create X 1/1 black Rat creature tokens with "This token gets +1/+1 for each other Rat you control," where X is the number of creatures that were exiled under your opponents' control this turn.

The engine says it looks for: `interaction`

**P145a** — for `interaction` the engine would bring:
**Tolarian Entrancer** {1}{U} — Creature — Human Wizard 1/1
> Whenever this creature becomes blocked by a creature, gain control of that creature at end of combat.

**P145b** — for `interaction` the engine would bring:
**Footlight Fiend** {B/R} — Creature — Devil 1/1
> When this creature dies, it deals 1 damage to any target.

---

### C146
**Me, the Immortal** {2}{G}{U}{R} — Legendary Creature — Human Rogue 3/3
> At the beginning of combat on your turn, put your choice of a +1/+1, first strike, vigilance, or menace counter on Me.
> Counters remain on Me as it moves to any zone other than a player's hand or library.
> You may cast this card from your graveyard by discarding two cards in addition to paying its other costs.

The engine says it looks for: `discard`, `mill`

**P146a** — for `discard` the engine would bring:
**Stormshriek Feral // Flush Out** {4}{R} // {1}{R} — Creature — Dragon // Sorcery — Omen 3/3
> Flying, haste
> {1}{R}: This creature gets +1/+0 until end of turn. // Discard a card. If you do, draw two cards. (Then shuffle this card into its owner's library.)

**P146b** — for `discard` the engine would bring:
**Shattered Perception** {2}{R} — Sorcery
> Discard all the cards in your hand, then draw that many cards.
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P146c** — for `mill` the engine would bring:
**Blood Spatter Analysis** {B}{R} — Enchantment
> When this enchantment enters, it deals 3 damage to target creature an opponent controls.
> Whenever one or more creatures die, mill a card and put a bloodstain counter on this enchantment. Then sacrifice it if it has five or more bloodstain counters on it. When you do, return target creature card from your graveyard to your hand.

**P146d** — for `mill` the engine would bring:
**Animal Magnetism** {4}{G} — Sorcery
> Reveal the top five cards of your library. An opponent chooses a creature card from among them. Put that card onto the battlefield and the rest into your graveyard.

---

### C147
**Nemata, Grove Guardian** {4}{G}{G} — Legendary Creature — Treefolk 4/5
> {2}{G}: Create a 1/1 green Saproling creature token.
> Sacrifice a Saproling: Saproling creatures get +1/+1 until end of turn.

The engine says it looks for: `tribe-saproling`

**P147a** — for `tribe-saproling` the engine would bring:
**Undercellar Myconid** {2}{G} — Creature — Fungus 1/2
> Whenever this creature enters or dies, create a 1/1 green Saproling creature token.
> {T}: Add one mana of any color.

**P147b** — for `tribe-saproling` the engine would bring:
**Yavimaya Sapherd** {2}{G} — Creature — Fungus 2/2
> When this creature enters, create a 1/1 green Saproling creature token.

---

### C148
**Harbinger of the Hunt** {3}{R}{G} — Creature — Dragon 5/3
> Flying
> {2}{R}: This creature deals 1 damage to each creature without flying.
> {2}{G}: This creature deals 1 damage to each other creature with flying.

The engine says it looks for: `fliers`

**P148a** — for `fliers` the engine would bring:
**Torch Drake** {3}{U} — Creature — Drake 2/2
> Flying
> {1}{R}: This creature gets +1/+0 until end of turn.

**P148b** — for `fliers` the engine would bring:
**Terra, Magical Adept // Esper Terra** {1}{R}{G} — Legendary Creature — Human Wizard Warrior // Legendary Enchantment Creature — Saga Wizard 4/2
> When Terra enters, mill five cards. Put up to one enchantment card milled this way into your hand.
> Trance — {4}{R}{G}, {T}: Exile Terra, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
> I, II, III — Create a token that's a copy of target nonlegendary enchantment you control. It gains haste. If it's a Saga, put up to three lore counters on it. Sacrifice it at the beginning of your next end step.
> IV — Add {W}{W}, {U}{U}, {B}{B}, {R}{R}, and {G}{G}. Exile Esper Terra, then return it to the battlefield (front face up).
> Flying

---

### C149
**Vraska, the Silencer** {1}{B}{G} — Legendary Creature — Gorgon Assassin 3/3
> Deathtouch
> Whenever a nontoken creature an opponent controls dies, you may pay {1}. If you do, return that card to the battlefield tapped under your control. It's a Treasure artifact with "{T}, Sacrifice this artifact: Add one mana of any color," and it loses all other card types.

The engine says it looks for: `removal`

**P149a** — for `removal` the engine would bring:
**Struggle // Survive** {2}{R} // {1}{G} — Instant // Sorcery
> Struggle deals damage to target creature equal to the number of lands you control. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Each player shuffles their graveyard into their library.

**P149b** — for `removal` the engine would bring:
**Abyssal Gorestalker** {4}{B}{B} — Creature — Horror 6/6
> When this creature enters, each player sacrifices two creatures of their choice.

---

### C150
**Gorion, Wise Mentor** {G}{W}{U} — Legendary Creature — Human Wizard 3/4
> Vigilance
> Whenever you cast an Adventure spell, you may copy it. You may choose new targets for the copy.

The engine says it looks for: `adventure`

**P150a** — for `adventure` the engine would bring:
**Threadbind Clique // Rip the Seams** {3}{U} // {2}{W} — Creature — Faerie // Instant — Adventure 3/3
> Flying // Destroy target tapped creature. (Then exile this card. You may cast the creature later from exile.)

**P150b** — for `adventure` the engine would bring:
**Colossal Badger // Dig Deep** {5}{G} // {1}{G} — Creature — Badger // Sorcery — Adventure 6/5
> When this creature enters, you gain 3 life. // Choose target creature. Mill four cards, then put a +1/+1 counter on that creature for each creature card milled this way.

---

### C151
**Shagrat, Loot Bearer** {2}{B}{R} — Legendary Creature — Orc Soldier 4/4
> Whenever Shagrat attacks, attach up to one target Equipment to it. Then amass Orcs X, where X is the number of Equipment attached to Shagrat. (Control of the Equipment doesn't change. To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

The engine says it looks for: `equipment`

**P151a** — for `equipment` the engine would bring:
**Runechanter's Pike** {2} — Artifact — Equipment
> Equipped creature has first strike and gets +X/+0, where X is the number of instant and sorcery cards in your graveyard.
> Equip {2}

**P151b** — for `equipment` the engine would bring:
**Pennon Blade** {3} — Artifact — Equipment
> Equipped creature gets +1/+1 for each creature you control.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

---

### C152
**Bilbo, Retired Burglar** {1}{U}{R} — Legendary Creature — Halfling Rogue 1/3
> When Bilbo enters or leaves the battlefield, the Ring tempts you.
> Whenever Bilbo deals combat damage to a player, create a Treasure token.

The engine says it looks for: `evasion-granting`, `ring`, `etb`

**P152a** — for `evasion-granting` the engine would bring:
**Trygon Prime** {2}{G}{U} — Creature — Tyranid 4/4
> Subterranean Assault — Whenever this creature attacks, put a +1/+1 counter on it and a +1/+1 counter on up to one other target attacking creature. That creature can't be blocked this turn.

**P152b** — for `evasion-granting` the engine would bring:
**Wings of Velis Vel** {1}{U} — Kindred Instant — Shapeshifter
> Changeling (This card is every creature type.)
> Until end of turn, target creature has base power and toughness 4/4, gains all creature types, and gains flying.

**P152c** — for `ring` the engine would bring:
**Glorious Gale** {1}{U} — Instant
> Counter target creature spell. If it was a legendary spell, the Ring tempts you.

**P152d** — for `ring` the engine would bring:
**Rohirrim Lancer** {R} — Creature — Human Knight 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature dies, the Ring tempts you.

---

### C153
**Gilder Bairn** {1}{G/U}{G/U} — Creature — Ouphe 1/3
> {2}{G/U}, {Q}: Double the number of each kind of counter on target permanent. ({Q} is the untap symbol.)

The engine says it looks for: `counters`, `tap-ability`

**P153a** — for `tap-ability` the engine would bring:
**Ethereal Usher** {5}{U} — Creature — Spirit 2/3
> {U}, {T}: Target creature can't be blocked this turn.
> Transmute {1}{U}{U} ({1}{U}{U}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

**P153b** — for `tap-ability` the engine would bring:
**Embodiment of Spring** {U} — Creature — Elemental 0/3
> {1}{G}, {T}, Sacrifice this creature: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P153c** — for `counters` the engine would bring:
**Jade Seedstones // Jadeheart Attendant** {3}{G} — Artifact // Artifact Creature — Golem
> When this artifact enters, distribute three +1/+1 counters among one, two, or three target creatures you control.
> Craft with creature {5}{G}{G} ({5}{G}{G}, Exile this artifact, Exile a creature you control or a creature card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this creature enters, you gain life equal to the mana value of the exiled card used to craft it.

**P153d** — for `counters` the engine would bring:
**Steel Dromedary** {3} — Artifact Creature — Camel 2/2
> This creature enters tapped with two +1/+1 counters on it.
> This creature doesn't untap during your untap step if it has a +1/+1 counter on it.
> At the beginning of combat on your turn, you may move a +1/+1 counter from this creature onto target creature.

---

### C154
**Daring Saboteur** {1}{U} — Creature — Human Pirate 2/1
> {2}{U}: This creature can't be blocked this turn.
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.

The engine says it looks for: `graveyard-ability`

**P154a** — for `graveyard-ability` the engine would bring:
**Plunder the Trollshaws** {1}{U} — Instant
> Draw a card. If this spell was cast from a graveyard, draw two cards instead.
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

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
**Edge of Autumn** {1}{G} — Sorcery
> If you control four or fewer lands, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Cycling—Sacrifice a land. (Sacrifice a land, Discard this card: Draw a card.)

**P155b** — for `spells` the engine would bring:
**Feral Incarnation** {8}{G} — Sorcery
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Create three 3/3 green Beast creature tokens.

---

### C156
**Combine Chrysalis** {G}{U} — Artifact
> Creature tokens you control have flying.
> {2}{G}{U}, {T}, Sacrifice a token: Create a 4/4 green Beast creature token. Activate only as a sorcery.

The engine says it looks for: `tokens`

**P156a** — for `tokens` the engine would bring:
**Skinwing** {4} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +2/+2 and has flying.
> Equip {6}

**P156b** — for `tokens` the engine would bring:
**Corpse Cobble** {U}{B} — Instant
> As an additional cost to cast this spell, sacrifice any number of creatures.
> Create an X/X blue and black Zombie creature token with menace, where X is the total power of the sacrificed creatures.
> Flashback {3}{U}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

---

### C157
**Grandmother Goby** {2}{U}{U} — Legendary Creature — Merfolk Wizard 2/2
> Whenever you cast a noncreature spell, counter that spell. Create a number of 1/1 blue Merfolk creature tokens equal to the amount of mana spent to cast that spell.

The engine says it looks for: `noncreature`

**P157a** — for `noncreature` the engine would bring:
**Goblin Firebomb** {1} — Artifact
> Flash
> {7}, {T}, Sacrifice this artifact: Destroy target permanent.

**P157b** — for `noncreature` the engine would bring:
**Voyage Home** {5}{W}{U} — Sorcery
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> You draw three cards and gain 3 life.

---

### C158
**Clay-Fired Bricks // Cosmium Kiln** {1}{W} — Artifact // Artifact
> When this artifact enters, search your library for a basic Plains card, reveal it, put it into your hand, then shuffle. You gain 2 life.
> Craft with artifact {5}{W}{W} ({5}{W}{W}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this artifact enters, create two 1/1 colorless Gnome artifact creature tokens.
> Creatures you control get +1/+1.

The engine says it looks for: `artifacts`, `graveyard`

**P158a** — for `artifacts` the engine would bring:
**Lantern of Revealing** {3} — Artifact
> {T}: Add one mana of any color.
> {4}, {T}: Look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped. If you don't put the card onto the battlefield, you may put it on the bottom of your library.

**P158b** — for `artifacts` the engine would bring:
**Filigree Crawler** {4} — Artifact Creature — Insect 2/2
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.

**P158c** — for `graveyard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P158d** — for `graveyard` the engine would bring:
**Giott, King of the Dwarves** {R}{W} — Legendary Creature — Dwarf Noble 1/1
> Double strike
> Whenever Giott or another Dwarf you control enters and whenever an Equipment you control enters, you may discard a card. If you do, draw a card.

---

### C159
**James, Wandering Dad // Follow Him** {2}{U} // {X}{U}{U} — Legendary Creature — Human Scientist // Instant — Adventure 2/4
> {T}: Add {C}{C}. Spend this mana only to activate abilities. // Investigate X times. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `activated-ability`, `mana-sink`

**P159a** — for `mana-sink` the engine would bring:
**Stature, Size Shifter** {U} — Legendary Creature — Human Hero 1/1
> Stature can't be blocked if her power is 1 or less.
> Power-up — {X}{U}{U}: Put X +1/+1 counters on Stature. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

**P159b** — for `mana-sink` the engine would bring:
**Marshals' Pathcruiser** {3} — Artifact — Vehicle 6/5
> When this Vehicle enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> Exhaust — {W}{U}{B}{R}{G}: This Vehicle becomes an artifact creature. Put two +1/+1 counters on it. (Activate each exhaust ability only once.)
> Crew 5

**P159c** — for `activated-ability` the engine would bring:
**Teferi's Honor Guard** {2}{W} — Creature — Human Knight 2/2
> Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
> {U}{U}: This creature phases out. (While it's phased out, it's treated as though it doesn't exist. It phases in before you untap during your next untap step.)

**P159d** — for `activated-ability` the engine would bring:
**Elvenking's Harper** {1}{U} — Creature — Elf Bard 2/2
> {4}{U}: Target creature can't be blocked this turn.

---

### C160
**Fecund Greenshell** {3}{G}{G} — Creature — Elemental Turtle 4/6
> Reach
> As long as you control ten or more lands, creatures you control get +2/+2.
> Whenever this creature or another creature you control with toughness greater than its power enters, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped. Otherwise, put it into your hand.

The engine says it looks for: `high-toughness`

**P160a** — for `high-toughness` the engine would bring:
**Jackalope Herd** {3}{G} — Creature — Rabbit Beast 4/5
> When you cast a spell, return this creature to its owner's hand.

**P160b** — for `high-toughness` the engine would bring:
**Naga Vitalist** {1}{G} — Creature — Snake Druid 1/2
> {T}: Add one mana of any type that a land you control could produce.

---

### C161
**Aesi, Tyrant of Gyre Strait** {4}{G}{U} — Legendary Creature — Serpent 5/5
> You may play an additional land on each of your turns.
> Landfall — Whenever a land you control enters, you may draw a card.

The engine says it looks for: `landfall`

**P161a** — for `landfall` the engine would bring:
**Knight of the Reliquary** {1}{G}{W} — Creature — Human Knight 2/2
> This creature gets +1/+1 for each land card in your graveyard.
> {T}, Sacrifice a Forest or Plains: Search your library for a land card, put it onto the battlefield, then shuffle.

**P161b** — for `landfall` the engine would bring:
**Kaslem's Stonetree // Kaslem's Strider** {2}{G} — Artifact // Artifact Creature — Golem
> When this artifact enters, look at the top six cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest on the bottom in a random order.
> Craft with Cave {5}{G} ({5}{G}, Exile this artifact, Exile a Cave you control or a Cave card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // 

---

### C162
**Spitebellows** {5}{R} — Creature — Elemental 6/1
> When this creature leaves the battlefield, it deals 6 damage to target creature.
> Evoke {1}{R}{R} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

The engine says it looks for: `sac-outlet`

**P162a** — for `sac-outlet` the engine would bring:
**Bogardan Dragonheart** {2}{R} — Creature — Human Shaman 2/2
> Sacrifice another creature: Until end of turn, this creature becomes a Dragon with base power and toughness 4/4, flying, and haste.

**P162b** — for `sac-outlet` the engine would bring:
**Magmaw** {3}{R}{R} — Creature — Elemental 4/4
> {1}, Sacrifice a nonland permanent: This creature deals 1 damage to any target.

---

### C163
**Sling-Gang Lieutenant** {3}{B} — Creature — Goblin 1/1
> When this creature enters, create two 1/1 red Goblin creature tokens.
> Sacrifice a Goblin: Target player loses 1 life and you gain 1 life.

The engine says it looks for: `sacrifice`, `tribe-goblin`

**P163a** — for `tribe-goblin` the engine would bring:
**Goblin Turncoat** {1}{B} — Creature — Goblin Mercenary 2/1
> Sacrifice a Goblin: Regenerate this creature.

**P163b** — for `tribe-goblin` the engine would bring:
**Magic Pot** {3} — Artifact Creature — Goblin Construct 1/4
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {2}, {T}: Exile target card from a graveyard.

**P163c** — for `sacrifice` the engine would bring:
**Basalt Golem** {5} — Artifact Creature — Golem 2/4
> This creature can't be blocked by artifact creatures.
> Whenever this creature becomes blocked by a creature, that creature's controller sacrifices it at end of combat. If the player does, they create a 0/2 colorless Wall artifact creature token with defender.

**P163d** — for `sacrifice` the engine would bring:
**Testament Bearer** {3}{B} — Creature — Phyrexian Warrior 4/1
> When this creature dies, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

---

### C164
**Pegasus Courser** {2}{W} — Creature — Pegasus 1/3
> Flying
> Whenever this creature attacks, another target attacking creature gains flying until end of turn.

The engine says it looks for: `saboteur`

**P164a** — for `saboteur` the engine would bring:
**Arcbound Slith** {2} — Artifact Creature — Slith 0/0
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P164b** — for `saboteur` the engine would bring:
**Treva, the Renewer** {3}{G}{W}{U} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Treva deals combat damage to a player, you may pay {2}{W}. If you do, choose a color, then you gain 1 life for each permanent of that color.

---

### C165
**Daredevil's Billy Club** {1}{R} — Artifact — Equipment
> When this Equipment enters, it deals 2 damage to any target and 1 damage to you.
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `saboteur`

**P165a** — for `saboteur` the engine would bring:
**Sunder Shaman** {R}{R}{G}{G} — Creature — Giant Shaman 5/5
> This creature can't be blocked by more than one creature.
> Whenever this creature deals combat damage to a player, destroy target artifact or enchantment that player controls.

**P165b** — for `saboteur` the engine would bring:
**Tzaangor Shaman** {2}{U}{R} — Creature — Mutant Shaman 3/3
> Flying
> Sorcerous Elixir — Whenever this creature deals combat damage to a player, copy the next instant or sorcery spell you cast this turn when you cast it. You may choose new targets for the copy.

---

### C166
**Springing Tiger** {3}{G} — Creature — Cat 3/3
> Threshold — This creature gets +2/+2 as long as there are seven or more cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`

**P166a** — for `graveyard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P166b** — for `graveyard` the engine would bring:
**Sultai Soothsayer** {2}{B}{G}{U} — Creature — Snake Shaman 2/5
> When this creature enters, look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.

**P166c** — for `mill` the engine would bring:
**Vessel of Nascency** {G} — Enchantment
> {1}{G}, Sacrifice this enchantment: Reveal the top four cards of your library. You may put an artifact, creature, enchantment, land, or planeswalker card from among them into your hand. Put the rest into your graveyard.

**P166d** — for `mill` the engine would bring:
**Colossal Badger // Dig Deep** {5}{G} // {1}{G} — Creature — Badger // Sorcery — Adventure 6/5
> When this creature enters, you gain 3 life. // Choose target creature. Mill four cards, then put a +1/+1 counter on that creature for each creature card milled this way.

---

### C167
**Seasoned Pyromancer** {1}{R}{R} — Creature — Human Shaman 2/2
> When this creature enters, discard two cards, then draw two cards. For each nonland card discarded this way, create a 1/1 red Elemental creature token.
> {3}{R}{R}, Exile this card from your graveyard: Create two 1/1 red Elemental creature tokens.

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P167a** — for `graveyard-ability` the engine would bring:
**Dark Intimations** {2}{U}{B}{R} — Sorcery
> Each opponent sacrifices a creature or planeswalker of their choice, then discards a card. You return a creature or planeswalker card from your graveyard to your hand, then draw a card.
> When you cast a Bolas planeswalker spell, exile this card from your graveyard. That planeswalker enters with an additional loyalty counter on it.

**P167b** — for `graveyard-ability` the engine would bring:
**Shambling Remains** {1}{B}{R} — Creature — Zombie Horror 4/3
> This creature can't block.
> Unearth {B}{R} ({B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P167c** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P167d** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

---

### C168
**Monoskelion** {2} — Artifact Creature — Construct 1/1
> This creature enters with a +1/+1 counter on it.
> {1}, Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

The engine says it looks for: `counters`, `proliferate`

**P168a** — for `counters` the engine would bring:
**Frillscare Mentor** {2}{R} — Creature — Human Warrior 3/2
> When this creature enters, put a menace counter on target non-Human creature you control. (It can't be blocked except by two or more creatures.)
> {2}{R}, {T}: Put a +1/+1 counter on each creature you control with menace.

**P168b** — for `counters` the engine would bring:
**Pirate Peddlers** {2}{B} — Creature — Human Pirate 2/2
> Deathtouch
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

**P168c** — for `proliferate` the engine would bring:
**Copper Longlegs** {1}{G} — Creature — Phyrexian Spider 1/3
> Reach
> {1}{G}, Sacrifice this creature: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P168d** — for `proliferate` the engine would bring:
**Planewide Celebration** {5}{G}{G} — Sorcery
> Choose four. You may choose the same mode more than once.
> • Create a 2/2 Citizen creature token that's all colors.
> • Return target permanent card from your graveyard to your hand.
> • Proliferate.
> • You gain 4 life.

---

### C169
**Bloodfire Enforcers** {3}{R} — Creature — Human Monk 5/2
> This creature has first strike and trample as long as an instant card and a sorcery card are in your graveyard.

The engine says it looks for: `spells`, `discard`, `mill`

**P169a** — for `mill` the engine would bring:
**Dogmeat, Ever Loyal** {R}{G}{W} — Legendary Creature — Dog 3/3
> When Dogmeat enters, mill five cards, then return an Aura or Equipment card from your graveyard to your hand.
> Whenever a creature you control that's enchanted or equipped attacks, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

**P169b** — for `mill` the engine would bring:
**Tetzin, Gnome Champion // The Golden-Gear Colossus** {U}{R}{W} — Legendary Artifact Creature — Gnome // Legendary Artifact Creature — Gnome 2/2
> Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand.
> Craft with six artifacts {4} ({4}, Exile this artifact, Exile the six from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance, trample
> Whenever The Golden-Gear Colossus enters or attacks, transform up to one other target double-faced artifact you control. Create two 1/1 colorless Gnome artifact creature tokens.

**P169c** — for `discard` the engine would bring:
**Peer Past the Veil** {2}{R}{G} — Instant
> Discard your hand. Then draw X cards, where X is the number of card types among cards in your graveyard.

**P169d** — for `discard` the engine would bring:
**Smuggler's Copter** {2} — Artifact — Vehicle 3/3
> Flying
> Whenever this Vehicle attacks or blocks, you may draw a card. If you do, discard a card.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C170
**La Forge, Thoughtful as Ever** {3}{U} — Legendary Creature — Human Artificer 2/4
> {T}: For each permanent you control that you've put a counter on this turn, create a 1/1 blue Faerie creature token with flying.

The engine says it looks for: `counters`, `proliferate`

**P170a** — for `proliferate` the engine would bring:
**Dreamtide Whale** {2}{U} — Creature — Whale 7/5
> Vanishing 2 (This creature enters with two time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
> Whenever a player casts their second spell each turn, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P170b** — for `proliferate` the engine would bring:
**Experimental Augury** {1}{U} — Instant
> Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P170c** — for `counters` the engine would bring:
**Teo, Spirited Glider** {3}{U} — Legendary Creature — Human Pilot Ally 1/4
> Flying
> Whenever one or more creatures you control with flying attack, draw a card, then discard a card. When you discard a nonland card this way, put a +1/+1 counter on target creature you control.

**P170d** — for `counters` the engine would bring:
**Mm'menon, Uthros Exile** {1}{U}{R} — Legendary Creature — Jellyfish Advisor 1/3
> Flying
> Whenever an artifact you control enters, put a +1/+1 counter on target creature.
