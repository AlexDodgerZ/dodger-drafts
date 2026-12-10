# Pairing audit cycle-013, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-013/A2.txt.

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

### C071
**Djeru's Resolve** {W} — Instant
> Untap target creature. Prevent all damage that would be dealt to it this turn.
> Cycling {2} ({2}, Discard this card: Draw a card.)

The engine says it looks for: `tap-ability`

**P071a** — for `tap-ability` the engine would bring:
**Thraben Heretic** {1}{W} — Creature — Human Wizard 2/2
> {T}: Exile target creature card from a graveyard.

**P071b** — for `tap-ability` the engine would bring:
**Razia, Boros Archangel** {4}{R}{R}{W}{W} — Legendary Creature — Angel 6/3
> Flying, vigilance, haste
> {T}: The next 3 damage that would be dealt to target creature you control this turn is dealt to another target creature instead.

---

### C072
**Traumatic Critique** {X}{U}{R} — Instant
> Traumatic Critique deals X damage to any target. Draw two cards, then discard a card.

The engine says it looks for: `graveyard-ability`

**P072a** — for `graveyard-ability` the engine would bring:
**Glacial Dragonhunt** {U}{R} — Sorcery
> Draw a card, then you may discard a card. When you discard a nonland card this way, Glacial Dragonhunt deals 3 damage to target creature.
> Harmonize {4}{U}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

