# Pairing audit cycle-016b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-016b/A1.txt.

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
- `empty-hand`: Wants your hand empty or nearly so: hellbent, "no cards in hand" (computed from the words). Like with like.
- `artifact-tokens`: Cards that make artifact tokens (for cards that count or reward artifact tokens, not artifacts in general).
- `lands-in-graveyard`: Ways to put your own lands into the graveyard (for cards that count, return or reward land cards there).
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
**Ninja of the New Moon** {3}{B}{B} — Creature — Spirit Ninja 6/3
> Ninjutsu {3}{B} ({3}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)

The engine says it looks for: `fliers`

**P001a** — for `fliers` the engine would bring:
**Demonic Taskmaster** {2}{B} — Creature — Demon 4/3
> Flying
> At the beginning of your upkeep, sacrifice a creature other than this creature.

**P001b** — for `fliers` the engine would bring:
**Cloud of Darkness** {2}{B}{G}{G} — Legendary Creature — Avatar 3/3
> Flying
> Particle Beam — When Cloud of Darkness enters, target creature an opponent controls gets -X/-X until end of turn, where X is the number of permanent cards in your graveyard.

---

### C002
**Skyhunter Cub** {2}{W} — Creature — Cat Knight 2/2
> As long as this creature is equipped, it gets +1/+1 and has flying.

The engine says it looks for: `equipment`

**P002a** — for `equipment` the engine would bring:
**Conductive Machete** {4} — Artifact — Equipment
> When this Equipment enters, manifest dread, then attach this Equipment to that creature. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
> Equipped creature gets +2/+1.
> Equip {4}

**P002b** — for `equipment` the engine would bring:
**Bloodforged Battle-Axe** {1} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Whenever equipped creature deals combat damage to a player, create a token that's a copy of this Equipment.
> Equip {2}

---

### C003
**Tangletrove Kelp** {5}{U}{U} — Artifact Creature — Clue Plant 6/6
> Ward {2}
> At the beginning of each combat, other Clues you control become 6/6 Plant creatures in addition to their other types until end of turn.
> {2}, Sacrifice this creature: Draw a card.

The engine says it looks for: `clues`

