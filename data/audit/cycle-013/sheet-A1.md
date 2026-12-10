# Pairing audit cycle-013, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-013/A1.txt.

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

### C021
**Codie, Ravenous Codex** {3} — Legendary Artifact Creature — Book Construct 1/4
> Whenever you cast a prepared spell, copy it. You may choose new targets for the copy.
> {W}{U}{B}{R}{G}, {T}: Each creature you control becomes prepared. (Only creatures with prepare spells can become prepared.)

The engine says it looks for: `prepare`

**P021a** — for `prepare` the engine would bring:
**Blazing Firesinger // Seething Song** {2}{R} // {2}{R} — Creature — Dwarf Bard // Instant 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Add {R}{R}{R}{R}{R}.

**P021b** — for `prepare` the engine would bring:
**Void Extrapolator // Omit Variables** {1}{B} // {U/B} — Creature — Aetherborn Warlock // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> Threshold — This creature gets +1/+1 as long as there are seven or more cards in your graveyard. // Mill three cards. (Put the top three cards of your library into your graveyard.)

---

### C022
**Hawkeye's Shot** {4}{W} — Sorcery
> This spell costs {2} less to cast if it targets a tapped creature.
> Exile target creature.

The engine says it looks for: `tapper`

**P022a** — for `tapper` the engine would bring:
**Waxmane Baku** {2}{W} — Creature — Spirit 2/2
> Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
> {1}, Remove X ki counters from this creature: Tap X target creatures.

**P022b** — for `tapper` the engine would bring:
**Territorial Hammerskull** {2}{W} — Creature — Dinosaur 2/3
> Whenever this creature attacks, tap target creature an opponent controls.

---

### C023
**Thunderous Orator** {1}{W} — Creature — Kor Wizard 2/2
> Vigilance
> Whenever this creature attacks, it gains flying until end of turn if you control a creature with flying. The same is true for first strike, double strike, deathtouch, indestructible, lifelink, menace, and trample.

The engine says it looks for: `fliers`

**P023a** — for `fliers` the engine would bring:
**Kithkin Spellduster** {4}{W} — Creature — Kithkin Wizard 2/3
> Flying
> {1}{W}, Sacrifice this creature: Destroy target enchantment.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P023b** — for `fliers` the engine would bring:
**Resplendent Griffin** {1}{W}{U} — Creature — Griffin 2/2
> Flying
> Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
> Whenever this creature attacks, if you have the city's blessing, put a +1/+1 counter on it.

---

### C024
**Apothecary White** {3}{W} — Legendary Creature — Human Cleric 3/4
> Vigilance
> Whenever you attack, you create a Food token for each player being attacked. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {W}, {T}, Tap X untapped Foods you control: Create X 1/1 white Human creature tokens.

The engine says it looks for: `food`, `tokens`

