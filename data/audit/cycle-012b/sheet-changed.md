# Pairing audit cycle-012b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-012b/A1.txt.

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

### C004
**Woe Strider** {2}{B} — Creature — Horror 3/2
> When this creature enters, create a 0/1 white Goat creature token.
> Sacrifice another creature: Scry 1.
> Escape—{3}{B}{B}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with two +1/+1 counters on it.

The engine says it looks for: `death-trigger`, `discard`, `mill`, `tokens`

**P004a** — for `discard` the engine would bring:
**Elusive Tormentor // Insidious Mist** {2}{B}{B} — Creature — Vampire Wizard // Creature — Elemental 4/4
> {1}, Discard a card: Transform this creature. // Hexproof, indestructible
> This creature can't block and can't be blocked.
> Whenever this creature attacks and isn't blocked, you may pay {2}{B}. If you do, transform it.

**P004b** — for `discard` the engine would bring:
**Professor Onyx** {4}{B}{B} — Legendary Planeswalker — Liliana
> Magecraft — Whenever you cast or copy an instant or sorcery spell, each opponent loses 2 life and you gain 2 life.
> +1: You lose 1 life. Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> −3: Each opponent sacrifices a creature with the greatest power among creatures that player controls.
> −8: Each opponent may discard a card. If they don't, they lose 3 life. Repeat this process six more times.

**P004c** — for `mill` the engine would bring:
**Snooping Newsie** {U}{B} — Creature — Human Rogue 2/2
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there are five or more mana values among cards in your graveyard, this creature gets +1/+1 and has lifelink.

**P004d** — for `mill` the engine would bring:
**Resentful Revelation** {1}{B} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P004e** — for `death-trigger` the engine would bring:
**Black Cat** {1}{B} — Creature — Zombie Cat 1/1
> When this creature dies, target opponent discards a card at random.

**P004f** — for `death-trigger` the engine would bring:
**Hobbling Zombie** {2}{B} — Creature — Zombie 2/2
> Deathtouch
> When this creature dies, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

---

### C006
**Harness by Force** {1}{R}{R} — Sorcery
> Strive — This spell costs {2}{R} more to cast for each target beyond the first.
> Gain control of any number of target creatures until end of turn. Untap those creatures. They gain haste until end of turn.

The engine says it looks for: `sac-outlet`

**P006a** — for `sac-outlet` the engine would bring:
**Blasting Station** {3} — Artifact
> {T}, Sacrifice a creature: This artifact deals 1 damage to any target.
> Whenever a creature enters, you may untap this artifact.

**P006b** — for `sac-outlet` the engine would bring:
**Spawn-Gang Commander** {3}{R}{R} — Creature — Eldrazi Goblin 2/2
> Devoid (This card has no color.)
> When you cast this spell, create three 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
> {1}{C}, Sacrifice an Eldrazi: This creature deals 2 damage to any target.

---

### C008
**Bolrac-Clan Crusher** {3}{R}{G} — Creature — Ogre Warrior 4/4
> {T}, Remove a +1/+1 counter from a creature you control: This creature deals 2 damage to any target.

The engine says it looks for: `counters`

**P008a** — for `counters` the engine would bring:
**Faithful Watchdog** {G}{W} — Creature — Dog 0/0
> Vigilance
> This creature enters with three +1/+1 counters on it.

**P008b** — for `counters` the engine would bring:
**Surrak and Goreclaw** {4}{G}{G} — Legendary Creature — Human Bear 6/5
> Trample
> Other creatures you control have trample.
> Whenever another nontoken creature you control enters, put a +1/+1 counter on it. It gains haste until end of turn.

---

### C012
**It That Heralds the End** {1}{C} — Creature — Eldrazi Drone 2/2
> Colorless spells you cast with mana value 7 or greater cost {1} less to cast.
> Other colorless creatures you control get +1/+1.

The engine says it looks for: `colorless-mana`, `has:creature+colorless`, `has:card+colorless+mv>=7`

**P012a** — for `colorless-mana` the engine would bring:
**Talisman of Unity** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {G} or {W}. This artifact deals 1 damage to you.

