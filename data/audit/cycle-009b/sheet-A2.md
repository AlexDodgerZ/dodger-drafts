# Pairing audit cycle-009b, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-009b/A2.txt.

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

### C071
**Might Makes Right** {5}{R} — Enchantment
> At the beginning of combat on your turn, if you control each creature on the battlefield with the greatest power, gain control of target creature an opponent controls until end of turn. Untap that creature. It gains haste until end of turn. (It can attack and {T} this turn.)

The engine says it looks for: `sac-outlet`

**P071a** — for `sac-outlet` the engine would bring:
**Lyzolda, the Blood Witch** {1}{B}{R} — Legendary Creature — Human Cleric 3/1
> {2}, Sacrifice a creature: Lyzolda deals 2 damage to any target if the sacrificed creature was red. Draw a card if the sacrificed creature was black.

**P071b** — for `sac-outlet` the engine would bring:
**Broadside Bombardiers** {2}{R} — Creature — Goblin Pirate 2/2
> Menace, haste
> Boast — Sacrifice another creature or artifact: This creature deals damage equal to 2 plus the sacrificed permanent's mana value to any target. (Activate only if this creature attacked this turn and only once each turn.)

---

### C072
**Soul Separator** {3} — Artifact
> {5}, {T}, Sacrifice this artifact: Exile target creature card from your graveyard. Create a token that's a copy of that card, except it's 1/1, it's a Spirit in addition to its other types, and it has flying. Create a black Zombie creature token with power equal to that card's power and toughness equal to that card's toughness.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P072a** — for `discard` the engine would bring:
**Firefright Mage** {R} — Creature — Goblin Spellshaper 1/1
> {1}{R}, {T}, Discard a card: Target creature can't be blocked this turn except by artifact creatures and/or red creatures.

**P072b** — for `discard` the engine would bring:
**Contract Hero** {2}{R} — Creature — Human Mercenary Hero 2/3
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, this creature gets +2/+0 until end of turn.

**P072c** — for `mill` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

**P072d** — for `mill` the engine would bring:
**Forbidden Alchemy** {2}{U} — Instant
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C073
**Dream Strix** {2}{U} — Creature — Bird Illusion 3/2
> Flying
> When this creature becomes the target of a spell, sacrifice it.
> When this creature dies, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

The engine says it looks for: `sac-outlet`, `lessons`

**P073a** — for `lessons` the engine would bring:
**It'll Quench Ya!** {1}{U} — Instant — Lesson
> Counter target spell unless its controller pays {2}.

**P073b** — for `lessons` the engine would bring:
**Introduction to Prophecy** {3} — Sorcery — Lesson
> Scry 2, then draw a card.

**P073c** — for `sac-outlet` the engine would bring:
**Phyrexian Altar** {3} — Artifact
> Sacrifice a creature: Add one mana of any color.

**P073d** — for `sac-outlet` the engine would bring:
**The Ever-Changing 'Dane** {W}{U}{B} — Legendary Creature — Shapeshifter 3/3
> {1}, Sacrifice another creature: The Ever-Changing 'Dane becomes a copy of the sacrificed creature, except it has this ability.

---

### C074
**Proft, Consulting Detective** {1}{U} — Legendary Creature — Human Detective 2/2
> Whenever you scry or surveil, you may pay {2}. If you do, put a +1/+1 counter on Proft and draw a card. (Draw after you scry or surveil.)

The engine says it looks for: `scry`

