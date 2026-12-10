# Pairing audit cycle-013, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-013/A3.txt.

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
- `mana-sink`: Makes more mana than a hand can use and wants somewhere to put it (Axebane Guardian).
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
- `clues`: Wants Clues without making them: "sacrifice a Clue", "whenever you investigate" (Daring Sleuth, Erdwal Illuminator).
- `blood`: Spends Blood tokens without making them: "sacrifice a Blood token" (Wedding Security).
- `prepare`: Prepares other creatures, or copies prepared spells, and is no prepare creature itself (Skycoach Waypoint, Codie, Ravenous Codex).
- `opp-mill`: Counts or uses an opponent's graveyard and not its own (Nihilith, Expedition Lookout, Geth).
- `modal`: Rewards choosing modes: "you face a dilemma as you choose modes" (Captain Benjamin Sisko, Seven of Nine, Elim Garak).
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
**Persistent Petitioners** {1}{U} — Creature — Human Advisor 1/3
> {1}, {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> Tap four untapped Advisors you control: Target player mills twelve cards.
> A deck can have any number of cards named Persistent Petitioners.

The engine says it looks for: `tribe-advisor`, `card:Persistent_Petitioners`

**P001a** — for `tribe-advisor` the engine would bring:
**Minister of Impediments** {2}{W/U} — Creature — Human Advisor 1/1
> ({W/U} can be paid with either {W} or {U}.)
> {T}: Tap target creature.

**P001b** — for `tribe-advisor` the engine would bring:
**Bellowing Crier** {1}{U} — Creature — Frog Advisor 2/1
> When this creature enters, draw a card, then discard a card.

(no card in the pool supplies `card:Persistent_Petitioners`)

---

### C002
**Emptiness** {4}{W/B}{W/B} — Creature — Elemental Incarnation 3/5
> When this creature enters, if {W}{W} was spent to cast it, return target creature card with mana value 3 or less from your graveyard to the battlefield.
> When this creature enters, if {B}{B} was spent to cast it, put three -1/-1 counters on up to one target creature.
> Evoke {W/B}{W/B}

The engine says it looks for: `graveyard`, `discard`, `mill`

**P002a** — for `graveyard` the engine would bring:
**Sultai Soothsayer** {2}{B}{G}{U} — Creature — Snake Shaman 2/5
> When this creature enters, look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.

**P002b** — for `graveyard` the engine would bring:
**Fleeting Spirit** {1}{W} — Creature — Spirit 3/1
> {W}, Exile three cards from your graveyard: This creature gains first strike until end of turn.
> Discard a card: Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

**P002c** — for `mill` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

**P002d** — for `mill` the engine would bring:
**Stirring Honormancer** {2}{W}{W/B}{B} — Creature — Rhino Bard 4/5
> When this creature enters, look at the top X cards of your library, where X is the number of creatures you control. Put one of those cards into your hand and the rest into your graveyard.

**P002e** — for `discard` the engine would bring:
**Deepcavern Imp** {2}{B} — Creature — Imp Rebel 2/2
> Flying, haste
> Echo—Discard a card. (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

**P002f** — for `discard` the engine would bring:
**Faithful Mending** {W}{U} — Instant
> You gain 2 life, draw two cards, then discard two cards.
> Flashback {1}{W}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C003
**Goblin Plate Mail** {1}{B/R} — Artifact — Equipment
> When this Equipment enters, amass Goblins 1, then attach this Equipment to the amassed Army. (To amass Goblins 1, put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
> Equipped creature gets +1/+0 and has menace.
> Equip {4}

The engine says it looks for: `saboteur`

**P003a** — for `saboteur` the engine would bring:
**Shimian Specter** {2}{B}{B} — Creature — Specter 2/2
> Flying
> Whenever this creature deals combat damage to a player, that player reveals their hand. You choose a nonland card from it. Search that player's graveyard, hand, and library for all cards with the same name as that card and exile them. Then that player shuffles.

**P003b** — for `saboteur` the engine would bring:
**Scream Puff** {4}{B} — Creature — Horror 4/5
> Deathtouch
> Whenever this creature deals combat damage to a player, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C004
**Blood Divination** {3}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Draw three cards.

The engine says it looks for: `death-trigger`, `tokens`

**P004a** — for `death-trigger` the engine would bring:
**Maalfeld Twins** {5}{B} — Creature — Zombie 4/4
> When this creature dies, create two 2/2 black Zombie creature tokens.

**P004b** — for `death-trigger` the engine would bring:
**Black Cat** {1}{B} — Creature — Zombie Cat 1/1
> When this creature dies, target opponent discards a card at random.

**P004c** — for `tokens` the engine would bring:
**Nested Shambler** {B} — Creature — Zombie 1/1
> When this creature dies, create X tapped 1/1 green Squirrel creature tokens, where X is this creature's power.

**P004d** — for `tokens` the engine would bring:
**Wriggling Grub** {1}{B} — Creature — Worm 1/1
> When this creature dies, create two 1/1 black and green Worm creature tokens.

---

### C005
**Plague Stinger** {1}{B} — Creature — Phyrexian Insect Horror 1/1
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

The engine says it looks for: `poison`

**P005a** — for `poison` the engine would bring:
**Plague Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {T}: Add {C}.

**P005b** — for `poison` the engine would bring:
**Voidwing Hybrid** {U}{B} — Creature — Phyrexian Bat 2/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When you proliferate, return this card from your graveyard to your hand.

---

### C006
**Nim Devourer** {3}{B}{B} — Creature — Zombie 4/1
> This creature gets +1/+0 for each artifact you control.
> {B}{B}: Return this card from your graveyard to the battlefield, then sacrifice a creature. Activate only during your upkeep.

The engine says it looks for: `artifacts`, `tokens`, `discard`, `mill`

**P006a** — for `discard` the engine would bring:
**Obsessive Stitcher** {1}{U}{B} — Creature — Human Wizard 0/3
> {T}: Draw a card, then discard a card.
> {2}{U}{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

**P006b** — for `discard` the engine would bring:
**Dihada's Ploy** {1}{U}{B} — Instant
> Draw two cards, then discard a card. You gain life equal to the number of cards you've discarded this turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P006c** — for `artifacts` the engine would bring:
**Vectis Gloves** {2} — Artifact — Equipment
> Equipped creature gets +2/+0 and has artifact landwalk. (It can't be blocked as long as defending player controls an artifact land.)
> Equip {2}

**P006d** — for `artifacts` the engine would bring:
**Vorrac Battlehorns** {2} — Artifact — Equipment
> Equipped creature has trample and can't be blocked by more than one creature.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P006e** — for `mill` the engine would bring:
**Rot Farm Skeleton** {2}{B}{G} — Creature — Plant Skeleton 4/1
> This creature can't block.
> {2}{B}{G}, Mill four cards: Return this card from your graveyard to the battlefield. Activate only as a sorcery.

**P006f** — for `mill` the engine would bring:
**Death's Oasis** {W}{B}{G} — Enchantment
> Whenever a nontoken creature you control dies, mill two cards. Then return a creature card with lesser mana value than the creature that died from your graveyard to your hand.
> {1}, Sacrifice this enchantment: You gain life equal to the greatest mana value among creatures you control.

---

### C007
**Rex, Cyber-Hound** {1}{W}{U} — Legendary Artifact Creature — Robot Dog 2/2
> Whenever Rex deals combat damage to a player, they mill two cards and you get {E}{E} (two energy counters).
> Pay {E}{E}: Choose target creature card in a graveyard. Exile it with a brain counter on it. Activate only as a sorcery.
> Rex has all activated abilities of all cards in exile with brain counters on them.

The engine says it looks for: `graveyard`, `evasion-granting`

**P007a** — for `graveyard` the engine would bring:
**Repurposed Enforcer** {1}{W} — Creature — Human Soldier 3/2
> Whenever this creature attacks, empower Jace X, where X is the number of creatures you control. (Put that many loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P007b** — for `graveyard` the engine would bring:
**Geralf's Masterpiece** {3}{U}{U} — Creature — Zombie Horror 7/7
> Flying
> This creature gets -1/-1 for each card in your hand.
> {3}{U}, Discard three cards: Return this card from your graveyard to the battlefield tapped.

**P007c** — for `evasion-granting` the engine would bring:
**Faerie Guidemother // Gift of the Fae** {W} // {1}{W} — Creature — Faerie // Sorcery — Adventure 1/1
> Flying // Target creature gets +2/+1 and gains flying until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P007d** — for `evasion-granting` the engine would bring:
**Cloak of Feathers** {U} — Sorcery
> Target creature gains flying until end of turn.
> Draw a card.

---

### C008
**Nissa, Resurgent Animist** {2}{G} — Legendary Creature — Elf Scout 3/3
> Landfall — Whenever a land you control enters, add one mana of any color. Then if this is the second time this ability has resolved this turn, reveal cards from the top of your library until you reveal an Elf or Elemental card. Put that card into your hand and the rest on the bottom of your library in a random order.

The engine says it looks for: `landfall`, `tribe-elf|elemental`

**P008a** — for `landfall` the engine would bring:
**Arboreal Grazer** {G} — Creature — Sloth Beast 0/3
> Reach
> When this creature enters, you may put a land card from your hand onto the battlefield tapped.

**P008b** — for `landfall` the engine would bring:
**Threats Around Every Corner** {3}{G} — Enchantment
> When this enchantment enters, manifest dread.
> Whenever a face-down permanent you control enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P008c** — for `tribe-elf|elemental` the engine would bring:
**Frontier Guide** {1}{G} — Creature — Elf Scout 1/1
> {3}{G}, {T}: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P008d** — for `tribe-elf|elemental` the engine would bring:
**Tajuru Blightblade** {G} — Creature — Elf Rogue 1/1
> Deathtouch

---

### C009
**Sage of the Unknowable** {1}{U} — Creature — Human Wizard 0/4
> {T}: Add {C}. Spend this mana only to cast a colorless spell or to activate an ability.

The engine says it looks for: `colorless`, `mana-sink`

**P009a** — for `mana-sink` the engine would bring:
**Entrancing Lyre** {3} — Artifact
> You may choose not to untap this artifact during your untap step.
> {X}, {T}: Tap target creature with power X or less. It doesn't untap during its controller's untap step for as long as this artifact remains tapped.

**P009b** — for `mana-sink` the engine would bring:
**Oscorp Research Team** {3}{U} — Creature — Human Scientist 1/5
> {6}{U}: Draw two cards.

**P009c** — for `colorless` the engine would bring:
**Dino DNA** {1} — Artifact
> Imprint — {1}, {T}: Exile target creature card from a graveyard. Activate only as a sorcery.
> {6}: Create a token that's a copy of target creature card exiled with this artifact, except it's a 6/6 green Dinosaur creature with trample. Activate only as a sorcery.

**P009d** — for `colorless` the engine would bring:
**Darksteel Juggernaut** {5} — Artifact Creature — Juggernaut */*
> Indestructible
> Darksteel Juggernaut's power and toughness are each equal to the number of artifacts you control.
> This creature attacks each combat if able.

---

### C010
**Atlantean Skirmisher** {1}{U} — Creature — Merfolk Rogue 1/2
> Whenever this creature attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

The engine says it looks for: `graveyard-ability`

**P010a** — for `graveyard-ability` the engine would bring:
**Beetle, Legacy Criminal** {3}{U} — Legendary Creature — Human Rogue Villain 3/3
> Flying
> {1}{U}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. It gains flying until end of turn. Activate only as a sorcery.

**P010b** — for `graveyard-ability` the engine would bring:
**Baithook Angler // Hook-Haunt Drifter** {1}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> Disturb {1}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> If Hook-Haunt Drifter would be put into a graveyard from anywhere, exile it instead.

---

### C011
**Eccentric Apprentice** {2}{U} — Creature — Tiefling Wizard 2/2
> Flying
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> At the beginning of combat on your turn, if you've completed a dungeon, up to one target creature becomes a Bird with base power and toughness 1/1 and flying until end of turn.

The engine says it looks for: `venture`, `saboteur`

**P011a** — for `saboteur` the engine would bring:
**Mirko Vosk, Mind Drinker** {3}{U}{B} — Legendary Creature — Vampire 2/4
> Flying
> Whenever Mirko Vosk deals combat damage to a player, that player reveals cards from the top of their library until they reveal four land cards, then puts those cards into their graveyard.

**P011b** — for `saboteur` the engine would bring:
**Necromaster Dragon** {3}{U}{B} — Creature — Dragon 4/4
> Flying
> Whenever this creature deals combat damage to a player, you may pay {2}. If you do, create a 2/2 black Zombie creature token and each opponent mills two cards.

**P011c** — for `venture` the engine would bring:
**Secret Door** {U} — Artifact Creature — Wall 0/4
> Defender
> {4}{U}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

**P011d** — for `venture` the engine would bring:
**Fly** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying and "Whenever this creature deals combat damage to a player, venture into the dungeon." (Enter the first room or advance to the next room.)

---

### C012
**Feather, Radiant Arbiter** {R}{W}{W} — Legendary Creature — Angel 4/3
> Flying, lifelink
> Whenever you cast a noncreature spell that targets only Feather, you may choose any number of other creatures that spell could target and pay {2} for each of those creatures. If you do, for each of those creatures, copy that spell. The copy targets that creature. (Copies of permanent spells become tokens.)

The engine says it looks for: `heroic`, `noncreature`

**P012a** — for `heroic` the engine would bring:
**Guardian's Magemark** {2}{W} — Enchantment — Aura
> Flash
> Enchant creature
> Creatures you control that are enchanted get +1/+1.

**P012b** — for `heroic` the engine would bring:
**Hundred-Talon Strike** {W} — Instant — Arcane
> Target creature gets +1/+0 and gains first strike until end of turn.
> Splice onto Arcane—Tap an untapped white creature you control. (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

**P012c** — for `noncreature` the engine would bring:
**Dynacharge** {R} — Instant
> Target creature you control gets +2/+0 until end of turn.
> Overload {2}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

**P012d** — for `noncreature` the engine would bring:
**Jeskai Charm** {U}{R}{W} — Instant
> Choose one —
> • Put target creature on top of its owner's library.
> • Jeskai Charm deals 4 damage to target opponent or planeswalker.
> • Creatures you control get +1/+1 and gain lifelink until end of turn.

---

### C013
**Dune Drifter** {X}{W}{B} — Artifact — Vehicle 3/3
> When this Vehicle enters, return target artifact or creature card with mana value X or less from your graveyard to the battlefield.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P013a** — for `graveyard` the engine would bring:
**Failed Conversion** {4}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets -4/-4.
> When enchanted creature dies, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P013b** — for `graveyard` the engine would bring:
**Hemmer, Fixing What Is Broken** {W}{U} — Legendary Creature — Aenar Artificer 2/3
> During your turn, Spacecraft you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)
> Whenever Hemmer becomes tapped, draw a card, then discard a card.

**P013c** — for `discard` the engine would bring:
**Cabal Initiate** {1}{B} — Creature — Human Warlock 2/1
> Discard a card: This creature gains lifelink until end of turn.
> Threshold — This creature gets +1/+2 as long as there are seven or more cards in your graveyard.

**P013d** — for `discard` the engine would bring:
**Tomb Robber** {2}{B} — Creature — Human Pirate 1/1
> Menace
> {1}, Discard a card: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P013e** — for `mill` the engine would bring:
**Syr Konrad, the Grim** {3}{B}{B} — Legendary Creature — Human Knight 5/4
> Whenever another creature dies, or a creature card is put into a graveyard from anywhere other than the battlefield, or a creature card leaves your graveyard, Syr Konrad deals 1 damage to each opponent.
> {1}{B}: Each player mills a card. (They each put the top card of their library into their graveyard.)

**P013f** — for `mill` the engine would bring:
**Taigam, Sidisi's Hand** {3}{U}{B} — Legendary Creature — Human Wizard 3/4
> Skip your draw step.
> At the beginning of your upkeep, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> {B}, {T}, Exile X cards from your graveyard: Target creature gets -X/-X until end of turn.

---

### C014
**Galvanic Discharge** {R} — Instant
> Choose target creature or planeswalker. You get {E}{E}{E} (three energy counters), then you may pay any amount of {E}. Galvanic Discharge deals that much damage to that permanent.

The engine says it looks for: `energy`

**P014a** — for `energy` the engine would bring:
**Stone Idol Generator** {5} — Artifact
> Whenever a creature you control attacks, you get {E} (an energy counter).
> {T}, Pay six {E}: Create a 6/12 colorless Construct artifact creature token with trample. Activate only as a sorcery.

**P014b** — for `energy` the engine would bring:
**Satya, Aetherflux Genius** {1}{U}{R}{W} — Legendary Creature — Human Artificer 3/5
> Menace, haste
> Whenever Satya attacks, create a tapped and attacking token that's a copy of up to one other target nontoken creature you control. You get {E}{E} (two energy counters). At the beginning of the next end step, sacrifice that token unless you pay an amount of {E} equal to its mana value.

---

### C015
**Dreadmobile** {2}{B} — Artifact — Vehicle 3/3
> Menace
> {1}, Sacrifice another artifact or creature: Put a +1/+1 counter on this Vehicle.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `sacrifice`, `death-trigger`, `tokens`, `has:card+treasure|food|clues`

**P015a** — for `has:card+treasure|food|clues` the engine would bring:
**Messenger Hawk** {2}{U/B} — Creature — Bird Scout 1/2
> Flying
> When this creature enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> This creature gets +2/+0 as long as you've drawn two or more cards this turn.

**P015b** — for `has:card+treasure|food|clues` the engine would bring:
**Tolls of War** {W}{B} — Enchantment
> When this enchantment enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a permanent during your turn, create a 1/1 white Ally creature token. This ability triggers only once each turn.

**P015c** — for `death-trigger` the engine would bring:
**Guildsworn Prowler** {1}{B} — Creature — Tiefling Rogue Assassin 2/1
> Deathtouch
> When this creature dies, if it wasn't blocking, draw a card.

**P015d** — for `death-trigger` the engine would bring:
**Perilous Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> When this creature dies, it deals 2 damage to any target.

**P015e** — for `tokens` the engine would bring:
**Chrome Replicator** {5} — Artifact Creature — Construct 4/4
> When this creature enters, if you control two or more nonland, nontoken permanents with the same name as one another, create a 4/4 colorless Construct artifact creature token.

**P015f** — for `tokens` the engine would bring:
**Selenia, the Cursed Heart** {4}{W}{B} — Legendary Creature — Angel Warrior 2/5
> Flying, lifelink
> If you would gain life, you gain twice that much life instead.
> When Selenia dies, create a legendary black Aura Curse enchantment token named Selenia's Curse attached to target opponent. The token has enchant player and "If enchanted player would lose life, they lose twice that much life instead."

---

### C016
**Herald of Kozilek** {1}{U}{R} — Creature — Eldrazi Drone 2/4
> Devoid (This card has no color.)
> Colorless spells you cast cost {1} less to cast.

The engine says it looks for: `artifacts`, `colorless`

**P016a** — for `colorless` the engine would bring:
**Soultether Golem** {2} — Artifact Creature — Golem 3/3
> Vanishing 1 (This creature enters with a time counter on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
> Whenever another creature you control enters, put a time counter on this creature.

**P016b** — for `colorless` the engine would bring:
**Halo Scarab** {2} — Artifact Creature — Insect 2/1
> {2}, Exile this card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P016c** — for `artifacts` the engine would bring:
**Lyla, Holographic Assistant** {3}{U} — Legendary Artifact Creature — Illusion Advisor 2/2
> Whenever you draw a card, put a +1/+1 counter on target creature.

**P016d** — for `artifacts` the engine would bring:
**Copper Carapace** {1} — Artifact — Equipment
> Equipped creature gets +2/+2 and can't block.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C017
**Reveillark** {4}{W} — Creature — Elemental 4/3
> Flying
> When this creature leaves the battlefield, return up to two target creature cards with power 2 or less from your graveyard to the battlefield.
> Evoke {5}{W} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

The engine says it looks for: `sac-outlet`, `has:creature+pow<=2`, `etb`

**P017a** — for `sac-outlet` the engine would bring:
**The Golden Throne** {4} — Legendary Artifact
> Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
> A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

**P017b** — for `sac-outlet` the engine would bring:
**Phyrexian Warhorse** {3}{B} — Creature — Phyrexian Horse 3/3
> Kicker {W} (You may pay an additional {W} as you cast this spell.)
> When this creature enters, if it was kicked, create a 1/1 white Soldier creature token.
> {1}, Sacrifice another creature: This creature gets +2/+1 until end of turn.

**P017c** — for `etb` the engine would bring:
**April O'Neil, Kunoichi Trainee** {1}{W} — Legendary Creature — Human Ninja 2/2
> When April O'Neil enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> April O'Neil can't be blocked by creatures with power 3 or greater.

**P017d** — for `etb` the engine would bring:
**Disciple of the Sun** {4}{W} — Creature — Human Cleric 3/3
> Lifelink
> When this creature enters, return target permanent card with mana value 3 or less from your graveyard to your hand.

**P017e** — for `has:creature+pow<=2` the engine would bring:
**Akroan Jailer** {W} — Creature — Human Soldier 1/1
> {2}{W}, {T}: Tap target creature.

**P017f** — for `has:creature+pow<=2` the engine would bring:
**Moonlight Geist** {2}{W} — Creature — Spirit 2/1
> Flying
> {3}{W}: Prevent all combat damage that would be dealt to and dealt by this creature this turn.

---

### C018
**Eddie Brock // Venom, Lethal Protector** {2}{B} — Legendary Creature — Human Hero Villain // Legendary Creature — Symbiote Hero Villain 3/3
> When Eddie Brock enters, return target creature card with mana value 1 or less from your graveyard to the battlefield.
> {3}{B}{R}{G}: Transform Eddie Brock. Activate only as a sorcery. // Menace, trample, haste
> Whenever Venom attacks, you may sacrifice another creature. If you do, draw X cards, then you may put a permanent card with mana value X or less from your hand onto the battlefield, where X is the sacrificed creature's mana value.

The engine says it looks for: `graveyard`, `has:creature+mv<=1`, `mill`

**P018a** — for `graveyard` the engine would bring:
**Rakdos Guildmage** {B/R}{B/R} — Creature — Zombie Shaman 2/2
> ({B/R} can be paid with either {B} or {R}.)
> {3}{B}, Discard a card: Target creature gets -2/-2 until end of turn.
> {3}{R}: Create a 2/1 red Goblin creature token with haste. Exile it at the beginning of the next end step.

**P018b** — for `graveyard` the engine would bring:
**Songbird, Sonic Screamer** {1}{B} — Legendary Creature — Human Villain 2/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Discard a card: Songbird gains flying until end of turn. (She can't be blocked except by creatures with flying or reach.)

**P018c** — for `mill` the engine would bring:
**Renegade Reaper** {2}{B} — Creature — Angel Berserker 2/3
> Flying
> When this creature enters, mill four cards. If at least one Angel card is milled this way, you gain 4 life. (To mill a card, put the top card of your library into your graveyard.)

**P018d** — for `mill` the engine would bring:
**Discerning Taste** {2}{B} — Sorcery
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain life equal to the greatest power among creature cards put into your graveyard this way.

**P018e** — for `has:creature+mv<=1` the engine would bring:
**Footlight Fiend** {B/R} — Creature — Devil 1/1
> When this creature dies, it deals 1 damage to any target.

**P018f** — for `has:creature+mv<=1` the engine would bring:
**Clay Revenant** {1} — Artifact Creature — Golem 1/2
> This creature enters tapped.
> {2}{B}: Return this card from your graveyard to your hand.

---

### C019
**Devouring Hellion** {2}{R} — Creature — Hellion 2/2
> As this creature enters, you may sacrifice any number of creatures and/or planeswalkers. If you do, it enters with twice that many +1/+1 counters on it.

The engine says it looks for: `tokens`, `death-trigger`

**P019a** — for `death-trigger` the engine would bring:
**Mudbutton Torchrunner** {2}{R} — Creature — Goblin Warrior 1/1
> When this creature dies, it deals 3 damage to any target.

**P019b** — for `death-trigger` the engine would bring:
**Cormela, Glamour Thief** {1}{U}{B}{R} — Legendary Creature — Vampire Rogue 2/4
> Haste
> {1}, {T}: Add {U}{B}{R}. Spend this mana only to cast instant and/or sorcery spells.
> When Cormela dies, return up to one target instant or sorcery card from your graveyard to your hand.

**P019c** — for `tokens` the engine would bring:
**Founding of Omashu** {2}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create two 1/1 white Ally creature tokens.
> II — You may discard a card. If you do, draw a card.
> III — Creatures you control get +1/+0 until end of turn.

**P019d** — for `tokens` the engine would bring:
**Worf, Son of Mogh** {1}{R}{W} — Legendary Creature — Klingon Warrior Officer 3/3
> Menace
> Other Officers you control get +1/+1.
> Seek out — Whenever you draw your second card each turn, create a 1/1 red Officer creature token.

---

### C020
**Zoo Escapees** {1}{G} — Creature — Boar Rhino 2/2
> When this creature leaves the battlefield, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

The engine says it looks for: `sac-outlet`

**P020a** — for `sac-outlet` the engine would bring:
**The Golden Throne** {4} — Legendary Artifact
> Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
> A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

**P020b** — for `sac-outlet` the engine would bring:
**Eldrazi Ravager** {5}{C} — Creature — Eldrazi 6/6
> Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)
> Sacrifice two Eldrazi: Return this card from your graveyard to your hand.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C121
**Rin and Seri, Inseparable** {1}{R}{G}{W} — Legendary Creature — Dog Cat 4/4
> Whenever you cast a Dog spell, create a 1/1 green Cat creature token.
> Whenever you cast a Cat spell, create a 1/1 white Dog creature token.
> {R}{G}{W}, {T}: Rin and Seri deals damage to any target equal to the number of Dogs you control. You gain life equal to the number of Cats you control.

The engine says it looks for: `tribe-dog|cat`, `tokens`

**P121a** — for `tokens` the engine would bring:
**Heartstring Puller** {3}{R} — Creature — Elf Sorcerer 3/1
> Trample
> When this creature enters, create a 2/2 colorless Wizard Soldier creature token named Cadet.

**P121b** — for `tokens` the engine would bring:
**Pride Sovereign** {2}{G} — Creature — Cat 2/2
> This creature gets +1/+1 for each other Cat you control.
> {W}, {T}, Exert this creature: Create two 1/1 white Cat creature tokens with lifelink. (An exerted creature won't untap during your next untap step.)

**P121c** — for `tribe-dog|cat` the engine would bring:
**Akoum Hellhound** {R} — Creature — Elemental Dog 0/1
> Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

**P121d** — for `tribe-dog|cat` the engine would bring:
**Salt Road Ambushers** {3}{G} — Creature — Dog Warrior 3/3
> Whenever another permanent you control is turned face up, if it's a creature, put two +1/+1 counters on it.
> Megamorph {3}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

---

### C122
**Monastery Swiftspear** {R} — Creature — Human Monk 1/2
> Haste
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)

The engine says it looks for: `noncreature`

**P122a** — for `noncreature` the engine would bring:
**Catch // Release** {1}{U}{R} // {4}{R}{W} — Sorcery // Sorcery
> Gain control of target permanent until end of turn. Untap it. It gains haste until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.) // Each player sacrifices an artifact, a creature, an enchantment, a land, and a planeswalker of their choice.
> Fuse (You may cast one or both halves of this card from your hand.)

**P122b** — for `noncreature` the engine would bring:
**Wilt in the Heat** {2}{R}{W} — Instant
> This spell costs {2} less to cast if one or more cards left your graveyard this turn.
> Wilt in the Heat deals 5 damage to target creature. If that creature would die this turn, exile it instead.

---

### C123
**Sharae of Numbing Depths** {2}{W}{U} — Legendary Creature — Merfolk Wizard 2/3
> When Sharae enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> Whenever you tap one or more untapped creatures your opponents control, draw a card. This ability triggers only once each turn.

The engine says it looks for: `tapper`

**P123a** — for `tapper` the engine would bring:
**Network Disruptor** {U} — Artifact Creature — Moonfolk Rogue 1/1
> Flying
> When this creature enters, tap target permanent.

**P123b** — for `tapper` the engine would bring:
**Ojutai's Breath** {2}{U} — Instant
> Tap target creature. It doesn't untap during its controller's next untap step.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

---

### C124
**Zhao, Ruthless Admiral** {2}{B/R}{B/R} — Legendary Creature — Human Soldier 3/4
> Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
> Whenever you sacrifice another permanent, creatures you control get +1/+0 until end of turn.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P124a** — for `sacrifice` the engine would bring:
**Akki Ember-Keeper** {1}{R} — Enchantment Creature — Goblin Warrior 2/1
> Whenever a nontoken modified creature you control dies, create a 1/1 colorless Spirit creature token. (Equipment, Auras you control, and counters are modifications.)

**P124b** — for `sacrifice` the engine would bring:
**Namazu Trader** {3}{B} — Creature — Fish Citizen 3/4
> When this creature enters, you lose 1 life and create a Treasure token.
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P124c** — for `sac-outlet` the engine would bring:
**Golgari Guildmage** {B/G}{B/G} — Creature — Elf Shaman 2/2
> {4}{B}, Sacrifice a creature: Return target creature card from your graveyard to your hand.
> {4}{G}: Put a +1/+1 counter on target creature.

**P124d** — for `sac-outlet` the engine would bring:
**Fallen Angel** {3}{B}{B} — Creature — Angel 3/3
> Flying
> Sacrifice a creature: This creature gets +2/+1 until end of turn.

---

### C125
**Mistform Warchief** {2}{U} — Creature — Illusion 1/3
> Creature spells you cast that share a creature type with this creature cost {1} less to cast.
> {T}: This creature becomes the creature type of your choice until end of turn.

The engine says it looks for: `tribe-any`

**P125a** — for `tribe-any` the engine would bring:
**Yarok's Wavecrasher** {3}{U} — Creature — Elemental 4/4
> When this creature enters, return another creature you control to its owner's hand.

**P125b** — for `tribe-any` the engine would bring:
**Ghostly Pilferer** {1}{U} — Creature — Spirit Rogue 2/1
> Whenever this creature becomes untapped, you may pay {2}. If you do, draw a card.
> Whenever an opponent casts a spell from anywhere other than their hand, draw a card.
> Discard a card: This creature can't be blocked this turn.

---

### C126
**Trostani, Selesnya's Voice** {G}{G}{W}{W} — Legendary Creature — Dryad 2/5
> Whenever another creature you control enters, you gain life equal to that creature's toughness.
> {1}{G}{W}, {T}: Populate. (Create a token that's a copy of a creature token you control.)

The engine says it looks for: `tokens`

**P126a** — for `tokens` the engine would bring:
**Captain Benjamin Sisko** {1}{W} — Legendary Creature — Human Officer 2/2
> At the beginning of your end step, create a 1/1 red Officer creature token for each dilemma you've faced this turn.
> {2}{W}{U}{B}{R}{G}, {T}: Exile the top five cards of your library. You may cast any number of spells with mana value less than or equal to the number of Officers you control from among those cards without paying their mana costs.

**P126b** — for `tokens` the engine would bring:
**Kozilek's Predator** {3}{G} — Creature — Eldrazi Drone 3/3
> When this creature enters, create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

---

### C127
**Wheel of Potential** {2}{R} — Sorcery
> You get {E}{E}{E} (three energy counters), then you may pay any amount of {E}.
> Each player may exile their hand and draw a number of cards equal to the amount of {E} paid this way. If seven or more {E} was paid this way, you may play cards you own exiled this way until the end of your next turn.

The engine says it looks for: `energy`

**P127a** — for `energy` the engine would bring:
**Galvanic Discharge** {R} — Instant
> Choose target creature or planeswalker. You get {E}{E}{E} (three energy counters), then you may pay any amount of {E}. Galvanic Discharge deals that much damage to that permanent.

**P127b** — for `energy` the engine would bring:
**Electrosiphon** {U}{U}{R} — Instant
> Counter target spell. You get an amount of {E} (energy counters) equal to its mana value.

---

### C128
**Biotech Specialist** {R}{G} — Creature — Insect Scientist 1/3
> When this creature enters, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
> Whenever you sacrifice an artifact, this creature deals 2 damage to target opponent.

The engine says it looks for: `artifacts`, `sacrifice`, `food`, `has:card+treasure|food|clues`

**P128a** — for `food` the engine would bring:
**Ignis Scientia** {1}{G}{U} — Legendary Creature — Human Advisor 2/2
> When Ignis Scientia enters, look at the top six cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest on the bottom of your library in a random order.
> I've Come Up with a New Recipe! — {1}{G}{U}, {T}: Exile target card from a graveyard. If a creature card was exiled this way, create a Food token.

**P128b** — for `food` the engine would bring:
**Orchard Strider** {4}{G}{G} — Creature — Treefolk 6/4
> When this creature enters, create two Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Basic landcycling {1}{G} ({1}{G}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P128c** — for `sacrifice` the engine would bring:
**Elder Pine of Jukai** {2}{G} — Creature — Spirit 2/1
> Whenever you cast a Spirit or Arcane spell, reveal the top three cards of your library. Put all land cards revealed this way into your hand and the rest on the bottom of your library in any order.
> Soulshift 2 (When this creature dies, you may return target Spirit card with mana value 2 or less from your graveyard to your hand.)

**P128d** — for `sacrifice` the engine would bring:
**Goblinslide** {2}{R} — Enchantment
> Whenever you cast a noncreature spell, you may pay {1}. If you do, create a 1/1 red Goblin creature token with haste.

**P128e** — for `has:card+treasure|food|clues` the engine would bring:
**Exhibition Magician** {2}{R} — Creature — Human Wizard 2/1
> When this creature enters, choose one —
> • Create a 1/1 green and white Citizen creature token.
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P128f** — for `has:card+treasure|food|clues` the engine would bring:
**Torch the Witness** {X}{R} — Sorcery
> Torch the Witness deals twice X damage to target creature. If excess damage was dealt to that creature this way, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C129
**Braids's Frightful Return** {2}{B} — Enchantment — Saga
> Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
> I — You may sacrifice a creature. If you do, each opponent discards a card.
> II — Return target creature card from your graveyard to your hand.
> III — Target opponent may sacrifice a nonland, nontoken permanent of their choice. If they don't, they lose 2 life and you draw a card.

The engine says it looks for: `tokens`, `discard`, `mill`

**P129a** — for `discard` the engine would bring:
**Molten-Tail Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {4}, Exile a creature card from your graveyard: This creature deals 4 damage to any target.
> {2}: Regenerate this creature.

**P129b** — for `discard` the engine would bring:
**Azra Oddsmaker** {1}{B}{R} — Creature — Azra Warrior 3/3
> At the beginning of combat on your turn, you may discard a card. If you do, choose a creature. Whenever that creature deals combat damage to a player this turn, you draw two cards.

**P129c** — for `mill` the engine would bring:
**Psychic Drain** {X}{U}{B} — Sorcery
> Target player mills X cards and you gain X life.

**P129d** — for `mill` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

**P129e** — for `tokens` the engine would bring:
**Zombie Infestation** {1}{B} — Enchantment
> Discard two cards: Create a 2/2 black Zombie creature token.

**P129f** — for `tokens` the engine would bring:
**Teysa, Envoy of Ghosts** {5}{W}{B} — Legendary Creature — Human Advisor 4/4
> Vigilance, protection from creatures
> Whenever a creature deals combat damage to you, destroy that creature. Create a 1/1 white and black Spirit creature token with flying.

---

### C130
**Ember Island Production** {3}{U}{U} — Sorcery
> Choose one —
> • Create a token that's a copy of target creature you control, except it's not legendary and it's a 4/4 Hero in addition to its other types.
> • Create a token that's a copy of target creature an opponent controls, except it's not legendary and it's a 2/2 Coward in addition to its other types.

The engine says it looks for: `etb`

**P130a** — for `etb` the engine would bring:
**Zephyr Sentinel** {1}{U} — Creature — Human Soldier 2/1
> Flash
> Flying
> When this creature enters, return up to one other target creature you control to its owner's hand. If it was a Soldier, put a +1/+1 counter on this creature.

**P130b** — for `etb` the engine would bring:
**Brawn, Amadeus Cho** {1}{G/U} — Legendary Creature — Gamma Scientist Hero 1/1
> When Brawn enters, draw a card.
> Power-up — {4}{G/U}: Put a +1/+1 counter on Brawn for each card in your hand. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

---

### C131
**Nahiri, Forged in Fury** {4}{R}{W} — Legendary Creature — Kor Artificer 5/4
> Affinity for Equipment (This spell costs {1} less to cast for each Equipment you control.)
> Whenever an equipped creature you control attacks, exile the top card of your library. You may play that card this turn. You may cast Equipment spells this way without paying their mana costs.

The engine says it looks for: `equipment`

**P131a** — for `equipment` the engine would bring:
**Flayer Husk** {1} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Equip {2}

**P131b** — for `equipment` the engine would bring:
**Junk Jet** {1}{R} — Artifact — Equipment
> When this Equipment enters, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")
> {3}, Sacrifice another artifact: Double equipped creature's power until end of turn.
> Equip {1}

---

### C132
**Bump in the Night** {B} — Sorcery
> Target opponent loses 3 life.
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P132a** — for `discard` the engine would bring:
**Falkenrath Forebear** {2}{B} — Creature — Vampire 3/1
> Flying
> This creature can't block.
> Whenever this creature deals combat damage to a player, create a Blood token.
> {B}, Sacrifice two Blood tokens: Return this card from your graveyard to the battlefield.

**P132b** — for `discard` the engine would bring:
**Hardened Academic** {R}{W} — Creature — Bird Cleric 2/1
> Flying, haste
> Discard a card: This creature gains lifelink until end of turn.
> Whenever one or more cards leave your graveyard, put a +1/+1 counter on target creature you control.

**P132c** — for `mill` the engine would bring:
**Visage of Dread // Dread Osseosaur** {1}{B} — Artifact // Creature — Dinosaur Skeleton Horror
> When this artifact enters, target opponent reveals their hand. You choose an artifact or creature card from it. That player discards that card.
> Craft with two creatures {5}{B} ({5}{B}, Exile this artifact, Exile the two from among creatures you control and/or creature cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace
> Whenever this creature enters or attacks, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P132d** — for `mill` the engine would bring:
**Discerning Taste** {2}{B} — Sorcery
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain life equal to the greatest power among creature cards put into your graveyard this way.

---

### C133
**Campus Renovation** {3}{R}{W} — Sorcery
> Return up to one target artifact or enchantment card from your graveyard to the battlefield. Exile the top two cards of your library. Until the end of your next turn, you may play those cards.

The engine says it looks for: `enchantments`, `artifacts`, `mill`

**P133a** — for `enchantments` the engine would bring:
**Spirit Loop** {1}{W} — Enchantment — Aura
> Enchant creature you control
> Whenever enchanted creature deals damage, you gain that much life.
> When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

**P133b** — for `enchantments` the engine would bring:
**Ferocity of the Wilds** {2}{R} — Enchantment
> Attacking non-Human creatures you control get +1/+0 and have trample.

**P133c** — for `mill` the engine would bring:
**Breaking // Entering** {U}{B} // {4}{B}{R} — Sorcery // Sorcery
> Target player mills eight cards.
> Fuse (You may cast one or both halves of this card from your hand.) // Put a creature card from a graveyard onto the battlefield under your control. It gains haste until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P133d** — for `mill` the engine would bring:
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

**P133e** — for `artifacts` the engine would bring:
**Manakin** {2} — Artifact Creature — Construct 1/1
> {T}: Add {C}.

**P133f** — for `artifacts` the engine would bring:
**Ojutai Monument** {3} — Artifact
> {T}: Add {W} or {U}.
> {4}{W}{U}: This artifact becomes a 4/4 white and blue Dragon artifact creature with flying until end of turn.

---

### C134
**Echoing Assault** {4}{R} — Enchantment
> Creature tokens you control have menace.
> Whenever you attack a player, choose target nontoken creature that's attacking that player. Create a token that's a copy of that creature, except it's 1/1. The token enters tapped and attacking that player. Sacrifice it at the beginning of the next end step.

The engine says it looks for: `attack-trigger`, `etb`, `tokens`

**P134a** — for `attack-trigger` the engine would bring:
**The Motherlode, Excavator** {3}{R}{R} — Legendary Artifact Creature — Robot 5/5
> When The Motherlode enters, choose target opponent. You get an amount of {E} (energy counters) equal to the number of nonbasic lands that player controls.
> Whenever The Motherlode attacks, you may pay {E}{E}{E}{E}. When you do, destroy target nonbasic land defending player controls, and creatures that player controls without flying can't block this turn.

**P134b** — for `attack-trigger` the engine would bring:
**Goma Fada Vanguard** {1}{R} — Creature — Human Warrior 2/2
> Whenever this creature attacks, target creature an opponent controls with power less than or equal to the number of Warriors you control can't block this turn.

**P134c** — for `etb` the engine would bring:
**A.I.M. Synthoids** {2} — Artifact Creature — Robot Villain 1/3
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P134d** — for `etb` the engine would bring:
**Ecstatic Electromancer** {1}{U/R}{U/R} — Creature — Goblin Wizard 2/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever this creature enters or attacks, you may discard a card. If you do, draw a card.

**P134e** — for `tokens` the engine would bring:
**Chancellor of the Forge** {4}{R}{R}{R} — Creature — Phyrexian Giant 5/5
> You may reveal this card from your opening hand. If you do, at the beginning of the first upkeep, create a 1/1 red Phyrexian Goblin creature token with haste.
> When this creature enters, create X 1/1 red Phyrexian Goblin creature tokens with haste, where X is the number of creatures you control.

**P134f** — for `tokens` the engine would bring:
**Quartzwood Crasher** {2}{R}{R}{G} — Creature — Dinosaur Beast 6/6
> Trample
> Whenever one or more creatures you control with trample deal combat damage to a player, create an X/X green Dinosaur Beast creature token with trample, where X is the amount of damage those creatures dealt to that player.

---

### C135
**Arclight Phoenix** {3}{R} — Creature — Phoenix 3/2
> Flying, haste
> At the beginning of combat on your turn, if you've cast three or more instant and sorcery spells this turn, return this card from your graveyard to the battlefield.

The engine says it looks for: `spells`, `discard`, `mill`, `second-spell`

**P135a** — for `mill` the engine would bring:
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

**P135b** — for `mill` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

**P135c** — for `spells` the engine would bring:
**Rush of Adrenaline** {R} — Instant
> Target creature gets +2/+1 and gains trample until end of turn.

**P135d** — for `spells` the engine would bring:
**Invasion of Alara // Awaken the Maelstrom** {W}{U}{B}{R}{G} — Battle — Siege // Sorcery
> When this Siege enters, exile cards from the top of your library until you exile two nonland cards with mana value 4 or less. You may cast one of those two cards without paying its mana cost. Put one of them into your hand. Then put the other cards exiled this way on the bottom of your library in a random order. // Awaken the Maelstrom is all colors.
> Target player draws two cards. You may put an artifact card from your hand onto the battlefield. Create a token that's a copy of a permanent you control. Distribute three +1/+1 counters among one, two, or three creatures you control. Destroy target permanent an opponent controls.

**P135e** — for `discard` the engine would bring:
**Inti, Seneschal of the Sun** {1}{R} — Legendary Creature — Human Knight 2/2
> Whenever you attack, you may discard a card. When you do, put a +1/+1 counter on target attacking creature. It gains trample until end of turn.
> Whenever you discard one or more cards, exile the top card of your library. You may play that card until your next end step.

**P135f** — for `discard` the engine would bring:
**Subira, Tulzidi Caravanner** {2}{R} — Legendary Creature — Human Shaman 2/3
> Haste
> {1}: Another target creature with power 2 or less can't be blocked this turn.
> {1}{R}, {T}, Discard your hand: Until end of turn, whenever a creature you control with power 2 or less deals combat damage to a player, draw a card.

---

### C136
**Delete** {X}{R}{R} — Sorcery
> Delete deals X damage to each nonartifact creature and each player.

The engine says it looks for: `has:artifact+creature`

**P136a** — for `has:artifact+creature` the engine would bring:
**Prophet of the Peak** {6} — Artifact Creature — Cat 5/5
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P136b** — for `has:artifact+creature` the engine would bring:
**Skyclaw Thrash** {3}{U}{R} — Artifact Creature — Lizard Warrior 4/4
> Whenever this creature attacks, flip a coin. If you win the flip, this creature gets +1/+1 and gains flying until end of turn.

---

### C137
**Ghost of Illyria** {3}{W} — Creature — Elemental Spirit 3/3
> Flying
> When this creature enters, exile up to one other target nonland permanent you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `etb`

**P137a** — for `etb` the engine would bring:
**Elite Guardmage** {2}{W}{U} — Creature — Human Wizard 2/3
> Flying
> When this creature enters, you gain 3 life and draw a card.

**P137b** — for `etb` the engine would bring:
**Medicine Runner** {1}{G/W} — Creature — Elf Cleric 2/1
> When this creature enters, you may remove a counter from target permanent.

---

### C138
**Hungry for More** {B}{R} — Sorcery
> Create a 3/1 black and red Vampire creature token with trample, lifelink, and haste. Sacrifice it at the beginning of the next end step.
> Flashback {1}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `sac-outlet`, `discard`, `mill`

**P138a** — for `discard` the engine would bring:
**Inti, Seneschal of the Sun** {1}{R} — Legendary Creature — Human Knight 2/2
> Whenever you attack, you may discard a card. When you do, put a +1/+1 counter on target attacking creature. It gains trample until end of turn.
> Whenever you discard one or more cards, exile the top card of your library. You may play that card until your next end step.

**P138b** — for `discard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P138c** — for `sac-outlet` the engine would bring:
**Bag of Devouring** {B} — Artifact
> Whenever you sacrifice another nontoken artifact or creature, exile it.
> {2}, {T}, Sacrifice another artifact or creature: Draw a card.
> {3}, {T}, Sacrifice this artifact: Roll a d10. Return up to X cards from among cards exiled with this artifact to their owners' hands, where X is the result.

**P138d** — for `sac-outlet` the engine would bring:
**Spark Reaper** {2}{B} — Creature — Zombie 2/3
> {3}, Sacrifice a creature or planeswalker: You gain 1 life and draw a card.

**P138e** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P138f** — for `mill` the engine would bring:
**Memory Sluice** {U/B} — Sorcery
> Target player mills four cards.
> Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

---

### C139
**Canopy Cover** {1}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't be blocked except by creatures with flying or reach.
> Enchanted creature can't be the target of spells or abilities your opponents control.

The engine says it looks for: `saboteur`

**P139a** — for `saboteur` the engine would bring:
**Trygon Predator** {1}{G}{U} — Creature — Beast 2/3
> Flying
> Whenever this creature deals combat damage to a player, you may destroy target artifact or enchantment that player controls.

**P139b** — for `saboteur` the engine would bring:
**Glint-Eye Nephilim** {U}{B}{R}{G} — Creature — Nephilim 2/2
> Whenever this creature deals combat damage to a player, draw that many cards.
> {1}, Discard a card: This creature gets +1/+1 until end of turn.

---

### C140
**Llanowar Mentor** {G} — Creature — Elf Spellshaper 1/1
> {G}, {T}, Discard a card: Create a 1/1 green Elf Druid creature token named Llanowar Elves. It has "{T}: Add {G}."

The engine says it looks for: `graveyard-ability`

**P140a** — for `graveyard-ability` the engine would bring:
**Final Frontier** {2}{G} — Sorcery
> Search your library for a basic land card or Planet card, put it onto the battlefield tapped, then shuffle.
> Beam me up {1}{G} (You may cast this card from your graveyard for {1}{G} if you also return a creature you control to its owner's hand. Then exile this spell.)

**P140b** — for `graveyard-ability` the engine would bring:
**Ghoulcaller's Harvest** {B}{G} — Sorcery
> Create X 2/2 black Zombie creature tokens with decayed, where X is half the number of creature cards in your graveyard, rounded up. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)
> Flashback {3}{B}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C141
**Bristlebane Battler** {1}{G} — Creature — Kithkin Soldier 6/6
> Trample, ward {2}
> This creature enters with five -1/-1 counters on it.
> Whenever another creature you control enters while this creature has a -1/-1 counter on it, remove a -1/-1 counter from this creature.

The engine says it looks for: `etb`, `tokens`

**P141a** — for `tokens` the engine would bring:
**Sosuke's Summons** {2}{G} — Sorcery
> Create two 1/1 green Snake creature tokens.
> Whenever a nontoken Snake you control enters, you may return this card from your graveyard to your hand.

**P141b** — for `tokens` the engine would bring:
**Return from the Wilds** {2}{G} — Sorcery
> Choose two —
> • Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> • Create a 1/1 white Human creature token.
> • Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P141c** — for `etb` the engine would bring:
**Head of the Homestead** {3}{G/W}{G/W} — Creature — Rabbit Citizen 3/2
> When this creature enters, create two 1/1 white Rabbit creature tokens.

**P141d** — for `etb` the engine would bring:
**Leonin Armorguard** {2}{G}{W} — Creature — Cat Soldier 3/3
> When this creature enters, creatures you control get +1/+1 until end of turn.

---

### C142
**The Sword of Kahless** {4} — Legendary Artifact — Equipment
> Equipped creature gets +2/+2 and has "Whenever this creature attacks, look at the top five cards of your library. You may put a Klingon or Warrior creature card from among them onto the battlefield. Put the rest on the bottom of your library in a random order."
> Equip {2}

The engine says it looks for: `tribe-warrior|klingon`

**P142a** — for `tribe-warrior|klingon` the engine would bring:
**Oakgnarl Warrior** {5}{G}{G} — Creature — Treefolk Warrior 5/7
> Vigilance, trample

**P142b** — for `tribe-warrior|klingon` the engine would bring:
**Oketra's Avenger** {1}{W} — Creature — Human Warrior 3/1
> You may exert this creature as it attacks. When you do, prevent all combat damage that would be dealt to it this turn. (An exerted creature won't untap during your next untap step.)

---

### C143
**Zaffai and the Tempests** {5}{U}{R} — Legendary Creature — Human Bard Sorcerer 5/7
> Once during each of your turns, you may cast an instant or sorcery spell from your hand without paying its mana cost.

The engine says it looks for: `spells`

**P143a** — for `spells` the engine would bring:
**Bedevil** {B}{B}{R} — Instant
> Destroy target artifact, creature, or planeswalker.

**P143b** — for `spells` the engine would bring:
**Mizzix's Mastery** {3}{R} — Sorcery
> Exile target card that's an instant or sorcery from your graveyard. For each card exiled this way, copy it, and you may cast the copy without paying its mana cost. Exile Mizzix's Mastery.
> Overload {5}{R}{R}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

---

### C144
**Arms Dealer** {2}{R} — Creature — Goblin Rogue 1/1
> {1}{R}, Sacrifice a Goblin: This creature deals 4 damage to target creature.

The engine says it looks for: `sacrifice`, `tribe-goblin`, `tokens`

**P144a** — for `sacrifice` the engine would bring:
**Dwarven Reinforcements** {3}{R} — Sorcery
> Create two 2/1 red Dwarf Berserker creature tokens.
> Foretell {1}{R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

**P144b** — for `sacrifice` the engine would bring:
**Ognis, the Dragon's Lash** {1}{B/R}{R}{R/G} — Legendary Creature — Lizard Warrior 3/3
> Haste
> Whenever a creature you control with haste attacks, create a tapped Treasure token.

**P144c** — for `tokens` the engine would bring:
**Captain Janeway, Endgame** {1}{U}{R}{W} — Legendary Creature — Human Officer 3/3
> Whenever one or more Officers you control deal combat damage to a player, you draw a card and create a 1/1 red Officer creature token.
> {2}, Tap an untapped creature you control: Captain Janeway can't be blocked this turn.

**P144d** — for `tokens` the engine would bring:
**Research // Development** {G}{U} // {3}{U}{R} — Instant // Instant
> Shuffle up to four cards you own from outside the game into your library. // Create a 3/1 red Elemental creature token unless any opponent has you draw a card. Repeat this process two more times.

**P144e** — for `tribe-goblin` the engine would bring:
**Goblin War Buggy** {1}{R} — Creature — Goblin 2/2
> Haste
> Echo {1}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

**P144f** — for `tribe-goblin` the engine would bring:
**Mogg Fanatic** {R} — Creature — Goblin 1/1
> Sacrifice this creature: It deals 1 damage to any target.

---

### C145
**Seasoned Cryomancer** {1}{U}{U} — Creature — Human Wizard 2/2
> When this creature enters, draw two cards, then discard two cards. When you discard one or more nonland cards this way, tap up to that many target creatures and put a stun counter on each of them.
> {3}{U}{U}, Exile this card from your graveyard: Draw two cards.

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P145a** — for `graveyard-ability` the engine would bring:
**Controvert** {2}{U}{U} — Instant
> Counter target spell.
> Recover {2}{U}{U} (When a creature is put into your graveyard from the battlefield, you may pay {2}{U}{U}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

**P145b** — for `graveyard-ability` the engine would bring:
**Twinned Vision** {1}{U/R} — Instant
> Draw a card. If this spell wasn't cast from your hand, draw two cards instead.
> Flashback—{1}{U/R}{U/R}, Discard a card. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P145c** — for `mill` the engine would bring:
**Ballad of the Black Flag** {1}{U}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III — Mill three cards. You may put a historic card from among them into your hand. (Artifacts, legendaries, and Sagas are historic.)
> IV — Historic spells you cast this turn cost {2} less to cast.

**P145d** — for `mill` the engine would bring:
**Monstrous War-Leech** {3}{B} — Creature — Leech Horror */*
> Kicker {U} (You may pay an additional {U} as you cast this spell.)
> As this creature enters, if it was kicked, mill four cards. (To mill a card, put the top card of your library into your graveyard.)
> Monstrous War-Leech's power and toughness are each equal to the greatest mana value among cards in your graveyard.

**P145e** — for `discard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P145f** — for `discard` the engine would bring:
**Hazoret's Monument** {3} — Legendary Artifact
> Red creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, you may discard a card. If you do, draw a card.

---

### C146
**Infernal Captor** {3}{R} — Creature — Devil Rogue 3/3
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, gain control of target artifact or creature until end of turn. Untap that permanent. It gains haste until end of turn.

The engine says it looks for: `sac-outlet`, `tokens`, `death-trigger`

**P146a** — for `death-trigger` the engine would bring:
**Murderous Redcap** {2}{B/R}{B/R} — Creature — Goblin Assassin 2/2
> When this creature enters, it deals damage equal to its power to any target.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P146b** — for `death-trigger` the engine would bring:
**Nearheath Stalker** {4}{R} — Creature — Vampire Rogue 4/1
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P146c** — for `tokens` the engine would bring:
**Akroan Crusader** {R} — Creature — Human Soldier 1/1
> Heroic — Whenever you cast a spell that targets this creature, create a 1/1 red Soldier creature token with haste. (It can attack and {T} as soon as it comes under your control.)

**P146d** — for `tokens` the engine would bring:
**Sprouting Thrinax** {B}{R}{G} — Creature — Lizard 3/3
> When this creature dies, create three 1/1 green Saproling creature tokens.

**P146e** — for `sac-outlet` the engine would bring:
**Reckless Abandon** {R} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Reckless Abandon deals 4 damage to any target.

**P146f** — for `sac-outlet` the engine would bring:
**Tar Pitcher** {3}{R} — Creature — Goblin Shaman 2/2
> {T}, Sacrifice a Goblin: This creature deals 2 damage to any target.

---

### C147
**Saheeli's Artistry** {4}{U}{U} — Sorcery
> Choose one or both —
> • Create a token that's a copy of target artifact.
> • Create a token that's a copy of target creature, except it's an artifact in addition to its other types.

The engine says it looks for: `etb`, `artifacts`

**P147a** — for `artifacts` the engine would bring:
**Filigree Sages** {3}{U} — Artifact Creature — Vedalken Wizard 2/3
> {2}{U}: Untap target artifact.

**P147b** — for `artifacts` the engine would bring:
**Ichorclaw Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this creature becomes blocked, it gets +2/+2 until end of turn.

**P147c** — for `etb` the engine would bring:
**Drunau Corpse Trawler** {3}{U} — Creature — Zombie 1/1
> When this creature enters, create a 2/2 black Zombie creature token.
> {2}{B}: Target Zombie gains deathtouch until end of turn.

**P147d** — for `etb` the engine would bring:
**Fogwalker** {1}{U} — Creature — Spirit 1/3
> Skulk (This creature can't be blocked by creatures with greater power.)
> When this creature enters, target creature an opponent controls doesn't untap during its controller's next untap step.

---

### C148
**Tinybones, Trinket Thief** {1}{B} — Legendary Creature — Skeleton Rogue 1/2
> At the beginning of each end step, if an opponent discarded a card this turn, you draw a card and you lose 1 life.
> {4}{B}{B}: Each opponent with no cards in hand loses 10 life.

The engine says it looks for: `opp-discard`

**P148a** — for `opp-discard` the engine would bring:
**Corpse Traders** {3}{B} — Creature — Human Rogue 3/3
> {2}{B}, Sacrifice a creature: Target opponent reveals their hand. You choose a card from it. That player discards that card. Activate only as a sorcery.

**P148b** — for `opp-discard` the engine would bring:
**Tasigur's Cruelty** {5}{B} — Sorcery
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> Each opponent discards two cards.

---

### C149
**Demonic Collusion** {3}{B}{B} — Sorcery
> Buyback—Discard two cards. (You may discard two cards in addition to any other costs as you cast this spell. If you do, put this card into your hand as it resolves.)
> Search your library for a card, put that card into your hand, then shuffle.

The engine says it looks for: `graveyard-ability`

**P149a** — for `graveyard-ability` the engine would bring:
**Recursive Recruitment** {2}{U}{B} — Sorcery
> Create two 2/2 colorless Wizard Soldier creature tokens named Cadet. If this spell was cast from a graveyard, put a +1/+1 counter on each of them for every three cards in your graveyard.
> Flashback {6}{U}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P149b** — for `graveyard-ability` the engine would bring:
**Grave-Shell Scarab** {2}{B}{G}{G} — Creature — Insect 4/4
> {1}, Sacrifice this creature: Draw a card.
> Dredge 1 (If you would draw a card, you may mill a card instead. If you do, return this card from your graveyard to your hand.)

---

### C150
**Skirk Alarmist** {1}{R} — Creature — Human Wizard 1/2
> Haste
> {T}: Turn target face-down creature you control face up. At the beginning of the next end step, sacrifice it.

The engine says it looks for: `morph`

**P150a** — for `morph` the engine would bring:
**Lumbering Laundry** {5} — Artifact Creature — Golem 4/5
> {2}: Until end of turn, you may look at face-down creatures you don't control any time.
> Disguise {5} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P150b** — for `morph` the engine would bring:
**Disturbing Mirth** {B}{R} — Enchantment
> When this enchantment enters, you may sacrifice another enchantment or creature. If you do, draw two cards.
> When you sacrifice this enchantment, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

---

### C151
**Gitaxian Anatomist** {3}{U} — Creature — Phyrexian Wizard 2/5
> When this creature enters, you may tap it. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `poison`, `minus-counters`

**P151a** — for `minus-counters` the engine would bring:
**Serrated Biskelion** {3} — Artifact Creature — Construct 2/2
> {T}: Put a -1/-1 counter on this creature and a -1/-1 counter on target creature.

**P151b** — for `minus-counters` the engine would bring:
**Loch Mare** {1}{U} — Creature — Horse Serpent 4/5
> This creature enters with three -1/-1 counters on it.
> {1}{U}, Remove a counter from this creature: Draw a card.
> {2}{U}, Remove two counters from this creature: Tap target creature. Put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

**P151c** — for `counters` the engine would bring:
**Donatello, Way with Machines** {2}{U} — Legendary Creature — Mutant Ninja Turtle 1/2
> Flying
> Whenever an artifact you control enters, put a +1/+1 counter on Donatello.

**P151d** — for `counters` the engine would bring:
**Storm Fleet Aerialist** {1}{U} — Creature — Human Pirate 1/2
> Flying
> Raid — This creature enters with a +1/+1 counter on it if you attacked this turn.

**P151e** — for `poison` the engine would bring:
**Myr Convert** {2} — Artifact Creature — Phyrexian Myr 2/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> {T}, Pay 2 life: Add one mana of any color.

**P151f** — for `poison` the engine would bring:
**Prologue to Phyresis** {1}{U} — Instant
> Each opponent gets a poison counter.
> Draw a card.

---

### C152
**Chivalric Alliance** {1}{W} — Enchantment
> Whenever you attack with two or more creatures, draw a card.
> {2}, Discard a card: Create a 2/2 white and blue Knight creature token with vigilance.

The engine says it looks for: `graveyard-ability`

**P152a** — for `graveyard-ability` the engine would bring:
**Summon the School** {3}{W} — Kindred Sorcery — Merfolk
> Create two 1/1 blue Merfolk Wizard creature tokens.
> Tap four untapped Merfolk you control: Return this card from your graveyard to your hand.

**P152b** — for `graveyard-ability` the engine would bring:
**Dragon Scales** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+2 and has vigilance.
> When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

---

### C153
**Rammas Echor, Ancient Shield** {3}{W} — Legendary Artifact
> Whenever you cast your second spell each turn, draw a card, then create a 0/3 white Wall creature token with defender.
> At the beginning of combat on your turn, creatures you control with defender gain exalted until end of turn. (Whenever a creature you control attacks alone, it gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

The engine says it looks for: `second-spell`, `defender`

**P153a** — for `defender` the engine would bring:
**Plumeveil** {W/U}{W/U}{W/U} — Creature — Elemental 4/4
> Flash
> Defender, flying

**P153b** — for `defender` the engine would bring:
**Benevolent Ancestor** {2}{W} — Creature — Spirit 0/4
> Defender (This creature can't attack.)
> {T}: Prevent the next 1 damage that would be dealt to any target this turn.

**P153c** — for `second-spell` the engine would bring:
**Piercing Light** {W} — Instant
> Piercing Light deals 2 damage to target attacking or blocking creature. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P153d** — for `second-spell` the engine would bring:
**Loran's Escape** {W} — Instant
> Target artifact or creature gains hexproof and indestructible until end of turn. Scry 1.

---

### C154
**Shang-Chi, Master of Kung Fu** {1}{G} — Legendary Creature — Human Warrior Hero 2/2
> You may activate abilities of creatures you control as though those creatures had haste.
> {T}: Add two mana of any one color. Spend this mana only to activate abilities of creature sources.

The engine says it looks for: `tap-ability`

**P154a** — for `tap-ability` the engine would bring:
**Paradise Druid** {1}{G} — Creature — Elf Druid 2/1
> This creature has hexproof as long as it's untapped. (It can't be the target of spells or abilities your opponents control.)
> {T}: Add one mana of any color.

**P154b** — for `tap-ability` the engine would bring:
**Xenobotanist** {1}{G} — Creature — Vulcan Scientist 1/3
> {T}: Add one mana of any color.

---

### C155
**Toshiro Umezawa** {1}{B}{B} — Legendary Creature — Human Samurai 2/2
> Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
> Whenever a creature an opponent controls dies, you may cast target instant card from your graveyard. If that spell would be put into a graveyard, exile it instead.

The engine says it looks for: `has:instant`, `removal`

**P155a** — for `removal` the engine would bring:
**Hezrou // Demonic Stench** {5}{B}{B} // {B} — Creature — Frog Demon // Instant — Adventure 6/6
> Whenever one or more creatures you control become blocked, each blocking creature gets -1/-1 until end of turn. // Each creature that blocked this turn gets -1/-1 until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P155b** — for `removal` the engine would bring:
**Wick's Patrol** {4}{B}{B} — Creature — Rat Warlock 5/3
> When this creature enters, mill three cards. When you do, target creature an opponent controls gets -X/-X until end of turn, where X is the greatest mana value among cards in your graveyard.

**P155c** — for `has:instant` the engine would bring:
**Afflict** {2}{B} — Instant
> Target creature gets -1/-1 until end of turn.
> Draw a card.

**P155d** — for `has:instant` the engine would bring:
**Shadow Prophecy** {2}{B} — Instant
> Domain — Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to two of them into your hand and the rest into your graveyard. You lose 2 life.

---

### C156
**Slumbering Dragon** {R} — Creature — Dragon 3/3
> Flying
> This creature can't attack or block unless it has five or more +1/+1 counters on it.
> Whenever a creature attacks you or a planeswalker you control, put a +1/+1 counter on this creature.

The engine says it looks for: `counters`, `proliferate`

**P156a** — for `proliferate` the engine would bring:
**Volt Charge** {2}{R} — Instant
> Volt Charge deals 3 damage to any target. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P156b** — for `proliferate` the engine would bring:
**Staff of Compleation** {3} — Artifact
> {T}, Pay 1 life: Destroy target permanent you own.
> {T}, Pay 2 life: Add one mana of any color.
> {T}, Pay 3 life: Proliferate.
> {T}, Pay 4 life: Draw a card.
> {5}: Untap this artifact.

**P156c** — for `counters` the engine would bring:
**Zuko, Seeking Honor** {2}{B/R} — Legendary Creature — Human Noble 2/2
> Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
> Whenever you cast a noncreature spell, Zuko gains first strike until end of turn.
> Whenever Zuko deals combat damage to a player, put a +1/+1 counter on him.

**P156d** — for `counters` the engine would bring:
**Tenth District Legionnaire** {R}{W} — Creature — Human Soldier 2/2
> Haste
> Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature, then scry 1.

---

### C157
**Light of the Legion** {4}{W}{W} — Creature — Angel 5/5
> Flying
> Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
> When this creature dies, put a +1/+1 counter on each white creature you control.

The engine says it looks for: `sac-outlet`, `has:creature+white`

**P157a** — for `has:creature+white` the engine would bring:
**Loyal Warhound** {1}{W} — Creature — Dog 3/1
> Vigilance
> When this creature enters, if an opponent controls more lands than you, search your library for a basic Plains card, put it onto the battlefield tapped, then shuffle.

**P157b** — for `has:creature+white` the engine would bring:
**Keen-Eyed Archers** {2}{W} — Creature — Elf Archer 2/2
> Reach (This creature can block creatures with flying.)

**P157c** — for `sac-outlet` the engine would bring:
**Hidden Stockpile** {W}{B} — Enchantment
> Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
> {1}, Sacrifice a creature: Scry 1.

**P157d** — for `sac-outlet` the engine would bring:
**Pious Evangel // Wayward Disciple** {2}{W} — Creature — Human Cleric // Creature — Human Cleric 2/2
> Whenever this creature or another creature you control enters, you gain 1 life.
> {2}, {T}, Sacrifice another permanent: Transform this creature. // Whenever this creature or another creature you control dies, target opponent loses 1 life and you gain 1 life.

---

### C158
**Legion Extruder** {1}{R} — Artifact
> When this artifact enters, it deals 2 damage to any target.
> {2}, {T}, Sacrifice another artifact: Create a 3/3 colorless Golem artifact creature token.

The engine says it looks for: `artifacts`, `has:card+treasure|food|clues`

**P158a** — for `has:card+treasure|food|clues` the engine would bring:
**Rose Room Treasurer** {3}{R} — Creature — Ogre Warrior 4/3
> Alliance — Whenever another creature you control enters, create a Treasure token if this is the first or second time this ability has resolved this turn. Otherwise, you may pay {X}. When you do, this creature deals X damage to any target.

**P158b** — for `has:card+treasure|food|clues` the engine would bring:
**Magda, the Hoardmaster** {1}{R} — Legendary Creature — Dwarf Berserker 2/2
> Whenever you commit a crime, create a tapped Treasure token. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
> Sacrifice three Treasures: Create a 4/4 red Scorpion Dragon creature token with flying and haste. Activate only as a sorcery.

**P158c** — for `artifacts` the engine would bring:
**Necropede** {2} — Artifact Creature — Phyrexian Insect 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, you may put a -1/-1 counter on target creature.

**P158d** — for `artifacts` the engine would bring:
**Tormod's Cryptkeeper** {3} — Artifact Creature — Golem 3/2
> Vigilance
> {T}, Sacrifice this creature: Exile target player's graveyard.

---

### C159
**Wumpus Aberration** {3}{G} — Creature — Eldrazi Beast 6/6
> Devoid (This card has no color.)
> When you cast this spell, if {C} wasn't spent to cast it, target opponent may put a creature card from their hand onto the battlefield.
> Trample

The engine says it looks for: `colorless-mana`

**P159a** — for `colorless-mana` the engine would bring:
**Su-Chi** {4} — Artifact Creature — Construct 4/4
> When this creature dies, add {C}{C}{C}{C}.

**P159b** — for `colorless-mana` the engine would bring:
**Yavimaya Bloomsage // Channel** {2}{G} // {G}{G} — Creature — Dryad Druid // Sorcery 2/2
> At the beginning of your end step, put a +1/+1 counter on target creature you control. Then if that creature has power 7 or greater, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Until end of turn, any time you could activate a mana ability, you may pay 1 life. If you do, add {C}.

---

### C160
**Beifong's Bounty Hunters** {2}{B}{G} — Creature — Human Mercenary 4/4
> Whenever a nonland creature you control dies, earthbend X, where X is that creature's power. (Target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

The engine says it looks for: `tokens`, `sac-outlet`

**P160a** — for `sac-outlet` the engine would bring:
**Falkenrath Aristocrat** {2}{B}{R} — Creature — Vampire Noble 4/1
> Flying, haste
> Sacrifice a creature: This creature gains indestructible until end of turn. If the sacrificed creature was a Human, put a +1/+1 counter on this creature.

**P160b** — for `sac-outlet` the engine would bring:
**Rescue from the Underworld** {4}{B} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Choose target creature card in your graveyard. Return that card and the sacrificed card to the battlefield under your control at the beginning of your next upkeep. Exile Rescue from the Underworld.

**P160c** — for `tokens` the engine would bring:
**Chrome Replicator** {5} — Artifact Creature — Construct 4/4
> When this creature enters, if you control two or more nonland, nontoken permanents with the same name as one another, create a 4/4 colorless Construct artifact creature token.

**P160d** — for `tokens` the engine would bring:
**Birthing Hulk** {6}{G} — Creature — Eldrazi Drone 5/4
> Devoid (This card has no color.)
> When this creature enters, create two 1/1 colorless Eldrazi Scion creature tokens. They have "Sacrifice this token: Add {C}." ({C} represents colorless mana.)
> {1}{C}: Regenerate this creature.

---

### C161
**Utrom Monitor** {4}{U} — Artifact Creature — Utrom Scientist 3/3
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> Flying (This creature can't be blocked except by creatures with flying or reach.)

The engine says it looks for: `artifacts`

**P161a** — for `artifacts` the engine would bring:
**Invasion Submersible** {2}{U} — Artifact — Vehicle 0/0
> When this Vehicle enters, return up to one other target nonland permanent to its owner's hand.
> Exhaust — Waterbend {3}: This Vehicle becomes an artifact creature. Put three +1/+1 counters on it. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}. Activate each exhaust ability only once.)

**P161b** — for `artifacts` the engine would bring:
**Trespassing Souleater** {3} — Artifact Creature — Phyrexian Construct 2/2
> {U/P}: This creature can't be blocked this turn. ({U/P} can be paid with either {U} or 2 life.)

---

### C162
**Shortcut Seeker** {3}{U} — Creature — Human Rogue 2/5
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `venture`, `evasion-granting`

**P162a** — for `venture` the engine would bring:
**Bar the Gate** {2}{U} — Instant
> Counter target creature or planeswalker spell. Venture into the dungeon. (Enter the first room or advance to the next room.)

**P162b** — for `venture` the engine would bring:
**Displacer Beast** {2}{U} — Creature — Cat Beast 3/2
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Displacement — {3}{U}: Return this creature to its owner's hand.

**P162c** — for `evasion-granting` the engine would bring:
**Take Flight** {3}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+0 and has flying and "Whenever this creature attacks, draw a card."

**P162d** — for `evasion-granting` the engine would bring:
**Wings of Hope** {W}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+3 and has flying.

---

### C163
**Okoye, Dora Milaje Leader** {3}{W} — Legendary Creature — Human Warrior Hero 3/2
> When Okoye enters, create two 1/1 white Soldier creature tokens.
> Attacking creature tokens you control have first strike.

The engine says it looks for: `tokens`

**P163a** — for `tokens` the engine would bring:
**Ratadrabik of Urborg** {2}{W}{B} — Legendary Creature — Zombie Wizard 3/3
> Vigilance, ward {2}
> Other Zombies you control have vigilance.
> Whenever another legendary creature you control dies, create a token that's a copy of that creature, except it's not legendary and it's a 2/2 black Zombie in addition to its other colors and types.

**P163b** — for `tokens` the engine would bring:
**Hallowed Spiritkeeper** {1}{W}{W} — Creature — Avatar 3/2
> Vigilance
> When this creature dies, create X 1/1 white Spirit creature tokens with flying, where X is the number of creature cards in your graveyard.

---

### C164
**Nita, Forum Conciliator** {1}{W}{B} — Legendary Creature — Human Advisor 2/3
> Whenever you cast a spell you don't own, put a +1/+1 counter on each creature you control.
> {2}, Sacrifice another creature: Exile target instant or sorcery card from an opponent's graveyard. You may cast it this turn, and mana of any type can be spent to cast that spell. If that spell would be put into a graveyard, exile it instead. Activate only as a sorcery.

The engine says it looks for: `death-trigger`, `tokens`, `steal`

**P164a** — for `steal` the engine would bring:
**Helm of Obedience** {4} — Artifact
> {X}, {T}: Target opponent mills a card, then repeats this process until a creature card or X cards have been put into their graveyard this way, whichever comes first. If one or more creature cards were put into that graveyard this way, sacrifice this artifact and put one of them onto the battlefield under your control. X can't be 0.

**P164b** — for `steal` the engine would bring:
**Flash Conscription** {5}{R} — Instant
> Untap target creature and gain control of it until end of turn. That creature gains haste until end of turn. If {W} was spent to cast this spell, the creature gains "Whenever this creature deals combat damage, you gain that much life" until end of turn.

**P164c** — for `death-trigger` the engine would bring:
**Martyr for the Cause** {1}{W} — Creature — Human Soldier 2/2
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P164d** — for `death-trigger` the engine would bring:
**Deathknell Berserker** {1}{B} — Creature — Elf Berserker 2/2
> When this creature dies, if its power was 3 or greater, create a 2/2 black Zombie Berserker creature token.

**P164e** — for `tokens` the engine would bring:
**Vanguard of Brimaz** {W}{W} — Creature — Cat Soldier 2/2
> Vigilance
> Heroic — Whenever you cast a spell that targets this creature, create a 1/1 white Cat Soldier creature token with vigilance.

**P164f** — for `tokens` the engine would bring:
**Abhorrent Overlord** {5}{B}{B} — Creature — Demon 6/6
> Flying
> When this creature enters, create a number of 1/1 black Harpy creature tokens with flying equal to your devotion to black. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)
> At the beginning of your upkeep, sacrifice a creature.

---

### C165
**Rienne, Angel of Rebirth** {2}{R}{G}{W} — Legendary Creature — Angel 5/4
> Flying
> Other multicolored creatures you control get +1/+0.
> Whenever another multicolored creature you control dies, return it to its owner's hand at the beginning of the next end step.

The engine says it looks for: `has:creature+gold`

**P165a** — for `has:creature+gold` the engine would bring:
**Ragemonger** {1}{B}{R} — Creature — Minotaur Shaman 2/3
> Minotaur spells you cast cost {B}{R} less to cast. This effect reduces only the amount of colored mana you pay. (For example, if you cast a Minotaur spell with mana cost {2}{R}, it costs {2} to cast.)

**P165b** — for `has:creature+gold` the engine would bring:
**Sumala Woodshaper** {2}{G}{W} — Creature — Elf Druid 2/1
> When this creature enters, look at the top four cards of your library. You may reveal a creature or enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

---

### C166
**Natural Emergence** {2}{R}{G} — Enchantment
> When this enchantment enters, return a red or green enchantment you control to its owner's hand.
> Lands you control are 2/2 creatures with first strike. They're still lands.

The engine says it looks for: `enchantments`

**P166a** — for `enchantments` the engine would bring:
**Ghitu War Cry** {2}{R} — Enchantment
> {R}: Target creature gets +1/+0 until end of turn.

**P166b** — for `enchantments` the engine would bring:
**The Hunger Tide Rises** {2}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III — Create a 1/1 black and green Insect creature token.
> IV — Sacrifice any number of creatures. Search your library and/or graveyard for a creature card with mana value less than or equal to the number of creatures sacrificed this way and put it onto the battlefield. If you search your library this way, shuffle.

---

### C167
**Blizzard Strix** {4}{U} — Snow Creature — Bird 3/2
> Flash
> Flying
> When this creature enters, if you control another snow permanent, exile target permanent other than this creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `snow`, `has:permanent+snow`, `etb`

**P167a** — for `has:permanent+snow` the engine would bring:
**Pilfering Hawk** {1}{U} — Snow Creature — Bird 1/2
> Flying
> {S}, {T}: Draw a card, then discard a card. ({S} can be paid with one mana from a snow source.)

**P167b** — for `has:permanent+snow` the engine would bring:
**Winter's Rest** {1}{U} — Snow Enchantment — Aura
> Enchant creature
> When this Aura enters, tap enchanted creature.
> As long as you control another snow permanent, enchanted creature doesn't untap during its controller's untap step.

**P167c** — for `etb` the engine would bring:
**Skyskipper Duo** {4}{U} — Creature — Bird Frog 3/3
> Flying
> When this creature enters, exile up to one other target creature you control. Return it to the battlefield under its owner's control at the beginning of the next end step.

**P167d** — for `etb` the engine would bring:
**Wormfang Drake** {2}{U} — Creature — Nightmare Drake 3/4
> Flying
> When this creature enters, sacrifice it unless you exile a creature you control other than this creature.
> When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

**P167e** — for `snow` the engine would bring:
**Replicating Ring** {3} — Snow Artifact
> {T}: Add one mana of any color.
> At the beginning of your upkeep, put a night counter on this artifact. Then if it has eight or more night counters on it, remove all of them and create eight colorless snow artifact tokens named Replicated Ring with "{T}: Add one mana of any color."

**P167f** — for `snow` the engine would bring:
**Frost Raptor** {2}{U} — Snow Creature — Bird 2/2
> Flying
> {S}{S}: This creature gains shroud until end of turn. ({S} can be paid with one mana from a snow source. A creature with shroud can't be the target of spells or abilities.)

---

### C168
**Enemy of Enlightenment** {5}{B} — Enchantment Creature — Demon 5/5
> Flying
> This creature gets -1/-1 for each card in your opponents' hands.
> At the beginning of your upkeep, each player discards a card.

The engine says it looks for: `opp-discard`

**P168a** — for `opp-discard` the engine would bring:
**Voices from the Void** {4}{B} — Sorcery
> Domain — Target player discards a card for each basic land type among lands you control.

**P168b** — for `opp-discard` the engine would bring:
**Malboro** {4}{B}{B} — Creature — Plant Horror 4/4
> Bad Breath — When this creature enters, each opponent discards a card, loses 2 life, and exiles the top three cards of their library.
> Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

---

### C169
**Yenna, Redtooth Regent** {2}{G}{W} — Legendary Creature — Elf Noble 4/4
> {2}, {T}: Choose target enchantment you control that doesn't have the same name as another permanent you control. Create a token that's a copy of it, except it isn't legendary. If the token is an Aura, untap Yenna, then scry 2. Activate only as a sorcery.

The engine says it looks for: `enchantments`, `auras`

**P169a** — for `auras` the engine would bring:
**Shimmerwilds Growth** {1}{G} — Enchantment — Aura
> Enchant land
> As this Aura enters, choose a color.
> Enchanted land is the chosen color.
> Whenever enchanted land is tapped for mana, its controller adds an additional one mana of the chosen color.

**P169b** — for `auras` the engine would bring:
**Cathar's Call** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has vigilance and "At the beginning of your end step, create a 1/1 white Human creature token."

**P169c** — for `enchantments` the engine would bring:
**Debtor's Pulpit** {4}{W} — Enchantment — Aura
> Enchant land
> Enchanted land has "{T}: Tap target creature."

**P169d** — for `enchantments` the engine would bring:
**Swift Reconfiguration** {W} — Enchantment — Aura
> Flash
> Enchant creature or Vehicle
> Enchanted permanent is a Vehicle artifact with crew 5 and it loses all other card types. (It's not a creature unless it's crewed.)

---

### C170
**Vault Robber** {1}{R} — Creature — Dwarf Rogue 1/3
> {1}, {T}, Exile a creature card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `graveyard`, `mill`, `discard`

**P170a** — for `mill` the engine would bring:
**Tomakul Scrapsmith** {2}{R} — Creature — Human Artificer 2/1
> When this creature enters, mill three cards. You may put an artifact card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P170b** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P170c** — for `graveyard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P170d** — for `graveyard` the engine would bring:
**Goblin Picker** {1}{R} — Creature — Goblin 2/2
> {R}, {T}, Discard a card: Draw a card.

**P170e** — for `discard` the engine would bring:
**Chase Stein, Runaway** {1}{R} — Legendary Creature — Human Hero 2/2
> {T}, Discard a card: Exile the top card of your library. Until the end of your next turn, you may play that card.

**P170f** — for `discard` the engine would bring:
**Chandra, Flame's Catalyst** {4}{R}{R} — Legendary Planeswalker — Chandra
> +1: Chandra deals 3 damage to each opponent.
> −2: You may cast target red instant or sorcery card from your graveyard. If that spell would be put into your graveyard, exile it instead.
> −8: Discard your hand, then draw seven cards. Until end of turn, you may cast spells from your hand without paying their mana costs.