**P012b** — for `colorless-mana` the engine would bring:
**Pawn of Ulamog** {1}{B}{B} — Creature — Vampire Shaman 2/2
> Whenever this creature or another nontoken creature you control dies, you may create a 0/1 colorless Eldrazi Spawn creature token. It has "Sacrifice this token: Add {C}."

**P012c** — for `has:creature+colorless` the engine would bring:
**Hovermyr** {2} — Artifact Creature — Myr 1/2
> Flying, vigilance

**P012d** — for `has:creature+colorless` the engine would bring:
**Shrine Steward** {5} — Artifact Creature — Construct 3/2
> When this creature enters, you may search your library for an Aura or Shrine card, reveal it, put it into your hand, then shuffle.

**P012e** — for `has:card+colorless+mv>=7` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P012f** — for `has:card+colorless+mv>=7` the engine would bring:
**Ruin Processor** {7} — Creature — Eldrazi Processor 7/8
> When you cast this spell, you may put a card an opponent owns from exile into that player's graveyard. If you do, you gain 5 life.

---

### C024
**Drivnod, Carnage Dominus** {3}{B}{B} — Legendary Creature — Phyrexian Horror 8/3
> If a creature dying causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
> {B/P}{B/P}, Exile three creature cards from your graveyard: Put an indestructible counter on Drivnod. ({B/P} can be paid with either {B} or 2 life.)

The engine says it looks for: `graveyard`, `death-trigger`, `sac-outlet`, `mill`

**P024a** — for `sac-outlet` the engine would bring:
**Spontaneous Combustion** {1}{B}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Spontaneous Combustion deals 3 damage to each creature.

**P024b** — for `sac-outlet` the engine would bring:
**Sidequest: Hunt the Mark // Yiazmat, Ultimate Mark** {3}{B}{B} — Enchantment // Legendary Creature — Dragon
> When this enchantment enters, destroy up to one target creature.
> At the beginning of your end step, if a creature died under an opponent's control this turn, create a Treasure token. Then if you control three or more Treasures, transform this enchantment. // {1}{B}, Sacrifice another creature or artifact: Yiazmat gains indestructible until end of turn. Tap it.

**P024c** — for `mill` the engine would bring:
**One Ring to Rule Them All** {2}{B}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — The Ring tempts you, then each player mills cards equal to your Ring-bearer's power.
> II — Destroy all nonlegendary creatures.
> III — Each opponent loses 1 life for each creature card in that player's graveyard.

**P024d** — for `mill` the engine would bring:
**Shadow Prophecy** {2}{B} — Instant
> Domain — Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to two of them into your hand and the rest into your graveyard. You lose 2 life.

**P024e** — for `death-trigger` the engine would bring:
**Shambling Ghast** {B} — Creature — Zombie 1/1
> When this creature dies, choose one —
> • Target creature an opponent controls gets -1/-1 until end of turn.
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P024f** — for `death-trigger` the engine would bring:
**Definitely Not a Turtle** {3} — Creature — Mutant Ninja Turtle 3/2
> When this creature dies, look at the top six cards of your library. You may reveal a land or legendary Turtle card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

---

### C030
**Tablet of Compleation** {2} — Artifact
> {T}: Put an oil counter on this artifact.
> {T}: Add {C}. Activate only if this artifact has two or more oil counters on it.
> {1}, {T}: Draw a card. Activate only if this artifact has five or more oil counters on it.

The engine says it looks for: `proliferate`

**P030a** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

**P030b** — for `proliferate` the engine would bring:
**Kiora's Dambreaker** {5}{U} — Creature — Leviathan 5/6
> When this creature enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C032
**Kurkesh, Onakke Ancient** {2}{R}{R} — Legendary Creature — Ogre Spirit 4/3
> Whenever you activate an ability of an artifact, if it isn't a mana ability, you may pay {R}. If you do, copy that ability. You may choose new targets for the copy.

The engine says it looks for: `artifacts`, `has:artifact+activated-ability`

**P032a** — for `has:artifact+activated-ability` the engine would bring:
**Paragon of Modernity** {4} — Artifact Creature — Angel Warrior 2/2
> Flying
> {3}: This creature gets +1/+1 until end of turn. If exactly three colors of mana were spent to activate this ability, put a +1/+1 counter on it instead.

