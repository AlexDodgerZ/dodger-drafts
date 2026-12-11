# Pairing audit cycle-016b, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-016b/A3.txt.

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

### C121
**Vengeful Townsfolk** {2}{W} — Creature — Human Citizen 3/3
> Whenever one or more other creatures you control die, put a +1/+1 counter on this creature.

The engine says it looks for: `sac-outlet`, `tokens`

**P121a** — for `sac-outlet` the engine would bring:
**Blasting Station** {3} — Artifact
> {T}, Sacrifice a creature: This artifact deals 1 damage to any target.
> Whenever a creature enters, you may untap this artifact.

**P121b** — for `sac-outlet` the engine would bring:
**Commissar Severina Raine** {1}{W}{B} — Legendary Creature — Human Soldier 2/2
> Leading from the Front — Whenever Commissar Severina Raine attacks, each opponent loses X life, where X is the number of other attacking creatures.
> Summary Execution — {2}, Sacrifice another creature: You gain 2 life and draw a card.

**P121c** — for `tokens` the engine would bring:
**Imperial Oath** {5}{W} — Sorcery
> Create three 2/2 white Samurai creature tokens with vigilance. Scry 3.

**P121d** — for `tokens` the engine would bring:
**Carrot Cake** {1}{W} — Artifact — Food
> When this artifact enters and when you sacrifice it, create a 1/1 white Rabbit creature token and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {2}, {T}, Sacrifice this artifact: You gain 3 life.

---

### C122
**Gyre Sage** {1}{G} — Creature — Elf Druid 1/2
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
> {T}: Add {G} for each +1/+1 counter on this creature.

The engine says it looks for: `counters`, `mana-sink`

**P122a** — for `counters` the engine would bring:
**Guardian Gladewalker** {1}{G} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> When this creature enters, put a +1/+1 counter on target creature.

**P122b** — for `counters` the engine would bring:
**Spike Feeder** {1}{G}{G} — Creature — Spike 0/0
> This creature enters with two +1/+1 counters on it.
> {2}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on target creature.
> Remove a +1/+1 counter from this creature: You gain 2 life.

**P122c** — for `mana-sink` the engine would bring:
**Ledev Champion** {1}{G}{W} — Creature — Elf Knight 2/2
> Whenever this creature attacks, you may tap any number of untapped creatures you control. This creature gets +1/+1 until end of turn for each creature tapped this way.
> {3}{G}{W}: Create a 1/1 white Soldier creature token with lifelink.

**P122d** — for `mana-sink` the engine would bring:
**Arwen Undómiel** {G}{U} — Legendary Creature — Elf Noble 2/2
> Whenever you scry, put a +1/+1 counter on target creature.
> {4}{G}{U}: Scry 2.

---

### C123
**Phlage, Titan of Fire's Fury** {1}{R}{W} — Legendary Creature — Elder Giant 6/6
> When Phlage enters, sacrifice it unless it escaped.
> Whenever Phlage enters or attacks, it deals 3 damage to any target and you gain 3 life.
> Escape—{R}{R}{W}{W}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P123a** — for `mill` the engine would bring:
**Mole Module** {5} — Artifact — Vehicle 6/6
> Menace
> Whenever this Vehicle deals combat damage to a player, mill four cards. You may put a permanent card from among them onto the battlefield.
> Crew 2

**P123b** — for `mill` the engine would bring:
**Kirol, History Buff // Pack a Punch** {R}{W} // {1}{R}{W} — Legendary Creature — Vampire Cleric // Sorcery 2/3
> Whenever one or more cards leave your graveyard, Kirol becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill a card. Put two +1/+1 counters on target creature. It gains trample until end of turn.

**P123c** — for `discard` the engine would bring:
**Mageta the Lion** {3}{W}{W} — Legendary Creature — Human Spellshaper 3/3
> {2}{W}{W}, {T}, Discard two cards: Destroy all creatures except for Mageta. Those creatures can't be regenerated.

**P123d** — for `discard` the engine would bring:
**Mercurial Chemister** {3}{U}{R} — Creature — Human Wizard 2/3
> {U}, {T}: Draw two cards.
> {R}, {T}, Discard a card: This creature deals damage to target creature equal to the discarded card's mana value.

**P123e** — for `graveyard` the engine would bring:
**Coastal Bulwark** {2} — Artifact Creature — Wall 1/3
> Defender
> This creature gets +2/+0 as long as you control an Island.
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

**P123f** — for `graveyard` the engine would bring:
**Rummaging Goblin** {2}{R} — Creature — Goblin Rogue 1/1
> {T}, Discard a card: Draw a card.

---

### C124
**Kamber, the Plunderer** {3}{B} — Legendary Creature — Vampire Rogue 3/4
> Partner with Laurine, the Diversion (When this creature enters, target player may put Laurine into their hand from their library, then shuffle.)
> Lifelink
> Whenever a creature an opponent controls dies, you gain 1 life and create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

The engine says it looks for: `removal`

**P124a** — for `removal` the engine would bring:
**Scarblade Elite** {B}{B} — Creature — Elf Assassin 2/2
> {T}, Exile an Assassin card from your graveyard: Destroy target creature.

**P124b** — for `removal` the engine would bring:
**Darigaaz's Charm** {B}{R}{G} — Instant
> Choose one —
> • Return target creature card from your graveyard to your hand.
> • Darigaaz's Charm deals 3 damage to any target.
> • Target creature gets +3/+3 until end of turn.

---

### C125
**Elim Garak, Simple Tailor** {2}{B} — Legendary Creature — Cardassian Rogue 3/3
> Menace
> Whenever you face a dilemma, each opponent loses 2 life and you gain 2 life. (You face a dilemma as you choose one or more modes for a spell or ability.)

The engine says it looks for: `modal`

**P125a** — for `modal` the engine would bring:
**Archenemy's Charm** {B}{B}{B} — Instant
> Choose one —
> • Exile target creature or planeswalker.
> • Return one or two target creature and/or planeswalker cards from your graveyard to your hand.
> • Put two +1/+1 counters on target creature you control. It gains lifelink until end of turn.

**P125b** — for `modal` the engine would bring:
**Dromar's Charm** {W}{U}{B} — Instant
> Choose one —
> • You gain 5 life.
> • Counter target spell.
> • Target creature gets -2/-2 until end of turn.

---

### C126
**Combat Research** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "Whenever this creature deals combat damage to a player, draw a card."
> As long as enchanted creature is legendary, it gets +1/+1 and has ward {1}. (Whenever enchanted creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)

The engine says it looks for: `fliers`

**P126a** — for `fliers` the engine would bring:
**Threnody Singer** {1}{U} — Creature — Siren 1/3
> Flash
> Flying
> When this creature enters, target creature an opponent controls gets -X/-0 until end of turn, where X is your devotion to blue. (Each {U} in the mana costs of permanents you control counts toward your devotion to blue.)

**P126b** — for `fliers` the engine would bring:
**Pseudodragon Familiar** {2}{U} — Creature — Dragon 2/1
> Flying
> {2}{U}: Target creature gains flying until end of turn.

---

### C127
**High Alert** {1}{W}{U} — Enchantment
> Each creature you control assigns combat damage equal to its toughness rather than its power.
> Creatures you control can attack as though they didn't have defender.
> {2}{W}{U}: Untap target creature.

The engine says it looks for: `defender`, `high-toughness`, `tap-ability`