**P072b** — for `graveyard-ability` the engine would bring:
**Plunder the Trollshaws** {1}{U} — Instant
> Draw a card. If this spell was cast from a graveyard, draw two cards instead.
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C073
**Ingenious Infiltrator** {2}{U}{B} — Creature — Vedalken Ninja 2/3
> Ninjutsu {U}{B} ({U}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever a Ninja you control deals combat damage to a player, draw a card.

The engine says it looks for: `tribe-ninja`, `fliers`

**P073a** — for `fliers` the engine would bring:
**Havoc Demon** {5}{B}{B} — Creature — Demon 5/5
> Flying
> When this creature dies, all creatures get -5/-5 until end of turn.

**P073b** — for `fliers` the engine would bring:
**Eccentric Apprentice** {2}{U} — Creature — Tiefling Wizard 2/2
> Flying
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> At the beginning of combat on your turn, if you've completed a dungeon, up to one target creature becomes a Bird with base power and toughness 1/1 and flying until end of turn.

**P073c** — for `tribe-ninja` the engine would bring:
**Prideful Feastling** {2}{W/B} — Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Lifelink

**P073d** — for `tribe-ninja` the engine would bring:
**Phantom Ninja** {1}{U}{U} — Creature — Illusion Ninja 2/2
> This creature can't be blocked.

---

### C074
**Constable of the Realm** {4}{W} — Creature — Giant Soldier 3/3
> Renown 2 (When this creature deals combat damage to a player, if it isn't renowned, put two +1/+1 counters on it and it becomes renowned.)
> Whenever one or more +1/+1 counters are put on this creature, exile up to one other target nonland permanent until this creature leaves the battlefield.

The engine says it looks for: `counter-giver`

**P074a** — for `counter-giver` the engine would bring:
**Nyxborn Unicorn** {1}{W} — Enchantment Creature — Unicorn 2/2
> Bestow {3}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
> Enchanted creature gets +2/+2 and has mentor.

**P074b** — for `counter-giver` the engine would bring:
**The Ooze** {2} — Legendary Artifact
> Whenever a creature you control with a +1/+1 counter on it leaves the battlefield, create a Mutagen token for each +1/+1 counter on it. (A Mutagen token is an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")
> {T}: Exile target card from a graveyard. Create a Mutagen token.

---

### C075
**The Thirteenth Doctor** {1}{G}{U} — Legendary Creature — Time Lord Doctor 2/2
> Paradox — Whenever you cast a spell from anywhere other than your hand, put a +1/+1 counter on target creature.
> Team TARDIS — At the beginning of your end step, untap each creature you control with a counter on it.

The engine says it looks for: `adventure`, `cast-from-exile`, `counters`, `graveyard-ability`

**P075a** — for `adventure` the engine would bring:
**Merfolk Secretkeeper // Venture Deeper** {U} // {U} — Creature — Merfolk Wizard // Sorcery — Adventure 0/4
>  // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

**P075b** — for `adventure` the engine would bring:
**Ferocious Werefox // Guard Change** {3}{G} // {1}{G} — Creature — Elf Fox Warrior // Instant — Adventure 4/3
> Trample // Create a Monster Role token attached to target creature you control. (Enchanted creature gets +1/+1 and has trample.)

**P075c** — for `counters` the engine would bring:
**Gladehart Cavalry** {5}{G}{G} — Creature — Elf Knight 6/6
> When this creature enters, support 6. (Put a +1/+1 counter on each of up to six other target creatures.)
> Whenever a creature you control with a +1/+1 counter on it dies, you gain 2 life.

**P075d** — for `counters` the engine would bring:
**New Horizons** {2}{G} — Enchantment — Aura
> Enchant land
> When this Aura enters, put a +1/+1 counter on target creature you control.
> Enchanted land has "{T}: Add two mana of any one color."

**P075e** — for `graveyard-ability` the engine would bring:
**Rise of the Ants** {4}{G}{G} — Sorcery
> Create two 3/3 green Insect creature tokens. You gain 2 life.
> Flashback {6}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P075f** — for `graveyard-ability` the engine would bring:
**Vizier of Many Faces** {2}{U}{U} — Creature — Shapeshifter Cleric 0/0
> You may have this creature enter as a copy of any creature on the battlefield, except if this creature was embalmed, the token has no mana cost, it's white, and it's a Zombie in addition to its other types.
> Embalm {3}{U}{U}

---

### C076
**Urbis Protector** {4}{W}{W} — Creature — Human Cleric 1/1
> When this creature enters, create a 4/4 white Angel creature token with flying.

The engine says it looks for: `etb`

**P076a** — for `etb` the engine would bring:
**Professor of Symbology** {1}{W} — Creature — Kor Cleric 2/1
> When this creature enters, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P076b** — for `etb` the engine would bring:
**Lotus-Eye Mystics** {3}{W} — Creature — Human Monk 3/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, return target enchantment card from your graveyard to your hand.

---

### C077
**Pheres-Band Warchief** {3}{G} — Creature — Centaur Warrior 3/3
> Vigilance, trample
> Other Centaur creatures you control get +1/+1 and have vigilance and trample.

The engine says it looks for: `tribe-centaur`

**P077a** — for `tribe-centaur` the engine would bring:
**Courser of Kruphix** {1}{G}{G} — Enchantment Creature — Centaur 2/4
> Play with the top card of your library revealed.
> You may play lands from the top of your library.
> Landfall — Whenever a land you control enters, you gain 1 life.

**P077b** — for `tribe-centaur` the engine would bring:
**Centaur Chieftain** {3}{G} — Creature — Centaur 3/3
> Haste
> Threshold — As long as there are seven or more cards in your graveyard, this creature has "When this creature enters, creatures you control get +1/+1 and gain trample until end of turn."

---

### C078
**Vedalken Heretic** {G}{U} — Creature — Vedalken Rogue 1/1
> Whenever this creature deals damage to an opponent, you may draw a card.

The engine says it looks for: `evasion-granting`

**P078a** — for `evasion-granting` the engine would bring:
**Elvenking's Harper** {1}{U} — Creature — Elf Bard 2/2
> {4}{U}: Target creature can't be blocked this turn.

**P078b** — for `evasion-granting` the engine would bring:
**Favor of the Overbeing** {1}{G/U} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is green, it gets +1/+1 and has vigilance.
> As long as enchanted creature is blue, it gets +1/+1 and has flying.

---

### C079
**Showstopping Surprise** {3}{R}{R} — Instant
> Choose target creature you control. Turn it face up if it's face down. Then it deals damage equal to its power to each other creature.

The engine says it looks for: `morph`

**P079a** — for `morph` the engine would bring:
**Atarka Efreet** {3}{R} — Creature — Efreet Shaman 5/1
> Megamorph {2}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
> When this creature is turned face up, it deals 1 damage to any target.

**P079b** — for `morph` the engine would bring:
**Dog Walker** {R}{W} — Creature — Human Citizen 3/1
> Vigilance
> Disguise {R/W}{R/W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> When this creature is turned face up, create two tapped 1/1 white Dog creature tokens.

---

### C080
**Tribute Mage** {2}{U} — Creature — Human Wizard 2/2
> When this creature enters, you may search your library for an artifact card with mana value 2, reveal that card, put it into your hand, then shuffle.

The engine says it looks for: `artifacts`, `has:artifact+mv=2`

**P080a** — for `has:artifact+mv=2` the engine would bring:
**Mystic Skull // Mystic Monstrosity** {2} — Artifact // Artifact Creature — Construct
> {1}, {T}: Add one mana of any color.
> {5}, {T}: Transform this artifact. // Lands you control have "{T}: Add one mana of any color."

**P080b** — for `has:artifact+mv=2` the engine would bring:
**Astrologian's Planisphere** {1}{U} — Artifact — Equipment
> Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
> Equipped creature is a Wizard in addition to its other types and has "Whenever you cast a noncreature spell and whenever you draw your third card each turn, put a +1/+1 counter on this creature."
> Diana — Equip {2}

**P080c** — for `artifacts` the engine would bring:
**Opaline Unicorn** {3} — Artifact Creature — Unicorn 1/2
> {T}: Add one mana of any color.

**P080d** — for `artifacts` the engine would bring:
**Talisman of Creativity** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {U} or {R}. This artifact deals 1 damage to you.

---

### C081
**Prismari Apprentice** {U}{R} — Creature — Human Shaman 2/2
> Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature can't be blocked this turn. If that spell has mana value 5 or greater, put a +1/+1 counter on this creature.

The engine says it looks for: `spells`, `x-spells`

**P081a** — for `x-spells` the engine would bring:
**Selective Snare** {X}{U} — Sorcery
> Return X target creatures of the creature type of your choice to their owner's hand.

**P081b** — for `x-spells` the engine would bring:
**Kaervek's Torch** {X}{R} — Sorcery
> As long as Kaervek's Torch is on the stack, spells that target it cost {2} more to cast.
> Kaervek's Torch deals X damage to any target.

**P081c** — for `spells` the engine would bring:
**Supreme Will** {2}{U} — Instant
> Choose one —
> • Counter target spell unless its controller pays {3}.
> • Look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

**P081d** — for `spells` the engine would bring:
**Coerced Confession** {4}{U/B} — Sorcery
> Target player mills four cards. You draw a card for each creature card put into their graveyard this way.

---

### C082
**Lord Skitter's Butcher** {2}{B} — Creature — Rat Peasant 2/3
> When this creature enters, choose one —
> • Create a 1/1 black Rat creature token with "This token can't block."
> • You may sacrifice another creature. If you do, scry 2, then draw a card.
> • Creatures you control gain menace until end of turn.

The engine says it looks for: `tokens`, `saboteur`

**P082a** — for `saboteur` the engine would bring:
**Desmond Miles** {1}{B} — Legendary Creature — Human Assassin 1/3
> Menace
> Desmond Miles gets +1/+0 for each other Assassin you control and each Assassin card in your graveyard.
> Whenever Desmond Miles deals combat damage to a player, surveil X, where X is the amount of damage it dealt to that player.

**P082b** — for `saboteur` the engine would bring:
**Abyssal Specter** {2}{B}{B} — Creature — Specter 2/3
> Flying
> Whenever this creature deals damage to a player, that player discards a card.

**P082c** — for `tokens` the engine would bring:
**Kathari Bomber** {1}{B}{R} — Creature — Bird Shaman 2/2
> Flying
> When this creature deals combat damage to a player, create two 1/1 red Goblin creature tokens and sacrifice this creature.
> Unearth {3}{B}{R} ({3}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P082d** — for `tokens` the engine would bring:
**Amzu, Swarm's Hunger** {3}{B}{G} — Legendary Creature — Insect Shaman 3/3
> Flying, menace
> Other Insects you control have menace.
> Whenever one or more cards leave your graveyard, you may create a 1/1 black and green Insect creature token, then put a number of +1/+1 counters on it equal to the greatest mana value among those cards. Do this only once each turn.

---

### C083
**Dream-Thief's Bandana** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, look at the top card of their library, then exile it face down. For as long as it remains exiled, you may play it, and mana of any type can be spent to cast that spell.
> Equip {1}

The engine says it looks for: `evasion-granting`

**P083a** — for `evasion-granting` the engine would bring:
**Cloak of Feathers** {U} — Sorcery
> Target creature gains flying until end of turn.
> Draw a card.

**P083b** — for `evasion-granting` the engine would bring:
**How to Start a Riot** {2}{R} — Instant — Lesson
> Target creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)
> Creatures target player controls get +2/+0 until end of turn.

---

### C084
**Ghired's Belligerence** {X}{R}{R} — Sorcery
> Ghired's Belligerence deals X damage divided as you choose among any number of target creatures. Whenever a creature dealt damage this way dies this turn, populate. (Create a token that's a copy of a creature token you control.)

The engine says it looks for: `tokens`

**P084a** — for `tokens` the engine would bring:
**Flamerush Rider** {4}{R} — Creature — Human Warrior 3/3
> Whenever this creature attacks, create a token that's a copy of another target attacking creature and that's tapped and attacking. Exile the token at end of combat.
> Dash {2}{R}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

**P084b** — for `tokens` the engine would bring:
**Elemental Expressionist** {U/R}{U/R}{U/R}{U/R} — Creature — Orc Wizard 4/4
> Magecraft — Whenever you cast or copy an instant or sorcery spell, choose target creature you control. Until end of turn, it gains "If this creature would leave the battlefield, exile it instead of putting it anywhere else" and "When this creature is put into exile, create a 4/4 blue and red Elemental creature token." (Each instance of that ability triggers separately.)

---

### C085
**Ambitious Augmenter** {G} — Creature — Turtle Wizard 1/1
> Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
> When this creature dies, if it had one or more counters on it, create a 0/0 green and blue Fractal creature token, then put this creature's counters on that token.

The engine says it looks for: `sac-outlet`, `x-spells`

**P085a** — for `x-spells` the engine would bring:
**Broodlord** {X}{3}{G} — Creature — Tyranid 3/3
> Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
> Brood Telepathy — When this creature enters, distribute X +1/+1 counters among any number of other target creatures you control.

**P085b** — for `x-spells` the engine would bring:
**Striding Shotcaller // Run the Play** {G}{U} // {X}{G}{U} — Creature — Troll Druid // Sorcery 0/4
> Reach
> Whenever one or more creatures you control deal combat damage to a player, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Put a +1/+1 counter on each of up to X target creatures. Those creatures gain flying until end of turn. Draw a card.

**P085c** — for `sac-outlet` the engine would bring:
**Turntimber Sower** {2}{G} — Creature — Elf Druid 3/3
> Whenever one or more land cards are put into your graveyard from anywhere, create a 0/1 green Plant creature token.
> {G}, Sacrifice three creatures: Return target land card from your graveyard to your hand.

**P085d** — for `sac-outlet` the engine would bring:
**Tend the Pests** {B}{G} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Create X 1/1 black and green Pest creature tokens with "When this token dies, you gain 1 life," where X is the sacrificed creature's power.

---

### C086
**Sparring Dummy** {1}{G} — Artifact Creature — Scarecrow 1/3
> Defender
> {T}: Mill a card. You may put a land card milled this way into your hand. You gain 2 life if a Lesson card is milled this way. (To mill a card, put the top card of your library into your graveyard.)

The engine says it looks for: `lessons`, `graveyard-ability`

**P086a** — for `lessons` the engine would bring:
**Bumi's Feast Lecture** {1}{G} — Sorcery — Lesson
> Create a Food token. Then earthbend X, where X is twice the number of Foods you control. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life." To earthbend X, target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P086b** — for `lessons` the engine would bring:
**Zuko's Exile** {5} — Instant — Lesson
> Exile target artifact, creature, or enchantment. Its controller creates a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P086c** — for `graveyard-ability` the engine would bring:
**Path to the Festival** {2}{G} — Sorcery
> Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle. Then if there are three or more basic land types among lands you control, scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> Flashback {4}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P086d** — for `graveyard-ability` the engine would bring:
**Talons of Wildwood** {1}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)
> {2}{G}: Return this card from your graveyard to your hand.

---

### C087
**Heat Shimmer** {2}{R} — Sorcery
> Create a token that's a copy of target creature, except it has haste and "At the beginning of the end step, exile this token."

The engine says it looks for: `etb`

**P087a** — for `etb` the engine would bring:
**Jaded Sell-Sword** {3}{R} — Creature — Dragon Warrior 4/3
> When this creature enters, if mana from a Treasure was spent to cast it, it gains first strike and haste until end of turn.

**P087b** — for `etb` the engine would bring:
**Coruscation Mage** {1}{R} — Creature — Otter Wizard 2/2
> Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent.

---

### C088
**Electroduplicate** {2}{R} — Sorcery
> Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
> Flashback {2}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `etb`, `discard`, `mill`

**P088a** — for `discard` the engine would bring:
**Bedlam Reveler** {6}{R}{R} — Creature — Devil Horror 3/4
> This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, discard your hand, then draw three cards.

**P088b** — for `discard` the engine would bring:
**Take Out the Trash** {1}{R} — Instant
> Take Out the Trash deals 3 damage to target creature or planeswalker. If you control a Raccoon, you may discard a card. If you do, draw a card.

**P088c** — for `mill` the engine would bring:
**Leyline Dowser** {2} — Artifact
> {1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
> Tap an untapped legendary creature you control: Untap this artifact.

**P088d** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P088e** — for `etb` the engine would bring:
**Lava Hounds** {2}{R}{R} — Creature — Dog 4/4
> Haste
> When this creature enters, it deals 4 damage to you.

**P088f** — for `etb` the engine would bring:
**Garna, the Bloodflame** {3}{B}{R} — Legendary Creature — Human Warrior 3/3
> Flash
> When Garna enters, return to your hand all creature cards in your graveyard that were put there from anywhere this turn.
> Other creatures you control have haste.

---

### C089
**Tarox Bladewing** {2}{R}{R}{R} — Legendary Creature — Dragon 4/3
> Flying, haste
> Grandeur — Discard another card named Tarox Bladewing: Tarox Bladewing gets +X/+X until end of turn, where X is its power.

The engine says it looks for: `card:Tarox_Bladewing`

(no card in the pool supplies `card:Tarox_Bladewing`)

---

### C090
**Vodalian Merchant** {1}{U} — Creature — Merfolk 1/2
> When this creature enters, draw a card, then discard a card.

The engine says it looks for: `graveyard-ability`

**P090a** — for `graveyard-ability` the engine would bring:
**Expendable Lackey** {U} — Creature — Human Citizen 1/1
> {1}{U}, Exile this card from your graveyard: Create a 1/1 blue Fish creature token with "This token can't be blocked." Activate only as a sorcery.

**P090b** — for `graveyard-ability` the engine would bring:
**Dorothea, Vengeful Victim // Dorothea's Retribution** {W}{U} — Legendary Creature — Spirit // Enchantment — Aura 4/4
> Flying
> When Dorothea attacks or blocks, sacrifice it at end of combat.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature has "Whenever this creature attacks, create a 4/4 white Spirit creature token with flying that's tapped and attacking. Sacrifice that token at end of combat."
> If Dorothea's Retribution would be put into a graveyard from anywhere, exile it instead.

---

### C091
**Curious Farm Animals** {W} — Creature — Boar Elk Bird Ox 1/1
> When this creature dies, you gain 3 life.
> {2}, Sacrifice this creature: Destroy up to one target artifact or enchantment.

The engine says it looks for: `sac-outlet`

**P091a** — for `sac-outlet` the engine would bring:
**Extricator of Sin // Extricator of Flesh** {2}{W} — Creature — Human Cleric // Creature — Eldrazi Horror 0/3
> When this creature enters, you may sacrifice another permanent. If you do, create a 3/2 colorless Eldrazi Horror creature token.
> Delirium — At the beginning of your upkeep, if there are four or more card types among cards in your graveyard, transform this creature. // Eldrazi you control have vigilance.
> {2}, {T}, Sacrifice a non-Eldrazi creature: Create a 3/2 colorless Eldrazi Horror creature token.

**P091b** — for `sac-outlet` the engine would bring:
**Blasting Station** {3} — Artifact
> {T}, Sacrifice a creature: This artifact deals 1 damage to any target.
> Whenever a creature enters, you may untap this artifact.

---

### C092
**Tsagan, Raider Warlord** {R}{W}{B} — Legendary Creature — Dinosaur Berserker 1/4
> Double strike
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Whenever Tsagan attacks, creatures you control get +1/+0 until end of turn for each creature you control with first strike or double strike.
> Max speed — Tsagan has deathtouch and other creatures you control have first strike.

The engine says it looks for: `has:creature+first_strike`

**P092a** — for `has:creature+first_strike` the engine would bring:
**Reckless Lackey** {R} — Creature — Goblin Pirate 1/2
> First strike, haste
> {2}{R}, Sacrifice this creature: Draw a card and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P092b** — for `has:creature+first_strike` the engine would bring:
**Consul's Lieutenant** {W}{W} — Creature — Human Soldier 2/1
> First strike
> Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
> Whenever this creature attacks, if it's renowned, other attacking creatures you control get +1/+1 until end of turn.

---

### C093
**Revenant** {4}{B} — Creature — Spirit */*
> Flying
> Revenant's power and toughness are each equal to the number of creature cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P093a** — for `graveyard` the engine would bring:
**Memory Sluice** {U/B} — Sorcery
> Target player mills four cards.
> Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

**P093b** — for `graveyard` the engine would bring:
**Urborg Syphon-Mage** {2}{B} — Creature — Human Spellshaper 2/2
> {2}{B}, {T}, Discard a card: Each other player loses 2 life. You gain life equal to the life lost this way.

**P093c** — for `mill` the engine would bring:
**Grisly Salvage** {B}{G} — Instant
> Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

**P093d** — for `mill` the engine would bring:
**Paradox Shaper // Omit Variables** {1}{U/B} // {U/B} — Creature — Octopus Wizard // Sorcery 1/3
> At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared.
> {2}: Put target card from your graveyard on the bottom of your library. // Mill three cards. (Put the top three cards of your library into your graveyard.)

**P093e** — for `discard` the engine would bring:
**Bog Witch** {2}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Add {B}{B}{B}.

**P093f** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

---

### C094
**Faithless Looting** {R} — Sorcery
> Draw two cards, then discard two cards.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P094a** — for `mill` the engine would bring:
**Breaking // Entering** {U}{B} // {4}{B}{R} — Sorcery // Sorcery
> Target player mills eight cards.
> Fuse (You may cast one or both halves of this card from your hand.) // Put a creature card from a graveyard onto the battlefield under your control. It gains haste until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P094b** — for `mill` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

**P094c** — for `graveyard-ability` the engine would bring:
**Bump in the Night** {B} — Sorcery
> Target opponent loses 3 life.
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P094d** — for `graveyard-ability` the engine would bring:
**Magma Phoenix** {3}{R}{R} — Creature — Phoenix 3/3
> Flying
> When this creature dies, it deals 3 damage to each creature and each player.
> {3}{R}{R}: Return this card from your graveyard to your hand.

**P094e** — for `discard` the engine would bring:
**Invasion of Ergamon // Truga Cliffcharger** {R}{G} — Battle — Siege // Creature — Rhino
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, create a Treasure token. Then you may discard a card. If you do, draw a card. // Trample
> When this creature enters, you may discard a card. If you do, search your library for a land or battle card, reveal it, put it into your hand, then shuffle.

**P094f** — for `discard` the engine would bring:
**Chase Stein, Runaway** {1}{R} — Legendary Creature — Human Hero 2/2
> {T}, Discard a card: Exile the top card of your library. Until the end of your next turn, you may play that card.

---

### C095
**Hollow Marauder** {6}{B} — Creature — Specter Rogue 4/2
> This spell costs {1} less to cast for each creature card in your graveyard.
> Flying
> When this creature enters, any number of target opponents each discard a card. For each of those opponents who didn't discard a card with mana value 4 or greater, draw a card.

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`

**P095a** — for `graveyard-ability` the engine would bring:
**Curious Cadaver** {2}{U}{B} — Creature — Zombie Detective 3/1
> Flying
> When you sacrifice a Clue, return this card from your graveyard to your hand.

**P095b** — for `graveyard-ability` the engine would bring:
**Alien Symbiosis** {1}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1, has menace, and is a Symbiote in addition to its other types.
> You may cast this card from your graveyard by discarding a card in addition to paying its other costs.

**P095c** — for `mill` the engine would bring:
**Cruel Somnophage // Can't Wake Up** {1}{B} // {1}{U} — Creature — Nightmare // Sorcery — Adventure */*
> Cruel Somnophage's power and toughness are each equal to the number of creature cards in all graveyards. // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

**P095d** — for `mill` the engine would bring:
**Gutless Plunderer** {2}{B} — Creature — Skeleton Pirate 2/2
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Raid — When this creature enters, if you attacked this turn, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

**P095e** — for `graveyard` the engine would bring:
**Sinister Concoction** {B} — Enchantment
> {B}, Pay 1 life, Mill a card, Discard a card, Sacrifice this enchantment: Destroy target creature.

**P095f** — for `graveyard` the engine would bring:
**Blood Fountain** {B} — Artifact
> When this artifact enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {3}{B}, {T}, Sacrifice this artifact: Return up to two target creature cards from your graveyard to your hand.

---

### C096
**Lychguard** {2}{B} — Artifact Creature — Necron 2/3
> Guardian Protocols — {3}{B}, Sacrifice this creature: Return all legendary creature cards from your graveyard to your hand.

The engine says it looks for: `mill`, `discard`

**P096a** — for `mill` the engine would bring:
**Madame Hydra, Reanimated** {3}{B} — Legendary Creature — Human Horror Villain 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Madame Hydra gets +1/+1 for each creature card in your graveyard.
> Whenever Madame Hydra enters or attacks, mill two cards. (Put the top two cards of your library into your graveyard.)

**P096b** — for `mill` the engine would bring:
**Testament Bearer** {3}{B} — Creature — Phyrexian Warrior 4/1
> When this creature dies, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P096c** — for `discard` the engine would bring:
**Isolinear Processor** {2} — Artifact
> {T}: Add {C}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source.
> {2}, {T}: Draw a card, then discard a card.

**P096d** — for `discard` the engine would bring:
**Markov Dreadknight** {3}{B}{B} — Creature — Vampire Knight 3/3
> Flying
> {2}{B}, Discard a card: Put two +1/+1 counters on this creature.

---

### C097
**Aang, A Lot to Learn** {2}{G/W} — Legendary Creature — Human Avatar Ally 3/2
> Aang has vigilance as long as there's a Lesson card in your graveyard.
> Whenever another creature you control dies, put a +1/+1 counter on Aang.

The engine says it looks for: `sac-outlet`, `tokens`, `lessons`

**P097a** — for `lessons` the engine would bring:
**Airbending Lesson** {2}{W} — Instant — Lesson
> Airbend target nonland permanent. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
> Draw a card.

**P097b** — for `lessons` the engine would bring:
**Aang's Journey** {2} — Sorcery — Lesson
> Kicker {2} (You may pay an additional {2} as you cast this spell.)
> Search your library for a basic land card. If this spell was kicked, instead search your library for a basic land card and a Shrine card. Reveal those cards, put them into your hand, then shuffle.
> You gain 2 life.

**P097c** — for `sac-outlet` the engine would bring:
**Helm of Possession** {4} — Artifact
> You may choose not to untap this artifact during your untap step.
> {2}, {T}, Sacrifice a creature: Gain control of target creature for as long as you control this artifact and this artifact remains tapped.

**P097d** — for `sac-outlet` the engine would bring:
**Elvish Skysweeper** {G} — Creature — Elf Warrior 1/1
> {4}{G}, Sacrifice a creature: Destroy target creature with flying.

**P097e** — for `tokens` the engine would bring:
**The Swarmweaver** {2}{B}{G} — Legendary Artifact Creature — Scarecrow 2/3
> When The Swarmweaver enters, create two 1/1 black and green Insect creature tokens with flying.
> Delirium — As long as there are four or more card types among cards in your graveyard, Insects and Spiders you control get +1/+1 and have deathtouch.

**P097f** — for `tokens` the engine would bring:
**Myr Sire** {2} — Artifact Creature — Phyrexian Myr 1/1
> When this creature dies, create a 1/1 colorless Phyrexian Myr artifact creature token.

---

### C098
**Senator Peacock** {3}{U}{U} — Legendary Creature — Human Advisor 3/4
> Artifacts you control are Clues in addition to their other types and have "{2}, Sacrifice this artifact: Draw a card."
> Whenever you sacrifice a Clue, target creature can't be blocked this turn.

The engine says it looks for: `saboteur`, `clues`

**P098a** — for `clues` the engine would bring:
**Case of the Filched Falcon** {U} — Enchantment — Case
> When this Case enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> To solve — You control three or more artifacts. (If unsolved, solve at the beginning of your end step.)
> Solved — {2}{U}, Sacrifice this Case: Put four +1/+1 counters on target noncreature artifact. It becomes a 0/0 Bird creature with flying in addition to its other types.

**P098b** — for `clues` the engine would bring:
**Secrets of the Key** {U} — Instant
> Investigate. If this spell was cast from a graveyard, investigate twice instead. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Flashback {3}{U}

**P098c** — for `saboteur` the engine would bring:
**Glint-Eye Nephilim** {U}{B}{R}{G} — Creature — Nephilim 2/2
> Whenever this creature deals combat damage to a player, draw that many cards.
> {1}, Discard a card: This creature gets +1/+1 until end of turn.

**P098d** — for `saboteur` the engine would bring:
**Necromaster Dragon** {3}{U}{B} — Creature — Dragon 4/4
> Flying
> Whenever this creature deals combat damage to a player, you may pay {2}. If you do, create a 2/2 black Zombie creature token and each opponent mills two cards.

---

### C099
**Filth** {3}{B} — Creature — Incarnation 2/2
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> As long as this card is in your graveyard and you control a Swamp, creatures you control have swampwalk.

The engine says it looks for: `discard`, `mill`

**P099a** — for `mill` the engine would bring:
**Taigam, Sidisi's Hand** {3}{U}{B} — Legendary Creature — Human Wizard 3/4
> Skip your draw step.
> At the beginning of your upkeep, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> {B}, {T}, Exile X cards from your graveyard: Target creature gets -X/-X until end of turn.

**P099b** — for `mill` the engine would bring:
**Festerleech** {B} — Creature — Zombie Leech 1/1
> Whenever this creature deals combat damage to a player, you mill two cards.
> {1}{B}: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P099c** — for `discard` the engine would bring:
**Molten-Tail Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {4}, Exile a creature card from your graveyard: This creature deals 4 damage to any target.
> {2}: Regenerate this creature.

**P099d** — for `discard` the engine would bring:
**Urborg Syphon-Mage** {2}{B} — Creature — Human Spellshaper 2/2
> {2}{B}, {T}, Discard a card: Each other player loses 2 life. You gain life equal to the life lost this way.

---

### C100
**Warden of the Beyond** {2}{W} — Creature — Human Wizard 2/2
> Vigilance (Attacking doesn't cause this creature to tap.)
> This creature gets +2/+2 as long as an opponent owns a card in exile.

The engine says it looks for: `opp-exile`

**P100a** — for `opp-exile` the engine would bring:
**Prayer of Binding** {3}{W} — Enchantment
> Flash
> When this enchantment enters, exile up to one target nonland permanent an opponent controls until this enchantment leaves the battlefield. You gain 2 life.

**P100b** — for `opp-exile` the engine would bring:
**Divine Gambit** {W}{W} — Sorcery
> Exile target artifact, creature, or enchantment an opponent controls. That player may put a permanent card from their hand onto the battlefield.

---

### C101
**Grotag Night-Runner** {2}{R} — Creature — Goblin Rogue 2/3
> Whenever this creature deals combat damage to a player, exile the top card of your library. You may play that card this turn.

The engine says it looks for: `evasion-granting`

**P101a** — for `evasion-granting` the engine would bring:
**Gimli's Axe** {2}{R} — Artifact — Equipment
> Equipped creature gets +3/+0.
> As long as equipped creature is legendary, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P101b** — for `evasion-granting` the engine would bring:
**Glaive of the Guildpact** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 for each Gate you control and has vigilance and menace. (A creature with menace can't be blocked except by two or more creatures.)
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C102
**Curious Forager** {2}{G} — Creature — Squirrel Druid 3/2
> When this creature enters, you may forage. When you do, return target permanent card from your graveyard to your hand. (To forage, exile three cards from your graveyard or sacrifice a Food.)

The engine says it looks for: `graveyard`, `mill`, `food`

**P102a** — for `mill` the engine would bring:
**Shigeki, Jukai Visionary** {1}{G} — Legendary Enchantment Creature — Snake Druid 1/3
> {1}{G}, {T}, Return Shigeki to its owner's hand: Reveal the top four cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest into your graveyard.
> Channel — {X}{X}{G}{G}, Discard this card: Return X target nonlegendary cards from your graveyard to your hand.

**P102b** — for `mill` the engine would bring:
**Grapple with the Past** {1}{G} — Instant
> Mill three cards, then you may return a creature or land card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

**P102c** — for `graveyard` the engine would bring:
**Zask, Skittering Swarmlord** {3}{G}{G} — Legendary Creature — Insect 5/5
> You may play lands and cast Insect spells from your graveyard.
> Whenever another Insect you control dies, put it on the bottom of its owner's library, then mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B/G}: Target Insect gets +1/+0 and gains deathtouch until end of turn. ({B/G} can be paid with either {B} or {G}.)

**P102d** — for `graveyard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

**P102e** — for `food` the engine would bring:
**Pippin, Warden of Isengard** {B}{G} — Legendary Creature — Halfling Advisor 2/2
> Partner with Merry, Warden of Isengard (When this creature enters, target player may put Merry into their hand from their library, then shuffle.)
> {1}, {T}: Create a Food token.
> {T}, Sacrifice four Foods: Other creatures you control get +3/+3 and gain haste until end of turn. Activate only as a sorcery.

**P102f** — for `food` the engine would bring:
**Tough Cookie** {1}{G} — Artifact Creature — Food Golem 2/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{G}: Until end of turn, target noncreature artifact you control becomes a 4/4 artifact creature.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

---

### C103
**Flame Discharge** {X}{R} — Instant
> Flame Discharge deals X damage to target creature or planeswalker. If you controlled a modified creature as you cast this spell, it deals X plus 2 damage instead. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `counters`, `equipment`

**P103a** — for `equipment` the engine would bring:
**Dissection Tools** {5} — Artifact — Equipment
> When this Equipment enters, manifest dread, then attach this Equipment to that creature.
> Equipped creature gets +2/+2 and has deathtouch and lifelink.
> Equip—Sacrifice a creature.

**P103b** — for `equipment` the engine would bring:
**Sword of the Animist** {2} — Legendary Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Equip {2}

**P103c** — for `counters` the engine would bring:
**Arcbound Overseer** {8} — Artifact Creature — Golem 0/0
> At the beginning of your upkeep, put a +1/+1 counter on each creature you control with modular.
> Modular 6 (This creature enters with six +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P103d** — for `counters` the engine would bring:
**Armory of Iroas** {2} — Artifact — Equipment
> Whenever equipped creature attacks, put a +1/+1 counter on it.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C104
**Karolina Dean, Runaway** {3}{R} — Legendary Creature — Alien Hero 3/3
> Flying
> At the beginning of your first main phase, add {W}{U}{B}{R}{G}. This mana can't be spent to cast spells from your hand.

The engine says it looks for: `mana-sink`, `graveyard-ability`, `cast-from-exile`

**P104a** — for `mana-sink` the engine would bring:
**Olivia Voldaren** {2}{B}{R} — Legendary Creature — Vampire 3/3
> Flying
> {1}{R}: Olivia Voldaren deals 1 damage to another target creature. That creature becomes a Vampire in addition to its other types. Put a +1/+1 counter on Olivia Voldaren.
> {3}{B}{B}: Gain control of target Vampire for as long as you control Olivia Voldaren.

**P104b** — for `mana-sink` the engine would bring:
**Nightfire Giant** {4}{B} — Creature — Zombie Giant 4/3
> This creature gets +1/+1 as long as you control a Mountain.
> {4}{R}: This creature deals 2 damage to any target.

**P104c** — for `graveyard-ability` the engine would bring:
**Tidings of War** {R} — Sorcery
> Amass Goblins 1. If this spell was cast from a graveyard, amass Goblins 3 instead. (To amass Goblins X, put X +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P104d** — for `graveyard-ability` the engine would bring:
**Relentless X-ATM092** {6} — Artifact Creature — Robot Spider 6/5
> This creature can't be blocked except by three or more creatures.
> {8}: Return this card from your graveyard to the battlefield tapped with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

**P104e** — for `cast-from-exile` the engine would bring:
**The Flux** {2}{R}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after VI.)
> I — This Saga deals 4 damage to target creature an opponent controls.
> II, III, IV, V — Exile the top card of your library. You may play that card this turn.
> VI — Add six {R}.

**P104f** — for `cast-from-exile` the engine would bring:
**Tuskeri Firewalker** {2}{R} — Creature — Human Berserker 3/2
> Boast — {1}: Exile the top card of your library. You may play that card this turn. (Activate only if this creature attacked this turn and only once each turn.)

---

### C105
**Pestilent Cauldron // Restorative Burst** {2}{B} — Artifact // Sorcery
> {T}, Discard a card: Create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."
> {1}, {T}: Each opponent mills cards equal to the amount of life you gained this turn.
> {4}, {T}: Exile four target cards from a single graveyard. Draw a card. // Return up to two target creature, land, and/or planeswalker cards from your graveyard to your hand. Each player gains 4 life. Exile Restorative Burst.

The engine says it looks for: `graveyard-ability`, `lifegain`, `mill`

**P105a** — for `mill` the engine would bring:
**Ransack the Lab** {1}{B} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P105b** — for `mill` the engine would bring:
**Unseal the Necropolis** {2}{B} — Instant
> Each player mills three cards. Then you return up to two creature cards from your graveyard to your hand. (To mill three cards, a player puts the top three cards of their library into their graveyard.)

**P105c** — for `lifegain` the engine would bring:
**Grasping Thrull** {3}{W}{B} — Creature — Thrull 3/3
> Flying
> When this creature enters, it deals 2 damage to each opponent and you gain 2 life.

**P105d** — for `lifegain` the engine would bring:
**Bloodrite Invoker** {2}{B} — Creature — Vampire Shaman 3/1
> {8}: Target player loses 3 life and you gain 3 life.

**P105e** — for `graveyard-ability` the engine would bring:
**Tenacious Underdog** {1}{B} — Creature — Human Warrior 3/2
> Blitz—{2}{B}{B}, Pay 2 life. (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)
> You may cast this card from your graveyard using its blitz ability.

**P105f** — for `graveyard-ability` the engine would bring:
**Wickerfolk Indomitable** {3}{B} — Artifact Creature — Scarecrow 4/3
> You may cast this card from your graveyard by paying 2 life and sacrificing an artifact or creature in addition to paying its other costs.

---

### C106
**Soul Separator** {3} — Artifact
> {5}, {T}, Sacrifice this artifact: Exile target creature card from your graveyard. Create a token that's a copy of that card, except it's 1/1, it's a Spirit in addition to its other types, and it has flying. Create a black Zombie creature token with power equal to that card's power and toughness equal to that card's toughness.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P106a** — for `discard` the engine would bring:
**Bloodsoaked Altar** {4}{B}{B} — Artifact
> {T}, Pay 2 life, Discard a card, Sacrifice a creature: Create a 5/5 black Demon creature token with flying. Activate only as a sorcery.

**P106b** — for `discard` the engine would bring:
**Contract Hero** {2}{R} — Creature — Human Mercenary Hero 2/3
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, this creature gets +2/+0 until end of turn.

**P106c** — for `graveyard` the engine would bring:
**Senate Guildmage** {W}{U} — Creature — Human Wizard 2/2
> {W}, {T}: You gain 2 life.
> {U}, {T}: Draw a card, then discard a card.

**P106d** — for `graveyard` the engine would bring:
**Snarling Gorehound** {B} — Creature — Dog 1/1
> Menace
> Whenever another creature you control with power 2 or less enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P106e** — for `mill` the engine would bring:
**Splinterfright** {2}{G} — Creature — Elemental */*
> Trample
> Splinterfright's power and toughness are each equal to the number of creature cards in your graveyard.
> At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)

**P106f** — for `mill` the engine would bring:
**Mulch** {1}{G} — Sorcery
> Reveal the top four cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.

---

### C107
**Jhoira, Ageless Innovator** {U}{R} — Legendary Creature — Human Artificer 2/3
> {T}: Put two ingenuity counters on Jhoira, then you may put an artifact card with mana value X or less from your hand onto the battlefield, where X is the number of ingenuity counters on Jhoira.

The engine says it looks for: `artifacts`

**P107a** — for `artifacts` the engine would bring:
**Master's Guide-Mural // Master's Manufactory** {3}{W}{U} — Artifact // Artifact
> When this artifact enters, create a 4/4 white and blue Golem artifact creature token.
> Craft with artifact {4}{W}{W}{U} ({4}{W}{W}{U}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // {T}: Create a 4/4 white and blue Golem artifact creature token. Activate only if this artifact or another artifact entered the battlefield under your control this turn.

**P107b** — for `artifacts` the engine would bring:
**Metalhead** {4}{U} — Legendary Artifact Creature — Robot Turtle 4/4
> When Metalhead enters, return up to one other target artifact or creature to its owner's hand.
> {R}, Sacrifice another artifact: Put a +1/+1 counter on Metalhead. He gains menace and haste until end of turn.

---

### C108
**Thrash of Raptors** {3}{R} — Creature — Dinosaur 3/3
> As long as you control another Dinosaur, this creature gets +2/+0 and has trample.

The engine says it looks for: `tribe-dinosaur`

**P108a** — for `tribe-dinosaur` the engine would bring:
**Fire-Belly Changeling** {1}{R} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> {R}: This creature gets +1/+0 until end of turn. Activate no more than twice each turn.

**P108b** — for `tribe-dinosaur` the engine would bring:
**Pyroceratops** {3}{R} — Creature — Elemental Dinosaur 2/3
> Trample
> Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

---

### C109
**Azorius Aethermage** {1}{W}{U} — Creature — Human Wizard 1/1
> Whenever a permanent is returned to your hand, you may pay {1}. If you do, draw a card.

The engine says it looks for: `etb`, `bounce`

**P109a** — for `bounce` the engine would bring:
**Galestrike** {2}{U} — Instant
> Return target tapped creature to its owner's hand.
> Draw a card.

**P109b** — for `bounce` the engine would bring:
**Leave in the Dust** {3}{U} — Instant
> Return target nonland permanent to its owner's hand.
> Draw a card.

**P109c** — for `etb` the engine would bring:
**Temur Tawnyback** {2/G}{2/U}{2/R} — Creature — Beast 4/3
> When this creature enters, draw a card, then discard a card.

**P109d** — for `etb` the engine would bring:
**Giant-Sized Flying Ant** {3}{U} — Creature — Insect 3/2
> Flash
> Flying
> When this creature enters, choose one —
> • Tap target nonland permanent.
> • Untap target nonland permanent.

---

### C110
**Dwalin, Weaponmaster** {1}{R/W} — Legendary Creature — Dwarf Warrior 2/1
> First strike
> Whenever Dwalin enters or attacks, put a hone counter on each Equipment you control. (Each hone counter on an Equipment grants +1/+0 to equipped creature.)

The engine says it looks for: `equipment`

**P110a** — for `equipment` the engine would bring:
**Bonehoard** {4} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +X/+X, where X is the number of creature cards in all graveyards.
> Equip {2}

**P110b** — for `equipment` the engine would bring:
**The Black Arrow** {3} — Legendary Artifact — Equipment
> Flash
> When The Black Arrow enters, it deals 1 damage to any target. If a Dragon is dealt damage this way, destroy it.
> Equipped creature gets +1/+1 and has reach.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C111
**Wickerfolk Indomitable** {3}{B} — Artifact Creature — Scarecrow 4/3
> You may cast this card from your graveyard by paying 2 life and sacrificing an artifact or creature in addition to paying its other costs.

The engine says it looks for: `sacrifice`, `discard`, `mill`

**P111a** — for `sacrifice` the engine would bring:
**Kathari Bomber** {1}{B}{R} — Creature — Bird Shaman 2/2
> Flying
> When this creature deals combat damage to a player, create two 1/1 red Goblin creature tokens and sacrifice this creature.
> Unearth {3}{B}{R} ({3}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P111b** — for `sacrifice` the engine would bring:
**Ambitious Aetherborn** {4}{B} — Creature — Aetherborn Artificer 4/3
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P111c** — for `mill` the engine would bring:
**Bloodcurdler** {1}{B} — Creature — Horror 1/1
> Flying
> At the beginning of your upkeep, mill a card.
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has "At the beginning of your end step, exile two cards from your graveyard."

**P111d** — for `mill` the engine would bring:
**Coerced Confession** {4}{U/B} — Sorcery
> Target player mills four cards. You draw a card for each creature card put into their graveyard this way.

**P111e** — for `discard` the engine would bring:
**Molten-Tail Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {4}, Exile a creature card from your graveyard: This creature deals 4 damage to any target.
> {2}: Regenerate this creature.

**P111f** — for `discard` the engine would bring:
**Cryptbreaker** {B} — Creature — Zombie 1/1
> {1}{B}, {T}, Discard a card: Create a 2/2 black Zombie creature token.
> Tap three untapped Zombies you control: You draw a card and lose 1 life.

---

### C112
**Wanderer's Strike** {4}{W} — Sorcery
> Exile target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`

**P112a** — for `counters` the engine would bring:
**Dig Site Inventory** {W} — Sorcery
> Put a +1/+1 counter on target creature you control. It gains vigilance until end of turn.
> Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P112b** — for `counters` the engine would bring:
**Armory of Iroas** {2} — Artifact — Equipment
> Whenever equipped creature attacks, put a +1/+1 counter on it.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C113
**Slaughter Drone** {1}{B} — Creature — Eldrazi Drone 2/2
> Devoid (This card has no color.)
> {C}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it. {C} represents colorless mana.)

The engine says it looks for: `colorless-mana`

**P113a** — for `colorless-mana` the engine would bring:
**Dungeon Map** {3} — Artifact
> {T}: Add {C}.
> {3}, {T}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

**P113b** — for `colorless-mana` the engine would bring:
**Unstable Obelisk** {3} — Artifact
> {T}: Add {C}.
> {7}, {T}, Sacrifice this artifact: Destroy target permanent.

---

### C114
**Grim Reaper's Scythe** {2}{B} — Legendary Artifact
> Whenever one or more creature cards leave your graveyard, create a 2/2 black Zombie creature token.
> {3}{B}, {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield with a finality counter on it. Activate only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

The engine says it looks for: `graveyard`, `death-trigger`, `tokens`, `mill`, `discard`, `has:creature+graveyard-ability`

**P114a** — for `tokens` the engine would bring:
**Nightsquad Commando** {2}{B} — Creature — Human Soldier 2/3
> When this creature enters, if you attacked this turn, create a 1/1 white Human Soldier creature token.

**P114b** — for `tokens` the engine would bring:
**Rolling Hamsphere** {7} — Artifact — Vehicle 4/4
> This Vehicle gets +1/+1 for each Hamster you control.
> Whenever this Vehicle attacks, create three 1/1 red Hamster creature tokens, then it deals X damage to any target, where X is the number of Hamsters you control.
> Crew 3

**P114c** — for `graveyard` the engine would bring:
**Umbral Collar Zealot** {1}{B} — Creature — Human Cleric 3/2
> Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P114d** — for `graveyard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P114e** — for `discard` the engine would bring:
**Skirk Ridge Exhumer** {1}{B} — Creature — Zombie Spellshaper 1/1
> {B}, {T}, Discard a card: Create a 1/1 black Zombie Goblin creature token named Festering Goblin. It has "When this token dies, target creature gets -1/-1 until end of turn."

**P114f** — for `discard` the engine would bring:
**Merciless Eternal** {2}{B} — Creature — Zombie Cleric 2/2
> Afflict 2 (Whenever this creature becomes blocked, defending player loses 2 life.)
> {2}{B}, Discard a card: This creature gets +2/+2 until end of turn.

---

### C115
**Tainted Observer** {1}{G}{U} — Creature — Phyrexian Bird 2/3
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `poison`, `tokens`

**P115a** — for `counters` the engine would bring:
**Xindi Surveyors** {2}{G} — Creature — Xindi Scientist 3/2
> Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.

**P115b** — for `counters` the engine would bring:
**Tam's Resistance** {1}{G/U} — Sorcery
> Put a +1/+1 counter on up to one target creature. It gains vigilance until end of turn.
> Empower Jace 4. (Put four loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P115c** — for `tokens` the engine would bring:
**Infestation Expert // Infested Werewolf** {4}{G} — Creature — Human Werewolf // Creature — Werewolf 3/4
> Whenever this creature enters or attacks, create a 1/1 green Insect creature token.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature enters or attacks, create two 1/1 green Insect creature tokens.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P115d** — for `tokens` the engine would bring:
**Migratory Route** {3}{W}{U} — Sorcery
> Create four 1/1 white Bird creature tokens with flying.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P115e** — for `poison` the engine would bring:
**Virulent Silencer** {3} — Artifact Creature — Robot Assassin 2/3
> Whenever a nontoken artifact creature you control deals combat damage to a player, that player gets two poison counters. (A player with ten or more poison counters loses the game.)

**P115f** — for `poison` the engine would bring:
**Noxious Assault** {3}{G}{G} — Sorcery
> Creatures you control get +2/+2 until end of turn. Whenever a creature blocks this turn, its controller gets a poison counter.

---

### C116
**Bristling Hydra** {2}{G}{G} — Creature — Hydra 4/3
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}{E}{E}: Put a +1/+1 counter on this creature. It gains hexproof until end of turn.

The engine says it looks for: `energy`

**P116a** — for `energy` the engine would bring:
**Highspire Infusion** {1}{G} — Instant
> Target creature gets +3/+3 until end of turn. You get {E}{E} (two energy counters).

**P116b** — for `energy` the engine would bring:
**Longtusk Cub** {1}{G} — Creature — Cat 2/2
> Whenever this creature deals combat damage to a player, you get {E}{E} (two energy counters).
> Pay {E}{E}: Put a +1/+1 counter on this creature.

---

### C117
**Vat of Rebirth** {B} — Artifact
> Whenever another artifact or creature you control is put into a graveyard from the battlefield, put an oil counter on this artifact.
> {2}{B}, {T}, Remove four oil counters from this artifact: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

The engine says it looks for: `discard`, `mill`

**P117a** — for `mill` the engine would bring:
**Corpse Churn** {1}{B} — Instant
> Mill three cards, then you may return a creature card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

**P117b** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P117c** — for `discard` the engine would bring:
**Gluttonous Guest** {2}{B} — Creature — Vampire 1/4
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Blood token, you gain 1 life.

**P117d** — for `discard` the engine would bring:
**Tomb Robber** {2}{B} — Creature — Human Pirate 1/1
> Menace
> {1}, Discard a card: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

---

### C118
**Shivan Sand-Mage** {2}{R}{R} — Creature — Lizard Shaman 3/2
> When this creature enters, choose one —
> • Remove two time counters from target permanent or suspended card.
> • Put two time counters on target permanent with a time counter on it or suspended card.
> Suspend 4—{R}

The engine says it looks for: `time-counters`

**P118a** — for `time-counters` the engine would bring:
**Keldon Halberdier** {4}{R} — Creature — Human Warrior 4/1
> First strike
> Suspend 4—{R} (Rather than cast this card from your hand, you may pay {R} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

**P118b** — for `time-counters` the engine would bring:
**Rift Bolt** {2}{R} — Sorcery
> Rift Bolt deals 3 damage to any target.
> Suspend 1—{R} (Rather than cast this card from your hand, you may pay {R} and exile it with a time counter on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

---

### C119
**Twilight's Call** {4}{B}{B} — Sorcery
> You may cast this spell as though it had flash if you pay {2} more to cast it. (You may cast it any time you could cast an instant.)
> Each player returns all creature cards from their graveyard to the battlefield.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P119a** — for `graveyard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P119b** — for `graveyard` the engine would bring:
**Namazu Trader** {3}{B} — Creature — Fish Citizen 3/4
> When this creature enters, you lose 1 life and create a Treasure token.
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P119c** — for `mill` the engine would bring:
**Drown in Filth** {B}{G} — Sorcery
> Choose target creature. Mill four cards, then that creature gets -1/-1 until end of turn for each land card in your graveyard.

**P119d** — for `mill` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

**P119e** — for `discard` the engine would bring:
**Madame Masque** {4}{B} — Legendary Creature — Human Villain 3/2
> When Madame Masque enters, she connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you draw your second card each turn, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

**P119f** — for `discard` the engine would bring:
**Ruthless Disposal** {4}{B} — Sorcery
> As an additional cost to cast this spell, discard a card and sacrifice a creature.
> Two target creatures each get -13/-13 until end of turn.

---

### C120
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

The engine says it looks for: `graveyard-ability`, `mill`, `discard`

**P120a** — for `graveyard-ability` the engine would bring:
**Acorn Harvest** {3}{G} — Sorcery
> Create two 1/1 green Squirrel creature tokens.
> Flashback—{1}{G}, Pay 3 life. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P120b** — for `graveyard-ability` the engine would bring:
**Timeless Witness** {2}{G}{G} — Creature — Human Shaman 2/1
> When this creature enters, return target card from your graveyard to your hand.
> Eternalize {5}{G}{G} ({5}{G}{G}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Shaman with no mana cost. Eternalize only as a sorcery.)

**P120c** — for `discard` the engine would bring:
**Smuggler's Copter** {2} — Artifact — Vehicle 3/3
> Flying
> Whenever this Vehicle attacks or blocks, you may draw a card. If you do, discard a card.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P120d** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P120e** — for `mill` the engine would bring:
**Discerning Taste** {2}{B} — Sorcery
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain life equal to the greatest power among creature cards put into your graveyard this way.

**P120f** — for `mill` the engine would bring:
**Skola Grovedancer** {1}{G} — Enchantment Creature — Satyr Druid 2/2
> Whenever a land card is put into your graveyard from anywhere, you gain 1 life.
> {2}{G}: Mill a card. (Put the top card of your library into your graveyard.)