**P032b** — for `has:artifact+activated-ability` the engine would bring:
**Power Plant Worker** {5} — Artifact Creature — Assembly-Worker 4/4
> {3}: This creature gets +2/+2 until end of turn. If you control creatures named Mine Worker and Tower Worker, put two +1/+1 counters on this creature instead. Activate only once each turn.

**P032c** — for `artifacts` the engine would bring:
**Tamiyo's Journal** {5} — Legendary Artifact — Book
> At the beginning of your upkeep, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {T}, Sacrifice three Clues: Search your library for a card, put that card into your hand, then shuffle.

**P032d** — for `artifacts` the engine would bring:
**Mirran Banesplitter** {R} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +2/+0.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C042
**Phyrexian Juggernaut** {6} — Artifact Creature — Phyrexian Juggernaut 5/5
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> This creature attacks each combat if able.

The engine says it looks for: `poison`

**P042a** — for `poison` the engine would bring:
**Cystbearer** {2}{G} — Creature — Phyrexian Beast 2/3
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P042b** — for `poison` the engine would bring:
**Kinzu of the Bleak Coven** {4}{B} — Legendary Creature — Phyrexian Vampire 5/4
> Flying
> Whenever another nontoken creature you control dies, you may pay 2 life and exile it. If you do, create a token that's a copy of that creature, except it's 1/1 and has toxic 1. (Players dealt combat damage by it also get a poison counter.)

---

### C046
**Dose of Dawnglow** {4}{B} — Instant
> Return target creature card from your graveyard to the battlefield. Then if it isn't your main phase, blight 2. (Put two -1/-1 counters on a creature you control.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P046a** — for `discard` the engine would bring:
**Bloodcrazed Socialite** {3}{B} — Creature — Vampire 3/3
> Menace
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever this creature attacks, you may sacrifice a Blood token. If you do, it gets +2/+2 until end of turn.

**P046b** — for `discard` the engine would bring:
**Ghoulsteed** {4}{B} — Creature — Zombie Horse 4/4
> {2}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P046c** — for `mill` the engine would bring:
**Returned Centaur** {3}{B} — Creature — Zombie Centaur 2/4
> When this creature enters, target player mills four cards.

**P046d** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P046e** — for `graveyard` the engine would bring:
**Urborg Syphon-Mage** {2}{B} — Creature — Human Spellshaper 2/2
> {2}{B}, {T}, Discard a card: Each other player loses 2 life. You gain life equal to the life lost this way.

**P046f** — for `graveyard` the engine would bring:
**Tricorder** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C056
**Pensive Professor** {1}{U}{U} — Creature — Human Wizard 0/2
> Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
> Whenever one or more +1/+1 counters are put on this creature, draw a card.

The engine says it looks for: `spells`, `counter-giver`

**P056a** — for `counter-giver` the engine would bring:
**Armory of Iroas** {2} — Artifact — Equipment
> Whenever equipped creature attacks, put a +1/+1 counter on it.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P056b** — for `counter-giver` the engine would bring:
**Ordeal of Thassa** {1}{U} — Enchantment — Aura
> Enchant creature
> Whenever enchanted creature attacks, put a +1/+1 counter on it. Then if it has three or more +1/+1 counters on it, sacrifice this Aura.
> When you sacrifice this Aura, draw two cards.

**P056c** — for `spells` the engine would bring:
**Uncovered Clues** {2}{U} — Sorcery
> Look at the top four cards of your library. You may reveal up to two instant and/or sorcery cards from among them and put the revealed cards into your hand. Put the rest on the bottom of your library in any order.

**P056d** — for `spells` the engine would bring:
**Thwart** {2}{U}{U} — Instant
> You may return three Islands you control to their owner's hand rather than pay this spell's mana cost.
> Counter target spell.

---

### C065
**Floral Evoker** {2}{G} — Creature — Snake Druid 2/3
> Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.
> {G}, Discard a creature card: Return target land card from your graveyard to the battlefield tapped.

The engine says it looks for: `landfall`, `graveyard-ability`, `mill`, `discard`

**P065a** — for `graveyard-ability` the engine would bring:
**Bestial Incursion** {3}{G} — Sorcery
> Create a 4/4 green Beast creature token with trample.
> Flashback {5}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P065b** — for `graveyard-ability` the engine would bring:
**Bookwurm** {7}{G} — Creature — Wurm 7/7
> Trample
> When this creature enters, you gain 3 life and draw a card.
> {2}{G}: Put this card from your graveyard into your library third from the top.