**P024a** — for `tokens` the engine would bring:
**Phyrexian Awakening** {2}{W} — Enchantment
> When this enchantment enters, incubate 4. (Create an Incubator token with four +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Phyrexians you control have vigilance.

**P024b** — for `tokens` the engine would bring:
**Warrant // Warden** {W/U}{W/U} // {3}{W}{U} — Instant // Sorcery
> Put target attacking or blocking creature on top of its owner's library. // Create a 4/4 white and blue Sphinx creature token with flying and vigilance.

**P024c** — for `food` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P024d** — for `food` the engine would bring:
**Fortifying Provisions** {2}{W} — Enchantment
> Creatures you control get +0/+1.
> When this enchantment enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C025
**Master Piandao** {4}{W} — Legendary Creature — Human Warrior Ally 4/4
> First strike
> Whenever Master Piandao attacks, look at the top four cards of your library. You may reveal an Ally, Equipment, or Lesson card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `equipment`, `tribe-ally`, `lessons`

**P025a** — for `equipment` the engine would bring:
**Heavy Arbalest** {3} — Artifact — Equipment
> Equipped creature doesn't untap during its controller's untap step.
> Equipped creature has "{T}: This creature deals 2 damage to any target."
> Equip {4}

**P025b** — for `equipment` the engine would bring:
**Murderer's Axe** {4} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip—Discard a card.

**P025c** — for `lessons` the engine would bring:
**Restoration Seminar** {5}{W}{W} — Sorcery — Lesson
> Return target nonland permanent card from your graveyard to the battlefield.
> Paradigm (Then exile this spell. After you first resolve a spell with this name, you may cast a copy of it from exile without paying its mana cost at the beginning of each of your first main phases.)

**P025d** — for `lessons` the engine would bring:
**Yip Yip!** {W} — Instant — Lesson
> Target creature you control gets +2/+2 until end of turn. If that creature is an Ally, it also gains flying until end of turn.

**P025e** — for `tribe-ally` the engine would bring:
**Spawnbinder Mage** {3}{W} — Creature — Human Wizard Ally 2/4
> Cohort — {T}, Tap an untapped Ally you control: Tap target creature.

**P025f** — for `tribe-ally` the engine would bring:
**Makindi Aeronaut** {1}{W} — Creature — Kor Scout Ally 1/3
> Flying

---

### C026
**Skullmulcher** {4}{G} — Creature — Elemental 3/3
> Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
> When this creature enters, draw a card for each creature it devoured.

The engine says it looks for: `tokens`, `death-trigger`

**P026a** — for `tokens` the engine would bring:
**Abzan Ascendancy** {W}{B}{G} — Enchantment
> When this enchantment enters, put a +1/+1 counter on each creature you control.
> Whenever a nontoken creature you control dies, create a 1/1 white Spirit creature token with flying.

**P026b** — for `tokens` the engine would bring:
**Dance of the Tumbleweeds** {1}{G} — Sorcery
> Spree (Choose one or more additional costs.)
> + {1} — Search your library for a basic land card or a Desert card, put it onto the battlefield, then shuffle.
> + {3} — Create an X/X green Elemental creature token, where X is the number of lands you control.

**P026c** — for `death-trigger` the engine would bring:
**Mosswood Dreadknight // Dread Whispers** {1}{G} // {1}{B} — Creature — Human Knight // Sorcery — Adventure 3/2
> Trample
> When this creature dies, you may cast it from your graveyard as an Adventure until the end of your next turn. // You draw a card and you lose 1 life. (Then exile this card. You may cast the creature later from exile.)

**P026d** — for `death-trigger` the engine would bring:
**Conclave Mentor** {G}{W} — Creature — Centaur Cleric 2/2
> If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on that creature instead.
> When this creature dies, you gain life equal to its power.

---

### C027
**Oreskos Sun Guide** {1}{W} — Creature — Cat Monk 2/2
> Inspired — Whenever this creature becomes untapped, you gain 2 life.

The engine says it looks for: `untap`

**P027a** — for `untap` the engine would bring:
**DOT-7 Repair Squad** {3}{W} — Artifact Creature — Robot 3/3
> Flying
> {1}{W}: Untap target creature. Activate only as a sorcery and only once each turn.

**P027b** — for `untap` the engine would bring:
**Djeru's Resolve** {W} — Instant
> Untap target creature. Prevent all damage that would be dealt to it this turn.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C028
**Disturbed Burial** {1}{B} — Sorcery
> Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
> Return target creature card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P028a** — for `discard` the engine would bring:
**Haunted Dead** {3}{B} — Creature — Zombie 2/2
> When this creature enters, create a 1/1 white Spirit creature token with flying.
> {1}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P028b** — for `discard` the engine would bring:
**Bloodsoaked Altar** {4}{B}{B} — Artifact
> {T}, Pay 2 life, Discard a card, Sacrifice a creature: Create a 5/5 black Demon creature token with flying. Activate only as a sorcery.

**P028c** — for `mill` the engine would bring:
**Seedship Broodtender** {B}{G} — Creature — Insect Citizen 2/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{B}{G}, Sacrifice this creature: Return target creature or Spacecraft card from your graveyard to the battlefield. Activate only as a sorcery.

**P028d** — for `mill` the engine would bring:
**Crow of Dark Tidings** {2}{B} — Creature — Zombie Bird 2/1
> Flying
> When this creature enters or dies, mill two cards. (Put the top two cards of your library into your graveyard.)

**P028e** — for `graveyard` the engine would bring:
**Taigam, Sidisi's Hand** {3}{U}{B} — Legendary Creature — Human Wizard 3/4
> Skip your draw step.
> At the beginning of your upkeep, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> {B}, {T}, Exile X cards from your graveyard: Target creature gets -X/-X until end of turn.

**P028f** — for `graveyard` the engine would bring:
**Grim Bauble** {B} — Artifact
> When this artifact enters, target creature an opponent controls gets -2/-2 until end of turn.
> {2}{B}, {T}, Sacrifice this artifact: Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

---

### C029
**Warchanter Skald** {2}{W} — Creature — Dwarf Cleric 2/3
> Whenever this creature becomes tapped, if it's enchanted or equipped, create a 2/1 red Dwarf Berserker creature token.

The engine says it looks for: `equipment`

**P029a** — for `equipment` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

**P029b** — for `equipment` the engine would bring:
**Flayer Husk** {1} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Equip {2}

---

### C030
**Aron, Benalia's Ruin** {W}{W}{B} — Legendary Creature — Phyrexian Human 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {W}{B}, {T}, Sacrifice another creature: Put a +1/+1 counter on each creature you control.

The engine says it looks for: `death-trigger`, `tokens`

**P030a** — for `tokens` the engine would bring:
**Selesnya Guildmage** {G/W}{G/W} — Creature — Elf Wizard 2/2
> {3}{G}: Create a 1/1 green Saproling creature token.
> {3}{W}: Creatures you control get +1/+1 until end of turn.

**P030b** — for `tokens` the engine would bring:
**Lagomos, Hand of Hatred** {1}{B}{R} — Legendary Creature — Human Shaman 1/3
> At the beginning of combat on your turn, create a 2/1 red Elemental creature token with trample and haste. Sacrifice it at the beginning of the next end step.
> {T}: Search your library for a card, put it into your hand, then shuffle. Activate only if five or more creatures died this turn.

**P030c** — for `death-trigger` the engine would bring:
**Conclave Cavalier** {G}{G}{W}{W} — Creature — Centaur Knight 4/4
> Vigilance
> When this creature dies, create two 2/2 green and white Elf Knight creature tokens with vigilance.

**P030d** — for `death-trigger` the engine would bring:
**Fear of Lost Teeth** {B} — Enchantment Creature — Nightmare 1/1
> When this creature dies, it deals 1 damage to any target and you gain 1 life.

---

### C031
**Rat King, Pale Piper** {3}{B} — Legendary Creature — Rat Avatar 3/3
> Menace
> Whenever Rat King or another nontoken creature you control leaves the battlefield, create a 1/1 black Rat creature token.
> {2}, Sacrifice a token: Draw a card.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P031a** — for `sacrifice` the engine would bring:
**Minotaur, Roxxon CEO** {4}{B}{B} — Legendary Creature — Minotaur Villain 4/4
> Whenever Minotaur, Roxxon CEO or another nontoken creature dies, you create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

**P031b** — for `sacrifice` the engine would bring:
**Undying Malice** {B} — Instant
> Until end of turn, target creature gains "When this creature dies, return it to the battlefield tapped under its owner's control with a +1/+1 counter on it."

**P031c** — for `sac-outlet` the engine would bring:
**Hungry Ghoul** {1}{B} — Creature — Zombie 2/2
> {1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

**P031d** — for `sac-outlet` the engine would bring:
**Phyrexian Altar** {3} — Artifact
> Sacrifice a creature: Add one mana of any color.

---

### C032
**Fireblade Artist** {B}{R} — Creature — Human Shaman 2/2
> Haste
> At the beginning of your upkeep, you may sacrifice a creature. When you do, this creature deals 2 damage to target opponent or planeswalker.

The engine says it looks for: `tokens`, `death-trigger`

**P032a** — for `tokens` the engine would bring:
**You See a Pair of Goblins** {2}{R} — Instant
> Choose one —
> • Charge Them — Creatures you control get +2/+0 until end of turn.
> • Befriend Them — Create two 1/1 red Goblin creature tokens.

**P032b** — for `tokens` the engine would bring:
**Heroic Reinforcements** {2}{R}{W} — Sorcery
> Create two 1/1 white Soldier creature tokens. Until end of turn, creatures you control get +1/+1 and gain haste. (They can attack and {T} this turn.)

**P032c** — for `death-trigger` the engine would bring:
**Knight of the Last Breath** {5}{W}{B} — Creature — Giant Knight 4/4
> {3}, Sacrifice another nontoken creature: Create a 1/1 white and black Spirit creature token with flying.
> Afterlife 3 (When this creature dies, create three 1/1 white and black Spirit creature tokens with flying.)

**P032d** — for `death-trigger` the engine would bring:
**Bile-Vial Boggart** {B} — Creature — Goblin Assassin 1/1
> When this creature dies, put a -1/-1 counter on up to one target creature.

---

### C033
**Fixer, Techno Terror** {1}{B} — Legendary Creature — Human Artificer Villain 2/1
> {T}, Pay 2 life: Draw a card. Activate only if an artifact entered the battlefield under your control this turn.

The engine says it looks for: `artifacts`

**P033a** — for `artifacts` the engine would bring:
**Shield of the Realm** {2} — Artifact — Equipment
> If a source would deal damage to equipped creature, prevent 2 of that damage.
> Equip {1}

**P033b** — for `artifacts` the engine would bring:
**Cogwork Assembler** {3} — Artifact Creature — Assembly-Worker 2/3
> {7}: Create a token that's a copy of target artifact. That token gains haste. Exile it at the beginning of the next end step.

---

### C034
**Horses of the Bruinen** {3}{U}{U} — Sorcery
> Return up to two target creatures to their owners' hands. Scry 1. The Ring tempts you.

The engine says it looks for: `ring`

**P034a** — for `ring` the engine would bring:
**Elrond, Lord of Rivendell** {2}{U} — Legendary Creature — Elf Noble 3/2
> Whenever Elrond or another creature you control enters, scry 1. If this is the second time this ability has resolved this turn, the Ring tempts you.

**P034b** — for `ring` the engine would bring:
**Dreadful as the Storm** {2}{U} — Instant
> Target creature has base power and toughness 5/5 until end of turn. The Ring tempts you.

---

### C035
**Taigam's Scheming** {1}{U} — Sorcery
> Surveil 5. (Look at the top five cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

The engine says it looks for: `graveyard-ability`

**P035a** — for `graveyard-ability` the engine would bring:
**Smoke Shroud** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has flying.
> When a Ninja you control enters, you may return this card from your graveyard to the battlefield attached to that creature.

**P035b** — for `graveyard-ability` the engine would bring:
**Adéwalé, Breaker of Chains** {1}{U}{B} — Legendary Creature — Human Assassin Pirate 4/1
> When Adéwalé enters, reveal the top six cards of your library. Put an Assassin, Pirate, or Vehicle card from among them into your hand and the rest on the bottom of your library in a random order.
> Whenever a Vehicle you control deals combat damage to a player, you may return this card from your graveyard to your hand.

---

### C036
**Inkling Mascot** {W}{B} — Creature — Inkling Cat 2/2
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature gains flying until end of turn. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

The engine says it looks for: `spells`, `saboteur`

**P036a** — for `saboteur` the engine would bring:
**Silver Surfer, Galactus's Herald** {5} — Legendary Creature — Alien Hero 4/5
> Flying
> When Silver Surfer enters, you may search your library for a card named Galactus, Devourer of Worlds, reveal it, put it into your hand, then shuffle.
> Whenever Silver Surfer deals combat damage to a player, until the end of your next turn, target creature attacks that player each combat if able.

**P036b** — for `saboteur` the engine would bring:
**Fell Shepherd** {5}{B}{B} — Creature — Avatar 8/6
> Whenever this creature deals combat damage to a player, you may return to your hand all creature cards that were put into your graveyard from the battlefield this turn.
> {B}, Sacrifice another creature: Target creature gets -2/-2 until end of turn.

**P036c** — for `spells` the engine would bring:
**Demonic Gifts** {1}{B} — Instant
> Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield under its owner's control."

**P036d** — for `spells` the engine would bring:
**Overrule** {X}{W}{U} — Instant
> Counter target spell unless its controller pays {X}. You gain X life.

---

### C037
**Deprive** {U}{U} — Instant
> As an additional cost to cast this spell, return a land you control to its owner's hand.
> Counter target spell.

The engine says it looks for: `landfall`

**P037a** — for `landfall` the engine would bring:
**Zimone, Quandrix Prodigy** {G}{U} — Legendary Creature — Human Wizard 1/2
> {1}, {T}: You may put a land card from your hand onto the battlefield tapped.
> {4}, {T}: Draw a card. If you control eight or more lands, draw two cards instead.

**P037b** — for `landfall` the engine would bring:
**Dreamscape Artist** {1}{U} — Creature — Human Spellshaper 1/1
> {2}{U}, {T}, Discard a card, Sacrifice a land: Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

---

### C038
**Gavi, Nest Warden** {2}{U}{R}{W} — Legendary Creature — Human Shaman 2/5
> You may pay {0} rather than pay the cycling cost of the first card you cycle each turn.
> Whenever you draw your second card each turn, create a 2/2 red and white Dinosaur Cat creature token.

The engine says it looks for: `discard`, `cycling`

**P038a** — for `cycling` the engine would bring:
**Shimmering Barrier** {1}{W} — Creature — Wall 1/3
> Defender (This creature can't attack.)
> First strike
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P038b** — for `cycling` the engine would bring:
**Splendor Mare** {2}{W} — Creature — Elk Unicorn 3/3
> Lifelink
> Cycling {1}{W} ({1}{W}, Discard this card: Draw a card.)
> When you cycle this card, put a lifelink counter on target creature you control.

**P038c** — for `discard` the engine would bring:
**Vexing Sphinx** {1}{U}{U} — Creature — Sphinx 4/4
> Flying
> Cumulative upkeep—Discard a card. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> When this creature dies, draw a card for each age counter on it.

**P038d** — for `discard` the engine would bring:
**Pop Quiz** {2}{U} — Instant
> Draw a card.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

---

### C039
**Fell Gravship** {2}{B} — Artifact — Spacecraft 3/2
> When this Spacecraft enters, mill three cards, then return a creature or Spacecraft card from your graveyard to your hand.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
> 8+ | Flying, lifelink

The engine says it looks for: `graveyard`, `graveyard-ability`, `tribe-spacecraft`

**P039a** — for `graveyard` the engine would bring:
**Eerie Gravestone** {2} — Artifact
> When this artifact enters, draw a card.
> {1}{B}, Sacrifice this artifact: Mill four cards. You may put a creature card from among them into your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

**P039b** — for `graveyard` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P039c** — for `tribe-spacecraft` the engine would bring:
**Wurmwall Sweeper** {2} — Artifact — Spacecraft 2/2
> When this Spacecraft enters, surveil 2.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.)
> 4+ | Flying

**P039d** — for `tribe-spacecraft` the engine would bring:
**Class-F Shuttlecraft** {3} — Artifact — Spacecraft 2/4
> {T}: Add one mana of any color.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
> 6+ | Flying, vigilance

**P039e** — for `graveyard-ability` the engine would bring:
**Alchemist's Assistant** {1}{B} — Creature — Monkey 2/1
> Lifelink
> Renew — {1}{B}, Exile this card from your graveyard: Put a lifelink counter on target creature. Activate only as a sorcery.

**P039f** — for `graveyard-ability` the engine would bring:
**Ghoulcaller's Accomplice** {1}{B} — Creature — Human Rogue 2/2
> {3}{B}, Exile this card from your graveyard: Create a 2/2 black Zombie creature token. Activate only as a sorcery.

---

### C040
**Kotori, Pilot Prodigy** {1}{W}{U} — Legendary Creature — Moonfolk Pilot 2/4
> Vehicles you control have crew 2.
> At the beginning of combat on your turn, target artifact creature you control gains lifelink and vigilance until end of turn.

The engine says it looks for: `vehicles`, `has:artifact+creature`

**P040a** — for `has:artifact+creature` the engine would bring:
**Oteclan Landmark // Oteclan Levitator** {W} — Artifact // Artifact Creature — Golem
> When this artifact enters, scry 2.
> Craft with artifact {2}{W} ({2}{W}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Flying
> Whenever this creature attacks, target attacking creature without flying gains flying until end of turn.

**P040b** — for `has:artifact+creature` the engine would bring:
**Wicker Witch** {3} — Artifact Creature — Scarecrow 3/1
> 

**P040c** — for `vehicles` the engine would bring:
**Passenger Ferry** {3} — Artifact — Vehicle 4/3
> Whenever this Vehicle attacks, you may pay {U}. When you do, another target attacking creature can't be blocked this turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P040d** — for `vehicles` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C041
**Spinebiter** {4}{G}{G} — Creature — Phyrexian Beast 3/4
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> You may have this creature assign its combat damage as though it weren't blocked.

The engine says it looks for: `poison`

**P041a** — for `poison` the engine would bring:
**Necropede** {2} — Artifact Creature — Phyrexian Insect 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, you may put a -1/-1 counter on target creature.

**P041b** — for `poison` the engine would bring:
**Viridian Corrupter** {1}{G}{G} — Creature — Phyrexian Elf Shaman 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature enters, destroy target artifact.

---

### C042
**Warrior's Charge** {2}{W} — Sorcery
> Creatures you control get +1/+1 until end of turn.

The engine says it looks for: `tokens`

**P042a** — for `tokens` the engine would bring:
**Increasing Devotion** {3}{W}{W} — Sorcery
> Create five 1/1 white Human creature tokens. If this spell was cast from a graveyard, create ten of those tokens instead.
> Flashback {7}{W}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P042b** — for `tokens` the engine would bring:
**Auxiliary Boosters** {4}{W} — Artifact — Equipment
> When this Equipment enters, create a 2/2 colorless Robot artifact creature token and attach this Equipment to it.
> Equipped creature gets +1/+2 and has flying.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C043
**Unbury** {1}{B} — Instant
> Choose one —
> • Return target creature card from your graveyard to your hand.
> • Return two target creature cards that share a creature type from your graveyard to your hand.

The engine says it looks for: `graveyard`, `tribe-any`, `discard`, `mill`

**P043a** — for `discard` the engine would bring:
**Ancient Excavation** {2}{U}{B} — Instant
> Draw cards equal to the number of cards in your hand, then discard a card for each card drawn this way.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P043b** — for `discard` the engine would bring:
**Miasmic Mummy** {1}{B} — Creature — Zombie Jackal 2/2
> When this creature enters, each player discards a card.

**P043c** — for `mill` the engine would bring:
**Carrion Cruiser** {2}{B} — Artifact — Vehicle 3/2
> When this Vehicle enters, mill two cards. Then return a creature or Vehicle card from your graveyard to your hand. (To mill two cards, put the top two cards of your library into your graveyard.)
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P043d** — for `mill` the engine would bring:
**Sinister Concoction** {B} — Enchantment
> {B}, Pay 1 life, Mill a card, Discard a card, Sacrifice this enchantment: Destroy target creature.

**P043e** — for `graveyard` the engine would bring:
**Garland, Knight of Cornelia // Chaos, the Endless** {B}{R} — Legendary Creature — Human Knight // Legendary Creature — Demon 3/2
> Whenever you cast a noncreature spell, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {3}{B}{B}{R}{R}: Return this card from your graveyard to the battlefield transformed. Activate only as a sorcery. // Flying
> When Chaos dies, put it on the bottom of its owner's library.

**P043f** — for `graveyard` the engine would bring:
**Madame Masque** {4}{B} — Legendary Creature — Human Villain 3/2
> When Madame Masque enters, she connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you draw your second card each turn, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

---

### C044
**Skyshroud Condor** {1}{U} — Creature — Bird 2/2
> Cast this spell only if you've cast another spell this turn.
> Flying

The engine says it looks for: `second-spell`

**P044a** — for `second-spell` the engine would bring:
**Open into Wonder** {X}{U}{U} — Sorcery
> X target creatures can't be blocked this turn. Until end of turn, those creatures gain "Whenever this creature deals combat damage to a player, draw a card."

**P044b** — for `second-spell` the engine would bring:
**Scarscale Ritual** {1}{U/B} — Sorcery
> As an additional cost to cast this spell, put a -1/-1 counter on a creature you control.
> Draw two cards.

---

### C045
**Explosive Getaway** {3}{R}{W} — Sorcery
> Exile up to one target artifact or creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
> Explosive Getaway deals 4 damage to each creature.

The engine says it looks for: `etb`

**P045a** — for `etb` the engine would bring:
**Great Desert Prospector** {4}{W} — Creature — Human Artificer 3/2
> When this creature enters, create a tapped Powerstone token for each other creature you control. (They're artifacts with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

**P045b** — for `etb` the engine would bring:
**Shrieking Grotesque** {2}{W} — Creature — Gargoyle 2/1
> Flying
> When this creature enters, if {B} was spent to cast it, target player discards a card.

---

### C046
**Yore-Tiller Nephilim** {W}{U}{B}{R} — Creature — Nephilim 2/2
> Whenever this creature attacks, return target creature card from your graveyard to the battlefield tapped and attacking.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P046a** — for `graveyard` the engine would bring:
**Sparkspitter** {2}{R} — Creature — Elemental Spellshaper 1/3
> {R}, {T}, Discard a card: Create a 3/1 red Elemental creature token named Spark Elemental. It has trample, haste, and "At the beginning of the end step, sacrifice this token."

**P046b** — for `graveyard` the engine would bring:
**Iceman and Firestar** {2}{U/R}{U/R} — Legendary Creature — Mutant Hero 3/3
> Flying
> Whenever you cast a blue spell, tap up to one target creature.
> Whenever you cast a red spell, you may discard a card. If you do, draw a card.

**P046c** — for `mill` the engine would bring:
**Screeching Skaab** {1}{U} — Creature — Zombie 2/1
> When this creature enters, mill two cards.

**P046d** — for `mill` the engine would bring:
**Psychic Drain** {X}{U}{B} — Sorcery
> Target player mills X cards and you gain X life.

**P046e** — for `discard` the engine would bring:
**Owl Familiar** {1}{U} — Creature — Bird 1/1
> Flying
> When this creature enters, draw a card, then discard a card.

**P046f** — for `discard` the engine would bring:
**Firestorm** {R} — Instant
> As an additional cost to cast this spell, discard X cards.
> Firestorm deals X damage to each of X targets.

---

### C047
**Banishing Stroke** {5}{W} — Instant
> Put target artifact, creature, or enchantment on the bottom of its owner's library.
> Miracle {W} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

The engine says it looks for: `scry`

**P047a** — for `scry` the engine would bring:
**Aang's Iceberg** {2}{W} — Enchantment
> Flash
> When this enchantment enters, exile up to one other target nonland permanent until this enchantment leaves the battlefield.
> Waterbend {3}: Sacrifice this enchantment. If you do, scry 2. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

**P047b** — for `scry` the engine would bring:
**Compassionate Healer** {1}{W} — Creature — Human Cleric Ally 2/2
> Whenever this creature becomes tapped, you gain 1 life and scry 1. (Look at the top card of your library. You may put it on the bottom.)

---

### C048
**Riku of Many Paths** {G}{U}{R} — Legendary Creature — Human Wizard 3/3
> Whenever you cast a modal spell, choose up to X, where X is the number of times you chose a mode for that spell —
> • Exile the top card of your library. Until the end of your next turn, you may play it.
> • Put a +1/+1 counter on Riku. It gains trample until end of turn.
> • Create a 1/1 blue Bird creature token with flying.

The engine says it looks for: `spells`, `modal`

**P048a** — for `modal` the engine would bring:
**Bumi Bash** {3}{R} — Sorcery
> Choose one —
> • Bumi Bash deals damage equal to the number of lands you control to target creature.
> • Destroy target land creature or nonbasic land.

**P048b** — for `modal` the engine would bring:
**Ready to Rumble** {4}{R} — Sorcery
> Choose one —
> • Ready to Rumble deals 5 damage to target creature or planeswalker.
> • Destroy target artifact.

**P048c** — for `spells` the engine would bring:
**Trumpeting Herd** {2}{G}{G} — Sorcery
> Create a 3/3 green Elephant creature token.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P048d** — for `spells` the engine would bring:
**Furious Bellow** {1}{R} — Instant
> Target creature gets +3/+0 and gains first strike until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C049
**Vermin Gorger** {1}{B} — Creature — Vampire 2/2
> {T}, Sacrifice another creature: Each opponent loses 2 life and you gain 2 life.

The engine says it looks for: `death-trigger`, `tokens`

**P049a** — for `death-trigger` the engine would bring:
**Drainpipe Vermin** {B} — Creature — Rat 1/1
> When this creature dies, you may pay {B}. If you do, target player discards a card.

**P049b** — for `death-trigger` the engine would bring:
**Esper Sojourners** {W}{U}{B} — Artifact Creature — Vedalken Wizard 2/3
> When you cycle this card and when this creature dies, you may tap or untap target permanent.
> Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)

**P049c** — for `tokens` the engine would bring:
**Transpose** {2}{B} — Instant
> Draw a card, then discard a card. You lose 1 life. If this spell was cast from your hand, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P049d** — for `tokens` the engine would bring:
**Demonic Covenant** {4}{B}{B} — Kindred Enchantment — Demon
> Whenever one or more Demons you control attack a player, you draw a card and lose 1 life.
> At the beginning of your end step, create a 5/5 black Demon creature token with flying, then mill two cards. If two cards that share all their card types were milled this way, sacrifice this enchantment.

---

### C050
**Star Pupil** {W} — Creature — Human Wizard 0/0
> This creature enters with a +1/+1 counter on it.
> When this creature dies, put its counters on target creature you control.

The engine says it looks for: `counters`, `sac-outlet`

**P050a** — for `counters` the engine would bring:
**Fateshaper Aspirant** {4}{W} — Creature — Rhino Cleric 3/4
> When this creature enters, choose one —
> • Return target legendary card from your graveyard to your hand.
> • Put a +1/+1 counter on target creature. It gains vigilance and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P050b** — for `counters` the engine would bring:
**Rutherford, Upgraded Ensign** {2}{W} — Legendary Creature — Human Artificer 2/2
> When Rutherford enters, look at the top six cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Whenever you cast a Spacecraft spell, put a +1/+1 counter on target creature.

**P050c** — for `sac-outlet` the engine would bring:
**Brion Stoutarm** {2}{R}{W} — Legendary Creature — Giant Warrior 4/4
> Lifelink
> {R}, {T}, Sacrifice another creature: Brion Stoutarm deals damage equal to the sacrificed creature's power to target player or planeswalker.

**P050d** — for `sac-outlet` the engine would bring:
**Phyrexian Warhorse** {3}{B} — Creature — Phyrexian Horse 3/3
> Kicker {W} (You may pay an additional {W} as you cast this spell.)
> When this creature enters, if it was kicked, create a 1/1 white Soldier creature token.
> {1}, Sacrifice another creature: This creature gets +2/+1 until end of turn.

---

### C051
**Elgaud Inquisitor** {3}{W} — Creature — Human Cleric 2/2
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature dies, create a 1/1 white Spirit creature token with flying.

The engine says it looks for: `sac-outlet`

**P051a** — for `sac-outlet` the engine would bring:
**Maw of the Obzedat** {3}{W}{B} — Creature — Thrull 3/3
> Sacrifice a creature: Creatures you control get +1/+1 until end of turn.

**P051b** — for `sac-outlet` the engine would bring:
**Pyre of Heroes** {2} — Artifact
> {2}, {T}, Sacrifice a creature: Search your library for a creature card that shares a creature type with the sacrificed creature and has mana value equal to 1 plus that creature's mana value. Put that card onto the battlefield, then shuffle. Activate only as a sorcery.

---

### C052
**Vigor Mortis** {2}{B}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield. If {G} was spent to cast this spell, that creature enters with an additional +1/+1 counter on it.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P052a** — for `mill` the engine would bring:
**Rowan's Grim Search** {2}{B} — Instant
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> If this spell was bargained, look at the top four cards of your library, then put up to two of them back on top of your library in any order and the rest into your graveyard.
> You draw two cards and you lose 2 life.

**P052b** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P052c** — for `graveyard` the engine would bring:
**Skirk Ridge Exhumer** {1}{B} — Creature — Zombie Spellshaper 1/1
> {B}, {T}, Discard a card: Create a 1/1 black Zombie Goblin creature token named Festering Goblin. It has "When this token dies, target creature gets -1/-1 until end of turn."

**P052d** — for `graveyard` the engine would bring:
**Bitter Triumph** {1}{B} — Instant
> As an additional cost to cast this spell, discard a card or pay 3 life.
> Destroy target creature or planeswalker.

**P052e** — for `discard` the engine would bring:
**Valentina Allegra de Fontaine** {2}{B} — Legendary Creature — Human Spy Villain 2/3
> Other Villains you control are Heroes in addition to their other types.
> {T}: Target Hero you control connives. Activate only as a sorcery. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P052f** — for `discard` the engine would bring:
**Skirk Ridge Exhumer** {1}{B} — Creature — Zombie Spellshaper 1/1
> {B}, {T}, Discard a card: Create a 1/1 black Zombie Goblin creature token named Festering Goblin. It has "When this token dies, target creature gets -1/-1 until end of turn."

---

### C053
**Pako, Arcane Retriever** {3}{R}{G} — Legendary Creature — Elemental Dog 3/3
> Partner with Haldan, Avid Arcanist
> Haste
> Whenever Pako attacks, exile the top card of each player's library and put a fetch counter on each of them. Put a +1/+1 counter on Pako for each noncreature card exiled this way.

The engine says it looks for: `card:Haldan,_Avid_Arcanist`

**P053a** — for `card:Haldan,_Avid_Arcanist` the engine would bring:
**Haldan, Avid Arcanist** {2}{U} — Legendary Creature — Human Wizard 1/4
> Partner with Pako, Arcane Retriever (When this creature enters, target player may put Pako into their hand from their library, then shuffle.)
> You may play lands and cast noncreature spells from among cards you exiled that have fetch counters on them, and you may spend mana as though it were mana of any color to cast those spells.

---

### C054
**Crown of Empires** {2} — Artifact
> {3}, {T}: Tap target creature. Gain control of that creature instead if you control artifacts named Scepter of Empires and Throne of Empires.

The engine says it looks for: `card:Scepter_of_Empires`, `card:Throne_of_Empires`

(no card in the pool supplies `card:Scepter_of_Empires`)

**P054c** — for `card:Throne_of_Empires` the engine would bring:
**Throne of Empires** {4} — Artifact
> {1}, {T}: Create a 1/1 white Soldier creature token. Create five of those tokens instead if you control artifacts named Crown of Empires and Scepter of Empires.

---

### C055
**Primordial Hydra** {X}{G}{G} — Creature — Hydra 0/0
> This creature enters with X +1/+1 counters on it.
> At the beginning of your upkeep, double the number of +1/+1 counters on this creature.
> This creature has trample as long as it has ten or more +1/+1 counters on it.

The engine says it looks for: `proliferate`

**P055a** — for `proliferate` the engine would bring:
**Maulfist Revolutionary** {1}{G}{G} — Creature — Human Warrior 3/3
> Trample
> When this creature enters or dies, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

**P055b** — for `proliferate` the engine would bring:
**Courage in Crisis** {2}{G} — Sorcery
> Put a +1/+1 counter on target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C056
**Sarcatog** {1}{B}{R} — Creature — Atog 1/2
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.
> Sacrifice an artifact: This creature gets +1/+1 until end of turn.

The engine says it looks for: `artifacts`, `graveyard`, `mill`, `has:card+treasure|food|clues`

**P056a** — for `graveyard` the engine would bring:
**Gluttonous Guest** {2}{B} — Creature — Vampire 1/4
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Blood token, you gain 1 life.

**P056b** — for `graveyard` the engine would bring:
**Arm-Mounted Anchor** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has menace.
> Whenever equipped creature deals combat damage to a player, draw two cards. Then discard two cards unless you discard a Pirate card.
> Equip {2}. This ability costs {2} less to activate if you have one or fewer cards in hand.

**P056c** — for `has:card+treasure|food|clues` the engine would bring:
**June, Bounty Hunter** {1}{B} — Legendary Creature — Human Mercenary 2/2
> June can't be blocked as long as you've drawn two or more cards this turn.
> {1}, Sacrifice another creature: Create a Clue token. Activate only during your turn. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P056d** — for `has:card+treasure|food|clues` the engine would bring:
**Improvised Weaponry** {2}{R} — Sorcery
> Improvised Weaponry deals 2 damage to any target. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P056e** — for `artifacts` the engine would bring:
**Whispersilk Cloak** {3} — Artifact — Equipment
> Equipped creature can't be blocked and has shroud. (It can't be the target of spells or abilities.)
> Equip {2}

**P056f** — for `artifacts` the engine would bring:
**Campus Guide** {2} — Artifact Creature — Golem 2/1
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

---

### C057
**Recursive Recruitment** {2}{U}{B} — Sorcery
> Create two 2/2 colorless Wizard Soldier creature tokens named Cadet. If this spell was cast from a graveyard, put a +1/+1 counter on each of them for every three cards in your graveyard.
> Flashback {6}{U}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P057a** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P057b** — for `discard` the engine would bring:
**Haunted Dead** {3}{B} — Creature — Zombie 2/2
> When this creature enters, create a 1/1 white Spirit creature token with flying.
> {1}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P057c** — for `mill` the engine would bring:
**Sultai Soothsayer** {2}{B}{G}{U} — Creature — Snake Shaman 2/5
> When this creature enters, look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.

**P057d** — for `mill` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

---

### C058
**Exemplar of Light** {2}{W}{W} — Creature — Angel 3/3
> Flying
> Whenever you gain life, put a +1/+1 counter on this creature.
> Whenever you put one or more +1/+1 counters on this creature, draw a card. This ability triggers only once each turn.

The engine says it looks for: `lifegain`, `counter-giver`

**P058a** — for `counter-giver` the engine would bring:
**Nyxborn Unicorn** {1}{W} — Enchantment Creature — Unicorn 2/2
> Bestow {3}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
> Enchanted creature gets +2/+2 and has mentor.

**P058b** — for `counter-giver` the engine would bring:
**Surgical Suite // Hospital Room** {1}{W} // {3}{W} — Enchantment — Room // Enchantment — Room
> When you unlock this door, return target creature card with mana value 3 or less from your graveyard to the battlefield.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever you attack, put a +1/+1 counter on target attacking creature.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P058c** — for `lifegain` the engine would bring:
**Spectral Reserves** {3}{W} — Sorcery
> Create two 1/1 white Spirit creature tokens with flying. You gain 2 life.

**P058d** — for `lifegain` the engine would bring:
**Lightkeeper of Emeria** {3}{W} — Creature — Angel 2/4
> Multikicker {W} (You may pay an additional {W} any number of times as you cast this spell.)
> Flying
> When this creature enters, you gain 2 life for each time it was kicked.

---

### C059
**Cyan, Vengeful Samurai** {6}{W} — Legendary Creature — Human Samurai 3/3
> This spell costs {1} less to cast for each creature card in your graveyard.
> Double strike
> Whenever one or more creature cards leave your graveyard, put a +1/+1 counter on Cyan.

The engine says it looks for: `graveyard`, `mill`, `discard`, `reanimation`, `has:creature+graveyard-ability`

**P059a** — for `has:creature+graveyard-ability` the engine would bring:
**Trustworthy Scout** {1}{W} — Creature — Human Scout 2/2
> {1}{W}, Exile this card from your graveyard: Search your library for a card named Trustworthy Scout, reveal it, put it into your hand, then shuffle.

**P059b** — for `has:creature+graveyard-ability` the engine would bring:
**Mourning Patrol // Morning Apparition** {2}{W} — Creature — Human Soldier // Creature — Spirit Soldier 2/3
> Vigilance
> Disturb {3}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying, vigilance
> If Morning Apparition would be put into a graveyard from anywhere, exile it instead.

**P059c** — for `graveyard` the engine would bring:
**Illuminator Virtuoso** {1}{W} — Creature — Human Rogue 1/1
> Double strike
> Whenever this creature becomes the target of a spell you control, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P059d** — for `graveyard` the engine would bring:
**Sigarda's Imprisonment** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack or block.
> {4}{W}: Exile enchanted creature. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P059e** — for `reanimation` the engine would bring:
**Dune Drifter** {X}{W}{B} — Artifact — Vehicle 3/3
> When this Vehicle enters, return target artifact or creature card with mana value X or less from your graveyard to the battlefield.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P059f** — for `reanimation` the engine would bring:
**Recommission** {1}{W} — Sorcery
> Return target artifact or creature card with mana value 3 or less from your graveyard to the battlefield. If a creature enters this way, it enters with an additional +1/+1 counter on it.

---

### C060
**Cloud of Darkness** {2}{B}{G}{G} — Legendary Creature — Avatar 3/3
> Flying
> Particle Beam — When Cloud of Darkness enters, target creature an opponent controls gets -X/-X until end of turn, where X is the number of permanent cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`

**P060a** — for `graveyard` the engine would bring:
**Returned Centaur** {3}{B} — Creature — Zombie Centaur 2/4
> When this creature enters, target player mills four cards.

**P060b** — for `graveyard` the engine would bring:
**Trading Post** {4} — Artifact
> {1}, {T}, Discard a card: You gain 4 life.
> {1}, {T}, Pay 1 life: Create a 0/1 white Goat creature token.
> {1}, {T}, Sacrifice a creature: Return target artifact card from your graveyard to your hand.
> {1}, {T}, Sacrifice an artifact: Draw a card.

**P060c** — for `mill` the engine would bring:
**Devourer of Memory** {U}{B} — Creature — Nightmare 2/1
> Whenever one or more cards are put into your graveyard from your library, this creature gets +1/+1 until end of turn and can't be blocked this turn.
> {1}{U}{B}: Mill a card.

**P060d** — for `mill` the engine would bring:
**Gorging Vulture** {2}{B} — Creature — Bird 2/2
> Flying
> When this creature enters, mill four cards. You gain 1 life for each creature card milled this way. (To mill four cards, put the top four cards of your library into your graveyard.)

---

### C061
**Glider Staff** {2}{W} — Artifact — Equipment
> When this Equipment enters, airbend up to one target creature. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
> Equipped creature gets +1/+1 and has flying.
> Equip {2}

The engine says it looks for: `saboteur`

**P061a** — for `saboteur` the engine would bring:
**Grateful Apparition** {1}{W} — Creature — Spirit 1/1
> Flying
> Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P061b** — for `saboteur` the engine would bring:
**Rex, Cyber-Hound** {1}{W}{U} — Legendary Artifact Creature — Robot Dog 2/2
> Whenever Rex deals combat damage to a player, they mill two cards and you get {E}{E} (two energy counters).
> Pay {E}{E}: Choose target creature card in a graveyard. Exile it with a brain counter on it. Activate only as a sorcery.
> Rex has all activated abilities of all cards in exile with brain counters on them.

---

### C062
**Disciples of Gix** {4}{B}{B} — Creature — Phyrexian Human 4/4
> When this creature enters, search your library for up to three artifact cards, put them into your graveyard, then shuffle.

The engine says it looks for: `graveyard-ability`, `artifacts`

**P062a** — for `artifacts` the engine would bring:
**Skyreach Manta** {5} — Artifact Creature — Fish 0/0
> Sunburst (This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.)
> Flying

**P062b** — for `artifacts` the engine would bring:
**Crystalline Giant** {3} — Artifact Creature — Giant 3/3
> At the beginning of combat on your turn, choose a kind of counter at random that this creature doesn't have on it from among flying, first strike, deathtouch, hexproof, lifelink, menace, reach, trample, vigilance, and +1/+1. Put a counter of that kind on this creature.

**P062c** — for `graveyard-ability` the engine would bring:
**Purple Pentapus** {B} — Creature — Octopus Starfish 1/1
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {2}{B}, Tap an untapped creature you control: Return this card from your graveyard to the battlefield tapped.

**P062d** — for `graveyard-ability` the engine would bring:
**Sever the Bloodline** {3}{B} — Sorcery
> Exile target creature and all other creatures with the same name as that creature.
> Flashback {5}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C063
**Herd Baloth** {3}{G}{G} — Creature — Beast 4/4
> Whenever one or more +1/+1 counters are put on this creature, you may create a 4/4 green Beast creature token.

The engine says it looks for: `counter-giver`

**P063a** — for `counter-giver` the engine would bring:
**Hunger of the Howlpack** {G} — Instant
> Put a +1/+1 counter on target creature.
> Morbid — Put three +1/+1 counters on that creature instead if a creature died this turn.

**P063b** — for `counter-giver` the engine would bring:
**Greta, Sweettooth Scourge** {1}{B}{G} — Legendary Creature — Human Warrior 3/3
> When Greta enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {G}, Sacrifice a Food: Put a +1/+1 counter on target creature. Activate only as a sorcery.
> {1}{B}, Sacrifice a Food: You draw a card and you lose 1 life.

---

### C064
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

The engine says it looks for: `death-trigger`, `tokens`

**P064a** — for `tokens` the engine would bring:
**Vren, the Relentless** {2}{U}{B} — Legendary Creature — Rat Rogue 3/4
> Ward {2}
> If a creature an opponent controls would die, exile it instead.
> At the beginning of each end step, create X 1/1 black Rat creature tokens with "This token gets +1/+1 for each other Rat you control," where X is the number of creatures that were exiled under your opponents' control this turn.

**P064b** — for `tokens` the engine would bring:
**Stangg, Echo Warrior** {2}{R}{G} — Legendary Creature — Human Warrior 3/4
> Whenever Stangg attacks, create Stangg Twin, a legendary 3/4 red and green Human Warrior creature token. It enters tapped and attacking. For each Aura and Equipment attached to Stangg, create a token that's a copy of it attached to Stangg Twin. Sacrifice all tokens created this way at the beginning of the next end step.

**P064c** — for `death-trigger` the engine would bring:
**Ithilien Kingfisher** {2}{U} — Creature — Bird 2/1
> Flying
> When this creature dies, draw a card.

**P064d** — for `death-trigger` the engine would bring:
**Oculus** {1}{U} — Creature — Phyrexian Homunculus 1/1
> When this creature dies, you may draw a card.

---

### C065
**Rescue from the Underworld** {4}{B} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Choose target creature card in your graveyard. Return that card and the sacrificed card to the battlefield under your control at the beginning of your next upkeep. Exile Rescue from the Underworld.

The engine says it looks for: `etb`, `graveyard`, `death-trigger`, `tokens`, `mill`

**P065a** — for `tokens` the engine would bring:
**Warehouse Tabby** {B} — Creature — Cat 1/1
> Whenever an enchantment you control is put into a graveyard from the battlefield, create a 1/1 black Rat creature token with "This token can't block."
> {1}{B}: This creature gains deathtouch until end of turn.

**P065b** — for `tokens` the engine would bring:
**Nimblewright Schematic** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a 1/1 colorless Construct artifact creature token.

**P065c** — for `death-trigger` the engine would bring:
**Earth Village Ruffians** {2}{B/G} — Creature — Human Soldier Rogue 3/1
> When this creature dies, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P065d** — for `death-trigger` the engine would bring:
**Hornet Harasser** {2}{B}{B} — Creature — Goblin Shaman 2/2
> When this creature dies, target creature gets -2/-2 until end of turn.

**P065e** — for `mill` the engine would bring:
**Theorix Metamage // Omit Variables** {2}{U/B} // {U/B} — Creature — Shade Wizard // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> Threshold — This creature gets +1/+0 and has flying as long as there are seven or more cards in your graveyard. // Mill three cards. (Put the top three cards of your library into your graveyard.)

**P065f** — for `mill` the engine would bring:
**Doombot Harbinger** {2}{B} — Artifact Creature — Robot Villain 2/1
> Flying
> When this creature enters, you may mill four cards. (You may put the top four cards of your library into your graveyard.)
> When this creature dies, you may exile this card. When you do, return target creature card from your graveyard to your hand.

---

### C066
**Demon Wall** {1}{B} — Artifact Creature — Demon Wall 3/3
> Defender
> Menace (This creature can't be blocked except by two or more creatures.)
> As long as this creature has a counter on it, it can attack as though it didn't have defender.
> {5}{B}: Put two +1/+1 counters on this creature.

The engine says it looks for: `counters`, `proliferate`

**P066a** — for `proliferate` the engine would bring:
**Vat Emergence** {4}{B} — Sorcery
> Put target creature card from a graveyard onto the battlefield under your control. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P066b** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

**P066c** — for `counters` the engine would bring:
**Danitha, Spear of Agony** {2}{B} — Legendary Creature — Human Knight 2/2
> First strike
> Whenever you cast a spell that targets an opponent or a creature an opponent controls, put a +1/+1 counter on Danitha.

**P066d** — for `counters` the engine would bring:
**Abigale, Poet Laureate // Heroic Stanza** {1}{W}{B} // {1}{W/B} — Legendary Creature — Bird Bard // Sorcery 2/3
> Flying
> Whenever you cast a creature spell, Abigale becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Put a +1/+1 counter on target creature.

---

### C067
**Gabriel Lorca, Mirror Menace** {4}{B} — Legendary Creature — Human Rogue Officer 5/4
> Menace
> Whenever you face a dilemma, you may pay {B}. If you do, return this card from your graveyard to your hand. (You face a dilemma as you choose one or more modes for a spell or ability.)

The engine says it looks for: `discard`, `mill`, `modal`

**P067a** — for `modal` the engine would bring:
**Deadly Plot** {3}{B} — Instant
> Choose one —
> • Destroy target creature or planeswalker.
> • Return target Zombie creature card from your graveyard to the battlefield tapped.

**P067b** — for `modal` the engine would bring:
**Wail of War** {2}{B} — Instant
> Choose one —
> • Creatures target opponent controls get -1/-1 until end of turn.
> • Return up to two target creature cards from your graveyard to your hand.

**P067c** — for `discard` the engine would bring:
**Glass-Cast Heart** {2}{B} — Artifact
> Whenever one or more Vampires you control attack, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {B}, {T}, Pay 1 life: Create a 1/1 white and black Vampire creature token with lifelink.
> {B}{B}, {T}, Sacrifice this artifact and thirteen Blood tokens: Each opponent loses 13 life and you gain 13 life.

**P067d** — for `discard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P067e** — for `mill` the engine would bring:
**Visage of Dread // Dread Osseosaur** {1}{B} — Artifact // Creature — Dinosaur Skeleton Horror
> When this artifact enters, target opponent reveals their hand. You choose an artifact or creature card from it. That player discards that card.
> Craft with two creatures {5}{B} ({5}{B}, Exile this artifact, Exile the two from among creatures you control and/or creature cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace
> Whenever this creature enters or attacks, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P067f** — for `mill` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

---

### C068
**Adrestia** {3} — Legendary Artifact — Vehicle 4/3
> Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
> Whenever Adrestia attacks, if an Assassin crewed it this turn, draw a card. Adrestia becomes an Assassin in addition to its other types until end of turn.
> Crew 1

The engine says it looks for: `vehicles`, `tribe-assassin`

**P068a** — for `vehicles` the engine would bring:
**Grond, the Gatebreaker** {3}{B} — Legendary Artifact — Vehicle 5/5
> Trample
> As long as it's your turn and you control an Army, Grond is an artifact creature.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P068b** — for `vehicles` the engine would bring:
**Renegade Freighter** {3} — Artifact — Vehicle 4/3
> Whenever this Vehicle attacks, it gets +1/+1 and gains trample until end of turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P068c** — for `tribe-assassin` the engine would bring:
**Hookblade Veteran** {U} — Creature — Human Assassin 1/2
> During your turn, this creature has flying. (It can't be blocked except by creatures with flying or reach.)

**P068d** — for `tribe-assassin` the engine would bring:
**Arno Dorian** {2}{B}{R} — Legendary Creature — Human Assassin 3/3
> Deathtouch
> Other Assassins you control get +2/+0.
> Disguise {B}{R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

---

### C069
**Alchemist's Talent** {3}{R} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, create two tapped Treasure tokens.
> {1}{R}: Level 2
> Treasures you control have "{T}, Sacrifice this artifact: Add two mana of any one color."
> {4}{R}: Level 3
> Whenever you cast a spell, if mana from a Treasure was spent to cast it, this Class deals damage equal to that spell's mana value to each opponent.

The engine says it looks for: `treasure`

**P069a** — for `treasure` the engine would bring:
**Bottle-Cap Blast** {4}{R} — Instant
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> Bottle-Cap Blast deals 5 damage to any target. If excess damage was dealt to a permanent this way, create that many tapped Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

**P069b** — for `treasure` the engine would bring:
**Meticulous Artisan** {3}{R} — Creature — Djinn Artificer 3/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C070
**Mnemonic Betrayal** {1}{U}{B} — Sorcery
> Exile all opponents' graveyards. You may cast spells from among those cards this turn, and mana of any type can be spent to cast them. At the beginning of the next end step, if any of those cards remain exiled, return them to their owners' graveyards.
> Exile Mnemonic Betrayal.

The engine says it looks for: `opp-mill`

**P070a** — for `opp-mill` the engine would bring:
**Grisly Spectacle** {2}{B}{B} — Instant
> Destroy target nonartifact creature. Its controller mills cards equal to that creature's power.

**P070b** — for `opp-mill` the engine would bring:
**Necromaster Dragon** {3}{U}{B} — Creature — Dragon 4/4
> Flying
> Whenever this creature deals combat damage to a player, you may pay {2}. If you do, create a 2/2 black Zombie creature token and each opponent mills two cards.