**P127a** — for `tap-ability` the engine would bring:
**Gliding Licid** {2}{U} — Creature — Licid 2/2
> {U}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {U} to end this effect.
> Enchanted creature has flying.

**P127b** — for `tap-ability` the engine would bring:
**Towashi Guide-Bot** {4} — Artifact Creature — Construct 2/1
> When this creature enters, put a +1/+1 counter on target creature you control.
> {4}, {T}: Draw a card. This ability costs {1} less to activate for each modified creature you control. (Equipment, Auras you control, and counters are modifications.)

**P127c** — for `defender` the engine would bring:
**Pride Guardian** {W} — Creature — Cat Monk 0/3
> Defender
> Whenever this creature blocks, you gain 3 life.

**P127d** — for `defender` the engine would bring:
**Hightide Hermit** {4}{U} — Creature — Crab 4/4
> Defender
> When this creature enters, you get {E}{E}{E}{E} (four energy counters).
> Pay {E}{E}: This creature can attack this turn as though it didn't have defender.

**P127e** — for `high-toughness` the engine would bring:
**Wispdrinker Vampire** {2}{W}{B} — Creature — Vampire Rogue 2/4
> Flying
> Whenever another creature you control with power 2 or less enters, each opponent loses 1 life and you gain 1 life.
> {5}{W}{B}: Creatures you control with power 2 or less gain deathtouch and lifelink until end of turn.

**P127f** — for `high-toughness` the engine would bring:
**Ledev Guardian** {3}{W} — Creature — Human Knight 2/4
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)

---

### C128
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `poison`, `sac-outlet`, `counters`, `buff`

**P128a** — for `poison` the engine would bring:
**Flensing Raptor** {2}{W} — Creature — Phyrexian Bird 2/2
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, another target creature you control with toxic gets +1/+1 and gains flying until end of turn.

**P128b** — for `poison` the engine would bring:
**Phyrexian Hydra** {3}{G}{G} — Creature — Phyrexian Hydra 7/7
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> If damage would be dealt to this creature, prevent that damage. Put a -1/-1 counter on this creature for each 1 damage prevented this way.

**P128c** — for `counters` the engine would bring:
**Memory Worm** {1}{R} — Creature — Alien Worm 1/1
> Paradox — Whenever you cast a spell from anywhere other than your hand, this creature deals 2 damage to target player. That player discards a card, then draws a card. Put a +1/+1 counter on this creature.

**P128d** — for `counters` the engine would bring:
**Cuboid Colony** {G}{U} — Creature — Insect 1/1
> Flash
> Flying, trample
> Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)

**P128e** — for `sac-outlet` the engine would bring:
**Bartolomé del Presidio** {W}{B} — Legendary Creature — Vampire Knight 2/1
> Sacrifice another creature or artifact: Put a +1/+1 counter on Bartolomé del Presidio.

**P128f** — for `sac-outlet` the engine would bring:
**Unrooted Ancestor** {2}{B} — Creature — Spirit Cleric 3/2
> Flash
> {1}, Sacrifice another creature: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)

---

### C129
**Undead Servant** {3}{B} — Creature — Zombie 3/2
> When this creature enters, create a 2/2 black Zombie creature token for each card named Undead Servant in your graveyard.

The engine says it looks for: `card:Undead_Servant`

(no card in the pool supplies `card:Undead_Servant`)

---

### C130
**Arbiter of Woe** {4}{B}{B} — Creature — Demon 5/4
> As an additional cost to cast this spell, sacrifice a creature.
> Flying
> When this creature enters, each opponent discards a card and loses 2 life. You draw a card and gain 2 life.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P130a** — for `death-payoff` the engine would bring:
**Garna, Bloodfist of Keld** {1}{B}{R}{R} — Legendary Creature — Human Berserker 4/3
> Whenever another creature you control dies, draw a card if it was attacking. Otherwise, Garna deals 1 damage to each opponent.

**P130b** — for `death-payoff` the engine would bring:
**Dross Harvester** {1}{B}{B} — Creature — Horror 4/4
> Protection from white
> At the beginning of your end step, you lose 4 life.
> Whenever a creature dies, you gain 2 life.

**P130c** — for `death-trigger` the engine would bring:
**Nocturnal Feeder** {2}{B} — Creature — Vampire Rogue 2/1
> Flying
> When this creature dies, each opponent loses 2 life and you gain 2 life.

**P130d** — for `death-trigger` the engine would bring:
**Imperious Oligarch** {W}{B} — Creature — Human Cleric 2/1
> Vigilance
> Afterlife 1 (When this creature dies, create a 1/1 white and black Spirit creature token with flying.)

**P130e** — for `tokens` the engine would bring:
**Marionette Master** {4}{B}{B} — Creature — Human Artificer 1/3
> Fabricate 3 (When this creature enters, put three +1/+1 counters on it or create three 1/1 colorless Servo artifact creature tokens.)
> Whenever an artifact you control is put into a graveyard from the battlefield, target opponent loses life equal to this creature's power.

**P130f** — for `tokens` the engine would bring:
**Bitterblossom** {1}{B} — Kindred Enchantment — Faerie
> At the beginning of your upkeep, you lose 1 life and create a 1/1 black Faerie Rogue creature token with flying.

---

### C131
**Teysa Karlov** {2}{W}{B} — Legendary Creature — Human Advisor 2/4
> If a creature dying causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
> Creature tokens you control have vigilance and lifelink.

The engine says it looks for: `tokens`, `death-trigger`

