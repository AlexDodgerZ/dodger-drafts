# Pairing audit cycle-024b, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-024b/A3.txt.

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
- `mana-sink`: Makes more mana than a hand can use and wants somewhere to put it (Axebane Guardian, Zhur-Taa Ancient).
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
- `vigilance`: Creatures and Vehicles with vigilance, their own or one they give themselves under a condition (computed from the keyword).
- `double-strike`: Creatures and Vehicles with double strike, their own or one they give themselves under a condition (computed from the keyword).
- `first-strike`: Creatures and Vehicles with first strike, their own or one they give themselves under a condition (computed from the keyword).
- `deathtouch`: Creatures and Vehicles with deathtouch, their own or one they give themselves under a condition (computed from the keyword).
- `haste`: Creatures and Vehicles with haste, their own or one they give themselves under a condition (computed from the keyword).
- `hexproof`: Creatures and Vehicles with hexproof, their own or one they give themselves under a condition (computed from the keyword).
- `indestructible`: Creatures and Vehicles with indestructible, their own or one they give themselves under a condition (computed from the keyword).
- `lifelink`: Creatures and Vehicles with lifelink, their own or one they give themselves under a condition (computed from the keyword).
- `menace`: Creatures and Vehicles with menace, their own or one they give themselves under a condition (computed from the keyword).
- `reach`: Creatures and Vehicles with reach, their own or one they give themselves under a condition (computed from the keyword).
- `trample`: Creatures and Vehicles with trample, their own or one they give themselves under a condition (computed from the keyword).
- `ward`: Creatures and Vehicles with ward, their own or one they give themselves under a condition (computed from the keyword).
- `discounted-highcost`: A card with mana value 4 or more that has a way to cost less: delve, affinity, convoke, improvise, emerge, evoke, madness, suspend, "this spell costs less", an alternative cost (computed).
- `freeze`: Keeps an opposing permanent tapped past this turn: stun counters, "doesn't untap during its controller's next untap step" (computed). A freeze that does not tap by itself asks for `tapper`.
- `land-creatures`: Lands that become creatures, for cards that reward "land creatures you control".
- `mutate`: Has mutate or rewards mutating (computed from the keyword). Mutate cards want each other and a non-Human creature to mutate onto (`has:creature+not:human`).
- `targeted-ability`: Permanents with an activated or triggered ability that targets, for "becomes the target of an ability you control" (Loki, God of Mischief).
- `kill`: Removal that kills, for cards that pay off when a creature dies (morbid, "whenever a creature an opponent controls dies").
- `enters-ability`: A noncreature permanent with an enters ability (computed): Oblivion Ring, Mesmerizing Dose. No need asks for it by name; the word `etb` inside a joined need reads it too, so `has:permanent+etb` brings these and plain `etb` (flicker) stays creatures.
- `taps-own`: Ways to tap your own creatures, for "whenever this creature becomes tapped" and untap-symbol costs.
- `pays-life`: Cards that cost you life, for "whenever you lose life" and low-life payoffs (Death's Shadow).
- `self-damage`: Ways to damage your own creatures, for enrage and "whenever this creature is dealt damage".
- `sacrifice-fodder`: Fodder for a card that sacrifices your creatures. Joined to a type it is typed fodder: `has:goblin|goblin_token+sacrifice-fodder` (Goblin Turncoat).
- `repeatable-ability`: A permanent with an activated ability that costs mana, no tap, and can be used more than once a turn at instant speed (computed): the last clause of Alex's mana-sink rule, kept apart because firebending asks for exactly it. Asked for through `has:instant|flash|repeatable-ability`.
- `big-creatures`: Creatures with power 4 or more.
- `land-destruction`: Destroys, exiles or makes a player sacrifice lands (computed): Stone Rain, Pillage, Ghost Quarter, Invader Parasite. No need asks for it yet.
- `graveyard-exile`: Cards that exile from your own graveyard, for "whenever one or more cards leave your graveyard".
- `valiant-abilities`: Abilities that target your own creatures, for valiant and "becomes the target of a spell or ability you control".
- `targets-opponent`: Ways to commit a crime.
- `five-color`: A cost in all five colors, converge or sunburst: looking for mana of any color (Worldheart Phoenix).
- `protection`: Has protection from something (computed from the keyword).
- `blink`: Ways to flicker or bounce your own permanents, for a card that pays off when its own creature leaves without dying or comes back to hand (Three Tree Scribe, Justice). A card that wants enters abilities re-used asks for `etb`.
- `learn`: Cards that learn, for a card that pays off each time you do (Retriever Phoenix).
- `attackers`: Creatures that attack early and often, for raid, battalion, "whenever you attack" and burn that only goes to the face.
- `hand-size`: Ways to hold many cards, for a card that counts the cards in your hand.
- `opp-draw`: Ways to make the opponent draw or hold cards, for Underworld Dreams and cards that count an opponent's hand.
- `graveyard-types`: Card types in your graveyard beyond creatures and spells, for delirium and cards that count card types there.
- `duplicate`: A second copy of a card already in the draft (computed, on the copy only): what cards that reward two cards of one name ask for.
- `coin-flip`: Cards that flip coins, for a card that rewards a flip won or lost or changes how flips come out (Krark's Thumb, Okaun, Tavern Scoundrel).
- `cast-from-graveyard`: Spells cast from your graveyard, for "whenever you cast a spell from your graveyard", "from anywhere other than your hand" and "whenever one or more cards leave your graveyard".
- `big-tokens`: A creature token worth copying, for populate and "create a token that's a copy of target token you control".
- `cheat-into-play`: A way onto the battlefield without being cast, for creatures that cost eight or more.
- `landfall`: Lands entering beyond one per turn.
- `creatures`: Lots of creatures.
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
- `evasion`: A creature that gets past blockers, by any means: flying, menace, trample, shadow, fear, intimidate, skulk, horsemanship, or "can't be blocked". The parent of `fliers` on the needs side (Alex, 15 Dec 2026). Asked for by Auras and Equipment that reward hitting the player.
- `fixing`: Mana fixing: lands and mana sources that make two or more colors. Asked for by gold cards with three or more colored mana symbols (hybrid symbols not counted). A want only: it pairs, and never carries a score gap unless it is the card's only need.
- `recursion`: Returns cards from your graveyard to your hand or to play (the role `recursion`), for "whenever one or more cards leave your graveyard" (Alex on Teval's Judgment, 17 Dec 2026).
- `tribe-x`: creatures of that type (changelings and makers of such tokens count). `has:...`: any card matching every condition. `card:Name`: that card.

## Cards

### C001
**Thornvault Forager** {1}{G} — Creature — Squirrel Ranger 2/2
> {T}: Add {G}.
> {T}, Forage: Add two mana in any combination of colors. (To forage, exile three cards from your graveyard or sacrifice a Food.)
> {3}{G}, {T}: Search your library for a Squirrel card, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `graveyard`, `food`, `mill`, `has:squirrel`

**P001a** — for `food` the engine would bring:
**Pizza Face, Gastromancer** {3}{B}{G} — Legendary Artifact Creature — Food Mutant 2/4
> When Pizza Face enters, create a Food token.
> Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put three +1/+1 counters on up to one other target artifact or creature. If it isn't a creature, it becomes a 0/0 Mutant creature in addition to its other types.
> {10}, {T}, Sacrifice Pizza Face: You gain 15 life.

**P001b** — for `food` the engine would bring:
**Ant-Man's Army** {2}{G} — Creature — Insect 3/2
> When this creature enters, create a Food token or a Treasure token. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life." A Treasure token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P001c** — for `has:squirrel` the engine would bring:
**Game-Trail Changeling** {3}{G}{G} — Creature — Shapeshifter 4/4
> Changeling (This card is every creature type.)
> Trample

**P001d** — for `has:squirrel` the engine would bring:
**Changeling Titan** {4}{G} — Creature — Shapeshifter 7/7
> Changeling (This card is every creature type.)
> Champion a creature (When this enters, sacrifice it unless you exile another creature you control. When this leaves the battlefield, that card returns to the battlefield.)

**P001e** — for `mill` the engine would bring:
**Something Worth Saving** {1}{G} — Instant
> Mill four cards. You may put a permanent card from among them into your hand. You gain 1 life. (To mill four cards, put the top four cards of your library into your graveyard.)

**P001f** — for `mill` the engine would bring:
**Eccentric Farmer** {2}{G} — Creature — Human Peasant 2/3
> When this creature enters, mill three cards, then you may return a land card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C002
**Revival // Revenge** {W/B}{W/B} // {4}{W}{B} — Sorcery // Sorcery
> Return target creature card with mana value 3 or less from your graveyard to the battlefield. // Double your life total. Target opponent loses half their life, rounded up.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv<=3`

**P002a** — for `has:creature+mv<=3` the engine would bring:
**Warlord's Elite** {2}{W} — Creature — Human Soldier 4/4
> As an additional cost to cast this spell, tap two untapped artifacts, creatures, and/or lands you control.

**P002b** — for `has:creature+mv<=3` the engine would bring:
**Sarulf, Realm Eater** {1}{B}{G} — Legendary Creature — Wolf 3/3
> Whenever a permanent an opponent controls is put into a graveyard from the battlefield, put a +1/+1 counter on Sarulf.
> At the beginning of your upkeep, if Sarulf has one or more +1/+1 counters on it, you may remove all of them. If you do, exile each other nonland permanent with mana value less than or equal to the number of counters removed this way.

**P002c** — for `mill` the engine would bring:
**Stirring Honormancer** {2}{W}{W/B}{B} — Creature — Rhino Bard 4/5
> When this creature enters, look at the top X cards of your library, where X is the number of creatures you control. Put one of those cards into your hand and the rest into your graveyard.

**P002d** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P002e** — for `discard` the engine would bring:
**Olivia's Dragoon** {1}{B} — Creature — Vampire Berserker 2/2
> Discard a card: This creature gains flying until end of turn.

**P002f** — for `discard` the engine would bring:
**Titania, Rugged Rumbler** {2}{B/G} — Legendary Creature — Human Villain 5/5
> As an additional cost to cast this spell, discard a card or pay {2}.
> Ward—Discard a card or pay {2}. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player discards a card or pays {2}.)

---

### C003
**Gorger Wurm** {3}{R}{G} — Creature — Wurm 5/5
> Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)

The engine says it looks for: `tokens`, `sacrifice-fodder`, `death-trigger`

**P003a** — for `sacrifice-fodder` the engine would bring:
**Infirmary Healer // Stream of Life** {1}{G} // {X}{G} — Creature — Cat Cleric // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Target player gains X life.

**P003b** — for `sacrifice-fodder` the engine would bring:
**Dreadhorde Twins** {3}{R} — Creature — Zombie Jackal Warrior 2/2
> When this creature enters, amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)
> Zombie tokens you control have trample.

**P003c** — for `death-trigger` the engine would bring:
**Harvest Hand // Scrounged Scythe** {3} — Artifact Creature — Scarecrow // Artifact — Equipment 2/2
> When this creature dies, return it to the battlefield transformed under your control. // Equipped creature gets +1/+1.
> As long as equipped creature is a Human, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P003d** — for `death-trigger` the engine would bring:
**Penumbra Spider** {2}{G}{G} — Creature — Spider 2/4
> Reach
> When this creature dies, create a 2/4 black Spider creature token with reach.

**P003e** — for `tokens` the engine would bring:
**Sarkhan the Masterless** {3}{R}{R} — Legendary Planeswalker — Sarkhan
> Whenever a creature attacks you or a planeswalker you control, each Dragon you control deals 1 damage to that creature.
> +1: Until end of turn, each planeswalker you control becomes a 4/4 red Dragon creature and gains flying.
> −3: Create a 4/4 red Dragon creature token with flying.

**P003f** — for `tokens` the engine would bring:
**Foray of Orcs** {3}{R} — Sorcery
> Amass Orcs 2. When you do, Foray of Orcs deals X damage to target creature an opponent controls, where X is the amassed Army's power. (To amass Orcs 2, put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

