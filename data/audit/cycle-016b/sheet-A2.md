# Pairing audit cycle-016b, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-016b/A2.txt.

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

### C071
**Twins of Maurer Estate** {4}{B} — Creature — Vampire 3/5
> Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

The engine says it looks for: `discard`

**P071a** — for `discard` the engine would bring:
**Urza's Tome** {2} — Artifact — Book
> {3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

**P071b** — for `discard` the engine would bring:
**Sinister Concoction** {B} — Enchantment
> {B}, Pay 1 life, Mill a card, Discard a card, Sacrifice this enchantment: Destroy target creature.

---

### C072
**Belle of the Brawl** {2}{B} — Creature — Human Knight 3/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever this creature attacks, other Knights you control get +1/+0 until end of turn.

The engine says it looks for: `tribe-knight`

**P072a** — for `tribe-knight` the engine would bring:
**Order of the Ebon Hand** {B}{B} — Creature — Cleric Knight 2/1
> Protection from white
> {B}: This creature gains first strike until end of turn.
> {B}{B}: This creature gets +1/+0 until end of turn.

**P072b** — for `tribe-knight` the engine would bring:
**Vito's Inquisitor** {3}{B} — Creature — Vampire Knight 3/3
> {B}, Sacrifice another creature or artifact: Put a +1/+1 counter on this creature. It gains menace until end of turn.

---

### C073
**Hope Against Hope** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 for each creature you control.
> As long as enchanted creature is a Human, it has first strike.

The engine says it looks for: `tribe-human`

**P073a** — for `tribe-human` the engine would bring:
**Freewind Equenaut** {2}{W} — Creature — Human Archer 2/2
> Flying
> As long as this creature is enchanted, it has "{T}: This creature deals 2 damage to target attacking or blocking creature."

**P073b** — for `tribe-human` the engine would bring:
**Daru Sanctifier** {3}{W} — Creature — Human Cleric 1/4
> Morph {1}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, destroy target enchantment.

---

### C074
**Scute Swarm** {2}{G} — Creature — Insect 1/1
> Landfall — Whenever a land you control enters, create a 1/1 green Insect creature token. If you control six or more lands, create a token that's a copy of this creature instead.

The engine says it looks for: `landfall`

**P074a** — for `landfall` the engine would bring:
**Nicanzil, Current Conductor** {G}{U} — Legendary Creature — Merfolk Scout 2/3
> Whenever a creature you control explores a land card, you may put a land card from your hand onto the battlefield tapped.
> Whenever a creature you control explores a nonland card, put a +1/+1 counter on Nicanzil.

**P074b** — for `landfall` the engine would bring:
**Edge of Autumn** {1}{G} — Sorcery
> If you control four or fewer lands, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Cycling—Sacrifice a land. (Sacrifice a land, Discard this card: Draw a card.)

---

### C075
**Bumi, King of Three Trials** {5}{G} — Legendary Creature — Human Noble Ally 4/4
> When Bumi enters, choose up to X, where X is the number of Lesson cards in your graveyard —
> • Put three +1/+1 counters on Bumi.
> • Target player scries 3.
> • Earthbend 3. (Target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

The engine says it looks for: `lessons`, `mill`, `discard`

**P075a** — for `lessons` the engine would bring:
**Cracked Earth Technique** {4}{G} — Sorcery — Lesson
> Earthbend 3, then earthbend 3. You gain 3 life. (To earthbend 3, target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P075b** — for `lessons` the engine would bring:
**Germination Practicum** {3}{G}{G} — Sorcery — Lesson
> Put two +1/+1 counters on each creature you control.
> Paradigm (Then exile this spell. After you first resolve a spell with this name, you may cast a copy of it from exile without paying its mana cost at the beginning of each of your first main phases.)

**P075c** — for `discard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P075d** — for `discard` the engine would bring:
**Gert and Old Lace, Runaways** {2}{R/G} — Legendary Creature — Human Dinosaur Hero 4/3
> Trample (This creature can deal excess combat damage to the player they're attacking.)
> When Gert and Old Lace enter, you may discard a card. If you do, search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P075e** — for `mill` the engine would bring:
**Temporal Conqueror** {2}{G} — Creature — Na'kuhl Warrior 2/3
> When this creature enters, mill three cards. Then return a land card from your graveyard to your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

**P075f** — for `mill` the engine would bring:
**Drown in Filth** {B}{G} — Sorcery
> Choose target creature. Mill four cards, then that creature gets -1/-1 until end of turn for each land card in your graveyard.

---

### C076
**Sibsig Host** {4}{B} — Creature — Zombie 2/6
> When this creature enters, each player mills three cards.

The engine says it looks for: `graveyard-ability`

**P076a** — for `graveyard-ability` the engine would bring:
**Eerie Soultender** {2}{B} — Creature — Spirit Cleric 3/1
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {4}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

**P076b** — for `graveyard-ability` the engine would bring:
**Woe Strider** {2}{B} — Creature — Horror 3/2
> When this creature enters, create a 0/1 white Goat creature token.
> Sacrifice another creature: Scry 1.
> Escape—{3}{B}{B}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with two +1/+1 counters on it.

---

### C077
**Squadron Hawk** {1}{W} — Creature — Bird 1/1
> Flying
> When this creature enters, you may search your library for up to three cards named Squadron Hawk, reveal them, put them into your hand, then shuffle.

The engine says it looks for: `card:Squadron_Hawk`

(no card in the pool supplies `card:Squadron_Hawk`)

---

### C078
**Pious Evangel // Wayward Disciple** {2}{W} — Creature — Human Cleric // Creature — Human Cleric 2/2
> Whenever this creature or another creature you control enters, you gain 1 life.
> {2}, {T}, Sacrifice another permanent: Transform this creature. // Whenever this creature or another creature you control dies, target opponent loses 1 life and you gain 1 life.

The engine says it looks for: `sacrifice`, `death-trigger`, `tokens`

**P078a** — for `sacrifice` the engine would bring:
**Angelic Accord** {3}{W} — Enchantment
> At the beginning of each end step, if you gained 4 or more life this turn, create a 4/4 white Angel creature token with flying.

**P078b** — for `sacrifice` the engine would bring:
**Junk Diver** {3} — Artifact Creature — Bird 1/1
> Flying
> When this creature dies, return another target artifact card from your graveyard to your hand.

**P078c** — for `death-trigger` the engine would bring:
**Selfless Police Captain** {1}{W} — Creature — Human Detective 1/1
> This creature enters with a +1/+1 counter on it.
> When this creature leaves the battlefield, put its +1/+1 counters on target creature you control.

**P078d** — for `death-trigger` the engine would bring:
**Kithkin Spellduster** {4}{W} — Creature — Kithkin Wizard 2/3
> Flying
> {1}{W}, Sacrifice this creature: Destroy target enchantment.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P078e** — for `tokens` the engine would bring:
**Honored Knight-Captain** {1}{W} — Creature — Human Advisor Knight 1/1
> When this creature enters, create a 1/1 white Human Soldier creature token.
> {4}{W}{W}, Sacrifice this creature: Search your library for an Equipment card, put it onto the battlefield, then shuffle.

**P078f** — for `tokens` the engine would bring:
**Selesnya Charm** {G}{W} — Instant
> Choose one —
> • Target creature gets +2/+2 and gains trample until end of turn.
> • Exile target creature with power 5 or greater.
> • Create a 2/2 white Knight creature token with vigilance.

---

### C079
**Supreme Phantom** {1}{U} — Creature — Spirit 1/3
> Flying
> Other Spirits you control get +1/+1.

The engine says it looks for: `tribe-spirit`

**P079a** — for `tribe-spirit` the engine would bring:
**Turtleshell Changeling** {3}{U} — Creature — Shapeshifter 1/4
> Changeling (This card is every creature type.)
> {1}{U}: Switch this creature's power and toughness until end of turn.

**P079b** — for `tribe-spirit` the engine would bring:
**Vassal Soul** {1}{W/U}{W/U} — Creature — Spirit 2/2
> Flying

---

### C080
**Mayor of Avabruck // Howlpack Alpha** {1}{G} — Creature — Human Advisor Werewolf // Creature — Werewolf 1/1
> Other Human creatures you control get +1/+1.
> At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Each other creature you control that's a Werewolf or a Wolf gets +1/+1.
> At the beginning of your end step, create a 2/2 green Wolf creature token.
> At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

The engine says it looks for: `tribe-human`, `tribe-wolf|werewolf`

**P080a** — for `tribe-human` the engine would bring:
**Bear's Companion** {2}{G}{U}{R} — Creature — Human Warrior 2/2
> When this creature enters, create a 4/4 green Bear creature token.

**P080b** — for `tribe-human` the engine would bring:
**Diligent Zookeeper** {3}{G} — Creature — Human Citizen Ally 4/4
> Each non-Human creature you control gets +1/+1 for each of its creature types, to a maximum of 10.

**P080c** — for `tribe-wolf|werewolf` the engine would bring:
**Three Tree Mascot** {2} — Artifact Creature — Shapeshifter 2/1
> Changeling (This card is every creature type.)
> {1}: Add one mana of any color. Activate only once each turn.

**P080d** — for `tribe-wolf|werewolf` the engine would bring:
**Oakshade Stalker // Moonlit Ambusher** {2}{G} — Creature — Human Ranger Werewolf // Creature — Werewolf 3/3
> You may cast this spell as though it had flash if you pay {2} more to cast it.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C081
**Harmonious Archon** {4}{W}{W} — Creature — Archon 4/5
> Flying
> Non-Archon creatures have base power and toughness 3/3.
> When this creature enters, create two 1/1 white Human creature tokens.

The engine says it looks for: `tokens`

**P081a** — for `tokens` the engine would bring:
**Jeskai Monument** {2} — Artifact
> When this artifact enters, search your library for a basic Island, Mountain, or Plains card, reveal it, put it into your hand, then shuffle.
> {1}{U}{R}{W}, {T}, Sacrifice this artifact: Create two 1/1 white Bird creature tokens with flying. Activate only as a sorcery.

**P081b** — for `tokens` the engine would bring:
**Scurry of Gremlins** {2}{R}{W} — Enchantment
> When this enchantment enters, create two 1/1 red Gremlin creature tokens. Then you get an amount of {E} (energy counters) equal to the number of creatures you control.
> Pay {E}{E}{E}{E}: Creatures you control get +1/+0 and gain haste until end of turn.

---

### C082
**Angel of Salvation** {6}{W}{W} — Creature — Angel 5/5
> Flash; convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Flying
> When this creature enters, prevent the next 5 damage that would be dealt this turn to any number of targets, divided as you choose.

The engine says it looks for: `tokens`

**P082a** — for `tokens` the engine would bring:
**Skycat Sovereign** {W}{U} — Creature — Elemental Cat 1/1
> Flying
> This creature gets +1/+1 for each other creature you control with flying.
> {2}{W}{U}: Create a 1/1 white Cat Bird creature token with flying.

**P082b** — for `tokens` the engine would bring:
**You're Confronted by Robbers** {3}{W} — Instant
> Choose one —
> • Stall for Time — Tap up to three target creatures.
> • Call for Aid — Create three 1/1 white Soldier creature tokens.

---

### C083
**Ellivere of the Wild Court** {2}{G}{W} — Legendary Creature — Human Knight 4/4
> Whenever Ellivere enters or attacks, create a Virtuous Role token attached to another target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 for each enchantment you control.)
> Whenever an enchanted creature you control deals combat damage to a player, draw a card.

The engine says it looks for: `enchantments`, `evasion-granting`, `heroic`

**P083a** — for `enchantments` the engine would bring:
**Font of Fertility** {G} — Enchantment
> {1}{G}, Sacrifice this enchantment: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P083b** — for `enchantments` the engine would bring:
**Nissa's Zendikon** {3}{G} — Enchantment — Aura
> Enchant land
> Enchanted land is a 4/4 Elemental creature with reach and haste. It's still a land.
> When enchanted land dies, return that card to its owner's hand.

**P083c** — for `heroic` the engine would bring:
**Mythic Proportions** {4}{G}{G}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +8/+8 and has trample.

**P083d** — for `heroic` the engine would bring:
**Collective Resistance** {1}{G} — Instant
> Escalate {G} (Pay this cost for each mode chosen beyond the first.)
> Choose one or more —
> • Destroy target artifact.
> • Destroy target enchantment.
> • Target creature gains hexproof and indestructible until end of turn.

**P083e** — for `evasion-granting` the engine would bring:
**Triumph of Gerrard** {1}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Put a +1/+1 counter on target creature you control with the greatest power.
> III — Target creature you control with the greatest power gains flying, first strike, and lifelink until end of turn.

**P083f** — for `evasion-granting` the engine would bring:
**Hedgewitch's Mask** {W} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Equipped creature can't be blocked by creatures with power 4 or greater.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C084
**Barrage Tyrant** {4}{R} — Creature — Eldrazi 5/3
> Devoid (This card has no color.)
> {2}{R}, Sacrifice another colorless creature: This creature deals damage equal to the sacrificed creature's power to any target.

The engine says it looks for: `artifacts`, `sacrifice`, `death-trigger`, `tokens`, `has:creature+colorless`, `death-payoff`

**P084a** — for `artifacts` the engine would bring:
**Darksteel Brute** {2} — Artifact
> Indestructible (Damage and effects that say "destroy" don't destroy this artifact.)
> {3}: This artifact becomes a 2/2 Beast artifact creature until end of turn.

**P084b** — for `artifacts` the engine would bring:
**Kavaron Turbodrone** {2}{R} — Artifact Creature — Robot Scout 2/3
> {T}: Target creature you control gets +1/+1 and gains haste until end of turn. Activate only as a sorcery.

**P084c** — for `sacrifice` the engine would bring:
**Visionary's Dance** {5}{U}{R} — Sorcery
> Create two 3/3 blue and red Elemental creature tokens with flying.
> {2}, Discard this card: Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.

**P084d** — for `sacrifice` the engine would bring:
**Seize the Storm** {4}{R} — Sorcery
> Create a red Elemental creature token with trample and "This token's power and toughness are each equal to the number of instant and sorcery cards in your graveyard plus the number of cards with flashback you own in exile."
> Flashback {6}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P084e** — for `has:creature+colorless` the engine would bring:
**Manakin** {2} — Artifact Creature — Construct 1/1
> {T}: Add {C}.

**P084f** — for `has:creature+colorless` the engine would bring:
**Yotian Soldier** {3} — Artifact Creature — Soldier 1/4
> Vigilance

---

### C085
**Freestrider Commando** {2}{G} — Creature — Centaur Mercenary 3/3
> This creature enters with two +1/+1 counters on it if it wasn't cast or no mana was spent to cast it.
> Plot {3}{G} (You may pay {3}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `plot`

**P085a** — for `plot` the engine would bring:
**Make Your Own Luck** {3}{G}{U} — Sorcery
> Look at the top three cards of your library. You may exile a nonland card from among them. If you do, it becomes plotted. Put the rest into your hand. (You may cast it as a sorcery on a later turn without paying its mana cost.)

**P085b** — for `plot` the engine would bring:
**Spinewoods Paladin** {4}{G} — Creature — Human Knight 5/4
> Trample
> When this creature enters, you gain 3 life.
> Plot {3}{G} (You may pay {3}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C086
**Spontaneous Mutation** {U} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets -X/-0, where X is the number of cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`

**P086a** — for `mill` the engine would bring:
**Picklock Prankster // Free the Fae** {1}{U} // {1}{U} — Creature — Faerie Rogue // Instant — Adventure 1/3
> Flying, vigilance // Mill four cards. Then put an instant, sorcery, or Faerie card from among the milled cards into your hand.

**P086b** — for `mill` the engine would bring:
**Covenant of Minds** {4}{U} — Sorcery
> Reveal the top three cards of your library. Target opponent may choose to put those cards into your hand. If they don't, put those cards into your graveyard and draw five cards.

**P086c** — for `graveyard` the engine would bring:
**Collector's Vault** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P086d** — for `graveyard` the engine would bring:
**Doc Ock's Henchmen** {2}{U} — Creature — Human Villain 2/1
> Flash
> Whenever this creature attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

---

### C087
**The Caretaker** {5}{U} — Legendary Creature — Elemental 5/6
> Vigilance, ward {2}
> At the beginning of each end step, if you faced a dilemma this turn, target opponent exiles cards from the top of their library until they exile a nonland card. You may cast that card without paying its mana cost. (You face a dilemma as you choose one or more modes for a spell or ability.)

The engine says it looks for: `modal`

**P087a** — for `modal` the engine would bring:
**Null Elemental Blast** {C} — Instant
> Choose one —
> • Counter target multicolored spell.
> • Destroy target multicolored permanent.

**P087b** — for `modal` the engine would bring:
**Brutal Expulsion** {2}{U}{R} — Instant
> Devoid (This card has no color.)
> Choose one or both —
> • Return target spell or creature to its owner's hand.
> • Brutal Expulsion deals 2 damage to target creature or planeswalker. If that creature or planeswalker would die this turn, exile it instead.

---

### C088
**Heroic Feast** {2}{G} — Enchantment
> When this enchantment enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever you gain life, choose up to that many target creatures you control. Put a +1/+1 counter on each of them.

The engine says it looks for: `lifegain`

**P088a** — for `lifegain` the engine would bring:
**Nutrient Block** {1} — Artifact — Food
> Indestructible (Effects that say "destroy" don't destroy this artifact.)
> {2}, {T}, Sacrifice this artifact: You gain 3 life.
> When this artifact is put into a graveyard from the battlefield, draw a card.

**P088b** — for `lifegain` the engine would bring:
**Brandywine Farmer** {2}{G} — Creature — Halfling Peasant 1/1
> When this creature enters or leaves the battlefield, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C089
**Surging Sentinels** {2}{W} — Creature — Human Soldier 2/1
> First strike
> Ripple 4 (When you cast this spell, you may reveal the top four cards of your library. You may cast spells with the same name as this spell from among those cards without paying their mana costs. Put the rest on the bottom of your library.)

The engine says it looks for: `card:Surging_Sentinels`

(no card in the pool supplies `card:Surging_Sentinels`)

---

### C090
**Michelangelo, Improviser** {3}{G} — Legendary Creature — Mutant Ninja Turtle 4/4
> Sneak {2}{G}{G} (You may cast this spell for {2}{G}{G} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
> Whenever Michelangelo deals combat damage to a player, you may put a creature card and/or a land card from your hand onto the battlefield.

The engine says it looks for: `evasion-granting`

**P090a** — for `evasion-granting` the engine would bring:
**Ebony Fly** {2} — Artifact
> This artifact enters tapped.
> {T}: Add {C}.
> {4}: Roll a d6. Until end of turn, you may have this artifact become an X/X Insect artifact creature with flying, where X is the result.
> Whenever this artifact attacks, another target attacking creature gains flying until end of turn.

**P090b** — for `evasion-granting` the engine would bring:
**Vorrac Battlehorns** {2} — Artifact — Equipment
> Equipped creature has trample and can't be blocked by more than one creature.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C091
**Grafted Identity** {2}{U}{U} — Enchantment — Aura
> As an additional cost to cast this spell, sacrifice a creature.
> Enchant creature
> You control enchanted creature.
> Enchanted creature gets +1/+1.

The engine says it looks for: `tokens`, `death-trigger`, `death-payoff`

**P091a** — for `death-payoff` the engine would bring:
**Ruthless Deathfang** {4}{U}{B} — Creature — Dragon 4/4
> Flying
> Whenever you sacrifice a creature, target opponent sacrifices a creature of their choice.

**P091b** — for `death-payoff` the engine would bring:
**Jar of Eyeballs** {3} — Artifact
> Whenever a creature you control dies, put two eyeball counters on this artifact.
> {3}, {T}, Remove all eyeball counters from this artifact: Look at the top X cards of your library, where X is the number of eyeball counters removed this way. Put one of them into your hand and the rest on the bottom of your library in any order.

**P091c** — for `tokens` the engine would bring:
**Ojutai's Summons** {3}{U}{U} — Sorcery
> Create a 2/2 blue Djinn Monk creature token with flying.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P091d** — for `tokens` the engine would bring:
**Flurry of Wings** {G}{W}{U} — Instant
> Create X 1/1 white Bird Soldier creature tokens with flying, where X is the number of attacking creatures.

**P091e** — for `death-trigger` the engine would bring:
**Myr Sire** {2} — Artifact Creature — Phyrexian Myr 1/1
> When this creature dies, create a 1/1 colorless Phyrexian Myr artifact creature token.

**P091f** — for `death-trigger` the engine would bring:
**Buzz Bots** {1}{U} — Artifact Creature — Robot Insect 1/1
> Flying, vigilance
> When this creature dies, draw a card.

---

### C092
**Aven Squire** {1}{W} — Creature — Bird Soldier 1/1
> Flying
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

The engine says it looks for: `attacks-alone`

**P092a** — for `attacks-alone` the engine would bring:
**Akrasan Squire** {W} — Creature — Human Soldier 1/1
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

**P092b** — for `attacks-alone` the engine would bring:
**Qasali Pridemage** {G}{W} — Creature — Cat Wizard 2/2
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> {1}, Sacrifice this creature: Destroy target artifact or enchantment.

---

### C093
**Artisan of Kozilek** {9} — Creature — Eldrazi 10/9
> When you cast this spell, you may return target creature card from your graveyard to the battlefield.
> Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)

The engine says it looks for: `graveyard`, `discard`, `mill`, `has:creature+mv>=5`

**P093a** — for `discard` the engine would bring:
**Heir of Falkenrath // Heir to the Night** {1}{B} — Creature — Vampire // Creature — Vampire Berserker 2/1
> Discard a card: Transform this creature. Activate only once each turn. // Flying

**P093b** — for `discard` the engine would bring:
**Gert and Old Lace, Runaways** {2}{R/G} — Legendary Creature — Human Dinosaur Hero 4/3
> Trample (This creature can deal excess combat damage to the player they're attacking.)
> When Gert and Old Lace enter, you may discard a card. If you do, search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P093c** — for `graveyard` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

**P093d** — for `graveyard` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P093e** — for `mill` the engine would bring:
**Screeching Skaab** {1}{U} — Creature — Zombie 2/1
> When this creature enters, mill two cards.

**P093f** — for `mill` the engine would bring:
**Blossoming Tortoise** {2}{G}{G} — Creature — Turtle 3/3
> Whenever this creature enters or attacks, mill three cards, then return a land card from your graveyard to the battlefield tapped.
> Activated abilities of lands you control cost {1} less to activate.
> Land creatures you control get +1/+1.

---

### C094
**Hancock, Ghoulish Mayor** {2}{B} — Legendary Creature — Zombie Mutant Advisor 2/1
> Each other creature you control that's a Zombie or Mutant gets +X/+X, where X is the number of counters on Hancock.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

The engine says it looks for: `tribe-zombie|mutant`, `sac-outlet`, `counters`, `proliferate`

**P094a** — for `counters` the engine would bring:
**Ulamog's Despoiler** {6} — Creature — Eldrazi Processor 5/5
> As this creature enters, you may put two cards your opponents own from exile into their owners' graveyards. If you do, this creature enters with four +1/+1 counters on it.

**P094b** — for `counters` the engine would bring:
**Lazotep Chancellor** {U}{B} — Creature — Zombie Wizard 1/3
> Whenever you discard a card, you may pay {1}. If you do, amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P094c** — for `tribe-zombie|mutant` the engine would bring:
**Adorned Crocodile** {4}{B} — Creature — Crocodile 5/3
> When this creature dies, create a 2/2 black Zombie Druid creature token.
> Renew — {B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P094d** — for `tribe-zombie|mutant` the engine would bring:
**Army of the Damned** {5}{B}{B}{B} — Sorcery
> Create thirteen tapped 2/2 black Zombie creature tokens.
> Flashback {7}{B}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P094e** — for `sac-outlet` the engine would bring:
**Body Dropper** {B}{R} — Creature — Devil Warrior 2/2
> Whenever you sacrifice another creature, put a +1/+1 counter on this creature.
> {B}{R}, Sacrifice another creature: This creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

**P094f** — for `sac-outlet` the engine would bring:
**Vito's Inquisitor** {3}{B} — Creature — Vampire Knight 3/3
> {B}, Sacrifice another creature or artifact: Put a +1/+1 counter on this creature. It gains menace until end of turn.

---

### C095
**Ajani, Strength of the Pride** {2}{W}{W} — Legendary Planeswalker — Ajani
> +1: You gain life equal to the number of creatures you control plus the number of planeswalkers you control.
> −2: Create a 2/2 white Cat Soldier creature token named Ajani's Pridemate with "Whenever you gain life, put a +1/+1 counter on this token."
> 0: If you have at least 15 life more than your starting life total, exile Ajani and each artifact and creature your opponents control.

The engine says it looks for: `lifegain`

**P095a** — for `lifegain` the engine would bring:
**Seraph of Dawn** {2}{W}{W} — Creature — Angel 2/4
> Flying, lifelink

**P095b** — for `lifegain` the engine would bring:
**Basri's Acolyte** {2}{W}{W} — Creature — Cat Cleric 2/3
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature enters, put a +1/+1 counter on each of up to two other target creatures you control.

---

### C096
**Deathbloom Ritualist** {3}{B}{G} — Creature — Elf Warlock 3/5
> {T}: Add X mana of any one color, where X is the number of creature cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`, `mana-sink`

**P096a** — for `mana-sink` the engine would bring:
**Atarka Monument** {3} — Artifact
> {T}: Add {R} or {G}.
> {4}{R}{G}: This artifact becomes a 4/4 red and green Dragon artifact creature with flying until end of turn.

**P096b** — for `mana-sink` the engine would bring:
**Predator, Flagship** {5} — Legendary Artifact
> {2}: Target creature gains flying until end of turn.
> {5}, {T}: Destroy target creature with flying.

**P096c** — for `graveyard` the engine would bring:
**Monstrous War-Leech** {3}{B} — Creature — Leech Horror */*
> Kicker {U} (You may pay an additional {U} as you cast this spell.)
> As this creature enters, if it was kicked, mill four cards. (To mill a card, put the top card of your library into your graveyard.)
> Monstrous War-Leech's power and toughness are each equal to the greatest mana value among cards in your graveyard.

**P096d** — for `graveyard` the engine would bring:
**Keeper of the Quiet Hour** {3} — Artifact Creature — Chimera 3/2
> When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P096e** — for `mill` the engine would bring:
**Grapple with the Past** {1}{G} — Instant
> Mill three cards, then you may return a creature or land card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

**P096f** — for `mill` the engine would bring:
**Windgrace Acolyte** {4}{B} — Creature — Cat Warrior 3/2
> Flying
> When this creature enters, mill three cards and you gain 3 life.

---

### C097
**Steel Overseer** {2} — Artifact Creature — Construct 1/1
> {T}: Put a +1/+1 counter on each artifact creature you control.

The engine says it looks for: `has:artifact+creature`

**P097a** — for `has:artifact+creature` the engine would bring:
**Crackdown Construct** {4} — Artifact Creature — Construct 2/2
> Whenever you activate an ability of an artifact or creature that isn't a mana ability, this creature gets +1/+1 until end of turn.

**P097b** — for `has:artifact+creature` the engine would bring:
**Cartographer's Companion** {3} — Artifact Creature — Gnome 2/1
> When this creature enters, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

---

### C098
**Cackling Flames** {3}{R} — Instant
> Cackling Flames deals 3 damage to any target.
> Hellbent — Cackling Flames deals 5 damage instead if you have no cards in hand.

The engine says it looks for: `discard`

**P098a** — for `discard` the engine would bring:
**Akki Ronin** {1}{R} — Creature — Goblin Samurai 1/3
> Whenever a Samurai or Warrior you control attacks alone, you may discard a card. If you do, draw a card.

**P098b** — for `discard` the engine would bring:
**Fateful Showdown** {2}{R}{R} — Instant
> Fateful Showdown deals damage to any target equal to the number of cards in your hand. Discard all the cards in your hand, then draw that many cards.

---

### C099
**Domineering Will** {3}{U} — Instant
> Target player gains control of up to three target nonattacking creatures until end of turn. Untap those creatures. They block this turn if able.

The engine says it looks for: `sac-outlet`

**P099a** — for `sac-outlet` the engine would bring:
**Xavier Sal, Infested Captain** {B}{G}{U} — Legendary Creature — Human Fungus Pirate 3/3
> {T}, Remove a counter from another permanent you control: Populate. Activate only as a sorcery. (Create a token that's a copy of a creature token you control.)
> {T}, Sacrifice another creature: Proliferate. Activate only as a sorcery. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P099b** — for `sac-outlet` the engine would bring:
**Drowned Rusalka** {U} — Creature — Spirit 1/1
> {U}, Sacrifice a creature: Discard a card, then draw a card.

---

### C100
**Sneak Attack** {3}{R} — Enchantment
> {R}: You may put a creature card from your hand onto the battlefield. That creature gains haste. Sacrifice the creature at the beginning of the next end step.

The engine says it looks for: `etb`

**P100a** — for `etb` the engine would bring:
**Storm Herald** {2}{R} — Creature — Human Shaman 3/2
> Haste
> When this creature enters, return any number of Aura cards from your graveyard to the battlefield attached to creatures you control. Exile those Auras at the beginning of your next end step. If those Auras would leave the battlefield, exile them instead of putting them anywhere else.

**P100b** — for `etb` the engine would bring:
**Blisterstick Shaman** {2}{R} — Creature — Goblin Shaman 2/1
> When this creature enters, it deals 1 damage to any target.

---

### C101
**Zephyrim** {3}{W} — Creature — Human Warrior 3/3
> Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
> Flying, vigilance
> Miracle {1}{W} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

The engine says it looks for: `top-manipulation`

**P101a** — for `top-manipulation` the engine would bring:
**Samite Herbalist** {1}{W} — Creature — Human Cleric 2/1
> Whenever this creature becomes tapped, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P101b** — for `top-manipulation` the engine would bring:
**Bronze Walrus** {3} — Artifact Creature — Walrus 2/2
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> {T}: Add one mana of any color.

---

### C102
**Never // Return** {1}{B}{B} // {3}{B} — Sorcery // Sorcery
> Destroy target creature or planeswalker. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Exile target card from a graveyard. Create a 2/2 black Zombie creature token.

The engine says it looks for: `discard`, `mill`

**P102a** — for `mill` the engine would bring:
**Extractor Demon** {4}{B}{B} — Creature — Demon 5/5
> Flying
> Whenever another creature leaves the battlefield, you may have target player mill two cards.
> Unearth {2}{B} ({2}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P102b** — for `mill` the engine would bring:
**Dawnhand Eulogist** {3}{B} — Creature — Elf Warlock 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill three cards. Then if there is an Elf card in your graveyard, each opponent loses 2 life and you gain 2 life. (To mill three cards, put the top three cards of your library into your graveyard.)

**P102c** — for `discard` the engine would bring:
**Rakdos Guildmage** {B/R}{B/R} — Creature — Zombie Shaman 2/2
> ({B/R} can be paid with either {B} or {R}.)
> {3}{B}, Discard a card: Target creature gets -2/-2 until end of turn.
> {3}{R}: Create a 2/1 red Goblin creature token with haste. Exile it at the beginning of the next end step.

**P102d** — for `discard` the engine would bring:
**Pumpkin Bombardment** {B/R} — Sorcery
> As an additional cost to cast this spell, discard a card or pay {2}.
> Pumpkin Bombardment deals 3 damage to target creature.

---

### C103
**Arbiter of the Ideal** {4}{U}{U} — Creature — Sphinx 4/5
> Flying
> Inspired — Whenever this creature becomes untapped, reveal the top card of your library. If it's an artifact, creature, or land card, you may put it onto the battlefield with a manifestation counter on it. That permanent is an enchantment in addition to its other types.

The engine says it looks for: `untap`

**P103a** — for `untap` the engine would bring:
**High Alert** {1}{W}{U} — Enchantment
> Each creature you control assigns combat damage equal to its toughness rather than its power.
> Creatures you control can attack as though they didn't have defender.
> {2}{W}{U}: Untap target creature.

**P103b** — for `untap` the engine would bring:
**Pemmin's Aura** {1}{U}{U} — Enchantment — Aura
> Enchant creature
> {U}: Untap enchanted creature.
> {U}: Enchanted creature gains flying until end of turn.
> {U}: Enchanted creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
> {1}: Enchanted creature gets +1/-1 or -1/+1 until end of turn.

---

### C104
**Hulk, Strongest There Is** {2}{G}{G} — Legendary Creature — Gamma Berserker Hero 3/3
> Trample
> Hulk enters with a +1/+1 counter on him.
> At the beginning of your upkeep, double the number of +1/+1 counters on each Gamma creature you control.

The engine says it looks for: `counters`, `tribe-gamma`, `proliferate`

**P104a** — for `proliferate` the engine would bring:
**Copper Longlegs** {1}{G} — Creature — Phyrexian Spider 1/3
> Reach
> {1}{G}, Sacrifice this creature: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P104b** — for `proliferate` the engine would bring:
**Bloom Hulk** {3}{G} — Creature — Plant Elemental 4/4
> When this creature enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P104c** — for `tribe-gamma` the engine would bring:
**Chameleon Colossus** {2}{G}{G} — Creature — Shapeshifter 4/4
> Changeling (This card is every creature type.)
> Protection from black
> {2}{G}{G}: This creature gets +X/+X until end of turn, where X is its power.

**P104d** — for `tribe-gamma` the engine would bring:
**Brawn, Amadeus Cho** {1}{G/U} — Legendary Creature — Gamma Scientist Hero 1/1
> When Brawn enters, draw a card.
> Power-up — {4}{G/U}: Put a +1/+1 counter on Brawn for each card in your hand. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

**P104e** — for `counters` the engine would bring:
**Cackling Prowler** {3}{G} — Creature — Hyena Rogue 4/3
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> Morbid — At the beginning of your end step, if a creature died this turn, put a +1/+1 counter on this creature.

**P104f** — for `counters` the engine would bring:
**Malamet Battle Glyph** {G} — Sorcery
> Choose target creature you control and target creature you don't control. If the creature you control entered this turn, put a +1/+1 counter on it. Then those creatures fight each other.

---

### C105
**Vengeful Rebel** {2}{B} — Creature — Aetherborn Warrior 3/2
> Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, target creature an opponent controls gets -3/-3 until end of turn.

The engine says it looks for: `sac-outlet`, `food`

**P105a** — for `food` the engine would bring:
**Gumdrop Poisoner // Tempt with Treats** {2}{B} // {B} — Creature — Human Warlock // Instant — Adventure 3/2
> Lifelink
> When this creature enters, up to one target creature gets -X/-X until end of turn, where X is the amount of life you gained this turn. // Create a Food token. (Then exile this card. You may cast the creature later from exile.)

**P105b** — for `food` the engine would bring:
**Old Flitterfang** {4}{B} — Legendary Creature — Rat Faerie 3/4
> Flying
> At the beginning of each end step, if a creature died this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{B}, Sacrifice another creature or artifact: Old Flitterfang gets +2/+2 until end of turn.

**P105c** — for `sac-outlet` the engine would bring:
**Dross Hopper** {1}{B} — Creature — Phyrexian Insect Horror 2/1
> Sacrifice a creature: This creature gains flying until end of turn.

**P105d** — for `sac-outlet` the engine would bring:
**Bloodflow Connoisseur** {2}{B} — Creature — Vampire 1/1
> Sacrifice a creature: Put a +1/+1 counter on this creature.

---

### C106
**Transcendent Message** {X}{U}{U}{U}{U} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Draw X cards.

The engine says it looks for: `tokens`

**P106a** — for `tokens` the engine would bring:
**Kykar, Wind's Fury** {1}{U}{R}{W} — Legendary Creature — Bird Wizard 3/3
> Flying
> Whenever you cast a noncreature spell, create a 1/1 white Spirit creature token with flying.
> Sacrifice a Spirit: Add {R}.

**P106b** — for `tokens` the engine would bring:
**Gemini Engine** {6} — Artifact Creature — Construct 3/4
> Whenever this creature attacks, create a colorless Construct artifact creature token named Twin that's attacking. Its power is equal to this creature's power and its toughness is equal to this creature's toughness. Sacrifice the token at end of combat.

---

### C107
**Obsidian Order Operative** {3}{B} — Creature — Cardassian Officer Spy 2/5
> Whenever you face a dilemma, each opponent loses 1 life and you gain 1 life. (You face a dilemma as you choose one or more modes for a spell or ability.)

The engine says it looks for: `modal`

**P107a** — for `modal` the engine would bring:
**Poison the Waters** {1}{B} — Sorcery
> Choose one —
> • All creatures get -1/-1 until end of turn.
> • Target player reveals their hand. You choose an artifact or creature card from it. That player discards that card.

**P107b** — for `modal` the engine would bring:
**Gravedig** {1}{B} — Sorcery
> Choose one —
> • Target player creates a 2/2 black Zombie creature token.
> • Return target creature card from your graveyard to your hand.
> Entwine {2} (Choose both if you pay the entwine cost.)

---

### C108
**Titania, Protector of Argoth** {3}{G}{G} — Legendary Creature — Elemental 5/3
> When Titania enters, return target land card from your graveyard to the battlefield.
> Whenever a land you control is put into a graveyard from the battlefield, create a 5/3 green Elemental creature token.

The engine says it looks for: `mill`, `discard`, `lands-in-graveyard`

**P108a** — for `discard` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

**P108b** — for `discard` the engine would bring:
**Dawnstrider** {1}{G} — Creature — Dryad Spellshaper 1/1
> {G}, {T}, Discard a card: Prevent all combat damage that would be dealt this turn.

**P108c** — for `mill` the engine would bring:
**Hit It!** {1}{R}{G} — Enchantment
> Creatures you control have haste.
> When this enchantment enters, reveal the top five cards of your library. Put a land card from among them onto the battlefield tapped and the rest into your graveyard.

**P108d** — for `mill` the engine would bring:
**Drown in Filth** {B}{G} — Sorcery
> Choose target creature. Mill four cards, then that creature gets -1/-1 until end of turn for each land card in your graveyard.

**P108e** — for `lands-in-graveyard` the engine would bring:
**Harrow** {2}{G} — Instant
> As an additional cost to cast this spell, sacrifice a land.
> Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

**P108f** — for `lands-in-graveyard` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

---

### C109
**Fire Nation Engineer** {2}{B} — Creature — Human Artificer 2/3
> Raid — At the beginning of your end step, if you attacked this turn, put a +1/+1 counter on another target creature or Vehicle you control.

The engine says it looks for: `vehicles`

**P109a** — for `vehicles` the engine would bring:
**Nautiloid Ship** {4} — Artifact — Vehicle 5/5
> Flying
> When this Vehicle enters, exile target player's graveyard.
> Whenever this Vehicle deals combat damage to a player, you may put a creature card exiled with this Vehicle onto the battlefield under your control.
> Crew 3

**P109b** — for `vehicles` the engine would bring:
**Careening Mine Cart** {3} — Artifact — Vehicle 3/3
> Whenever this Vehicle attacks, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C110
**Tallowisp** {1}{W} — Creature — Spirit 1/3
> Whenever you cast a Spirit or Arcane spell, you may search your library for an Aura card with enchant creature, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `tribe-spirit|arcane`, `auras`

**P110a** — for `tribe-spirit|arcane` the engine would bring:
**Kami of Ancient Law** {1}{W} — Creature — Spirit 2/2
> Sacrifice this creature: Destroy target enchantment.

**P110b** — for `tribe-spirit|arcane` the engine would bring:
**Celestial Crusader** {2}{W}{W} — Creature — Spirit 2/2
> Flash
> Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
> Flying
> Other white creatures get +1/+1.

**P110c** — for `auras` the engine would bring:
**Eland Umbra** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +0/+4.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

**P110d** — for `auras` the engine would bring:
**Unquestioned Authority** {2}{W} — Enchantment — Aura
> Enchant creature
> When this Aura enters, draw a card.
> Enchanted creature has protection from creatures.

---

### C111
**Social Climber** {2}{G} — Creature — Human Druid 3/2
> Alliance — Whenever another creature you control enters, you gain 1 life.

The engine says it looks for: `tokens`

**P111a** — for `tokens` the engine would bring:
**Sporeweb Weaver** {2}{G} — Creature — Spider 1/4
> Reach, hexproof from blue
> Whenever this creature is dealt damage, you gain 1 life and create a 1/1 green Saproling creature token.

**P111b** — for `tokens` the engine would bring:
**Crawling Sensation** {2}{G} — Enchantment
> At the beginning of your upkeep, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
> Whenever one or more land cards are put into your graveyard from anywhere for the first time each turn, create a 1/1 green Insect creature token.

---

### C112
**Nicanzil, Current Conductor** {G}{U} — Legendary Creature — Merfolk Scout 2/3
> Whenever a creature you control explores a land card, you may put a land card from your hand onto the battlefield tapped.
> Whenever a creature you control explores a nonland card, put a +1/+1 counter on Nicanzil.

The engine says it looks for: `explore`

**P112a** — for `explore` the engine would bring:
**Subterranean Schooner** {1}{U} — Artifact — Vehicle 3/4
> Whenever this Vehicle attacks, target creature that crewed it this turn explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard.)
> Crew 1

**P112b** — for `explore` the engine would bring:
**Merfolk Branchwalker** {1}{G} — Creature — Merfolk Scout 2/1
> When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

---

### C113
**Furtive Courier** {2}{U} — Creature — Merfolk Advisor 3/2
> This creature can't be blocked as long as you've sacrificed an artifact this turn.
> Whenever this creature attacks, draw a card, then discard a card.

The engine says it looks for: `sacrifice`, `artifacts`, `graveyard-ability`

**P113a** — for `graveyard-ability` the engine would bring:
**Jack-o'-Lantern** {1} — Artifact
> {1}, {T}, Sacrifice this artifact: Exile up to one target card from a graveyard. Draw a card.
> {1}, Exile this card from your graveyard: Add one mana of any color.

**P113b** — for `graveyard-ability` the engine would bring:
**Covetous Castaway // Ghostly Castigator** {1}{U} — Creature — Human // Creature — Spirit 1/3
> When this creature dies, mill three cards. (Put the top three cards of your library into your graveyard.)
> Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> When this creature enters, you may shuffle up to three target cards from your graveyard into your library.
> If Ghostly Castigator would be put into a graveyard from anywhere, exile it instead.

**P113c** — for `sacrifice` the engine would bring:
**Turn into a Pumpkin** {3}{U} — Instant
> Return target nonland permanent to its owner's hand. Draw a card.
> Adamant — If at least three blue mana was spent to cast this spell, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P113d** — for `sacrifice` the engine would bring:
**Kozilek's Unsealing** {2}{U} — Enchantment
> Devoid (This card has no color.)
> Whenever you cast a creature spell with mana value 4, 5, or 6, create two 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
> Whenever you cast a creature spell with mana value 7 or greater, draw three cards.

**P113e** — for `artifacts` the engine would bring:
**Banshee's Blade** {2} — Artifact — Equipment
> Equipped creature gets +1/+1 for each charge counter on this Equipment.
> Whenever equipped creature deals combat damage, put a charge counter on this Equipment.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P113f** — for `artifacts` the engine would bring:
**Eye of Malcator** {2}{U} — Artifact
> When this artifact enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> Whenever another artifact you control enters, this artifact becomes a 4/4 Phyrexian Eye artifact creature until end of turn.

---

### C114
**Esper Stormblade** {W/B}{U} — Artifact Creature — Vedalken Wizard 2/1
> As long as you control another multicolored permanent, this creature gets +1/+1 and has flying.

The engine says it looks for: `gold`

**P114a** — for `gold` the engine would bring:
**Adeliz, the Cinder Wind** {1}{U}{R} — Legendary Creature — Human Wizard 2/2
> Flying, haste
> Whenever you cast an instant or sorcery spell, Wizards you control get +1/+1 until end of turn.

**P114b** — for `gold` the engine would bring:
**Galloping Lizrog** {3}{G}{U} — Creature — Frog Lizard 3/3
> Trample
> When this creature enters, you may remove any number of +1/+1 counters from among creatures you control. If you do, put twice that many +1/+1 counters on this creature.

---

### C115
**Galadriel of Lothlórien** {1}{G}{U} — Legendary Creature — Elf Noble 3/3
> Whenever the Ring tempts you, if you chose a creature other than Galadriel as your Ring-bearer, scry 3.
> Whenever you scry, you may reveal the top card of your library. If a land card is revealed this way, put it onto the battlefield tapped.

The engine says it looks for: `scry`, `ring`

**P115a** — for `ring` the engine would bring:
**Dreadful as the Storm** {2}{U} — Instant
> Target creature has base power and toughness 5/5 until end of turn. The Ring tempts you.

**P115b** — for `ring` the engine would bring:
**Dúnedain Rangers** {3}{G} — Creature — Human Ranger 4/4
> Landfall — Whenever a land you control enters, if you don't control a Ring-bearer, the Ring tempts you.

**P115c** — for `scry` the engine would bring:
**Octoprophet** {3}{U} — Creature — Octopus 3/3
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P115d** — for `scry` the engine would bring:
**So Shiny** {2}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, if you control a token, tap enchanted creature, then scry 2.
> Enchanted creature doesn't untap during its controller's untap step.

---

### C116
**Auriok Sunchaser** {1}{W} — Creature — Human Soldier 1/1
> Metalcraft — As long as you control three or more artifacts, this creature gets +2/+2 and has flying.

The engine says it looks for: `artifacts`

**P116a** — for `artifacts` the engine would bring:
**Universal Solvent** {1} — Artifact
> {7}, {T}, Sacrifice this artifact: Destroy target permanent.

**P116b** — for `artifacts` the engine would bring:
**Boros Signet** {2} — Artifact
> {1}, {T}: Add {R}{W}.

---

### C117
**Lucky the Pizza Dog** {1}{G} — Legendary Creature — Dog 2/2
> Whenever you cast a Cat, Dog, or Hero spell, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> At the beginning of each end step, if you gained life this turn, put a +1/+1 counter on Lucky.

The engine says it looks for: `lifegain`, `tribe-cat|dog|hero`

**P117a** — for `lifegain` the engine would bring:
**Sacred White Deer** {1}{G} — Creature — Elk 2/2
> {3}{G}, {T}: You gain 4 life. Activate only if you control a Yanggu planeswalker.

**P117b** — for `lifegain` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P117c** — for `tribe-cat|dog|hero` the engine would bring:
**Knight of Wundagore** {1}{G} — Creature — Cat Knight Villain 2/1
> Trample
> Whenever you put a +1/+1 counter on another creature, put a +1/+1 counter on this creature. This ability triggers only once each turn.

**P117d** — for `tribe-cat|dog|hero` the engine would bring:
**Long-Bodied Grey Dog** {3} — Creature — Dog 2/2
> Flash
> Reach
> When this creature enters, create a tapped Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C118
**Vexing Puzzlebox** {3} — Artifact
> Whenever you roll one or more dice, put a number of charge counters on this artifact equal to the result.
> {T}: Add one mana of any color. Roll a d20.
> {T}, Remove 100 charge counters from this artifact: Search your library for an artifact card, put that card onto the battlefield, then shuffle.

The engine says it looks for: `dice`, `artifacts`, `proliferate`

**P118a** — for `dice` the engine would bring:
**Pokey, the Scallywagg** {U}{R} — Legendary Creature — Brushwagg Pirate 2/2
> Menace
> If you would flip a coin, you may instead roll a d20. 1−10 is tails and 11−20 is heads. (It counts as rolling a die, not flipping a coin.)
> If you would roll a d20, you may instead flip a coin. Tails is 1 and heads is 20. (It counts as flipping a coin, not rolling a die.)

**P118b** — for `dice` the engine would bring:
**Contraband Livestock** {1}{W} — Instant
> Exile target creature, then roll a d20.
> 1—9 | Its controller creates a 4/4 green Ox creature token.
> 10—19 | Its controller creates a 2/2 green Boar creature token.
> 20 | Its controller creates a 0/1 white Goat creature token.

**P118c** — for `proliferate` the engine would bring:
**Atomize** {2}{B}{G} — Instant
> Destroy target nonland permanent. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P118d** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

**P118e** — for `artifacts` the engine would bring:
**Dromoka Monument** {3} — Artifact
> {T}: Add {G} or {W}.
> {4}{G}{W}: This artifact becomes a 4/4 green and white Dragon artifact creature with flying until end of turn.

**P118f** — for `artifacts` the engine would bring:
**Self-Assembler** {5} — Artifact Creature — Assembly-Worker 4/4
> When this creature enters, you may search your library for an Assembly-Worker creature card, reveal it, put it into your hand, then shuffle.

---

### C119
**Vulturous Zombie** {3}{B}{G} — Creature — Plant Zombie 3/3
> Flying
> Whenever a card is put into an opponent's graveyard from anywhere, put a +1/+1 counter on this creature.

The engine says it looks for: `opp-mill`, `opp-discard`

**P119a** — for `opp-mill` the engine would bring:
**Screaming Shield** {1} — Artifact — Equipment
> Equipped creature gets +0/+3 and has "{2}, {T}: Target player mills three cards."
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P119b** — for `opp-mill` the engine would bring:
**Pestilent Cauldron // Restorative Burst** {2}{B} — Artifact // Sorcery
> {T}, Discard a card: Create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."
> {1}, {T}: Each opponent mills cards equal to the amount of life you gained this turn.
> {4}, {T}: Exile four target cards from a single graveyard. Draw a card. // Return up to two target creature, land, and/or planeswalker cards from your graveyard to your hand. Each player gains 4 life. Exile Restorative Burst.

**P119c** — for `opp-discard` the engine would bring:
**Harsh Scrutiny** {B} — Sorcery
> Target opponent reveals their hand. You choose a creature card from it. That player discards that card. Scry 1.

**P119d** — for `opp-discard` the engine would bring:
**Rotting Rats** {1}{B} — Creature — Zombie Rat 1/1
> When this creature enters, each player discards a card.
> Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C120
**Blizzard Strix** {4}{U} — Snow Creature — Bird 3/2
> Flash
> Flying
> When this creature enters, if you control another snow permanent, exile target permanent other than this creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `snow`, `has:permanent+snow`, `etb`

**P120a** — for `snow` the engine would bring:
**Replicating Ring** {3} — Snow Artifact
> {T}: Add one mana of any color.
> At the beginning of your upkeep, put a night counter on this artifact. Then if it has eight or more night counters on it, remove all of them and create eight colorless snow artifact tokens named Replicated Ring with "{T}: Add one mana of any color."

**P120b** — for `snow` the engine would bring:
**Frost Raptor** {2}{U} — Snow Creature — Bird 2/2
> Flying
> {S}{S}: This creature gains shroud until end of turn. ({S} can be paid with one mana from a snow source. A creature with shroud can't be the target of spells or abilities.)

**P120c** — for `etb` the engine would bring:
**Skyskipper Duo** {4}{U} — Creature — Bird Frog 3/3
> Flying
> When this creature enters, exile up to one other target creature you control. Return it to the battlefield under its owner's control at the beginning of the next end step.

**P120d** — for `etb` the engine would bring:
**Wormfang Drake** {2}{U} — Creature — Nightmare Drake 3/4
> Flying
> When this creature enters, sacrifice it unless you exile a creature you control other than this creature.
> When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

**P120e** — for `has:permanent+snow` the engine would bring:
**Pilfering Hawk** {1}{U} — Snow Creature — Bird 1/2
> Flying
> {S}, {T}: Draw a card, then discard a card. ({S} can be paid with one mana from a snow source.)

**P120f** — for `has:permanent+snow` the engine would bring:
**Winter's Rest** {1}{U} — Snow Enchantment — Aura
> Enchant creature
> When this Aura enters, tap enchanted creature.
> As long as you control another snow permanent, enchanted creature doesn't untap during its controller's untap step.
