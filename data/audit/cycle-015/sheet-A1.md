# Pairing audit cycle-015, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-015/A1.txt.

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

### C021
**Burrowing Razormaw** {2}{G} — Creature — Beast 4/2
> When this creature dies, mill four cards. (Put the top four cards of your library into your graveyard.)

The engine says it looks for: `sac-outlet`, `graveyard-ability`

**P021a** — for `graveyard-ability` the engine would bring:
**Jungle Creeper** {1}{B}{G} — Creature — Elemental 3/3
> {3}{B}{G}: Return this card from your graveyard to your hand.

**P021b** — for `graveyard-ability` the engine would bring:
**Genju of the Cedars** {G} — Enchantment — Aura
> Enchant Forest
> {2}: Enchanted Forest becomes a 4/4 green Spirit creature until end of turn. It's still a land.
> When enchanted Forest is put into a graveyard, you may return this card from your graveyard to your hand.

**P021c** — for `sac-outlet` the engine would bring:
**Gobbling Ooze** {4}{G} — Creature — Ooze 3/3
> {G}, Sacrifice another creature: Put a +1/+1 counter on this creature.

**P021d** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

---

### C022
**Exploration Broodship** {G} — Artifact — Spacecraft 4/4
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
> 3+ | You may play an additional land on each of your turns.
> 8+ | Flying
> Once during each of your turns, you may cast a permanent spell from your graveyard by sacrificing a land in addition to paying its other costs.

The engine says it looks for: `mill`, `discard`

**P022a** — for `discard` the engine would bring:
**Argentum Masticore** {5} — Artifact Creature — Phyrexian Masticore 5/5
> First strike, protection from multicolored
> At the beginning of your upkeep, sacrifice this creature unless you discard a card. When you discard a card this way, destroy target nonland permanent an opponent controls with mana value less than or equal to the mana value of the discarded card.

**P022b** — for `discard` the engine would bring:
**Currency Converter** {1} — Artifact
> Whenever you discard a card, you may exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {T}: Put a card exiled with this artifact into its owner's graveyard. If it's a land card, create a Treasure token. If it's a nonland card, create a 2/2 black Rogue creature token.

**P022c** — for `mill` the engine would bring:
**Tapping at the Window** {1}{G} — Sorcery
> Look at the top three cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest into your graveyard.
> Flashback {2}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P022d** — for `mill` the engine would bring:
**Wasteful Harvest** {2}{G} — Instant
> Mill five cards. You may put a permanent card from among the cards milled this way into your hand. (To mill a card, put the top card of your library into your graveyard.)

---

### C023
**Countryside Crusher** {1}{R}{R} — Creature — Giant Warrior 3/3
> At the beginning of your upkeep, reveal the top card of your library. If it's a land card, put it into your graveyard and repeat this process.
> Whenever a land card is put into your graveyard from anywhere, put a +1/+1 counter on this creature.

The engine says it looks for: `mill`, `discard`, `top-manipulation`

**P023a** — for `discard` the engine would bring:
**Grimoire of the Dead** {4} — Legendary Artifact — Book
> {1}, {T}, Discard a card: Put a study counter on Grimoire of the Dead.
> {T}, Remove three study counters from Grimoire of the Dead and sacrifice it: Put all creature cards from all graveyards onto the battlefield under your control. They're black Zombies in addition to their other colors and types.

**P023b** — for `discard` the engine would bring:
**Irreverent Gremlin** {1}{R} — Creature — Gremlin 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever another creature you control with power 2 or less enters, you may discard a card. If you do, draw a card. Do this only once each turn.

**P023c** — for `top-manipulation` the engine would bring:
**Inquisitive Puppet** {1} — Artifact Creature — Construct 0/2
> When this creature enters, scry 1.
> Exile this creature: Create a 1/1 white Human creature token.

**P023d** — for `top-manipulation` the engine would bring:
**Crystal Ball** {3} — Artifact
> {1}, {T}: Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P023e** — for `mill` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P023f** — for `mill` the engine would bring:
**Admiral Brass, Unsinkable** {2}{U}{B}{R} — Legendary Creature — Human Pirate 3/3
> When Admiral Brass enters, mill four cards.
> At the beginning of combat on your turn, you may return target Pirate creature card from your graveyard to the battlefield with a finality counter on it. It has base power and toughness 4/4. It gains haste until end of turn. (If a creature with a finality counter on it would die, exile it instead.)

---

### C024
**Grafted Identity** {2}{U}{U} — Enchantment — Aura
> As an additional cost to cast this spell, sacrifice a creature.
> Enchant creature
> You control enchanted creature.
> Enchanted creature gets +1/+1.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P024a** — for `tokens` the engine would bring:
**Ojutai's Summons** {3}{U}{U} — Sorcery
> Create a 2/2 blue Djinn Monk creature token with flying.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P024b** — for `tokens` the engine would bring:
**Flurry of Wings** {G}{W}{U} — Instant
> Create X 1/1 white Bird Soldier creature tokens with flying, where X is the number of attacking creatures.

**P024c** — for `death-payoff` the engine would bring:
**Ruthless Deathfang** {4}{U}{B} — Creature — Dragon 4/4
> Flying
> Whenever you sacrifice a creature, target opponent sacrifices a creature of their choice.

**P024d** — for `death-payoff` the engine would bring:
**Jar of Eyeballs** {3} — Artifact
> Whenever a creature you control dies, put two eyeball counters on this artifact.
> {3}, {T}, Remove all eyeball counters from this artifact: Look at the top X cards of your library, where X is the number of eyeball counters removed this way. Put one of them into your hand and the rest on the bottom of your library in any order.

**P024e** — for `death-trigger` the engine would bring:
**Myr Sire** {2} — Artifact Creature — Phyrexian Myr 1/1
> When this creature dies, create a 1/1 colorless Phyrexian Myr artifact creature token.

**P024f** — for `death-trigger` the engine would bring:
**Buzz Bots** {1}{U} — Artifact Creature — Robot Insect 1/1
> Flying, vigilance
> When this creature dies, draw a card.

---

### C025
**Growth-Chamber Guardian** {1}{G} — Creature — Elf Crab Warrior 2/2
> {2}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
> Whenever one or more +1/+1 counters are put on this creature, you may search your library for a card named Growth-Chamber Guardian, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `counter-giver`, `card:Growth-Chamber_Guardian`

**P025a** — for `counter-giver` the engine would bring:
**Kujar Seedsculptor** {1}{G} — Creature — Elf Druid 1/2
> When this creature enters, put a +1/+1 counter on target creature you control.

**P025b** — for `counter-giver` the engine would bring:
**Overwhelming Encounter** {3}{G}{G} — Sorcery
> Creatures you control gain vigilance and trample until end of turn. Roll a d20.
> 1—9 | Creatures you control get +2/+2 until end of turn.
> 10—19 | Put two +1/+1 counters on each creature you control.
> 20 | Put four +1/+1 counters on each creature you control.

(no card in the pool supplies `card:Growth-Chamber_Guardian`)

---

