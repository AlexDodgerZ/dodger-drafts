# Pairing audit cycle-015, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-015/A3.txt.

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

### C121
**Hobblefiend** {1}{R} — Creature — Devil 2/1
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> {1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P121a** — for `death-trigger` the engine would bring:
**Firemaw Kavu** {5}{R} — Creature — Kavu 4/2
> Echo {5}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> When this creature enters, it deals 2 damage to target creature.
> When this creature leaves the battlefield, it deals 4 damage to target creature.

**P121b** — for `death-trigger` the engine would bring:
**Clone Shell** {5} — Artifact Creature — Shapeshifter 2/2
> Imprint — When this creature enters, look at the top four cards of your library, exile one face down, then put the rest on the bottom of your library in any order.
> When this creature dies, turn the exiled card face up. If it's a creature card, put it onto the battlefield under your control.

**P121c** — for `death-payoff` the engine would bring:
**Juri, Master of the Revue** {B}{R} — Legendary Creature — Human Shaman 1/1
> Whenever you sacrifice a permanent, put a +1/+1 counter on Juri.
> When Juri dies, it deals damage equal to its power to any target.

**P121d** — for `death-payoff` the engine would bring:
**Blood Aspirant** {1}{R} — Creature — Satyr Berserker 1/1
> Whenever you sacrifice a permanent, put a +1/+1 counter on this creature.
> {1}{R}, {T}, Sacrifice a creature or enchantment: This creature deals 1 damage to target creature. That creature can't block this turn.

**P121e** — for `tokens` the engine would bring:
**Midnight Mayhem** {2}{R}{W} — Sorcery
> Create three 1/1 red Gremlin creature tokens. Gremlins you control gain menace, lifelink, and haste until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

**P121f** — for `tokens` the engine would bring:
**Sorcerer's Broom** {2} — Artifact Creature — Spirit 2/1
> Whenever you sacrifice another permanent, you may pay {3}. If you do, create a token that's a copy of this creature.

---

### C122
**Rampant Rejuvenator** {3}{G} — Creature — Plant Hydra 0/0
> This creature enters with two +1/+1 counters on it.
> When this creature dies, search your library for up to X basic land cards, where X is this creature's power, put them onto the battlefield, then shuffle.

The engine says it looks for: `counters`, `sac-outlet`, `buff`

**P122a** — for `sac-outlet` the engine would bring:
**Plaguemaw Beast** {3}{G}{G} — Creature — Phyrexian Beast 4/3
> {T}, Sacrifice a creature: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P122b** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P122c** — for `counters` the engine would bring:
**Scale the Heights** {2}{G} — Sorcery
> Put a +1/+1 counter on up to one target creature. You gain 2 life. You may play an additional land this turn.
> Draw a card.

**P122d** — for `counters` the engine would bring:
**Sazh Katzroy** {3}{G} — Legendary Creature — Human Pilot 3/3
> When Sazh Katzroy enters, you may search your library for a Bird or basic land card, reveal it, put it into your hand, then shuffle.
> Whenever Sazh Katzroy attacks, put a +1/+1 counter on target creature, then double the number of +1/+1 counters on that creature.

**P122e** — for `buff` the engine would bring:
**Triumph of the Hordes** {2}{G}{G} — Sorcery
> Until end of turn, creatures you control get +1/+1 and gain trample and infect. (Creatures with infect deal damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P122f** — for `buff` the engine would bring:
**Monstrous Step** {4}{G} — Sorcery
> Target creature gets +7/+7 until end of turn. Up to one other target creature blocks it this turn if able.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C123
**Diabolic Intent** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Search your library for a card, put that card into your hand, then shuffle.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P123a** — for `death-trigger` the engine would bring:
**Nocturnal Feeder** {2}{B} — Creature — Vampire Rogue 2/1
> Flying
> When this creature dies, each opponent loses 2 life and you gain 2 life.

**P123b** — for `death-trigger` the engine would bring:
**Vindictive Lich** {3}{B} — Creature — Zombie Wizard 4/1
> When this creature dies, choose one or more. Each mode must target a different player.
> • Target opponent sacrifices a creature of their choice.
> • Target opponent discards two cards.
> • Target opponent loses 5 life.

**P123c** — for `death-payoff` the engine would bring:
**Dark Prophecy** {B}{B}{B} — Enchantment
> Whenever a creature you control dies, you draw a card and you lose 1 life.

**P123d** — for `death-payoff` the engine would bring:
**Judith, the Scourge Diva** {1}{B}{R} — Legendary Creature — Human Shaman 2/2
> Other creatures you control get +1/+0.
> Whenever a nontoken creature you control dies, Judith deals 1 damage to any target.

**P123e** — for `tokens` the engine would bring:
**Infestation Sage** {B} — Creature — Elf Warlock 1/1
> When this creature dies, create a 1/1 black and green Insect creature token with flying.

**P123f** — for `tokens` the engine would bring:
**Charisma Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {4}, {T}: Create X 1/1 white Soldier creature tokens, where X is the number of Bobbleheads you control. Activate only as a sorcery.

---

### C124
**Graf Mole** {2}{G} — Creature — Mole Beast 2/4
> Whenever you sacrifice a Clue, you gain 3 life.

The engine says it looks for: `clues`

**P124a** — for `clues` the engine would bring:
**Tamiyo's Journal** {5} — Legendary Artifact — Book
> At the beginning of your upkeep, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {T}, Sacrifice three Clues: Search your library for a card, put that card into your hand, then shuffle.

**P124b** — for `clues` the engine would bring:
**Byway Courier** {2}{G} — Creature — Human Scout 3/2
> When this creature dies, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C125
**Warden of Evos Isle** {2}{U} — Creature — Bird Wizard 2/2
> Flying
> Creature spells with flying you cast cost {1} less to cast.

The engine says it looks for: `fliers`

**P125a** — for `fliers` the engine would bring:
**Azorius First-Wing** {W}{U} — Creature — Griffin 2/2
> Flying, protection from enchantments

**P125b** — for `fliers` the engine would bring:
**Sapphire Drake** {5}{U} — Creature — Drake 4/4
> Flying
> Each creature you control with a +1/+1 counter on it has flying.

---

### C126
**Magnigoth Treefolk** {4}{G} — Creature — Treefolk 2/6
> Domain — For each basic land type among lands you control, this creature has landwalk of that type. (It can't be blocked as long as defending player controls a land of that type.)

The engine says it looks for: `has:land+plains|island|swamp|mountain|forest`

**P126a** — for `has:land+plains|island|swamp|mountain|forest` the engine would bring:
**Gobland**  — Land Creature — Mountain Goblin 2/1
> (Gobland isn't a spell, it's affected by summoning sickness, and it has "{T}: Add {R}.")
> Gobland can't block.

**P126b** — for `has:land+plains|island|swamp|mountain|forest` the engine would bring:
**Dryad Arbor**  — Land Creature — Forest Dryad 1/1
> (This land isn't a spell, it's affected by summoning sickness, and it has "{T}: Add {G}.")

---

### C127
**Sigil of Distinction** {X} — Artifact — Equipment
> This Equipment enters with X charge counters on it.
> Equipped creature gets +1/+1 for each charge counter on this Equipment.
> Equip—Remove a charge counter from this Equipment.

The engine says it looks for: `proliferate`, `charge-counters`

**P127a** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

**P127b** — for `proliferate` the engine would bring:
**Urban Daggertooth** {2}{G}{G} — Creature — Dinosaur 4/3
> Vigilance
> Enrage — Whenever this creature is dealt damage, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P127c** — for `charge-counters` the engine would bring:
**Geistflame Reservoir** {2}{R} — Artifact
> Whenever you cast an instant or sorcery spell, put a charge counter on this artifact.
> {1}{R}, {T}, Remove any number of charge counters from this artifact: It deals that much damage to any target.
> {1}{R}, {T}: Exile the top card of your library. You may play that card this turn.

**P127d** — for `charge-counters` the engine would bring:
**Vexing Puzzlebox** {3} — Artifact
> Whenever you roll one or more dice, put a number of charge counters on this artifact equal to the result.
> {T}: Add one mana of any color. Roll a d20.
> {T}, Remove 100 charge counters from this artifact: Search your library for an artifact card, put that card onto the battlefield, then shuffle.

---

### C128
**Armory Mice** {1}{W} — Creature — Mouse 3/1
> Celebration — This creature gets +0/+2 as long as two or more nonland permanents entered the battlefield under your control this turn.

The engine says it looks for: `tokens`

**P128a** — for `tokens` the engine would bring:
**Cloudspire Coordinator** {R}{W} — Creature — Human Pilot 3/1
> When this creature enters, scry 2.
> {T}: Create X 1/1 colorless Pilot creature tokens, where X is the number of Mounts and/or Vehicles that entered the battlefield under your control this turn. The tokens have "This token saddles Mounts and crews Vehicles as though its power were 2 greater."

**P128b** — for `tokens` the engine would bring:
**Spawnbed Protector** {7} — Creature — Eldrazi 6/8
> At the beginning of your end step, return up to one target Eldrazi creature card from your graveyard to your hand. Create two 1/1 colorless Eldrazi Scion creature tokens with "Sacrifice this token: Add {C}."

---

### C129
**Hateful Eidolon** {B} — Enchantment Creature — Spirit 1/2
> Lifelink
> Whenever an enchanted creature dies, draw a card for each Aura you controlled that was attached to it.

The engine says it looks for: `auras`

**P129a** — for `auras` the engine would bring:
**Molting Snakeskin** {B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+0 and has "{2}{B}: Regenerate this creature."

**P129b** — for `auras` the engine would bring:
**Underworld Connections** {1}{B}{B} — Enchantment — Aura
> Enchant land
> Enchanted land has "{T}, Pay 1 life: Draw a card."

---

### C130
**Stern Mentor** {3}{U} — Creature — Human Wizard 2/2
> Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
> As long as this creature is paired with another creature, each of those creatures has "{T}: Target player mills two cards."

The engine says it looks for: `opp-mill`, `graveyard-ability`

**P130a** — for `opp-mill` the engine would bring:
**Pilfered Plans** {1}{U}{B} — Sorcery
> Target player mills two cards. Draw two cards.

**P130b** — for `opp-mill` the engine would bring:
**Iceberg Cancrix** {1}{U} — Snow Creature — Crab 0/4
> Whenever another snow permanent you control enters, you may have target player mill two cards.

**P130c** — for `graveyard-ability` the engine would bring:
**Morbius the Living Vampire** {2}{U}{B} — Legendary Creature — Vampire Scientist Villain 3/1
> Flying, vigilance, lifelink
> {U}{B}, Exile this card from your graveyard: Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

**P130d** — for `graveyard-ability` the engine would bring:
**Expendable Lackey** {U} — Creature — Human Citizen 1/1
> {1}{U}, Exile this card from your graveyard: Create a 1/1 blue Fish creature token with "This token can't be blocked." Activate only as a sorcery.

---

### C131
**Shadow of the Goblin** {1}{R} — Enchantment
> Unreliable Visions — At the beginning of your first main phase, discard a card. If you do, draw a card.
> Undying Vengeance — Whenever you play a land or cast a spell from anywhere other than your hand, this enchantment deals 1 damage to each opponent.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P131a** — for `cast-from-exile` the engine would bring:
**Spark of Creativity** {R} — Sorcery
> Choose target creature. Exile the top card of your library. You may have Spark of Creativity deal damage to that creature equal to the exiled card's mana value. If you don't, you may play that card until end of turn.

**P131b** — for `cast-from-exile` the engine would bring:
**Dark-Dweller Oracle** {1}{R} — Creature — Goblin Shaman 2/2
> {1}, Sacrifice a creature: Exile the top card of your library. You may play that card this turn. (You still pay its costs. You can play a land this way only if you have an available land play remaining.)

**P131c** — for `graveyard-ability` the engine would bring:
**Nibelheim Aflame** {2}{R}{R} — Sorcery
> Choose target creature you control. It deals damage equal to its power to each other creature. If this spell was cast from a graveyard, discard your hand and draw four cards.
> Flashback {5}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P131d** — for `graveyard-ability` the engine would bring:
**Duel Tactics** {R} — Sorcery
> Duel Tactics deals 1 damage to target creature. It can't block this turn.
> Flashback {1}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C132
**Benthic Criminologists** {4}{U} — Creature — Merfolk Wizard 4/5
> Whenever this creature enters or attacks, you may sacrifice an artifact. If you do, draw a card.

The engine says it looks for: `artifacts`, `food`, `has:card+treasure|food|clues`

**P132a** — for `food` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

**P132b** — for `food` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

**P132c** — for `artifacts` the engine would bring:
**Warden of the Wall** {3} — Artifact
> This artifact enters tapped.
> {T}: Add {C}.
> During turns other than yours, this artifact is a 2/3 Gargoyle artifact creature with flying.

**P132d** — for `artifacts` the engine would bring:
**Mechtitan Core** {2} — Artifact — Vehicle 2/4
> {5}, Exile this Vehicle and four other artifact creatures and/or Vehicles you control: Create Mechtitan, a legendary 10/10 Construct artifact creature token with flying, vigilance, trample, lifelink, and haste that's all colors. When that token leaves the battlefield, return all cards exiled with this Vehicle except this card to the battlefield tapped under their owners' control.
> Crew 2

**P132e** — for `has:card+treasure|food|clues` the engine would bring:
**Morska, Undersea Sleuth** {G}{W}{U} — Legendary Creature — Vedalken Fish Detective 2/3
> You have no maximum hand size.
> At the beginning of your upkeep, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you draw your second card each turn, put two +1/+1 counters on Morska.

**P132f** — for `has:card+treasure|food|clues` the engine would bring:
**Gleaming Barrier** {2} — Artifact Creature — Wall 0/4
> Defender
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C133
**Persistent Petitioners** {1}{U} — Creature — Human Advisor 1/3
> {1}, {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> Tap four untapped Advisors you control: Target player mills twelve cards.
> A deck can have any number of cards named Persistent Petitioners.

The engine says it looks for: `tribe-advisor`, `card:Persistent_Petitioners`

(no card in the pool supplies `card:Persistent_Petitioners`)

**P133c** — for `tribe-advisor` the engine would bring:
**Minister of Impediments** {2}{W/U} — Creature — Human Advisor 1/1
> ({W/U} can be paid with either {W} or {U}.)
> {T}: Tap target creature.

**P133d** — for `tribe-advisor` the engine would bring:
**Bellowing Crier** {1}{U} — Creature — Frog Advisor 2/1
> When this creature enters, draw a card, then discard a card.

---

### C134
**Flaming Tyrannosaurus** {5}{R}{R} — Creature — Dinosaur 5/5
> Menace
> Paradox — Whenever you cast a spell from anywhere other than your hand, this creature deals 3 damage to any target. Then put a +1/+1 counter on this creature.
> When this creature dies, it deals damage equal to its power to each opponent.

The engine says it looks for: `sac-outlet`, `cast-from-exile`, `graveyard-ability`

**P134a** — for `cast-from-exile` the engine would bring:
**The Ruinous Powers** {2}{B}{R} — Enchantment
> At the beginning of your upkeep, choose an opponent at random. Exile the top card of that player's library. Until end of turn, you may play that card and you may spend mana as though it were mana of any color to cast it. When you cast a spell this way, its owner loses life equal to its mana value.

**P134b** — for `cast-from-exile` the engine would bring:
**Primeval Spawn** {5}{W}{U}{B}{R}{G} — Creature — Avatar 10/10
> If this creature would enter and it wasn't cast or no mana was spent to cast it, exile it instead.
> Vigilance, trample, lifelink
> When this creature leaves the battlefield, exile the top ten cards of your library. You may cast any number of spells with total mana value 10 or less from among them without paying their mana costs.

**P134c** — for `graveyard-ability` the engine would bring:
**Beacon Bolt** {1}{U}{R} — Sorcery
> Beacon Bolt deals damage to target creature equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P134d** — for `graveyard-ability` the engine would bring:
**Electric Revelation** {2}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

**P134e** — for `sac-outlet` the engine would bring:
**Reckless Abandon** {R} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Reckless Abandon deals 4 damage to any target.

**P134f** — for `sac-outlet` the engine would bring:
**Goblin Bombardment** {1}{R} — Enchantment
> Sacrifice a creature: This enchantment deals 1 damage to any target.

---

### C135
**Poultice Sliver** {2}{W} — Creature — Sliver 2/2
> All Slivers have "{2}, {T}: Regenerate target Sliver." (The next time that Sliver would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

The engine says it looks for: `tribe-sliver`

**P135a** — for `tribe-sliver` the engine would bring:
**The First Sliver** {W}{U}{B}{R}{G} — Legendary Creature — Sliver 7/7
> Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
> Sliver spells you cast have cascade.

**P135b** — for `tribe-sliver` the engine would bring:
**Watcher Sliver** {3}{W} — Creature — Sliver 2/2
> All Sliver creatures get +0/+2.

---

### C136
**Evolutionary Leap** {1}{G} — Enchantment
> {G}, Sacrifice a creature: Reveal cards from the top of your library until you reveal a creature card. Put that card into your hand and the rest on the bottom of your library in a random order.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P136a** — for `death-trigger` the engine would bring:
**Ruination Rioter** {R}{G} — Creature — Human Berserker 2/2
> When this creature dies, you may have it deal damage to any target equal to the number of land cards in your graveyard.

**P136b** — for `death-trigger` the engine would bring:
**Cathodion** {3} — Artifact Creature — Construct 3/3
> When this creature dies, add {C}{C}{C}.

**P136c** — for `death-payoff` the engine would bring:
**Squirrel Sanctuary** {G} — Enchantment
> When this enchantment enters, create a 1/1 green Squirrel creature token.
> Whenever a nontoken creature you control dies, you may pay {1}. If you do, return this enchantment to its owner's hand.

**P136d** — for `death-payoff` the engine would bring:
**Grakmaw, Skyclave Ravager** {1}{B}{G} — Legendary Creature — Hydra Horror 0/0
> Grakmaw enters with three +1/+1 counters on it.
> Whenever another creature you control dies, if it had a +1/+1 counter on it, put a +1/+1 counter on Grakmaw.
> When Grakmaw dies, create an X/X black and green Hydra creature token, where X is the number of +1/+1 counters on Grakmaw.

**P136e** — for `tokens` the engine would bring:
**Infestation Expert // Infested Werewolf** {4}{G} — Creature — Human Werewolf // Creature — Werewolf 3/4
> Whenever this creature enters or attacks, create a 1/1 green Insect creature token.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature enters or attacks, create two 1/1 green Insect creature tokens.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P136f** — for `tokens` the engine would bring:
**Wurmweaver Coil** {4}{G}{G} — Enchantment — Aura
> Enchant green creature
> Enchanted creature gets +6/+6.
> {G}{G}{G}, Sacrifice this Aura: Create a 6/6 green Wurm creature token.

---

### C137
**Coalition Relic** {3} — Artifact
> {T}: Add one mana of any color.
> {T}: Put a charge counter on this artifact.
> At the beginning of your first main phase, remove all charge counters from this artifact. Add one mana of any color for each charge counter removed this way.

The engine says it looks for: `mana-sink`, `proliferate`, `charge-counters`

**P137a** — for `charge-counters` the engine would bring:
**Serum Tank** {3} — Artifact
> Whenever this artifact or another artifact enters, put a charge counter on this artifact.
> {3}, {T}, Remove a charge counter from this artifact: Draw a card.

**P137b** — for `charge-counters` the engine would bring:
**Moxite Refinery** {2} — Artifact
> {2}, {T}, Remove X counters from an artifact or creature you control: Choose one. Activate only as a sorcery.
> • Put X charge counters on target artifact.
> • Put X +1/+1 counters on target creature.

**P137c** — for `mana-sink` the engine would bring:
**Swarmborn Giant** {2}{G}{G} — Creature — Giant 6/6
> When you're dealt combat damage, sacrifice this creature.
> {4}{G}{G}: Monstrosity 2. (If this creature isn't monstrous, put two +1/+1 counters on it and it becomes monstrous.)
> As long as this creature is monstrous, it has reach.

**P137d** — for `mana-sink` the engine would bring:
**Bold Biochemist** {1}{U} — Creature — Human Scientist 1/3
> Power-up — {5}{U}: Put a +1/+1 counter on this creature and draw two cards. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

**P137e** — for `proliferate` the engine would bring:
**Skyship Plunderer** {1}{U} — Creature — Human Pirate 2/1
> Flying
> Whenever this creature deals combat damage to a player, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

**P137f** — for `proliferate` the engine would bring:
**Fuel for the Cause** {2}{U}{U} — Instant
> Counter target spell, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C138
**Madame Hydra, Reanimated** {3}{B} — Legendary Creature — Human Horror Villain 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Madame Hydra gets +1/+1 for each creature card in your graveyard.
> Whenever Madame Hydra enters or attacks, mill two cards. (Put the top two cards of your library into your graveyard.)

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`

**P138a** — for `graveyard-ability` the engine would bring:
**Pattern Buffer Preservation** {1}{B} — Sorcery
> Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.
> Beam me up {1}{B} (You may cast this card from your graveyard for {1}{B} if you also return a creature you control to its owner's hand. Then exile this spell.)

**P138b** — for `graveyard-ability` the engine would bring:
**Genju of the Fens** {B} — Enchantment — Aura
> Enchant Swamp
> {2}: Until end of turn, enchanted Swamp becomes a 2/2 black Spirit creature with "{B}: This creature gets +1/+1 until end of turn." It's still a land.
> When enchanted Swamp is put into a graveyard, you may return this card from your graveyard to your hand.

**P138c** — for `mill` the engine would bring:
**Mindwrack Demon** {2}{B}{B} — Creature — Demon 4/5
> Flying, trample
> When this creature enters, mill four cards.
> Delirium — At the beginning of your upkeep, you lose 4 life unless there are four or more card types among cards in your graveyard.

**P138d** — for `mill` the engine would bring:
**Memory Sluice** {U/B} — Sorcery
> Target player mills four cards.
> Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

**P138e** — for `graveyard` the engine would bring:
**Stinkweed Imp** {2}{B} — Creature — Imp 1/2
> Flying
> Whenever this creature deals combat damage to a creature, destroy that creature.
> Dredge 5 (If you would draw a card, you may mill five cards instead. If you do, return this card from your graveyard to your hand.)

**P138f** — for `graveyard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

---

### C139
**Thraxodemon** {1}{B} — Creature — Demon 2/2
> {3}, {T}, Sacrifice another creature or artifact: Draw a card.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P139a** — for `death-trigger` the engine would bring:
**Festering Goblin** {B} — Creature — Zombie Goblin 1/1
> When this creature dies, target creature gets -1/-1 until end of turn.

**P139b** — for `death-trigger` the engine would bring:
**Injector Crocodile** {4}{B}{B} — Creature — Phyrexian Crocodile 5/5
> When this creature dies, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

**P139c** — for `death-payoff` the engine would bring:
**Embalmed Ascendant** {1}{W}{B} — Creature — Zombie 1/2
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this creature enters, create a 2/2 black Zombie creature token.
> Max speed — Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

**P139d** — for `death-payoff` the engine would bring:
**Golgari Germination** {1}{B}{G} — Enchantment
> Whenever a nontoken creature you control dies, create a 1/1 green Saproling creature token.

**P139e** — for `tokens` the engine would bring:
**Renegade's Getaway** {2}{B} — Instant
> Target permanent gains indestructible until end of turn. Create a 1/1 colorless Servo artifact creature token. (Effects that say "destroy" don't destroy a permanent with indestructible, and if it's a creature, it can't be destroyed by damage.)

**P139f** — for `tokens` the engine would bring:
**Ambitious Aetherborn** {4}{B} — Creature — Aetherborn Artificer 4/3
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

---

### C140
**Hanabi Blast** {1}{R}{R} — Instant
> Hanabi Blast deals 2 damage to any target. Return Hanabi Blast to its owner's hand, then discard a card at random.

The engine says it looks for: `graveyard-ability`

**P140a** — for `graveyard-ability` the engine would bring:
**Pyrewild Shaman** {2}{R} — Creature — Goblin Shaman 3/1
> Bloodrush — {1}{R}, Discard this card: Target attacking creature gets +3/+1 until end of turn.
> Whenever one or more creatures you control deal combat damage to a player, if this card is in your graveyard, you may pay {3}. If you do, return this card to your hand.

**P140b** — for `graveyard-ability` the engine would bring:
**Mishra's Juggernaut** {5} — Artifact Creature — Juggernaut 5/3
> Trample
> This creature attacks each combat if able.
> Unearth {5}{R} ({5}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C141
**Fates' Reversal** {1}{B} — Sorcery
> Return up to one target creature card from your graveyard to your hand. Venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `venture`, `discard`, `mill`

**P141a** — for `discard` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P141b** — for `discard` the engine would bring:
**Soul Ransom** {2}{U}{B} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> Discard two cards: This Aura's controller sacrifices it, then draws two cards. Only your opponents may activate this ability.

**P141c** — for `venture` the engine would bring:
**Barrowin of Clan Undurr** {2}{W}{B} — Legendary Creature — Dwarf Cleric 3/3
> When Barrowin enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Whenever Barrowin attacks, return up to one creature card with mana value 3 or less from your graveyard to the battlefield if you've completed a dungeon.

**P141d** — for `venture` the engine would bring:
**Clattering Skeletons** {3}{B} — Creature — Skeleton 4/3
> When this creature dies, venture into the dungeon. (Enter the first room or advance to the next room.)

**P141e** — for `mill` the engine would bring:
**Void Extrapolator // Omit Variables** {1}{B} // {U/B} — Creature — Aetherborn Warlock // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> Threshold — This creature gets +1/+1 as long as there are seven or more cards in your graveyard. // Mill three cards. (Put the top three cards of your library into your graveyard.)

**P141f** — for `mill` the engine would bring:
**Egon, God of Death // Throne of Death** {2}{B} — Legendary Creature — God // Legendary Artifact 6/6
> Deathtouch
> At the beginning of your upkeep, exile two cards from your graveyard. If you can't, sacrifice Egon and draw a card. // At the beginning of your upkeep, mill a card.
> {2}{B}, {T}, Exile a creature card from your graveyard: Draw a card.

---

### C142
**Orcrist, Goblin-cleaver** {3} — Legendary Artifact — Equipment
> Equipped creature gets +2/+2 and has trample.
> Whenever equipped creature deals combat damage to a player, choose a creature type. Create a Treasure token for each creature you control of that type.
> Equip {3}

The engine says it looks for: `tribe-any`, `saboteur`

**P142a** — for `saboteur` the engine would bring:
**Guul Draz Specter** {2}{B}{B} — Creature — Specter 2/2
> Flying
> This creature gets +3/+3 as long as an opponent has no cards in hand.
> Whenever this creature deals combat damage to a player, that player discards a card.

**P142b** — for `saboteur` the engine would bring:
**Infesting Radroach** {2}{B} — Creature — Insect Mutant 2/2
> Flying
> This creature can't block.
> Whenever this creature deals combat damage to a player, they get that many rad counters.
> Whenever an opponent mills a nonland card, if this creature is in your graveyard, you may return it to your hand.

**P142c** — for `tribe-any` the engine would bring:
**Mushroom Watchdogs** {1}{G} — Creature — Dog 2/2
> Sacrifice a Food: Put a +1/+1 counter on this creature. It gains vigilance until end of turn. Activate only as a sorcery.

**P142d** — for `tribe-any` the engine would bring:
**Sorcerer of the Fang** {1}{B} — Creature — Human Wizard Sorcerer 1/3
> {5}{B}, {T}: This creature deals 2 damage to target opponent or planeswalker.

---

### C143
**Leave // Chance** {1}{W} // {3}{R} — Instant // Sorcery
> Return any number of target permanents you own to your hand. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Discard any number of cards, then draw that many cards.

The engine says it looks for: `discard`, `mill`, `etb`

**P143a** — for `discard` the engine would bring:
**Rubble Rouser** {2}{R} — Creature — Dwarf Sorcerer 1/4
> When this creature enters, you may discard a card. If you do, draw a card.
> {T}, Exile a card from your graveyard: Add {R}. When you do, this creature deals 1 damage to each opponent.

**P143b** — for `discard` the engine would bring:
**Hallway Heckler // Vicious Verse** {2}{R} // {B/R} — Creature — Elemental Sorcerer // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}, Discard a card: Draw a card. // Vicious Verse deals 1 damage to target opponent.

**P143c** — for `etb` the engine would bring:
**Goblin Shortcutter** {1}{R} — Creature — Goblin Scout 2/1
> When this creature enters, target creature can't block this turn.

**P143d** — for `etb` the engine would bring:
**Gallant Cavalry** {3}{W} — Creature — Human Knight 2/2
> Vigilance (Attacking doesn't cause this creature to tap.)
> When this creature enters, create a 2/2 white Knight creature token with vigilance.

**P143e** — for `mill` the engine would bring:
**Borborygmos Enraged** {4}{R}{R}{G}{G} — Legendary Creature — Cyclops 7/6
> Trample
> Whenever Borborygmos Enraged deals combat damage to a player, reveal the top three cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.
> Discard a land card: Borborygmos Enraged deals 3 damage to any target.

**P143f** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

---

### C144
**Mindlink Mech** {2}{U} — Artifact — Vehicle 4/3
> Flying
> Whenever this Vehicle becomes crewed for the first time each turn, until end of turn, this Vehicle becomes a copy of target nonlegendary creature that crewed it this turn, except it's 4/3, it's a Vehicle artifact in addition to its other types, and it has flying.
> Crew 1

The engine says it looks for: `saboteur`, `attack-trigger`

**P144a** — for `attack-trigger` the engine would bring:
**Doc Ock's Henchmen** {2}{U} — Creature — Human Villain 2/1
> Flash
> Whenever this creature attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P144b** — for `attack-trigger` the engine would bring:
**Gravity Negator** {3}{U} — Creature — Eldrazi Drone 2/3
> Devoid (This card has no color.)
> Flying
> Whenever this creature attacks, you may pay {C}. If you do, another target creature gains flying until end of turn. ({C} represents colorless mana.)

**P144c** — for `saboteur` the engine would bring:
**Empyreal Voyager** {1}{G}{U} — Creature — Vedalken Scout 2/3
> Flying, trample
> Whenever this creature deals combat damage to a player, you get that many {E} (energy counters).

**P144d** — for `saboteur` the engine would bring:
**Nightveil Specter** {U/B}{U/B}{U/B} — Creature — Specter 2/3
> Flying
> Whenever this creature deals combat damage to a player, that player exiles the top card of their library.
> You may play lands and cast spells from among cards exiled with this creature.

---

### C145
**Orthodoxy Enforcer** {3}{W} — Creature — Phyrexian Cleric 2/4
> Vigilance
> This creature gets +2/+0 as long as you control two or more artifacts.

The engine says it looks for: `artifacts`

**P145a** — for `artifacts` the engine would bring:
**Barrin's Codex** {4} — Artifact — Book
> At the beginning of your upkeep, you may put a page counter on this artifact.
> {4}, {T}, Sacrifice this artifact: Draw X cards, where X is the number of page counters on this artifact.

**P145b** — for `artifacts` the engine would bring:
**Goldvein Pick** {2} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C146
**Mastermind Plum** {2}{B} — Legendary Creature — Human Wizard 2/2
> Whenever Mastermind Plum attacks, exile up to one target card from a graveyard. If an artifact card was exiled this way, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever you cast a spell, if mana from a Treasure was spent to cast it, you draw a card and you lose 1 life.

The engine says it looks for: `artifacts`, `treasure`

**P146a** — for `treasure` the engine would bring:
**Grim Bounty** {2}{B}{B} — Sorcery
> Destroy target creature or planeswalker. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P146b** — for `treasure` the engine would bring:
**Shambling Ghast** {B} — Creature — Zombie 1/1
> When this creature dies, choose one —
> • Target creature an opponent controls gets -1/-1 until end of turn.
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P146c** — for `artifacts` the engine would bring:
**Renegade Freighter** {3} — Artifact — Vehicle 4/3
> Whenever this Vehicle attacks, it gets +1/+1 and gains trample until end of turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P146d** — for `artifacts` the engine would bring:
**Soul-Guide Lantern** {1} — Artifact
> When this artifact enters, exile target card from a graveyard.
> {T}, Sacrifice this artifact: Exile each opponent's graveyard.
> {1}, {T}, Sacrifice this artifact: Draw a card.

---

### C147
**Toph, the Blind Bandit** {2}{G} — Legendary Creature — Human Warrior Ally */3
> When Toph enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
> Toph's power is equal to the number of +1/+1 counters on lands you control.

The engine says it looks for: `counters`, `proliferate`

**P147a** — for `counters` the engine would bring:
**Rocco, Street Chef** {R}{G}{W} — Legendary Creature — Elf Druid 2/4
> At the beginning of your end step, each player exiles the top card of their library. Until your next end step, each player may play the card they exiled this way.
> Whenever a player plays a land from exile or casts a spell from exile, you put a +1/+1 counter on target creature and create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P147b** — for `counters` the engine would bring:
**Sabertooth Mauler** {3}{G} — Creature — Cat 3/3
> At the beginning of your end step, if a creature died this turn, put a +1/+1 counter on this creature and untap it.

**P147c** — for `proliferate` the engine would bring:
**Urban Daggertooth** {2}{G}{G} — Creature — Dinosaur 4/3
> Vigilance
> Enrage — Whenever this creature is dealt damage, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P147d** — for `proliferate` the engine would bring:
**Plaguemaw Beast** {3}{G}{G} — Creature — Phyrexian Beast 4/3
> {T}, Sacrifice a creature: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C148
**Razaketh, the Foulblooded** {5}{B}{B}{B} — Legendary Creature — Demon 8/8
> Flying, trample
> Pay 2 life, Sacrifice another creature: Search your library for a card, put that card into your hand, then shuffle.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P148a** — for `death-trigger` the engine would bring:
**Imperious Oligarch** {W}{B} — Creature — Human Cleric 2/1
> Vigilance
> Afterlife 1 (When this creature dies, create a 1/1 white and black Spirit creature token with flying.)

**P148b** — for `death-trigger` the engine would bring:
**Splatter Goblin** {1}{B} — Creature — Phyrexian Goblin 2/1
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

**P148c** — for `death-payoff` the engine would bring:
**Reaper of the Wilds** {2}{B}{G} — Creature — Gorgon 4/5
> Whenever another creature dies, scry 1.
> {B}: This creature gains deathtouch until end of turn.
> {1}{G}: This creature gains hexproof until end of turn.

**P148d** — for `death-payoff` the engine would bring:
**Erebos, Bleak-Hearted** {3}{B} — Legendary Enchantment Creature — God 5/6
> Indestructible
> As long as your devotion to black is less than five, Erebos isn't a creature.
> Whenever another creature you control dies, you may pay 2 life. If you do, draw a card.
> {1}{B}, Sacrifice another creature: Target creature gets -2/-1 until end of turn.

**P148e** — for `tokens` the engine would bring:
**Death-Priest of Myrkul** {2}{B}{B} — Creature — Tiefling Cleric 2/2
> Skeletons, Vampires, and Zombies you control get +1/+1.
> At the beginning of your end step, if a creature died this turn, you may pay {1}. If you do, create a 1/1 black Skeleton creature token.

**P148f** — for `tokens` the engine would bring:
**Rise of the Dread Marn** {2}{B} — Instant
> Create X 2/2 black Zombie Berserker creature tokens, where X is the number of nontoken creatures that died this turn.
> Foretell {B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

---

### C149
**Tezzeret, Cruel Machinist** {4}{U}{U} — Legendary Planeswalker — Tezzeret
> +1: Draw a card.
> 0: Until your next turn, target artifact you control becomes a 5/5 creature in addition to its other types.
> −7: Put any number of cards from your hand onto the battlefield face down. They're 5/5 artifact creatures.

The engine says it looks for: `artifacts`

**P149a** — for `artifacts` the engine would bring:
**Armillary Sphere** {2} — Artifact
> {2}, {T}, Sacrifice this artifact: Search your library for up to two basic land cards, reveal them, put them into your hand, then shuffle.

**P149b** — for `artifacts` the engine would bring:
**Goblin Firebomb** {1} — Artifact
> Flash
> {7}, {T}, Sacrifice this artifact: Destroy target permanent.

---

### C150
**Breaking of the Fellowship** {1}{R} — Sorcery
> Target creature an opponent controls deals damage equal to its power to another target creature that player controls. The Ring tempts you.

The engine says it looks for: `ring`

**P150a** — for `ring` the engine would bring:
**Ranger's Firebrand** {R} — Sorcery
> Ranger's Firebrand deals 2 damage to any target. The Ring tempts you.

**P150b** — for `ring` the engine would bring:
**There and Back Again** {3}{R}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Up to one target creature can't block for as long as you control this Saga. The Ring tempts you.
> II — Search your library for a Mountain card, put it onto the battlefield, then shuffle.
> III — Create Smaug, a legendary 6/6 red Dragon creature token with flying, haste, and "When Smaug dies, create fourteen Treasure tokens."

---

### C151
**Unwelcome Sprite** {1}{U} — Creature — Faerie Rogue 2/1
> Flying
> Whenever you cast a spell during an opponent's turn, surveil 2. (Look at the top two cards of your library. You may put any number of them into your graveyard and the rest on top of your library in any order.)

The engine says it looks for: `flash`, `graveyard-ability`

**P151a** — for `flash` the engine would bring:
**Spire Monitor** {4}{U} — Creature — Phyrexian Drake 3/3
> Flash (You may cast this spell any time you could cast an instant.)
> Flying

**P151b** — for `flash` the engine would bring:
**Living Tempest** {4}{U} — Creature — Elemental 3/3
> Flash
> Flying

**P151c** — for `graveyard-ability` the engine would bring:
**Curious Cadaver** {2}{U}{B} — Creature — Zombie Detective 3/1
> Flying
> When you sacrifice a Clue, return this card from your graveyard to your hand.

**P151d** — for `graveyard-ability` the engine would bring:
**Master of Death** {1}{U}{B} — Creature — Zombie Wizard 3/1
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> At the beginning of your upkeep, if this card is in your graveyard, you may pay 1 life. If you do, return it to your hand.

---

### C152
**Overgrown Pest** {2}{G} — Creature — Pest 2/2
> When this creature enters, look at the top five cards of your library. You may reveal a land or double-faced card from among them and put that card into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `transform`

**P152a** — for `transform` the engine would bring:
**Thaumatic Compass // Spires of Orazca** {2} — Artifact // Land
> {3}, {T}: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> At the beginning of your end step, if you control seven or more lands, transform this artifact. // (Transforms from Thaumatic Compass.)
> {T}: Add {C}.
> {T}: Untap target attacking creature an opponent controls and remove it from combat.

**P152b** — for `transform` the engine would bring:
**Converter Beast** {3}{G} — Creature — Phyrexian Beast 0/1
> When this creature enters, incubate 5. (Create an Incubator token with five +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

---

### C153
**Karador, Ghost Chieftain** {5}{W}{B}{G} — Legendary Creature — Centaur Spirit 3/4
> This spell costs {1} less to cast for each creature card in your graveyard.
> Once during each of your turns, you may cast a creature spell from your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P153a** — for `graveyard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P153b** — for `graveyard` the engine would bring:
**Appendage Amalgam** {2}{B} — Enchantment Creature — Horror 3/2
> Flash
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P153c** — for `mill` the engine would bring:
**Shadow Prophecy** {2}{B} — Instant
> Domain — Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to two of them into your hand and the rest into your graveyard. You lose 2 life.

**P153d** — for `mill` the engine would bring:
**Discerning Taste** {2}{B} — Sorcery
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain life equal to the greatest power among creature cards put into your graveyard this way.

**P153e** — for `discard` the engine would bring:
**Hemmer, Fixing What Is Broken** {W}{U} — Legendary Creature — Aenar Artificer 2/3
> During your turn, Spacecraft you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)
> Whenever Hemmer becomes tapped, draw a card, then discard a card.

**P153f** — for `discard` the engine would bring:
**Tomb Robber** {2}{B} — Creature — Human Pirate 1/1
> Menace
> {1}, Discard a card: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

---

### C154
**Sword of Hearth and Home** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has protection from green and from white.
> Whenever equipped creature deals combat damage to a player, exile up to one target creature you own, then search your library for a basic land card. Put both cards onto the battlefield under your control, then shuffle.
> Equip {2}

The engine says it looks for: `etb`

**P154a** — for `etb` the engine would bring:
**Kin-Tree Nurturer** {2}{B} — Creature — Human Druid 2/1
> Lifelink
> When this creature enters, it endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

**P154b** — for `etb` the engine would bring:
**Spitting Dilophosaurus** {2}{B} — Creature — Dinosaur 3/2
> Whenever this creature enters or attacks, put a -1/-1 counter on up to one target creature.
> Creatures your opponents control with -1/-1 counters on them can't block.

---

### C155
**Rewrite History** {2}{U} — Enchantment — Plan
> Whenever one or more creatures you control become tapped, draw a card, then discard a card and put a plan counter on this enchantment.
> When the fourth plan counter is put on this enchantment, sacrifice it. When you do, return up to two target instant and/or sorcery cards from your graveyard to your hand.

The engine says it looks for: `spells`, `tap-ability`

**P155a** — for `tap-ability` the engine would bring:
**Vedalken Anatomist** {2}{U} — Creature — Phyrexian Vedalken Wizard 1/2
> {2}{U}, {T}: Put a -1/-1 counter on target creature. You may tap or untap that creature.

**P155b** — for `tap-ability` the engine would bring:
**Gwafa Hazid, Profiteer** {1}{W}{U} — Legendary Creature — Human Rogue 2/2
> {W}{U}, {T}: Put a bribery counter on target creature you don't control. Its controller draws a card.
> Creatures with bribery counters on them can't attack or block.

**P155c** — for `spells` the engine would bring:
**Legerdemain** {2}{U}{U} — Sorcery
> Exchange control of target artifact or creature and another target permanent that shares one of those types with it. (This effect lasts indefinitely.)

**P155d** — for `spells` the engine would bring:
**Impulse** {1}{U} — Instant
> Look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

---

### C156
**Boomerang Basics** {U} — Sorcery — Lesson
> Return target nonland permanent to its owner's hand. If you controlled that permanent, draw a card.

The engine says it looks for: `etb`

**P156a** — for `etb` the engine would bring:
**Burrog Befuddler** {1}{U} — Creature — Frog Wizard 2/1
> Flash (You may cast this spell any time you could cast an instant.)
> When this creature enters, target creature an opponent controls gets -1/-0 until end of turn.

**P156b** — for `etb` the engine would bring:
**Pestermite** {2}{U} — Creature — Faerie Rogue 2/1
> Flash
> Flying
> When this creature enters, you may tap or untap target permanent.

---

### C157
**Grishnákh, Brash Instigator** {2}{R} — Legendary Creature — Goblin Soldier 1/1
> When Grishnákh enters, amass Orcs 2. When you do, until end of turn, gain control of target nonlegendary creature an opponent controls with power less than or equal to the amassed Army's power. Untap that creature. It gains haste until end of turn.

The engine says it looks for: `sac-outlet`

**P157a** — for `sac-outlet` the engine would bring:
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

**P157b** — for `sac-outlet` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C158
**Silken Strength** {1}{G} — Enchantment — Aura
> Flash
> Enchant creature or Vehicle
> When this Aura enters, untap enchanted permanent.
> Enchanted permanent gets +1/+2 and has reach.

The engine says it looks for: `tap-ability`

**P158a** — for `tap-ability` the engine would bring:
**Surly Farrier** {1}{G} — Creature — Kithkin Citizen 2/2
> {T}: Target creature you control gets +1/+1 and gains vigilance until end of turn. Activate only as a sorcery.

**P158b** — for `tap-ability` the engine would bring:
**Roon of the Hidden Realm** {2}{G}{W}{U} — Legendary Creature — Rhino Soldier 4/4
> Vigilance, trample
> {2}, {T}: Exile another target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

---

### C159
**Rousing Refrain** {3}{R}{R} — Sorcery
> Add {R} for each card in target opponent's hand. Until end of turn, you don't lose this mana as steps and phases end. Exile Rousing Refrain with three time counters on it.
> Suspend 3—{1}{R} (Rather than cast this card from your hand, you may pay {1}{R} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

The engine says it looks for: `x-spells`, `mana-sink`

**P159a** — for `mana-sink` the engine would bring:
**Leafkin Avenger** {2}{R}{G} — Creature — Elemental Druid 4/3
> {T}: Add {G} for each creature with power 4 or greater you control.
> {7}{R}: This creature deals damage equal to its power to target player or planeswalker.

**P159b** — for `mana-sink` the engine would bring:
**Boom Scholar** {1}{R}{G} — Creature — Goblin Advisor 3/3
> Exhaust abilities of other permanents you control cost {2} less to activate.
> Exhaust — {4}{R}{G}: Creatures and Vehicles you control gain trample until end of turn. Put two +1/+1 counters on this creature. (Activate each exhaust ability only once.)

**P159c** — for `x-spells` the engine would bring:
**Pedal to the Metal** {X}{R} — Instant
> Target creature gets +X/+0 and gains first strike until end of turn.

**P159d** — for `x-spells` the engine would bring:
**Cryptic Trilobite** {X}{X} — Creature — Trilobite 0/0
> This creature enters with X +1/+1 counters on it.
> Remove a +1/+1 counter from this creature: Add {C}{C}. Spend this mana only to activate abilities.
> {1}, {T}: Put a +1/+1 counter on this creature.

---

### C160
**Isu the Abominable** {3}{U}{U} — Legendary Snow Creature — Yeti 5/5
> You may look at the top card of your library any time.
> You may play snow lands and cast snow spells from the top of your library.
> Whenever another snow permanent you control enters, you may pay {G}, {W}, or {U}. If you do, put a +1/+1 counter on Isu.

The engine says it looks for: `snow`, `has:land+snow`, `has:permanent+snow`, `top-manipulation`

**P160a** — for `snow` the engine would bring:
**Graven Lore** {3}{U}{U} — Snow Instant
> Scry X, where X is the amount of {S} spent to cast this spell, then draw three cards. ({S} is mana from a snow source.)

**P160b** — for `snow` the engine would bring:
**Pilfering Hawk** {1}{U} — Snow Creature — Bird 1/2
> Flying
> {S}, {T}: Draw a card, then discard a card. ({S} can be paid with one mana from a snow source.)

(no card in the pool supplies `has:land+snow`)

**P160e** — for `top-manipulation` the engine would bring:
**Aqueous Form** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't be blocked.
> Whenever enchanted creature attacks, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P160f** — for `top-manipulation` the engine would bring:
**Djinn of the Fountain** {4}{U}{U} — Creature — Djinn 4/4
> Flying
> Whenever you cast an instant or sorcery spell, choose one —
> • This creature gets +1/+1 until end of turn.
> • Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
> • Scry 1.

---

### C161
**Pitiless Carnage** {3}{B} — Sorcery
> Sacrifice any number of permanents you control, then draw that many cards.
> Plot {1}{B}{B} (You may pay {1}{B}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `sacrifice`, `death-trigger`, `plot`

**P161a** — for `plot` the engine would bring:
**Pillage the Bog** {B}{G} — Sorcery
> Look at the top X cards of your library, where X is twice the number of lands you control. Put one of them into your hand and the rest on the bottom of your library in a random order.
> Plot {1}{B}{G} (You may pay {1}{B}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P161b** — for `plot` the engine would bring:
**Unscrupulous Contractor** {2}{B} — Creature — Human Assassin 3/2
> When this creature enters, you may sacrifice a creature. When you do, target player draws two cards and loses 2 life.
> Plot {2}{B} (You may pay {2}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P161c** — for `sacrifice` the engine would bring:
**Arnim Zola, Bio-Fanatic** {2}{B} — Legendary Artifact Creature — Scientist Villain 2/3
> {3}, {T}: Create a tapped 2/1 black Villain creature token with menace. Activate only if there are two or more creature cards in your graveyard. (It can't be blocked except by two or more creatures.)

**P161d** — for `sacrifice` the engine would bring:
**Naomi, Pillar of Order** {3}{W}{B} — Legendary Creature — Human Advisor 4/4
> Whenever Naomi enters or attacks, if you control an artifact and an enchantment, create a 2/2 white Samurai creature token with vigilance.

**P161e** — for `death-trigger` the engine would bring:
**Testament Bearer** {3}{B} — Creature — Phyrexian Warrior 4/1
> When this creature dies, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P161f** — for `death-trigger` the engine would bring:
**Skyfisher Spider** {2}{B}{G} — Creature — Spider 3/3
> Reach
> When this creature enters, you may sacrifice another creature. When you do, destroy target nonland permanent.
> When this creature dies, you may gain 1 life for each creature card in your graveyard. If you do, exile this card from your graveyard.

---

### C162
**Nev, the Practical Dean** {2}{G} — Legendary Creature — Merfolk Wizard 2/2
> Creatures you control with counters on them have trample.
> Whenever you cast your first spell with {X} in its mana cost each turn, put X +1/+1 counters on Nev.

The engine says it looks for: `x-spells`, `counters`

**P162a** — for `x-spells` the engine would bring:
**Banquet Guests** {X}{G}{W} — Creature — Halfling Citizen 0/0
> Affinity for Foods (This spell costs {1} less to cast for each Food you control.)
> Trample
> This creature enters with twice X +1/+1 counters on it.
> {2}, Sacrifice a Food: This creature gains indestructible until end of turn.

**P162b** — for `x-spells` the engine would bring:
**Ugin's Conjurant** {X} — Creature — Spirit Monk 0/0
> This creature enters with X +1/+1 counters on it.
> If damage would be dealt to this creature while it has a +1/+1 counter on it, prevent that damage and remove that many +1/+1 counters from this creature.

**P162c** — for `counters` the engine would bring:
**Give // Take** {2}{G} // {2}{U} — Sorcery // Sorcery
> Put three +1/+1 counters on target creature.
> Fuse (You may cast one or both halves of this card from your hand.) // Remove all +1/+1 counters from target creature you control. Draw that many cards.
> Fuse (You may cast one or both halves of this card from your hand.)

**P162d** — for `counters` the engine would bring:
**Glint Weaver** {5}{G}{G} — Creature — Spider 3/3
> Reach
> When this creature enters, distribute three +1/+1 counters among one, two, or three target creatures, then you gain life equal to the greatest toughness among creatures you control.

---

### C163
**Firecat Blitz** {X}{R}{R} — Sorcery
> Create X 1/1 red Elemental Cat creature tokens with haste. Exile them at the beginning of the next end step.
> Flashback—{R}{R}, Sacrifice X Mountains. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `sac-outlet`, `discard`, `mill`

**P163a** — for `discard` the engine would bring:
**Thrill of Possibility** {1}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards.

**P163b** — for `discard` the engine would bring:
**Charging Strifeknight** {2}{R} — Creature — Spirit Knight 3/3
> Haste
> {T}, Discard a card: Draw a card.

**P163c** — for `mill` the engine would bring:
**Tablet of Discovery** {2}{R} — Artifact
> When this artifact enters, mill a card. You may play that card this turn. (To mill a card, put the top card of your library into your graveyard.)
> {T}: Add {R}.
> {T}: Add {R}{R}. Spend this mana only to cast instant and sorcery spells.

**P163d** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P163e** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P163f** — for `sac-outlet` the engine would bring:
**Akul the Unrepentant** {B}{B}{R}{R} — Legendary Creature — Scorpion Dragon Rogue 5/5
> Flying, trample
> Sacrifice three other creatures: You may put a creature card from your hand onto the battlefield. Activate only as a sorcery and only once each turn.

---

### C164
**Scaled Nurturer** {1}{G} — Creature — Dragon Druid 0/2
> {T}: Add {G}. When you spend this mana to cast a Dragon creature spell, you gain 2 life.

The engine says it looks for: `has:dragon`

**P164a** — for `has:dragon` the engine would bring:
**Three Tree Mascot** {2} — Artifact Creature — Shapeshifter 2/1
> Changeling (This card is every creature type.)
> {1}: Add one mana of any color. Activate only once each turn.

**P164b** — for `has:dragon` the engine would bring:
**Herdchaser Dragon** {5}{G} — Creature — Dragon 3/3
> Flying, trample
> Megamorph {5}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
> When this creature is turned face up, put a +1/+1 counter on each other Dragon creature you control.

---

### C165
**Drowned Rusalka** {U} — Creature — Spirit 1/1
> {U}, Sacrifice a creature: Discard a card, then draw a card.

The engine says it looks for: `death-trigger`, `tokens`, `graveyard-ability`, `death-payoff`

**P165a** — for `death-payoff` the engine would bring:
**Galvanic Juggernaut** {4} — Artifact Creature — Juggernaut 5/5
> This creature attacks each combat if able.
> This creature doesn't untap during your untap step.
> Whenever another creature dies, untap this creature.

**P165b** — for `death-payoff` the engine would bring:
**Selhoff Occultist** {2}{U} — Creature — Human Rogue 2/3
> Whenever this creature or another creature dies, target player mills a card.

**P165c** — for `graveyard-ability` the engine would bring:
**Uro, Titan of Nature's Wrath** {1}{G}{U} — Legendary Creature — Elder Giant 6/6
> When Uro enters, sacrifice it unless it escaped.
> Whenever Uro enters or attacks, you gain 3 life and draw a card, then you may put a land card from your hand onto the battlefield.
> Escape—{G}{G}{U}{U}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P165d** — for `graveyard-ability` the engine would bring:
**Fervent Denial** {3}{U}{U} — Instant
> Counter target spell.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P165e** — for `tokens` the engine would bring:
**Whispering Wizard** {3}{U} — Creature — Human Wizard 3/2
> Whenever you cast a noncreature spell, create a 1/1 white Spirit creature token with flying. This ability triggers only once each turn.

**P165f** — for `tokens` the engine would bring:
**Ulamog's Dreadsire** {10} — Creature — Eldrazi 10/10
> Vigilance
> Ward—Sacrifice a permanent with mana value 1 or greater.
> {T}: Create a 10/10 colorless Eldrazi creature token.

---

### C166
**Spring-Leaf Avenger** {3}{G}{G} — Creature — Insect Ninja 6/5
> Ninjutsu {3}{G} ({3}{G}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, return target permanent card from your graveyard to your hand.

The engine says it looks for: `evasion-granting`, `fliers`

**P166a** — for `fliers` the engine would bring:
**Waveskimmer Aven** {2}{G}{W}{U} — Creature — Bird Soldier 2/4
> Flying
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

**P166b** — for `fliers` the engine would bring:
**Pilgrim's Eye** {3} — Artifact Creature — Thopter 1/1
> Flying
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P166c** — for `evasion-granting` the engine would bring:
**Prowler's Helm** {2} — Artifact — Equipment
> Equipped creature can't be blocked except by Walls.
> Equip {2}

**P166d** — for `evasion-granting` the engine would bring:
**Bladed Pinions** {2} — Artifact — Equipment
> Equipped creature has flying and first strike.
> Equip {2}

---

### C167
**Heartmender** {2}{G/W}{G/W} — Creature — Elemental 2/2
> At the beginning of your upkeep, remove a -1/-1 counter from each creature you control.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

The engine says it looks for: `minus-counters`, `sac-outlet`

**P167a** — for `sac-outlet` the engine would bring:
**Fleshtaker** {W}{B} — Creature — Human Assassin 2/2
> Whenever you sacrifice another creature, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn.

**P167b** — for `sac-outlet` the engine would bring:
**Pious Evangel // Wayward Disciple** {2}{W} — Creature — Human Cleric // Creature — Human Cleric 2/2
> Whenever this creature or another creature you control enters, you gain 1 life.
> {2}, {T}, Sacrifice another permanent: Transform this creature. // Whenever this creature or another creature you control dies, target opponent loses 1 life and you gain 1 life.

**P167c** — for `minus-counters` the engine would bring:
**Decimator Beetle** {3}{B}{G} — Creature — Insect 4/5
> When this creature enters, put a -1/-1 counter on target creature you control.
> Whenever this creature attacks, remove a -1/-1 counter from target creature you control and put a -1/-1 counter on up to one target creature defending player controls.

**P167d** — for `minus-counters` the engine would bring:
**Triumph of the Hordes** {2}{G}{G} — Sorcery
> Until end of turn, creatures you control get +1/+1 and gain trample and infect. (Creatures with infect deal damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

---

### C168
**Don Andres, the Renegade** {1}{U}{B}{R} — Legendary Creature — Vampire Pirate 4/3
> Each creature you control but don't own gets +2/+2, has menace and deathtouch, and is a Pirate in addition to its other types.
> Whenever you cast a noncreature spell you don't own, create two tapped Treasure tokens.

The engine says it looks for: `steal`, `noncreature`

**P168a** — for `noncreature` the engine would bring:
**Avacyn's Judgment** {1}{R} — Sorcery
> Madness {X}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)
> Avacyn's Judgment deals 2 damage divided as you choose among any number of targets. If this spell's madness cost was paid, it deals X damage divided as you choose among those permanents and/or players instead.

**P168b** — for `noncreature` the engine would bring:
**Furnace Reins** {2}{R} — Sorcery
> Gain control of target creature until end of turn. Untap that creature. Until end of turn, it gains haste and "Whenever this creature deals combat damage to a player or battle, create a Treasure token." (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P168c** — for `steal` the engine would bring:
**Master Thief** {2}{U}{U} — Creature — Human Rogue 2/2
> When this creature enters, gain control of target artifact for as long as you control this creature.

**P168d** — for `steal` the engine would bring:
**Eyes Everywhere** {2}{U} — Enchantment
> At the beginning of your upkeep, scry 1.
> {5}{U}: Exchange control of this enchantment and target nonland permanent. Activate only as a sorcery.

---

### C169
**Capricious Hellraiser** {3}{R}{R}{R} — Creature — Phyrexian Dragon 4/4
> This spell costs {3} less to cast if you have nine or more cards in your graveyard.
> Flying
> When this creature enters, exile three cards at random from your graveyard. Choose a noncreature, nonland card from among them and copy it. You may cast the copy without paying its mana cost.

The engine says it looks for: `graveyard`, `mill`, `discard`, `spells`

**P169a** — for `mill` the engine would bring:
**Coram, the Undertaker** {1}{B}{R}{G} — Legendary Creature — Human Warrior 0/5
> Coram gets +X/+0, where X is the greatest power among creature cards in all graveyards.
> Whenever Coram attacks, each player mills a card.
> During each of your turns, you may play a land and cast a spell from among cards in graveyards that were put there from libraries this turn.

**P169b** — for `mill` the engine would bring:
**Grub's Command** {3}{B}{R} — Kindred Sorcery — Goblin
> Choose two —
> • Create a token that's a copy of target Goblin you control.
> • Creatures target player controls get +1/+1 and gain haste until end of turn.
> • Destroy target artifact or creature.
> • Target player mills five cards, then puts each Goblin card milled this way into their hand.

**P169c** — for `spells` the engine would bring:
**Mark of Mutiny** {2}{R} — Sorcery
> Gain control of target creature until end of turn. Put a +1/+1 counter on it and untap it. That creature gains haste until end of turn. (It can attack and {T} this turn.)

**P169d** — for `spells` the engine would bring:
**Macabre Mockery** {2}{B}{R} — Instant
> Put target creature card from an opponent's graveyard onto the battlefield under your control. It gets +2/+0 and gains haste until end of turn. Sacrifice it at the beginning of the next end step.

**P169e** — for `discard` the engine would bring:
**Thunderhead Gunner** {4}{R} — Creature — Shark Pirate 4/5
> Reach
> Discard a card: Draw a card. Activate only as a sorcery and only once each turn.

**P169f** — for `discard` the engine would bring:
**Avaricious Dragon** {2}{R}{R} — Creature — Dragon 4/4
> Flying
> At the beginning of your draw step, draw an additional card.
> At the beginning of your end step, discard your hand.

---

### C170
**Unseal the Necropolis** {2}{B} — Instant
> Each player mills three cards. Then you return up to two creature cards from your graveyard to your hand. (To mill three cards, a player puts the top three cards of their library into their graveyard.)

The engine says it looks for: `graveyard`, `death-trigger`

**P170a** — for `graveyard` the engine would bring:
**Vanille, Cheerful l'Cie** {3}{G} — Legendary Creature — Human Cleric 3/2
> When Vanille enters, mill two cards, then return a permanent card from your graveyard to your hand.
> At the beginning of your first main phase, if you both own and control Vanille and a creature named Fang, Fearless l'Cie, you may pay {3}{B}{G}. If you do, exile them, then meld them into Ragnarok, Divine Deliverance.

**P170b** — for `graveyard` the engine would bring:
**Deadly Visit** {3}{B}{B} — Sorcery
> Destroy target creature.
> Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P170c** — for `death-trigger` the engine would bring:
**Fiendish Panda** {2}{W}{B} — Creature — Bear Demon 3/2
> Whenever you gain life, put a +1/+1 counter on this creature.
> When this creature dies, return another target non-Bear creature card with mana value less than or equal to this creature's power from your graveyard to the battlefield.

**P170d** — for `death-trigger` the engine would bring:
**Noxious Toad** {2}{B} — Creature — Frog 1/1
> When this creature dies, each opponent discards a card.