---

### C004
**Bitter Triumph** {1}{B} — Instant
> As an additional cost to cast this spell, discard a card or pay 3 life.
> Destroy target creature or planeswalker.

The engine says it looks for: `graveyard-ability`, `has:card+madness`

**P004a** — for `graveyard-ability` the engine would bring:
**Dihada's Ploy** {1}{U}{B} — Instant
> Draw two cards, then discard a card. You gain life equal to the number of cards you've discarded this turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P004b** — for `graveyard-ability` the engine would bring:
**Gollum, Patient Plotter** {1}{B} — Legendary Creature — Halfling Horror 3/1
> When Gollum leaves the battlefield, the Ring tempts you.
> {B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

**P004c** — for `has:card+madness` the engine would bring:
**Biting Rain** {2}{B}{B} — Sorcery
> All creatures get -2/-2 until end of turn.
> Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P004d** — for `has:card+madness` the engine would bring:
**Call to the Netherworld** {B} — Sorcery
> Return target black creature card from your graveyard to your hand.
> Madness {0} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

---

### C005
**Selesnya Eulogist** {2}{G} — Creature — Centaur Druid 3/3
> {2}{G}: Exile target creature card from a graveyard, then populate. (Create a token that's a copy of a creature token you control.)

The engine says it looks for: `tokens`, `big-tokens`

**P005a** — for `big-tokens` the engine would bring:
**Chrome Replicator** {5} — Artifact Creature — Construct 4/4
> When this creature enters, if you control two or more nonland, nontoken permanents with the same name as one another, create a 4/4 colorless Construct artifact creature token.

**P005b** — for `big-tokens` the engine would bring:
**Penumbra Wurm** {5}{G}{G} — Creature — Wurm 6/6
> Trample
> When this creature dies, create a 6/6 black Wurm creature token with trample.

**P005c** — for `tokens` the engine would bring:
**Conclave Cavalier** {G}{G}{W}{W} — Creature — Centaur Knight 4/4
> Vigilance
> When this creature dies, create two 2/2 green and white Elf Knight creature tokens with vigilance.

**P005d** — for `tokens` the engine would bring:
**Titan Forge** {3} — Artifact
> {3}, {T}: Put a charge counter on this artifact.
> {T}, Remove three charge counters from this artifact: Create a 9/9 colorless Golem artifact creature token.

---

### C006
**Maulfist Doorbuster** {3}{R} — Creature — Human Warrior 4/2
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}. If you do, target creature can't block this turn.

The engine says it looks for: `energy`, `saboteur`

**P006a** — for `saboteur` the engine would bring:
**Rapacious One** {5}{R} — Creature — Eldrazi Drone 5/4
> Trample
> Whenever this creature deals combat damage to a player, create that many 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

**P006b** — for `saboteur` the engine would bring:
**Orcrist, Goblin-cleaver** {3} — Legendary Artifact — Equipment
> Equipped creature gets +2/+2 and has trample.
> Whenever equipped creature deals combat damage to a player, choose a creature type. Create a Treasure token for each creature you control of that type.
> Equip {3}

**P006c** — for `energy` the engine would bring:
**Electrostatic Pummeler** {3} — Artifact Creature — Construct 1/1
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}{E}{E}: This creature gets +X/+X until end of turn, where X is its power.

**P006d** — for `energy` the engine would bring:
**Thriving Grubs** {1}{R} — Creature — Gremlin 2/1
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

---

### C007
**Flexible Waterbender** {3}{U} — Creature — Human Warrior Ally 2/5
> Vigilance
> Waterbend {3}: This creature has base power and toughness 5/2 until end of turn. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

The engine says it looks for: `tokens`, `artifacts`

**P007a** — for `artifacts` the engine would bring:
**Caged Sun** {6} — Artifact
> As this artifact enters, choose a color.
> Creatures you control of the chosen color get +1/+1.
> Whenever a land's ability causes you to add one or more mana of the chosen color, add an additional one mana of that color.

**P007b** — for `artifacts` the engine would bring:
**Papercraft Decoy** {2} — Artifact Creature — Frog 2/1
> When this creature leaves the battlefield, you may pay {2}. If you do, draw a card.

**P007c** — for `tokens` the engine would bring:
**Hermes, Overseer of Elpis** {3}{U} — Legendary Creature — Elder Wizard 2/4
> Whenever you cast a noncreature spell, create a 1/1 blue Bird creature token with flying and vigilance.
> Whenever you attack with one or more Birds, scry 2.

**P007d** — for `tokens` the engine would bring:
**Tatsumasa, the Dragon's Fang** {6} — Legendary Artifact — Equipment
> Equipped creature gets +5/+5.
> {6}, Exile Tatsumasa: Create a 5/5 blue Dragon Spirit creature token with flying. Return Tatsumasa to the battlefield under its owner's control when that token dies.
> Equip {3}

---

### C008
**Windcrag Siege** {1}{R}{W} — Enchantment
> As this enchantment enters, choose Mardu or Jeskai.
> • Mardu — If a creature attacking causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
> • Jeskai — At the beginning of your upkeep, create a 1/1 red Goblin creature token. It gains lifelink and haste until end of turn.

The engine says it looks for: `attack-trigger`

**P008a** — for `attack-trigger` the engine would bring:
**Hand That Feeds** {1}{R} — Creature — Mutant 2/2
> Delirium — Whenever this creature attacks while there are four or more card types among cards in your graveyard, it gets +2/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

**P008b** — for `attack-trigger` the engine would bring:
**Epistolary Librarian** {2}{W}{U} — Creature — Astartes Wizard 3/4
> Veil of Time — Whenever this creature attacks, you may cast a spell with mana value X or less from your hand without paying its mana cost, where X is the number of attacking creatures.

---

### C009
**Prowling Geistcatcher** {3}{B} — Creature — Human Rogue 2/4
> Whenever you sacrifice another creature, exile it. If that creature was a token, put a +1/+1 counter on this creature.
> When this creature leaves the battlefield, return each card exiled with it to the battlefield under your control.

The engine says it looks for: `sac-outlet`, `tokens`

**P009a** — for `sac-outlet` the engine would bring:
**Corpse Traders** {3}{B} — Creature — Human Rogue 3/3
> {2}{B}, Sacrifice a creature: Target opponent reveals their hand. You choose a card from it. That player discards that card. Activate only as a sorcery.

**P009b** — for `sac-outlet` the engine would bring:
**Skullport Merchant** {2}{B} — Creature — Dwarf Citizen 1/4
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {1}{B}, Sacrifice another creature or a Treasure: Draw a card.

**P009c** — for `tokens` the engine would bring:
**Rampage of the Valkyries** {3}{W}{B} — Enchantment
> When this enchantment enters, create a 4/4 white Angel creature token with flying and vigilance.
> Whenever an Angel you control dies, each other player sacrifices a creature of their choice.

**P009d** — for `tokens` the engine would bring:
**Agents of HYDRA** {1}{B} — Creature — Human Spy Villain 1/1
> When this creature dies, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

---

### C010
**Hungering Hydra** {X}{G} — Creature — Hydra 0/0
> This creature enters with X +1/+1 counters on it.
> This creature can't be blocked by more than one creature.
> Whenever this creature is dealt damage, put that many +1/+1 counters on it. (It must survive the damage to get the counters.)

The engine says it looks for: `self-damage`

**P010a** — for `self-damage` the engine would bring:
**Ticking Gnomes** {3} — Artifact Creature — Gnome 3/3
> Echo {3} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> Sacrifice this creature: It deals 1 damage to any target.

**P010b** — for `self-damage` the engine would bring:
**Pit Fight** {1}{R/G} — Instant
> Target creature you control fights another target creature. (Each deals damage equal to its power to the other.)

---

### C011
**Cabaretti Ascendancy** {R}{G}{W} — Enchantment
> At the beginning of your upkeep, look at the top card of your library. If it's a creature or planeswalker card, you may reveal it and put it into your hand. If you don't put the card into your hand, you may put it on the bottom of your library.

The engine says it looks for: `planeswalkers`, `fixing`

**P011a** — for `planeswalkers` the engine would bring:
**Wrenn and Seven** {3}{G}{G} — Legendary Planeswalker — Wrenn
> +1: Reveal the top four cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.
> 0: Put any number of land cards from your hand onto the battlefield tapped.
> −3: Create a green Treefolk creature token with reach and "This token's power and toughness are each equal to the number of lands you control."
> −8: Return all permanent cards from your graveyard to your hand. You get an emblem with "You have no maximum hand size."

**P011b** — for `planeswalkers` the engine would bring:
**Huatli, Warrior Poet** {3}{R}{W} — Legendary Planeswalker — Huatli
> +2: You gain life equal to the greatest power among creatures you control.
> 0: Create a 3/3 green Dinosaur creature token with trample.
> −X: Huatli deals X damage divided as you choose among any number of target creatures. Creatures dealt damage this way can't block this turn.

**P011c** — for `fixing` the engine would bring:
**Scarecrow Guide** {2} — Artifact Creature — Scarecrow 2/1
> Reach
> {1}: Add one mana of any color. Activate only once each turn.

**P011d** — for `fixing` the engine would bring:
**Dragonstorm Globe** {3} — Artifact
> Each Dragon you control enters with an additional +1/+1 counter on it.
> {T}: Add one mana of any color.

---

### C012
**Splinter, Aging Champion** {2}{W} — Legendary Creature — Mutant Ninja Rat 2/2
> When Splinter enters, destroy up to one target tapped creature.
> When Splinter leaves the battlefield, you and another target player each draw a card.

The engine says it looks for: `sac-outlet`, `blink`, `tapper`, `has:card+tapper|freeze`

**P012a** — for `tapper` the engine would bring:
**Snare Tactician** {2}{W} — Creature — Human Soldier 2/3
> Whenever you cycle a card, tap target creature an opponent controls.

**P012b** — for `tapper` the engine would bring:
**Piercing Rays** {1}{W} — Sorcery
> Exile target tapped creature.
> Forecast — {2}{W}, Reveal this card from your hand: Tap target untapped creature. (Activate this ability only during your upkeep and only once each turn.)

**P012c** — for `has:card+tapper|freeze` the engine would bring:
**Greatsword of Tyr** {1}{W} — Artifact — Equipment
> Whenever equipped creature attacks, put a +1/+1 counter on it and tap up to one target creature defending player controls.
> Equip {W} ({W}: Attach to target creature you control. Equip only as a sorcery.)

**P012d** — for `has:card+tapper|freeze` the engine would bring:
**Leonin Bola** {1} — Artifact — Equipment
> Equipped creature has "{T}, Unattach Leonin Bola: Tap target creature."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P012e** — for `sac-outlet` the engine would bring:
**The Golden Throne** {4} — Legendary Artifact
> Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
> A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

**P012f** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

---

### C013
**Gleaming Geardrake** {U}{R} — Artifact Creature — Drake 1/1
> Flying
> When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice an artifact, put a +1/+1 counter on this creature.

The engine says it looks for: `artifacts`, `food`, `has:card+treasure|food|clues`

**P013a** — for `artifacts` the engine would bring:
**Akroma's Memorial** {7} — Legendary Artifact
> Creatures you control have flying, first strike, vigilance, trample, haste, and protection from black and from red.

**P013b** — for `artifacts` the engine would bring:
**Doom's Time Platform** {4} — Artifact
> Whenever you attack, exile target nonland card from your graveyard with two time counters on it. If it doesn't have suspend, it gains suspend. (At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. If it's a creature, it has haste.)