**P131a** — for `death-trigger` the engine would bring:
**Steadfast Sentry** {2}{W} — Creature — Human Soldier 3/2
> Vigilance (Attacking doesn't cause this creature to tap.)
> When this creature dies, put a +1/+1 counter on target creature you control.

**P131b** — for `death-trigger` the engine would bring:
**Eyeblight Cullers** {4}{B} — Creature — Elf Warrior 3/3
> When this creature dies, create three 1/1 green Elf Warrior creature tokens, then mill three cards. (Put the top three cards of your library into your graveyard.)

**P131c** — for `tokens` the engine would bring:
**Kykar, Wind's Fury** {1}{U}{R}{W} — Legendary Creature — Bird Wizard 3/3
> Flying
> Whenever you cast a noncreature spell, create a 1/1 white Spirit creature token with flying.
> Sacrifice a Spirit: Add {R}.

**P131d** — for `tokens` the engine would bring:
**Riders of Rohan** {3}{R}{W} — Creature — Human Knight 4/4
> When this creature enters, create two 2/2 red Human Knight creature tokens with trample and haste.
> Dash {4}{R}{W} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

---

### C132
**Gran Pulse Ochu** {G} — Creature — Plant Beast 1/1
> Deathtouch
> {8}: Until end of turn, this creature gets +1/+1 for each permanent card in your graveyard.

The engine says it looks for: `graveyard`, `mill`

**P132a** — for `graveyard` the engine would bring:
**Greater Mossdog** {3}{G} — Creature — Plant Dog 3/3
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P132b** — for `graveyard` the engine would bring:
**Mulch** {1}{G} — Sorcery
> Reveal the top four cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.

**P132c** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P132d** — for `mill` the engine would bring:
**Ostrich-Horse** {2}{G} — Creature — Bird Horse 3/1
> When this creature enters, mill three cards. You may put a land card from among them into your hand. If you don't, put a +1/+1 counter on this creature. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C133
**Cult of the Waxing Moon** {4}{G} — Creature — Human Shaman 5/4
> Whenever a permanent you control transforms into a non-Human creature, create a 2/2 green Wolf creature token.

The engine says it looks for: `transform`

**P133a** — for `transform` the engine would bring:
**Jade Seedstones // Jadeheart Attendant** {3}{G} — Artifact // Artifact Creature — Golem
> When this artifact enters, distribute three +1/+1 counters among one, two, or three target creatures you control.
> Craft with creature {5}{G}{G} ({5}{G}{G}, Exile this artifact, Exile a creature you control or a creature card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this creature enters, you gain life equal to the mana value of the exiled card used to craft it.

**P133b** — for `transform` the engine would bring:
**Harvest Hand // Scrounged Scythe** {3} — Artifact Creature — Scarecrow // Artifact — Equipment 2/2
> When this creature dies, return it to the battlefield transformed under your control. // Equipped creature gets +1/+1.
> As long as equipped creature is a Human, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C134
**Abzan Monument** {2} — Artifact
> When this artifact enters, search your library for a basic Plains, Swamp, or Forest card, reveal it, put it into your hand, then shuffle.
> {1}{W}{B}{G}, {T}, Sacrifice this artifact: Create an X/X white Spirit creature token, where X is the greatest toughness among creatures you control. Activate only as a sorcery.

The engine says it looks for: `high-toughness`

**P134a** — for `high-toughness` the engine would bring:
**Zhao, Ruthless Admiral** {2}{B/R}{B/R} — Legendary Creature — Human Soldier 3/4
> Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
> Whenever you sacrifice another permanent, creatures you control get +1/+0 until end of turn.

**P134b** — for `high-toughness` the engine would bring:
**Loxodon Battle Priest** {4}{W} — Creature — Elephant Cleric 3/5
> At the beginning of combat on your turn, put a +1/+1 counter on another target creature you control.

---

### C135
**Gravity Negator** {3}{U} — Creature — Eldrazi Drone 2/3
> Devoid (This card has no color.)
> Flying
> Whenever this creature attacks, you may pay {C}. If you do, another target creature gains flying until end of turn. ({C} represents colorless mana.)

The engine says it looks for: `colorless-mana`, `saboteur`

**P135a** — for `colorless-mana` the engine would bring:
**Elementalist's Palette** {3} — Artifact
> Whenever you cast a spell with {X} in its mana cost, put two charge counters on this artifact.
> {T}: Add one mana of any color.
> {T}: Add {C} for each charge counter on this artifact. Spend this mana only on costs that contain {X}.

**P135b** — for `colorless-mana` the engine would bring:
**Sage of the Unknowable** {1}{U} — Creature — Human Wizard 0/4
> {T}: Add {C}. Spend this mana only to cast a colorless spell or to activate an ability.

**P135c** — for `saboteur` the engine would bring:
**Thrummingbird** {1}{U} — Creature — Phyrexian Bird Horror 1/1
> Flying
> Whenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P135d** — for `saboteur` the engine would bring:
**Bilbo, Luckwearer // Burglar's Plot** {1}{U} // {4}{U} — Legendary Creature — Halfling Rogue // Sorcery — Adventure 1/1
> Bilbo can't be blocked.
> Whenever Bilbo deals combat damage to a player, draw a card, then discard a card. // Exchange control of two target nonland permanents that share a card type. (Then exile this card. You may cast the creature later from exile.)

---

### C136
**Doctor Jane Foster** {3}{W} — Legendary Creature — Human Doctor 2/3
> Vigilance (Attacking doesn't cause this creature to tap.)
> When Doctor Jane Foster enters, return target creature card with mana value 3 or less from your graveyard to your hand. If you gained life this turn, return that card to the battlefield instead.

The engine says it looks for: `graveyard`, `lifegain`

**P136a** — for `graveyard` the engine would bring:
**Phantatog** {1}{W}{U} — Creature — Atog 1/2
> Sacrifice an enchantment: This creature gets +1/+1 until end of turn.
> Discard a card: This creature gets +1/+1 until end of turn.

**P136b** — for `graveyard` the engine would bring:
**Seasoned Hallowblade** {1}{W} — Creature — Human Warrior 3/1
> Discard a card: Tap this creature. It gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P136c** — for `lifegain` the engine would bring:
**Prayer of Binding** {3}{W} — Enchantment
> Flash
> When this enchantment enters, exile up to one target nonland permanent an opponent controls until this enchantment leaves the battlefield. You gain 2 life.

**P136d** — for `lifegain` the engine would bring:
**Jeskai Shrinekeeper** {2}{U}{R}{W} — Creature — Dragon 3/3
> Flying, haste
> Whenever this creature deals combat damage to a player, you gain 1 life and draw a card.

---

### C137
**Immersturm Predator** {2}{B}{R} — Creature — Vampire Dragon 3/3
> Flying
> Whenever this creature becomes tapped, exile up to one target card from a graveyard and put a +1/+1 counter on this creature.
> Sacrifice another creature: This creature gains indestructible until end of turn. Tap it.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`, `vehicles`

**P137a** — for `tokens` the engine would bring:
**Currency Converter** {1} — Artifact
> Whenever you discard a card, you may exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {T}: Put a card exiled with this artifact into its owner's graveyard. If it's a land card, create a Treasure token. If it's a nonland card, create a 2/2 black Rogue creature token.

**P137b** — for `tokens` the engine would bring:
**Foggy Swamp Spirit Keeper** {1}{U}{B} — Creature — Human Druid Ally 2/4
> Lifelink
> Whenever you draw your second card each turn, create a 1/1 colorless Spirit creature token with "This token can't block or be blocked by non-Spirit creatures."

**P137c** — for `death-payoff` the engine would bring:
**Sarcophagus, Ship of the Dead** {2}{R} — Legendary Artifact — Spacecraft 4/4
> Other creatures you control get +1/+0.
> Whenever a creature dies, if Sarcophagus isn't a creature, put a charge counter on it.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
> 10+ | Flying

**P137d** — for `death-payoff` the engine would bring:
**Reaper of the Wilds** {2}{B}{G} — Creature — Gorgon 4/5
> Whenever another creature dies, scry 1.
> {B}: This creature gains deathtouch until end of turn.
> {1}{G}: This creature gains hexproof until end of turn.

**P137e** — for `death-trigger` the engine would bring:
**Noxious Dragon** {4}{B}{B} — Creature — Dragon 4/4
> Flying
> When this creature dies, you may destroy target creature with mana value 3 or less.

**P137f** — for `death-trigger` the engine would bring:
**Raffine's Silencer** {2}{B} — Creature — Human Assassin 1/1
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> When this creature dies, target creature an opponent controls gets -X/-X until end of turn, where X is this creature's power.

---

### C138
**Havengul Lich** {3}{U}{B} — Creature — Zombie Wizard 4/4
> {1}: You may cast target creature card in a graveyard this turn. When you cast it this turn, this creature gains all activated abilities of that card until end of turn.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P138a** — for `mill` the engine would bring:
**Merfolk Secretkeeper // Venture Deeper** {U} // {U} — Creature — Merfolk Wizard // Sorcery — Adventure 0/4
>  // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

**P138b** — for `mill` the engine would bring:
**Master Pakku** {1}{U} — Legendary Creature — Human Advisor Ally 1/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever Master Pakku becomes tapped, target player mills X cards, where X is the number of Lesson cards in your graveyard. (They put the top X cards of their library into their graveyard.)

**P138c** — for `discard` the engine would bring:
**Valentina Allegra de Fontaine** {2}{B} — Legendary Creature — Human Spy Villain 2/3
> Other Villains you control are Heroes in addition to their other types.
> {T}: Target Hero you control connives. Activate only as a sorcery. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P138d** — for `discard` the engine would bring:
**Bloodsoaked Altar** {4}{B}{B} — Artifact
> {T}, Pay 2 life, Discard a card, Sacrifice a creature: Create a 5/5 black Demon creature token with flying. Activate only as a sorcery.

**P138e** — for `graveyard` the engine would bring:
**Grafted Skullcap** {4} — Artifact
> At the beginning of your draw step, draw an additional card.
> At the beginning of your end step, discard your hand.

**P138f** — for `graveyard` the engine would bring:
**Enhanced Awareness** {4}{U} — Instant
> Draw three cards, then discard a card.

---

### C139
**Ooze Garden** {1}{G} — Enchantment
> {1}{G}, Sacrifice a non-Ooze creature: Create an X/X green Ooze creature token, where X is the sacrificed creature's power. Activate only as a sorcery.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice`, `death-payoff`

**P139a** — for `death-trigger` the engine would bring:
**Canopy Stalker** {3}{G} — Creature — Cat 4/2
> This creature must be blocked if able.
> When this creature dies, you gain 1 life for each creature that died this turn.

**P139b** — for `death-trigger` the engine would bring:
**Servant of the Scale** {G} — Creature — Human Soldier 0/0
> This creature enters with a +1/+1 counter on it.
> When this creature dies, put X +1/+1 counters on target creature you control, where X is the number of +1/+1 counters on this creature.

**P139c** — for `death-payoff` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P139d** — for `death-payoff` the engine would bring:
**Thijarian Witness** {1}{G} — Creature — Alien Cleric 0/4
> Flash
> Bear Witness — Whenever another creature dies, if it was attacking or blocking alone, exile it and investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P139e** — for `tokens` the engine would bring:
**Scout the Wilderness** {2}{G} — Sorcery
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. If this spell was kicked, create two 1/1 white Soldier creature tokens.

**P139f** — for `tokens` the engine would bring:
**Selvala's Charge** {4}{G} — Sorcery
> Parley — Each player reveals the top card of their library. For each nonland card revealed this way, you create a 3/3 green Elephant creature token. Then each player draws a card.

---

### C140
**Entomber Exarch** {2}{B}{B} — Creature — Phyrexian Cleric 2/2
> When this creature enters, choose one —
> • Return target creature card from your graveyard to your hand.
> • Target opponent reveals their hand. You choose a noncreature card from it. That player discards that card.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P140a** — for `discard` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P140b** — for `discard` the engine would bring:
**Doom Foretold** {2}{W}{B} — Enchantment
> At the beginning of each player's upkeep, that player sacrifices a nonland, nontoken permanent of their choice. If that player can't, they discard a card, they lose 2 life, you draw a card, you gain 2 life, you create a 2/2 white Knight creature token with vigilance, then you sacrifice this enchantment.

**P140c** — for `graveyard` the engine would bring:
**Grixis Battlemage** {2}{B} — Creature — Human Wizard 2/2
> {U}, {T}: Draw a card, then discard a card.
> {R}, {T}: Target creature can't block this turn.

**P140d** — for `graveyard` the engine would bring:
**Necromancer's Familiar** {3}{B} — Creature — Bird Spirit 3/1
> Flying
> Hellbent — This creature has lifelink as long as you have no cards in hand.
> {B}, Discard a card: This creature gains indestructible until end of turn. Tap it.

**P140e** — for `mill` the engine would bring:
**Tasigur, the Golden Fang** {5}{B} — Legendary Creature — Human Shaman 4/5
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> {2}{G/U}{G/U}: Mill two cards, then return a nonland card of an opponent's choice from your graveyard to your hand.

**P140f** — for `mill` the engine would bring:
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

---

### C141
**Spawnwrithe** {2}{G} — Creature — Elemental 2/2
> Trample
> Whenever this creature deals combat damage to a player, create a token that's a copy of this creature.

The engine says it looks for: `evasion-granting`

**P141a** — for `evasion-granting` the engine would bring:
**Saddle of the Cavalier** {2}{G} — Artifact — Equipment
> Equipped creature gets +3/+3 and can't be blocked by creatures with power 3 or less.
> Equip {3}

**P141b** — for `evasion-granting` the engine would bring:
**Ana Disciple** {G} — Creature — Human Wizard 1/1
> {U}, {T}: Target creature gains flying until end of turn.
> {B}, {T}: Target creature gets -2/-0 until end of turn.

---

### C142
**Jagged Poppet** {1}{B}{R} — Creature — Ogre Warrior 3/4
> Whenever this creature is dealt damage, discard that many cards.
> Hellbent — Whenever this creature deals combat damage to a player, if you have no cards in hand, that player discards cards equal to the damage.

The engine says it looks for: `evasion-granting`, `discard`, `graveyard-ability`

**P142a** — for `evasion-granting` the engine would bring:
**Firefist Striker** {1}{R} — Creature — Human Soldier 2/1
> Battalion — Whenever this creature and at least two other creatures attack, target creature can't block this turn.

**P142b** — for `evasion-granting` the engine would bring:
**Lore, Positronic Provocateur** {1}{U/B}{U/B} — Legendary Artifact Creature — Android Rogue 2/3
> When Lore enters, choose one —
> • Target creature gets +1/+0 until end of turn and can't be blocked this turn.
> • Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P142c** — for `discard` the engine would bring:
**Seize the Spoils** {2}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P142d** — for `discard` the engine would bring:
**Rise of Extus** {4}{W/B}{W/B} — Sorcery
> Exile target creature. Exile up to one target instant or sorcery card from a graveyard.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P142e** — for `graveyard-ability` the engine would bring:
**Electric Revelation** {2}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

**P142f** — for `graveyard-ability` the engine would bring:
**Leering Onlooker** {1}{B} — Creature — Vampire 1/3
> Flying
> {2}{B}{B}, Exile this card from your graveyard: Create two tapped 1/1 black Bat creature tokens with flying.

---

### C143
**Herald of Kozilek** {1}{U}{R} — Creature — Eldrazi Drone 2/4
> Devoid (This card has no color.)
> Colorless spells you cast cost {1} less to cast.

The engine says it looks for: `colorless`

**P143a** — for `colorless` the engine would bring:
**Soultether Golem** {2} — Artifact Creature — Golem 3/3
> Vanishing 1 (This creature enters with a time counter on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
> Whenever another creature you control enters, put a time counter on this creature.

**P143b** — for `colorless` the engine would bring:
**Halo Scarab** {2} — Artifact Creature — Insect 2/1
> {2}, Exile this card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C144
**Village Rites** {B} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Draw two cards.

The engine says it looks for: `tokens`, `death-trigger`, `death-payoff`

**P144a** — for `death-trigger` the engine would bring:
**Soulcage Fiend** {1}{B}{B} — Creature — Demon 3/2
> When this creature dies, each player loses 3 life.

**P144b** — for `death-trigger` the engine would bring:
**Festering Newt** {B} — Creature — Salamander 1/1
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn. That creature gets -4/-4 instead if you control a creature named Bogbrew Witch.

**P144c** — for `death-payoff` the engine would bring:
**Zhao, Ruthless Admiral** {2}{B/R}{B/R} — Legendary Creature — Human Soldier 3/4
> Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
> Whenever you sacrifice another permanent, creatures you control get +1/+0 until end of turn.

**P144d** — for `death-payoff` the engine would bring:
**Bane, Lord of Darkness** {1}{W}{U}{B} — Legendary Creature — God 5/2
> As long as your life total is less than or equal to half your starting life total, Bane has indestructible.
> Whenever another nontoken creature you control dies, target opponent may have you draw a card. If they don't, you may put a creature card with equal or lesser toughness from your hand onto the battlefield.

**P144e** — for `tokens` the engine would bring:
**Josu Vess, Lich Knight** {2}{B}{B} — Legendary Creature — Zombie Knight 4/5
> Kicker {5}{B} (You may pay an additional {5}{B} as you cast this spell.)
> Menace
> When Josu Vess enters, if he was kicked, create eight 2/2 black Zombie Knight creature tokens with menace.

**P144f** — for `tokens` the engine would bring:
**Birthing Boughs** {3} — Artifact
> {4}, {T}: Create a 2/2 colorless Shapeshifter creature token with changeling. (It is every creature type.)

---

### C145
**Keeper of Secrets** {5}{R} — Creature — Demon 6/4
> First strike, haste
> Symphony of Pain — Whenever you cast a spell from anywhere other than your hand, this creature deals damage equal to that spell's mana value to target opponent.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P145a** — for `cast-from-exile` the engine would bring:
**Magmatic Channeler** {1}{R} — Creature — Human Wizard 1/3
> As long as there are four or more instant and/or sorcery cards in your graveyard, this creature gets +3/+1.
> {T}, Discard a card: Exile the top two cards of your library, then choose one of them. You may play that card this turn.

**P145b** — for `cast-from-exile` the engine would bring:
**Stromkirk Occultist** {2}{R} — Creature — Vampire Horror 3/2
> Trample
> Whenever this creature deals combat damage to a player, exile the top card of your library. Until end of turn, you may play that card.
> Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P145c** — for `graveyard-ability` the engine would bring:
**Decaying Time Loop** {3}{R} — Instant
> Discard all the cards in your hand, then draw that many cards.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P145d** — for `graveyard-ability` the engine would bring:
**Buried Treasure** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {5}, Exile this card from your graveyard: Discover 5. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

---

### C146
**Emperor Mihail II** {1}{U}{U} — Legendary Creature — Merfolk Noble 3/3
> You may look at the top card of your library any time.
> You may cast Merfolk spells from the top of your library.
> Whenever you cast a Merfolk spell, you may pay {1}. If you do, create a 1/1 blue Merfolk creature token.

The engine says it looks for: `tribe-merfolk`, `top-manipulation`

**P146a** — for `top-manipulation` the engine would bring:
**Emergent Haunting** {1}{U} — Enchantment
> At the beginning of your end step, if you haven't cast a spell from your hand this turn and this enchantment isn't a creature, it becomes a 3/3 Spirit creature with flying in addition to its other types.
> {2}{U}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P146b** — for `top-manipulation` the engine would bring:
**Introduction to Prophecy** {3} — Sorcery — Lesson
> Scry 2, then draw a card.

**P146c** — for `tribe-merfolk` the engine would bring:
**Tazeem Roilmage** {1}{U} — Creature — Merfolk Wizard 2/1
> Kicker {4} (You may pay an additional {4} as you cast this spell.)
> When this creature enters, if it was kicked, return target instant or sorcery card from your graveyard to your hand.

**P146d** — for `tribe-merfolk` the engine would bring:
**Vodalian Hexcatcher** {1}{U} — Creature — Merfolk Wizard 1/1
> Flash
> Other Merfolk you control get +1/+1.
> Sacrifice a Merfolk: Counter target noncreature spell unless its controller pays {1}.

---

### C147
**Samite Herbalist** {1}{W} — Creature — Human Cleric 2/1
> Whenever this creature becomes tapped, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `vehicles`

**P147a** — for `vehicles` the engine would bring:
**Raiders' Karve** {3} — Artifact — Vehicle 4/4
> Whenever this Vehicle attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P147b** — for `vehicles` the engine would bring:
**Guidelight Pathmaker** {4}{W}{U} — Artifact — Vehicle 6/5
> Vigilance
> When this Vehicle enters, you may search your library for an artifact card and reveal it. Put it onto the battlefield if its mana value is 2 or less. Otherwise, put it into your hand. If you search your library this way, shuffle.
> Crew 2

---

### C148
**Thrash of Raptors** {3}{R} — Creature — Dinosaur 3/3
> As long as you control another Dinosaur, this creature gets +2/+0 and has trample.

The engine says it looks for: `tribe-dinosaur`

**P148a** — for `tribe-dinosaur` the engine would bring:
**Fire-Belly Changeling** {1}{R} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> {R}: This creature gets +1/+0 until end of turn. Activate no more than twice each turn.

**P148b** — for `tribe-dinosaur` the engine would bring:
**Pyroceratops** {3}{R} — Creature — Elemental Dinosaur 2/3
> Trample
> Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

---

### C149
**Cetacean Ops** {3}{U} — Creature — Whale Officer 3/3
> Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

The engine says it looks for: `noncreature`

**P149a** — for `noncreature` the engine would bring:
**Adverse Conditions** {3}{U} — Instant
> Devoid (This card has no color.)
> Tap up to two target creatures. Those creatures don't untap during their controller's next untap step. Create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

**P149b** — for `noncreature` the engine would bring:
**Detective's Satchel** {2}{U}{R} — Artifact
> When this artifact enters, investigate twice. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {T}: Create a 1/1 colorless Thopter artifact creature token with flying. Activate only if you've sacrificed an artifact this turn.

---

### C150
**Otherworldly Gaze** {U} — Instant
> Surveil 3. (Look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Flashback {1}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P150a** — for `discard` the engine would bring:
**Seven of Nine, Tertiary Adjunct** {2}{U} — Legendary Artifact Creature — Borg 1/4
> That Is Irrelevant — {T}: Draw a card, then discard a card. When you discard a nonland card this way, put two charge counters on up to one target artifact.

**P150b** — for `discard` the engine would bring:
**Soul Ransom** {2}{U}{B} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> Discard two cards: This Aura's controller sacrifices it, then draws two cards. Only your opponents may activate this ability.

**P150c** — for `graveyard-ability` the engine would bring:
**Halo Scarab** {2} — Artifact Creature — Insect 2/1
> {2}, Exile this card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P150d** — for `graveyard-ability` the engine would bring:
**Temporal Tribulation** {2}{U} — Instant
> Exile two target permanents you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.
> Flashback {5}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P150e** — for `mill` the engine would bring:
**Picklock Prankster // Free the Fae** {1}{U} // {1}{U} — Creature — Faerie Rogue // Instant — Adventure 1/3
> Flying, vigilance // Mill four cards. Then put an instant, sorcery, or Faerie card from among the milled cards into your hand.

**P150f** — for `mill` the engine would bring:
**Sage's Row Denizen** {2}{U} — Creature — Vedalken Wizard 2/3
> Whenever another blue creature you control enters, target player mills two cards.

---

### C151
**Avarax** {3}{R}{R} — Creature — Beast 3/3
> Haste
> When this creature enters, you may search your library for a card named Avarax, reveal it, put it into your hand, then shuffle.
> {1}{R}: This creature gets +1/+0 until end of turn.

The engine says it looks for: `card:Avarax`

(no card in the pool supplies `card:Avarax`)

---

### C152
**Silver Drake** {1}{W}{U} — Creature — Drake 3/3
> Flying
> When this creature enters, return a white or blue creature you control to its owner's hand.

The engine says it looks for: `etb`, `has:creature+white|blue`

**P152a** — for `etb` the engine would bring:
**Pondering Mage** {3}{U}{U} — Creature — Human Wizard 3/4
> When this creature enters, look at the top three cards of your library, then put them back in any order. You may shuffle. Draw a card.

**P152b** — for `etb` the engine would bring:
**Aether Inspector** {3}{W} — Creature — Dwarf Artificer 2/3
> Vigilance
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

**P152c** — for `has:creature+white|blue` the engine would bring:
**Cleric of Life's Bond** {W}{B} — Creature — Vampire Cleric 2/2
> Whenever another Cleric you control enters, you gain 1 life.
> Whenever you gain life for the first time each turn, put a +1/+1 counter on this creature.

**P152d** — for `has:creature+white|blue` the engine would bring:
**A Girl and Her Dogs** {4}{W} — Creature — Human 3/3
> When A Girl and Her Dogs enters the battlefield and at the beginning of your upkeep, create a 1/1 white legendary Dog creature token and name it.
> Whenever A Girl and Her Dogs attacks, it gets +1/+1 until end of turn for each legendary creature you control.

---

### C153
**Draconic Muralists** {3}{G} — Creature — Dragon Bard 4/3
> When this creature dies, you may search your library for a Dragon card, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `has:dragon`, `sac-outlet`

**P153a** — for `has:dragon` the engine would bring:
**Wandering Troubadour** {3}{G} — Creature — Dragon Bard 4/2
> At the beginning of your end step, if you had a land enter the battlefield under your control this turn, venture into the dungeon. (Enter the first room or advance to the next room.)

**P153b** — for `has:dragon` the engine would bring:
**Palladia-Mors, the Ruiner** {3}{R}{G}{W} — Legendary Creature — Elder Dragon 6/6
> Flying, vigilance, trample
> Palladia-Mors has hexproof as long as it hasn't dealt damage yet.

**P153c** — for `sac-outlet` the engine would bring:
**Orochi Eggwatcher // Shidako, Broodmistress** {2}{G} — Creature — Snake Shaman // Legendary Creature — Snake Shaman 1/1
> {2}{G}, {T}: Create a 1/1 green Snake creature token. If you control ten or more creatures, flip this creature. // {G}, Sacrifice a creature: Target creature gets +3/+3 until end of turn.

**P153d** — for `sac-outlet` the engine would bring:
**Bayou Groff** {1}{G} — Creature — Plant Dog 5/4
> As an additional cost to cast this spell, sacrifice a creature or pay {3}.

---

### C154
**White Lotus Tile** {4} — Artifact
> This artifact enters tapped.
> {T}: Add X mana of any one color, where X is the greatest number of creatures you control that have a creature type in common.

The engine says it looks for: `tribe-any`, `mana-sink`

**P154a** — for `tribe-any` the engine would bring:
**Battlefly Swarm** {B} — Creature — Phyrexian Insect 1/1
> Flying
> {B}: This creature gains deathtouch until end of turn.

**P154b** — for `tribe-any` the engine would bring:
**Wingcrafter** {U} — Creature — Human Wizard 1/1
> Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
> As long as this creature is paired with another creature, both creatures have flying.

**P154c** — for `mana-sink` the engine would bring:
**Pyre Charger** {R}{R} — Creature — Elemental Warrior 1/1
> Haste
> {R}: This creature gets +1/+0 until end of turn.

**P154d** — for `mana-sink` the engine would bring:
**Pia, Determined Rebuilder** {2}{R} — Legendary Creature — Human Artificer 2/2
> When Pia enters, create a 1/1 colorless Thopter artifact creature token with flying.
> {5}{R}: Target creature gets +X/+0 until end of turn, where X is the number of artifacts you control.

---

### C155
**Brawl-Bash Ogre** {2}{B}{R} — Creature — Ogre Warrior 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever this creature attacks, you may sacrifice another creature. If you do, this creature gets +2/+2 until end of turn.

The engine says it looks for: `tokens`, `death-trigger`, `death-payoff`

**P155a** — for `death-payoff` the engine would bring:
**Blade of the Bloodchief** {1} — Artifact — Equipment
> Whenever a creature dies, put a +1/+1 counter on equipped creature. If equipped creature is a Vampire, put two +1/+1 counters on it instead.
> Equip {1}

**P155b** — for `death-payoff` the engine would bring:
**Koh, the Face Stealer** {4}{B}{B} — Legendary Creature — Shapeshifter Spirit 6/6
> When Koh enters, exile up to one other target creature.
> Whenever another nontoken creature dies, you may exile it.
> Pay 1 life: Choose a creature card exiled with Koh.
> Koh has all activated and triggered abilities of the last chosen card.

**P155c** — for `tokens` the engine would bring:
**Iraxxa, Empress of Mars** {2}{R}{R} — Legendary Creature — Alien Warrior 5/4
> Trample
> Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
> Paradox — Whenever you cast a spell from anywhere other than your hand, create a 2/2 red Alien Warrior creature token.

**P155d** — for `tokens` the engine would bring:
**Salt Road Skirmish** {3}{B} — Sorcery
> Destroy target creature. Create two 1/1 red Warrior creature tokens. They gain haste until end of turn. Sacrifice them at the beginning of the next end step.

**P155e** — for `death-trigger` the engine would bring:
**Festering Mummy** {B} — Creature — Zombie 1/1
> When this creature dies, you may put a -1/-1 counter on target creature.

**P155f** — for `death-trigger` the engine would bring:
**Big Mother Mouser** {4} — Artifact Creature — Robot 0/0
> This creature enters with two +1/+1 counters on it.
> Whenever this creature attacks, double the number of +1/+1 counters on it.
> When this creature dies, create a number of 1/1 colorless Robot artifact creature tokens equal to the number of +1/+1 counters on this creature.

---

### C156
**Demon Wall** {1}{B} — Artifact Creature — Demon Wall 3/3
> Defender
> Menace (This creature can't be blocked except by two or more creatures.)
> As long as this creature has a counter on it, it can attack as though it didn't have defender.
> {5}{B}: Put two +1/+1 counters on this creature.

The engine says it looks for: `counter-giver`, `proliferate`

**P156a** — for `counter-giver` the engine would bring:
**Aron, Benalia's Ruin** {W}{W}{B} — Legendary Creature — Phyrexian Human 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {W}{B}, {T}, Sacrifice another creature: Put a +1/+1 counter on each creature you control.

**P156b** — for `counter-giver` the engine would bring:
**Voidwing Hybrid** {U}{B} — Creature — Phyrexian Bat 2/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When you proliferate, return this card from your graveyard to your hand.

**P156c** — for `proliferate` the engine would bring:
**Vat Emergence** {4}{B} — Sorcery
> Put target creature card from a graveyard onto the battlefield under your control. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P156d** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

---

### C157
**Beregond of the Guard** {3}{W} — Legendary Creature — Human Soldier 3/3
> Whenever Beregond or another Human you control enters, creatures you control get +1/+1 and gain vigilance until end of turn.

The engine says it looks for: `tribe-human`

**P157a** — for `tribe-human` the engine would bring:
**Chaplain of Alms // Chapel Shieldgeist** {W} — Creature — Human Cleric // Creature — Spirit Cleric 1/1
> First strike
> Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> Disturb {3}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying, first strike
> Each creature you control has ward {1}. (Whenever it becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> If Chapel Shieldgeist would be put into a graveyard from anywhere, exile it instead.

**P157b** — for `tribe-human` the engine would bring:
**Sigurd, Jarl of Ravensthorpe** {R}{G}{W} — Legendary Creature — Human Warrior 3/3
> Vigilance, trample, lifelink
> Boast — {1}: Put a lore counter on target Saga you control or remove one from it. (Activate only if this creature attacked this turn and only once each turn.)
> Whenever you put a lore counter on a Saga you control, put a +1/+1 counter on up to one other target creature.

---

### C158
**Bolshack Dragon** {5}{R} — Creature — Armored Dragon 6/6
> Double b̶r̶e̶a̶k̶e̶r̶ strike
> While attacking, this creature gets +10̶0̶0̶ power for each f̶i̶r̶e̶ red card in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P158a** — for `discard` the engine would bring:
**Famished Foragers** {3}{R} — Creature — Vampire 4/3
> When this creature enters, if an opponent lost life this turn, add {R}{R}{R}.
> {2}{R}, Discard a card: Draw a card.

**P158b** — for `discard` the engine would bring:
**Arm-Mounted Anchor** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has menace.
> Whenever equipped creature deals combat damage to a player, draw two cards. Then discard two cards unless you discard a Pirate card.
> Equip {2}. This ability costs {2} less to activate if you have one or fewer cards in hand.

**P158c** — for `graveyard` the engine would bring:
**Fodder Tosser** {3} — Artifact
> {T}, Discard a card: This artifact deals 2 damage to target player or planeswalker.

**P158d** — for `graveyard` the engine would bring:
**Avatar of Discord** {B/R}{B/R}{B/R} — Creature — Avatar 5/3
> ({B/R} can be paid with either {B} or {R}.)
> Flying
> When this creature enters, sacrifice it unless you discard two cards.

**P158e** — for `mill` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P158f** — for `mill` the engine would bring:
**Terra, Herald of Hope** {R}{W}{B} — Legendary Creature — Human Wizard Warrior 3/3
> Trance — At the beginning of combat on your turn, mill two cards. Terra gains flying until end of turn.
> Whenever Terra deals combat damage to a player, you may pay {2}. When you do, return target creature card with power 3 or less from your graveyard to the battlefield tapped.

---

### C159
**Yavimaya Enchantress** {2}{G} — Creature — Human Druid 2/2
> This creature gets +1/+1 for each enchantment on the battlefield.

The engine says it looks for: `enchantments`

**P159a** — for `enchantments` the engine would bring:
**Seton's Desire** {2}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> Threshold — As long as there are seven or more cards in your graveyard, all creatures able to block enchanted creature do so.

**P159b** — for `enchantments` the engine would bring:
**Nyxborn Wolf** {2}{G} — Enchantment Creature — Wolf 3/1
> Bestow {4}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Enchanted creature gets +3/+1.

---

### C160
**Ghostly Pilferer** {1}{U} — Creature — Spirit Rogue 2/1
> Whenever this creature becomes untapped, you may pay {2}. If you do, draw a card.
> Whenever an opponent casts a spell from anywhere other than their hand, draw a card.
> Discard a card: This creature can't be blocked this turn.

The engine says it looks for: `untap`, `graveyard-ability`

**P160a** — for `untap` the engine would bring:
**Second Wind** {2}{U} — Enchantment — Aura
> Enchant creature
> {T}: Tap enchanted creature.
> {T}: Untap enchanted creature.

**P160b** — for `untap` the engine would bring:
**Refocus** {1}{U} — Instant
> Untap target creature.
> Draw a card.

**P160c** — for `graveyard-ability` the engine would bring:
**Controvert** {2}{U}{U} — Instant
> Counter target spell.
> Recover {2}{U}{U} (When a creature is put into your graveyard from the battlefield, you may pay {2}{U}{U}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

**P160d** — for `graveyard-ability` the engine would bring:
**Chameleon, Master of Disguise** {3}{U} — Legendary Creature — Human Shapeshifter Villain 2/3
> You may have Chameleon enter as a copy of a creature you control, except his name is Chameleon, Master of Disguise.
> Mayhem {2}{U} (You may cast this card from your graveyard for {2}{U} if you discarded it this turn. Timing rules still apply.)

---

### C161
**Siege-Gang Commander** {3}{R}{R} — Creature — Goblin 2/2
> When this creature enters, create three 1/1 red Goblin creature tokens.
> {1}{R}, Sacrifice a Goblin: This creature deals 2 damage to any target.

The engine says it looks for: `tribe-goblin`, `death-payoff`

**P161a** — for `tribe-goblin` the engine would bring:
**Oxidda Daredevil** {1}{R} — Creature — Goblin Artificer 2/1
> Sacrifice an artifact: This creature gains haste until end of turn.

**P161b** — for `tribe-goblin` the engine would bring:
**Goblin Tomb Raider** {R} — Creature — Goblin Pirate 1/2
> As long as you control an artifact, this creature gets +1/+0 and has haste.

**P161c** — for `death-payoff` the engine would bring:
**Spiteful Prankster** {2}{R} — Creature — Devil 3/2
> During your turn, this creature has first strike.
> Whenever another creature dies, this creature deals 1 damage to target player or planeswalker.

**P161d** — for `death-payoff` the engine would bring:
**Sarcophagus, Ship of the Dead** {2}{R} — Legendary Artifact — Spacecraft 4/4
> Other creatures you control get +1/+0.
> Whenever a creature dies, if Sarcophagus isn't a creature, put a charge counter on it.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
> 10+ | Flying

---

### C162
**Daxos the Returned** {1}{W}{B} — Legendary Creature — Zombie Soldier 2/2
> Whenever you cast an enchantment spell, you get an experience counter.
> {1}{W}{B}: Create a white and black Spirit enchantment creature token. It has "This creature's power and toughness are each equal to the number of experience counters you have."

The engine says it looks for: `enchantments`

**P162a** — for `enchantments` the engine would bring:
**Glaring Aegis** {W} — Enchantment — Aura
> Enchant creature
> When this Aura enters, tap target creature an opponent controls.
> Enchanted creature gets +1/+3.

**P162b** — for `enchantments` the engine would bring:
**Eland Umbra** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +0/+4.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

---

### C163
**Chamber Sentry** {X} — Artifact Creature — Construct 0/0
> This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.
> {X}, {T}, Remove X +1/+1 counters from this creature: It deals X damage to any target.
> {W}{U}{B}{R}{G}: Return this card from your graveyard to your hand.

The engine says it looks for: `discard`, `mill`

**P163a** — for `mill` the engine would bring:
**Leyline Dowser** {2} — Artifact
> {1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
> Tap an untapped legendary creature you control: Untap this artifact.

**P163b** — for `mill` the engine would bring:
**Resentful Revelation** {1}{B} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P163c** — for `discard` the engine would bring:
**Heir of Falkenrath // Heir to the Night** {1}{B} — Creature — Vampire // Creature — Vampire Berserker 2/1
> Discard a card: Transform this creature. Activate only once each turn. // Flying

**P163d** — for `discard` the engine would bring:
**Olivia's Attendants** {4}{R}{R} — Creature — Vampire 6/6
> Menace
> Whenever this creature deals damage, create that many Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {2}{R}: This creature deals 1 damage to any target.

---

### C164
**Tumble Magnet** {3} — Artifact
> This artifact enters with three charge counters on it.
> {T}, Remove a charge counter from this artifact: Tap target artifact or creature.

The engine says it looks for: `proliferate`

**P164a** — for `proliferate` the engine would bring:
**Flux Channeler** {2}{U} — Creature — Human Wizard 2/2
> Whenever you cast a noncreature spell, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P164b** — for `proliferate` the engine would bring:
**Experimental Augury** {1}{U} — Instant
> Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C165
**Fortune Teller's Talent** {U} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> You may look at the top card of your library any time.
> {3}{U}: Level 2
> As long as you've cast a spell this turn, you may play cards from the top of your library.
> {2}{U}: Level 3
> Spells you cast from anywhere other than your hand cost {2} less to cast.

The engine says it looks for: `cast-from-exile`, `spells`, `top-manipulation`

**P165a** — for `cast-from-exile` the engine would bring:
**Covetous Urge** {U/B}{U/B}{U/B}{U/B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from that player's graveyard or hand and exile it. You may cast that card for as long as it remains exiled, and you may spend mana as though it were mana of any color to cast that spell.

**P165b** — for `cast-from-exile` the engine would bring:
**Plan the Heist** {2}{U}{U} — Sorcery
> Surveil 3 if you have no cards in hand. Then draw three cards. (To surveil 3, look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P165c** — for `spells` the engine would bring:
**Predict** {1}{U} — Instant
> Choose a card name, then target player mills a card. If a card with the chosen name was milled this way, you draw two cards. Otherwise, you draw a card.

**P165d** — for `spells` the engine would bring:
**Kiss of the Amesha** {4}{W}{U} — Sorcery
> Target player gains 7 life and draws two cards.

**P165e** — for `top-manipulation` the engine would bring:
**Plan the Heist** {2}{U}{U} — Sorcery
> Surveil 3 if you have no cards in hand. Then draw three cards. (To surveil 3, look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P165f** — for `top-manipulation` the engine would bring:
**Lapis Orb of Dragonkind** {2}{U} — Artifact
> {T}: Add {U}. When you spend this mana to cast a Dragon creature spell, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C166
**Keldon Overseer** {2}{R} — Creature — Human Warrior 3/1
> Kicker {3}{R} (You may pay an additional {3}{R} as you cast this spell.)
> Haste
> When this creature enters, if it was kicked, gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.

The engine says it looks for: `sac-outlet`

**P166a** — for `sac-outlet` the engine would bring:
**Makeshift Munitions** {1}{R} — Enchantment
> {1}, Sacrifice an artifact or creature: This enchantment deals 1 damage to any target.

**P166b** — for `sac-outlet` the engine would bring:
**Blasting Station** {3} — Artifact
> {T}, Sacrifice a creature: This artifact deals 1 damage to any target.
> Whenever a creature enters, you may untap this artifact.

---

### C167
**Corpse Traders** {3}{B} — Creature — Human Rogue 3/3
> {2}{B}, Sacrifice a creature: Target opponent reveals their hand. You choose a card from it. That player discards that card. Activate only as a sorcery.

The engine says it looks for: `tokens`, `death-trigger`, `death-payoff`

**P167a** — for `death-payoff` the engine would bring:
**Body Dropper** {B}{R} — Creature — Devil Warrior 2/2
> Whenever you sacrifice another creature, put a +1/+1 counter on this creature.
> {B}{R}, Sacrifice another creature: This creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

**P167b** — for `death-payoff` the engine would bring:
**Golgari Germination** {1}{B}{G} — Enchantment
> Whenever a nontoken creature you control dies, create a 1/1 green Saproling creature token.

**P167c** — for `tokens` the engine would bring:
**Profane Transfusion** {6}{B}{B}{B} — Sorcery
> Two target players exchange life totals. You create an X/X colorless Horror artifact creature token, where X is the difference between those players' life totals.

**P167d** — for `tokens` the engine would bring:
**Searchlight Companion** {3} — Artifact Creature — Drone 1/1
> Flying
> When this creature enters, create a 1/1 colorless Spirit creature token.

**P167e** — for `death-trigger` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

**P167f** — for `death-trigger` the engine would bring:
**Festering Newt** {B} — Creature — Salamander 1/1
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn. That creature gets -4/-4 instead if you control a creature named Bogbrew Witch.

---

### C168
**The Ninth Doctor** {1}{U}{R} — Legendary Creature — Time Lord Doctor 2/4
> Haste
> Into the TARDIS — Whenever The Ninth Doctor becomes untapped during your untap step, you get an additional upkeep step after this step.

The engine says it looks for: `untap`

**P168a** — for `untap` the engine would bring:
**Crab Umbra** {U} — Enchantment — Aura
> Enchant creature
> {2}{U}: Untap enchanted creature.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

**P168b** — for `untap` the engine would bring:
**Puppet Strings** {3} — Artifact
> {2}, {T}: You may tap or untap target creature.

---

### C169
**Wakestone Gargoyle** {3}{W} — Creature — Gargoyle 3/4
> Defender, flying
> {1}{W}: Creatures you control with defender can attack this turn as though they didn't have defender.

The engine says it looks for: `defender`

**P169a** — for `defender` the engine would bring:
**Guardians of Akrasa** {2}{W} — Creature — Human Soldier 0/4
> Defender (This creature can't attack.)
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

**P169b** — for `defender` the engine would bring:
**Weathered Sentinels** {3} — Artifact Creature — Wall 2/5
> Defender, reach, vigilance, trample
> This creature can attack players who attacked you during their last turn as though it didn't have defender.
> Whenever this creature attacks, it gets +3/+3 and gains indestructible until end of turn.

---

### C170
**Coram, the Undertaker** {1}{B}{R}{G} — Legendary Creature — Human Warrior 0/5
> Coram gets +X/+0, where X is the greatest power among creature cards in all graveyards.
> Whenever Coram attacks, each player mills a card.
> During each of your turns, you may play a land and cast a spell from among cards in graveyards that were put there from libraries this turn.

The engine says it looks for: `graveyard`, `mill`

**P170a** — for `graveyard` the engine would bring:
**Silverglade Pathfinder** {1}{G} — Creature — Dryad Spellshaper 1/1
> {1}{G}, {T}, Discard a card: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

**P170b** — for `graveyard` the engine would bring:
**Irreverent Gremlin** {1}{R} — Creature — Gremlin 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever another creature you control with power 2 or less enters, you may discard a card. If you do, draw a card. Do this only once each turn.

**P170c** — for `mill` the engine would bring:
**Zask, Skittering Swarmlord** {3}{G}{G} — Legendary Creature — Insect 5/5
> You may play lands and cast Insect spells from your graveyard.
> Whenever another Insect you control dies, put it on the bottom of its owner's library, then mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B/G}: Target Insect gets +1/+0 and gains deathtouch until end of turn. ({B/G} can be paid with either {B} or {G}.)

**P170d** — for `mill` the engine would bring:
**Duskmantle Guildmage** {U}{B} — Creature — Human Wizard 2/2
> {1}{U}{B}: Whenever a card is put into an opponent's graveyard from anywhere this turn, that player loses 1 life.
> {2}{U}{B}: Target player mills two cards.