**P074a** — for `scry` the engine would bring:
**Calculated Dismissal** {2}{U} — Instant
> Counter target spell unless its controller pays {3}.
> Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, scry 2. (To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P074b** — for `scry` the engine would bring:
**Stormwing Entity** {3}{U}{U} — Creature — Elemental 3/3
> This spell costs {2}{U} less to cast if you've cast an instant or sorcery spell this turn.
> Flying
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, scry 2.

---

### C075
**Elrond, Moon-Reader** {2}{U} — Legendary Creature — Elf Noble 3/3
> Whenever you activate an ability of a creature, draw a card. This ability triggers only once each turn.
> {5}{U}{U}: Exile up to two other target nonland permanents you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

The engine says it looks for: `activated-ability`, `etb`

**P075a** — for `etb` the engine would bring:
**Myr Custodian** {3} — Artifact Creature — Myr 2/3
> When this creature enters, scry 2. Then each opponent may scry 1. (To scry X, a player looks at the top X cards of their library, then puts any number of them on the bottom and the rest on top in any order.)

**P075b** — for `etb` the engine would bring:
**Aang, Swift Savior // Aang and La, Ocean's Fury** {1}{W}{U} — Legendary Creature — Human Avatar Ally // Legendary Creature — Avatar Spirit Ally 2/3
> Flash
> Flying
> When Aang enters, airbend up to one other target creature or spell. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
> Waterbend {8}: Transform Aang. // Reach, trample
> Whenever Aang and La attack, put a +1/+1 counter on each tapped creature you control.

**P075c** — for `activated-ability` the engine would bring:
**Minister of Inquiries** {U} — Creature — Vedalken Advisor 1/2
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Target player mills three cards.

**P075d** — for `activated-ability` the engine would bring:
**Coastal Wizard** {2}{U}{U} — Creature — Human Wizard 1/1
> {T}: Return this creature and another target creature to their owners' hands. Activate only during your turn, before attackers are declared.

---

### C076
**Bark of Doran** {1}{W} — Artifact — Equipment
> Equipped creature gets +0/+1.
> As long as equipped creature's toughness is greater than its power, it assigns combat damage equal to its toughness rather than its power.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `high-toughness`

**P076a** — for `high-toughness` the engine would bring:
**Safehold Duo** {3}{G/W} — Creature — Elf Warrior Shaman 2/4
> Whenever you cast a green spell, this creature gets +1/+1 until end of turn.
> Whenever you cast a white spell, this creature gains vigilance until end of turn.

**P076b** — for `high-toughness` the engine would bring:
**Inventive Wingsmith** {2}{W} — Creature — Dwarf Artificer 2/4
> At the beginning of your end step, if you haven't cast a spell from your hand this turn and this creature doesn't have a flying counter on it, put a flying counter on it.

---

### C077
**Colossal Rattlewurm** {2}{G}{G} — Creature — Wurm 6/5
> Colossal Rattlewurm has flash as long as you control a Desert.
> Trample
> {1}{G}, Exile this card from your graveyard: Search your library for a Desert card, put it onto the battlefield tapped, then shuffle.

The engine says it looks for: `discard`, `mill`, `has:desert`

**P077a** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P077b** — for `mill` the engine would bring:
**Eivor, Wolf-Kissed** {3}{R}{G}{W} — Legendary Creature — Human Assassin Warrior 7/6
> Trample, haste
> Whenever Eivor deals combat damage to a player, you mill that many cards. You may put a Saga card and/or a land card from among them onto the battlefield.

**P077c** — for `discard` the engine would bring:
**Emmessi Tome** {4} — Artifact — Book
> {5}, {T}: Draw two cards, then discard a card.

**P077d** — for `discard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

---

### C078
**Marvin, Murderous Mimic** {2} — Legendary Artifact Creature — Toy 2/2
> Marvin has all activated abilities of creatures you control that don't have the same name as this creature.

The engine says it looks for: `activated-ability`

**P078a** — for `activated-ability` the engine would bring:
**Slag Strider** {5}{R}{R} — Creature — Elemental 3/3
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> {1}, Sacrifice an artifact: This creature deals 1 damage to any target.

**P078b** — for `activated-ability` the engine would bring:
**Veteran Cathar** {1}{G} — Creature — Human Soldier 2/2
> {3}{W}: Target Human gains double strike until end of turn.

---

### C079
**Brawn** {3}{G} — Creature — Incarnation 3/3
> Trample
> As long as this card is in your graveyard and you control a Forest, creatures you control have trample.

The engine says it looks for: `discard`, `mill`

**P079a** — for `discard` the engine would bring:
**Borderland Explorer** {1}{G} — Creature — Elf Scout 3/1
> When this creature enters, each player may discard a card. Each player who discarded a card this way may search their library for a basic land card, reveal it, put it into their hand, then shuffle.

**P079b** — for `discard` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P079c** — for `mill` the engine would bring:
**Death's Oasis** {W}{B}{G} — Enchantment
> Whenever a nontoken creature you control dies, mill two cards. Then return a creature card with lesser mana value than the creature that died from your graveyard to your hand.
> {1}, Sacrifice this enchantment: You gain life equal to the greatest mana value among creatures you control.

**P079d** — for `mill` the engine would bring:
**World Shaper** {3}{G} — Creature — Merfolk Shaman 3/3
> Whenever this creature attacks, you may mill three cards.
> When this creature dies, return all land cards from your graveyard to the battlefield tapped.

---

### C080
**Rimefeather Owl** {5}{U}{U} — Snow Creature — Bird */*
> Flying
> Rimefeather Owl's power and toughness are each equal to the number of snow permanents on the battlefield.
> {1}{S}: Put an ice counter on target permanent.
> Permanents with ice counters on them are snow.

The engine says it looks for: `snow`, `has:land+snow`, `has:permanent+snow`

**P080a** — for `has:permanent+snow` the engine would bring:
**Coldsteel Heart** {2} — Snow Artifact
> This artifact enters tapped.
> As this artifact enters, choose a color.
> {T}: Add one mana of the chosen color.

**P080b** — for `has:permanent+snow` the engine would bring:
**Phyrexian Ironfoot** {3} — Snow Artifact Creature — Phyrexian Construct 3/4
> This creature doesn't untap during your untap step.
> {1}{S}: Untap this creature. ({S} can be paid with one mana from a snow source.)

**P080c** — for `snow` the engine would bring:
**Narfi, Betrayer King** {3}{U}{B} — Legendary Snow Creature — Zombie Wizard 4/3
> Other snow and Zombie creatures you control get +1/+1.
> {S}{S}{S}: Return this card from your graveyard to the battlefield tapped. ({S} can be paid with one mana from a snow source.)

**P080d** — for `snow` the engine would bring:
**Pilfering Hawk** {1}{U} — Snow Creature — Bird 1/2
> Flying
> {S}, {T}: Draw a card, then discard a card. ({S} can be paid with one mana from a snow source.)

---

### C081
**Hanna, Ship's Navigator** {1}{W}{U} — Legendary Creature — Human Artificer 1/2
> {1}{W}{U}, {T}: Return target artifact or enchantment card from your graveyard to your hand.

The engine says it looks for: `artifacts`, `enchantments`

**P081a** — for `enchantments` the engine would bring:
**Revoke Privileges** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack, block, or crew Vehicles.

**P081b** — for `enchantments` the engine would bring:
**Invasion of Tolvada // The Broken Sky** {3}{W}{B} — Battle — Siege // Enchantment
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, return target nonbattle permanent card from your graveyard to the battlefield. // Creature tokens you control get +1/+0 and have lifelink.
> At the beginning of your end step, create a 1/1 white and black Spirit creature token with flying.

**P081c** — for `artifacts` the engine would bring:
**Cryptex** {2} — Artifact
> {T}, Collect evidence 3: Add one mana of any color. Put an unlock counter on this artifact. (To collect evidence 3, exile cards with total mana value 3 or greater from your graveyard.)
> Sacrifice this artifact: Surveil 3, then draw three cards. Activate only if this artifact has five or more unlock counters on it.

**P081d** — for `artifacts` the engine would bring:
**Paradise Plume** {4} — Artifact
> As this artifact enters, choose a color.
> Whenever a player casts a spell of the chosen color, you may gain 1 life.
> {T}: Add one mana of the chosen color.

---

### C082
**Horses of the Bruinen** {3}{U}{U} — Sorcery
> Return up to two target creatures to their owners' hands. Scry 1. The Ring tempts you.

The engine says it looks for: `ring`

**P082a** — for `ring` the engine would bring:
**Elrond, Lord of Rivendell** {2}{U} — Legendary Creature — Elf Noble 3/2
> Whenever Elrond or another creature you control enters, scry 1. If this is the second time this ability has resolved this turn, the Ring tempts you.

**P082b** — for `ring` the engine would bring:
**In the Darkness Bind Them** {2}{U}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III — Create a 3/3 black Wraith creature token with menace. The Ring tempts you.
> IV — For each opponent, gain control of up to one target creature that player controls until end of turn. Untap those creatures. They gain haste until end of turn. The Ring tempts you.

---

### C083
**Tunnel Tipster** {1}{G} — Creature — Mole Scout 1/1
> At the beginning of your end step, if a face-down creature entered the battlefield under your control this turn, put a +1/+1 counter on this creature.
> {T}: Add {G}.

The engine says it looks for: `morph`

**P083a** — for `morph` the engine would bring:
**Pine Walker** {3}{G}{G} — Creature — Elemental 5/5
> Morph {4}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> Whenever this creature or another creature you control is turned face up, untap that creature.

**P083b** — for `morph` the engine would bring:
**Experimental Lab // Staff Room** {3}{G} // {2}{G} — Enchantment — Room // Enchantment — Room
> When you unlock this door, manifest dread, then put two +1/+1 counters and a trample counter on that creature.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever a creature you control deals combat damage to a player, turn that creature face up or put a +1/+1 counter on it.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

---

### C084
**Spinal Centipede** {2}{B} — Creature — Insect 3/2
> When this creature dies, put a +1/+1 counter on target creature you control.

The engine says it looks for: `counters`, `sac-outlet`

**P084a** — for `sac-outlet` the engine would bring:
**Hidden Stockpile** {W}{B} — Enchantment
> Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
> {1}, Sacrifice a creature: Scry 1.

**P084b** — for `sac-outlet` the engine would bring:
**Sanguine Spy** {2}{B} — Creature — Vampire Rogue 2/3
> Menace, lifelink
> {1}, Sacrifice another creature: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
> At the beginning of your end step, if there are five or more mana values among cards in your graveyard, you may pay 2 life. If you do, draw a card.

**P084c** — for `counters` the engine would bring:
**Rhizome Lurcher** {2}{B}{G} — Creature — Fungus Zombie 2/2
> Undergrowth — This creature enters with a number of +1/+1 counters on it equal to the number of creature cards in your graveyard.

**P084d** — for `counters` the engine would bring:
**Adorned Crocodile** {4}{B} — Creature — Crocodile 5/3
> When this creature dies, create a 2/2 black Zombie Druid creature token.
> Renew — {B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

---

### C085
**Alpharael, Stonechosen** {3}{B}{B} — Legendary Creature — Human Cleric 3/3
> Ward—Discard a card at random.
> Void — Whenever Alpharael attacks, if a nonland permanent left the battlefield this turn or a spell was warped this turn, defending player loses half their life, rounded up.

The engine says it looks for: `sacrifice`, `interaction`

**P085a** — for `interaction` the engine would bring:
**Invasion of Fiora // Marchesa, Resolute Monarch** {4}{B}{B} — Battle — Siege // Legendary Creature — Human Noble
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, choose one or both —
> • Destroy all legendary creatures.
> • Destroy all nonlegendary creatures. // Menace, deathtouch
> Whenever Marchesa attacks, remove all counters from up to one target permanent.
> At the beginning of your upkeep, if you haven't been dealt combat damage since your last turn, you draw a card and you lose 1 life.

**P085b** — for `interaction` the engine would bring:
**Zombie Boa** {4}{B} — Creature — Zombie Snake 3/3
> {1}{B}: Choose a color. Whenever this creature becomes blocked by a creature of that color this turn, destroy that creature. Activate only as a sorcery.

**P085c** — for `sacrifice` the engine would bring:
**Enduring Tenacity** {2}{B}{B} — Enchantment Creature — Snake Glimmer 4/3
> Whenever you gain life, target opponent loses that much life.
> When Enduring Tenacity dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

**P085d** — for `sacrifice` the engine would bring:
**Breeding Pit** {3}{B} — Enchantment
> At the beginning of your upkeep, sacrifice this enchantment unless you pay {B}{B}.
> At the beginning of your end step, create a 0/1 black Thrull creature token.

---

### C086
**Willowdusk, Essence Seer** {1}{B}{G} — Legendary Creature — Dryad Druid 3/3
> {1}, {T}: Choose another target creature. Put a number of +1/+1 counters on it equal to the amount of life you gained this turn or the amount of life you lost this turn, whichever is greater. Activate only as a sorcery.

The engine says it looks for: `lifegain`

**P086a** — for `lifegain` the engine would bring:
**Bloodhunter Bat** {3}{B} — Creature — Bat 2/2
> Flying
> When this creature enters, target player loses 2 life and you gain 2 life.

**P086b** — for `lifegain` the engine would bring:
**Circuit Mender** {3} — Artifact Creature — Insect 2/3
> When this creature enters, you gain 2 life.
> When this creature leaves the battlefield, draw a card.

---

### C087
**Farmstead Gleaner** {3} — Artifact Creature — Scarecrow 2/2
> This creature doesn't untap during your untap step.
> {2}, {Q}: Put a +1/+1 counter on this creature. ({Q} is the untap symbol.)

The engine says it looks for: `tap-ability`

**P087a** — for `tap-ability` the engine would bring:
**Sacellum Archers** {2}{G} — Creature — Elf Archer 2/3
> {R}{W}, {T}: This creature deals 2 damage to target attacking or blocking creature.

**P087b** — for `tap-ability` the engine would bring:
**Lightning-Rig Crew** {2}{R} — Creature — Goblin Pirate 0/5
> {T}: This creature deals 1 damage to each opponent.
> Whenever you cast a Pirate spell, untap this creature.

---

### C088
**Dawnhart Geist** {1}{W} — Creature — Spirit Warlock 1/3
> Whenever you cast an enchantment spell, you gain 2 life.

The engine says it looks for: `enchantments`

**P088a** — for `enchantments` the engine would bring:
**Team Avatar** {2}{W} — Enchantment
> Whenever a creature you control attacks alone, it gets +X/+X until end of turn, where X is the number of creatures you control.
> {2}{W}, Discard this card: It deals damage equal to the number of creatures you control to target creature.

**P088b** — for `enchantments` the engine would bring:
**Nyxborn Shieldmate** {W} — Enchantment Creature — Human Soldier 1/2
> Bestow {2}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Enchanted creature gets +1/+2.

---

### C089
**Fiery Conclusion** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Fiery Conclusion deals 5 damage to target creature.

The engine says it looks for: `death-trigger`, `tokens`

**P089a** — for `tokens` the engine would bring:
**Sami, Ship's Engineer** {2}{R}{W} — Legendary Creature — Human Artificer 2/4
> At the beginning of your end step, if you control two or more tapped creatures, create a tapped 2/2 colorless Robot artifact creature token.

**P089b** — for `tokens` the engine would bring:
**Stone Idol Generator** {5} — Artifact
> Whenever a creature you control attacks, you get {E} (an energy counter).
> {T}, Pay six {E}: Create a 6/12 colorless Construct artifact creature token with trample. Activate only as a sorcery.

**P089c** — for `death-trigger` the engine would bring:
**Filigree Familiar** {3} — Artifact Creature — Fox 2/2
> When this creature enters, you gain 2 life.
> When this creature dies, draw a card.

**P089d** — for `death-trigger` the engine would bring:
**Gerrard, Weatherlight Hero** {2}{R}{W} — Legendary Creature — Human Soldier 3/3
> First strike
> When Gerrard dies, exile it and return to the battlefield all artifact and creature cards in your graveyard that were put there from the battlefield this turn.

---

### C090
**Incisor Glider** {1}{W} — Artifact Creature — Phyrexian Construct 1/3
> Flying
> Corrupted — Whenever this creature attacks, if an opponent has three or more poison counters, creatures you control get +1/+1 until end of turn.

The engine says it looks for: `poison`

**P090a** — for `poison` the engine would bring:
**Virulent Silencer** {3} — Artifact Creature — Robot Assassin 2/3
> Whenever a nontoken artifact creature you control deals combat damage to a player, that player gets two poison counters. (A player with ten or more poison counters loses the game.)

**P090b** — for `poison` the engine would bring:
**Charge of the Mites** {2}{W} — Instant
> Choose one —
> • Charge of the Mites deals damage equal to the number of creatures you control to target creature or planeswalker.
> • Create two 1/1 colorless Phyrexian Mite artifact creature tokens with toxic 1 and "This token can't block." (Players dealt combat damage by them also get a poison counter.)

---

### C091
**Fury Charm** {1}{R} — Instant
> Choose one —
> • Destroy target artifact.
> • Target creature gets +1/+1 and gains trample until end of turn.
> • Remove two time counters from target permanent or suspended card.

The engine says it looks for: `time-counters`

**P091a** — for `time-counters` the engine would bring:
**Plunder** {4}{R} — Sorcery
> Destroy target artifact or land.
> Suspend 4—{1}{R} (Rather than cast this card from your hand, you may pay {1}{R} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

**P091b** — for `time-counters` the engine would bring:
**Lavacore Elemental** {2}{R} — Creature — Elemental 5/3
> Vanishing 1 (This creature enters with a time counter on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
> Whenever a creature you control deals combat damage to a player, put a time counter on this creature.

---

### C092
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P092a** — for `mill` the engine would bring:
**Deadbridge Chant** {4}{B}{G} — Enchantment
> When this enchantment enters, mill ten cards.
> At the beginning of your upkeep, choose a card at random in your graveyard. If it's a creature card, put it onto the battlefield. Otherwise, put it into your hand.

**P092b** — for `mill` the engine would bring:
**Renegade Reaper** {2}{B} — Creature — Angel Berserker 2/3
> Flying
> When this creature enters, mill four cards. If at least one Angel card is milled this way, you gain 4 life. (To mill a card, put the top card of your library into your graveyard.)

**P092c** — for `discard` the engine would bring:
**Rix Maadi Reveler** {1}{R} — Creature — Human Shaman 2/2
> Spectacle {2}{B}{R} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
> When this creature enters, discard a card, then draw a card. If this creature's spectacle cost was paid, instead discard your hand, then draw three cards.

**P092d** — for `discard` the engine would bring:
**Moonstone Eulogist** {3}{B}{B} — Creature — Bat Warlock 4/4
> Flying
> Whenever a creature an opponent controls dies, you create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice an artifact, put a +1/+1 counter on this creature and you gain 1 life.

---

### C093
**Kor Entanglers** {4}{W} — Creature — Kor Soldier Ally 3/4
> Rally — Whenever this creature or another Ally you control enters, tap target creature an opponent controls.

The engine says it looks for: `tribe-ally`

**P093a** — for `tribe-ally` the engine would bring:
**Changeling Sentinel** {3}{W} — Creature — Shapeshifter 3/2
> Changeling (This card is every creature type.)
> Vigilance

**P093b** — for `tribe-ally` the engine would bring:
**The Duke, Rebel Sentry** {W} — Legendary Creature — Human Rebel Ally 0/1
> The Duke enters with a +1/+1 counter on him.
> {T}, Remove a counter from The Duke: Put a +1/+1 counter on another target creature you control. It gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

---

### C094
**Dr. Madison Li** {U}{R}{W} — Legendary Creature — Human Scientist 2/3
> Whenever you cast an artifact spell, you get {E} (an energy counter).
> {T}, Pay {E}: Target creature gets +1/+0 and gains trample and haste until end of turn.
> {T}, Pay {E}{E}{E}: Draw a card.
> {T}, Pay {E}{E}{E}{E}{E}: Return target artifact card from your graveyard to the battlefield tapped.

The engine says it looks for: `artifacts`, `graveyard`, `energy`

**P094a** — for `artifacts` the engine would bring:
**Arcanist's Owl** {W/U}{W/U}{W/U}{W/U} — Artifact Creature — Bird 3/3
> Flying
> When this creature enters, look at the top four cards of your library. You may reveal an artifact or enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P094b** — for `artifacts` the engine would bring:
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

**P094c** — for `graveyard` the engine would bring:
**Spellgyre** {2}{U}{U} — Instant
> Choose one —
> • Counter target spell.
> • Surveil 2, then draw two cards. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P094d** — for `graveyard` the engine would bring:
**Emmessi Tome** {4} — Artifact — Book
> {5}, {T}: Draw two cards, then discard a card.

---

### C095
**Beluna Grandsquall // Seek Thrills** {G}{U}{R} // {2}{G}{U}{R} — Legendary Creature — Giant Noble // Instant — Adventure 4/4
> Trample
> Permanent spells you cast that have an Adventure cost {1} less to cast. // Mill seven cards. Then put all cards that have an Adventure from among the milled cards into your hand.

The engine says it looks for: `adventure`

**P095a** — for `adventure` the engine would bring:
**Stormkeld Vanguard // Bear Down** {4}{G}{G} // {1}{G} — Creature — Giant Warrior // Sorcery — Adventure 6/7
> This creature can't be blocked by creatures with power 2 or less. // Destroy target artifact or enchantment. (Then exile this card. You may cast the creature later from exile.)

**P095b** — for `adventure` the engine would bring:
**Picklock Prankster // Free the Fae** {1}{U} // {1}{U} — Creature — Faerie Rogue // Instant — Adventure 1/3
> Flying, vigilance // Mill four cards. Then put an instant, sorcery, or Faerie card from among the milled cards into your hand.

---

### C096
**Vindictive Flamestoker** {R} — Creature — Phyrexian Wizard 1/2
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> {6}{R}, Sacrifice this creature: Discard your hand, then draw four cards. This ability costs {1} less to activate for each oil counter on this creature.

The engine says it looks for: `noncreature`, `graveyard-ability`

**P096a** — for `graveyard-ability` the engine would bring:
**Wild Ride** {R} — Sorcery
> Target creature gets +3/+0 and gains haste until end of turn.
> Harmonize {4}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

**P096b** — for `graveyard-ability` the engine would bring:
**Fires of Undeath** {2}{R} — Instant
> Fires of Undeath deals 2 damage to any target.
> Flashback {5}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P096c** — for `noncreature` the engine would bring:
**Grinning Totem** {4} — Artifact
> {2}, {T}, Sacrifice this artifact: Search target opponent's library for a card and exile it. Then that player shuffles. Until the beginning of your next upkeep, you may play that card. At the beginning of your next upkeep, if you haven't played it, put it into its owner's graveyard.

**P096d** — for `noncreature` the engine would bring:
**Sorcerer Class** {U}{R} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, draw two cards, then discard two cards.
> {U}{R}: Level 2
> Creatures you control have "{T}: Add {U} or {R}. Spend this mana only to cast an instant or sorcery spell or to gain a Class level."
> {3}{U}{R}: Level 3
> Whenever you cast an instant or sorcery spell, that spell deals damage to each opponent equal to the number of instant and sorcery spells you've cast this turn.

---

### C097
**Shuttle Ace** {4}{W} — Creature — Kelpien Pilot 4/4
> During your turn, this creature has flying.
> Whenever this creature becomes tapped, you gain 2 life.

The engine says it looks for: `vehicles`, `tap-ability`

**P097a** — for `vehicles` the engine would bring:
**Spotcycle Scouter** {1}{W} — Artifact — Vehicle 3/2
> When this Vehicle enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P097b** — for `vehicles` the engine would bring:
**Demolition Stomper** {6} — Artifact — Vehicle 10/7
> This Vehicle can't be blocked by creatures with power 2 or less.
> Crew 5 (Tap any number of creatures you control with total power 5 or more: This Vehicle becomes an artifact creature until end of turn.)

**P097c** — for `tap-ability` the engine would bring:
**Kor Line-Slinger** {1}{W} — Creature — Kor Scout 0/1
> {T}: Tap target creature with power 3 or less.

**P097d** — for `tap-ability` the engine would bring:
**Cybernetic Specialist** {2} — Artifact Creature — Human Scientist 2/1
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {1}, {T}: Put target card from your graveyard on the bottom of your library.

---

### C098
**Ruthless Technomancer** {3}{B} — Creature — Human Wizard 2/4
> When this creature enters, you may sacrifice another creature you control. If you do, create a number of Treasure tokens equal to that creature's power.
> {2}{B}, Sacrifice X artifacts: Return target creature card with power X or less from your graveyard to the battlefield. X can't be 0.

The engine says it looks for: `artifacts`, `sacrifice`, `mill`

**P098a** — for `artifacts` the engine would bring:
**Frogmite** {4} — Artifact Creature — Frog 2/2
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)

**P098b** — for `artifacts` the engine would bring:
**Henchbots** {4} — Artifact Creature — Robot 2/3
> When this creature enters, exile target tapped creature an opponent controls until this creature leaves the battlefield.

**P098c** — for `sacrifice` the engine would bring:
**Bastion of Remembrance** {2}{B} — Enchantment
> When this enchantment enters, create a 1/1 white Human Soldier creature token.
> Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

**P098d** — for `sacrifice` the engine would bring:
**Grixis Slavedriver** {5}{B} — Creature — Zombie Giant 4/4
> When this creature leaves the battlefield, create a 2/2 black Zombie creature token.
> Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C099
**Grixis Slavedriver** {5}{B} — Creature — Zombie Giant 4/4
> When this creature leaves the battlefield, create a 2/2 black Zombie creature token.
> Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `sac-outlet`, `discard`, `mill`

**P099a** — for `discard` the engine would bring:
**Restless Dreams** {B} — Sorcery
> As an additional cost to cast this spell, discard X cards.
> Return X target creature cards from your graveyard to your hand.

**P099b** — for `discard` the engine would bring:
**Molten-Tail Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {4}, Exile a creature card from your graveyard: This creature deals 4 damage to any target.
> {2}: Regenerate this creature.

**P099c** — for `sac-outlet` the engine would bring:
**Faunsbane Troll** {2}{B}{G} — Creature — Troll 4/4
> When this creature enters, create a Monster Role token attached to it. (Enchanted creature gets +1/+1 and has trample.)
> {1}, Sacrifice an Aura attached to this creature: This creature fights target creature you don't control. If that creature would die this turn, exile it instead. Activate only as a sorcery.

**P099d** — for `sac-outlet` the engine would bring:
**Gutless Ghoul** {2}{B} — Snow Creature — Zombie 2/2
> {1}, Sacrifice a creature: You gain 2 life.

---

### C100
**Volcanic Vision** {5}{R}{R} — Sorcery
> Return target instant or sorcery card from your graveyard to your hand. Volcanic Vision deals damage equal to that card's mana value to each creature your opponents control. Exile Volcanic Vision.

The engine says it looks for: `spells`

**P100a** — for `spells` the engine would bring:
**About Face** {R} — Instant
> Switch target creature's power and toughness until end of turn.

**P100b** — for `spells` the engine would bring:
**Run for Your Life** {U}{R} — Instant
> One or two target creatures each gain haste until end of turn. They can't be blocked this turn except by creatures with haste.
> Escape—{2}{U}{R}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

---

### C101
**All Will Be One** {3}{R}{R} — Enchantment
> Whenever you put one or more counters on a permanent or player, this enchantment deals that much damage to target opponent, creature an opponent controls, or planeswalker an opponent controls.

The engine says it looks for: `counters`, `enchantments`, `proliferate`, `poison`

**P101a** — for `enchantments` the engine would bring:
**Summon: G.F. Ifrit** {2}{R} — Enchantment Creature — Saga Demon 3/2
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II — You may discard a card. If you do, draw a card.
> III, IV — Add {R}.

**P101b** — for `enchantments` the engine would bring:
**Fire Nation's Conquest** {2}{R} — Enchantment
> Creatures you control get +1/+0.

**P101c** — for `counters` the engine would bring:
**Markov Blademaster** {1}{R}{R} — Creature — Vampire Warrior 1/1
> Double strike (This creature deals both first-strike and regular combat damage.)
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

**P101d** — for `counters` the engine would bring:
**Nivmagus Elemental** {U/R} — Creature — Elemental 1/2
> Exile an instant or sorcery spell you control: Put two +1/+1 counters on this creature. (That spell won't resolve.)

---

### C102
**Persistent Marshstalker** {1}{B} — Creature — Rat Berserker 3/1
> This creature gets +1/+0 for each other Rat you control.
> Threshold — Whenever you attack with one or more Rats, if there are seven or more cards in your graveyard, you may pay {2}{B}. If you do, return this card from your graveyard to the battlefield tapped and attacking.

The engine says it looks for: `graveyard`, `tribe-rat`, `discard`, `mill`

**P102a** — for `mill` the engine would bring:
**Liliana the Repentant** {1}{B} — Legendary Creature — Human Warlock 2/2
> Whenever another creature or planeswalker you control enters, mill two cards.
> Exhaust — {5}{B}: Return target creature or planeswalker card from your graveyard to the battlefield. Put a +1/+1 counter on Liliana. Activate only as a sorcery. (Activate each exhaust ability only once.)

**P102b** — for `mill` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

**P102c** — for `tribe-rat` the engine would bring:
**Chittering Rats** {1}{B}{B} — Creature — Rat 2/2
> When this creature enters, target opponent puts a card from their hand on top of their library.

**P102d** — for `tribe-rat` the engine would bring:
**Ghostly Changeling** {2}{B} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> {1}{B}: This creature gets +1/+1 until end of turn.

---

### C103
**Living Lore** {3}{U} — Creature — Avatar */*
> As this creature enters, exile an instant or sorcery card from your graveyard.
> Living Lore's power and toughness are each equal to the exiled card's mana value.
> Whenever this creature deals combat damage, you may sacrifice it. If you do, you may cast the exiled card without paying its mana cost.

The engine says it looks for: `spells`, `mill`, `discard`

**P103a** — for `discard` the engine would bring:
**Vohar, Vodalian Desecrator** {U}{B} — Legendary Creature — Phyrexian Merfolk Wizard 1/2
> {T}: Draw a card, then discard a card. If you discarded an instant or sorcery card this way, each opponent loses 1 life and you gain 1 life.
> {2}, Sacrifice Vohar: You may cast target instant or sorcery card from your graveyard this turn. If that spell would be put into your graveyard, exile it instead. Activate only as a sorcery.

**P103b** — for `discard` the engine would bring:
**Bag of Holding** {1} — Artifact
> Whenever you discard a card, exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {4}, {T}, Sacrifice this artifact: Return all cards exiled with this artifact to their owner's hand.

**P103c** — for `mill` the engine would bring:
**Pelargir Survivor** {1}{U} — Creature — Human Peasant 1/3
> {T}: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell.
> {5}{U}, {T}: Target player mills three cards. (They put the top three cards of their library into their graveyard.)

**P103d** — for `mill` the engine would bring:
**Wall of Lost Thoughts** {1}{U} — Creature — Wall 0/4
> Defender (This creature can't attack.)
> When this creature enters, target player mills four cards. (They put the top four cards of their library into their graveyard.)

---

### C104
**Mind Over Matter** {2}{U}{U}{U}{U} — Enchantment
> Discard a card: You may tap or untap target artifact, creature, or land.

The engine says it looks for: `graveyard-ability`, `tap-ability`

**P104a** — for `graveyard-ability` the engine would bring:
**Council's Deliberation** {1}{U} — Instant
> Draw a card.
> Whenever you scry, if you control an Island, you may exile this card from your graveyard. If you do, draw a card.

**P104b** — for `graveyard-ability` the engine would bring:
**Mammoth Bellow** {2}{G}{U}{R} — Sorcery
> Create a 5/5 green Elephant creature token.
> Harmonize {5}{G}{U}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

**P104c** — for `tap-ability` the engine would bring:
**Myr Galvanizer** {3} — Artifact Creature — Myr 2/2
> Other Myr creatures you control get +1/+1.
> {1}, {T}: Untap each other Myr you control.

**P104d** — for `tap-ability` the engine would bring:
**Nimbleclaw Adept** {3}{U} — Creature — Dragon Wizard 2/3
> Bigby's Hand — {T}: Untap two other target permanents. Activate only as a sorcery and only once each turn.

---

### C105
**Blinding Drone** {1}{U} — Creature — Eldrazi Drone 1/3
> Devoid (This card has no color.)
> {C}, {T}: Tap target creature. ({C} represents colorless mana.)

The engine says it looks for: `colorless-mana`

**P105a** — for `colorless-mana` the engine would bring:
**Isolinear Processor** {2} — Artifact
> {T}: Add {C}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source.
> {2}, {T}: Draw a card, then discard a card.

**P105b** — for `colorless-mana` the engine would bring:
**Mana Sculpt** {1}{U}{U} — Instant
> Counter target spell. If you control a Wizard, add an amount of {C} equal to the amount of mana spent to cast that spell at the beginning of your next main phase.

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

**P106a** — for `graveyard-ability` the engine would bring:
**Command the Stage** {2}{R} — Sorcery
> Create a 2/2 colorless Wizard Soldier creature token named Cadet, then put a +1/+1 counter on each other Wizard token you control.
> At the beginning of each upkeep, if an opponent was dealt noncombat damage last turn, return this card from your graveyard to your hand.

**P106b** — for `graveyard-ability` the engine would bring:
**Gilded Assault Cart** {1}{R}{R} — Artifact — Vehicle 5/1
> Trample
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)
> Sacrifice two Treasures: Return this card from your graveyard to your hand.

**P106c** — for `discard` the engine would bring:
**Sparkspitter** {2}{R} — Creature — Elemental Spellshaper 1/3
> {R}, {T}, Discard a card: Create a 3/1 red Elemental creature token named Spark Elemental. It has trample, haste, and "At the beginning of the end step, sacrifice this token."

**P106d** — for `discard` the engine would bring:
**Jack of Hearts, Volatile Hero** {1}{R}{R} — Legendary Creature — Alien Human Hero 2/2
> Flying, haste
> When Jack of Hearts dies, he deals damage equal to his power to each creature.
> Power-up — {4}{R}{R}: Discard your hand, then draw three cards. Put two +1/+1 counters on Jack of Hearts. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

---

### C107
**Strength of the Harvest // Haven of the Harvest** {2}{G/W} — Enchantment — Aura // Land
> Enchant creature
> Enchanted creature gets +1/+1 for each creature and/or enchantment you control. // This land enters tapped.
> {T}: Add {G} or {W}.

The engine says it looks for: `enchantments`

**P107a** — for `enchantments` the engine would bring:
**Way of the Wildspeaker** {4}{G} — Legendary Enchantment
> When Way of the Wildspeaker enters, empower Jace 7. (Put seven loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Planeswalkers you control have "[−4]: Create a 4/4 green Beast creature token with trample."

**P107b** — for `enchantments` the engine would bring:
**Drogskol Infantry // Drogskol Armaments** {1}{W} — Creature — Spirit Soldier // Enchantment — Aura 2/2
> Disturb {3}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature gets +2/+2.
> If Drogskol Armaments would be put into a graveyard from anywhere, exile it instead.

---

### C108
**Nick Fury, Agent of S.H.I.E.L.D.** {W} — Legendary Creature — Human Spy Hero 2/1
> Power-up — {W}{U}{B}{R}{G}: Put two +1/+1 counters on Nick Fury, then look at the top seven cards of your library. You may put a Hero, Equipment, or Vehicle card from among them onto the battlefield. If it's a double-faced card, you may transform it. Put the rest on the bottom of your library in a random order. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

The engine says it looks for: `equipment`, `vehicles`

**P108a** — for `vehicles` the engine would bring:
**Untethered Express** {4} — Artifact — Vehicle 4/4
> Trample
> Whenever this Vehicle attacks, put a +1/+1 counter on it.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P108b** — for `vehicles` the engine would bring:
**Colossal Plow** {2} — Artifact — Vehicle 6/3
> Whenever this Vehicle attacks, add {W}{W}{W} and you gain 3 life. Until end of turn, you don't lose this mana as steps and phases end.
> Crew 6 (Tap any number of creatures you control with total power 6 or more: This Vehicle becomes an artifact creature until end of turn.)

**P108c** — for `equipment` the engine would bring:
**Warlord's Axe** {3} — Artifact — Equipment
> Equipped creature gets +3/+1.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P108d** — for `equipment` the engine would bring:
**Helm of Kaldra** {3} — Legendary Artifact — Equipment
> Equipped creature has first strike, trample, and haste.
> {1}: If you control Equipment named Helm of Kaldra, Sword of Kaldra, and Shield of Kaldra, create Kaldra, a legendary 4/4 colorless Avatar creature token. Attach those Equipment to it.
> Equip {2}

---

### C109
**Involuntary Employment** {3}{R} — Sorcery
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `sac-outlet`

**P109a** — for `sac-outlet` the engine would bring:
**Magmaw** {3}{R}{R} — Creature — Elemental 4/4
> {1}, Sacrifice a nonland permanent: This creature deals 1 damage to any target.

**P109b** — for `sac-outlet` the engine would bring:
**Weaponize the Monsters** {R} — Enchantment
> {2}, Sacrifice a creature: This enchantment deals 2 damage to any target.

---

### C110
**Bazaar Trademage** {2}{U} — Creature — Human Wizard 3/4
> Flying
> When this creature enters, draw two cards, then discard three cards.

The engine says it looks for: `reanimation`, `graveyard-ability`

**P110a** — for `reanimation` the engine would bring:
**Admiral Brass, Unsinkable** {2}{U}{B}{R} — Legendary Creature — Human Pirate 3/3
> When Admiral Brass enters, mill four cards.
> At the beginning of combat on your turn, you may return target Pirate creature card from your graveyard to the battlefield with a finality counter on it. It has base power and toughness 4/4. It gains haste until end of turn. (If a creature with a finality counter on it would die, exile it instead.)

**P110b** — for `reanimation` the engine would bring:
**Kheru Lich Lord** {3}{B}{G}{U} — Creature — Zombie Wizard 4/4
> At the beginning of your upkeep, you may pay {2}{B}. If you do, return a creature card at random from your graveyard to the battlefield. It gains flying, trample, and haste. Exile that card at the beginning of your next end step. If it would leave the battlefield, exile it instead of putting it anywhere else.

**P110c** — for `graveyard-ability` the engine would bring:
**Secrets of the Key** {U} — Instant
> Investigate. If this spell was cast from a graveyard, investigate twice instead. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Flashback {3}{U}

**P110d** — for `graveyard-ability` the engine would bring:
**Galedrifter // Waildrifter** {3}{U} — Creature — Hippogriff // Creature — Hippogriff Spirit 3/2
> Flying
> Disturb {4}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> If Waildrifter would be put into a graveyard from anywhere, exile it instead.

---

### C111
**Greater Mossdog** {3}{G} — Creature — Plant Dog 3/3
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

The engine says it looks for: `discard`, `mill`

**P111a** — for `mill` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P111b** — for `mill` the engine would bring:
**Borborygmos Enraged** {4}{R}{R}{G}{G} — Legendary Creature — Cyclops 7/6
> Trample
> Whenever Borborygmos Enraged deals combat damage to a player, reveal the top three cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.
> Discard a land card: Borborygmos Enraged deals 3 damage to any target.

**P111c** — for `discard` the engine would bring:
**Krosan Archer** {3}{G} — Creature — Centaur Archer 2/3
> Reach (This creature can block creatures with flying.)
> {G}, Discard a card: This creature gets +0/+2 until end of turn.

**P111d** — for `discard` the engine would bring:
**Rydia, Summoner of Mist** {R}{G} — Legendary Creature — Human Shaman 1/2
> Landfall — Whenever a land you control enters, you may discard a card. If you do, draw a card.
> Summon — {X}, {T}: Return target Saga card with mana value X from your graveyard to the battlefield with a finality counter on it. It gains haste until end of turn. Activate only as a sorcery.

---

### C112
**Kodama of the West Tree** {2}{G} — Legendary Creature — Spirit 3/3
> Reach
> Modified creatures you control have trample. (Equipment, Auras you control, and counters are modifications.)
> Whenever a modified creature you control deals combat damage to a player, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

The engine says it looks for: `counters`, `equipment`

**P112a** — for `equipment` the engine would bring:
**Leather Armor** {1} — Artifact — Equipment
> Equipped creature gets +0/+1 and has ward {1}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> Equip {0}. Activate only once each turn.

**P112b** — for `equipment` the engine would bring:
**Medic's Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying and "Whenever this creature attacks, you gain 1 life."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P112c** — for `counters` the engine would bring:
**Satyr Grovedancer** {1}{G} — Creature — Satyr Shaman 1/1
> When this creature enters, put a +1/+1 counter on target creature.

**P112d** — for `counters` the engine would bring:
**Support Mission** {2}{G} — Enchantment
> Whenever a creature you control enters, put a quest counter on this enchantment. Put a +1/+1 counter on that creature. If this enchantment has five or more quest counters on it, instead put two +1/+1 counters on that creature.

---

### C113
**Ebondeath, Dracolich** {2}{B}{B} — Legendary Creature — Zombie Dragon 5/2
> Flash
> Flying
> Ebondeath enters tapped.
> You may cast this card from your graveyard if a creature not named Ebondeath, Dracolich died this turn.

The engine says it looks for: `discard`, `mill`, `sacrifice`

**P113a** — for `discard` the engine would bring:
**Zoyowa Lava-Tongue** {B}{R} — Legendary Creature — Goblin Warlock 2/2
> Deathtouch
> At the beginning of your end step, if you descended this turn, each opponent may discard a card or sacrifice a permanent of their choice. Zoyowa deals 3 damage to each opponent who didn't. (You descended if a permanent card was put into your graveyard from anywhere.)

**P113b** — for `discard` the engine would bring:
**Songbird, Sonic Screamer** {1}{B} — Legendary Creature — Human Villain 2/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Discard a card: Songbird gains flying until end of turn. (She can't be blocked except by creatures with flying or reach.)

**P113c** — for `mill` the engine would bring:
**Acolyte of Affliction** {2}{B}{G} — Creature — Human Cleric 2/3
> When this creature enters, mill two cards, then you may return a permanent card from your graveyard to your hand.

**P113d** — for `mill` the engine would bring:
**Corpse Appraiser** {U}{B}{R} — Creature — Vampire Rogue 3/3
> When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

---

### C114
**Burn at the Stake** {2}{R}{R}{R} — Sorcery
> As an additional cost to cast this spell, tap any number of untapped creatures you control.
> Burn at the Stake deals damage to any target equal to three times the number of creatures tapped this way.

The engine says it looks for: `tokens`

**P114a** — for `tokens` the engine would bring:
**Cogwork Assembler** {3} — Artifact Creature — Assembly-Worker 2/3
> {7}: Create a token that's a copy of target artifact. That token gains haste. Exile it at the beginning of the next end step.

**P114b** — for `tokens` the engine would bring:
**Whirlermaker** {3} — Artifact
> {4}, {T}: Create a 1/1 colorless Thopter artifact creature token with flying.

---

### C115
**Gravebreaker Lamia** {4}{B} — Enchantment Creature — Snake Lamia 4/4
> Lifelink
> When this creature enters, search your library for a card, put it into your graveyard, then shuffle.
> Spells you cast from your graveyard cost {1} less to cast.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P115a** — for `graveyard-ability` the engine would bring:
**Dungeon Crawler** {B} — Creature — Zombie 2/1
> This creature enters tapped.
> Whenever you complete a dungeon, you may return this card from your graveyard to your hand.

**P115b** — for `graveyard-ability` the engine would bring:
**Terror Ballista** {7} — Artifact Creature — Construct 5/3
> Menace
> Whenever this creature attacks, you may sacrifice another creature. When you do, destroy target creature an opponent controls.
> Unearth {3}{B}{B} ({3}{B}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P115c** — for `graveyard` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

**P115d** — for `graveyard` the engine would bring:
**Deadly Visit** {3}{B}{B} — Sorcery
> Destroy target creature.
> Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

---

### C116
**Troyan, Gutsy Explorer** {1}{G}{U} — Legendary Creature — Vedalken Scout 1/3
> {T}: Add {G}{U}. Spend this mana only to cast spells with mana value 5 or greater or spells with {X} in their mana costs.
> {U}, {T}: Draw a card, then discard a card.

The engine says it looks for: `has:card+mv>=5`, `x-spells`, `graveyard-ability`

**P116a** — for `x-spells` the engine would bring:
**Briber's Purse** {X} — Artifact
> This artifact enters with X gem counters on it.
> {1}, {T}, Remove a gem counter from this artifact: Target creature can't attack or block this turn.

**P116b** — for `x-spells` the engine would bring:
**Condescend** {X}{U} — Instant
> Counter target spell unless its controller pays {X}. Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P116c** — for `has:card+mv>=5` the engine would bring:
**Spire Monitor** {4}{U} — Creature — Phyrexian Drake 3/3
> Flash (You may cast this spell any time you could cast an instant.)
> Flying

**P116d** — for `has:card+mv>=5` the engine would bring:
**Melira's Keepers** {4}{G} — Creature — Human Warrior 4/4
> This creature can't have counters put on it.

---

### C117
**Sephiroth, Planet's Heir** {4}{U}{B} — Legendary Creature — Human Avatar Soldier 4/4
> Vigilance (Attacking doesn't cause this creature to tap.)
> When Sephiroth enters, creatures your opponents control get -2/-2 until end of turn.
> Whenever a creature an opponent controls dies, put a +1/+1 counter on Sephiroth.

The engine says it looks for: `sacrifice`, `removal`

**P117a** — for `sacrifice` the engine would bring:
**Izoni, Center of the Web** {4}{B}{G} — Legendary Creature — Elf Detective 5/4
> Menace
> Whenever Izoni enters or attacks, you may collect evidence 4. If you do, create two 2/1 black and green Spider creature tokens with reach and menace.
> Sacrifice four tokens: Surveil 2, then draw two cards. You gain 2 life.

**P117b** — for `sacrifice` the engine would bring:
**Endless Cockroaches** {1}{B}{B} — Creature — Insect 1/1
> When this creature dies, return it to its owner's hand.

**P117c** — for `removal` the engine would bring:
**Ascendant Evincar** {4}{B}{B} — Legendary Creature — Phyrexian Vampire Noble 3/3
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> Other black creatures get +1/+1.
> Nonblack creatures get -1/-1.

**P117d** — for `removal` the engine would bring:
**Drain Life** {X}{1}{B} — Sorcery
> Spend only black mana on X.
> Drain Life deals X damage to any target. You gain life equal to the damage dealt, but not more life than the player's life total before the damage was dealt, the planeswalker's loyalty before the damage was dealt, or the creature's toughness.

---

### C118
**Coastal Wizard** {2}{U}{U} — Creature — Human Wizard 1/1
> {T}: Return this creature and another target creature to their owners' hands. Activate only during your turn, before attackers are declared.

The engine says it looks for: `etb`

**P118a** — for `etb` the engine would bring:
**Watcher in the Mist** {3}{U}{U} — Creature — Spirit 3/4
> Flying
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P118b** — for `etb` the engine would bring:
**Daring Waverider** {4}{U}{U} — Creature — Otter Wizard 4/4
> When this creature enters, you may cast target instant or sorcery card with mana value 4 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

---

### C119
**Whiptail Moloch** {4}{R} — Creature — Lizard 6/3
> When this creature enters, it deals 3 damage to target creature you control.

The engine says it looks for: `high-toughness`

**P119a** — for `high-toughness` the engine would bring:
**Teferi's Sentinel** {5} — Artifact Creature — Golem 2/6
> As long as you control a Teferi planeswalker, this creature gets +4/+0.

**P119b** — for `high-toughness` the engine would bring:
**Unruly Catapult** {2}{R} — Artifact Creature — Construct 0/4
> Defender
> {T}: This creature deals 1 damage to each opponent.
> Whenever you cast an instant or sorcery spell, untap this creature.

---

### C120
**Mercurial Spelldancer** {1}{U} — Creature — Phyrexian Rogue 2/1
> This creature can't be blocked.
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> Whenever this creature deals combat damage to a player, you may remove two oil counters from it. If you do, when you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

The engine says it looks for: `spells`

**P120a** — for `spells` the engine would bring:
**Geistlight Snare** {2}{U} — Instant
> This spell costs {1} less to cast if you control a Spirit. It also costs {1} less to cast if you control an enchantment.
> Counter target spell unless its controller pays {3}.

**P120b** — for `spells` the engine would bring:
**Said // Done** {2}{U} // {3}{U} — Sorcery // Instant
> Return target instant or sorcery card from your graveyard to your hand. // Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.