**P003a** — for `clues` the engine would bring:
**Forecasting Fortune Teller** {1}{U} — Creature — Human Advisor Ally 1/3
> When this creature enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P003b** — for `clues` the engine would bring:
**Inquisitor Eisenhorn** {2}{U}{B} — Legendary Creature — Human Inquisitor 2/3
> You may reveal the first card you draw each turn as you draw it. Whenever you reveal an instant or sorcery card this way, create Cherubael, a legendary 4/4 black Demon creature token with flying.
> Whenever Inquisitor Eisenhorn deals combat damage to a player, investigate that many times. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C004
**Yuffie, Materia Hunter** {2}{R} — Legendary Creature — Human Ninja 3/3
> Ninjutsu {1}{R} ({1}{R}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> When Yuffie enters, gain control of target noncreature artifact for as long as you control Yuffie. Then you may attach an Equipment you control to Yuffie.

The engine says it looks for: `fliers`, `equipment`

**P004a** — for `fliers` the engine would bring:
**Glorybringer** {3}{R}{R} — Creature — Dragon 4/4
> Flying, haste
> You may exert this creature as it attacks. When you do, it deals 4 damage to target non-Dragon creature an opponent controls. (An exerted creature won't untap during your next untap step.)

**P004b** — for `fliers` the engine would bring:
**Kulrath Knight** {3}{B/R}{B/R} — Creature — Elemental Knight 3/3
> Flying
> Wither (This deals damage to creatures in the form of -1/-1 counters.)
> Creatures your opponents control with counters on them can't attack or block.

**P004c** — for `equipment` the engine would bring:
**Conformer Shuriken** {2} — Legendary Artifact — Equipment
> Equipped creature has "Whenever this creature attacks, tap target creature defending player controls. If that creature has greater power than this creature, put a number of +1/+1 counters on this creature equal to the difference."
> Equip {2}

**P004d** — for `equipment` the engine would bring:
**Deathrender** {4} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Whenever equipped creature dies, you may put a creature card from your hand onto the battlefield and attach this Equipment to it.
> Equip {2}

---

### C005
**Tlincalli Hunter // Retrieve Prey** {5}{G}{G} // {1}{G} — Creature — Scorpion Scout // Sorcery — Adventure 7/7
> Trample
> Once each turn, you may pay {0} rather than pay the mana cost for a creature spell you cast from exile. // Exile target creature card from your graveyard. Until the end of your next turn, you may cast that card. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `graveyard`, `cast-from-exile`, `mill`

**P005a** — for `cast-from-exile` the engine would bring:
**Annie Flash, the Veteran** {3}{R}{G}{W} — Legendary Creature — Human Rogue 4/5
> Flash
> When Annie Flash enters, if you cast it, return target permanent card with mana value 3 or less from your graveyard to the battlefield tapped.
> Whenever Annie Flash becomes tapped, exile the top two cards of your library. You may play those cards this turn.

**P005b** — for `cast-from-exile` the engine would bring:
**Tumbleweed Rising** {1}{G} — Sorcery
> Create an X/X green Elemental creature token, where X is the greatest power among creatures you control.
> Plot {2}{G} (You may pay {2}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P005c** — for `mill` the engine would bring:
**First Contact** {1}{G} — Instant
> Mill four cards. You may put a permanent card from among them into your hand. If this spell is the first spell you've cast this game, you gain 2 life. (To mill four cards, put the top four cards of your library into your graveyard.)

**P005d** — for `mill` the engine would bring:
**Leaves from the Vine** {1}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Mill three cards, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> II — Put a +1/+1 counter on each of up to two target creatures you control.
> III — Draw a card if there's a creature or Lesson card in your graveyard.

**P005e** — for `graveyard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P005f** — for `graveyard` the engine would bring:
**Seed of Hope** {G} — Instant
> Mill two cards. You may put a permanent card from among the milled cards into your hand. You gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

---

### C006
**Artisan of Forms** {1}{U} — Creature — Human Wizard 1/1
> Heroic — Whenever you cast a spell that targets this creature, you may have this creature become a copy of target creature, except it has this ability.

The engine says it looks for: `heroic`

**P006a** — for `heroic` the engine would bring:
**Dance of the Skywise** {1}{U} — Instant
> Until end of turn, target creature you control becomes a blue Dragon Illusion with base power and toughness 4/4, loses all abilities, and gains flying.

**P006b** — for `heroic` the engine would bring:
**Cackling Counterpart** {1}{U}{U} — Instant
> Create a token that's a copy of target creature you control.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C007
**Glorfindel, Dauntless Rescuer** {2}{G} — Legendary Creature — Elf Noble 3/2
> Whenever you scry, choose one and Glorfindel gets +1/+1 until end of turn.
> • Glorfindel must be blocked this turn if able.
> • Glorfindel can't be blocked by more than one creature each combat this turn.

The engine says it looks for: `scry`

**P007a** — for `scry` the engine would bring:
**Mana Geode** {3} — Artifact
> When this artifact enters, scry 1.
> {T}: Add one mana of any color.

**P007b** — for `scry` the engine would bring:
**Crystal Ball** {3} — Artifact
> {1}, {T}: Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C008
**Swashbuckler Extraordinaire** {2}{R} — Creature — Dragon Rogue Warrior 2/2
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever you attack, you may sacrifice one or more Treasures. When you do, up to that many target creatures gain double strike until end of turn.

The engine says it looks for: `treasure`

**P008a** — for `treasure` the engine would bring:
**Piggy Bank** {1}{R} — Artifact Creature — Boar Toy 3/2
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P008b** — for `treasure` the engine would bring:
**Goblin Glasswright // Craft with Pride** {1}{R} // {R} — Creature — Goblin Sorcerer // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C009
**Desperate Ravings** {1}{R} — Instant
> Draw two cards, then discard a card at random.
> Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P009a** — for `graveyard-ability` the engine would bring:
**Lunar Hatchling** {4}{G}{U} — Creature — Alien Beast 6/6
> Flying, trample
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)
> Escape—{4}{G}{U}, Exile a land you control, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P009b** — for `graveyard-ability` the engine would bring:
**Forbidden Alchemy** {2}{U} — Instant
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P009c** — for `discard` the engine would bring:
**Tainted Indulgence** {U}{B} — Instant
> Draw two cards. Then discard a card unless there are five or more mana values among cards in your graveyard.

**P009d** — for `discard` the engine would bring:
**Elaborate Firecannon** {2} — Artifact
> This artifact doesn't untap during your untap step.
> {4}, {T}: This artifact deals 2 damage to any target.
> At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

**P009e** — for `mill` the engine would bring:
**Inverted Iceberg // Iceberg Titan** {1}{U} — Artifact // Artifact Creature — Golem
> When this artifact enters, mill a card, then draw a card. (To mill a card, put the top card of your library into your graveyard.)
> Craft with artifact {4}{U}{U} ({4}{U}{U}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Whenever this creature attacks, you may tap or untap target artifact or creature.

**P009f** — for `mill` the engine would bring:
**Compelling Argument** {1}{U} — Sorcery
> Target player mills five cards.
> Cycling {U} ({U}, Discard this card: Draw a card.)

---

### C010
**Vampire Socialite** {B}{R} — Creature — Vampire Noble 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, if an opponent lost life this turn, put a +1/+1 counter on each other Vampire you control.
> As long as an opponent lost life this turn, each other Vampire you control enters with an additional +1/+1 counter on it.

The engine says it looks for: `tribe-vampire`, `drain`

**P010a** — for `drain` the engine would bring:
**Tenured Inkcaster** {4}{B} — Creature — Vampire Warlock 2/2
> When this creature enters, put a +1/+1 counter on target creature.
> Whenever a creature you control with a +1/+1 counter on it attacks, each opponent loses 1 life and you gain 1 life.

**P010b** — for `drain` the engine would bring:
**Rotwidow Pack** {2}{B}{G} — Creature — Spider 2/4
> Reach
> {3}{B}{G}, Exile a creature card from your graveyard: Create a 1/2 green Spider creature token with reach, then each opponent loses 1 life for each Spider you control.

**P010c** — for `tribe-vampire` the engine would bring:
**Bat Whisperer** {3}{B} — Creature — Vampire 4/2
> When this creature enters, if an opponent lost life this turn, create a 1/1 black Bat creature token with flying.

**P010d** — for `tribe-vampire` the engine would bring:
**Bloodmad Vampire** {2}{R} — Creature — Vampire Berserker 4/1
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
> Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

---

### C011
**Tireless Hauler // Dire-Strain Brawler** {4}{G} — Creature — Human Werewolf // Creature — Werewolf 4/5
> Vigilance
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Vigilance
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `day-night`

**P011a** — for `day-night` the engine would bring:
**Child of the Pack // Savage Packmate** {2}{R}{G} — Creature — Human Werewolf // Creature — Werewolf 2/5
> {2}{R}{G}: Create a 2/2 green Wolf creature token.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Trample
> Other creatures you control get +1/+0.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P011b** — for `day-night` the engine would bring:
**Oakshade Stalker // Moonlit Ambusher** {2}{G} — Creature — Human Ranger Werewolf // Creature — Werewolf 3/3
> You may cast this spell as though it had flash if you pay {2} more to cast it.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C012
**Reiterating Bolt** {1}{R} — Sorcery
> Replicate—Pay {E}{E}{E}. (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
> Reiterating Bolt deals 3 damage to target creature or planeswalker.

The engine says it looks for: `energy`

**P012a** — for `energy` the engine would bring:
**Thriving Skyclaw** {2}{R}{R} — Creature — Cat Dragon 3/2
> Flying
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Whenever this creature attacks, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on it.

**P012b** — for `energy` the engine would bring:
**T-45 Power Armor** {2} — Artifact — Equipment
> When this Equipment enters, you get {E}{E} (two energy counters).
> Equipped creature gets +3/+3 and doesn't untap during its controller's untap step.
> At the beginning of your upkeep, you may pay {E}. If you do, untap equipped creature, then put your choice of a menace, trample, or lifelink counter on it.
> Equip {3}

---

### C013
**Greed's Gambit** {3}{B} — Enchantment
> When this enchantment enters, you draw three cards, gain 6 life, and create three 2/1 black Bat creature tokens with flying.
> At the beginning of your end step, you discard a card, lose 2 life, and sacrifice a creature.
> When this enchantment leaves the battlefield, you discard three cards, lose 6 life, and sacrifice three creatures.

The engine says it looks for: `tokens`, `death-trigger`

**P013a** — for `tokens` the engine would bring:
**Staff of Titania** {2} — Artifact — Equipment
> Equipped creature gets +X/+X, where X is the number of Forests you control.
> Whenever equipped creature attacks, create a 1/1 green Forest Dryad land creature token. (It's affected by summoning sickness.)
> Equip {3}

**P013b** — for `tokens` the engine would bring:
**Ruthless Radrat** {1}{B}{B} — Creature — Rat Mutant 2/2
> Squad—Exile four cards from your graveyard. (As an additional cost to cast this spell, you may pay its squad cost any number of times. When this creature enters, create that many tokens that are copies of it.)
> Menace (This creature can't be blocked except by two or more creatures.)

**P013c** — for `death-trigger` the engine would bring:
**Doomed Dissenter** {1}{B} — Creature — Human 1/1
> When this creature dies, create a 2/2 black Zombie creature token.

**P013d** — for `death-trigger` the engine would bring:
**Stinging Hivemaster** {2}{B} — Creature — Phyrexian Warlock 3/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

---

### C014
**Whispersilk Cloak** {3} — Artifact — Equipment
> Equipped creature can't be blocked and has shroud. (It can't be the target of spells or abilities.)
> Equip {2}

The engine says it looks for: `saboteur`

**P014a** — for `saboteur` the engine would bring:
**Incinerator of the Guilty** {4}{R}{R} — Creature — Dragon 6/6
> Flying, trample
> Whenever this creature deals combat damage to a player, you may collect evidence X. When you do, this creature deals X damage to each creature and planeswalker that player controls. (To collect evidence X, exile cards with total mana value X or greater from your graveyard.)

**P014b** — for `saboteur` the engine would bring:
**Scream Puff** {4}{B} — Creature — Horror 4/5
> Deathtouch
> Whenever this creature deals combat damage to a player, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C015
**Fiery Conclusion** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Fiery Conclusion deals 5 damage to target creature.

The engine says it looks for: `tokens`, `death-trigger`, `death-payoff`

**P015a** — for `death-payoff` the engine would bring:
**Thraximundar** {4}{U}{B}{R} — Legendary Creature — Zombie Assassin 6/6
> Haste
> Whenever Thraximundar attacks, defending player sacrifices a creature of their choice.
> Whenever a player sacrifices a creature, you may put a +1/+1 counter on Thraximundar.

**P015b** — for `death-payoff` the engine would bring:
**Juri, Master of the Revue** {B}{R} — Legendary Creature — Human Shaman 1/1
> Whenever you sacrifice a permanent, put a +1/+1 counter on Juri.
> When Juri dies, it deals damage equal to its power to any target.

**P015c** — for `tokens` the engine would bring:
**Mogg War Marshal** {1}{R} — Creature — Goblin Warrior 1/1
> Echo {1}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> When this creature enters or dies, create a 1/1 red Goblin creature token.

**P015d** — for `tokens` the engine would bring:
**Visionary's Dance** {5}{U}{R} — Sorcery
> Create two 3/3 blue and red Elemental creature tokens with flying.
> {2}, Discard this card: Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.

**P015e** — for `death-trigger` the engine would bring:
**Moonveil Regent** {3}{R} — Creature — Dragon 4/4
> Flying
> Whenever you cast a spell, you may discard your hand. If you do, draw a card for each of that spell's colors.
> When this creature dies, it deals X damage to any target, where X is the number of colors among permanents you control.

**P015f** — for `death-trigger` the engine would bring:
**Flameskull** {1}{R}{R} — Creature — Skeleton 3/1
> Flying
> This creature can't block.
> Rejuvenation — When this creature dies, exile it. If you do, exile the top card of your library. Until the end of your next turn, you may play one of those cards. (If you cast Flameskull this way, you can't play the other card, and vice versa.)

---

### C016
**Charnel Serenade** {4}{B}{B} — Sorcery
> Surveil 3, then return a creature card from your graveyard to the battlefield with a finality counter on it. Exile Charnel Serenade with three time counters on it.
> Suspend 3—{2}{B} (Rather than cast this card from your hand, you may pay {2}{B} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P016a** — for `has:creature+mv>=5` the engine would bring:
**Prizefighter Construct** {5} — Artifact Creature — Construct 6/2
> 

**P016b** — for `has:creature+mv>=5` the engine would bring:
**Green Goblin, Revenant** {3}{B}{R} — Legendary Creature — Goblin Human Villain 3/3
> Flying, deathtouch
> Whenever Green Goblin attacks, discard a card. Then draw a card for each card you've discarded this turn.

**P016c** — for `graveyard` the engine would bring:
**Foraging Wickermaw** {2} — Artifact Creature — Scarecrow 1/3
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {1}: Add one mana of any color. This creature becomes that color until end of turn. Activate only once each turn.

**P016d** — for `graveyard` the engine would bring:
**Boulderborn Dragon** {5} — Artifact Creature — Dragon 3/3
> Flying, vigilance
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P016e** — for `discard` the engine would bring:
**Malfegor** {2}{B}{B}{R}{R} — Legendary Creature — Demon Dragon 6/6
> Flying
> When Malfegor enters, discard your hand. Each opponent sacrifices a creature of their choice for each card discarded this way.

**P016f** — for `discard` the engine would bring:
**Red Room Recruit** {1}{B} — Creature — Human Spy Villain 1/2
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

---

### C017
**Transmogrifying Wand** {3} — Artifact
> This artifact enters with three charge counters on it.
> {1}, {T}, Remove a charge counter from this artifact: Destroy target creature. Its controller creates a 2/4 white Ox creature token. Activate only as a sorcery.

The engine says it looks for: `proliferate`

**P017a** — for `proliferate` the engine would bring:
**Evolution Sage** {2}{G} — Creature — Elf Druid 3/2
> Landfall — Whenever a land you control enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P017b** — for `proliferate` the engine would bring:
**Voidwing Hybrid** {U}{B} — Creature — Phyrexian Bat 2/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When you proliferate, return this card from your graveyard to your hand.

---

### C018
**Soundwave, Sonic Spy // Soundwave, Superior Captain** {1}{W}{U}{B} — Legendary Artifact Creature — Robot // Legendary Artifact 5/4
> More Than Meets the Eye {2}{W}{U}{B} (You may cast this card converted for {2}{W}{U}{B}.)
> Whenever one or more creature tokens you control deal combat damage to a player, exile target instant or sorcery card with mana value equal to the damage dealt from their graveyard. Copy it. You may cast the copy without paying its mana cost. If you do, convert Soundwave. // Whenever you cast a spell with an odd mana value, convert Soundwave. If you do, create Ravage, a legendary 3/3 black Robot artifact creature token with menace and deathtouch.
> Whenever you cast a spell with an even mana value, convert Soundwave. If you do, create Laserbeak, a legendary 2/2 blue Robot artifact creature token with flying and hexproof.

The engine says it looks for: `tokens`

**P018a** — for `tokens` the engine would bring:
**Curse of Shallow Graves** {2}{B} — Enchantment — Aura Curse
> Enchant player
> Whenever a player attacks enchanted player with one or more creatures, that attacking player may create a tapped 2/2 black Zombie creature token.

**P018b** — for `tokens` the engine would bring:
**Underworld Hermit** {4}{B}{B} — Creature — Human Peasant 3/3
> When this creature enters, create a number of 1/1 green Squirrel creature tokens equal to your devotion to black. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)

---

### C019
**Ancient Excavation** {2}{U}{B} — Instant
> Draw cards equal to the number of cards in your hand, then discard a card for each card drawn this way.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

The engine says it looks for: `graveyard-ability`

**P019a** — for `graveyard-ability` the engine would bring:
**Garza's Assassin** {B}{B}{B} — Creature — Human Assassin 2/2
> Sacrifice this creature: Destroy target nonblack creature.
> Recover—Pay half your life, rounded up. (When another creature is put into your graveyard from the battlefield, you may pay half your life, rounded up. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

**P019b** — for `graveyard-ability` the engine would bring:
**Strangling Soot** {2}{B} — Instant
> Destroy target creature with toughness 3 or less.
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C020
**Steel of the Godhead** {2}{W/U} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is white, it gets +1/+1 and has lifelink. (Damage dealt by the creature also causes its controller to gain that much life.)
> As long as enchanted creature is blue, it gets +1/+1 and can't be blocked.

The engine says it looks for: `saboteur`

**P020a** — for `saboteur` the engine would bring:
**Karai, Future of the Foot** {1}{W}{B} — Legendary Creature — Human Ninja 3/3
> Sneak {2}{W}{B} (You may cast this spell for {2}{W}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. She enters tapped and attacking.)
> Whenever Karai deals combat damage to a player, return target creature card from your graveyard to your hand. If her sneak cost was paid this turn, instead return that card to the battlefield.

**P020b** — for `saboteur` the engine would bring:
**Vedalken Heretic** {G}{U} — Creature — Vedalken Rogue 1/1
> Whenever this creature deals damage to an opponent, you may draw a card.

---

### C021
**Localized Destruction** {3}{W}{W} — Sorcery
> You get {E} (an energy counter), then you may pay one or more {E}. If you do, each creature you control with power equal to the amount of {E} paid this way gains indestructible until end of turn.
> Destroy all creatures.

The engine says it looks for: `energy`

**P021a** — for `energy` the engine would bring:
**Sentry Bot** {4}{W} — Artifact Creature — Robot 2/5
> Flash
> This spell costs {1} less to cast for each creature attacking you.
> When this creature enters, you get {E} for each creature attacking you.
> At the beginning of combat on your turn, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on each creature you control.

**P021b** — for `energy` the engine would bring:
**Reservoir Walker** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you gain 3 life and get {E}{E}{E} (three energy counters).

---

### C022
**Skrelv, Defector Mite** {W} — Legendary Artifact Creature — Phyrexian Mite 1/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Skrelv can't block.
> {W/P}, {T}: Choose a color. Another target creature you control gains toxic 1 and hexproof from that color until end of turn. It can't be blocked by creatures of that color this turn. ({W/P} can be paid with either {W} or 2 life.)

The engine says it looks for: `poison`, `saboteur`

**P022a** — for `poison` the engine would bring:
**Shriek Raptor** {3}{W}{W} — Creature — Phyrexian Bird 2/3
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P022b** — for `poison` the engine would bring:
**Plague Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {T}: Add {C}.

**P022c** — for `saboteur` the engine would bring:
**Teneb, the Harvester** {3}{W}{B}{G} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Teneb deals combat damage to a player, you may pay {2}{B}. If you do, put target creature card from a graveyard onto the battlefield under your control.

**P022d** — for `saboteur` the engine would bring:
**Soltari Visionary** {1}{W}{W} — Creature — Soltari Cleric 2/2
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever this creature deals damage to a player, destroy target enchantment that player controls.

---

### C023
**Dreamstealer** {2}{B} — Creature — Human Wizard 1/2
> Menace
> Whenever this creature deals combat damage to a player, that player discards that many cards.
> Eternalize {4}{B}{B} ({4}{B}{B}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Wizard with no mana cost. Eternalize only as a sorcery.)

The engine says it looks for: `discard`, `mill`

**P023a** — for `mill` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

**P023b** — for `mill` the engine would bring:
**Funeral Rites** {2}{B} — Sorcery
> You draw two cards, lose 2 life, then mill two cards.

**P023c** — for `discard` the engine would bring:
**Bloodtithe Harvester** {B}{R} — Creature — Vampire 3/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

**P023d** — for `discard` the engine would bring:
**Relic of Sauron** {4} — Artifact
> {T}: Add two mana in any combination of {U}, {B}, and/or {R}.
> {3}, {T}: Draw two cards, then discard a card.

---

### C024
**Mu Yanling, Wind Rider** {2}{U}{U} — Legendary Creature — Human Wizard Pilot 2/4
> When Mu Yanling enters, create a 3/2 colorless Vehicle artifact token with crew 1.
> Vehicles you control have flying.
> Whenever one or more creatures you control with flying deal combat damage to a player, draw a card.

The engine says it looks for: `vehicles`, `fliers`

**P024a** — for `vehicles` the engine would bring:
**Cosima, God of the Voyage // The Omenkeel** {2}{U} — Legendary Creature — God // Legendary Artifact — Vehicle 2/4
> At the beginning of your upkeep, you may exile Cosima. If you do, it gains "Whenever a land you control enters, if Cosima is exiled, you may put a voyage counter on it. If you don't, return Cosima to the battlefield with X +1/+1 counters on it and draw X cards, where X is the number of voyage counters on it." // Whenever a Vehicle you control deals combat damage to a player, that player exiles that many cards from the top of their library. You may play lands from among those cards for as long as they remain exiled.
> Crew 1

**P024b** — for `vehicles` the engine would bring:
**Sidequest: Card Collection // Magicked Card** {3}{U} — Enchantment // Artifact — Vehicle
> When this enchantment enters, draw three cards, then discard two cards.
> At the beginning of your end step, if eight or more cards are in your graveyard, transform this enchantment. // Flying
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P024c** — for `fliers` the engine would bring:
**Saheeli's Silverwing** {4} — Artifact Creature — Drake 2/3
> Flying
> When this creature enters, look at the top card of target opponent's library.

**P024d** — for `fliers` the engine would bring:
**Oboro Breezecaller** {1}{U} — Creature — Moonfolk Wizard 1/1
> Flying
> {2}, Return a land you control to its owner's hand: Untap target land.

---

### C025
**Savvy Hunter** {1}{B}{G} — Creature — Human Warrior 3/3
> Whenever this creature attacks or blocks, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Sacrifice two Foods: Draw a card.

The engine says it looks for: `food`

**P025a** — for `food` the engine would bring:
**Return from the Wilds** {2}{G} — Sorcery
> Choose two —
> • Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> • Create a 1/1 white Human creature token.
> • Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P025b** — for `food` the engine would bring:
**Cirith Ungol Patrol** {4}{B} — Creature — Orc Soldier 4/5
> {1}, {T}, Sacrifice another creature: Draw a card, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C026
**Imperial Cosmographer** {2}{U} — Creature — Kree Scientist 2/3
> Vigilance
> Whenever another creature you control leaves the battlefield without dying, put two +1/+1 counters on this creature.

The engine says it looks for: `bounce`, `sac-outlet`

**P026a** — for `bounce` the engine would bring:
**This Town Ain't Big Enough** {4}{U} — Instant
> This spell costs {3} less to cast if it targets a permanent you control.
> Return up to two target nonland permanents to their owners' hands.

**P026b** — for `bounce` the engine would bring:
**Hibernation Sliver** {U}{B} — Creature — Sliver 2/2
> All Slivers have "Pay 2 life: Return this permanent to its owner's hand."

**P026c** — for `sac-outlet` the engine would bring:
**The Golden Throne** {4} — Legendary Artifact
> Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
> A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

**P026d** — for `sac-outlet` the engine would bring:
**Blasting Station** {3} — Artifact
> {T}, Sacrifice a creature: This artifact deals 1 damage to any target.
> Whenever a creature enters, you may untap this artifact.

---

### C027
**Mouse Trapper** {2}{W} — Creature — Mouse Soldier 3/2
> Flash
> Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, tap target creature an opponent controls.

The engine says it looks for: `heroic`

**P027a** — for `heroic` the engine would bring:
**Raffine's Guidance** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1.
> You may cast this card from your graveyard by paying {2}{W} rather than paying its mana cost.

**P027b** — for `heroic` the engine would bring:
**Interjection** {W} — Instant
> Target creature gets +2/+2 and gains first strike until end of turn.

---

### C028
**Tresserhorn's Lord, Returned** {2}{U}{B}{R} — Legendary Creature — Zombie Noble 10/4
> Trample, indestructible
> When Tresserhorn's Lord enters, sacrifice him unless you sacrifice three creatures, pay 3 life, and have target opponent draw three cards.
> Whenever you sacrifice a creature, draw a card.

The engine says it looks for: `tokens`, `sac-outlet`, `death-trigger`

**P028a** — for `sac-outlet` the engine would bring:
**Elder Arthur Maxson** {1}{W}{B} — Legendary Creature — Human Knight 4/2
> Creature tokens you control have training. (Whenever a creature token you control attacks with another creature with greater power, put a +1/+1 counter on that token.)
> Blind Betrayal — Sacrifice another creature: Elder Arthur Maxson gains indestructible until end of turn.

**P028b** — for `sac-outlet` the engine would bring:
**Old Flitterfang** {4}{B} — Legendary Creature — Rat Faerie 3/4
> Flying
> At the beginning of each end step, if a creature died this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{B}, Sacrifice another creature or artifact: Old Flitterfang gets +2/+2 until end of turn.

**P028c** — for `death-trigger` the engine would bring:
**Adorned Crocodile** {4}{B} — Creature — Crocodile 5/3
> When this creature dies, create a 2/2 black Zombie Druid creature token.
> Renew — {B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P028d** — for `death-trigger` the engine would bring:
**Harvest Hand // Scrounged Scythe** {3} — Artifact Creature — Scarecrow // Artifact — Equipment 2/2
> When this creature dies, return it to the battlefield transformed under your control. // Equipped creature gets +1/+1.
> As long as equipped creature is a Human, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P028e** — for `tokens` the engine would bring:
**Lullmage Mentor** {1}{U}{U} — Creature — Merfolk Wizard 2/2
> Whenever a spell or ability you control counters a spell, you may create a 1/1 blue Merfolk creature token.
> Tap seven untapped Merfolk you control: Counter target spell.

**P028f** — for `tokens` the engine would bring:
**Skywise Teachings** {3}{U} — Enchantment
> Whenever you cast a noncreature spell, you may pay {1}{U}. If you do, create a 2/2 blue Djinn Monk creature token with flying.

---

### C029
**Sephiroth, Fallen Hero** {3}{R}{W} — Legendary Creature — Human Avatar Soldier 7/5
> Jenova Cells — Whenever Sephiroth attacks, you may put a cell counter on target creature. Until end of turn, each modified creature you control has base power and toughness 7/5. (Equipment, Auras you control, and counters are modifications.)
> The Reunion — {3}, Sacrifice a modified creature: Return this card from your graveyard to the battlefield tapped.

The engine says it looks for: `counters`, `death-trigger`, `discard`, `mill`, `tokens`, `equipment`, `death-payoff`

**P029a** — for `death-payoff` the engine would bring:
**Abzan Ascendancy** {W}{B}{G} — Enchantment
> When this enchantment enters, put a +1/+1 counter on each creature you control.
> Whenever a nontoken creature you control dies, create a 1/1 white Spirit creature token with flying.

**P029b** — for `death-payoff` the engine would bring:
**Garna, Bloodfist of Keld** {1}{B}{R}{R} — Legendary Creature — Human Berserker 4/3
> Whenever another creature you control dies, draw a card if it was attacking. Otherwise, Garna deals 1 damage to each opponent.

**P029c** — for `mill` the engine would bring:
**Random Encounter** {4}{R}{R} — Sorcery
> Shuffle your library, then mill four cards. Put each creature card milled this way onto the battlefield. They gain haste. At the beginning of the next end step, return those creatures to their owner's hand.
> Flashback {6}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P029d** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P029e** — for `counters` the engine would bring:
**Last Night Together** {3}{R}{G} — Sorcery
> Choose two target creatures. Untap them. Put two +1/+1 counters on each of them. They gain vigilance, indestructible, and haste until end of turn. After this main phase, there is an additional combat phase. Only the chosen creatures can attack during that combat phase.

**P029f** — for `counters` the engine would bring:
**Sentry Bot** {4}{W} — Artifact Creature — Robot 2/5
> Flash
> This spell costs {1} less to cast for each creature attacking you.
> When this creature enters, you get {E} for each creature attacking you.
> At the beginning of combat on your turn, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on each creature you control.

---

### C030
**Bottle Golems** {4} — Artifact Creature — Golem 3/3
> Trample
> When this creature dies, you gain life equal to its power.

The engine says it looks for: `sac-outlet`

**P030a** — for `sac-outlet` the engine would bring:
**Skophos Warleader** {4}{R} — Creature — Minotaur Warrior 4/5
> {R}, Sacrifice another creature or an enchantment: This creature gets +1/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

**P030b** — for `sac-outlet` the engine would bring:
**Relic Vial** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.
> As long as you control a Cleric, this artifact has "Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life."

---

### C031
**Magnus the Red** {3}{U}{R} — Legendary Creature — Demon Primarch 4/5
> Flying
> Unearthly Power — Instant and sorcery spells you cast cost {1} less to cast for each creature token you control.
> Blade of Magnus — Whenever Magnus the Red deals combat damage to a player, create a 3/3 red Spawn creature token.

The engine says it looks for: `spells`, `tokens`

**P031a** — for `spells` the engine would bring:
**Konstrari Improviser // Soul Tether** {1}{R/G} // {2}{R/G} — Creature — Human Artificer // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a Heartwood token. (It's a red and green artifact with "{T}: Add {R} or {G}.")

**P031b** — for `spells` the engine would bring:
**Foreshadow** {1}{U} — Instant
> Choose a card name, then target opponent mills a card. If a card with the chosen name was milled this way, you draw a card.
> Draw a card at the beginning of the next turn's upkeep.

**P031c** — for `tokens` the engine would bring:
**Cori-Steel Cutter** {1}{R} — Artifact — Equipment
> Equipped creature gets +1/+1 and has trample and haste.
> Flurry — Whenever you cast your second spell each turn, create a 1/1 white Monk creature token with prowess. You may attach this Equipment to it. (Whenever you cast a noncreature spell, the token gets +1/+1 until end of turn.)
> Equip {1}{R}

**P031d** — for `tokens` the engine would bring:
**Daring Piracy** {2}{R} — Enchantment
> At the beginning of combat on your turn, create a 1/1 red Pirate creature token with menace and haste. Exile it at the beginning of the next end step.

---

### C032
**Carnivorous Cultivator // Enroot** {1}{G} // {G} — Creature — Elf Warlock // Sorcery 2/3
> Deathtouch
> This creature enters prepared.
> Whenever this creature deals combat damage to a player, return target land card from your graveyard to your hand. // Search your library for a land card, put it into your graveyard, then shuffle.

The engine says it looks for: `evasion-granting`, `mill`, `discard`, `lands-in-graveyard`

**P032a** — for `mill` the engine would bring:
**Flotsam // Jetsam** {1}{G/U} // {4}{U/B}{U/B} — Instant // Sorcery
> Mill three cards. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.") // Each opponent mills three cards, then you may cast a spell from each opponent's graveyard without paying its mana cost. If a spell cast this way would be put into a graveyard, exile it instead.

**P032b** — for `mill` the engine would bring:
**Skola Grovedancer** {1}{G} — Enchantment Creature — Satyr Druid 2/2
> Whenever a land card is put into your graveyard from anywhere, you gain 1 life.
> {2}{G}: Mill a card. (Put the top card of your library into your graveyard.)

**P032c** — for `discard` the engine would bring:
**Deepwood Drummer** {1}{G} — Creature — Human Spellshaper 1/1
> {G}, {T}, Discard a card: Target creature gets +2/+2 until end of turn.

**P032d** — for `discard` the engine would bring:
**Fodder Tosser** {3} — Artifact
> {T}, Discard a card: This artifact deals 2 damage to target player or planeswalker.

**P032e** — for `lands-in-graveyard` the engine would bring:
**Soul of Windgrace** {1}{B}{R}{G} — Legendary Creature — Cat Avatar 5/4
> Whenever Soul of Windgrace enters or attacks, you may put a land card from a graveyard onto the battlefield tapped under your control.
> {G}, Discard a land card: You gain 3 life.
> {1}{R}, Discard a land card: Draw a card.
> {2}{B}, Discard a land card: Soul of Windgrace gains indestructible until end of turn. Tap it.

**P032f** — for `lands-in-graveyard` the engine would bring:
**Harrow** {2}{G} — Instant
> As an additional cost to cast this spell, sacrifice a land.
> Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

---

### C033
**Renegade Reaper** {2}{B} — Creature — Angel Berserker 2/3
> Flying
> When this creature enters, mill four cards. If at least one Angel card is milled this way, you gain 4 life. (To mill a card, put the top card of your library into your graveyard.)

The engine says it looks for: `has:angel`, `graveyard-ability`

**P033a** — for `graveyard-ability` the engine would bring:
**Shambling Cie'th** {2}{B} — Creature — Mutant Horror 3/3
> This creature enters tapped.
> Whenever you cast a noncreature spell, you may pay {B}. If you do, return this card from your graveyard to your hand.

**P033b** — for `graveyard-ability` the engine would bring:
**Curious Cadaver** {2}{U}{B} — Creature — Zombie Detective 3/1
> Flying
> When you sacrifice a Clue, return this card from your graveyard to your hand.

**P033c** — for `has:angel` the engine would bring:
**Changeling Outcast** {B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> This creature can't block and can't be blocked.

**P033d** — for `has:angel` the engine would bring:
**Graveshifter** {3}{B} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> When this creature enters, you may return target creature card from your graveyard to your hand.

---

### C034
**Invasion of Tolvada // The Broken Sky** {3}{W}{B} — Battle — Siege // Enchantment
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, return target nonbattle permanent card from your graveyard to the battlefield. // Creature tokens you control get +1/+0 and have lifelink.
> At the beginning of your end step, create a 1/1 white and black Spirit creature token with flying.

The engine says it looks for: `graveyard`, `mill`, `discard`, `tokens`

**P034a** — for `discard` the engine would bring:
**Study Break** {1}{W} — Instant
> Tap up to two target creatures.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P034b** — for `discard` the engine would bring:
**Hellcarver Demon** {3}{B}{B}{B} — Creature — Demon 6/6
> Flying
> Whenever this creature deals combat damage to a player, sacrifice all other permanents you control and discard your hand. Exile the top six cards of your library. You may cast any number of spells from among cards exiled this way without paying their mana costs.

**P034c** — for `tokens` the engine would bring:
**Path to Redemption** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack or block.
> {5}, Sacrifice this Aura: Exile enchanted creature. Create a 1/1 white Ally creature token. Activate only during your turn.

**P034d** — for `tokens` the engine would bring:
**Falconer Adept** {3}{W} — Creature — Human Soldier 2/3
> Whenever this creature attacks, create a 1/1 white Bird creature token with flying that's tapped and attacking.

**P034e** — for `graveyard` the engine would bring:
**Victor, Valgavoth's Seneschal** {1}{W}{B} — Legendary Creature — Human Warlock 3/3
> Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, surveil 2 if this is the first time this ability has resolved this turn. If it's the second time, each opponent discards a card. If it's the third time, put a creature card from a graveyard onto the battlefield under your control.

**P034f** — for `graveyard` the engine would bring:
**Queen Kayla bin-Kroog** {1}{R}{W} — Legendary Creature — Human Noble 2/3
> {4}, {T}: Discard all the cards in your hand, then draw that many cards. You may choose an artifact or creature card with mana value 1 you discarded this way, then do the same for artifact or creature cards with mana values 2 and 3. Return those cards to the battlefield. Activate only as a sorcery.

---

### C035
**Breeches, the Blastmaker** {1}{U}{R} — Legendary Creature — Goblin Pirate 3/3
> Menace
> Whenever you cast your second spell each turn, you may sacrifice an artifact. If you do, flip a coin. When you win the flip, copy that spell. You may choose new targets for the copy. When you lose the flip, Breeches deals damage equal to that spell's mana value to any target.

The engine says it looks for: `artifacts`, `second-spell`, `has:card+treasure|food|clues`

**P035a** — for `has:card+treasure|food|clues` the engine would bring:
**Innocent Bystander** {1}{R} — Creature — Goblin Citizen 2/1
> Whenever this creature is dealt 3 or more damage, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P035b** — for `has:card+treasure|food|clues` the engine would bring:
**Kalain, Reclusive Painter** {B}{R} — Legendary Creature — Human Elf Bard 1/2
> When Kalain enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Other creatures you control enter with an additional +1/+1 counter on them for each mana from a Treasure spent to cast them.

**P035c** — for `second-spell` the engine would bring:
**Spitting Earth** {1}{R} — Sorcery
> Spitting Earth deals damage to target creature equal to the number of Mountains you control.

**P035d** — for `second-spell` the engine would bring:
**Dimir Charm** {U}{B} — Instant
> Choose one —
> • Counter target sorcery spell.
> • Destroy target creature with power 2 or less.
> • Look at the top three cards of target player's library. Put one back and the rest into that player's graveyard.

**P035e** — for `artifacts` the engine would bring:
**Short Sword** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P035f** — for `artifacts` the engine would bring:
**Pierce Strider** {4} — Artifact Creature — Phyrexian Construct 3/3
> When this creature enters, target opponent loses 3 life.

---

### C036
**Cavern Lampad** {3}{B} — Enchantment Creature — Nymph 2/2
> Bestow {5}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Enchanted creature gets +2/+2 and has intimidate.

The engine says it looks for: `saboteur`

**P036a** — for `saboteur` the engine would bring:
**Dreadhorde Butcher** {B}{R} — Creature — Zombie Warrior 1/1
> Haste
> Whenever this creature deals combat damage to a player or planeswalker, put a +1/+1 counter on this creature.
> When this creature dies, it deals damage equal to its power to any target.

**P036b** — for `saboteur` the engine would bring:
**Lathril, Blade of the Elves** {2}{B}{G} — Legendary Creature — Elf Noble 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever Lathril deals combat damage to a player, create that many 1/1 green Elf Warrior creature tokens.
> {T}, Tap ten untapped Elves you control: Each opponent loses 10 life and you gain 10 life.

---

### C037
**Biblioplex Tomekeeper** {4} — Artifact Creature — Construct 3/4
> When this creature enters, choose up to one —
> • Target creature becomes prepared. (Only creatures with prepare spells can become prepared.)
> • Target creature becomes unprepared.

The engine says it looks for: `prepare`

**P037a** — for `prepare` the engine would bring:
**Emeritus of Truce // Swords to Plowshares** {1}{W}{W} // {W} — Creature — Cat Cleric // Instant 3/3
> When this creature enters, target player creates a 1/1 white and black Inkling creature token with flying. Then if an opponent controls more creatures than you, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Exile target creature. Its controller gains life equal to its power.

**P037b** — for `prepare` the engine would bring:
**Vigorbloom Vanguard // Seed Suture** {1}{G/W} // {G/W} — Creature — Troll Druid // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> Each creature you control with a +1/+1 counter on it has vigilance. // Put a +1/+1 counter on target creature. You gain 1 life.

---

### C038
**Xande, Dark Mage** {2}{U}{B} — Legendary Creature — Human Wizard 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Xande gets +1/+1 for each noncreature, nonland card in your graveyard.

The engine says it looks for: `graveyard`, `spells`, `mill`, `discard`, `lands-in-graveyard`

**P038a** — for `spells` the engine would bring:
**Witness the Future** {2}{U} — Sorcery
> Target player shuffles up to four target cards from their graveyard into their library. You look at the top four cards of your library, then put one of those cards into your hand and the rest on the bottom of your library in a random order.

**P038b** — for `spells` the engine would bring:
**Veil of Secrecy** {1}{U} — Instant — Arcane
> Target creature gains shroud until end of turn and can't be blocked this turn. (A creature with shroud can't be the target of spells or abilities.)
> Splice onto Arcane—Return a blue creature you control to its owner's hand. (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

**P038c** — for `lands-in-graveyard` the engine would bring:
**Doctor Doom, King of Latveria** {1}{U}{B}{R} — Legendary Creature — Human Noble Villain 3/3
> Whenever you discard one or more land cards, each opponent loses 2 life.
> At the beginning of combat on your turn, target Villain you control gains menace until end of turn. It connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P038d** — for `lands-in-graveyard` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

**P038e** — for `discard` the engine would bring:
**Looter il-Kor** {1}{U} — Creature — Kor Rogue 1/1
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever this creature deals damage to an opponent, draw a card, then discard a card.

**P038f** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

---

### C039
**Ioreth of the Healing House** {2}{U} — Legendary Creature — Human Cleric 1/4
> {T}: Untap another target permanent.
> {T}: Untap two other target legendary creatures.

The engine says it looks for: `tap-ability`

**P039a** — for `tap-ability` the engine would bring:
**Loki, Lord of Misrule** {3}{U} — Legendary Creature — God Sorcerer Villain 3/4
> {U}, {T}: Choose target creature you control. Each creature you control other than the chosen creature becomes a copy of that creature until end of turn, except it isn't legendary. Activate only as a sorcery.

**P039b** — for `tap-ability` the engine would bring:
**Pippin, Guard of the Citadel** {W}{U} — Legendary Creature — Halfling Soldier 2/2
> Vigilance, ward {1}
> {T}: Another target creature you control gains protection from the card type of your choice until end of turn. (It can't be blocked, targeted, dealt damage, enchanted, or equipped by anything of that type.)

---

### C040
**Chorus of the Tides** {3}{U} — Creature — Siren 3/2
> Flying
> Heroic — Whenever you cast a spell that targets this creature, scry 1. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

The engine says it looks for: `heroic`

**P040a** — for `heroic` the engine would bring:
**Ocular Halo** {3}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "{T}: Draw a card."
> {W}: Enchanted creature gains vigilance until end of turn.

**P040b** — for `heroic` the engine would bring:
**Ember Island Production** {3}{U}{U} — Sorcery
> Choose one —
> • Create a token that's a copy of target creature you control, except it's not legendary and it's a 4/4 Hero in addition to its other types.
> • Create a token that's a copy of target creature an opponent controls, except it's not legendary and it's a 2/2 Coward in addition to its other types.

---

### C041
**Fossil Find** {R/G} — Sorcery
> Return a card at random from your graveyard to your hand, then reorder your graveyard as you choose.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P041a** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P041b** — for `mill` the engine would bring:
**Summons of Saruman** {X}{U}{R} — Sorcery
> Amass Orcs X. Mill X cards. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. (To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
> Flashback—{3}{U}{R}, Exile X cards from your graveyard.

**P041c** — for `discard` the engine would bring:
**Colossus of the Blood Age** {4}{R}{W} — Artifact Creature — Construct 6/6
> When this creature enters, it deals 3 damage to each opponent and you gain 3 life.
> When this creature dies, discard any number of cards, then draw that many cards plus one.

**P041d** — for `discard` the engine would bring:
**Whiskerquill Scribe** {1}{R} — Creature — Mouse Citizen 2/2
> Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, you may discard a card. If you do, draw a card.

**P041e** — for `graveyard` the engine would bring:
**Sanguine Statuette** {1}{R} — Artifact
> When this artifact enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Blood token, you may have this artifact become a 3/3 Vampire artifact creature with haste until end of turn.

**P041f** — for `graveyard` the engine would bring:
**Giott, King of the Dwarves** {R}{W} — Legendary Creature — Dwarf Noble 1/1
> Double strike
> Whenever Giott or another Dwarf you control enters and whenever an Equipment you control enters, you may discard a card. If you do, draw a card.

---

### C042
**Reaper of Night // Harvest Fear** {5}{B}{B} // {3}{B} — Creature — Specter // Sorcery — Adventure 4/5
> Whenever this creature attacks, if defending player has two or fewer cards in hand, it gains flying until end of turn. // Target opponent discards two cards. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `opp-discard`

**P042a** — for `opp-discard` the engine would bring:
**Diplomacy of the Wastes** {2}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. That player discards that card. If you control a Warrior, that player loses 2 life.

**P042b** — for `opp-discard` the engine would bring:
**Deadbridge Shaman** {2}{B} — Creature — Elf Shaman 3/1
> When this creature dies, target opponent discards a card.

---

### C043
**Pixie Guide** {1}{U} — Creature — Faerie 1/3
> Flying
> Grant an Advantage — If you would roll one or more dice, instead roll that many dice plus one and ignore the lowest roll.

The engine says it looks for: `dice`

**P043a** — for `dice` the engine would bring:
**Netherese Puzzle-Ward** {3}{U} — Enchantment
> Focus Beam — At the beginning of your upkeep, roll a d4. Scry X, where X is the result.
> Perfect Illumination — Whenever you roll a die's highest natural result, draw a card.

**P043b** — for `dice` the engine would bring:
**Djinni Windseer** {3}{U} — Creature — Djinn 3/3
> Flying
> When this creature enters, roll a d20.
> 1—9 | Scry 1.
> 10—19 | Scry 2.
> 20 | Scry 3.

---

### C044
**Herald of Secret Streams** {3}{U} — Creature — Merfolk Warrior 2/3
> Creatures you control with +1/+1 counters on them can't be blocked.

The engine says it looks for: `counters`

**P044a** — for `counters` the engine would bring:
**Denzilore Fatehold** {1}{W}{U}{U} — Legendary Creature — Elder Sphinx 3/4
> Flash
> Flying
> Whenever you scry or surveil, put a +1/+1 counter on each creature you control.

**P044b** — for `counters` the engine would bring:
**Extruder** {4} — Artifact Creature — Juggernaut 4/3
> Echo {4} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> Sacrifice an artifact: Put a +1/+1 counter on target creature.

---

### C045
**Exuberant Wolfbear** {3}{G} — Creature — Wolf Bear 4/4
> Whenever this creature attacks, you may have the base power and toughness of target Human you control become equal to this creature's power and toughness until end of turn.

The engine says it looks for: `tribe-human`

**P045a** — for `tribe-human` the engine would bring:
**Reclusive Taxidermist** {1}{G} — Creature — Human Druid 1/2
> This creature gets +3/+2 as long as there are four or more creature cards in your graveyard.
> {T}: Add one mana of any color.

**P045b** — for `tribe-human` the engine would bring:
**Coram, the Undertaker** {1}{B}{R}{G} — Legendary Creature — Human Warrior 0/5
> Coram gets +X/+0, where X is the greatest power among creature cards in all graveyards.
> Whenever Coram attacks, each player mills a card.
> During each of your turns, you may play a land and cast a spell from among cards in graveyards that were put there from libraries this turn.

---

### C046
**Experimental Frenzy** {3}{R} — Enchantment
> You may look at the top card of your library any time.
> You may play lands and cast spells from the top of your library.
> You can't play lands or cast spells from your hand.
> {3}{R}: Destroy this enchantment.

The engine says it looks for: `top-manipulation`

**P046a** — for `top-manipulation` the engine would bring:
**Fuss // Bother** {2}{R/W} // {4}{W/U}{W/U} — Instant // Sorcery
> Put a +1/+1 counter on each attacking creature you control. // Create three 1/1 colorless Thopter artifact creature tokens with flying. Surveil 2.

**P046b** — for `top-manipulation` the engine would bring:
**Boulderborn Dragon** {5} — Artifact Creature — Dragon 3/3
> Flying, vigilance
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

---

### C047
**The Rack** {1} — Artifact
> As this artifact enters, choose an opponent.
> At the beginning of the chosen player's upkeep, this artifact deals X damage to that player, where X is 3 minus the number of cards in their hand.

The engine says it looks for: `opp-discard`

**P047a** — for `opp-discard` the engine would bring:
**Disrupting Scepter** {3} — Artifact
> {3}, {T}: Target player discards a card. Activate only during your turn.

**P047b** — for `opp-discard` the engine would bring:
**Entomber Exarch** {2}{B}{B} — Creature — Phyrexian Cleric 2/2
> When this creature enters, choose one —
> • Return target creature card from your graveyard to your hand.
> • Target opponent reveals their hand. You choose a noncreature card from it. That player discards that card.

---

### C048
**Flitterstep Eidolon** {1}{U} — Enchantment Creature — Spirit 1/1
> Bestow {5}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> This creature can't be blocked.
> Enchanted creature gets +1/+1 and can't be blocked.

The engine says it looks for: `saboteur`

**P048a** — for `saboteur` the engine would bring:
**Surge Mare** {U}{U} — Creature — Horse Fish 0/5
> This creature can't be blocked by green creatures.
> Whenever this creature deals damage to an opponent, you may draw a card. If you do, discard a card.
> {1}{U}: This creature gets +2/-2 until end of turn.

**P048b** — for `saboteur` the engine would bring:
**Niv-Mizzet, Dracogenius** {2}{U}{U}{R}{R} — Legendary Creature — Dragon Wizard 5/5
> Flying
> Whenever Niv-Mizzet deals damage to a player, you may draw a card.
> {U}{R}: Niv-Mizzet deals 1 damage to any target.

---

### C049
**Nadaar, Selfless Paladin** {2}{W} — Legendary Creature — Dragon Knight 3/3
> Vigilance
> Whenever Nadaar enters or attacks, venture into the dungeon. (Enter the first room or advance to the next room.)
> Other creatures you control get +1/+1 as long as you've completed a dungeon.

The engine says it looks for: `venture`

**P049a** — for `venture` the engine would bring:
**Planar Ally** {3}{W}{W} — Creature — Angel 3/3
> Flying
> Whenever this creature attacks, venture into the dungeon. (Enter the first room or advance to the next room.)

**P049b** — for `venture` the engine would bring:
**Cloister Gargoyle** {2}{W} — Artifact Creature — Gargoyle 0/4
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> As long as you've completed a dungeon, this creature gets +3/+0 and has flying.

---

### C050
**Nazgûl** {2}{B} — Creature — Wraith Knight 1/2
> Deathtouch
> When this creature enters, the Ring tempts you.
> Whenever the Ring tempts you, put a +1/+1 counter on each Wraith you control.
> A deck can have up to nine cards named Nazgûl.

The engine says it looks for: `card:Nazgûl`, `tribe-wraith`, `ring`

**P050a** — for `tribe-wraith` the engine would bring:
**Changeling Outcast** {B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> This creature can't block and can't be blocked.

**P050b** — for `tribe-wraith` the engine would bring:
**Amorphous Axe** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and is every creature type.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

(no card in the pool supplies `card:Nazgûl`)

**P050e** — for `ring` the engine would bring:
**Sauron's Ransom** {1}{U}{B} — Instant
> Choose an opponent. They look at the top four cards of your library and separate them into a face-down pile and a face-up pile. Put one pile into your hand and the other into your graveyard. The Ring tempts you.

**P050f** — for `ring` the engine would bring:
**Uruk-hai Berserker** {2}{B} — Creature — Orc Berserker 3/2
> When this creature enters, the Ring tempts you.

---

### C051
**Freed from the Real** {2}{U} — Enchantment — Aura
> Enchant creature
> {U}: Tap enchanted creature.
> {U}: Untap enchanted creature.

The engine says it looks for: `tap-ability`

**P051a** — for `tap-ability` the engine would bring:
**Senate Guildmage** {W}{U} — Creature — Human Wizard 2/2
> {W}, {T}: You gain 2 life.
> {U}, {T}: Draw a card, then discard a card.

**P051b** — for `tap-ability` the engine would bring:
**Zephyr Scribe** {2}{U} — Creature — Human Monk 2/1
> {U}, {T}: Draw a card, then discard a card.
> Whenever you cast a noncreature spell, untap this creature.

---

### C052
**Salvation Colossus** {6}{W}{W} — Artifact Creature — Construct 9/9
> Flying, vigilance, trample
> Whenever you attack, other creatures you control get +2/+2 and gain indestructible until end of turn.
> Unearth—Pay eight {E}. (Pay eight energy counters: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `discard`, `mill`, `energy`

**P052a** — for `energy` the engine would bring:
**Solar Transformer** {2} — Artifact
> This artifact enters tapped.
> When this artifact enters, you get {E}{E}{E} (three energy counters).
> {T}: Add {C}.
> {T}, Pay {E}: Add one mana of any color.

**P052b** — for `energy` the engine would bring:
**Sphinx of the Revelation** {3}{W}{U} — Artifact Creature — Sphinx 4/5
> Flying, lifelink
> Whenever you gain life, you get that many {E} (energy counters).
> {W}{U}{U}, {T}, Pay X {E}: Draw X cards.

**P052c** — for `discard` the engine would bring:
**Stern Constable** {W} — Creature — Human Soldier 1/1
> {T}, Discard a card: Tap target creature.

**P052d** — for `discard` the engine would bring:
**Blood Servitor** {3} — Artifact Creature — Construct 2/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P052e** — for `mill` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P052f** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

---

### C053
**Sevinne, the Chronoclasm** {2}{U}{R}{W} — Legendary Creature — Human Wizard 2/2
> Prevent all damage that would be dealt to Sevinne.
> Whenever you cast your first instant or sorcery spell from your graveyard each turn, copy that spell. You may choose new targets for the copy.

The engine says it looks for: `graveyard`, `spells`, `discard`

**P053a** — for `graveyard` the engine would bring:
**Heightened Awareness** {3}{U}{U} — Enchantment
> As this enchantment enters, discard your hand.
> At the beginning of your draw step, draw an additional card.

**P053b** — for `graveyard` the engine would bring:
**Compelling Argument** {1}{U} — Sorcery
> Target player mills five cards.
> Cycling {U} ({U}, Discard this card: Draw a card.)

**P053c** — for `discard` the engine would bring:
**Glint-Horn Buccaneer** {1}{R}{R} — Creature — Minotaur Pirate 2/4
> Haste
> Whenever you discard a card, this creature deals 1 damage to each opponent.
> {1}{R}, Discard a card: Draw a card. Activate only if this creature is attacking.

**P053d** — for `discard` the engine would bring:
**Nivix Guildmage** {U}{R} — Creature — Human Wizard 2/2
> {1}{U}{R}: Draw a card, then discard a card.
> {2}{U}{R}: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

**P053e** — for `spells` the engine would bring:
**Arcane Denial** {1}{U} — Instant
> Counter target spell. Its controller may draw up to two cards at the beginning of the next turn's upkeep.
> You draw a card at the beginning of the next turn's upkeep.

**P053f** — for `spells` the engine would bring:
**Picnic Ruiner // Stolen Goodies** {1}{R} // {3}{G} — Creature — Goblin Rogue // Sorcery — Adventure 2/2
> Whenever this creature attacks while you control a creature with power 4 or greater, this creature gains double strike until end of turn. // Distribute three +1/+1 counters among any number of target creatures you control.

---

### C054
**Aethersquall Ancient** {5}{U}{U} — Creature — Leviathan 6/6
> Flying
> At the beginning of your upkeep, you get {E}{E}{E} (three energy counters).
> Pay eight {E}: Return all other creatures to their owners' hands. Activate only as a sorcery.

The engine says it looks for: `etb`

**P054a** — for `etb` the engine would bring:
**Biblioplex Tomekeeper** {4} — Artifact Creature — Construct 3/4
> When this creature enters, choose up to one —
> • Target creature becomes prepared. (Only creatures with prepare spells can become prepared.)
> • Target creature becomes unprepared.

**P054b** — for `etb` the engine would bring:
**Izzet Chronarch** {3}{U}{R} — Creature — Human Wizard 2/2
> When this creature enters, return target instant or sorcery card from your graveyard to your hand.

---

### C055
**Robot Domination** {3}{B} — Enchantment — Plan
> Whenever one or more creature cards are put into your graveyard from anywhere, you draw a card, lose 1 life, and put a plan counter on this enchantment.
> When the third plan counter is put on this enchantment, sacrifice it and create three 2/2 colorless Robot Villain artifact creature tokens.

The engine says it looks for: `sacrifice`, `mill`, `discard`

**P055a** — for `sacrifice` the engine would bring:
**Gleaming Barrier** {2} — Artifact Creature — Wall 0/4
> Defender
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P055b** — for `sacrifice` the engine would bring:
**Myr Turbine** {5} — Artifact
> {T}: Create a 1/1 colorless Myr artifact creature token.
> {T}, Tap five untapped Myr you control: Search your library for a Myr creature card, put it onto the battlefield, then shuffle.

**P055c** — for `discard` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

**P055d** — for `discard` the engine would bring:
**Drastic Revelation** {2}{U}{B}{R} — Sorcery
> Discard your hand. Draw seven cards, then discard three cards at random.

**P055e** — for `mill` the engine would bring:
**Sidisi, Brood Tyrant** {1}{B}{G}{U} — Legendary Creature — Snake Shaman 3/3
> Whenever Sidisi enters or attacks, mill three cards.
> Whenever one or more creature cards are put into your graveyard from your library, create a 2/2 black Zombie creature token.

**P055f** — for `mill` the engine would bring:
**Gurmag Nightwatch** {2/B}{2/G}{2/U} — Creature — Human Ranger 3/3
> When this creature enters, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

---

### C056
**Flamewright** {R}{W} — Creature — Human Artificer 1/1
> {1}, {T}: Create a 1/1 colorless Construct artifact creature token with defender.
> {T}, Sacrifice a creature with defender: This creature deals 1 damage to any target.

The engine says it looks for: `death-trigger`, `tokens`, `defender`, `death-payoff`

**P056a** — for `death-payoff` the engine would bring:
**Waltz of Rage** {3}{R}{R} — Sorcery
> Target creature you control deals damage equal to its power to each other creature. Until end of turn, whenever a creature you control dies, exile the top card of your library. You may play it until the end of your next turn.

**P056b** — for `death-payoff` the engine would bring:
**Spiteful Prankster** {2}{R} — Creature — Devil 3/2
> During your turn, this creature has first strike.
> Whenever another creature dies, this creature deals 1 damage to target player or planeswalker.

**P056c** — for `death-trigger` the engine would bring:
**Jet, Freedom Fighter** {2}{R/W}{R/W}{R/W} — Legendary Creature — Human Rebel Ally 3/1
> When Jet enters, he deals damage equal to the number of creatures you control to target creature an opponent controls.
> When Jet dies, put a +1/+1 counter on each of up to two target creatures.

**P056d** — for `death-trigger` the engine would bring:
**Selenia, the Cursed Heart** {4}{W}{B} — Legendary Creature — Angel Warrior 2/5
> Flying, lifelink
> If you would gain life, you gain twice that much life instead.
> When Selenia dies, create a legendary black Aura Curse enchantment token named Selenia's Curse attached to target opponent. The token has enchant player and "If enchanted player would lose life, they lose twice that much life instead."

**P056e** — for `tokens` the engine would bring:
**Suki, Kyoshi Warrior** {2}{G/W}{G/W} — Legendary Creature — Human Warrior Ally */4
> Suki's power is equal to the number of creatures you control.
> Whenever Suki attacks, create a 1/1 white Ally creature token that's tapped and attacking.

**P056f** — for `tokens` the engine would bring:
**Exhibition Magician** {2}{R} — Creature — Human Wizard 2/1
> When this creature enters, choose one —
> • Create a 1/1 green and white Citizen creature token.
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C057
**Bannerhide Krushok** {3}{G} — Creature — Beast 4/4
> Trample
> Reinforce 2—{1}{G} ({1}{G}, Discard this card: Put two +1/+1 counters on target creature.)
> Scavenge {5}{G}{G} ({5}{G}{G}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

The engine says it looks for: `discard`, `mill`

**P057a** — for `mill` the engine would bring:
**Platypus-Bear** {1}{G/U} — Creature — Platypus Bear 2/3
> Defender
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there is a Lesson card in your graveyard, this creature can attack as though it didn't have defender.

**P057b** — for `mill` the engine would bring:
**The Binding of the Titans** {1}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Each player mills three cards.
> II — Exile up to two target cards from graveyards. For each creature card exiled this way, you gain 1 life.
> III — Return target creature or land card from your graveyard to your hand.

**P057c** — for `discard` the engine would bring:
**Oblivious Bookworm** {G}{U} — Creature — Human Wizard 2/3
> At the beginning of your end step, you may draw a card. If you do, discard a card unless a permanent entered the battlefield face down under your control this turn or you turned a permanent face up this turn.

**P057d** — for `discard` the engine would bring:
**Urza's Tome** {2} — Artifact — Book
> {3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

---

### C058
**Rankle and Torbran** {1}{B}{B}{R}{R} — Legendary Creature — Faerie Dwarf 3/4
> Flying, first strike, haste
> Whenever Rankle and Torbran deals combat damage to a player or battle, choose any number —
> • Each player creates a Treasure token.
> • Each player sacrifices a creature of their choice.
> • If a source would deal damage to a player or battle this turn, it deals that much damage plus 2 instead.

The engine says it looks for: `tokens`, `death-trigger`

**P058a** — for `death-trigger` the engine would bring:
**Common Crook** {1}{B} — Creature — Human Rogue Villain 2/2
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P058b** — for `death-trigger` the engine would bring:
**Persistent Constrictor** {4}{B} — Creature — Zombie Snake 5/3
> At the beginning of each opponent's upkeep, they lose 1 life and you put a -1/-1 counter on up to one target creature they control.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P058c** — for `tokens` the engine would bring:
**Scurry of Gremlins** {2}{R}{W} — Enchantment
> When this enchantment enters, create two 1/1 red Gremlin creature tokens. Then you get an amount of {E} (energy counters) equal to the number of creatures you control.
> Pay {E}{E}{E}{E}: Creatures you control get +1/+0 and gain haste until end of turn.

**P058d** — for `tokens` the engine would bring:
**Convention Maro** {1}{G}{2/U}{2/R} — Legendary Creature — Elemental Gamer 3/3
> Whenever you cast a spell that [CHOICE A], create a green Elemental creature token named Maro with "This creature's power and toughness are each equal to the number of [CHOICE B]."
> — As you create your deck, choose an [A] and a [B] —
> • [A1] "is an Elemental" | [A2] "has a watermark or landscape orientation" | [A3] "targets a creature you control"
> • [B1] "cards in your hand" | [B2] "card types among cards in your graveyard" | [B3] "artists among nonland, nontoken permanents you control"

---

### C059
**Melek, Izzet Paragon** {4}{U}{R} — Legendary Creature — Weird Wizard 2/4
> Play with the top card of your library revealed.
> You may cast instant and sorcery spells from the top of your library.
> Whenever you cast an instant or sorcery spell from your library, copy it. You may choose new targets for the copy.

The engine says it looks for: `spells`, `top-manipulation`

**P059a** — for `top-manipulation` the engine would bring:
**Coming In Hot** {R} — Instant
> Target creature gets +1/+0 and gains first strike until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P059b** — for `top-manipulation` the engine would bring:
**Stitched Assistant** {2}{U} — Creature — Zombie 3/2
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, scry 1, then draw a card. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

**P059c** — for `spells` the engine would bring:
**Artistic Refusal** {4}{U}{U} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Choose one or both —
> • Counter target spell.
> • Draw two cards, then discard a card.

**P059d** — for `spells` the engine would bring:
**Lost Days** {4}{U} — Instant — Lesson
> The owner of target creature or enchantment puts it into their library second from the top or on the bottom. You create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C060
**Bond of Revival** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield. It gains haste until your next turn.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P060a** — for `graveyard` the engine would bring:
**Hunt for Specimens** {1}{B} — Sorcery
> Create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P060b** — for `graveyard` the engine would bring:
**Azra Oddsmaker** {1}{B}{R} — Creature — Azra Warrior 3/3
> At the beginning of combat on your turn, you may discard a card. If you do, choose a creature. Whenever that creature deals combat damage to a player this turn, you draw two cards.

**P060c** — for `mill` the engine would bring:
**Rejoin the Fight** {5}{B} — Sorcery
> Mill three cards. Then starting with the next opponent in turn order, each opponent chooses a creature card in your graveyard that hasn't been chosen. Return each card chosen this way to the battlefield under your control.

**P060d** — for `mill` the engine would bring:
**Altar of the Wretched // Wretched Bonemass** {2}{B} — Artifact // Creature — Skeleton Horror
> When this artifact enters, you may sacrifice a nontoken creature. If you do, draw X cards, then mill X cards, where X is that creature's power.
> Craft with one or more creatures {2}{B}{B}
> {2}{B}: Return this card from your graveyard to your hand. // Wretched Bonemass's power and toughness are each equal to the total power of the exiled cards used to craft it.
> This creature has flying as long as an exiled card used to craft it has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, protection, reach, trample, and vigilance.

**P060e** — for `has:creature+mv>=5` the engine would bring:
**Madame Masque** {4}{B} — Legendary Creature — Human Villain 3/2
> When Madame Masque enters, she connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you draw your second card each turn, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

**P060f** — for `has:creature+mv>=5` the engine would bring:
**Ankle Shanker** {2}{R}{W}{B} — Creature — Goblin Berserker 2/2
> Haste
> Whenever this creature attacks, creatures you control gain first strike and deathtouch until end of turn.

---

### C061
**Icon of Ancestry** {3} — Artifact
> As this artifact enters, choose a creature type.
> Creatures you control of the chosen type get +1/+1.
> {3}, {T}: Look at the top three cards of your library. You may reveal a creature card of the chosen type from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `tribe-any`

**P061a** — for `tribe-any` the engine would bring:
**Kavaron Turbodrone** {2}{R} — Artifact Creature — Robot Scout 2/3
> {T}: Target creature you control gets +1/+1 and gains haste until end of turn. Activate only as a sorcery.

**P061b** — for `tribe-any` the engine would bring:
**Savage Ventmaw** {4}{R}{G} — Creature — Dragon 4/4
> Flying
> Whenever this creature attacks, add {R}{R}{R}{G}{G}{G}. Until end of turn, you don't lose this mana as steps and phases end.

---

### C062
**Rhox Charger** {3}{G} — Creature — Rhino Soldier 3/3
> Trample
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

The engine says it looks for: `attacks-alone`

**P062a** — for `attacks-alone` the engine would bring:
**Waveskimmer Aven** {2}{G}{W}{U} — Creature — Bird Soldier 2/4
> Flying
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

**P062b** — for `attacks-alone` the engine would bring:
**Sigil of Valor** {2} — Artifact — Equipment
> Whenever equipped creature attacks alone, it gets +1/+1 until end of turn for each other creature you control.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C063
**Shabraz, the Skyshark** {3}{W}{U} — Legendary Creature — Shark Bird 3/3
> Partner with Brallin, Skyshark Rider
> Flying
> Whenever you draw a card, put a +1/+1 counter on Shabraz and you gain 1 life.
> {W/U}: Target Human gains flying until end of turn.

The engine says it looks for: `card:Brallin,_Skyshark_Rider`, `tribe-human`, `extra-draw`

**P063a** — for `extra-draw` the engine would bring:
**Library Larcenist** {2}{U} — Creature — Merfolk Rogue 1/2
> Whenever this creature attacks, draw a card.

**P063b** — for `extra-draw` the engine would bring:
**Dress Down** {1}{U} — Enchantment
> Flash
> When this enchantment enters, draw a card.
> Creatures lose all abilities.
> At the beginning of the end step, sacrifice this enchantment.

**P063c** — for `tribe-human` the engine would bring:
**Riddlesmith** {1}{U} — Creature — Human Artificer 2/1
> Whenever you cast an artifact spell, you may draw a card. If you do, discard a card.

**P063d** — for `tribe-human` the engine would bring:
**Moonblade Shinobi** {3}{U} — Creature — Human Ninja 3/2
> Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, create a 1/1 blue Illusion creature token with flying.

**P063e** — for `card:Brallin,_Skyshark_Rider` the engine would bring:
**Brallin, Skyshark Rider** {3}{R} — Legendary Creature — Human Shaman 3/3
> Partner with Shabraz, the Skyshark (When this creature enters, target player may put Shabraz into their hand from their library, then shuffle.)
> Whenever you discard a card, put a +1/+1 counter on Brallin and it deals 1 damage to each opponent.
> {R}: Target Shark gains trample until end of turn.

---

### C064
**Locutus, the One Who Speaks** {W}{B} — Legendary Artifact Creature — Borg 1/1
> Artifact creatures you control get +1/+1.
> {W}{B}, Discard this card: It deals 2 damage to target creature. You gain 2 life.

The engine says it looks for: `has:artifact+creature`

**P064a** — for `has:artifact+creature` the engine would bring:
**Spire Golem** {6} — Artifact Creature — Golem 2/4
> Affinity for Islands (This spell costs {1} less to cast for each Island you control.)
> Flying

**P064b** — for `has:artifact+creature` the engine would bring:
**Myr Scrapling** {1} — Artifact Creature — Myr 1/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.

---

### C065
**Shadewing Laureate** {W}{W/B}{B} — Creature — Human Warlock 2/2
> Flying
> Whenever another creature you control with flying dies, put a +1/+1 counter on target creature you control.

The engine says it looks for: `fliers`, `sac-outlet`

**P065a** — for `fliers` the engine would bring:
**Vampire Sovereign** {3}{B}{B} — Creature — Vampire Noble 3/4
> Flying
> When this creature enters, target opponent loses 3 life and you gain 3 life.

**P065b** — for `fliers` the engine would bring:
**Emissary of the Sleepless** {4}{W} — Creature — Spirit 2/4
> Flying
> When this creature enters, if a creature died this turn, create a 1/1 white Spirit creature token with flying.

**P065c** — for `sac-outlet` the engine would bring:
**Dockside Chef** {B} — Enchantment Creature — Human Citizen 1/2
> {1}{B}, Sacrifice an artifact or creature: Draw a card.

**P065d** — for `sac-outlet` the engine would bring:
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

---

### C066
**Sokka, Tenacious Tactician** {1}{U}{R}{W} — Legendary Creature — Human Warrior Ally 3/3
> Menace, prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Other Allies you control have menace and prowess.
> Whenever you cast a noncreature spell, create a 1/1 white Ally creature token.

The engine says it looks for: `noncreature`

**P066a** — for `noncreature` the engine would bring:
**Riverguard's Reflexes** {1}{W} — Instant
> Target creature gets +2/+2 and gains first strike until end of turn. Untap it.

**P066b** — for `noncreature` the engine would bring:
**Artful Dodge** {U} — Sorcery
> Target creature can't be blocked this turn.
> Flashback {U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C067
**Ringwraiths** {4}{B}{B} — Creature — Wraith Knight 5/5
> When this creature enters, target creature an opponent controls gets -3/-3 until end of turn. If that creature is legendary, its controller loses 3 life.
> When the Ring tempts you, return this card from your graveyard to your hand.

The engine says it looks for: `discard`, `mill`, `ring`

**P067a** — for `ring` the engine would bring:
**Gollum's Bite** {B} — Instant
> Target creature gets -2/-2 until end of turn.
> {3}{B}, Exile this card from your graveyard: The Ring tempts you. Activate only as a sorcery.

**P067b** — for `ring` the engine would bring:
**Gollum, Patient Plotter** {1}{B} — Legendary Creature — Halfling Horror 3/1
> When Gollum leaves the battlefield, the Ring tempts you.
> {B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

**P067c** — for `mill` the engine would bring:
**Corpse Appraiser** {U}{B}{R} — Creature — Vampire Rogue 3/3
> When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

**P067d** — for `mill` the engine would bring:
**Renegade Reaper** {2}{B} — Creature — Angel Berserker 2/3
> Flying
> When this creature enters, mill four cards. If at least one Angel card is milled this way, you gain 4 life. (To mill a card, put the top card of your library into your graveyard.)

**P067e** — for `discard` the engine would bring:
**Putrid Imp** {B} — Creature — Zombie Imp 1/1
> Discard a card: This creature gains flying until end of turn.
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and can't block.

**P067f** — for `discard` the engine would bring:
**Katara, Seeking Revenge** {3}{U/B} — Legendary Creature — Human Warrior Ally 3/3
> As an additional cost to cast this spell, you may waterbend {2}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
> When Katara enters, draw a card, then discard a card unless her additional cost was paid.
> Katara gets +1/+1 for each Lesson card in your graveyard.

---

### C068
**Ambush Paratrooper** {1}{W} — Creature — Human Soldier 1/2
> Flash
> Flying
> {5}: Creatures you control get +1/+1 until end of turn.

The engine says it looks for: `tokens`

**P068a** — for `tokens` the engine would bring:
**Angel of Invention** {3}{W}{W} — Creature — Angel 2/1
> Flying, vigilance, lifelink
> Fabricate 2 (When this creature enters, put two +1/+1 counters on it or create two 1/1 colorless Servo artifact creature tokens.)
> Other creatures you control get +1/+1.

**P068b** — for `tokens` the engine would bring:
**Sunspire Gatekeepers** {3}{W} — Creature — Human Soldier 2/4
> When this creature enters, if you control two or more Gates, create a 2/2 white Knight creature token with vigilance.

---

### C069
**Lost in Memories** {1}{R} — Enchantment — Aura
> Flash
> Enchant creature you control
> Enchanted creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost." (You may cast that card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `spells`

**P069a** — for `spells` the engine would bring:
**Twinferno** {1}{R} — Instant
> Choose one —
> • When you cast your next instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
> • Target creature you control gains double strike until end of turn. (It deals both first-strike and regular combat damage.)

**P069b** — for `spells` the engine would bring:
**Infuriate** {R} — Instant
> Target creature gets +3/+2 until end of turn.

---

### C070
**Unctus, Grand Metatect** {1}{U}{U} — Legendary Artifact Creature — Phyrexian Vedalken 2/4
> Other blue creatures you control have "Whenever this creature becomes tapped, draw a card, then discard a card."
> Other artifact creatures you control get +1/+1.
> {U/P}: Until end of turn, target creature you control becomes a blue artifact in addition to its other colors and types. Activate only as a sorcery. ({U/P} can be paid with either {U} or 2 life.)

The engine says it looks for: `artifacts`, `has:creature+blue`, `has:artifact+creature`, `graveyard-ability`

**P070a** — for `has:creature+blue` the engine would bring:
**Benthic Criminologists** {4}{U} — Creature — Merfolk Wizard 4/5
> Whenever this creature enters or attacks, you may sacrifice an artifact. If you do, draw a card.

**P070b** — for `has:creature+blue` the engine would bring:
**Zur, Eternal Schemer** {W}{U}{B} — Legendary Creature — Human Wizard 1/4
> Flying
> Enchantment creatures you control have deathtouch, lifelink, and hexproof.
> {1}{W}: Target non-Aura enchantment you control becomes a creature in addition to its other types and has base power and base toughness each equal to its mana value.

**P070c** — for `graveyard-ability` the engine would bring:
**Beetle, Legacy Criminal** {3}{U} — Legendary Creature — Human Rogue Villain 3/3
> Flying
> {1}{U}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. It gains flying until end of turn. Activate only as a sorcery.

**P070d** — for `graveyard-ability` the engine would bring:
**Mystic Retrieval** {3}{U} — Sorcery
> Return target instant or sorcery card from your graveyard to your hand.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P070e** — for `artifacts` the engine would bring:
**Invasion of Ravnica // Guildpact Paragon** {5} — Battle — Siege // Artifact Creature — Construct
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, exile target nonland permanent an opponent controls that isn't exactly two colors. // Whenever you cast a spell that's exactly two colors, look at the top six cards of your library. You may reveal a card that's exactly two colors from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P070f** — for `artifacts` the engine would bring:
**Wizard's Spellbook** {5}{U}{U} — Artifact — Book
> {T}: Exile target instant or sorcery card from a graveyard. Roll a d20. Activate only as a sorcery.
> 1—9 | Copy that card. You may cast the copy.
> 10—19 | Copy that card. You may cast the copy by paying {1} rather than paying its mana cost.
> 20 | Copy each card exiled with this artifact. You may cast any number of the copies without paying their mana costs.