### C026
**Archon's Glory** {W} — Instant
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> Target creature gets +2/+2 until end of turn. If this spell was bargained, that creature also gains flying and lifelink until end of turn.

The engine says it looks for: `tokens`, `artifacts`, `enchantments`

**P026a** — for `enchantments` the engine would bring:
**Hobble** {2}{W} — Enchantment — Aura
> Enchant creature
> When this Aura enters, draw a card.
> Enchanted creature can't attack.
> Enchanted creature can't block if it's black.

**P026b** — for `enchantments` the engine would bring:
**Shardmage's Rescue** {W} — Enchantment — Aura
> Flash
> Enchant creature you control
> As long as this Aura entered this turn, enchanted creature has hexproof.
> Enchanted creature gets +1/+1.

**P026c** — for `artifacts` the engine would bring:
**Mishra's Helix** {5} — Artifact
> {X}, {T}: Tap X target lands.

**P026d** — for `artifacts` the engine would bring:
**Patchwork Automaton** {2} — Artifact Creature — Construct 1/1
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> Whenever you cast an artifact spell, put a +1/+1 counter on this creature.

**P026e** — for `tokens` the engine would bring:
**Ratonhnhaké꞉ton** {W}{U}{B} — Legendary Creature — Human Assassin 3/3
> As long as Ratonhnhaké꞉ton hasn't dealt damage yet, it has hexproof and can't be blocked.
> Whenever Ratonhnhaké꞉ton deals combat damage to a player, create a 1/1 black Assassin creature token with menace. When you do, return target Equipment card from your graveyard to the battlefield, then attach it to that token.

**P026f** — for `tokens` the engine would bring:
**Ajani Resolute** {1}{W} — Legendary Planeswalker — Ajani
> Whenever you gain life, put a loyalty counter on Ajani.
> 0: You gain 1 life.
> −4: Create a 2/2 white Cat Soldier creature token named Ajani's Pridemate with "Whenever you gain life, put a +1/+1 counter on this token."
> −10: You get an emblem with "Creatures you control get +2/+2."

---

### C027
**Derelict Attic // Widow's Walk** {2}{B} // {3}{B} — Enchantment — Room // Enchantment — Room
> When you unlock this door, you draw two cards and you lose 2 life.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever a creature you control attacks alone, it gets +1/+0 and gains deathtouch until end of turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

The engine says it looks for: `attacks-alone`

**P027a** — for `attacks-alone` the engine would bring:
**Grasping Shadows // Shadows' Lair** {3}{B} — Enchantment // Land — Cave
> Whenever a creature you control attacks alone, it gains deathtouch and lifelink until end of turn. Put a dread counter on this enchantment. Then if there are three or more dread counters on it, transform it. // (Transforms from Grasping Shadows.)
> {T}: Add {B}.
> {B}, {T}, Remove a dread counter from this land: You draw a card and you lose 1 life.

**P027b** — for `attacks-alone` the engine would bring:
**Squall, SeeD Mercenary** {2}{W}{B} — Legendary Creature — Human Knight Mercenary 3/4
> Rough Divide — Whenever a creature you control attacks alone, it gains double strike until end of turn.
> Whenever Squall deals combat damage to a player, return target permanent card with mana value 3 or less from your graveyard to the battlefield.

---

