# Pairing audit cycle-015, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-015/A2.txt.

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
- `day-night`: Day and night cards: a card that asks whether it is day or night, and the daybound cards themselves (like with like).
- `attacks-alone`: More rewards for attacking alone (like with like: they all land on one attacker).
- `drain`: Ways to make the opponent lose life: cards that check whether an opponent lost life this turn (spectacle, bloodthirst, speed).
- `top-manipulation`: Ways to set up the top of your library: miracles, and cards that play or reveal the top card.
- `extra-draw`: Extra card draw: cards that count the cards drawn in a turn ('your second card each turn', 'for each card you've drawn this turn', 'whenever you draw a card'). Plain card-draw stays a generic want.
- `charge-counters`: Charge counters: the few cards that put charge counters on other things or count them; all charge-counter cards also like proliferate.
- `death-payoff`: Rewards for creatures dying: asked for by sacrifice outlets, which already ask for things worth sacrificing.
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
**Nested Shambler** {B} — Creature — Zombie 1/1
> When this creature dies, create X tapped 1/1 green Squirrel creature tokens, where X is this creature's power.

The engine says it looks for: `sac-outlet`, `buff`

**P001a** — for `buff` the engine would bring:
**Mad Auntie** {2}{B} — Creature — Goblin Shaman 2/2
> Other Goblin creatures you control get +1/+1.
> {T}: Regenerate another target Goblin.

**P001b** — for `buff` the engine would bring:
**Abzan Ascendancy** {W}{B}{G} — Enchantment
> When this enchantment enters, put a +1/+1 counter on each creature you control.
> Whenever a nontoken creature you control dies, create a 1/1 white Spirit creature token with flying.

**P001c** — for `sac-outlet` the engine would bring:
**Fleshtaker** {W}{B} — Creature — Human Assassin 2/2
> Whenever you sacrifice another creature, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn.

**P001d** — for `sac-outlet` the engine would bring:
**Blood for Bones** {3}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Return a creature card from your graveyard to the battlefield, then return another creature card from your graveyard to your hand.

---

### C002
**The Scarlet Witch** {2}{R} — Legendary Creature — Mutant Warlock Hero 2/3
> Instant and sorcery spells you cast with mana value 4 or greater cost {X} less to cast, where X is The Scarlet Witch's power.

The engine says it looks for: `spells`, `has:card+mv>=4`

**P002a** — for `has:card+mv>=4` the engine would bring:
**Elektra, Femme Fatale** {3}{R} — Legendary Creature — Human Assassin Hero 3/2
> When Elektra enters, you may have her deal 2 damage to you. When you do, she deals 4 damage to target creature.

**P002b** — for `has:card+mv>=4` the engine would bring:
**Blade Historian** {R/W}{R/W}{R/W}{R/W} — Creature — Human Cleric 2/3
> Attacking creatures you control have double strike.

**P002c** — for `spells` the engine would bring:
**Blazing Crescendo** {1}{R} — Instant
> Target creature gets +3/+1 until end of turn.
> Exile the top card of your library. Until the end of your next turn, you may play that card.

**P002d** — for `spells` the engine would bring:
**Renegade Tactics** {R} — Sorcery
> Target creature can't block this turn.
> Draw a card.

---

### C003
**Falkenrath Gorger** {R} — Creature — Vampire Berserker 2/1
> Each Vampire creature card you own that isn't on the battlefield has madness. The madness cost is equal to its mana cost. (If you discard a card with madness, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

The engine says it looks for: `has:vampire`, `discard`

**P003a** — for `discard` the engine would bring:
**Hangar Scrounger** {2}{R} — Creature — Dwarf Pilot 2/1
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Whenever this creature becomes tapped, you may discard a card. If you do, draw a card.

**P003b** — for `discard` the engine would bring:
**Boundary Lands Ranger** {1}{R} — Creature — Human Ranger 2/2
> At the beginning of combat on your turn, if you control a creature with power 4 or greater, you may discard a card. If you do, draw a card.

**P003c** — for `has:vampire` the engine would bring:
**Mounted Dreadknight** {4}{R} — Creature — Vampire Knight 5/4
> Trample
> This creature enters with a +1/+1 counter on it if an opponent lost life this turn.

**P003d** — for `has:vampire` the engine would bring:
**Anje, Maid of Dishonor** {2}{B}{R} — Legendary Creature — Vampire 4/5
> Whenever Anje and/or one or more other Vampires you control enter, create a Blood token. This ability triggers only once each turn. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {2}, Sacrifice another creature or a Blood token: Each opponent loses 2 life and you gain 2 life.

---

### C004
**Tezzeret's Gatebreaker** {4} — Artifact
> When this artifact enters, look at the top five cards of your library. You may reveal a blue or artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> {5}{U}, {T}, Sacrifice this artifact: Creatures you control can't be blocked this turn.

The engine says it looks for: `artifacts`, `saboteur`

**P004a** — for `saboteur` the engine would bring:
**The Weaver King** {4}{U}{B} — Legendary Creature — Horror Wizard 3/6
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever The Weaver King deals combat damage to a player, they mill that many cards. Then for each opponent, put a creature card from that player's graveyard that was put there from their library this turn onto the battlefield under your control.

**P004b** — for `saboteur` the engine would bring:
**Jhessian Thief** {2}{U} — Creature — Human Rogue 1/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever this creature deals combat damage to a player, draw a card.

**P004c** — for `artifacts` the engine would bring:
**Chief of the Foundry** {3} — Artifact Creature — Construct 2/3
> Other artifact creatures you control get +1/+1.

**P004d** — for `artifacts` the engine would bring:
**Moonfolk Puzzlemaker** {2}{U} — Artifact Creature — Moonfolk Wizard 1/4
> Flying
> Whenever this creature becomes tapped, scry 1.

---

### C005
**Ruin Processor** {7} — Creature — Eldrazi Processor 7/8
> When you cast this spell, you may put a card an opponent owns from exile into that player's graveyard. If you do, you gain 5 life.

The engine says it looks for: `opp-exile`

**P005a** — for `opp-exile` the engine would bring:
**Cemetery Illuminator** {1}{U}{U} — Creature — Spirit 2/3
> Flying
> Whenever this creature enters or attacks, exile a card from a graveyard.
> You may look at the top card of your library any time.
> Once each turn, you may cast a spell from the top of your library if it shares a card type with a card exiled with this creature.

**P005b** — for `opp-exile` the engine would bring:
**Piercing Rays** {1}{W} — Sorcery
> Exile target tapped creature.
> Forecast — {2}{W}, Reveal this card from your hand: Tap target untapped creature. (Activate this ability only during your upkeep and only once each turn.)

---

### C006
**Wavebreak Hippocamp** {2}{U} — Enchantment Creature — Horse Fish 2/2
> Whenever you cast your first spell during each opponent's turn, draw a card.

The engine says it looks for: `flash`

**P006a** — for `flash` the engine would bring:
**Unstable Experiment** {1}{U} — Instant
> Target player draws a card, then up to one target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P006b** — for `flash` the engine would bring:
**Darksteel Sentinel** {6} — Artifact Creature — Golem 3/3
> Flash (You may cast this spell any time you could cast an instant.)
> Vigilance
> Indestructible (Damage and effects that say "destroy" don't destroy this creature. If its toughness is 0 or less, it's still put into its owner's graveyard.)

---

### C007
**Drana's Chosen** {3}{B} — Creature — Vampire Shaman Ally 2/2
> Cohort — {T}, Tap an untapped Ally you control: Create a tapped 2/2 black Zombie creature token.

The engine says it looks for: `tribe-ally`

**P007a** — for `tribe-ally` the engine would bring:
**Kyoshi Battle Fan** {2} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Ally creature token, then attach this Equipment to it.
> Equipped creature gets +1/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P007b** — for `tribe-ally` the engine would bring:
**Morophon, the Boundless** {7} — Legendary Creature — Shapeshifter 6/6
> Changeling (This card is every creature type.)
> As Morophon enters, choose a creature type.
> Spells of the chosen type you cast cost {W}{U}{B}{R}{G} less to cast. This effect reduces only the amount of colored mana you pay.
> Other creatures you control of the chosen type get +1/+1.

---

### C008
**Ride's End** {4}{W} — Instant
> This spell costs {3} less to cast if it targets a tapped permanent.
> Exile target creature or Vehicle.

The engine says it looks for: `tapper`

**P008a** — for `tapper` the engine would bring:
**War Machine, James Rhodes** {3}{W/U} — Legendary Artifact Creature — Human Hero 3/2
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> Whenever War Machine attacks, tap up to one target creature.

**P008b** — for `tapper` the engine would bring:
**Icy Manipulator** {4} — Artifact
> {1}, {T}: Tap target artifact, creature, or land.

---

### C009
**Samite Herbalist** {1}{W} — Creature — Human Cleric 2/1
> Whenever this creature becomes tapped, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `vehicles`

**P009a** — for `vehicles` the engine would bring:
**Raiders' Karve** {3} — Artifact — Vehicle 4/4
> Whenever this Vehicle attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P009b** — for `vehicles` the engine would bring:
**Guidelight Pathmaker** {4}{W}{U} — Artifact — Vehicle 6/5
> Vigilance
> When this Vehicle enters, you may search your library for an artifact card and reveal it. Put it onto the battlefield if its mana value is 2 or less. Otherwise, put it into your hand. If you search your library this way, shuffle.
> Crew 2

---

### C010
**Elenda, Saint of Dusk** {2}{W}{B} — Legendary Creature — Vampire Knight 4/4
> Lifelink, hexproof from instants
> As long as your life total is greater than your starting life total, Elenda gets +1/+1 and has menace. Elenda gets an additional +5/+5 as long as your life total is at least 10 greater than your starting life total.

The engine says it looks for: `lifegain`

**P010a** — for `lifegain` the engine would bring:
**Discerning Taste** {2}{B} — Sorcery
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain life equal to the greatest power among creature cards put into your graveyard this way.

**P010b** — for `lifegain` the engine would bring:
**Deafening Clarion** {1}{R}{W} — Sorcery
> Choose one or both —
> • Deafening Clarion deals 3 damage to each creature.
> • Creatures you control gain lifelink until end of turn.

---

### C011
**Monk of the Open Hand** {W} — Creature — Elf Monk 1/1
> Flurry of Blows — Whenever you cast your second spell each turn, put a +1/+1 counter on this creature.

The engine says it looks for: `second-spell`

**P011a** — for `second-spell` the engine would bring:
**Lorehold Charm** {R}{W} — Instant
> Choose one —
> • Each opponent sacrifices a nontoken artifact of their choice.
> • Return target artifact or creature card with mana value 2 or less from your graveyard to the battlefield.
> • Creatures you control get +1/+1 and gain trample until end of turn.

**P011b** — for `second-spell` the engine would bring:
**Adamant Will** {1}{W} — Instant
> Target creature gets +2/+2 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

---

### C012
**Black Widow, Double Agent** {1}{W}{B} — Legendary Creature — Human Hero Villain 3/2
> Deathtouch
> Whenever a creature you control attacks alone, it gains first strike and menace until end of turn. (It can't be blocked except by two or more creatures.)

The engine says it looks for: `attacks-alone`

**P012a** — for `attacks-alone` the engine would bring:
**Asari Captain** {3}{R}{W} — Creature — Human Samurai 4/3
> Haste
> Whenever a Samurai or Warrior you control attacks alone, it gets +1/+0 until end of turn for each Samurai or Warrior you control.

**P012b** — for `attacks-alone` the engine would bring:
**Dawnray Archer** {2}{U} — Creature — Human Archer 1/1
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> {W}, {T}: This creature deals 1 damage to target attacking or blocking creature.

---

### C013
**Klaw, Sonic Subjugator** {2}{B} — Legendary Creature — Human Rogue Villain 2/2
> Sonic Attack — When Klaw enters, target player reveals a number of cards from their hand equal to one plus the number of creature cards in your graveyard. You choose one of them. That player discards that card.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P013a** — for `graveyard` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

**P013b** — for `graveyard` the engine would bring:
**Skull Prophet** {B}{G} — Creature — Human Druid 3/1
> {T}: Add {B} or {G}.
> {T}: Mill two cards. (Put the top two cards of your library into your graveyard.)

**P013c** — for `mill` the engine would bring:
**Liliana's Indignation** {X}{B} — Sorcery
> Mill X cards. Target player loses 2 life for each creature card put into your graveyard this way.

**P013d** — for `mill` the engine would bring:
**Daggerfang Duo** {2}{B} — Creature — Rat Squirrel 3/2
> Deathtouch
> When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P013e** — for `discard` the engine would bring:
**Fodder Tosser** {3} — Artifact
> {T}, Discard a card: This artifact deals 2 damage to target player or planeswalker.

**P013f** — for `discard` the engine would bring:
**Obscura Interceptor** {1}{W}{U}{B} — Creature — Octopus Wizard 3/1
> Flash
> Lifelink
> When this creature enters, it connives. When it connives this way, return up to one target spell to its owner's hand. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

---

### C014
**Swiftwing Assailant** {3}{W} — Creature — Bird Warrior 3/3
> Flying
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — This creature gets +0/+1 and has vigilance.

The engine says it looks for: `drain`

**P014a** — for `drain` the engine would bring:
**Starseer Mentor** {3}{W}{B} — Creature — Bat Warlock 3/5
> Flying, vigilance
> At the beginning of your end step, if you gained or lost life this turn, target opponent loses 3 life unless they sacrifice a nonland permanent of their choice or discard a card.

**P014b** — for `drain` the engine would bring:
**Everything Pizza** {2} — Artifact — Food
> When this artifact enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}{W}{U}{B}{R}{G}, {T}, Sacrifice this artifact: Target player gains 3 life and draws a card. Each of your opponents discards a card. This artifact deals 3 damage to any target. Put three +1/+1 counters on up to one target creature.

---

### C015
**Infernal Offering** {4}{B} — Sorcery
> Choose an opponent. You and that player each sacrifice a creature. Each player who sacrificed a creature this way draws two cards.
> Choose an opponent. Return a creature card from your graveyard to the battlefield, then that player returns a creature card from their graveyard to the battlefield.

The engine says it looks for: `graveyard`, `tokens`, `mill`, `discard`, `has:creature+mv>=5`

**P015a** — for `has:creature+mv>=5` the engine would bring:
**Self-Assembler** {5} — Artifact Creature — Assembly-Worker 4/4
> When this creature enters, you may search your library for an Assembly-Worker creature card, reveal it, put it into your hand, then shuffle.

**P015b** — for `has:creature+mv>=5` the engine would bring:
**Myr Enforcer** {7} — Artifact Creature — Myr 4/4
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)

**P015c** — for `discard` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P015d** — for `discard` the engine would bring:
**Soul Ransom** {2}{U}{B} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> Discard two cards: This Aura's controller sacrifices it, then draws two cards. Only your opponents may activate this ability.

**P015e** — for `tokens` the engine would bring:
**Kaya, Spirits' Justice** {2}{W}{B} — Legendary Planeswalker — Kaya
> Whenever one or more creatures you control and/or creature cards in your graveyard are put into exile, you may choose a creature card from among them. Until end of turn, target token you control becomes a copy of it, except it has flying.
> +2: Surveil 2, then exile a card from a graveyard.
> +1: Create a 1/1 white and black Spirit creature token with flying.
> −2: Exile target creature you control. For each other player, exile up to one target creature that player controls.

**P015f** — for `tokens` the engine would bring:
**Intermediate Chirography** {1}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, create a 2/1 white and black Inkling creature token with flying.
> {1}{B}: Level 2
> Whenever you lose life for the first time each turn, put a +1/+1 counter on target creature you control.
> {2}{B}: Level 3
> At the beginning of each end step, if a modified creature died under your control this turn, create a 2/1 white and black Inkling creature token with flying. (Equipment, Auras you control, and counters are modifications.)

---

### C016
**Cosmic Epiphany** {4}{U}{U} — Sorcery
> Draw cards equal to the number of instant and sorcery cards in your graveyard.

The engine says it looks for: `graveyard`, `spells`, `mill`

**P016a** — for `graveyard` the engine would bring:
**Persistent Petitioners** {1}{U} — Creature — Human Advisor 1/3
> {1}, {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> Tap four untapped Advisors you control: Target player mills twelve cards.
> A deck can have any number of cards named Persistent Petitioners.

**P016b** — for `graveyard` the engine would bring:
**Spellbound Dragon** {3}{U}{R} — Creature — Dragon 3/5
> Flying
> Whenever this creature attacks, draw a card, then discard a card. This creature gets +X/+0 until end of turn, where X is the discarded card's mana value.

**P016c** — for `spells` the engine would bring:
**Tranquilize** {1}{U} — Sorcery
> Tap target creature an opponent controls and put three stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

**P016d** — for `spells` the engine would bring:
**Muse Vortex** {X}{U}{U} — Sorcery
> Exile the top X cards of your library. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. Then put the exiled instant and sorcery cards that weren't cast this way into your hand and the rest on the bottom of your library in a random order.

**P016e** — for `mill` the engine would bring:
**Oko, Lorwyn Liege // Oko, Shadowmoor Scion** {2}{U} — Legendary Planeswalker — Oko // Legendary Planeswalker — Oko
> At the beginning of your first main phase, you may pay {G}. If you do, transform Oko.
> +2: Up to one target creature gains all creature types. (This effect doesn't end.)
> +1: Target creature gets -2/-0 until your next turn. // At the beginning of your first main phase, you may pay {U}. If you do, transform Oko.
> −1: Mill three cards. You may put a permanent card from among them into your hand.
> −3: Create two 3/3 green Elk creature tokens.
> −6: Choose a creature type. You get an emblem with "Creatures you control of the chosen type get +3/+3 and have vigilance and hexproof."

**P016f** — for `mill` the engine would bring:
**Confounding Riddle** {2}{U} — Instant
> Choose one —
> • Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.
> • Counter target spell unless its controller pays {4}.

---

### C017
**Umbris, Fear Manifest** {3}{U}{B} — Legendary Creature — Nightmare Horror 1/1
> Umbris gets +1/+1 for each card your opponents own in exile.
> Whenever Umbris or another Nightmare or Horror you control enters, target opponent exiles cards from the top of their library until they exile a land card.

The engine says it looks for: `tribe-nightmare|horror`, `opp-exile`

**P017a** — for `opp-exile` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P017b** — for `opp-exile` the engine would bring:
**Abzan Charm** {W}{B}{G} — Instant
> Choose one —
> • Exile target creature with power 3 or greater.
> • You draw two cards and you lose 2 life.
> • Distribute two +1/+1 counters among one or two target creatures.

**P017c** — for `tribe-nightmare|horror` the engine would bring:
**Moritte of the Frost** {2}{G}{U}{U} — Legendary Snow Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> You may have Moritte enter as a copy of a permanent you control, except it's legendary and snow in addition to its other types and, if it's a creature, it enters with two additional +1/+1 counters on it and has changeling.

**P017d** — for `tribe-nightmare|horror` the engine would bring:
**Fleshwrither** {2}{B}{B} — Creature — Horror 3/3
> Transfigure {1}{B}{B} ({1}{B}{B}, Sacrifice this creature: Search your library for a creature card with the same mana value as this creature, put that card onto the battlefield, then shuffle. Transfigure only as a sorcery.)

---

### C018
**Princess Irulan Corrino** {1}{W}{U}{B} — Legendary Creature — Human Noble Advisor 3/3
> Whenever you draw your second card each turn, you gain 2 life.
> Whenever an opponent draws their second card each turn, they lose 2 life.
> {T}: You and target opponent each draw two cards.

The engine says it looks for: `extra-draw`

**P018a** — for `extra-draw` the engine would bring:
**Ice Cream Kitty** {1}{B/G} — Artifact Creature — Food Cat Mutant 1/3
> {2}, Sacrifice another creature or token: Draw a card. Activate only as a sorcery.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P018b** — for `extra-draw` the engine would bring:
**Cunning Strike** {3}{U}{R} — Instant
> Cunning Strike deals 2 damage to target creature and 2 damage to target player or planeswalker.
> Draw a card.

---

### C019
**Elanor Gardner** {3}{G} — Legendary Creature — Halfling Scout 2/4
> When Elanor enters, create a Food token.
> At the beginning of your end step, if you sacrificed a Food this turn, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

The engine says it looks for: `food`

**P019a** — for `food` the engine would bring:
**Unlucky Cabbage Merchant** {1}{G} — Creature — Human Citizen 2/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever you sacrifice a Food, you may search your library for a basic land card and put it onto the battlefield tapped. If you search your library this way, put this creature on the bottom of its owner's library, then shuffle.

**P019b** — for `food` the engine would bring:
**Return from the Wilds** {2}{G} — Sorcery
> Choose two —
> • Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> • Create a 1/1 white Human creature token.
> • Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C020
**Magmaroth** {3}{R} — Creature — Elemental 5/5
> At the beginning of your upkeep, put a -1/-1 counter on this creature.
> Whenever you cast a noncreature spell, remove a -1/-1 counter from this creature.

The engine says it looks for: `noncreature`

**P020a** — for `noncreature` the engine would bring:
**Heart-Piercer Bow** {2} — Artifact — Equipment
> Whenever equipped creature attacks, this Equipment deals 1 damage to target creature defending player controls.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P020b** — for `noncreature` the engine would bring:
**Stonesplitter Bolt** {X}{R} — Instant
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> Stonesplitter Bolt deals X damage to target creature or planeswalker. If this spell was bargained, it deals twice X damage to that permanent instead.

---

### C071
**Nazahn, Revered Bladesmith** {4}{G}{W} — Legendary Creature — Cat Artificer 5/4
> When Nazahn enters, search your library for an Equipment card and reveal it. If you reveal a card named Hammer of Nazahn this way, put it onto the battlefield. Otherwise, put that card into your hand. Then shuffle.
> Whenever an equipped creature you control attacks, you may tap target creature defending player controls.

The engine says it looks for: `equipment`, `card:Hammer_of_Nazahn`

**P071a** — for `card:Hammer_of_Nazahn` the engine would bring:
**Hammer of Nazahn** {4} — Legendary Artifact — Equipment
> Whenever Hammer of Nazahn or another Equipment you control enters, you may attach that Equipment to target creature you control.
> Equipped creature gets +2/+0 and has indestructible.
> Equip {4}

**P071c** — for `equipment` the engine would bring:
**Warmonger's Chariot** {2} — Artifact — Equipment
> Equipped creature gets +2/+2.
> As long as equipped creature has defender, it can attack as though it didn't have defender.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P071d** — for `equipment` the engine would bring:
**Brawler's Plate** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

---

### C072
**Resentful Revelation** {1}{B} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P072a** — for `graveyard-ability` the engine would bring:
**Scarlet Spider, Kaine** {B}{R} — Legendary Creature — Spider Human Hero 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When Scarlet Spider enters, you may discard a card. If you do, put a +1/+1 counter on him.
> Mayhem {B/R} (You may cast this card from your graveyard for {B/R} if you discarded it this turn. Timing rules still apply.)

**P072b** — for `graveyard-ability` the engine would bring:
**Grim Harvest** {1}{B} — Instant
> Return target creature card from your graveyard to your hand.
> Recover {2}{B} (When a creature is put into your graveyard from the battlefield, you may pay {2}{B}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

**P072c** — for `mill` the engine would bring:
**Awaken the Honored Dead** {B}{G}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Destroy target nonland permanent.
> II — Mill three cards.
> III — You may discard a card. When you do, return target creature or land card from your graveyard to your hand.

**P072d** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P072e** — for `discard` the engine would bring:
**Stronghold Rats** {2}{B} — Creature — Rat 2/1
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever this creature deals combat damage to a player, each player discards a card.

**P072f** — for `discard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

---

### C073
**Kamber, the Plunderer** {3}{B} — Legendary Creature — Vampire Rogue 3/4
> Partner with Laurine, the Diversion (When this creature enters, target player may put Laurine into their hand from their library, then shuffle.)
> Lifelink
> Whenever a creature an opponent controls dies, you gain 1 life and create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

The engine says it looks for: `removal`

**P073a** — for `removal` the engine would bring:
**Scarblade Elite** {B}{B} — Creature — Elf Assassin 2/2
> {T}, Exile an Assassin card from your graveyard: Destroy target creature.

**P073b** — for `removal` the engine would bring:
**Darigaaz's Charm** {B}{R}{G} — Instant
> Choose one —
> • Return target creature card from your graveyard to your hand.
> • Darigaaz's Charm deals 3 damage to any target.
> • Target creature gets +3/+3 until end of turn.

---

### C074
**Spontaneous Mutation** {U} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets -X/-0, where X is the number of cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`

**P074a** — for `mill` the engine would bring:
**Picklock Prankster // Free the Fae** {1}{U} // {1}{U} — Creature — Faerie Rogue // Instant — Adventure 1/3
> Flying, vigilance // Mill four cards. Then put an instant, sorcery, or Faerie card from among the milled cards into your hand.

**P074b** — for `mill` the engine would bring:
**Iceberg Cancrix** {1}{U} — Snow Creature — Crab 0/4
> Whenever another snow permanent you control enters, you may have target player mill two cards.

**P074c** — for `graveyard` the engine would bring:
**Collector's Vault** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P074d** — for `graveyard` the engine would bring:
**Doc Ock's Henchmen** {2}{U} — Creature — Human Villain 2/1
> Flash
> Whenever this creature attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

---

### C075
**Hoarding Broodlord** {5}{B}{B}{B} — Creature — Dragon 7/6
> Convoke
> Flying
> When this creature enters, search your library for a card, exile it face down, then shuffle. For as long as that card remains exiled, you may play it.
> Spells you cast from exile have convoke.

The engine says it looks for: `cast-from-exile`

**P075a** — for `cast-from-exile` the engine would bring:
**Mindstab** {5}{B} — Sorcery
> Target player discards three cards.
> Suspend 4—{B} (Rather than cast this card from your hand, you may pay {B} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

**P075b** — for `cast-from-exile` the engine would bring:
**Mister Gutsy** {2} — Artifact Creature — Robot Soldier 1/1
> Whenever you cast an Aura or Equipment spell, put a +1/+1 counter on this creature.
> When this creature dies, create X Junk tokens, where X is the number of +1/+1 counters on it. (They're artifacts with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

---

### C076
**Hell's Caretaker** {3}{B} — Creature — Horror 1/1
> {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only during your upkeep.

The engine says it looks for: `etb`, `graveyard`, `death-trigger`, `tokens`, `discard`, `mill`, `death-payoff`, `has:creature+mv>=5`

**P076a** — for `has:creature+mv>=5` the engine would bring:
**Hound of the Farbogs** {4}{B} — Creature — Zombie Dog 5/3
> Delirium — This creature has menace as long as there are four or more card types among cards in your graveyard. (A creature with menace can't be blocked except by two or more creatures.)

**P076b** — for `has:creature+mv>=5` the engine would bring:
**Hoarding Broodlord** {5}{B}{B}{B} — Creature — Dragon 7/6
> Convoke
> Flying
> When this creature enters, search your library for a card, exile it face down, then shuffle. For as long as that card remains exiled, you may play it.
> Spells you cast from exile have convoke.

**P076c** — for `graveyard` the engine would bring:
**Death in Heaven** {3}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Target player mills two cards, then exiles their graveyard.
> III — Put all creature cards exiled with this enchantment onto the battlefield face down under your control. They're 2/2 Cyberman artifact creatures.

**P076d** — for `graveyard` the engine would bring:
**Shambling Shell** {1}{B}{G} — Creature — Plant Zombie 3/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P076e** — for `discard` the engine would bring:
**Prowler, Clawed Thief** {1}{U}{B} — Legendary Creature — Human Rogue Villain 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever another Villain you control enters, Prowler connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P076f** — for `discard` the engine would bring:
**Awaken the Erstwhile** {3}{B}{B} — Sorcery
> Each player discards all the cards in their hand, then creates that many 2/2 black Zombie creature tokens.

---

### C077
**Thalia's Geistcaller** {2}{W} — Creature — Human Cleric 3/1
> Lifelink
> Whenever you cast a spell from your graveyard, create a 1/1 white Spirit creature token with flying.
> Sacrifice a Spirit: This creature gains indestructible until end of turn.

The engine says it looks for: `graveyard`, `death-payoff`

**P077a** — for `graveyard` the engine would bring:
**Lunatic Pandora** {1} — Legendary Artifact
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {6}, {T}, Sacrifice Lunatic Pandora: Destroy target nonland permanent.

**P077b** — for `graveyard` the engine would bring:
**Academic Ascent** {1}{W} — Instant
> Target creature gets +2/+2 and gains flying until end of turn.
> Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P077c** — for `death-payoff` the engine would bring:
**Elas il-Kor, Sadistic Pilgrim** {W}{B} — Legendary Creature — Phyrexian Kor Cleric 2/2
> Deathtouch
> Whenever another creature you control enters, you gain 1 life.
> Whenever another creature you control dies, each opponent loses 1 life.

**P077d** — for `death-payoff` the engine would bring:
**Embalmed Ascendant** {1}{W}{B} — Creature — Zombie 1/2
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this creature enters, create a 2/2 black Zombie creature token.
> Max speed — Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

---

### C078
**Snapping Voidcraw** {1}{G}{U} — Creature — Eldrazi Turtle 1/3
> Devoid (This card has no color.)
> {T}: Add {C}{C}.
> {3}{C}, {T}: Draw a card.

The engine says it looks for: `colorless-mana`

**P078a** — for `colorless-mana` the engine would bring:
**Malevolent Rumble** {1}{G} — Sorcery
> Reveal the top four cards of your library. You may put a permanent card from among them into your hand. Put the rest into your graveyard. Create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

**P078b** — for `colorless-mana` the engine would bring:
**Jetfire, Ingenious Scientist // Jetfire, Air Guardian** {4}{U} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle 3/4
> More Than Meets the Eye {3}{U} (You may cast this card converted for {3}{U}.)
> Flying
> Remove one or more +1/+1 counters from among artifacts you control: Target player adds that much {C}. This mana can't be spent to cast nonartifact spells. Convert Jetfire. // Living metal (During your turn, this Vehicle is also a creature.)
> Flying
> {U}{U}{U}: Convert Jetfire, then adapt 3. (If it has no +1/+1 counters on it, put three +1/+1 counters on it.)

---

### C079
**Scuttling Butler** {3} — Artifact Creature — Construct 4/1
> At the beginning of combat on your turn, if you control two or more multicolored permanents, this creature gains double strike until end of turn.

The engine says it looks for: `gold`

**P079a** — for `gold` the engine would bring:
**Murderous Redcap** {2}{B/R}{B/R} — Creature — Goblin Assassin 2/2
> When this creature enters, it deals damage equal to its power to any target.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P079b** — for `gold` the engine would bring:
**Heartmender** {2}{G/W}{G/W} — Creature — Elemental 2/2
> At the beginning of your upkeep, remove a -1/-1 counter from each creature you control.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

---

### C080
**Aether Chaser** {1}{R} — Creature — Human Artificer 2/1
> First strike
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

The engine says it looks for: `energy`

**P080a** — for `energy` the engine would bring:
**Overclocked Electromancer** {2}{R} — Creature — Lizard Wizard 2/2
> At the beginning of combat on your turn, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on this creature.
> Whenever this creature attacks, double its power until end of turn.
> Whenever this creature deals combat damage to a creature, if that creature was dealt excess damage this turn, you get X {E}, where X is that excess damage.

**P080b** — for `energy` the engine would bring:
**Thriving Grubs** {1}{R} — Creature — Gremlin 2/1
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

---

### C081
**Isshin, Two Heavens as One** {R}{W}{B} — Legendary Creature — Human Samurai 3/4
> If a creature attacking causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

The engine says it looks for: `attack-trigger`

**P081a** — for `attack-trigger` the engine would bring:
**Impetuous Protege** {2}{R} — Creature — Human Warrior 0/4
> Partner with Proud Mentor (When this creature enters, target player may put Proud Mentor into their hand from their library, then shuffle.)
> Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the greatest power among tapped creatures your opponents control.

**P081b** — for `attack-trigger` the engine would bring:
**Battle Cry Goblin** {1}{R} — Creature — Goblin 2/2
> {1}{R}: Goblins you control get +1/+0 and gain haste until end of turn.
> Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, create a 1/1 red Goblin creature token that's tapped and attacking.

---

### C082
**Storm-Kiln Artist** {3}{R} — Creature — Dwarf Shaman 2/2
> This creature gets +1/+0 for each artifact you control.
> Magecraft — Whenever you cast or copy an instant or sorcery spell, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `artifacts`, `spells`

**P082a** — for `artifacts` the engine would bring:
**Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P082b** — for `artifacts` the engine would bring:
**Sky Cycle** {4}{R} — Artifact — Vehicle 4/3
> Flying
> When this Vehicle enters, it deals X damage to up to one target creature, where X is twice the number of Vehicles you control.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P082c** — for `spells` the engine would bring:
**Mogg Alarm** {1}{R}{R} — Sorcery
> You may sacrifice two Mountains rather than pay this spell's mana cost.
> Create two 1/1 red Goblin creature tokens.

**P082d** — for `spells` the engine would bring:
**You See a Pair of Goblins** {2}{R} — Instant
> Choose one —
> • Charge Them — Creatures you control get +2/+0 until end of turn.
> • Befriend Them — Create two 1/1 red Goblin creature tokens.

---

### C083
**God-Pharaoh's Gift** {7} — Artifact
> At the beginning of combat on your turn, you may exile a creature card from your graveyard. If you do, create a token that's a copy of that card, except it's a 4/4 black Zombie. It gains haste until end of turn.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P083a** — for `graveyard` the engine would bring:
**Mephitic Vapors** {2}{B} — Sorcery
> All creatures get -1/-1 until end of turn.
> Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P083b** — for `graveyard` the engine would bring:
**Enlightened Confidant** {1}{W} — Creature — Kor Cleric 2/1
> Lifelink
> At the beginning of your end step, if you gained life this turn, surveil 1. If you put a card with mana value less than or equal to the amount of life you gained this turn into your graveyard this way, put that card into your hand.

**P083c** — for `discard` the engine would bring:
**Dragonborn Looter** {1}{U} — Creature — Dragon Rogue 1/2
> {1}, {T}: Draw a card, then discard a card.

**P083d** — for `discard` the engine would bring:
**Captain of Umbar** {2}{U} — Creature — Human Pirate 2/3
> {1}, {T}: Draw a card, then discard a card.

**P083e** — for `mill` the engine would bring:
**Sigil of Myrkul** {2}{B} — Enchantment
> At the beginning of combat on your turn, mill a card. When you do, if there are four or more creature cards in your graveyard, put a +1/+1 counter on target creature you control and it gains deathtouch until end of turn. (To mill a card, put the top card of your library into your graveyard.)

**P083f** — for `mill` the engine would bring:
**Awaken the Honored Dead** {B}{G}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Destroy target nonland permanent.
> II — Mill three cards.
> III — You may discard a card. When you do, return target creature or land card from your graveyard to your hand.

---

### C084
**Tezzeret's Gambit** {3}{U/P} — Sorcery
> ({U/P} can be paid with either {U} or 2 life.)
> Draw two cards, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`

**P084a** — for `counters` the engine would bring:
**Everything Pizza** {2} — Artifact — Food
> When this artifact enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}{W}{U}{B}{R}{G}, {T}, Sacrifice this artifact: Target player gains 3 life and draws a card. Each of your opponents discards a card. This artifact deals 3 damage to any target. Put three +1/+1 counters on up to one target creature.

**P084b** — for `counters` the engine would bring:
**Psychic Pickpocket** {4}{U} — Creature — Octopus Rogue 3/2
> When this creature enters, it connives. When it connives this way, return up to one target nonland permanent to its owner's hand. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

---

### C085
**Morningtide's Light** {3}{W} — Sorcery
> Exile any number of target creatures. At the beginning of the next end step, return those cards to the battlefield tapped under their owners' control.
> Until your next turn, prevent all damage that would be dealt to you.
> Exile Morningtide's Light.

The engine says it looks for: `etb`

**P085a** — for `etb` the engine would bring:
**Captain America, Liberator** {3}{W}{W} — Legendary Creature — Human Soldier Hero 5/5
> When Captain America enters, you may search your library for an Equipment card with mana value 3 or less, put it onto the battlefield, then shuffle.
> Whenever Captain America attacks, for each Equipment attached to him, create a 1/1 white Soldier creature token.

**P085b** — for `etb` the engine would bring:
**Inspiring Overseer** {2}{W} — Creature — Angel Cleric 2/1
> Flying
> When this creature enters, you gain 1 life and draw a card.

---

### C086
**Sidisi's Faithful** {U} — Creature — Snake Wizard 0/4
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, return target creature to its owner's hand.

The engine says it looks for: `tokens`, `death-trigger`

**P086a** — for `death-trigger` the engine would bring:
**Nevinyrral, Urborg Tyrant** {3}{W}{U}{B} — Legendary Creature — Zombie Wizard 3/6
> Hexproof from artifacts, creatures, and enchantments
> When Nevinyrral enters, create a tapped 2/2 black Zombie creature token for each creature that died this turn.
> When Nevinyrral dies, you may pay {1}. When you do, destroy all artifacts, creatures, and enchantments.

**P086b** — for `death-trigger` the engine would bring:
**Cold Case Cracker** {3}{U} — Creature — Spirit Detective 3/3
> Flying
> When this creature dies, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P086c** — for `tokens` the engine would bring:
**Assimilate Essence** {1}{U} — Instant
> Counter target creature or battle spell unless its controller pays {4}. If they do, you incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

**P086d** — for `tokens` the engine would bring:
**Aether Mutation** {3}{G}{U} — Sorcery
> Return target creature to its owner's hand. Create X 1/1 green Saproling creature tokens, where X is that creature's mana value.

---

### C087
**Kami of Terrible Secrets** {3}{B} — Creature — Spirit 3/4
> When this creature enters, if you control an artifact and an enchantment, you draw a card and you gain 1 life.

The engine says it looks for: `artifacts`, `enchantments`

**P087a** — for `artifacts` the engine would bring:
**Obsidian Battle-Axe** {3} — Kindred Artifact — Warrior Equipment
> Equipped creature gets +2/+1 and has haste.
> Whenever a Warrior creature enters, you may attach this Equipment to it.
> Equip {3}

**P087b** — for `artifacts` the engine would bring:
**Bonder's Ornament** {3} — Artifact
> {T}: Add one mana of any color.
> {4}, {T}: Each player who controls a permanent named Bonder's Ornament draws a card.

**P087c** — for `enchantments` the engine would bring:
**Curse of Fool's Wisdom** {4}{B}{B} — Enchantment — Aura Curse
> Enchant player
> Whenever enchanted player draws a card, they lose 2 life and you gain 2 life.
> Madness {3}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P087d** — for `enchantments` the engine would bring:
**Pestilence** {2}{B}{B} — Enchantment
> At the beginning of the end step, if no creatures are on the battlefield, sacrifice this enchantment.
> {B}: This enchantment deals 1 damage to each creature and each player.

---

### C088
**Vantress Gargoyle** {1}{U} — Artifact Creature — Gargoyle 5/4
> Flying
> This creature can't attack unless defending player has seven or more cards in their graveyard.
> This creature can't block unless you have four or more cards in hand.
> {T}: Each player mills a card.

The engine says it looks for: `opp-mill`

**P088a** — for `opp-mill` the engine would bring:
**Krydle of Baldur's Gate** {U}{B} — Legendary Creature — Human Elf Rogue 1/3
> Whenever Krydle deals combat damage to a player, that player loses 1 life and mills a card, then you gain 1 life and scry 1.
> Whenever you attack, you may pay {2}. If you do, target creature can't be blocked this turn.

**P088b** — for `opp-mill` the engine would bring:
**Ink Dissolver** {1}{U} — Creature — Merfolk Wizard 2/1
> Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, each opponent mills three cards.

---

### C089
**Kazandu Stomper** {5}{G} — Creature — Beast 6/5
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> When this creature enters, return up to two lands you control to their owner's hand.

The engine says it looks for: `landfall`

**P089a** — for `landfall` the engine would bring:
**Circuitous Route** {3}{G} — Sorcery
> Search your library for up to two basic land cards and/or Gate cards, put them onto the battlefield tapped, then shuffle.

**P089b** — for `landfall` the engine would bring:
**Skyshroud Ranger** {G} — Creature — Elf Ranger 1/1
> {T}: You may put a land card from your hand onto the battlefield. Activate only as a sorcery.

---

### C090
**Storyteller Pixie** {3}{U} — Creature — Faerie Wizard 3/3
> Flying
> Whenever you cast an Adventure spell, draw a card.

The engine says it looks for: `adventure`

**P090a** — for `adventure` the engine would bring:
**Obyra's Attendants // Desperate Parry** {4}{U} // {1}{U} — Creature — Faerie Wizard // Instant — Adventure 3/4
> Flying // Target creature gets -4/-0 until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P090b** — for `adventure` the engine would bring:
**Merfolk Secretkeeper // Venture Deeper** {U} // {U} — Creature — Merfolk Wizard // Sorcery — Adventure 0/4
>  // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

---

### C091
**Kami of Celebration** {4}{R} — Creature — Spirit 3/3
> Whenever a modified creature you control attacks, exile the top card of your library. You may play that card this turn. (Equipment, Auras you control, and counters are modifications.)
> Whenever you cast a spell from exile, put a +1/+1 counter on target creature you control.

The engine says it looks for: `counters`, `equipment`

**P091a** — for `equipment` the engine would bring:
**Hook Swords** {2}{R/W} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Ally creature token, then attach this Equipment to it.
> During your turn, equipped creature gets +1/+1 and has first strike.
> Equip {3}

**P091b** — for `equipment` the engine would bring:
**Ramosian Greatsword** {4}{R} — Artifact — Equipment
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Equipped creature gets +3/+1 and has trample.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P091c** — for `counters` the engine would bring:
**Clockwork Hydra** {5} — Artifact Creature — Hydra 0/0
> This creature enters with four +1/+1 counters on it.
> Whenever this creature attacks or blocks, remove a +1/+1 counter from it. If you do, it deals 1 damage to any target.
> {T}: Put a +1/+1 counter on this creature.

**P091d** — for `counters` the engine would bring:
**Adaptive Shimmerer** {5} — Creature — Insect 0/0
> Flash
> This creature enters with three +1/+1 counters on it.

---

### C092
**Knight of Old Benalia** {3}{W}{W} — Creature — Human Knight 3/3
> Suspend 5—{W} (Rather than cast this card from your hand, you may pay {W} and exile it with five time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
> When this creature enters, other creatures you control get +1/+1 until end of turn.

The engine says it looks for: `tokens`

**P092a** — for `tokens` the engine would bring:
**Geist-Honored Monk** {3}{W}{W} — Creature — Human Monk */*
> Vigilance
> Geist-Honored Monk's power and toughness are each equal to the number of creatures you control.
> When this creature enters, create two 1/1 white Spirit creature tokens with flying.

**P092b** — for `tokens` the engine would bring:
**Auxiliary Boosters** {4}{W} — Artifact — Equipment
> When this Equipment enters, create a 2/2 colorless Robot artifact creature token and attach this Equipment to it.
> Equipped creature gets +1/+2 and has flying.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C093
**Urban Daggertooth** {2}{G}{G} — Creature — Dinosaur 4/3
> Vigilance
> Enrage — Whenever this creature is dealt damage, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`

**P093a** — for `counters` the engine would bring:
**Lead by Example** {1}{G} — Instant
> Support 2. (Put a +1/+1 counter on each of up to two target creatures.)

**P093b** — for `counters` the engine would bring:
**Myr Scrapling** {1} — Artifact Creature — Myr 1/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.

---

### C094
**Tragic Lesson** {2}{U} — Instant
> Draw two cards. Then discard a card unless you return a land you control to its owner's hand.

The engine says it looks for: `graveyard-ability`, `etb`

**P094a** — for `etb` the engine would bring:
**Corridor Monitor** {1}{U} — Artifact Creature — Construct 1/4
> When this creature enters, untap target artifact or creature you control.

**P094b** — for `etb` the engine would bring:
**Cloudreader Sphinx** {4}{U} — Creature — Sphinx 3/4
> Flying
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P094c** — for `graveyard-ability` the engine would bring:
**Think Twice** {1}{U} — Instant
> Draw a card.
> Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P094d** — for `graveyard-ability` the engine would bring:
**Consign // Oblivion** {1}{U} // {4}{B} — Instant // Sorcery
> Return target nonland permanent to its owner's hand. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Target opponent discards two cards.

---

### C095
**Lethal Exploit** {1}{B} — Instant
> Target creature gets -2/-2 until end of turn. It gets an additional -1/-1 until end of turn for each modified creature you controlled as you cast this spell. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `counters`, `equipment`

**P095a** — for `counters` the engine would bring:
**Ghave, Guru of Spores** {2}{W}{B}{G} — Legendary Creature — Fungus Shaman 0/0
> Ghave enters with five +1/+1 counters on it.
> {1}, Remove a +1/+1 counter from a creature you control: Create a 1/1 green Saproling creature token.
> {1}, Sacrifice a creature: Put a +1/+1 counter on target creature.

**P095b** — for `counters` the engine would bring:
**Necropolis Regent** {3}{B}{B}{B} — Creature — Vampire 6/5
> Flying
> Whenever a creature you control deals combat damage to a player, put that many +1/+1 counters on it.

**P095c** — for `equipment` the engine would bring:
**Kusari-Gama** {3} — Artifact — Equipment
> Equipped creature has "{2}: This creature gets +1/+0 until end of turn."
> Whenever equipped creature deals damage to a blocking creature, this Equipment deals that much damage to each other creature defending player controls.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P095d** — for `equipment` the engine would bring:
**Drossclaw** {1}{B} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, each opponent loses 1 life.
> Equip {2}

---

### C096
**Cryptic Trilobite** {X}{X} — Creature — Trilobite 0/0
> This creature enters with X +1/+1 counters on it.
> Remove a +1/+1 counter from this creature: Add {C}{C}. Spend this mana only to activate abilities.
> {1}, {T}: Put a +1/+1 counter on this creature.

The engine says it looks for: `mana-sink`

**P096a** — for `mana-sink` the engine would bring:
**Ursine Champion** {1}{G} — Creature — Human Berserker 2/2
> {5}{G}: This creature gets +3/+3 and becomes a Bear Berserker until end of turn. Activate only once each turn.

**P096b** — for `mana-sink` the engine would bring:
**Katara, Bending Prodigy** {2}{U} — Legendary Creature — Human Warrior Ally 2/3
> At the beginning of your end step, if Katara is tapped, put a +1/+1 counter on her.
> Waterbend {6}: Draw a card. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

---

### C097
**Party Thrasher** {1}{R} — Creature — Lizard Wizard 1/4
> Noncreature spells you cast from exile have convoke. (Each creature you tap while casting a noncreature spell from exile pays for {1} or one mana of that creature's color.)
> At the beginning of your first main phase, you may discard a card. If you do, exile the top two cards of your library, then choose one of them. You may play that card this turn.

The engine says it looks for: `graveyard-ability`, `cast-from-exile`, `noncreature`

**P097a** — for `graveyard-ability` the engine would bring:
**Leave // Chance** {1}{W} // {3}{R} — Instant // Sorcery
> Return any number of target permanents you own to your hand. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Discard any number of cards, then draw that many cards.

**P097b** — for `graveyard-ability` the engine would bring:
**Firebolt** {R} — Sorcery
> Firebolt deals 2 damage to any target.
> Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P097c** — for `cast-from-exile` the engine would bring:
**Hedron Detonator** {2}{R} — Creature — Goblin Artificer 2/3
> Whenever an artifact you control enters, this creature deals 1 damage to target opponent.
> {T}, Sacrifice two artifacts: Exile the top card of your library. You may play that card this turn.

**P097d** — for `cast-from-exile` the engine would bring:
**Breya's Apprentice** {2}{R} — Artifact Creature — Human Artificer 2/3
> When this creature enters, create a 1/1 colorless Thopter artifact creature token with flying.
> {T}, Sacrifice an artifact: Choose one —
> • Exile the top card of your library. Until the end of your next turn, you may play that card.
> • Target creature gets +2/+0 until end of turn.

**P097e** — for `noncreature` the engine would bring:
**Heroic Reinforcements** {2}{R}{W} — Sorcery
> Create two 1/1 white Soldier creature tokens. Until end of turn, creatures you control get +1/+1 and gain haste. (They can attack and {T} this turn.)

**P097f** — for `noncreature` the engine would bring:
**Rith's Charm** {R}{G}{W} — Instant
> Choose one —
> • Destroy target nonbasic land.
> • Create three 1/1 green Saproling creature tokens.
> • Prevent all damage a source of your choice would deal this turn.

---

### C098
**Thunderous Orator** {1}{W} — Creature — Kor Wizard 2/2
> Vigilance
> Whenever this creature attacks, it gains flying until end of turn if you control a creature with flying. The same is true for first strike, double strike, deathtouch, indestructible, lifelink, menace, and trample.

The engine says it looks for: `fliers`

**P098a** — for `fliers` the engine would bring:
**Kithkin Spellduster** {4}{W} — Creature — Kithkin Wizard 2/3
> Flying
> {1}{W}, Sacrifice this creature: Destroy target enchantment.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P098b** — for `fliers` the engine would bring:
**Resplendent Griffin** {1}{W}{U} — Creature — Griffin 2/2
> Flying
> Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
> Whenever this creature attacks, if you have the city's blessing, put a +1/+1 counter on it.

---

### C099
**Immolating Gyre** {4}{R}{R} — Sorcery
> Immolating Gyre deals X damage to each creature and planeswalker you don't control, where X is the number of instant and sorcery cards in your graveyard.

The engine says it looks for: `graveyard`, `spells`, `mill`

**P099a** — for `spells` the engine would bring:
**Underworld Fires** {1}{R} — Sorcery
> Underworld Fires deals 1 damage to each creature and each planeswalker. If a permanent dealt damage this way would die this turn, exile it instead.

**P099b** — for `spells` the engine would bring:
**Ragefire** {1}{R} — Sorcery
> Ragefire deals 3 damage to target creature.

**P099c** — for `graveyard` the engine would bring:
**Invasion of Ergamon // Truga Cliffcharger** {R}{G} — Battle — Siege // Creature — Rhino
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, create a Treasure token. Then you may discard a card. If you do, draw a card. // Trample
> When this creature enters, you may discard a card. If you do, search your library for a land or battle card, reveal it, put it into your hand, then shuffle.

**P099d** — for `graveyard` the engine would bring:
**Noggle Ransacker** {2}{U/R} — Creature — Noggle Rogue 2/1
> When this creature enters, each player draws two cards, then discards a card at random.

**P099e** — for `mill` the engine would bring:
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

**P099f** — for `mill` the engine would bring:
**Hit It!** {1}{R}{G} — Enchantment
> Creatures you control have haste.
> When this enchantment enters, reveal the top five cards of your library. Put a land card from among them onto the battlefield tapped and the rest into your graveyard.

---

### C100
**Once and Future** {3}{G} — Instant
> Return target card from your graveyard to your hand. Put up to one other target card from your graveyard on top of your library. Exile Once and Future.
> Adamant — If at least three green mana was spent to cast this spell, instead return those cards to your hand and exile Once and Future.

The engine says it looks for: `mill`, `discard`

**P100a** — for `mill` the engine would bring:
**Kagha, Shadow Archdruid** {2}{B}{G} — Legendary Creature — Elf Druid 1/4
> Whenever Kagha attacks, it gains deathtouch until end of turn. Mill two cards. (Put the top two cards of your library into your graveyard.)
> Once during each of your turns, you may play a land or cast a permanent spell from among cards in your graveyard that were put there from your library this turn.

**P100b** — for `mill` the engine would bring:
**Zask, Skittering Swarmlord** {3}{G}{G} — Legendary Creature — Insect 5/5
> You may play lands and cast Insect spells from your graveyard.
> Whenever another Insect you control dies, put it on the bottom of its owner's library, then mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B/G}: Target Insect gets +1/+0 and gains deathtouch until end of turn. ({B/G} can be paid with either {B} or {G}.)

**P100c** — for `discard` the engine would bring:
**Nantuko Cultivator** {3}{G} — Creature — Insect Druid 2/2
> When this creature enters, you may discard any number of land cards. Put that many +1/+1 counters on this creature and draw that many cards.

**P100d** — for `discard` the engine would bring:
**Oblivious Bookworm** {G}{U} — Creature — Human Wizard 2/3
> At the beginning of your end step, you may draw a card. If you do, discard a card unless a permanent entered the battlefield face down under your control this turn or you turned a permanent face up this turn.

---

### C101
**Aphetto Vulture** {4}{B}{B} — Creature — Zombie Bird 3/2
> Flying
> When this creature dies, you may put target Zombie card from your graveyard on top of your library.

The engine says it looks for: `has:zombie`, `sac-outlet`

**P101a** — for `sac-outlet` the engine would bring:
**Dimir House Guard** {3}{B} — Creature — Skeleton 2/3
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Sacrifice a creature: Regenerate this creature.
> Transmute {1}{B}{B} ({1}{B}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

**P101b** — for `sac-outlet` the engine would bring:
**Rune-Brand Juggler** {B}{R} — Creature — Human Shaman 2/2
> When this creature enters, suspect up to one target creature you control. (A suspected creature has menace and can't block.)
> {3}{B}{R}, Sacrifice a suspected creature: Target creature gets -5/-5 until end of turn.

**P101c** — for `has:zombie` the engine would bring:
**Cemetery Reaper** {1}{B}{B} — Creature — Zombie 2/2
> Other Zombie creatures you control get +1/+1.
> {2}{B}, {T}: Exile target creature card from a graveyard. Create a 2/2 black Zombie creature token.

**P101d** — for `has:zombie` the engine would bring:
**Dreadwing** {B} — Creature — Zombie 1/1
> {1}{U}{R}: This creature gets +3/+0 and gains flying until end of turn.

---

### C102
**Ultima, Origin of Oblivion** {5} — Legendary Creature — God 4/4
> Flying
> Whenever Ultima attacks, put a blight counter on target land. For as long as that land has a blight counter on it, it loses all land types and abilities and has "{T}: Add {C}."
> Whenever you tap a land for {C}, add an additional {C}.

The engine says it looks for: `colorless-mana`

**P102a** — for `colorless-mana` the engine would bring:
**Catacomb Sifter** {1}{B}{G} — Creature — Eldrazi Drone 2/3
> Devoid (This card has no color.)
> When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."
> Whenever another creature you control dies, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P102b** — for `colorless-mana` the engine would bring:
**Generator Servant** {1}{R} — Creature — Elemental 2/1
> {T}, Sacrifice this creature: Add {C}{C}. If any of that mana is spent on a creature spell, it gains haste until end of turn. (That creature can attack and {T} as soon as it comes under your control.)

---

### C103
**Aquamoeba** {1}{U} — Creature — Elemental Beast 1/3
> Discard a card: Switch this creature's power and toughness until end of turn.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P103a** — for `graveyard` the engine would bring:
**The Fifteenth Doctor** {2}{U}{R} — Legendary Creature — Time Lord Doctor 3/3
> Whenever The Fifteenth Doctor enters or attacks, mill three cards. You may put an artifact card with mana value 2 or 3 from among them into your hand.
> The first nonartifact spell you cast each turn has improvise. (Your artifacts can help cast that spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)

**P103b** — for `graveyard` the engine would bring:
**Tiger Shark, Abyssal Hunter** {2}{U/B}{U/B} — Legendary Creature — Shark Human Villain 2/3
> Whenever Tiger Shark enters or attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> {4}{U/B}: Tiger Shark can't be blocked this turn.

**P103c** — for `graveyard-ability` the engine would bring:
**Halo Scarab** {2} — Artifact Creature — Insect 2/1
> {2}, Exile this card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P103d** — for `graveyard-ability` the engine would bring:
**Brackwater Elemental** {2}{U} — Creature — Elemental 4/4
> When this creature attacks or blocks, sacrifice it at the beginning of the next end step.
> Unearth {2}{U} ({2}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C104
**Ancient Greenwarden** {4}{G}{G} — Creature — Elemental 5/7
> Reach (This creature can block creatures with flying.)
> You may play lands from your graveyard.
> If a land entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

The engine says it looks for: `landfall`, `mill`

**P104a** — for `landfall` the engine would bring:
**Threats Around Every Corner** {3}{G} — Enchantment
> When this enchantment enters, manifest dread.
> Whenever a face-down permanent you control enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P104b** — for `landfall` the engine would bring:
**Navigation Orb** {3} — Artifact
> {2}, {T}, Sacrifice this artifact: Search your library for up to two basic land cards and/or Gate cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.

**P104c** — for `mill` the engine would bring:
**Burrowing Razormaw** {2}{G} — Creature — Beast 4/2
> When this creature dies, mill four cards. (Put the top four cards of your library into your graveyard.)

**P104d** — for `mill` the engine would bring:
**Tyvar, Jubilant Brawler** {1}{B}{G} — Legendary Planeswalker — Tyvar
> You may activate abilities of creatures you control as though those creatures had haste.
> +1: Untap up to one target creature.
> −2: Mill three cards, then you may return a creature card with mana value 2 or less from your graveyard to the battlefield.

---

### C105
**Twilight Prophet** {2}{B}{B} — Creature — Vampire Cleric 2/4
> Flying
> Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
> At the beginning of your upkeep, if you have the city's blessing, reveal the top card of your library and put it into your hand. Each opponent loses X life and you gain X life, where X is that card's mana value.

The engine says it looks for: `lifegain`, `tokens`

**P105a** — for `lifegain` the engine would bring:
**Corrupt** {5}{B} — Sorcery
> Corrupt deals damage to any target equal to the number of Swamps you control. You gain life equal to the damage dealt this way.

**P105b** — for `lifegain` the engine would bring:
**Dubious Delicacy** {2}{B} — Artifact — Food
> Flash
> When this artifact enters, up to one target creature gets -3/-3 until end of turn.
> {2}, {T}, Sacrifice this artifact: You gain 3 life.
> {2}, {T}, Sacrifice this artifact: Target opponent loses 3 life.

**P105c** — for `tokens` the engine would bring:
**News Helicopter** {3} — Artifact Creature — Construct 1/1
> Flying
> When this creature enters, create a 1/1 green and white Human Citizen creature token.

**P105d** — for `tokens` the engine would bring:
**Maskwood Nexus** {4} — Artifact
> Creatures you control are every creature type. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.
> {3}, {T}: Create a 2/2 blue Shapeshifter creature token with changeling. (It is every creature type.)

---

### C106
**Carrion Feeder** {B} — Creature — Zombie 1/1
> This creature can't block.
> Sacrifice a creature: Put a +1/+1 counter on this creature.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P106a** — for `tokens` the engine would bring:
**Infestation Sage** {B} — Creature — Elf Warlock 1/1
> When this creature dies, create a 1/1 black and green Insect creature token with flying.

**P106b** — for `tokens` the engine would bring:
**Firja's Retribution** {1}{W}{W}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create a 4/4 white Angel Warrior creature token with flying and vigilance.
> II — Until end of turn, Angels you control gain "{T}: Destroy target creature with power less than this creature's power."
> III — Angels you control gain double strike until end of turn.

**P106c** — for `death-payoff` the engine would bring:
**Way of the Necromancer** {1}{B} — Legendary Enchantment
> When Way of the Necromancer enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Whenever a creature you control dies, put a loyalty counter on each planeswalker you control.

**P106d** — for `death-payoff` the engine would bring:
**Host of the Hereafter** {2}{B}{G} — Creature — Zombie Warlock 2/2
> This creature enters with two +1/+1 counters on it.
> Whenever this creature or another creature you control dies, if it had counters on it, put its counters on up to one target creature you control.

**P106e** — for `death-trigger` the engine would bring:
**Hobbling Zombie** {2}{B} — Creature — Zombie 2/2
> Deathtouch
> When this creature dies, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

**P106f** — for `death-trigger` the engine would bring:
**Underworld Sentinel** {3}{B}{B} — Creature — Skeleton Soldier 4/5
> Whenever this creature attacks, exile target creature card from your graveyard.
> When this creature dies, put all cards exiled with it onto the battlefield.

---

### C107
**Stalking Drone** {1}{G} — Creature — Eldrazi Drone 2/2
> Devoid (This card has no color.)
> {C}: This creature gets +1/+2 until end of turn. Activate only once each turn. ({C} represents colorless mana.)

The engine says it looks for: `colorless-mana`

**P107a** — for `colorless-mana` the engine would bring:
**Prismatic Lens** {2} — Artifact
> {T}: Add {C}.
> {1}, {T}: Add one mana of any color.

**P107b** — for `colorless-mana` the engine would bring:
**Blisterpod** {G} — Creature — Eldrazi Drone 1/1
> Devoid (This card has no color.)
> When this creature dies, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

---

### C108
**Sheoldred's Restoration** {3}{B} — Sorcery
> Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
> Return target creature card from your graveyard to the battlefield. If this spell was kicked, you gain life equal to that card's mana value. Otherwise, you lose that much life.
> Exile Sheoldred's Restoration.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P108a** — for `has:creature+mv>=5` the engine would bring:
**Ruin Processor** {7} — Creature — Eldrazi Processor 7/8
> When you cast this spell, you may put a card an opponent owns from exile into that player's graveyard. If you do, you gain 5 life.

**P108b** — for `has:creature+mv>=5` the engine would bring:
**Cirith Ungol Patrol** {4}{B} — Creature — Orc Soldier 4/5
> {1}, {T}, Sacrifice another creature: Draw a card, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P108c** — for `mill` the engine would bring:
**Memory Sluice** {U/B} — Sorcery
> Target player mills four cards.
> Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

**P108d** — for `mill` the engine would bring:
**Rejoin the Fight** {5}{B} — Sorcery
> Mill three cards. Then starting with the next opponent in turn order, each opponent chooses a creature card in your graveyard that hasn't been chosen. Return each card chosen this way to the battlefield under your control.

**P108e** — for `graveyard` the engine would bring:
**Drown in Filth** {B}{G} — Sorcery
> Choose target creature. Mill four cards, then that creature gets -1/-1 until end of turn for each land card in your graveyard.

**P108f** — for `graveyard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C109
**Vesuvan Duplimancy** {3}{U} — Enchantment
> Whenever you cast a spell that targets only a single artifact or creature you control, create a token that's a copy of that artifact or creature, except it's not legendary.

The engine says it looks for: `heroic`, `etb`

**P109a** — for `heroic` the engine would bring:
**Elder Mastery** {3}{U}{B}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+3 and has flying.
> Whenever enchanted creature deals damage to a player, that player discards two cards.

**P109b** — for `heroic` the engine would bring:
**Pemmin's Aura** {1}{U}{U} — Enchantment — Aura
> Enchant creature
> {U}: Untap enchanted creature.
> {U}: Enchanted creature gains flying until end of turn.
> {U}: Enchanted creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
> {1}: Enchanted creature gets +1/-1 or -1/+1 until end of turn.

**P109c** — for `etb` the engine would bring:
**Soaring Show-Off** {2}{U} — Creature — Bird Warrior 2/2
> Flying
> When this creature enters, each player draws a card.

**P109d** — for `etb` the engine would bring:
**Lyev Skyknight** {1}{W}{U} — Creature — Human Knight 3/1
> Flying
> When this creature enters, detain target nonland permanent an opponent controls. (Until your next turn, that permanent can't attack or block and its activated abilities can't be activated.)

---

### C110
**Automated Artificer** {2} — Artifact Creature — Artificer 1/3
> {T}: Add {C}. Spend this mana only to activate an ability or cast an artifact spell.

The engine says it looks for: `artifacts`

**P110a** — for `artifacts` the engine would bring:
**Goring Warplow** {6} — Artifact Creature — Construct 5/4
> Prototype {1}{B} — 1/1 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
> Deathtouch

**P110b** — for `artifacts` the engine would bring:
**Voyager Quickwelder** {2}{W} — Artifact Creature — Robot Artificer 2/4
> Artifact spells you cast cost {1} less to cast.

---

### C111
**Ahn-Crop Crasher** {2}{R} — Creature — Minotaur Warrior 3/2
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> You may exert this creature as it attacks. When you do, target creature can't block this turn. (An exerted creature won't untap during your next untap step.)

The engine says it looks for: `saboteur`

**P111a** — for `saboteur` the engine would bring:
**Falkenrath Marauders** {3}{R}{R} — Creature — Vampire Warrior 2/2
> Flying
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> Whenever this creature deals combat damage to a player, put two +1/+1 counters on it.

**P111b** — for `saboteur` the engine would bring:
**Belligerent Guest** {2}{R} — Creature — Vampire 3/2
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> Whenever this creature deals combat damage to a player, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

---

### C112
**Turntimber Basilisk** {1}{G}{G} — Creature — Basilisk 2/1
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Landfall — Whenever a land you control enters, you may have target creature block this creature this turn if able.

The engine says it looks for: `landfall`

**P112a** — for `landfall` the engine would bring:
**Animist's Awakening** {X}{G} — Sorcery
> Reveal the top X cards of your library. Put all land cards from among them onto the battlefield tapped and the rest on the bottom of your library in a random order.
> Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, untap those lands.

**P112b** — for `landfall` the engine would bring:
**Beanstalk Wurm // Plant Beans** {4}{G} // {1}{G} — Creature — Plant Wurm // Sorcery — Adventure 5/4
> Reach // You may play an additional land this turn. (Then exile this card. You may cast the creature later from exile.)

---

### C113
**Michelangelo, Weirdness to 11** {1}{G} — Legendary Creature — Mutant Ninja Turtle 1/1
> When Michelangelo enters, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")
> If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on it instead.

The engine says it looks for: `counters`

**P113a** — for `counters` the engine would bring:
**Foe-Razer Regent** {5}{G}{G} — Creature — Dragon 4/5
> Flying
> When this creature enters, you may have it fight target creature you don't control.
> Whenever a creature you control fights, put two +1/+1 counters on it at the beginning of the next end step.

**P113b** — for `counters` the engine would bring:
**Pet Avengers** {3}{G} — Creature — Dragon Cat Dog Bird Frog Hero 4/4
> Reach
> Power-up — {6}{G}: Put a +1/+1 counter on this creature and create a 3/2 white Hero creature token with vigilance. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

---

### C114
**Izoni, Thousand-Eyed** {2}{B}{B}{G}{G} — Legendary Creature — Elf Shaman 2/3
> Undergrowth — When Izoni enters, create a 1/1 black and green Insect creature token for each creature card in your graveyard.
> {B}{G}, Sacrifice another creature: You gain 1 life and draw a card.

The engine says it looks for: `graveyard`, `death-trigger`, `tokens`, `mill`, `death-payoff`

**P114a** — for `death-payoff` the engine would bring:
**Myrkul, Lord of Bones** {4}{W}{B}{G} — Legendary Creature — God 7/5
> As long as your life total is less than or equal to half your starting life total, Myrkul has indestructible.
> Whenever another nontoken creature you control dies, you may exile it. If you do, create a token that's a copy of that card, except it's an enchantment and loses all other card types.

**P114b** — for `death-payoff` the engine would bring:
**Ghoulish Procession** {1}{B} — Enchantment
> Whenever one or more nontoken creatures die, create a 2/2 black Zombie creature token with decayed. This ability triggers only once each turn. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

**P114c** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P114d** — for `mill` the engine would bring:
**Crow of Dark Tidings** {2}{B} — Creature — Zombie Bird 2/1
> Flying
> When this creature enters or dies, mill two cards. (Put the top two cards of your library into your graveyard.)

**P114e** — for `graveyard` the engine would bring:
**Something Worth Saving** {1}{G} — Instant
> Mill four cards. You may put a permanent card from among them into your hand. You gain 1 life. (To mill four cards, put the top four cards of your library into your graveyard.)

**P114f** — for `graveyard` the engine would bring:
**Zask, Skittering Swarmlord** {3}{G}{G} — Legendary Creature — Insect 5/5
> You may play lands and cast Insect spells from your graveyard.
> Whenever another Insect you control dies, put it on the bottom of its owner's library, then mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B/G}: Target Insect gets +1/+0 and gains deathtouch until end of turn. ({B/G} can be paid with either {B} or {G}.)

---

### C115
**Pyromancer's Assault** {3}{R} — Enchantment
> Whenever you cast your second spell each turn, this enchantment deals 2 damage to any target.

The engine says it looks for: `second-spell`, `spells`

**P115a** — for `second-spell` the engine would bring:
**Kick in the Door** {R} — Sorcery
> Put a +1/+1 counter on target creature. That creature gains haste until end of turn and can't be blocked by Walls this turn. Venture into the dungeon. (Enter the first room or advance to the next room.)

**P115b** — for `second-spell` the engine would bring:
**Ranger's Firebrand** {R} — Sorcery
> Ranger's Firebrand deals 2 damage to any target. The Ring tempts you.

**P115c** — for `spells` the engine would bring:
**Flowstone Slide** {X}{2}{R}{R} — Sorcery
> All creatures get +X/-X until end of turn.

**P115d** — for `spells` the engine would bring:
**Sazacap's Brew** {1}{R} — Instant
> Gift a tapped Fish (You may promise an opponent a gift as you cast this spell. If you do, they create a tapped 1/1 blue Fish creature token before its other effects.)
> As an additional cost to cast this spell, discard a card.
> Target player draws two cards. If the gift was promised, target creature you control gets +2/+0 until end of turn.

---

### C116
**Narcomoeba** {1}{U} — Creature — Illusion 1/1
> Flying
> When this card is put into your graveyard from your library, you may put it onto the battlefield.

The engine says it looks for: `graveyard`, `mill`

**P116a** — for `mill` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P116b** — for `mill` the engine would bring:
**Sage's Row Denizen** {2}{U} — Creature — Vedalken Wizard 2/3
> Whenever another blue creature you control enters, target player mills two cards.

**P116c** — for `graveyard` the engine would bring:
**Search for Azcanta // Azcanta, the Sunken Ruin** {1}{U} — Legendary Enchantment // Legendary Land
> At the beginning of your upkeep, surveil 1. Then if you have seven or more cards in your graveyard, you may transform Search for Azcanta. (Look at the top card of your library. You may put that card into your graveyard.) // (Transforms from Search for Azcanta.)
> {T}: Add {U}.
> {2}{U}, {T}: Look at the top four cards of your library. You may reveal a noncreature, nonland card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

**P116d** — for `graveyard` the engine would bring:
**Monstrous War-Leech** {3}{B} — Creature — Leech Horror */*
> Kicker {U} (You may pay an additional {U} as you cast this spell.)
> As this creature enters, if it was kicked, mill four cards. (To mill a card, put the top card of your library into your graveyard.)
> Monstrous War-Leech's power and toughness are each equal to the greatest mana value among cards in your graveyard.

---

### C117
**Old Flitterfang** {4}{B} — Legendary Creature — Rat Faerie 3/4
> Flying
> At the beginning of each end step, if a creature died this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{B}, Sacrifice another creature or artifact: Old Flitterfang gets +2/+2 until end of turn.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P117a** — for `death-trigger` the engine would bring:
**Geralf's Messenger** {B}{B}{B} — Creature — Zombie 3/2
> This creature enters tapped.
> When this creature enters, target opponent loses 2 life.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P117b** — for `death-trigger` the engine would bring:
**Gurgling Anointer** {2}{B} — Creature — Phyrexian Horror 1/3
> Flying
> Whenever you draw your second card each turn, put a +1/+1 counter on this creature.
> When this creature dies, return another target creature card with mana value less than or equal to this creature's power from your graveyard to the battlefield.

**P117c** — for `death-payoff` the engine would bring:
**Homicide Investigator** {1}{B} — Creature — Human Detective 2/2
> Whenever one or more nontoken creatures you control die, investigate. This ability triggers only once each turn. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P117d** — for `death-payoff` the engine would bring:
**Juri, Master of the Revue** {B}{R} — Legendary Creature — Human Shaman 1/1
> Whenever you sacrifice a permanent, put a +1/+1 counter on Juri.
> When Juri dies, it deals damage equal to its power to any target.

**P117e** — for `tokens` the engine would bring:
**Thrumming Hivepool** {6} — Artifact
> Affinity for Slivers (This spell costs {1} less to cast for each Sliver you control.)
> Slivers you control have double strike and haste.
> At the beginning of your upkeep, create two 1/1 colorless Sliver creature tokens.

**P117f** — for `tokens` the engine would bring:
**Loki, the Deceiver** {1}{U}{B}{R} — Legendary Creature — God Sorcerer Villain 4/4
> Whenever Loki attacks, create a tapped and attacking token that's a copy of another target Villain you control, except it isn't legendary and it's an Illusion in addition to its other types. Sacrifice that token at the beginning of the next end step.
> Whenever one or more Villains you control deal combat damage to a player, draw a card.

---

### C118
**Curious Cadaver** {2}{U}{B} — Creature — Zombie Detective 3/1
> Flying
> When you sacrifice a Clue, return this card from your graveyard to your hand.

The engine says it looks for: `discard`, `mill`, `clues`

**P118a** — for `clues` the engine would bring:
**Lost Days** {4}{U} — Instant — Lesson
> The owner of target creature or enchantment puts it into their library second from the top or on the bottom. You create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P118b** — for `clues` the engine would bring:
**Tolls of War** {W}{B} — Enchantment
> When this enchantment enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a permanent during your turn, create a 1/1 white Ally creature token. This ability triggers only once each turn.

**P118c** — for `mill` the engine would bring:
**Deal Gone Bad** {3}{B} — Instant
> Target creature gets -3/-3 until end of turn. Target player mills three cards. (They put the top three cards of their library into their graveyard.)

**P118d** — for `mill` the engine would bring:
**Sludge Titan** {4}{B/G}{B/G} — Creature — Zombie Giant 6/6
> Trample
> Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

**P118e** — for `discard` the engine would bring:
**Sift** {3}{U} — Sorcery
> Draw three cards, then discard a card.

**P118f** — for `discard` the engine would bring:
**You Find the Villains' Lair** {1}{U}{U} — Instant
> Choose one —
> • Foil Their Scheme — Counter target spell.
> • Learn Their Secrets — Draw two cards, then discard two cards.

---

### C119
**Axiom Engraver** {1}{R} — Creature — Phyrexian Wizard 1/3
> This creature enters with two oil counters on it.
> {T}, Remove an oil counter from this creature, Discard a card: Draw a card.

The engine says it looks for: `graveyard-ability`, `proliferate`

**P119a** — for `graveyard-ability` the engine would bring:
**Dragon Breath** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature has haste.
> {R}: Enchanted creature gets +1/+0 until end of turn.
> When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

**P119b** — for `graveyard-ability` the engine would bring:
**Tidings of War** {R} — Sorcery
> Amass Goblins 1. If this spell was cast from a graveyard, amass Goblins 3 instead. (To amass Goblins X, put X +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P119c** — for `proliferate` the engine would bring:
**Contagion Engine** {6} — Artifact
> When this artifact enters, put a -1/-1 counter on each creature target player controls.
> {4}, {T}: Proliferate twice. (Choose any number of permanents and/or players, then give each another counter of each kind already there. Then do it again.)

**P119d** — for `proliferate` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C120
**Strike It Rich** {R} — Sorcery
> Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P120a** — for `discard` the engine would bring:
**Green Goblin, Revenant** {3}{B}{R} — Legendary Creature — Goblin Human Villain 3/3
> Flying, deathtouch
> Whenever Green Goblin attacks, discard a card. Then draw a card for each card you've discarded this turn.

**P120b** — for `discard` the engine would bring:
**Wheel of Fortune** {2}{R} — Sorcery
> Each player discards their hand, then draws seven cards.

**P120c** — for `mill` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P120d** — for `mill` the engine would bring:
**Maestros Charm** {U}{B}{R} — Instant
> Choose one —
> • Look at the top five cards of your library. Put one of those cards into your hand and the rest into your graveyard.
> • Each opponent loses 3 life and you gain 3 life.
> • Maestros Charm deals 5 damage to target creature or planeswalker.