**P065c** — for `mill` the engine would bring:
**Ooze Patrol** {3}{G} — Creature — Ooze 2/2
> When this creature enters, mill two cards, then put a +1/+1 counter on this creature for each artifact and/or creature card in your graveyard. (To mill two cards, put the top two cards of your library into your graveyard.)

**P065d** — for `mill` the engine would bring:
**Grisly Salvage** {B}{G} — Instant
> Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

**P065e** — for `landfall` the engine would bring:
**Cavalier of Thorns** {2}{G}{G}{G} — Creature — Elemental Knight 5/6
> Reach
> When this creature enters, reveal the top five cards of your library. Put a land card from among them onto the battlefield and the rest into your graveyard.
> When this creature dies, you may exile it. If you do, put another target card from your graveyard on top of your library.

**P065f** — for `landfall` the engine would bring:
**Scout the Wilderness** {2}{G} — Sorcery
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. If this spell was kicked, create two 1/1 white Soldier creature tokens.

---

### C073
**Cavalier of Night** {2}{B}{B}{B} — Creature — Elemental Knight 4/5
> Lifelink
> When this creature enters, you may sacrifice another creature. When you do, destroy target creature an opponent controls.
> When this creature dies, return target creature card with mana value 3 or less from your graveyard to the battlefield.

The engine says it looks for: `tokens`, `sac-outlet`, `death-trigger`

**P073a** — for `tokens` the engine would bring:
**Traumatic Revelation** {1}{B} — Sorcery
> Target opponent reveals their hand. You may choose a creature or battle card from it. If you do, that player discards that card. If you don't, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

**P073b** — for `tokens` the engine would bring:
**Rukarumel, Biologist** {W}{U}{B}{R}{G} — Legendary Creature — Human Wizard 3/3
> As Rukarumel enters, choose a creature type.
> Slivers you control and nontoken creatures you control are the chosen type in addition to their other creature types. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.
> {3}, {T}: Create a 1/1 colorless Sliver creature token.

**P073c** — for `sac-outlet` the engine would bring:
**Final Strike** {2}{B}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Final Strike deals damage to target opponent or planeswalker equal to the sacrificed creature's power.

**P073d** — for `sac-outlet` the engine would bring:
**Marsh Flitter** {3}{B} — Creature — Faerie Rogue 1/1
> Flying
> When this creature enters, create two 1/1 black Goblin Rogue creature tokens.
> Sacrifice a Goblin: This creature has base power and toughness 3/3 until end of turn.

**P073e** — for `death-trigger` the engine would bring:
**Friendly Teddy** {2} — Artifact Creature — Bear Toy 2/2
> When this creature dies, each player draws a card.

**P073f** — for `death-trigger` the engine would bring:
**Edgar, Charmed Groom // Edgar Markov's Coffin** {2}{W}{B} — Legendary Creature — Vampire Noble // Legendary Artifact 4/4
> Other Vampires you control get +1/+1.
> When Edgar dies, return it to the battlefield transformed under its owner's control. // At the beginning of your upkeep, create a 1/1 white and black Vampire creature token with lifelink and put a bloodline counter on Edgar Markov's Coffin. Then if there are three or more bloodline counters on it, remove those counters and transform it.

---

### C103
**Kiora of Salt and Sand** {1}{G}{U} — Legendary Creature — Merfolk Noble 2/4
> Whenever you attack, if you've activated a loyalty ability this turn, untap target attacking creature. It can't be blocked this turn.
> Planeswalkers you control have "[−8]: Create an 8/8 blue Leviathan creature token with hexproof."

The engine says it looks for: `planeswalkers`, `saboteur`

**P103a** — for `planeswalkers` the engine would bring:
**Vraska, Swarm's Eminence** {2}{B/G}{B/G} — Legendary Planeswalker — Vraska
> Whenever a creature you control with deathtouch deals damage to a player or planeswalker, put a +1/+1 counter on that creature.
> −2: Create a 1/1 black Assassin creature token with deathtouch and "Whenever this token deals damage to a planeswalker, destroy that planeswalker."