### C028
**Body Count** {2}{B} — Instant
> Spectacle {B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
> Draw a card for each creature that died under your control this turn.

The engine says it looks for: `sac-outlet`, `drain`

**P028a** — for `drain` the engine would bring:
**Caustic Bronco** {1}{B} — Creature — Snake Horse Mount 2/2
> Whenever this creature attacks, reveal the top card of your library and put it into your hand. You lose life equal to that card's mana value if this creature isn't saddled. Otherwise, each opponent loses that much life.
> Saddle 3 (Tap any number of other creatures you control with total power 3 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

**P028b** — for `drain` the engine would bring:
**Niv-Mizzet, Guildpact** {W}{U}{B}{R}{G} — Legendary Creature — Dragon Avatar 6/6
> Flying, hexproof from multicolored
> Whenever Niv-Mizzet deals combat damage to a player, it deals X damage to any target, target player draws X cards, and you gain X life, where X is the number of different color pairs among permanents you control that are exactly two colors.

**P028c** — for `sac-outlet` the engine would bring:
**Phyrexian Warhorse** {3}{B} — Creature — Phyrexian Horse 3/3
> Kicker {W} (You may pay an additional {W} as you cast this spell.)
> When this creature enters, if it was kicked, create a 1/1 white Soldier creature token.
> {1}, Sacrifice another creature: This creature gets +2/+1 until end of turn.

**P028d** — for `sac-outlet` the engine would bring:
**Fatal Grudge** {B}{R} — Sorcery
> As an additional cost to cast this spell, sacrifice a nonland permanent.
> Each opponent chooses a permanent they control that shares a card type with the sacrificed permanent and sacrifices it.
> Draw a card.

---

### C029
**Kraven the Hunter** {1}{B}{G} — Legendary Creature — Human Warrior Villain 4/3
> Trample
> Whenever a creature an opponent controls with the greatest power among creatures that player controls dies, draw a card and put a +1/+1 counter on Kraven the Hunter.

The engine says it looks for: `interaction`

**P029a** — for `interaction` the engine would bring:
**No Way Out** {2}{B} — Sorcery
> Target opponent discards two cards. You create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

**P029b** — for `interaction` the engine would bring:
**Spare Dagger** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature attacks, you may sacrifice Spare Dagger. When you do, this creature deals 1 damage to any target."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C030
**Treasure Dredger** {1}{B} — Creature — Human Rogue 2/2
> {1}, {T}, Pay 1 life: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `artifacts`

**P030a** — for `artifacts` the engine would bring:
**Vulshok Gauntlets** {2} — Artifact — Equipment
> Equipped creature gets +4/+2 and doesn't untap during its controller's untap step.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P030b** — for `artifacts` the engine would bring:
**Dreadmobile** {2}{B} — Artifact — Vehicle 3/3
> Menace
> {1}, Sacrifice another artifact or creature: Put a +1/+1 counter on this Vehicle.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C031
**Inspired Fire** {3}{R} — Instant
> This spell costs {1} less to cast for each card you've drawn this turn.
> Inspired Fire deals 4 damage to target creature.

The engine says it looks for: `extra-draw`

**P031a** — for `extra-draw` the engine would bring:
**Cranial Archive** {2} — Artifact
> {2}, Exile this artifact: Target player shuffles their graveyard into their library. Draw a card.

**P031b** — for `extra-draw` the engine would bring:
**Ripchain Razorkin** {3}{R} — Creature — Human Berserker 5/3
> Reach
> {2}{R}, Sacrifice a land: Draw a card.

---

### C032
**Elementalist's Palette** {3} — Artifact
> Whenever you cast a spell with {X} in its mana cost, put two charge counters on this artifact.
> {T}: Add one mana of any color.
> {T}: Add {C} for each charge counter on this artifact. Spend this mana only on costs that contain {X}.

The engine says it looks for: `x-spells`, `mana-sink`, `proliferate`, `charge-counters`

**P032a** — for `x-spells` the engine would bring:
**Rocco, Cabaretti Caterer** {X}{R}{G}{W} — Legendary Creature — Elf Druid 3/1
> When Rocco enters, if you cast it, you may search your library for a creature card with mana value X or less, put it onto the battlefield, then shuffle.

**P032b** — for `x-spells` the engine would bring:
**Black Sun's Zenith** {X}{B}{B} — Sorcery
> Put X -1/-1 counters on each creature. Shuffle Black Sun's Zenith into its owner's library.

**P032c** — for `charge-counters` the engine would bring:
**Shrine of Limitless Power** {3} — Artifact
> At the beginning of your upkeep and whenever you cast a black spell, put a charge counter on this artifact.
> {4}, {T}, Sacrifice this artifact: Target player discards a card for each charge counter on this artifact.

**P032d** — for `charge-counters` the engine would bring:
**Trigon of Rage** {2} — Artifact
> This artifact enters with three charge counters on it.
> {R}{R}, {T}: Put a charge counter on this artifact.
> {2}, {T}, Remove a charge counter from this artifact: Target creature gets +3/+0 until end of turn.

**P032e** — for `proliferate` the engine would bring:
**Vivisurgeon's Insight** {3}{U}{U} — Sorcery
> Draw three cards. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P032f** — for `proliferate` the engine would bring:
**Contentious Plan** {1}{U} — Sorcery
> Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Draw a card.

---

### C033
**Ulvenwald Hydra** {4}{G}{G} — Creature — Hydra */*
> Reach
> Ulvenwald Hydra's power and toughness are each equal to the number of lands you control.
> When this creature enters, you may search your library for a land card, put it onto the battlefield tapped, then shuffle.

The engine says it looks for: `landfall`

**P033a** — for `landfall` the engine would bring:
**Explore** {1}{G} — Sorcery
> You may play an additional land this turn.
> Draw a card.

**P033b** — for `landfall` the engine would bring:
**Hour of Promise** {4}{G} — Sorcery
> Search your library for up to two land cards, put them onto the battlefield tapped, then shuffle. Then if you control three or more Deserts, create two 2/2 black Zombie creature tokens.

---

### C034
**Tallyman of Nurgle** {2}{B} — Creature — Astartes Warrior 2/3
> Lifelink
> The Seven-fold Chant — At the beginning of your end step, if a creature died this turn, you draw a card and you lose 1 life. If seven or more creatures died this turn, instead you draw seven cards and you lose 7 life.

The engine says it looks for: `sac-outlet`

**P034a** — for `sac-outlet` the engine would bring:
**Reckoner's Bargain** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> You gain life equal to the sacrificed permanent's mana value. Draw two cards.

**P034b** — for `sac-outlet` the engine would bring:
**Morkrut Behemoth** {4}{B} — Creature — Zombie Giant 7/6
> As an additional cost to cast this spell, sacrifice a creature or pay {1}{B}.
> Menace (This creature can't be blocked except by two or more creatures.)

---

### C035
**Composer of Spring** {1}{G} — Creature — Satyr Bard 1/3
> Constellation — Whenever an enchantment you control enters, you may put a land card from your hand onto the battlefield tapped. If you control six or more enchantments, instead you may put a creature or land card from your hand onto the battlefield tapped.

The engine says it looks for: `enchantments`

**P035a** — for `enchantments` the engine would bring:
**Ninja Pizza** {2}{G} — Enchantment
> Foods you control have "{T}, Sacrifice this artifact: Add one mana of any color."
> At the beginning of your second main phase, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P035b** — for `enchantments` the engine would bring:
**Urban Utopia** {1}{G} — Enchantment — Aura
> Enchant land
> When this Aura enters, draw a card.
> Enchanted land has "{T}: Add one mana of any color."

---

### C036
**Faerie Mastermind** {1}{U} — Creature — Faerie Rogue 2/1
> Flash
> Flying
> Whenever an opponent draws their second card each turn, you draw a card.
> {3}{U}: Each player draws a card.

The engine says it looks for: `extra-draw`

**P036a** — for `extra-draw` the engine would bring:
**Dream Trawler** {2}{W}{W}{U}{U} — Creature — Sphinx 3/5
> Flying, lifelink
> Whenever you draw a card, this creature gets +1/+0 until end of turn.
> Whenever this creature attacks, draw a card.
> Discard a card: This creature gains hexproof until end of turn. Tap it.

**P036b** — for `extra-draw` the engine would bring:
**Bilbo Baggins, Burglar // Take a Glance** {2}{U} // {U} — Legendary Creature — Halfling Rogue // Sorcery — Adventure 2/1
> When Bilbo Baggins enters, draw a card. // Scry 2. (Then exile this card. You may cast the creature later from exile.)

---

### C037
**Taigam, Sidisi's Hand** {3}{U}{B} — Legendary Creature — Human Wizard 3/4
> Skip your draw step.
> At the beginning of your upkeep, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> {B}, {T}, Exile X cards from your graveyard: Target creature gets -X/-X until end of turn.

The engine says it looks for: `graveyard-ability`

**P037a** — for `graveyard-ability` the engine would bring:
**Deep Analysis** {3}{U} — Sorcery
> Target player draws two cards.
> Flashback—{1}{U}, Pay 3 life. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P037b** — for `graveyard-ability` the engine would bring:
**Covetous Castaway // Ghostly Castigator** {1}{U} — Creature — Human // Creature — Spirit 1/3
> When this creature dies, mill three cards. (Put the top three cards of your library into your graveyard.)
> Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> When this creature enters, you may shuffle up to three target cards from your graveyard into your library.
> If Ghostly Castigator would be put into a graveyard from anywhere, exile it instead.

---

### C038
**Kozilek's Unsealing** {2}{U} — Enchantment
> Devoid (This card has no color.)
> Whenever you cast a creature spell with mana value 4, 5, or 6, create two 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
> Whenever you cast a creature spell with mana value 7 or greater, draw three cards.

The engine says it looks for: `has:creature+mv>=7`, `has:creature+mv>=4`, `has:card+mv>=7`

**P038a** — for `has:creature+mv>=7` the engine would bring:
**Sage of the Beyond** {5}{U}{U} — Creature — Spirit Giant 5/5
> Flying
> Spells you cast from anywhere other than your hand cost {2} less to cast.
> Foretell {4}{U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

**P038b** — for `has:creature+mv>=7` the engine would bring:
**Striped Riverwinder** {6}{U} — Creature — Serpent 5/5
> Hexproof (This creature can't be the target of spells or abilities your opponents control.)
> Cycling {U} ({U}, Discard this card: Draw a card.)

**P038c** — for `has:creature+mv>=4` the engine would bring:
**Depth Charge Colossus** {9} — Artifact Creature — Dreadnought 9/9
> Prototype {4}{U}{U} — 6/6 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
> This creature doesn't untap during your untap step.
> {3}: Untap this creature.

**P038d** — for `has:creature+mv>=4` the engine would bring:
**Nightkin Ambusher** {2}{U}{B} — Creature — Mutant Warrior 4/4
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> When this creature enters, target player gets four rad counters.
> This creature can't be blocked as long as defending player has a rad counter.

**P038e** — for `has:card+mv>=7` the engine would bring:
**Scour from Existence** {7} — Instant
> Exile target permanent.

**P038f** — for `has:card+mv>=7` the engine would bring:
**Marauding Brinefang** {5}{U}{U} — Creature — Dinosaur 6/7
> Ward {3} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {3}.)
> Islandcycling {2} ({2}, Discard this card: Search your library for an Island card, reveal it, put it into your hand, then shuffle.)

---

### C039
**Nautiloid Ship** {4} — Artifact — Vehicle 5/5
> Flying
> When this Vehicle enters, exile target player's graveyard.
> Whenever this Vehicle deals combat damage to a player, you may put a creature card exiled with this Vehicle onto the battlefield under your control.
> Crew 3

The engine says it looks for: `opp-mill`

**P039a** — for `opp-mill` the engine would bring:
**Disturbing Conversion** {1}{U} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, each player mills two cards.
> Enchanted creature gets -X/-0, where X is the number of cards in its controller's graveyard.

**P039b** — for `opp-mill` the engine would bring:
**Surrounded by Orcs** {3}{U} — Sorcery
> Amass Orcs 3, then target player mills X cards, where X is the amassed Army's power. (To amass Orcs 3, put three +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

---

### C040
**Zephyr Scribe** {2}{U} — Creature — Human Monk 2/1
> {U}, {T}: Draw a card, then discard a card.
> Whenever you cast a noncreature spell, untap this creature.

The engine says it looks for: `noncreature`, `graveyard-ability`

**P040a** — for `graveyard-ability` the engine would bring:
**Constrictor Sage** {4}{U} — Creature — Snake Wizard 4/4
> When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> Renew — {2}{U}, Exile this card from your graveyard: Tap target creature an opponent controls and put a stun counter on it. Activate only as a sorcery.

**P040b** — for `graveyard-ability` the engine would bring:
**Gate Colossus** {8} — Artifact Creature — Construct 8/8
> Affinity for Gates (This spell costs {1} less to cast for each Gate you control.)
> This creature can't be blocked by creatures with power 2 or less.
> Whenever a Gate you control enters, you may put this card from your graveyard on top of your library.

**P040c** — for `noncreature` the engine would bring:
**Ring of Xathrid** {2} — Artifact — Equipment
> {2}: Regenerate equipped creature. (The next time that creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)
> At the beginning of your upkeep, put a +1/+1 counter on equipped creature if it's black.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P040d** — for `noncreature` the engine would bring:
**Sickbay** {5} — Artifact
> Whenever a creature you control enters, you gain 1 life.
> At the beginning of combat on your turn, put X +1/+1 counters on target creature you control, where X is one plus the amount of life you gained this turn.

---

### C041
**Sephiroth, Planet's Heir** {4}{U}{B} — Legendary Creature — Human Avatar Soldier 4/4
> Vigilance (Attacking doesn't cause this creature to tap.)
> When Sephiroth enters, creatures your opponents control get -2/-2 until end of turn.
> Whenever a creature an opponent controls dies, put a +1/+1 counter on Sephiroth.

The engine says it looks for: `removal`

**P041a** — for `removal` the engine would bring:
**Floodpits Drowner** {1}{U} — Creature — Merfolk 2/1
> Flash
> Vigilance
> When this creature enters, tap target creature an opponent controls and put a stun counter on it.
> {1}{U}, {T}: Shuffle this creature and target creature with a stun counter on it into their owners' libraries.

**P041b** — for `removal` the engine would bring:
**Locust Spray** {B} — Instant
> Target creature gets -1/-1 until end of turn.
> Cycling {B} ({B}, Discard this card: Draw a card.)

---

### C042
**Retched Wretch** {2}{B} — Creature — Goblin 4/2
> When this creature dies, if it had a -1/-1 counter on it, return it to the battlefield under its owner's control and it loses all abilities.

The engine says it looks for: `minus-counters`, `sac-outlet`

**P042a** — for `minus-counters` the engine would bring:
**Blight Rot** {2}{B} — Instant
> Put four -1/-1 counters on target creature.

**P042b** — for `minus-counters` the engine would bring:
**Scar** {B/R} — Instant
> Put a -1/-1 counter on target creature.

**P042c** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P042d** — for `sac-outlet` the engine would bring:
**Blood Bairn** {2}{B} — Creature — Vampire 2/2
> Sacrifice another creature: This creature gets +2/+2 until end of turn.

---

### C043
**Demonic Collusion** {3}{B}{B} — Sorcery
> Buyback—Discard two cards. (You may discard two cards in addition to any other costs as you cast this spell. If you do, put this card into your hand as it resolves.)
> Search your library for a card, put that card into your hand, then shuffle.

The engine says it looks for: `graveyard-ability`

**P043a** — for `graveyard-ability` the engine would bring:
**Recursive Recruitment** {2}{U}{B} — Sorcery
> Create two 2/2 colorless Wizard Soldier creature tokens named Cadet. If this spell was cast from a graveyard, put a +1/+1 counter on each of them for every three cards in your graveyard.
> Flashback {6}{U}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P043b** — for `graveyard-ability` the engine would bring:
**Grave-Shell Scarab** {2}{B}{G}{G} — Creature — Insect 4/4
> {1}, Sacrifice this creature: Draw a card.
> Dredge 1 (If you would draw a card, you may mill a card instead. If you do, return this card from your graveyard to your hand.)

---

### C044
**Captain Benjamin Sisko** {1}{W} — Legendary Creature — Human Officer 2/2
> At the beginning of your end step, create a 1/1 red Officer creature token for each dilemma you've faced this turn.
> {2}{W}{U}{B}{R}{G}, {T}: Exile the top five cards of your library. You may cast any number of spells with mana value less than or equal to the number of Officers you control from among those cards without paying their mana costs.

The engine says it looks for: `tribe-officer`, `modal`

**P044a** — for `modal` the engine would bring:
**Selesnya Charm** {G}{W} — Instant
> Choose one —
> • Target creature gets +2/+2 and gains trample until end of turn.
> • Exile target creature with power 5 or greater.
> • Create a 2/2 white Knight creature token with vigilance.

**P044b** — for `modal` the engine would bring:
**Crush Contraband** {3}{W} — Instant
> Choose one or both —
> • Exile target artifact.
> • Exile target enchantment.

**P044c** — for `tribe-officer` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

**P044d** — for `tribe-officer` the engine would bring:
**Irregular Cohort** {2}{W}{W} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> When this creature enters, create a 2/2 colorless Shapeshifter creature token with changeling.

---

### C045
**Mourner's Surprise** {1}{B} — Sorcery
> Return up to one target creature card from your graveyard to your hand. Create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

The engine says it looks for: `discard`, `mill`

**P045a** — for `mill` the engine would bring:
**Bitter Revelation** {3}{B} — Sorcery
> Look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard. You lose 2 life.

**P045b** — for `mill` the engine would bring:
**Mire Triton** {1}{B} — Creature — Zombie Merfolk 2/1
> Deathtouch
> When this creature enters, mill two cards and you gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

**P045c** — for `discard` the engine would bring:
**Soul Ransom** {2}{U}{B} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> Discard two cards: This Aura's controller sacrifices it, then draws two cards. Only your opponents may activate this ability.

**P045d** — for `discard` the engine would bring:
**Cabal Initiate** {1}{B} — Creature — Human Warlock 2/1
> Discard a card: This creature gains lifelink until end of turn.
> Threshold — This creature gets +1/+2 as long as there are seven or more cards in your graveyard.

---

### C046
**Ghitu Lavarunner** {R} — Creature — Human Wizard 1/2
> As long as there are two or more instant and/or sorcery cards in your graveyard, this creature gets +1/+0 and has haste. (It can attack and {T} as soon as it comes under your control.)

The engine says it looks for: `spells`

**P046a** — for `spells` the engine would bring:
**Last-Ditch Effort** {R} — Instant
> Sacrifice any number of creatures. Last-Ditch Effort deals that much damage to any target.

**P046b** — for `spells` the engine would bring:
**Ultimate Magic: Meteor** {5}{R} — Sorcery
> Ultimate Magic: Meteor deals 7 damage to each creature. If this spell was cast from exile, for each opponent, choose an artifact or land that player controls. Destroy the chosen permanents.
> Foretell {5}{R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

---

### C047
**Vadrik, Astral Archmage** {1}{U}{R} — Legendary Creature — Human Wizard 1/2
> If it's neither day nor night, it becomes day as Vadrik enters.
> Instant and sorcery spells you cast cost {X} less to cast, where X is Vadrik's power.
> Whenever day becomes night or night becomes day, put a +1/+1 counter on Vadrik.

The engine says it looks for: `spells`, `buff`, `day-night`, `has:creature+daybound`

**P047a** — for `buff` the engine would bring:
**Jet, Freedom Fighter** {2}{R/W}{R/W}{R/W} — Legendary Creature — Human Rebel Ally 3/1
> When Jet enters, he deals damage equal to the number of creatures you control to target creature an opponent controls.
> When Jet dies, put a +1/+1 counter on each of up to two target creatures.

**P047b** — for `buff` the engine would bring:
**Well-Worn Spatula** {1} — Artifact — Equipment
> When this Equipment enters, you gain 2 life.
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P047c** — for `has:creature+daybound` the engine would bring:
**Village Watch // Village Reavers** {4}{R} — Creature — Human Werewolf // Creature — Werewolf 4/3
> Haste
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Wolves and Werewolves you control have haste.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P047d** — for `has:creature+daybound` the engine would bring:
**Fearful Villager // Fearsome Werewolf** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P047e** — for `spells` the engine would bring:
**Engulf the Shore** {3}{U} — Instant
> Return to their owners' hands all creatures with toughness less than or equal to the number of Islands you control.

**P047f** — for `spells` the engine would bring:
**Sonic Assault** {1}{U}{R} — Instant
> Tap target creature. Sonic Assault deals 2 damage to that creature's controller.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

---

### C048
**Scuttlegator** {4}{G/U}{G/U} — Creature — Crab Turtle Crocodile 6/6
> Defender
> {6}{G/U}{G/U}: Adapt 3. (If this creature has no +1/+1 counters on it, put three +1/+1 counters on it.)
> As long as this creature has a +1/+1 counter on it, it can attack as though it didn't have defender.

The engine says it looks for: `counter-giver`, `buff`

**P048a** — for `buff` the engine would bring:
**Dagger of the Worthy** {2} — Artifact — Equipment
> Equipped creature gets +2/+0 and has afflict 1. (Whenever it becomes blocked, defending player loses 1 life.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P048b** — for `buff` the engine would bring:
**Slayer's Cleaver** {3} — Artifact — Equipment
> Equipped creature gets +3/+1 and must be blocked by an Eldrazi if able.
> Equip {4}

**P048c** — for `counter-giver` the engine would bring:
**Voidwing Hybrid** {U}{B} — Creature — Phyrexian Bat 2/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When you proliferate, return this card from your graveyard to your hand.

**P048d** — for `counter-giver` the engine would bring:
**Revitalizing Repast // Old-Growth Grove** {B/G} — Instant // Land
> Put a +1/+1 counter on target creature. It gains indestructible until end of turn. // This land enters tapped.
> {T}: Add {B} or {G}.

---

### C049
**Taeko, the Patient Avalanche** {3}{U} — Legendary Creature — Turtle Ninja 4/5
> Taeko enters tapped.
> Whenever another creature you control leaves the battlefield, if it didn't die, scry 1 and put a +1/+1 counter on Taeko.
> Whenever Taeko attacks, you may pay {U/B}. When you do, target attacking creature can't be blocked this turn.

The engine says it looks for: `bounce`

**P049a** — for `bounce` the engine would bring:
**Hibernation Sliver** {U}{B} — Creature — Sliver 2/2
> All Slivers have "Pay 2 life: Return this permanent to its owner's hand."

**P049b** — for `bounce` the engine would bring:
**Calamitous Tide** {4}{U}{U} — Sorcery
> Return up to two target creatures to their owners' hands. Draw two cards, then discard a card.

---

### C050
**Hero of Precinct One** {1}{W} — Creature — Human Warrior 2/2
> Whenever you cast a multicolored spell, create a 1/1 white Human creature token.

The engine says it looks for: `gold`

**P050a** — for `gold` the engine would bring:
**Butcher of the Horde** {1}{R}{W}{B} — Creature — Demon 5/4
> Flying
> Sacrifice another creature: This creature gains your choice of vigilance, lifelink, or haste until end of turn.

**P050b** — for `gold` the engine would bring:
**Skyward Spider** {W/U}{W/U} — Creature — Spider Human Hero 2/2
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> This creature has flying as long as it's modified. (Equipment, Auras you control, and counters are modifications.)

---

### C051
**Fury Sliver** {5}{R} — Creature — Sliver 3/3
> All Sliver creatures have double strike.

The engine says it looks for: `tribe-sliver`

**P051a** — for `tribe-sliver` the engine would bring:
**Cautery Sliver** {R}{W} — Creature — Sliver 2/2
> All Slivers have "{1}, Sacrifice this permanent: This permanent deals 1 damage to any target."
> All Slivers have "{1}, Sacrifice this permanent: Prevent the next 1 damage that would be dealt to target player, planeswalker, or Sliver creature this turn."

**P051b** — for `tribe-sliver` the engine would bring:
**Changeling Wayfinder** {3} — Creature — Shapeshifter 1/2
> Changeling (This card is every creature type.)
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

---

### C052
**Rogue Class** {U}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> Whenever a creature you control deals combat damage to a player, exile the top card of that player's library face down. You may look at it for as long as it remains exiled.
> {1}{U}{B}: Level 2
> Creatures you control have menace.
> {2}{U}{B}: Level 3
> You may play cards exiled with this Class, and you may spend mana as though it were mana of any color to cast those spells.

The engine says it looks for: `saboteur`

**P052a** — for `saboteur` the engine would bring:
**Azra Oddsmaker** {1}{B}{R} — Creature — Azra Warrior 3/3
> At the beginning of combat on your turn, you may discard a card. If you do, choose a creature. Whenever that creature deals combat damage to a player this turn, you draw two cards.

**P052b** — for `saboteur` the engine would bring:
**Surrakar Spellblade** {1}{U}{U} — Creature — Surrakar 2/1
> Whenever you cast an instant or sorcery spell, you may put a charge counter on this creature.
> Whenever this creature deals combat damage to a player, you may draw X cards, where X is the number of charge counters on it.

---

### C053
**Uncle Iroh** {1}{R/G}{R/G} — Legendary Creature — Human Noble Ally 4/2
> Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
> Lesson spells you cast cost {1} less to cast.

The engine says it looks for: `lessons`

**P053a** — for `lessons` the engine would bring:
**Basic Conjuration** {1}{G}{G} — Sorcery — Lesson
> Look at the top six cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. You gain 3 life.

**P053b** — for `lessons` the engine would bring:
**Start from Scratch** {2}{R} — Sorcery — Lesson
> Choose one —
> • Start from Scratch deals 1 damage to any target.
> • Destroy target artifact.

---

### C054
**Ignite the Future** {3}{R} — Sorcery
> Exile the top three cards of your library. Until the end of your next turn, you may play those cards. If this spell was cast from a graveyard, you may play cards this way without paying their mana costs.
> Flashback {7}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P054a** — for `discard` the engine would bring:
**Igneous Inspiration** {2}{R} — Sorcery
> Igneous Inspiration deals 3 damage to any target.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P054b** — for `discard` the engine would bring:
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

**P054c** — for `mill` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P054d** — for `mill` the engine would bring:
**Corpse Appraiser** {U}{B}{R} — Creature — Vampire Rogue 3/3
> When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

---

### C055
**Wake of Vultures** {3}{B} — Creature — Bird 3/1
> Flying
> {1}{B}, Sacrifice a creature: Regenerate this creature.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P055a** — for `death-payoff` the engine would bring:
**Cordial Vampire** {B}{B} — Creature — Vampire 1/1
> Whenever this creature or another creature dies, put a +1/+1 counter on each Vampire you control.

**P055b** — for `death-payoff` the engine would bring:
**Black Market** {3}{B}{B} — Enchantment
> Whenever a creature dies, put a charge counter on this enchantment.
> At the beginning of your first main phase, add {B} for each charge counter on this enchantment.

**P055c** — for `tokens` the engine would bring:
**Death Mutation** {6}{B}{G} — Sorcery
> Destroy target nonblack creature. It can't be regenerated. Create X 1/1 green Saproling creature tokens, where X is that creature's mana value.

**P055d** — for `tokens` the engine would bring:
**Keeper of the Quiet Hour** {3} — Artifact Creature — Chimera 3/2
> When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P055e** — for `death-trigger` the engine would bring:
**Carrion Thrash** {2}{B}{R}{G} — Creature — Lizard Warrior 4/4
> When this creature dies, you may pay {2}. If you do, return another target creature card from your graveyard to your hand.

**P055f** — for `death-trigger` the engine would bring:
**Bone Devourer** {3}{B} — Creature — Dragon 2/2
> Flash
> Flying
> This creature enters with a number of +1/+1 counters on it equal to the number of creatures that died this turn.
> When this creature dies, you draw X cards and you lose X life, where X is the number of +1/+1 counters on it.

---

### C056
**Obsessive Astronomer** {1}{R} — Creature — Human Wizard 2/2
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, discard up to two cards, then draw that many cards.

The engine says it looks for: `graveyard-ability`, `day-night`, `has:creature+daybound`

**P056a** — for `day-night` the engine would bring:
**Reckless Stormseeker // Storm-Charged Slasher** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 2/3
> At the beginning of combat on your turn, target creature you control gets +1/+0 and gains haste until end of turn.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // At the beginning of combat on your turn, target creature you control gets +2/+0 and gains trample and haste until end of turn.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P056b** — for `day-night` the engine would bring:
**Harvesttide Infiltrator // Harvesttide Assailant** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 3/2
> Trample
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Trample
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P056c** — for `has:creature+daybound` the engine would bring:
**Weary Prisoner // Wrathful Jailbreaker** {3}{R} — Creature — Human Werewolf // Creature — Werewolf 2/6
> Defender
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // This creature attacks each combat if able.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P056d** — for `has:creature+daybound` the engine would bring:
**Fearful Villager // Fearsome Werewolf** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P056e** — for `graveyard-ability` the engine would bring:
**Grim Repriser** {B}{R} — Creature — Zombie Bard 2/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> {B}{R}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if an opponent has been dealt noncombat damage this turn. (If a creature with a finality counter on it would die, exile it instead.)

**P056f** — for `graveyard-ability` the engine would bring:
**Tome Blast** {1}{R} — Sorcery
> Tome Blast deals 2 damage to any target.
> Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C057
**Frodo, Sauron's Bane** {W} — Legendary Creature — Halfling Citizen 1/2
> {W/B}{W/B}: If Frodo is a Citizen, it becomes a Halfling Scout with base power and toughness 2/3 and lifelink.
> {B}{B}{B}: If Frodo is a Scout, it becomes a Halfling Rogue with "Whenever this creature deals combat damage to a player, that player loses the game if the Ring has tempted you four or more times this game. Otherwise, the Ring tempts you."

The engine says it looks for: `ring`

**P057a** — for `ring` the engine would bring:
**Stalwarts of Osgiliath** {4}{W} — Creature — Human Soldier 4/3
> When this creature enters, the Ring tempts you.
> Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

**P057b** — for `ring` the engine would bring:
**Sam's Desperate Rescue** {B} — Sorcery
> Return target creature card from your graveyard to your hand. The Ring tempts you.

---

### C058
**Salvation Colossus** {6}{W}{W} — Artifact Creature — Construct 9/9
> Flying, vigilance, trample
> Whenever you attack, other creatures you control get +2/+2 and gain indestructible until end of turn.
> Unearth—Pay eight {E}. (Pay eight energy counters: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `discard`, `mill`, `energy`

**P058a** — for `energy` the engine would bring:
**Solar Transformer** {2} — Artifact
> This artifact enters tapped.
> When this artifact enters, you get {E}{E}{E} (three energy counters).
> {T}: Add {C}.
> {T}, Pay {E}: Add one mana of any color.

**P058b** — for `energy` the engine would bring:
**Sphinx of the Revelation** {3}{W}{U} — Artifact Creature — Sphinx 4/5
> Flying, lifelink
> Whenever you gain life, you get that many {E} (energy counters).
> {W}{U}{U}, {T}, Pay X {E}: Draw X cards.

**P058c** — for `discard` the engine would bring:
**Stern Constable** {W} — Creature — Human Soldier 1/1
> {T}, Discard a card: Tap target creature.

**P058d** — for `discard` the engine would bring:
**Blood Servitor** {3} — Artifact Creature — Construct 2/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P058e** — for `mill` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P058f** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

---

### C059
**Sif's Spearmaster** {2}{R} — Creature — God Warrior Hero 1/4
> {T}: This creature deals damage equal to its power to target opponent.

The engine says it looks for: `buff`

**P059a** — for `buff` the engine would bring:
**Inner-Flame Acolyte** {1}{R}{R} — Creature — Elemental Shaman 2/2
> When this creature enters, target creature gets +2/+0 and gains haste until end of turn.
> Evoke {R} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

**P059b** — for `buff` the engine would bring:
**Scorchwalker** {3}{R} — Creature — Elemental 5/1
> Bloodrush — {1}{R}{R}, Discard this card: Target attacking creature gets +5/+1 until end of turn.

---

### C060
**Raging Battle Mouse** {1}{R} — Creature — Mouse 2/1
> The second spell you cast each turn costs {1} less to cast.
> Celebration — At the beginning of combat on your turn, if two or more nonland permanents entered the battlefield under your control this turn, target creature you control gets +1/+1 until end of turn.

The engine says it looks for: `spells`, `second-spell`, `tokens`

**P060a** — for `spells` the engine would bring:
**Transporter Malfunction** {1}{R} — Sorcery
> Transporter Malfunction deals 3 damage to any target.
> Beam me up {3}{R}{R}{R} (You may cast this card from your graveyard for {3}{R}{R}{R} if you also return a creature you control to its owner's hand. Then exile this spell.)

**P060b** — for `spells` the engine would bring:
**Mishra's Command** {X}{R} — Sorcery
> Choose two —
> • Choose target player. They may discard up to X cards. Then they draw a card for each card discarded this way.
> • This spell deals X damage to target creature.
> • This spell deals X damage to target planeswalker.
> • Target creature gets +X/+0 and gains haste until end of turn.

**P060c** — for `second-spell` the engine would bring:
**Rabid Gnaw** {1}{R} — Instant
> Target creature you control gets +1/+0 until end of turn. Then it deals damage equal to its power to target creature you don't control.

**P060d** — for `second-spell` the engine would bring:
**Magma Jet** {1}{R} — Instant
> Magma Jet deals 2 damage to any target. Scry 2.

**P060e** — for `tokens` the engine would bring:
**Zektar Shrine Expedition** {1}{R} — Enchantment
> Landfall — Whenever a land you control enters, you may put a quest counter on this enchantment.
> Remove three quest counters from this enchantment and sacrifice it: Create a 7/1 red Elemental creature token with trample and haste. Exile it at the beginning of the next end step.

**P060f** — for `tokens` the engine would bring:
**Desolation Twin** {10} — Creature — Eldrazi 10/10
> When you cast this spell, create a 10/10 colorless Eldrazi creature token.

---

### C061
**Rammas Echor, Ancient Shield** {3}{W} — Legendary Artifact
> Whenever you cast your second spell each turn, draw a card, then create a 0/3 white Wall creature token with defender.
> At the beginning of combat on your turn, creatures you control with defender gain exalted until end of turn. (Whenever a creature you control attacks alone, it gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

The engine says it looks for: `second-spell`, `defender`

**P061a** — for `defender` the engine would bring:
**Plumeveil** {W/U}{W/U}{W/U} — Creature — Elemental 4/4
> Flash
> Defender, flying

**P061b** — for `defender` the engine would bring:
**Benevolent Ancestor** {2}{W} — Creature — Spirit 0/4
> Defender (This creature can't attack.)
> {T}: Prevent the next 1 damage that would be dealt to any target this turn.

**P061c** — for `second-spell` the engine would bring:
**Piercing Light** {W} — Instant
> Piercing Light deals 2 damage to target attacking or blocking creature. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P061d** — for `second-spell` the engine would bring:
**Loran's Escape** {W} — Instant
> Target artifact or creature gains hexproof and indestructible until end of turn. Scry 1.

---

### C062
**Cryptid Inspector** {2}{G} — Creature — Elf Warrior 2/3
> Vigilance
> Whenever a face-down permanent you control enters and whenever this creature or another permanent you control is turned face up, put a +1/+1 counter on this creature.

The engine says it looks for: `morph`

**P062a** — for `morph` the engine would bring:
**Root Elemental** {4}{G}{G} — Creature — Elemental 6/5
> Morph {5}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, you may put a creature card from your hand onto the battlefield.

**P062b** — for `morph` the engine would bring:
**Experiment Twelve** {3}{G} — Creature — Elf Lizard Warrior 4/4
> Trample
> Whenever this creature or another creature you control is turned face up, put +1/+1 counters on that creature equal to its power.
> Disguise {4}{G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

---

### C063
**From Beyond** {3}{G} — Enchantment
> Devoid (This card has no color.)
> At the beginning of your upkeep, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."
> {1}{G}, Sacrifice this enchantment: Search your library for an Eldrazi card, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `tribe-eldrazi`

**P063a** — for `tribe-eldrazi` the engine would bring:
**Path of Annihilation** {3}{G} — Enchantment
> Devoid (This card has no color.)
> When this enchantment enters, create two 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
> Eldrazi you control have "{T}: Add one mana of any color."
> Whenever you cast a creature spell with mana value 7 or greater, you gain 4 life.

**P063b** — for `tribe-eldrazi` the engine would bring:
**Pathrazer of Ulamog** {11} — Creature — Eldrazi 9/9
> Annihilator 3 (Whenever this creature attacks, defending player sacrifices three permanents of their choice.)
> This creature can't be blocked except by three or more creatures.

---

### C064
**Voyager Staff** {1} — Artifact
> {2}, Sacrifice this artifact: Exile target creature. Return the exiled card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `etb`

**P064a** — for `etb` the engine would bring:
**Skyfisher Spider** {2}{B}{G} — Creature — Spider 3/3
> Reach
> When this creature enters, you may sacrifice another creature. When you do, destroy target nonland permanent.
> When this creature dies, you may gain 1 life for each creature card in your graveyard. If you do, exile this card from your graveyard.

**P064b** — for `etb` the engine would bring:
**Venomous Hierophant** {3}{B} — Creature — Gorgon Cleric 3/3
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)

---

### C065
**Grim Affliction** {2}{B} — Instant
> Put a -1/-1 counter on target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `minus-counters`, `counters`

**P065a** — for `minus-counters` the engine would bring:
**Persist** {1}{B} — Sorcery
> Return target nonlegendary creature card from your graveyard to the battlefield with a -1/-1 counter on it.

**P065b** — for `minus-counters` the engine would bring:
**Heirloom Auntie** {2}{B} — Creature — Goblin Warlock 4/4
> This creature enters with two -1/-1 counters on it.
> Whenever another creature you control dies, surveil 1, then remove a -1/-1 counter from this creature. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

**P065c** — for `counters` the engine would bring:
**Ob Nixilis, Unshackled** {4}{B}{B} — Legendary Creature — Demon 4/4
> Flying, trample
> Whenever an opponent searches their library, that player sacrifices a creature of their choice and loses 10 life.
> Whenever another creature dies, put a +1/+1 counter on Ob Nixilis.

**P065d** — for `counters` the engine would bring:
**Arcbound Bruiser** {5} — Artifact Creature — Golem 0/0
> Modular 3 (This creature enters with three +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

---

### C066
**Ukkima, Stalking Shadow** {1}{U}{B} — Legendary Creature — Whale Wolf 2/2
> Partner with Cazur, Ruthless Stalker (When this creature enters, target player may put Cazur into their hand from their library, then shuffle.)
> Ukkima can't be blocked.
> When Ukkima leaves the battlefield, it deals X damage to target player and you gain X life, where X is its power.

The engine says it looks for: `sac-outlet`, `card:Cazur,_Ruthless_Stalker`, `buff`

**P066a** — for `buff` the engine would bring:
**Nim Deathmantle** {2} — Artifact — Equipment
> Equipped creature gets +2/+2, has intimidate, and is a black Zombie. (A creature with intimidate can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Whenever a nontoken creature is put into your graveyard from the battlefield, you may pay {4}. If you do, return that card to the battlefield and attach this Equipment to it.
> Equip {4}

**P066b** — for `buff` the engine would bring:
**Diregraf Captain** {1}{U}{B} — Creature — Zombie Soldier 2/2
> Deathtouch
> Other Zombie creatures you control get +1/+1.
> Whenever another Zombie you control dies, target opponent loses 1 life.

**P066c** — for `card:Cazur,_Ruthless_Stalker` the engine would bring:
**Cazur, Ruthless Stalker** {3}{G} — Legendary Creature — Human Warrior 3/3
> Partner with Ukkima, Stalking Shadow (When this creature enters, target player may put Ukkima into their hand from their library, then shuffle.)
> Whenever a creature you control deals combat damage to a player, put a +1/+1 counter on that creature.

**P066e** — for `sac-outlet` the engine would bring:
**Dai Li Censor** {1}{B} — Creature — Human Soldier Advisor 2/1
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P066f** — for `sac-outlet` the engine would bring:
**Eviscerator's Insight** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Draw two cards.
> Flashback {4}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

---

### C067
**Canonized in Blood** {1}{B} — Enchantment
> At the beginning of your end step, if you descended this turn, put a +1/+1 counter on target creature you control. (You descended if a permanent card was put into your graveyard from anywhere.)
> {5}{B}{B}, Sacrifice this enchantment: Create a 4/3 white and black Vampire Demon creature token with flying.

The engine says it looks for: `graveyard`, `mill`

**P067a** — for `graveyard` the engine would bring:
**Grave-Shell Scarab** {2}{B}{G}{G} — Creature — Insect 4/4
> {1}, Sacrifice this creature: Draw a card.
> Dredge 1 (If you would draw a card, you may mill a card instead. If you do, return this card from your graveyard to your hand.)

**P067b** — for `graveyard` the engine would bring:
**Deadbridge Chant** {4}{B}{G} — Enchantment
> When this enchantment enters, mill ten cards.
> At the beginning of your upkeep, choose a card at random in your graveyard. If it's a creature card, put it onto the battlefield. Otherwise, put it into your hand.

**P067c** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P067d** — for `mill` the engine would bring:
**Dread Summons** {X}{B}{B} — Sorcery
> Each player mills X cards. For each creature card put into a graveyard this way, you create a tapped 2/2 black Zombie creature token. (To mill a card, a player puts the top card of their library into their graveyard.)

---

### C068
**Scorched Rusalka** {R} — Creature — Spirit 1/1
> {R}, Sacrifice a creature: This creature deals 1 damage to target player or planeswalker.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P068a** — for `tokens` the engine would bring:
**Electroduplicate** {2}{R} — Sorcery
> Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
> Flashback {2}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P068b** — for `tokens` the engine would bring:
**Mardu Monument** {2} — Artifact
> When this artifact enters, search your library for a basic Mountain, Plains, or Swamp card, reveal it, put it into your hand, then shuffle.
> {2}{R}{W}{B}, {T}, Sacrifice this artifact: Create three 1/1 red Warrior creature tokens. They gain menace and haste until end of turn. Activate only as a sorcery. (A creature with menace can't be blocked except by two or more creatures.)

**P068c** — for `death-payoff` the engine would bring:
**Sarcophagus, Ship of the Dead** {2}{R} — Legendary Artifact — Spacecraft 4/4
> Other creatures you control get +1/+0.
> Whenever a creature dies, if Sarcophagus isn't a creature, put a charge counter on it.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
> 10+ | Flying

**P068d** — for `death-payoff` the engine would bring:
**Forge Boss** {2}{B}{R} — Creature — Human Warrior 3/4
> Whenever you sacrifice one or more other creatures, this creature deals 2 damage to each opponent. This ability triggers only once each turn.

**P068e** — for `death-trigger` the engine would bring:
**Jet, Freedom Fighter** {2}{R/W}{R/W}{R/W} — Legendary Creature — Human Rebel Ally 3/1
> When Jet enters, he deals damage equal to the number of creatures you control to target creature an opponent controls.
> When Jet dies, put a +1/+1 counter on each of up to two target creatures.

**P068f** — for `death-trigger` the engine would bring:
**Pyretic Prankster // Glistening Goremonger** {1}{R} — Creature — Devil // Creature — Phyrexian Devil 2/1
> {3}{B/P}: Transform this creature. Activate only as a sorcery. ({B/P} can be paid with either {B} or 2 life.) // When this creature dies, each opponent sacrifices an artifact or creature of their choice.

---

### C069
**Wedding Security** {3}{B}{B} — Creature — Vampire Soldier 4/4
> Whenever this creature attacks, you may sacrifice a Blood token. If you do, put a +1/+1 counter on this creature and draw a card.

The engine says it looks for: `blood`

**P069a** — for `blood` the engine would bring:
**Pointed Discussion** {2}{B} — Sorcery
> You draw two cards, lose 2 life, then create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P069b** — for `blood` the engine would bring:
**Grisly Ritual** {5}{B} — Sorcery
> Destroy target creature or planeswalker. Create two Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

---

### C070
**Quicksand Whirlpool** {5}{W} — Instant
> This spell costs {3} less to cast if it targets a tapped creature.
> Exile target creature.

The engine says it looks for: `tapper`

**P070a** — for `tapper` the engine would bring:
**Vizier of the True** {3}{W} — Creature — Human Cleric 3/2
> You may exert this creature as it attacks. (It won't untap during your next untap step.)
> Whenever you exert a creature, tap target creature an opponent controls.

**P070b** — for `tapper` the engine would bring:
**Three Bowls of Porridge** {2} — Artifact — Food
> {2}, {T}: Choose one that hasn't been chosen —
> • This artifact deals 2 damage to target creature.
> • Tap target creature.
> • Sacrifice this artifact. You gain 3 life.