**P013c** — for `has:card+treasure|food|clues` the engine would bring:
**Deadeye Plunderers** {3}{U}{B} — Creature — Human Pirate 3/3
> This creature gets +1/+1 for each artifact you control.
> {2}{U}{B}: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P013d** — for `has:card+treasure|food|clues` the engine would bring:
**Great Train Heist** {R} — Instant
> Spree (Choose one or more additional costs.)
> + {2}{R} — Untap all creatures you control. If it's your combat phase, there is an additional combat phase after this phase.
> + {2} — Creatures you control get +1/+0 and gain first strike until end of turn.
> + {R} — Choose target opponent. Whenever a creature you control deals combat damage to that player this turn, create a tapped Treasure token.

**P013e** — for `food` the engine would bring:
**The Third Doctor** {2}{G}{U} — Legendary Creature — Time Lord Doctor 2/2
> Trample
> The Third Doctor gets +1/+1 for each noncreature token you control.
> When The Third Doctor enters, create your choice of a Clue token, a Food token, or a Treasure token.

**P013f** — for `food` the engine would bring:
**Bumbleflower's Sharepot** {2} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {5}, {T}, Sacrifice this artifact: Destroy target nonland permanent. Activate only as a sorcery.

---

### C014
**Seraph of New Capenna // Seraph of New Phyrexia** {2}{W} — Creature — Angel Soldier // Creature — Phyrexian Angel 2/2
> Flying
> {4}{B/P}: Transform this creature. Activate only as a sorcery. ({B/P} can be paid with either {B} or 2 life.) // Flying
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, this creature gets +2/+1 until end of turn.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`, `artifact-tokens`

**P014a** — for `artifact-tokens` the engine would bring:
**Jandor, Fortuned Traveler** {1}{R}{G}{W} — Legendary Creature — Human Citizen 2/4
> Each Beast, Camel, Horse, Elephant, and Wolf creature you control is a Mount in addition to its other types and has saddle 2. (Tap any number of other creatures you control with total power 2 or more: That Mount becomes saddled until end of turn. Saddle only as a sorcery.)
> Whenever a saddled creature you control attacks, it gets +2/+2 until end of turn. Draw a card. Create a Food token.

**P014b** — for `artifact-tokens` the engine would bring:
**Officious Interrogation** {W}{U} — Instant
> This spell costs {W}{U} more to cast for each target beyond the first.
> Choose any number of target players. Investigate X times, where X is the total number of creatures those players control.

**P014c** — for `sacrifice-fodder` the engine would bring:
**Basilica Shepherd** {3}{W}{W} — Creature — Phyrexian Angel 3/3
> Flying
> When this creature enters, create two 1/1 colorless Phyrexian Mite artifact creature tokens with toxic 1 and "This token can't block." (Players dealt combat damage by them also get a poison counter.)

**P014d** — for `sacrifice-fodder` the engine would bring:
**Parish-Blade Trainee** {1}{W} — Creature — Human Soldier 1/2
> Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
> When this creature dies, put its counters on target creature you control.

**P014e** — for `death-payoff` the engine would bring:
**Unruly Mob** {1}{W} — Creature — Human 1/1
> Whenever another creature you control dies, put a +1/+1 counter on this creature.

**P014f** — for `death-payoff` the engine would bring:
**Sandbender Scavengers** {W}{B} — Creature — Human Rogue 1/1
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.
> When this creature dies, you may exile it. When you do, return target creature card with mana value less than or equal to this creature's power from your graveyard to the battlefield.

---

### C015
**Hexhaven Invigorator** {G}{G}{G}{G} — Creature — Chimera Horror 6/6
> Vigilance
> Whenever this creature is dealt damage, you may search your library for up to that many land cards, put them onto the battlefield tapped, then shuffle.

The engine says it looks for: `self-damage`

**P015a** — for `self-damage` the engine would bring:
**Triskelion** {6} — Artifact Creature — Construct 1/1
> This creature enters with three +1/+1 counters on it.
> Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

**P015b** — for `self-damage` the engine would bring:
**Troll Negotiations** {2}{G}{G} — Sorcery
> Put two +1/+1 counters on target creature you control. Then it fights target creature an opponent controls. (Each deals damage equal to its power to the other.)

---

### C016
**Roil Cartographer** {1}{U} — Creature — Merfolk Rogue 1/3
> Landfall — Whenever a land you control enters, you get {E} (an energy counter).
> {T}, Pay six {E}: Draw three cards.

The engine says it looks for: `landfall`, `energy`

**P016a** — for `energy` the engine would bring:
**Volatile Stormdrake** {1}{U} — Creature — Drake 3/2
> Flying, hexproof from activated and triggered abilities
> When this creature enters, exchange control of this creature and target creature an opponent controls. If you do, you get {E}{E}{E}{E}, then sacrifice that creature unless you pay an amount of {E} equal to its mana value.

**P016b** — for `energy` the engine would bring:
**Shielded Aether Thief** {1}{U} — Creature — Vedalken Rogue 0/4
> Flash (You may cast this spell any time you could cast an instant.)
> Whenever this creature blocks, you get {E} (an energy counter).
> {T}, Pay {E}{E}{E}: Draw a card.

**P016c** — for `landfall` the engine would bring:
**PuPu UFO** {2} — Artifact Creature — Construct Alien 0/4
> Flying
> {T}: You may put a land card from your hand onto the battlefield.
> {3}: Until end of turn, this creature's base power becomes equal to the number of Towns you control.

**P016d** — for `landfall` the engine would bring:
**Lessons from Life** {2}{G}{U} — Sorcery
> Draw three cards. You may put a land card from your hand onto the battlefield tapped.

---

### C017
**Ranar the Ever-Watchful** {2}{W}{U} — Legendary Creature — Spirit Warrior 2/3
> Flying, vigilance
> The first card you foretell each turn costs {0} to foretell.
> Whenever one or more cards are put into exile from your hand or a spell or ability you control exiles one or more permanents from the battlefield, create a 1/1 white Spirit creature token with flying.

The engine says it looks for: `cast-from-exile`, `plot`

**P017a** — for `plot` the engine would bring:
**Sheriff of Safe Passage** {2}{W} — Creature — Human Knight 0/0
> This creature enters with a +1/+1 counter on it plus an additional +1/+1 counter on it for each other creature you control.
> Plot {1}{W} (You may pay {1}{W} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P017b** — for `plot` the engine would bring:
**Stagecoach Security** {4}{W} — Creature — Human Soldier 4/5
> When this creature enters, creatures you control get +1/+1 and gain vigilance until end of turn.
> Plot {3}{W} (You may pay {3}{W} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P017c** — for `cast-from-exile` the engine would bring:
**Hypnotic Sprite // Mesmeric Glare** {U}{U} // {2}{U} — Creature — Faerie // Instant — Adventure 2/1
> Flying // Counter target spell with mana value 3 or less. (Then exile this card. You may cast the creature later from exile.)

**P017d** — for `cast-from-exile` the engine would bring:
**Shepherd of the Cosmos** {4}{W}{W} — Creature — Angel Warrior 3/3
> Flying
> When this creature enters, return target permanent card with mana value 2 or less from your graveyard to the battlefield.
> Foretell {3}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

---

### C018
**Savage Beating** {3}{R}{R} — Instant
> Cast this spell only during combat on your turn.
> Choose one —
> • Creatures you control gain double strike until end of turn.
> • Untap all creatures you control. After this phase, there is an additional combat phase.
> Entwine {1}{R} (Choose both if you pay the entwine cost.)

The engine says it looks for: `attackers`, `attack-trigger`

**P018a** — for `attack-trigger` the engine would bring:
**Targ Nar, Demon-Fang Gnoll** {R}{G} — Legendary Creature — Gnoll 2/2
> Pack tactics — Whenever Targ Nar attacks, if you attacked with creatures with total power 6 or greater this combat, attacking creatures get +1/+0 until end of turn.
> {2}{R}{G}: Double Targ Nar's power and toughness until end of turn.

**P018b** — for `attack-trigger` the engine would bring:
**Gouged Zealot** {3}{R} — Creature — Cyclops Berserker 4/3
> Reach
> Delirium — Whenever this creature attacks, if there are four or more card types among cards in your graveyard, this creature deals 1 damage to each creature defending player controls.

**P018c** — for `attackers` the engine would bring:
**Retriever Phoenix** {3}{R} — Creature — Phoenix 2/2
> Flying, haste
> When this creature enters, if you cast it, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)
> As long as this card is in your graveyard, if you would learn, you may instead return this card to the battlefield.

**P018d** — for `attackers` the engine would bring:
**Speedball, New Warrior** {2}{U/R} — Legendary Creature — Human Hero 2/2
> Whenever a player casts a spell that targets Speedball, he gets +2/+2 until end of turn. You may choose new targets for that spell.

---

### C019
**Master Piandao** {4}{W} — Legendary Creature — Human Warrior Ally 4/4
> First strike
> Whenever Master Piandao attacks, look at the top four cards of your library. You may reveal an Ally, Equipment, or Lesson card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `equipment`, `tribe-ally`, `lessons`

**P019a** — for `equipment` the engine would bring:
**Heavy Arbalest** {3} — Artifact — Equipment
> Equipped creature doesn't untap during its controller's untap step.
> Equipped creature has "{T}: This creature deals 2 damage to any target."
> Equip {4}

**P019b** — for `equipment` the engine would bring:
**Murderer's Axe** {4} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip—Discard a card.

**P019c** — for `lessons` the engine would bring:
**Restoration Seminar** {5}{W}{W} — Sorcery — Lesson
> Return target nonland permanent card from your graveyard to the battlefield.
> Paradigm (Then exile this spell. After you first resolve a spell with this name, you may cast a copy of it from exile without paying its mana cost at the beginning of each of your first main phases.)

**P019d** — for `lessons` the engine would bring:
**Yip Yip!** {W} — Instant — Lesson
> Target creature you control gets +2/+2 until end of turn. If that creature is an Ally, it also gains flying until end of turn.

**P019e** — for `tribe-ally` the engine would bring:
**Spawnbinder Mage** {3}{W} — Creature — Human Wizard Ally 2/4
> Cohort — {T}, Tap an untapped Ally you control: Tap target creature.

**P019f** — for `tribe-ally` the engine would bring:
**Makindi Aeronaut** {1}{W} — Creature — Kor Scout Ally 1/3
> Flying

---

### C020
**Samwise the Stouthearted** {1}{W} — Legendary Creature — Halfling Peasant 2/1
> Flash
> When Samwise enters, choose up to one target permanent card in your graveyard that was put there from the battlefield this turn. Return it to your hand. Then the Ring tempts you.

The engine says it looks for: `death-trigger`, `sac-outlet`, `ring`

**P020a** — for `ring` the engine would bring:
**Took Reaper** {1}{W} — Creature — Halfling Peasant 2/1
> When this creature dies, the Ring tempts you.

**P020b** — for `ring` the engine would bring:
**Stalwarts of Osgiliath** {4}{W} — Creature — Human Soldier 4/3
> When this creature enters, the Ring tempts you.
> Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

**P020c** — for `sac-outlet` the engine would bring:
**Baron Bertram Graywater** {2}{W}{B} — Legendary Creature — Vampire Noble 3/4
> Whenever one or more tokens you control enter, create a 1/1 black Vampire Rogue creature token with lifelink. This ability triggers only once each turn.
> {1}{B}, Sacrifice another creature or artifact: Draw a card.

**P020d** — for `sac-outlet` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P020e** — for `death-trigger` the engine would bring:
**Bucky Barnes, Eager Ally** {1}{W} — Legendary Creature — Human Soldier Hero 2/2
> Vigilance
> When Bucky Barnes dies, look at the top four cards of your library. You may reveal an Equipment, Hero, or Soldier card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P020f** — for `death-trigger` the engine would bring:
**Meadowboon** {2}{W}{W} — Creature — Elemental 3/3
> When this creature leaves the battlefield, put a +1/+1 counter on each creature target player controls.
> Evoke {3}{W} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

---

### C121
**Dragon's Approach** {2}{R} — Sorcery
> Dragon's Approach deals 3 damage to each opponent. You may exile this spell and four cards named Dragon's Approach from your graveyard. If you do, search your library for a Dragon creature card, put it onto the battlefield, then shuffle.
> A deck can have any number of cards named Dragon's Approach.

The engine says it looks for: `card:Dragon's_Approach`, `tribe-dragon`, `attackers`