**P103b** — for `planeswalkers` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P103c** — for `saboteur` the engine would bring:
**Undercover Crocodelf** {4}{G}{U} — Creature — Elf Crocodile Detective 5/5
> Whenever this creature deals combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Disguise {3}{G/U}{G/U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P103d** — for `saboteur` the engine would bring:
**Looter il-Kor** {1}{U} — Creature — Kor Rogue 1/1
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever this creature deals damage to an opponent, draw a card, then discard a card.

---

### C107
**Monoskelion** {2} — Artifact Creature — Construct 1/1
> This creature enters with a +1/+1 counter on it.
> {1}, Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

The engine says it looks for: `counters`, `proliferate`

**P107a** — for `proliferate` the engine would bring:
**Martyr for the Cause** {1}{W} — Creature — Human Soldier 2/2
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P107b** — for `proliferate` the engine would bring:
**Tekuthal, Inquiry Dominus** {2}{U}{U} — Legendary Creature — Phyrexian Horror 3/5
> Flying
> If you would proliferate, proliferate twice instead.
> {1}{U/P}{U/P}, Remove three counters from among other artifacts, creatures, and planeswalkers you control: Put an indestructible counter on Tekuthal. ({U/P} can be paid with either {U} or 2 life.)

**P107c** — for `counters` the engine would bring:
**Gryffwing Cavalry** {3}{W} — Creature — Human Knight 2/2
> Flying
> Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
> Whenever this creature attacks, you may pay {1}{W}. If you do, target attacking creature without flying gains flying until end of turn.

**P107d** — for `counters` the engine would bring:
**Arcbound Whelp** {3}{R} — Artifact Creature — Dragon 0/0
> Flying
> {R}: This creature gets +1/+0 until end of turn.
> Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

---

### C119
**Reconnaissance Partition** {4} — Artifact Creature — Borg 3/3
> This creature enters with two charge counters on it.
> {T}, Remove a counter from this creature: Choose one —
> • Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> • Draw a card.

The engine says it looks for: `proliferate`

**P119a** — for `proliferate` the engine would bring:
**Maulfist Revolutionary** {1}{G}{G} — Creature — Human Warrior 3/3
> Trample
> When this creature enters or dies, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

**P119b** — for `proliferate` the engine would bring:
**Patrolling Peacemaker** {2}{W} — Artifact Creature — Robot Soldier 0/0
> This creature enters with two +1/+1 counters on it.
> Whenever an opponent commits a crime, proliferate. (They commit a crime if they target an opponent, anything an opponent controls, and/or cards in an opponent's graveyard. To proliferate, you choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C154
**Tezzeret, Master of the Bridge** {4}{U}{B} — Legendary Planeswalker — Tezzeret
> Creature and planeswalker spells you cast have affinity for artifacts. (They cost {1} less to cast for each artifact you control.)
> +2: Tezzeret deals X damage to each opponent, where X is the number of artifacts you control. You gain X life.
> −3: Return target artifact card from your graveyard to your hand.
> −8: Exile the top ten cards of your library. Put all artifact cards from among them onto the battlefield.

The engine says it looks for: `artifacts`, `graveyard`

**P154a** — for `artifacts` the engine would bring:
**Magitek Scythe** {4} — Artifact — Equipment
> A Test of Your Reflexes! — When this Equipment enters, you may attach it to target creature you control. If you do, that creature gains first strike until end of turn and must be blocked this turn if able.
> Equipped creature gets +2/+1.
> Equip {2}

**P154b** — for `artifacts` the engine would bring:
**Bomat Bazaar Barge** {4} — Artifact — Vehicle 5/5
> When this Vehicle enters, draw a card.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P154c** — for `graveyard` the engine would bring:
**Surge Mare** {U}{U} — Creature — Horse Fish 0/5
> This creature can't be blocked by green creatures.
> Whenever this creature deals damage to an opponent, you may draw a card. If you do, discard a card.
> {1}{U}: This creature gets +2/-2 until end of turn.

**P154d** — for `graveyard` the engine would bring:
**Shadow Kin** {3}{U} — Creature — Shapeshifter 2/2
> Flash
> At the beginning of your upkeep, each player mills three cards. You may exile a creature card from among the cards milled this way. If you do, this creature becomes a copy of that card, except it has this ability.