(no card in the pool supplies `card:Dragon's_Approach`)

**P121c** — for `tribe-dragon` the engine would bring:
**Wake the Dragon** {4}{B}{R} — Sorcery
> Create a 6/6 black and red Dragon creature token with flying, menace, and "Whenever this token deals combat damage to a player, gain control of target artifact that player controls."
> Flashback {6}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P121d** — for `tribe-dragon` the engine would bring:
**Sarkhan the Masterless** {3}{R}{R} — Legendary Planeswalker — Sarkhan
> Whenever a creature attacks you or a planeswalker you control, each Dragon you control deals 1 damage to that creature.
> +1: Until end of turn, each planeswalker you control becomes a 4/4 red Dragon creature and gains flying.
> −3: Create a 4/4 red Dragon creature token with flying.

**P121e** — for `attackers` the engine would bring:
**Palladium Myr** {3} — Artifact Creature — Myr 2/2
> {T}: Add {C}{C}.

**P121f** — for `attackers` the engine would bring:
**Glint-Horn Buccaneer** {1}{R}{R} — Creature — Minotaur Pirate 2/4
> Haste
> Whenever you discard a card, this creature deals 1 damage to each opponent.
> {1}{R}, Discard a card: Draw a card. Activate only if this creature is attacking.

---

### C122
**Dire Tactics** {W}{B} — Instant
> Exile target creature. If you don't control a Human, you lose life equal to that creature's toughness.

The engine says it looks for: `tribe-human`

**P122a** — for `tribe-human` the engine would bring:
**Benalish Honor Guard** {1}{W} — Creature — Human Knight 2/2
> This creature gets +1/+0 for each legendary creature you control.

**P122b** — for `tribe-human` the engine would bring:
**Kin-Tree Nurturer** {2}{B} — Creature — Human Druid 2/1
> Lifelink
> When this creature enters, it endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

---

### C123
**Harvest Wurm** {1}{G} — Creature — Wurm 3/2
> When this creature enters, sacrifice it unless you return a basic land card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `mill`, `discard`, `lands-in-graveyard`

**P123a** — for `mill` the engine would bring:
**Something Worth Saving** {1}{G} — Instant
> Mill four cards. You may put a permanent card from among them into your hand. You gain 1 life. (To mill four cards, put the top four cards of your library into your graveyard.)

**P123b** — for `mill` the engine would bring:
**Vessel of Nascency** {G} — Enchantment
> {1}{G}, Sacrifice this enchantment: Reveal the top four cards of your library. You may put an artifact, creature, enchantment, land, or planeswalker card from among them into your hand. Put the rest into your graveyard.

**P123c** — for `graveyard` the engine would bring:
**Grisly Salvage** {B}{G} — Instant
> Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

**P123d** — for `graveyard` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P123e** — for `discard` the engine would bring:
**Collector's Vault** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P123f** — for `discard` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

---

### C124
**Magistrate's Scepter** {3} — Artifact
> {4}, {T}: Put a charge counter on this artifact.
> {T}, Remove three charge counters from this artifact: Take an extra turn after this one.

The engine says it looks for: `proliferate`

**P124a** — for `proliferate` the engine would bring:
**Merfolk Skydiver** {G}{U} — Creature — Merfolk Mutant 1/1
> Flying
> When this creature enters, put a +1/+1 counter on target creature you control.
> {3}{G}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P124b** — for `proliferate` the engine would bring:
**Vat Emergence** {4}{B} — Sorcery
> Put target creature card from a graveyard onto the battlefield under your control. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C125
**Ninja of the New Moon** {3}{B}{B} — Creature — Spirit Ninja 6/3
> Ninjutsu {3}{B} ({3}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)

The engine says it looks for: `evasion-granting`, `evasion`, `fliers`, `has:creature+etb`

**P125a** — for `fliers` the engine would bring:
**Demonic Taskmaster** {2}{B} — Creature — Demon 4/3
> Flying
> At the beginning of your upkeep, sacrifice a creature other than this creature.

**P125b** — for `fliers` the engine would bring:
**Cloud of Darkness** {2}{B}{G}{G} — Legendary Creature — Avatar 3/3
> Flying
> Particle Beam — When Cloud of Darkness enters, target creature an opponent controls gets -X/-X until end of turn, where X is the number of permanent cards in your graveyard.

**P125c** — for `evasion-granting` the engine would bring:
**Inner Demon** {2}{B}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2, has flying, and is a Demon in addition to its other types.
> When this Aura enters, all non-Demon creatures get -2/-2 until end of turn.

**P125d** — for `evasion-granting` the engine would bring:
**Harvest Hand // Scrounged Scythe** {3} — Artifact Creature — Scarecrow // Artifact — Equipment 2/2
> When this creature dies, return it to the battlefield transformed under your control. // Equipped creature gets +1/+1.
> As long as equipped creature is a Human, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P125e** — for `evasion` the engine would bring:
**Nullpriest of Oblivion** {1}{B} — Creature — Vampire Cleric 2/1
> Kicker {3}{B} (You may pay an additional {3}{B} as you cast this spell.)
> Lifelink
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, if it was kicked, return target creature card from your graveyard to the battlefield.

**P125f** — for `evasion` the engine would bring:
**Blood-Toll Harpy** {2}{B} — Creature — Harpy 2/1
> Flying
> When this creature enters, each player loses 1 life.

---

### C126
**Soulherder** {1}{W}{U} — Creature — Spirit 1/1
> Whenever a creature is exiled from the battlefield, put a +1/+1 counter on this creature.
> At the beginning of your end step, you may exile another target creature you control, then return that card to the battlefield under its owner's control.

The engine says it looks for: `etb`

**P126a** — for `etb` the engine would bring:
**Aven Gagglemaster** {3}{W}{W} — Creature — Bird Warrior 4/3
> Flying
> When this creature enters, you gain 2 life for each creature you control with flying.

**P126b** — for `etb` the engine would bring:
**Neurok Invisimancer** {1}{U}{U} — Creature — Human Wizard 2/1
> This creature can't be blocked.
> When this creature enters, target creature can't be blocked this turn.

---

### C127
**Valduk, Keeper of the Flame** {2}{R} — Legendary Creature — Human Shaman 3/2
> At the beginning of combat on your turn, for each Aura and Equipment attached to Valduk, create a 3/1 red Elemental creature token with trample and haste. Exile those tokens at the beginning of the next end step.

The engine says it looks for: `auras`, `equipment`

**P127a** — for `auras` the engine would bring:
**Clout of the Dominus** {U/R} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is blue, it gets +1/+1 and has shroud. (It can't be the target of spells or abilities.)
> As long as enchanted creature is red, it gets +1/+1 and has haste.

**P127b** — for `auras` the engine would bring:
**Embereth Veteran** {R} — Creature — Human Knight 2/1
> {1}, Sacrifice this creature: Create a Young Hero Role token attached to another target creature. (If you control another Role on it, put that one into the graveyard. Enchanted creature has "Whenever this creature attacks, if its toughness is 3 or less, put a +1/+1 counter on it.")

**P127c** — for `equipment` the engine would bring:
**Nemesis Mask** {3} — Artifact — Equipment
> All creatures able to block equipped creature do so.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P127d** — for `equipment` the engine would bring:
**Trusty Machete** {1} — Artifact — Equipment
> Equipped creature gets +2/+1.
> Equip {2}

---

### C128
**Gideon's Company** {3}{W} — Creature — Human Soldier 3/3
> Whenever you gain life, put two +1/+1 counters on this creature.
> {3}{W}: Put a loyalty counter on target Gideon planeswalker.

The engine says it looks for: `lifegain`, `has:planeswalker+gideon`

**P128a** — for `lifegain` the engine would bring:
**Sunblade Angel** {5}{W} — Creature — Angel 3/3
> Flying, first strike, vigilance, lifelink

**P128b** — for `lifegain` the engine would bring:
**Mangara, the Diplomat** {3}{W} — Legendary Creature — Human Cleric 2/4
> Lifelink
> Whenever an opponent attacks with creatures, if two or more of those creatures are attacking you and/or planeswalkers you control, draw a card.
> Whenever an opponent casts their second spell each turn, draw a card.

**P128c** — for `has:planeswalker+gideon` the engine would bring:
**Gideon Jura** {3}{W}{W} — Legendary Planeswalker — Gideon
> +2: During target opponent's next turn, creatures that player controls attack Gideon Jura if able.
> −2: Destroy target tapped creature.
> 0: Until end of turn, Gideon Jura becomes a 6/6 Human Soldier creature that's still a planeswalker. Prevent all damage that would be dealt to him this turn.

**P128d** — for `has:planeswalker+gideon` the engine would bring:
**Gideon, Ally of Zendikar** {2}{W}{W} — Legendary Planeswalker — Gideon
> +1: Until end of turn, Gideon becomes a 5/5 Human Soldier Ally creature with indestructible that's still a planeswalker. Prevent all damage that would be dealt to him this turn.
> 0: Create a 2/2 white Knight Ally creature token.
> −4: You get an emblem with "Creatures you control get +1/+1."

---

### C129
**Shuttlecraft Galileo** {3}{W} — Legendary Artifact — Spacecraft 3/3
> Landfall — Whenever a land you control enters, create a 1/1 red Officer creature token.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
> 6+ | Flying
> Whenever Shuttlecraft Galileo attacks, up to seven target attacking creatures gain flying until end of turn.

The engine says it looks for: `landfall`, `saboteur`

**P129a** — for `saboteur` the engine would bring:
**Risona, Asari Commander** {1}{R}{W} — Legendary Creature — Human Samurai 3/3
> Haste
> Whenever Risona deals combat damage to a player, if it doesn't have an indestructible counter on it, put an indestructible counter on it.
> Whenever combat damage is dealt to you, remove an indestructible counter from Risona.

**P129b** — for `saboteur` the engine would bring:
**Soltari Visionary** {1}{W}{W} — Creature — Soltari Cleric 2/2
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever this creature deals damage to a player, destroy target enchantment that player controls.

**P129c** — for `landfall` the engine would bring:
**Choco, Seeker of Paradise** {1}{G}{W}{U} — Legendary Creature — Bird 3/5
> Whenever one or more Birds you control attack, look at that many cards from the top of your library. You may put one of them into your hand. Then put any number of land cards from among them onto the battlefield tapped and the rest into your graveyard.
> Landfall — Whenever a land you control enters, Choco gets +1/+0 until end of turn.

**P129d** — for `landfall` the engine would bring:
**Burnished Hart** {3} — Artifact Creature — Elk 2/2
> {3}, Sacrifice this creature: Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

---

### C130
**Contagion Clasp** {2} — Artifact
> When this artifact enters, put a -1/-1 counter on target creature.
> {4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `minus-counters`, `counters`, `poison`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`

**P130a** — for `minus-counters` the engine would bring:
**Instill Infection** {3}{B} — Instant
> Put a -1/-1 counter on target creature.
> Draw a card.

**P130b** — for `minus-counters` the engine would bring:
**Gnarlbark Elm** {2}{B} — Creature — Treefolk Warlock 3/4
> This creature enters with two -1/-1 counters on it.
> {2}{B}, Remove two counters from this creature: Target creature gets -2/-2 until end of turn. Activate only as a sorcery.

**P130c** — for `counters` the engine would bring:
**Show of Confidence** {1}{W} — Instant
> When you cast this spell, copy it for each other instant and sorcery spell you've cast this turn. You may choose new targets for the copies.
> Put a +1/+1 counter on target creature. It gains vigilance until end of turn.

**P130d** — for `counters` the engine would bring:
**Wall of Resurgence** {2}{W} — Creature — Wall 0/6
> Defender
> When this creature enters, you may put three +1/+1 counters on target land you control. If you do, that land becomes a 0/0 Elemental creature with haste that's still a land.

**P130e** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Vault 112: Sadistic Simulation** {2}{U}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Tap up to one target creature and put a stun counter on it. You get {E}{E} (two energy counters).
> III — Pay any amount of {E}. If you paid one or more {E} this way, shuffle your library, then exile that many cards from the top. You may play one of those cards without paying its mana cost.

**P130f** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Jace, Architect of Thought** {2}{U}{U} — Legendary Planeswalker — Jace
> +1: Until your next turn, whenever a creature an opponent controls attacks, it gets -1/-0 until end of turn.
> −2: Reveal the top three cards of your library. An opponent separates those cards into two piles. Put one pile into your hand and the other on the bottom of your library in any order.
> −8: For each player, search that player's library for a nonland card and exile it, then that player shuffles. You may cast those cards without paying their mana costs.

---

### C131
**Quirion Ranger** {G} — Creature — Elf Ranger 1/1
> Return a Forest you control to its owner's hand: Untap target creature. Activate only once each turn.

The engine says it looks for: `tap-ability`

**P131a** — for `tap-ability` the engine would bring:
**Oashra Cultivator** {G} — Creature — Human Druid 0/3
> {2}{G}, {T}, Sacrifice this creature: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P131b** — for `tap-ability` the engine would bring:
**Kazandu Tuskcaller** {1}{G} — Creature — Human Shaman 1/1
> Level up {1}{G} ({1}{G}: Put a level counter on this. Level up only as a sorcery.)
> LEVEL 2-5
> 1/1
> {T}: Create a 3/3 green Elephant creature token.
> LEVEL 6+
> 1/1
> {T}: Create two 3/3 green Elephant creature tokens.

---

### C132
**Surly Badgersaur** {3}{R} — Creature — Badger Dinosaur 3/3
> Whenever you discard a creature card, put a +1/+1 counter on this creature.
> Whenever you discard a land card, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever you discard a noncreature, nonland card, this creature fights up to one target creature you don't control.

The engine says it looks for: `discard`, `noncreature`

**P132a** — for `noncreature` the engine would bring:
**Elemental Masterpiece** {5}{U}{R} — Sorcery
> Create two 4/4 blue and red Elemental creature tokens.
> {U/R}{U/R}, Discard this card: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P132b** — for `noncreature` the engine would bring:
**Shadow of the Goblin** {1}{R} — Enchantment
> Unreliable Visions — At the beginning of your first main phase, discard a card. If you do, draw a card.
> Undying Vengeance — Whenever you play a land or cast a spell from anywhere other than your hand, this enchantment deals 1 damage to each opponent.

**P132c** — for `discard` the engine would bring:
**Plargg, Dean of Chaos // Augusta, Dean of Order** {1}{R} — Legendary Creature — Orc Shaman // Legendary Creature — Human Cleric 2/2
> {T}, Discard a card: Draw a card.
> {4}{R}, {T}: Reveal cards from the top of your library until you reveal a nonlegendary, nonland card with mana value 3 or less. You may cast that card without paying its mana cost. Put all revealed cards not cast this way on the bottom of your library in a random order. // Other tapped creatures you control get +1/+0.
> Other untapped creatures you control get +0/+1.
> Whenever you attack, untap each creature you control, then tap any number of creatures you control.

**P132d** — for `discard` the engine would bring:
**Fast // Furious** {2}{R} // {3}{R}{R} — Instant // Sorcery
> Discard a card, then draw two cards. // Furious deals 3 damage to each creature without flying.

---

### C133
**Mr. Foxglove** {2}{G}{W}{U} — Legendary Creature — Fox Rogue 3/5
> Lifelink
> Whenever Mr. Foxglove attacks, draw cards equal to the number of cards in defending player's hand minus the number of cards in your hand. If you didn't draw cards this way, you may put a creature card from your hand onto the battlefield.

The engine says it looks for: `discard`, `empty-hand`, `hand-size`, `opp-draw`, `fixing`

**P133a** — for `hand-size` the engine would bring:
**Mind Spring** {X}{U}{U} — Sorcery
> Draw X cards.

**P133b** — for `hand-size` the engine would bring:
**Korvold, Gleeful Glutton** {5}{B}{R}{G} — Legendary Creature — Dragon Noble 4/4
> This spell costs {1} less to cast for each card type among permanents you've sacrificed this turn.
> Flying, trample, haste
> Whenever Korvold deals combat damage to a player, put X +1/+1 counters on Korvold and draw X cards, where X is the number of permanent types among cards in your graveyard.

**P133c** — for `opp-draw` the engine would bring:
**Runed Servitor** {2} — Artifact Creature — Construct 2/2
> When this creature dies, each player draws a card.

**P133d** — for `opp-draw` the engine would bring:
**Vision Skeins** {1}{U} — Instant
> Each player draws two cards.

**P133e** — for `discard` the engine would bring:
**Erratic Visionary** {1}{U} — Creature — Human Wizard 1/3
> {1}{U}, {T}: Draw a card, then discard a card.

**P133f** — for `discard` the engine would bring:
**Surge Mare** {U}{U} — Creature — Horse Fish 0/5
> This creature can't be blocked by green creatures.
> Whenever this creature deals damage to an opponent, you may draw a card. If you do, discard a card.
> {1}{U}: This creature gets +2/-2 until end of turn.

---

### C134
**Mana Drain** {U}{U} — Instant
> Counter target spell. At the beginning of your next main phase, add an amount of {C} equal to that spell's mana value.

The engine says it looks for: `mana-sink`

**P134a** — for `mana-sink` the engine would bring:
**Precognitive Perception** {3}{U}{U} — Instant
> Draw three cards.
> Addendum — If you cast this spell during your main phase, instead scry 3, then draw three cards.

**P134b** — for `mana-sink` the engine would bring:
**Fractalize** {X}{U} — Instant
> Until end of turn, target creature becomes a green and blue Fractal with base power and toughness each equal to X plus 1. (It loses all other colors and creature types.)

---

### C135
**Alistair, the Brigadier** {1}{G}{W}{U} — Legendary Creature — Human Soldier 3/3
> Whenever you cast a historic spell, create a 1/1 white Soldier creature token. (Artifacts, legendaries, and Sagas are historic.)
> Whenever Alistair attacks, you may pay {8}. If you do, creatures you control get +X/+X until end of turn, where X is the number of historic permanents you control.

The engine says it looks for: `artifacts`, `fixing`

**P135a** — for `fixing` the engine would bring:
**Tend the Sprigs** {2}{G} — Sorcery
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. Then if you control seven or more lands and/or Treefolk, create a 3/4 green Treefolk creature token with reach. (It can block creatures with flying.)

**P135b** — for `fixing` the engine would bring:
**Talisman of Curiosity** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {G} or {U}. This artifact deals 1 damage to you.

**P135c** — for `artifacts` the engine would bring:
**Paradise Mantle** {0} — Artifact — Equipment
> Equipped creature has "{T}: Add one mana of any color."
> Equip {1}

**P135d** — for `artifacts` the engine would bring:
**Chromatic Star** {1} — Artifact
> {1}, {T}, Sacrifice this artifact: Add one mana of any color.
> When this artifact is put into a graveyard from the battlefield, draw a card.

---

### C136
**Tergrid, God of Fright // Tergrid's Lantern** {3}{B}{B} — Legendary Creature — God // Legendary Artifact 4/5
> Menace
> Whenever an opponent sacrifices a nontoken permanent or discards a permanent card, you may put that card from a graveyard onto the battlefield under your control. // {T}: Target player loses 3 life unless they sacrifice a nonland permanent of their choice or discard a card.
> {3}{B}: Untap Tergrid's Lantern.

The engine says it looks for: `opp-discard`

**P136a** — for `opp-discard` the engine would bring:
**Unhinge** {2}{B} — Sorcery
> Target player discards a card.
> Draw a card.

**P136b** — for `opp-discard` the engine would bring:
**Check for Traps** {1}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. Exile that card. If an instant card or a card with flash is exiled this way, they lose 1 life. Otherwise, you lose 1 life.

---

### C137
**Breathkeeper Seraph** {4}{W}{W} — Creature — Angel 4/4
> Flying, soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
> As long as Breathkeeper Seraph is paired with another creature, each of those creatures has "When this creature dies, you may return it to the battlefield under its owner's control at the beginning of your next upkeep."

The engine says it looks for: `etb`, `has:creature+etb`, `sac-outlet`

**P137a** — for `etb` the engine would bring:
**Radiant's Dragoons** {3}{W} — Creature — Human Soldier 2/5
> Echo {3}{W} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> When this creature enters, you gain 5 life.

**P137b** — for `etb` the engine would bring:
**The Eighth Doctor** {4}{W}{U} — Legendary Creature — Time Lord Doctor 4/4
> When The Eighth Doctor enters, mill three cards.
> Once during each of your turns, you may play a historic land or cast a historic permanent spell from your graveyard. If you do, it gains "If this permanent would leave the battlefield, exile it instead of putting it anywhere else."

**P137c** — for `has:creature+etb` the engine would bring:
**Shrieking Grotesque** {2}{W} — Creature — Gargoyle 2/1
> Flying
> When this creature enters, if {B} was spent to cast it, target player discards a card.

**P137d** — for `has:creature+etb` the engine would bring:
**Inspiring Captain** {3}{W} — Creature — Human Knight 3/3
> When this creature enters, creatures you control get +1/+1 until end of turn.

**P137e** — for `sac-outlet` the engine would bring:
**Vish Kal, Blood Arbiter** {4}{W}{B}{B} — Legendary Creature — Vampire 5/5
> Flying, lifelink
> Sacrifice a creature: Put X +1/+1 counters on Vish Kal, where X is the sacrificed creature's power.
> Remove all +1/+1 counters from Vish Kal: Target creature gets -1/-1 until end of turn for each +1/+1 counter removed this way.

**P137f** — for `sac-outlet` the engine would bring:
**Commissar Severina Raine** {1}{W}{B} — Legendary Creature — Human Soldier 2/2
> Leading from the Front — Whenever Commissar Severina Raine attacks, each opponent loses X life, where X is the number of other attacking creatures.
> Summary Execution — {2}, Sacrifice another creature: You gain 2 life and draw a card.

---

### C138
**Consign // Oblivion** {1}{U} // {4}{B} — Instant // Sorcery
> Return target nonland permanent to its owner's hand. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Target opponent discards two cards.

The engine says it looks for: `discard`, `mill`

**P138a** — for `discard` the engine would bring:
**Fearless Swashbuckler** {1}{U}{R} — Creature — Fish Pirate 3/3
> Haste
> Vehicles you control have haste.
> Whenever you attack, if a Pirate and a Vehicle attacked this combat, draw three cards, then discard two cards.

**P138b** — for `discard` the engine would bring:
**Soothsayer Adept** {1}{U} — Creature — Merfolk Wizard 1/3
> {1}{U}, {T}: Draw a card, then discard a card.

**P138c** — for `mill` the engine would bring:
**Rakshasa's Bargain** {2/B}{2/G}{2/U} — Instant
> Look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard.

**P138d** — for `mill` the engine would bring:
**Breaking // Entering** {U}{B} // {4}{B}{R} — Sorcery // Sorcery
> Target player mills eight cards.
> Fuse (You may cast one or both halves of this card from your hand.) // Put a creature card from a graveyard onto the battlefield under your control. It gains haste until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

---

### C139
**Grazing Gladehart** {2}{G} — Creature — Antelope 2/2
> Landfall — Whenever a land you control enters, you may gain 2 life.

The engine says it looks for: `landfall`

**P139a** — for `landfall` the engine would bring:
**Spoils of Victory** {2}{G} — Sorcery
> Search your library for a Plains, Island, Swamp, Mountain, or Forest card and put that card onto the battlefield. Then shuffle.

**P139b** — for `landfall` the engine would bring:
**Encroaching Dragonstorm** {3}{G} — Enchantment
> When this enchantment enters, search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.
> When a Dragon you control enters, return this enchantment to its owner's hand.

---

### C140
**Wayfaring Temple** {1}{G}{W} — Creature — Elemental */*
> Wayfaring Temple's power and toughness are each equal to the number of creatures you control.
> Whenever this creature deals combat damage to a player, populate. (Create a token that's a copy of a creature token you control.)

The engine says it looks for: `evasion-granting`, `tokens`, `big-tokens`

**P140a** — for `big-tokens` the engine would bring:
**Selvala's Charge** {4}{G} — Sorcery
> Parley — Each player reveals the top card of their library. For each nonland card revealed this way, you create a 3/3 green Elephant creature token. Then each player draws a card.

**P140b** — for `big-tokens` the engine would bring:
**Lorehold Command** {3}{R}{W} — Instant
> Choose two —
> • Create a 3/2 red and white Spirit creature token.
> • Creatures you control get +1/+0 and gain indestructible and haste until end of turn.
> • Lorehold Command deals 3 damage to any target. Target player gains 3 life.
> • Sacrifice a permanent, then draw two cards.

**P140c** — for `evasion-granting` the engine would bring:
**Appa, Loyal Sky Bison** {4}{W}{W} — Legendary Creature — Bison Ally 4/4
> Flying
> Whenever Appa enters or attacks, choose one —
> • Target creature you control gains flying until end of turn.
> • Airbend another target nonland permanent you control. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

**P140d** — for `evasion-granting` the engine would bring:
**Trusted Pegasus** {2}{W} — Creature — Pegasus 2/2
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> Whenever this creature attacks, target attacking creature without flying gains flying until end of turn.

**P140e** — for `tokens` the engine would bring:
**Summoning Station** {7} — Artifact
> {T}: Create a 2/2 colorless Pincher creature token.
> Whenever an artifact is put into a graveyard from the battlefield, you may untap this artifact.

**P140f** — for `tokens` the engine would bring:
**Spectral Reserves** {3}{W} — Sorcery
> Create two 1/1 white Spirit creature tokens with flying. You gain 2 life.

---

### C141
**Fervent Paincaster** {2}{R} — Creature — Human Wizard 3/1
> {T}: This creature deals 1 damage to target player or planeswalker.
> {T}, Exert this creature: It deals 1 damage to target creature. (An exerted creature won't untap during your next untap step.)

The engine says it looks for: `untap`

**P141a** — for `untap` the engine would bring:
**Rally the Righteous** {1}{R}{W} — Instant
> Radiance — Untap target creature and each other creature that shares a color with it. Those creatures get +2/+0 until end of turn.

**P141b** — for `untap` the engine would bring:
**Seize the Day** {3}{R} — Sorcery
> Untap target creature. After this main phase, there is an additional combat phase followed by an additional main phase.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C142
**Butcher of Malakir** {5}{B}{B} — Creature — Vampire Warrior 5/4
> Flying
> Whenever this creature or another creature you control dies, each opponent sacrifices a creature of their choice.

The engine says it looks for: `sac-outlet`, `tokens`

**P142a** — for `tokens` the engine would bring:
**White Glove Gourmand** {2}{W}{B} — Creature — Human Noble 2/2
> When this creature enters, create two 1/1 white Human Soldier creature tokens.
> At the beginning of your end step, if another Human died under your control this turn, create a Food token.

**P142b** — for `tokens` the engine would bring:
**Madame Hydra** {2}{B}{R} — Legendary Creature — Human Villain 2/3
> Whenever you cast a Villain spell, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

**P142c** — for `sac-outlet` the engine would bring:
**Popular Egotist** {2}{B} — Creature — Human Rogue 3/2
> {1}{B}, Sacrifice another creature or enchantment: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)
> Whenever you sacrifice a permanent, target opponent loses 1 life and you gain 1 life.

**P142d** — for `sac-outlet` the engine would bring:
**Kor, Cause of Vengeance** {1}{R}{W}{B} — Legendary Creature — Klingon Warrior Officer 4/4
> Whenever you attack, you may sacrifice another creature. If you do, draw a card, then Klingons and Warriors you control get +2/+2 until end of turn.

---

### C143
**Graceful Restoration** {3}{W}{B} — Sorcery
> Choose one —
> • Return target creature card from your graveyard to the battlefield with an additional +1/+1 counter on it.
> • Return up to two target creature cards with power 2 or less from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`, `has:creature+pow<=2`

**P143a** — for `mill` the engine would bring:
**Daggerfang Duo** {2}{B} — Creature — Rat Squirrel 3/2
> Deathtouch
> When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P143b** — for `mill` the engine would bring:
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

**P143c** — for `graveyard` the engine would bring:
**Unsettling Twins** {3}{W} — Creature — Human 2/2
> When this creature enters, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

**P143d** — for `graveyard` the engine would bring:
**Legion Vanguard** {1}{B} — Creature — Vampire Soldier 2/2
> {1}, Sacrifice another creature: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P143e** — for `discard` the engine would bring:
**Narset, Jeskai Waymaster** {U}{R}{W} — Legendary Creature — Human Monk 3/4
> At the beginning of your end step, you may discard your hand. If you do, draw cards equal to the number of spells you've cast this turn.

**P143f** — for `discard` the engine would bring:
**Illuminator Virtuoso** {1}{W} — Creature — Human Rogue 1/1
> Double strike
> Whenever this creature becomes the target of a spell you control, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

---

### C144
**Bonder's Ornament** {3} — Artifact
> {T}: Add one mana of any color.
> {4}, {T}: Each player who controls a permanent named Bonder's Ornament draws a card.

The engine says it looks for: `card:Bonder's_Ornament`

(no card in the pool supplies `card:Bonder's_Ornament`)

---

### C145
**Defacing Duskmage // Vandal's Edit** {W}{B} // {1}{W}{B} — Creature — Dog Warlock // Instant 2/2
> Deathtouch
> Whenever an opponent draws their second card each turn, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Draw two cards. Each player loses 2 life.

The engine says it looks for: `opp-draw`

**P145a** — for `opp-draw` the engine would bring:
**Sign in Blood** {B}{B} — Sorcery
> Target player draws two cards and loses 2 life.

**P145b** — for `opp-draw` the engine would bring:
**Blood Pact** {2}{B} — Instant
> Target player draws two cards and loses 2 life.

---

### C146
**Sentinel of Lost Lore** {1}{G}{G} — Creature — Elf Knight 3/4
> When this creature enters, choose one or more —
> • Return target card you own in exile that has an Adventure to your hand.
> • Put target card you don't own in exile that has an Adventure on the bottom of its owner's library.
> • Exile target player's graveyard.

The engine says it looks for: `adventure`

**P146a** — for `adventure` the engine would bring:
**Ferocious Werefox // Guard Change** {3}{G} // {1}{G} — Creature — Elf Fox Warrior // Instant — Adventure 4/3
> Trample // Create a Monster Role token attached to target creature you control. (Enchanted creature gets +1/+1 and has trample.)

**P146b** — for `adventure` the engine would bring:
**Beorn, Reluctant Host // Till and Tend** {4}{G} // {1}{G} — Legendary Creature — Human Bear Shapeshifter // Sorcery — Adventure 5/5
> Trample // You may play an additional land this turn. (Then exile this card. You may cast the creature later from exile.)

---

### C147
**Mantis Rider** {U}{R}{W} — Creature — Human Monk 3/3
> Flying, vigilance, haste

The engine says it looks for: `fixing`

**P147a** — for `fixing` the engine would bring:
**Simic Locket** {3} — Artifact
> {T}: Add {G} or {U}.
> {G/U}{G/U}{G/U}{G/U}, {T}, Sacrifice this artifact: Draw two cards.

**P147b** — for `fixing` the engine would bring:
**Biotech Specialist** {R}{G} — Creature — Insect Scientist 1/3
> When this creature enters, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
> Whenever you sacrifice an artifact, this creature deals 2 damage to target opponent.

---

### C148
**Spirit of Resilience** {2}{R} — Creature — Spirit Warrior 2/2
> Whenever one or more cards leave your graveyard, put a +1/+1 counter on this creature, then you may have this creature become a copy of an artifact or creature card from among those cards until end of turn.

The engine says it looks for: `graveyard`, `graveyard-ability`, `mill`, `discard`, `recursion`, `graveyard-exile`, `reanimation`, `cast-from-graveyard`

**P148a** — for `graveyard-exile` the engine would bring:
**Tidings of War** {R} — Sorcery
> Amass Goblins 1. If this spell was cast from a graveyard, amass Goblins 3 instead. (To amass Goblins X, put X +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P148b** — for `graveyard-exile` the engine would bring:
**Tome Shredder** {2}{R} — Creature — Wolf 2/2
> Haste
> {T}, Exile an instant or sorcery card from your graveyard: Put a +1/+1 counter on this creature.

**P148c** — for `discard` the engine would bring:
**Summon: G.F. Ifrit** {2}{R} — Enchantment Creature — Saga Demon 3/2
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II — You may discard a card. If you do, draw a card.
> III, IV — Add {R}.

**P148d** — for `discard` the engine would bring:
**Collector's Vault** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P148e** — for `mill` the engine would bring:
**Mole Module** {5} — Artifact — Vehicle 6/6
> Menace
> Whenever this Vehicle deals combat damage to a player, mill four cards. You may put a permanent card from among them onto the battlefield.
> Crew 2

**P148f** — for `mill` the engine would bring:
**Maestros Charm** {U}{B}{R} — Instant
> Choose one —
> • Look at the top five cards of your library. Put one of those cards into your hand and the rest into your graveyard.
> • Each opponent loses 3 life and you gain 3 life.
> • Maestros Charm deals 5 damage to target creature or planeswalker.

---

### C149
**Urianger Augurelt** {W}{U} — Legendary Creature — Elf Advisor 1/3
> Whenever you play a land from exile or cast a spell from exile, you gain 2 life.
> Draw Arcanum — {T}: Look at the top card of your library. You may exile it face down.
> Play Arcanum — {T}: Until end of turn, you may play cards exiled with Urianger Augurelt. Spells you cast this way cost {2} less to cast.

The engine says it looks for: `cast-from-exile`

**P149a** — for `cast-from-exile` the engine would bring:
**Delay** {1}{U} — Instant
> Counter target spell. If the spell is countered this way, exile it with three time counters on it instead of putting it into its owner's graveyard. If it doesn't have suspend, it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may play it without paying its mana cost. If it's a creature, it has haste.)

**P149b** — for `cast-from-exile` the engine would bring:
**Chronomantic Escape** {4}{W}{W} — Sorcery
> Until your next turn, creatures can't attack you. Exile Chronomantic Escape with three time counters on it.
> Suspend 3—{2}{W} (Rather than cast this card from your hand, you may pay {2}{W} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

---

### C150
**Toothy, Imaginary Friend** {3}{U} — Legendary Creature — Illusion 1/1
> Partner with Pir, Imaginative Rascal (When this creature enters, target player may put Pir into their hand from their library, then shuffle.)
> Whenever you draw a card, put a +1/+1 counter on Toothy.
> When Toothy leaves the battlefield, draw a card for each +1/+1 counter on it.

The engine says it looks for: `sac-outlet`, `card:Pir,_Imaginative_Rascal`, `extra-draw`

**P150a** — for `extra-draw` the engine would bring:
**Phantasmal Form** {2}{U} — Instant
> Until end of turn, up to two target creatures each have base power and toughness 3/3, gain flying, and become blue Illusions in addition to their other colors and types.
> Draw a card.

**P150b** — for `extra-draw` the engine would bring:
**Tolarian Winds** {1}{U} — Instant
> Discard all the cards in your hand, then draw that many cards.

**P150c** — for `sac-outlet` the engine would bring:
**Vivisection** {3}{U} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Draw three cards.

**P150d** — for `sac-outlet` the engine would bring:
**Xavier Sal, Infested Captain** {B}{G}{U} — Legendary Creature — Human Fungus Pirate 3/3
> {T}, Remove a counter from another permanent you control: Populate. Activate only as a sorcery. (Create a token that's a copy of a creature token you control.)
> {T}, Sacrifice another creature: Proliferate. Activate only as a sorcery. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P150e** — for `card:Pir,_Imaginative_Rascal` the engine would bring:
**Pir, Imaginative Rascal** {2}{G} — Legendary Creature — Human 1/1
> Partner with Toothy, Imaginary Friend (When this creature enters, target player may put Toothy into their hand from their library, then shuffle.)
> If one or more counters would be put on a permanent your team controls, that many plus one of each of those kinds of counters are put on that permanent instead.

---

### C151
**Lorehold Apprentice** {R}{W} — Creature — Human Cleric 2/2
> Magecraft — Whenever you cast or copy an instant or sorcery spell, until end of turn, Spirit creatures you control gain "{T}: This creature deals 1 damage to each opponent."

The engine says it looks for: `tribe-spirit`, `spells`

**P151a** — for `spells` the engine would bring:
**Desperate Stand** {R}{W} — Sorcery
> Strive — This spell costs {R}{W} more to cast for each target beyond the first.
> Any number of target creatures each get +2/+0 and gain first strike and vigilance until end of turn.

**P151b** — for `spells` the engine would bring:
**Incendiary Command** {3}{R}{R} — Sorcery
> Choose two —
> • Incendiary Command deals 4 damage to target player or planeswalker.
> • Incendiary Command deals 2 damage to each creature.
> • Destroy target nonbasic land.
> • Each player discards all the cards in their hand, then draws that many cards.

**P151c** — for `tribe-spirit` the engine would bring:
**Azorius Herald** {2}{W} — Creature — Spirit 2/1
> This creature can't be blocked.
> When this creature enters, you gain 4 life.
> When this creature enters, sacrifice it unless {U} was spent to cast it.

**P151d** — for `tribe-spirit` the engine would bring:
**War-Spike Changeling** {3}{R} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> {R}: This creature gains first strike until end of turn.

---

### C152
**Vessel of Volatility** {1}{R} — Enchantment
> {1}{R}, Sacrifice this enchantment: Add {R}{R}{R}{R}.

The engine says it looks for: `x-spells`

**P152a** — for `x-spells` the engine would bring:
**Kozilek's Command** {X}{C}{C} — Kindred Instant — Eldrazi
> Choose two —
> • Target player creates X 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
> • Target player scries X, then draws a card.
> • Exile target creature with mana value X or less.
> • Exile up to X target cards from graveyards.

**P152b** — for `x-spells` the engine would bring:
**Magma Pummeler** {X}{R}{R} — Creature — Elemental 0/0
> This creature enters with X +1/+1 counters on it.
> If damage would be dealt to this creature while it has a +1/+1 counter on it, prevent that damage and remove that many +1/+1 counters from it. When one or more counters are removed from this creature this way, it deals that much damage to any target.

---

### C153
**Warehouse Thief** {3}{R} — Creature — Tiefling Rogue 4/2
> {2}, {T}, Sacrifice an artifact or creature: Exile the top card of your library. Until the end of your next turn, you may play that card.

The engine says it looks for: `death-trigger`, `tokens`, `has:card+treasure|food|clues`, `death-payoff`, `artifact-tokens`

**P153a** — for `tokens` the engine would bring:
**Bothersome Noisemaker** {1}{R} — Creature — Goblin Bard 2/2
> Whenever you cast a noncreature spell, amass Goblins 1. (Put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

**P153b** — for `tokens` the engine would bring:
**Mammoth Bellow** {2}{G}{U}{R} — Sorcery
> Create a 5/5 green Elephant creature token.
> Harmonize {5}{G}{U}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

**P153c** — for `death-payoff` the engine would bring:
**Koll, the Forgemaster** {R}{W} — Legendary Creature — Dwarf Warrior 2/2
> Whenever another nontoken creature you control dies, if it was enchanted or equipped, return it to its owner's hand.
> Creature tokens you control that are enchanted or equipped get +1/+1.

**P153d** — for `death-payoff` the engine would bring:
**Galvanic Juggernaut** {4} — Artifact Creature — Juggernaut 5/5
> This creature attacks each combat if able.
> This creature doesn't untap during your untap step.
> Whenever another creature dies, untap this creature.

**P153e** — for `artifact-tokens` the engine would bring:
**Reckless Ransacking** {1}{R} — Instant
> Target creature gets +3/+2 until end of turn. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P153f** — for `artifact-tokens` the engine would bring:
**Storm the Vault // Vault of Catlacan** {2}{U}{R} — Legendary Enchantment // Legendary Land
> Whenever one or more creatures you control deal combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> At the beginning of your end step, if you control five or more artifacts, transform Storm the Vault. // (Transforms from Storm the Vault.)
> {T}: Add one mana of any color.
> {T}: Add {U} for each artifact you control.

---

### C154
**Dragonlord's Servant** {1}{R} — Creature — Goblin Shaman 1/3
> Dragon spells you cast cost {1} less to cast.

The engine says it looks for: `has:dragon`

**P154a** — for `has:dragon` the engine would bring:
**Stormshriek Feral // Flush Out** {4}{R} // {1}{R} — Creature — Dragon // Sorcery — Omen 3/3
> Flying, haste
> {1}{R}: This creature gets +1/+0 until end of turn. // Discard a card. If you do, draw two cards. (Then shuffle this card into its owner's library.)

**P154b** — for `has:dragon` the engine would bring:
**Smaug, Wicked Worm** {3}{B}{R} — Legendary Creature — Dragon 5/5
> Flying
> When Smaug enters, create X tapped Treasure tokens, where X is the number of artifacts your opponents control.
> Whenever you cast a spell, if mana from a Treasure was spent to cast it, you draw a card and lose 1 life.

---

### C155
**Raphael, Ninja Destroyer** {2}{R}{R} — Legendary Creature — Mutant Ninja Turtle 4/4
> Raphael must be blocked if able.
> Enrage — Whenever Raphael is dealt damage, add that much {R}. Until end of turn, you don't lose this mana as steps and phases end.

The engine says it looks for: `mana-sink`, `self-damage`

**P155a** — for `self-damage` the engine would bring:
**Brotherhood's End** {1}{R}{R} — Sorcery
> Choose one —
> • Brotherhood's End deals 3 damage to each creature and each planeswalker.
> • Destroy all artifacts with mana value 3 or less.

**P155b** — for `self-damage` the engine would bring:
**Flamewright** {R}{W} — Creature — Human Artificer 1/1
> {1}, {T}: Create a 1/1 colorless Construct artifact creature token with defender.
> {T}, Sacrifice a creature with defender: This creature deals 1 damage to any target.

**P155c** — for `mana-sink` the engine would bring:
**Meteor Swarm** {X}{R}{R}{R} — Sorcery
> Meteor Swarm deals 8 damage divided as you choose among X target creatures and/or planeswalkers.

**P155d** — for `mana-sink` the engine would bring:
**Kranioceros** {4}{R} — Creature — Beast 5/2
> {1}{W}: This creature gets +0/+3 until end of turn.

---

### C156
**Demonlord of Ashmouth** {2}{B}{B} — Creature — Demon 5/4
> Flying
> When this creature enters, exile it unless you sacrifice another creature.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

The engine says it looks for: `tokens`, `sac-outlet`, `death-trigger`, `minus-counters`

**P156a** — for `minus-counters` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P156b** — for `minus-counters` the engine would bring:
**Torment of Venom** {2}{B}{B} — Instant
> Put three -1/-1 counters on target creature. Its controller loses 3 life unless they sacrifice another nonland permanent of their choice or discard a card.

**P156c** — for `sac-outlet` the engine would bring:
**Embrace Oblivion** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Destroy target creature or Spacecraft.

**P156d** — for `sac-outlet` the engine would bring:
**Lyzolda, the Blood Witch** {1}{B}{R} — Legendary Creature — Human Cleric 3/1
> {2}, Sacrifice a creature: Lyzolda deals 2 damage to any target if the sacrificed creature was red. Draw a card if the sacrificed creature was black.

**P156e** — for `tokens` the engine would bring:
**Shadow Summoning** {W}{B} — Sorcery
> Create two tapped 1/1 white Spirit creature tokens with flying.

**P156f** — for `tokens` the engine would bring:
**The City on the Edge of Forever** {3}{W}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — All artifacts and creatures phase out. Create a 0/1 white Human creature token with "Permanents can't phase in." (Treat phased-out permanents and anything attached to them as though they don't exist.)
> II — You draw two cards and each player loses 2 life.
> III — Sacrifice a creature token. If you do, you gain 5 life.

---

### C157
**Ninja's Blades** {2}{B} — Artifact — Equipment
> Job select
> Equipped creature gets +1/+1, is a Ninja in addition to its other types, and has "Whenever this creature deals combat damage to a player, draw a card, then discard a card. That player loses life equal to the discarded card's mana value."
> Mutsunokami — Equip {2}

The engine says it looks for: `evasion`, `graveyard-ability`

**P157a** — for `graveyard-ability` the engine would bring:
**Raven's Crime** {B} — Sorcery
> Target player discards a card.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P157b** — for `graveyard-ability` the engine would bring:
**Buried Treasure** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {5}, Exile this card from your graveyard: Discover 5. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

**P157c** — for `evasion` the engine would bring:
**Vampire Interloper** {1}{B} — Creature — Vampire Scout 2/1
> Flying
> This creature can't block.

**P157d** — for `evasion` the engine would bring:
**Sanguine Savior** {1}{W}{B} — Creature — Vampire Cleric 2/1
> Flying, lifelink
> Disguise {W/B}{W/B} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> When this creature is turned face up, another target creature you control gains lifelink until end of turn.

---

### C158
**Foot Mystic** {3}{B} — Creature — Human Ninja Warlock 2/4
> Lifelink
> Disappear — When this creature enters, if a permanent left the battlefield under your control this turn, create a 1/1 black Ninja creature token.

The engine says it looks for: `sac-outlet`, `has:card+sac-outlet|artifact-tokens|sacrifice-fodder`, `has:card+sac-outlet|blink|artifact-tokens`

**P158a** — for `has:card+sac-outlet|artifact-tokens|sacrifice-fodder` the engine would bring:
**Dreadmobile** {2}{B} — Artifact — Vehicle 3/3
> Menace
> {1}, Sacrifice another artifact or creature: Put a +1/+1 counter on this Vehicle.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P158b** — for `has:card+sac-outlet|artifact-tokens|sacrifice-fodder` the engine would bring:
**Thriving Rats** {1}{B} — Creature — Rat 1/2
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

**P158c** — for `sac-outlet` the engine would bring:
**Dimir House Guard** {3}{B} — Creature — Skeleton 2/3
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Sacrifice a creature: Regenerate this creature.
> Transmute {1}{B}{B} ({1}{B}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

**P158d** — for `sac-outlet` the engine would bring:
**Boneyard Desecrator** {3}{B} — Creature — Zombie Mercenary 3/4
> Menace
> {1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature. If an outlaw was sacrificed this way, create a Treasure token. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

**P158e** — for `has:card+sac-outlet|blink|artifact-tokens` the engine would bring:
**Scream Puff** {4}{B} — Creature — Horror 4/5
> Deathtouch
> Whenever this creature deals combat damage to a player, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P158f** — for `has:card+sac-outlet|blink|artifact-tokens` the engine would bring:
**Nantuko Husk** {2}{B} — Creature — Zombie Insect 2/2
> Sacrifice a creature: This creature gets +2/+2 until end of turn.

---

### C159
**Thirsting Roots** {G} — Sorcery
> Choose one —
> • Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> • Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`

**P159a** — for `counters` the engine would bring:
**Guardian Gladewalker** {1}{G} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> When this creature enters, put a +1/+1 counter on target creature.

**P159b** — for `counters` the engine would bring:
**Haliya, Ascendant Cadet** {2}{G}{W}{W} — Legendary Creature — Human Soldier 3/3
> Whenever Haliya enters or attacks, put a +1/+1 counter on target creature you control.
> Whenever one or more creatures you control with +1/+1 counters on them deal combat damage to a player, draw a card.

**P159c** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Karn, Scion of Urza** {4} — Legendary Planeswalker — Karn
> +1: Reveal the top two cards of your library. An opponent chooses one of them. Put that card into your hand and exile the other with a silver counter on it.
> −1: Put a card you own with a silver counter on it from exile into your hand.
> −2: Create a 0/0 colorless Construct artifact creature token with "This token gets +1/+1 for each artifact you control."

**P159d** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Plague Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {T}: Add {C}.

---

### C160
**Undercity Troll** {1}{G} — Creature — Troll 2/2
> Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
> {2}{G}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

The engine says it looks for: `evasion-granting`

**P160a** — for `evasion-granting` the engine would bring:
**Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P160b** — for `evasion-granting` the engine would bring:
**Ghirapur Guide** {2}{G} — Creature — Elf Scout 3/2
> {2}{G}: Target creature you control can't be blocked by creatures with power 2 or less this turn.

---

### C161
**Grim Strider** {3}{B} — Creature — Horror 6/6
> This creature gets -1/-1 for each card in your hand.

The engine says it looks for: `discard`, `empty-hand`, `hand-size`

**P161a** — for `discard` the engine would bring:
**Iron-Shield Elf** {1}{B} — Creature — Elf Warrior 3/1
> Discard a card: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

**P161b** — for `discard` the engine would bring:
**Obsessive Stitcher** {1}{U}{B} — Creature — Human Wizard 0/3
> {T}: Draw a card, then discard a card.
> {2}{U}{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

**P161c** — for `hand-size` the engine would bring:
**Jenova, Ancient Calamity** {2}{B}{G} — Legendary Creature — Alien 1/5
> At the beginning of combat on your turn, put a number of +1/+1 counters equal to Jenova's power on up to one other target creature. That creature becomes a Mutant in addition to its other types.
> Whenever a Mutant you control dies during your turn, you draw cards equal to its power.

**P161d** — for `hand-size` the engine would bring:
**Contaminated Drink** {X}{U}{B} — Instant
> Draw X cards, then you get half X rad counters, rounded up.

**P161e** — for `empty-hand` the engine would bring:
**Tragic Fall** {1}{B} — Instant
> Target creature gets -3/-3 until end of turn.
> Hellbent — That creature gets -13/-13 until end of turn instead if you have no cards in hand.

**P161f** — for `empty-hand` the engine would bring:
**Bandit's Talent** {1}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, each opponent discards two cards unless they discard a nonland card.
> {B}: Level 2
> At the beginning of each opponent's upkeep, if that player has one or fewer cards in hand, they lose 2 life.
> {3}{B}: Level 3
> At the beginning of your draw step, draw an additional card for each opponent who has one or fewer cards in hand.

---

### C162
**Heart of Kiran** {2} — Legendary Artifact — Vehicle 4/4
> Flying, vigilance
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)
> You may remove a loyalty counter from a planeswalker you control rather than pay Heart of Kiran's crew cost.

The engine says it looks for: `planeswalkers`

**P162a** — for `planeswalkers` the engine would bring:
**Kasmina, Enigmatic Mentor** {3}{U} — Legendary Planeswalker — Kasmina
> Spells your opponents cast that target a creature or planeswalker you control cost {2} more to cast.
> −2: Create a 2/2 blue Wizard creature token. Draw a card, then discard a card.

**P162b** — for `planeswalkers` the engine would bring:
**Vraska, Golgari Queen** {2}{B}{G} — Legendary Planeswalker — Vraska
> +2: You may sacrifice another permanent. If you do, you gain 1 life and draw a card.
> −3: Destroy target nonland permanent with mana value 3 or less.
> −9: You get an emblem with "Whenever a creature you control deals combat damage to a player, that player loses the game."

---

### C163
**Banishing Slash** {W}{W} — Sorcery
> Destroy up to one target artifact, enchantment, or tapped creature. Then if you control an artifact and an enchantment, create a 2/2 white Samurai creature token with vigilance.

The engine says it looks for: `artifacts`, `enchantments`

**P163a** — for `artifacts` the engine would bring:
**Psychosis Crawler** {5} — Artifact Creature — Phyrexian Horror */*
> Psychosis Crawler's power and toughness are each equal to the number of cards in your hand.
> Whenever you draw a card, each opponent loses 1 life.

**P163b** — for `artifacts` the engine would bring:
**Hotshot Mechanic** {W} — Artifact Creature — Fox Pilot 2/1
> This creature crews Vehicles as though its power were 2 greater.

**P163c** — for `enchantments` the engine would bring:
**Smile at Death** {3}{W}{W} — Enchantment
> At the beginning of your upkeep, return up to two target creature cards with power 2 or less from your graveyard to the battlefield. Put a +1/+1 counter on each of those creatures.

**P163d** — for `enchantments` the engine would bring:
**Sentinel's Eyes** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has vigilance.
> Escape—{W}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

---

### C164
**Forum Necroscribe** {5}{B} — Creature — Troll Warlock 5/4
> Ward—Discard a card.
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, return target creature card from your graveyard to the battlefield.

The engine says it looks for: `has:instant|sorcery+heroic|removal|bounce|tapper+not:sweeper`, `discard`, `mill`, `has:creature+mv>=5`

**P164a** — for `discard` the engine would bring:
**Rank Officer** {3}{B} — Creature — Zombie Soldier 3/1
> When this creature enters, you may discard a card. If you do, create a 2/2 black Zombie creature token.
> {1}{B}, {T}, Exile a creature card from your graveyard: Each opponent loses 2 life.

**P164b** — for `discard` the engine would bring:
**Iron-Shield Elf** {1}{B} — Creature — Elf Warrior 3/1
> Discard a card: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

**P164c** — for `mill` the engine would bring:
**Funeral Rites** {2}{B} — Sorcery
> You draw two cards, lose 2 life, then mill two cards.

**P164d** — for `mill` the engine would bring:
**Venomous Hierophant** {3}{B} — Creature — Gorgon Cleric 3/3
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)

**P164e** — for `has:instant|sorcery+heroic|removal|bounce|tapper+not:sweeper` the engine would bring:
**Soul Spike** {5}{B}{B} — Instant
> You may exile two black cards from your hand rather than pay this spell's mana cost.
> Soul Spike deals 4 damage to any target and you gain 4 life.

**P164f** — for `has:instant|sorcery+heroic|removal|bounce|tapper+not:sweeper` the engine would bring:
**Sudden Death** {1}{B}{B} — Instant
> Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
> Target creature gets -4/-4 until end of turn.

---

### C165
**Ancestral Katana** {1}{W} — Artifact — Equipment
> Whenever a Samurai or Warrior you control attacks alone, you may pay {1}. When you do, attach this Equipment to it.
> Equipped creature gets +2/+1.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `tribe-samurai|warrior`, `attacks-alone`

**P165a** — for `attacks-alone` the engine would bring:
**Luke Cage, Power Man** {3}{W} — Legendary Creature — Human Hero 2/5
> Unbreakable Skin — Whenever Luke Cage attacks alone, he gets +2/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy him.)

**P165b** — for `attacks-alone` the engine would bring:
**Ethercaste Knight** {W}{U} — Artifact Creature — Human Knight 1/3
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

**P165c** — for `tribe-samurai|warrior` the engine would bring:
**Mercy Killing** {2}{G/W} — Instant
> Target creature's controller sacrifices it, then creates X 1/1 green and white Elf Warrior creature tokens, where X is that creature's power.

**P165d** — for `tribe-samurai|warrior` the engine would bring:
**Cliffhaven Vampire** {2}{W}{B} — Creature — Vampire Warrior Ally 2/4
> Flying
> Whenever you gain life, each opponent loses 1 life.

---

### C166
**Unwind** {2}{U} — Instant
> Counter target noncreature spell. Untap up to three lands.

The engine says it looks for: nothing

---

### C167
**Clinquant Skymage** {3}{U} — Creature — Bird Wizard 1/1
> Flying
> Whenever you draw a card, put a +1/+1 counter on this creature.

The engine says it looks for: `extra-draw`

**P167a** — for `extra-draw` the engine would bring:
**Arcane Epiphany** {3}{U}{U} — Instant
> This spell costs {1} less to cast if you control a Wizard.
> Draw three cards.

**P167b** — for `extra-draw` the engine would bring:
**Bant Sojourners** {1}{G}{W}{U} — Creature — Human Soldier 2/4
> When you cycle this card and when this creature dies, you may create a 1/1 white Soldier creature token.
> Cycling {2}{W} ({2}{W}, Discard this card: Draw a card.)

---

### C168
**Gamma Grotesque** {2}{G} — Creature — Gamma Horror Villain 3/3
> Vigilance (Attacking doesn't cause this creature to tap.)
> Power-up — {4}{G}{G}: Put three +1/+1 counters on this creature. Then draw a card for each creature you control with a counter on it. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

The engine says it looks for: `counters`

**P168a** — for `counters` the engine would bring:
**Vastwood Surge** {3}{G} — Sorcery
> Kicker {4} (You may pay an additional {4} as you cast this spell.)
> Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle. If this spell was kicked, put two +1/+1 counters on each creature you control.

**P168b** — for `counters` the engine would bring:
**Epochrasite** {2} — Artifact Creature — Construct 1/1
> This creature enters with three +1/+1 counters on it if you didn't cast it from your hand.
> When this creature dies, exile it with three time counters on it and it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may cast this card without paying its mana cost. It has haste.)

---

### C169
**Smile at Death** {3}{W}{W} — Enchantment
> At the beginning of your upkeep, return up to two target creature cards with power 2 or less from your graveyard to the battlefield. Put a +1/+1 counter on each of those creatures.

The engine says it looks for: `graveyard`, `has:creature+pow<=2`, `discard`, `mill`

**P169a** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P169b** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P169c** — for `has:creature+pow<=2` the engine would bring:
**Nomad Decoy** {2}{W} — Creature — Human Nomad 1/2
> {W}, {T}: Tap target creature.
> Threshold — {W}{W}, {T}: Tap two target creatures. Activate only if there are seven or more cards in your graveyard.

**P169d** — for `has:creature+pow<=2` the engine would bring:
**Emergency Medical Hologram** {W} — Artifact Creature — Illusion Doctor 0/1
> When this creature enters, put a +1/+1 counter on target creature. You gain 1 life.

**P169e** — for `graveyard` the engine would bring:
**Break Ties** {2}{W} — Instant
> Choose one —
> • Destroy target artifact.
> • Destroy target enchantment.
> • Exile target card from a graveyard.
> Reinforce 1—{W} ({W}, Discard this card: Put a +1/+1 counter on target creature.)

**P169f** — for `graveyard` the engine would bring:
**Thraben Standard Bearer** {W} — Creature — Human Soldier 1/1
> {1}{W}, {T}, Discard a card: Create a 1/1 white Human Soldier creature token.

---

### C170
**Chief of the Edge** {W}{B} — Creature — Human Warrior 3/2
> Other Warrior creatures you control get +1/+0.

The engine says it looks for: `tribe-warrior`

**P170a** — for `tribe-warrior` the engine would bring:
**Rhys the Redeemed** {G/W} — Legendary Creature — Elf Warrior 1/1
> {2}{G/W}, {T}: Create a 1/1 green and white Elf Warrior creature token.
> {4}{G/W}{G/W}, {T}: For each creature token you control, create a token that's a copy of that creature.

**P170b** — for `tribe-warrior` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.
