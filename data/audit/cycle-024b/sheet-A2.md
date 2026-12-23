# Pairing audit cycle-024b, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-024b/A2.txt.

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

### C071
**Midnight Snack** {2}{B} — Enchantment
> Raid — At the beginning of your end step, if you attacked this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{B}, Sacrifice this enchantment: Target opponent loses X life, where X is the amount of life you gained this turn.

The engine says it looks for: `lifegain`, `food`, `attackers`

**P071a** — for `lifegain` the engine would bring:
**Pactdoll Terror** {3}{B} — Artifact Creature — Toy 3/4
> Whenever this creature or another artifact you control enters, each opponent loses 1 life and you gain 1 life.

**P071b** — for `lifegain` the engine would bring:
**Essence Pulse** {3}{B} — Sorcery
> You gain 2 life. Each creature gets -X/-X until end of turn, where X is the amount of life you gained this turn.

**P071c** — for `food` the engine would bring:
**Voracious Fell Beast** {4}{B}{B} — Creature — Drake Beast 4/4
> Flying
> When this creature enters, each opponent sacrifices a creature of their choice. Create a Food token for each creature sacrificed this way. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P071d** — for `food` the engine would bring:
**Vinereap Mentor** {B}{G} — Creature — Squirrel Druid 3/2
> When this creature enters or dies, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P071e** — for `attackers` the engine would bring:
**Restless Apparition** {W/B}{W/B}{W/B} — Creature — Spirit 2/2
> {W/B}{W/B}{W/B}: This creature gets +3/+3 until end of turn.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P071f** — for `attackers` the engine would bring:
**Voracious Vermin** {2}{B} — Creature — Rat 2/1
> When this creature enters, create a 1/1 black Rat creature token with "This token can't block."
> Whenever another creature you control dies, put a +1/+1 counter on this creature.

---

### C072
**Nine-Lives Familiar** {1}{B}{B} — Creature — Cat 1/1
> This creature enters with eight revival counters on it if you cast it.
> When this creature dies, if it had a revival counter on it, return it to the battlefield with one fewer revival counter on it at the beginning of the next end step.

The engine says it looks for: `sac-outlet`

**P072a** — for `sac-outlet` the engine would bring:
**Eater of Hope** {5}{B}{B} — Creature — Demon 6/4
> Flying
> {B}, Sacrifice another creature: Regenerate this creature.
> {2}{B}, Sacrifice two other creatures: Destroy target creature.

**P072b** — for `sac-outlet` the engine would bring:
**Yawgmoth, Thran Physician** {2}{B}{B} — Legendary Creature — Human Cleric 2/4
> Protection from Humans
> Pay 1 life, Sacrifice another creature: Put a -1/-1 counter on up to one target creature and draw a card.
> {B}{B}, Discard a card: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C073
**Doc Ock, Sinister Scientist** {4}{U} — Legendary Creature — Human Scientist Villain 4/5
> As long as there are eight or more cards in your graveyard, Doc Ock has base power and toughness 8/8.
> As long as you control another Villain, Doc Ock has hexproof. (He can't be the target of spells or abilities your opponents control.)

The engine says it looks for: `graveyard`, `tribe-villain`, `mill`

**P073a** — for `graveyard` the engine would bring:
**Abhorrent Oculus** {2}{U} — Creature — Eye 5/5
> As an additional cost to cast this spell, exile six cards from your graveyard.
> Flying
> At the beginning of each opponent's upkeep, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

**P073b** — for `graveyard` the engine would bring:
**Prudent Fateseer // Peer Review** {1}{W/U}{W/U} // {2}{W/U} — Creature — Dwarf Wizard // Sorcery 1/4
> This creature enters prepared.
> Whenever you scry or surveil, creatures you control get +1/+0 until end of turn. This ability triggers only once each turn. // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

**P073c** — for `tribe-villain` the engine would bring:
**Prowler, Clawed Thief** {1}{U}{B} — Legendary Creature — Human Rogue Villain 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever another Villain you control enters, Prowler connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P073d** — for `tribe-villain` the engine would bring:
**Living Lies of Loki** {1}{U} — Creature — Illusion Villain 1/3
> This creature gets +1/+0 for each other Illusion you control.
> When this creature dies, draw a card.

**P073e** — for `mill` the engine would bring:
**Nightmares and Daydreams** {2}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III — Until your next turn, whenever you cast an instant or sorcery spell, target player mills cards equal to that spell's mana value.
> IV — Draw a card. If a graveyard has twenty or more cards in it, draw three cards instead.

**P073f** — for `mill` the engine would bring:
**Coerced Confession** {4}{U/B} — Sorcery
> Target player mills four cards. You draw a card for each creature card put into their graveyard this way.

---

### C074
**Galazeth Prismari** {2}{U}{R} — Legendary Creature — Elder Dragon 3/4
> Flying
> When Galazeth Prismari enters, create a Treasure token.
> Artifacts you control have "{T}: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell."

The engine says it looks for: `spells`, `artifacts`

**P074a** — for `spells` the engine would bring:
**Feed the Flames** {3}{R} — Instant
> Feed the Flames deals 5 damage to target creature. If that creature would die this turn, exile it instead.

**P074b** — for `spells` the engine would bring:
**Mysteries of the Deep** {4}{U} — Instant
> Draw two cards.
> Landfall — If you had a land enter the battlefield under your control this turn, draw three cards instead.

**P074c** — for `artifacts` the engine would bring:
**Diamond Knight** {3} — Artifact Creature — Knight 1/1
> Vigilance (Attacking doesn't cause this creature to tap.)
> As this creature enters, choose a color.
> Whenever you cast a spell of the chosen color, put a +1/+1 counter on this creature.

**P074d** — for `artifacts` the engine would bring:
**Ooze Spill** {1}{U}{U} — Instant
> Counter target spell. Create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

---

### C075
**Trespasser il-Vec** {2}{B} — Creature — Human Rogue 3/1
> Discard a card: This creature gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)

The engine says it looks for: `graveyard-ability`, `has:card+madness`

**P075a** — for `graveyard-ability` the engine would bring:
**Crawl from the Cellar** {B} — Sorcery
> Return target creature card from your graveyard to your hand. Put a +1/+1 counter on up to one target Zombie you control.
> Flashback {3}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P075b** — for `graveyard-ability` the engine would bring:
**Clay Revenant** {1} — Artifact Creature — Golem 1/2
> This creature enters tapped.
> {2}{B}: Return this card from your graveyard to your hand.

**P075c** — for `has:card+madness` the engine would bring:
**Terminal Agony** {2}{B}{R} — Sorcery
> Destroy target creature.
> Madness {B}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P075d** — for `has:card+madness` the engine would bring:
**Muck Drubb** {3}{B}{B} — Creature — Beast 3/3
> Flash
> When this creature enters, change the target of target spell that targets only a single creature to this creature.
> Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

---

### C076
**Tower Geist** {3}{U} — Creature — Spirit 2/2
> Flying
> When this creature enters, look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.

The engine says it looks for: `graveyard-ability`

**P076a** — for `graveyard-ability` the engine would bring:
**Run for Your Life** {U}{R} — Instant
> One or two target creatures each gain haste until end of turn. They can't be blocked this turn except by creatures with haste.
> Escape—{2}{U}{R}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P076b** — for `graveyard-ability` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

---

### C077
**Sawblade Skinripper** {1}{B}{R} — Creature — Human Assassin 3/2
> Menace
> {2}, Sacrifice another creature or enchantment: Put a +1/+1 counter on this creature.
> At the beginning of your end step, if you sacrificed one or more permanents this turn, this creature deals that much damage to any target.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P077a** — for `sacrifice-fodder` the engine would bring:
**Brimstone Roundup** {1}{R} — Enchantment
> Whenever you cast your second spell each turn, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P077b** — for `sacrifice-fodder` the engine would bring:
**Fungal Infection** {B} — Instant
> Target creature gets -1/-1 until end of turn. Create a 1/1 green Saproling creature token.

**P077c** — for `death-trigger` the engine would bring:
**Scolding Administrator** {W}{B} — Creature — Dwarf Cleric 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, put a +1/+1 counter on this creature.
> When this creature dies, if it had counters on it, put those counters on up to one target creature.

**P077d** — for `death-trigger` the engine would bring:
**Easterling Vanguard** {1}{B} — Creature — Human Warrior 2/1
> When this creature dies, amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P077e** — for `tokens` the engine would bring:
**Stensia Uprising** {2}{R}{R} — Enchantment
> At the beginning of your end step, create a 1/1 red Human creature token. Then if you control exactly thirteen permanents, you may sacrifice this enchantment. When you do, it deals 7 damage to any target.

**P077f** — for `tokens` the engine would bring:
**Blight Herder** {5} — Creature — Eldrazi Processor 4/5
> When you cast this spell, you may put two cards your opponents own from exile into their owners' graveyards. If you do, create three 1/1 colorless Eldrazi Scion creature tokens. They have "Sacrifice this token: Add {C}."

---

### C078
**Dwalin, Weaponmaster** {1}{R/W} — Legendary Creature — Dwarf Warrior 2/1
> First strike
> Whenever Dwalin enters or attacks, put a hone counter on each Equipment you control. (Each hone counter on an Equipment grants +1/+0 to equipped creature.)

The engine says it looks for: `equipment`

**P078a** — for `equipment` the engine would bring:
**Bonehoard** {4} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +X/+X, where X is the number of creature cards in all graveyards.
> Equip {2}

**P078b** — for `equipment` the engine would bring:
**The Black Arrow** {3} — Legendary Artifact — Equipment
> Flash
> When The Black Arrow enters, it deals 1 damage to any target. If a Dragon is dealt damage this way, destroy it.
> Equipped creature gets +1/+1 and has reach.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C079
**Disinformation Campaign** {1}{U}{B} — Enchantment
> When this enchantment enters, you draw a card and each opponent discards a card.
> Whenever you surveil, return this enchantment to its owner's hand.

The engine says it looks for: `has:card+surveil`

**P079a** — for `has:card+surveil` the engine would bring:
**He's Dead, Jim** {3}{B} — Instant
> Destroy target creature. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P079b** — for `has:card+surveil` the engine would bring:
**Jett Reno, Problem Solver** {1}{U} — Legendary Creature — Human Artificer 1/2
> Whenever Jett Reno becomes tapped, surveil 1. If her power is 4 or greater, instead draw a card.
> Whenever you face a dilemma, put a +1/+1 counter on Jett Reno. (You face a dilemma as you choose one or more modes for a spell or ability.)

---

### C080
**Aven Farseer** {1}{W} — Creature — Bird Soldier 1/1
> Flying
> Whenever a permanent is turned face up, put a +1/+1 counter on this creature.

The engine says it looks for: `morph`

**P080a** — for `morph` the engine would bring:
**Aven Sunstriker** {1}{W}{W} — Creature — Bird Warrior 1/1
> Flying
> Double strike (This creature deals both first-strike and regular combat damage.)
> Megamorph {4}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

**P080b** — for `morph` the engine would bring:
**Aven Liberator** {2}{W}{W} — Creature — Bird Soldier 2/3
> Flying
> Morph {3}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, target creature you control gains protection from the color of your choice until end of turn.

---

### C081
**Whispering Specter** {1}{B}{B} — Creature — Phyrexian Specter 1/1
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, that player discards a card for each poison counter they have.

The engine says it looks for: `poison`, `buff`, `proliferate`

**P081a** — for `poison` the engine would bring:
**Nimraiser Paladin** {4}{B} — Creature — Phyrexian Knight 4/4
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
> When this creature enters, return target creature card with mana value 3 or less from your graveyard to your hand.

**P081b** — for `poison` the engine would bring:
**The Serpent Society** {1}{B}{G} — Legendary Creature — Human Snake Villain 3/4
> Deathtouch
> Ward—Get five poison counters. (A player with ten or more poison counters loses the game.)
> Whenever another creature you control with deathtouch dies, each opponent sacrifices a nontoken creature of their choice.

**P081c** — for `buff` the engine would bring:
**Closing Statement** {3}{W}{B} — Instant
> This spell costs {2} less to cast during your end step.
> Destroy target creature or planeswalker you don't control. Put a +1/+1 counter on up to one target creature you control.

**P081d** — for `buff` the engine would bring:
**Umezawa's Jitte** {2} — Legendary Artifact — Equipment
> Whenever equipped creature deals combat damage, put two charge counters on Umezawa's Jitte.
> Remove a charge counter from Umezawa's Jitte: Choose one —
> • Equipped creature gets +2/+2 until end of turn.
> • Target creature gets -1/-1 until end of turn.
> • You gain 2 life.
> Equip {2}

**P081e** — for `proliferate` the engine would bring:
**Blightbelly Rat** {1}{B} — Creature — Phyrexian Rat 2/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P081f** — for `proliferate` the engine would bring:
**Vraska, Betrayal's Sting** {4}{B}{B/P} — Legendary Planeswalker — Vraska
> Compleated ({B/P} can be paid with {B} or 2 life. If life was paid, this planeswalker enters with two fewer loyalty counters.)
> 0: You draw a card and lose 1 life. Proliferate.
> −2: Target creature becomes a Treasure artifact with "{T}, Sacrifice this artifact: Add one mana of any color" and loses all other card types and abilities.
> −9: If target player has fewer than nine poison counters, they get a number of poison counters equal to the difference.

---

### C082
**Worm Harvest** {2}{B/G}{B/G}{B/G} — Sorcery
> Create a 1/1 black and green Worm creature token for each land card in your graveyard.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

The engine says it looks for: `graveyard`, `lands-in-graveyard`, `discard`, `mill`

**P082a** — for `lands-in-graveyard` the engine would bring:
**Harrow** {2}{G} — Instant
> As an additional cost to cast this spell, sacrifice a land.
> Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

**P082b** — for `lands-in-graveyard` the engine would bring:
**Bog Glider** {2}{B} — Creature — Human Mercenary 1/1
> Flying
> {T}, Sacrifice a land: Search your library for a Mercenary permanent card with mana value 2 or less, put it onto the battlefield, then shuffle.

**P082c** — for `discard` the engine would bring:
**Horrid Shadowspinner** {1}{U}{B} — Creature — Horror 2/3
> Lifelink
> Whenever this creature attacks, you may draw cards equal to its power. If you do, discard that many cards.

**P082d** — for `discard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P082e** — for `mill` the engine would bring:
**Breach the Multiverse** {5}{B}{B} — Sorcery
> Each player mills ten cards. For each player, choose a creature or planeswalker card in that player's graveyard. Put those cards onto the battlefield under your control. Then each creature you control becomes a Phyrexian in addition to its other types.

**P082f** — for `mill` the engine would bring:
**Corpse Appraiser** {U}{B}{R} — Creature — Vampire Rogue 3/3
> When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

---

### C083
**Tectonic Split** {4}{G}{G} — Enchantment
> As an additional cost to cast this spell, sacrifice half the lands you control, rounded up.
> Hexproof
> Lands you control have "{T}: Add three mana of any one color."

The engine says it looks for: `mana-sink`, `x-spells`

**P083a** — for `x-spells` the engine would bring:
**Wildwood Scourge** {X}{G} — Creature — Hydra 0/0
> This creature enters with X +1/+1 counters on it.
> Whenever one or more +1/+1 counters are put on another non-Hydra creature you control, put a +1/+1 counter on this creature.

**P083b** — for `x-spells` the engine would bring:
**Wargate** {X}{G}{W}{U} — Sorcery
> Search your library for a permanent card with mana value X or less, put it onto the battlefield, then shuffle.

**P083c** — for `mana-sink` the engine would bring:
**Haunted Plate Mail** {4} — Artifact — Equipment
> Equipped creature gets +4/+4.
> {0}: Until end of turn, this permanent becomes a 4/4 Spirit artifact creature that's no longer an Equipment. Activate only if you control no creatures.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P083d** — for `mana-sink` the engine would bring:
**The Aesir Escape Valhalla** {2}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter.)
> I — Exile a permanent card from your graveyard. You gain life equal to its mana value.
> II — Put a number of +1/+1 counters on target creature you control equal to the mana value of the exiled card.
> III — Return this Saga and the exiled card to their owner's hand.

---

### C084
**Biblioplex Tomekeeper** {4} — Artifact Creature — Construct 3/4
> When this creature enters, choose up to one —
> • Target creature becomes prepared. (Only creatures with prepare spells can become prepared.)
> • Target creature becomes unprepared.

The engine says it looks for: `prepare`

**P084a** — for `prepare` the engine would bring:
**Emeritus of Truce // Swords to Plowshares** {1}{W}{W} // {W} — Creature — Cat Cleric // Instant 3/3
> When this creature enters, target player creates a 1/1 white and black Inkling creature token with flying. Then if an opponent controls more creatures than you, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Exile target creature. Its controller gains life equal to its power.

**P084b** — for `prepare` the engine would bring:
**Vigorbloom Vanguard // Seed Suture** {1}{G/W} // {G/W} — Creature — Troll Druid // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> Each creature you control with a +1/+1 counter on it has vigilance. // Put a +1/+1 counter on target creature. You gain 1 life.

---

### C085
**Summon: Titan** {3}{G}{G} — Enchantment Creature — Saga Giant 7/7
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Mill five cards.
> II — Return all land cards from your graveyard to the battlefield tapped.
> III — Until end of turn, another target creature you control gains trample and gets +X/+X, where X is the number of lands you control.
> Reach, trample

The engine says it looks for: `mill`, `discard`, `lands-in-graveyard`

**P085a** — for `lands-in-graveyard` the engine would bring:
**Cycle of Renewal** {2}{G} — Instant — Lesson
> Sacrifice a land. Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

**P085b** — for `lands-in-graveyard` the engine would bring:
**Loamcrafter Faun** {2}{G} — Creature — Satyr Druid 3/3
> When this creature enters, you may discard one or more land cards. When you do, return up to that many target nonland permanent cards from your graveyard to your hand.

**P085c** — for `mill` the engine would bring:
**Glacierwood Siege** {1}{G}{U} — Enchantment
> As this enchantment enters, choose Temur or Sultai.
> • Temur — Whenever you cast an instant or sorcery spell, target player mills four cards.
> • Sultai — You may play lands from your graveyard.

**P085d** — for `mill` the engine would bring:
**Blanchwood Prowler** {1}{G} — Creature — Elemental 1/1
> When this creature enters, mill three cards. You may put a land card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P085e** — for `discard` the engine would bring:
**Noose Constrictor** {1}{G} — Creature — Snake 2/2
> Reach
> Discard a card: This creature gets +1/+1 until end of turn.

**P085f** — for `discard` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C086
**Sibsig Muckdraggers** {8}{B} — Creature — Zombie 3/6
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> When this creature enters, return target creature card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P086a** — for `discard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P086b** — for `discard` the engine would bring:
**Behold the Beyond** {5}{B}{B} — Sorcery
> Discard your hand. Search your library for three cards, put them into your hand, then shuffle.

**P086c** — for `graveyard` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P086d** — for `graveyard` the engine would bring:
**Cybernetic Specialist** {2} — Artifact Creature — Human Scientist 2/1
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {1}, {T}: Put target card from your graveyard on the bottom of your library.

**P086e** — for `mill` the engine would bring:
**Extractor Demon** {4}{B}{B} — Creature — Demon 5/5
> Flying
> Whenever another creature leaves the battlefield, you may have target player mill two cards.
> Unearth {2}{B} ({2}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P086f** — for `mill` the engine would bring:
**Cynical Loner** {1}{B} — Creature — Human Survivor 3/1
> This creature can't be blocked by Glimmers.
> Survival — At the beginning of your second main phase, if this creature is tapped, you may search your library for a card, put it into your graveyard, then shuffle.

---

### C087
**Inspiration from Beyond** {2}{U} — Sorcery
> Mill three cards, then return an instant or sorcery card from your graveyard to your hand.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `spells`, `discard`, `mill`

**P087a** — for `discard` the engine would bring:
**Research Assistant** {1}{U} — Creature — Human Wizard 1/3
> {3}{U}, {T}: Draw a card, then discard a card.

**P087b** — for `discard` the engine would bring:
**Improbable Alliance** {U}{R} — Enchantment
> Whenever you draw your second card each turn, create a 1/1 blue Faerie creature token with flying.
> {4}{U}{R}: Draw a card, then discard a card.

**P087c** — for `spells` the engine would bring:
**Devious Cover-Up** {2}{U}{U} — Instant
> Counter target spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard. You may shuffle up to four target cards from your graveyard into your library.

**P087d** — for `spells` the engine would bring:
**A Little Chat** {1}{U} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Look at the top two cards of your library. Put one of them into your hand and the other on the bottom of your library.

**P087e** — for `mill` the engine would bring:
**Master's Councillors** {1}{U} — Creature — Human Advisor 1/3
> Vigilance
> This creature gets +2/+0 for each graveyard with seven or more cards in it.
> Whenever you draw your second card each turn, target player mills three cards. (They put the top three cards of their library into their graveyard.)

**P087f** — for `mill` the engine would bring:
**Winds of Rebuke** {1}{U} — Instant
> Return target nonland permanent to its owner's hand. Each player mills two cards.

---

### C088
**Seer's Sundial** {4} — Artifact
> Landfall — Whenever a land you control enters, you may pay {2}. If you do, draw a card.

The engine says it looks for: `landfall`

**P088a** — for `landfall` the engine would bring:
**Road // Ruin** {2}{G} // {1}{R}{R} — Instant // Sorcery
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Ruin deals damage to target creature equal to the number of lands you control.

**P088b** — for `landfall` the engine would bring:
**Greater Tanuki** {4}{G}{G} — Enchantment Creature — Dog 6/5
> Trample
> Channel — {2}{G}, Discard this card: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

---

### C089
**Brineborn Cutthroat** {1}{U} — Creature — Merfolk Pirate 2/1
> Flash (You may cast this spell any time you could cast an instant.)
> Whenever you cast a spell during an opponent's turn, put a +1/+1 counter on this creature.

The engine says it looks for: `flash`

**P089a** — for `flash` the engine would bring:
**Obyra's Attendants // Desperate Parry** {4}{U} // {1}{U} — Creature — Faerie Wizard // Instant — Adventure 3/4
> Flying // Target creature gets -4/-0 until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P089b** — for `flash` the engine would bring:
**Aethertow** {3}{W/U} — Instant
> Put target attacking or blocking creature on top of its owner's library.
> Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

---

### C090
**Wandering Graybeard** {3}{W}{W} — Creature — Giant Wizard 4/4
> Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, you gain 4 life.

The engine says it looks for: `tribe-giant|wizard`, `top-manipulation`

**P090a** — for `top-manipulation` the engine would bring:
**Hamato Guardian Stance** {W} — Instant
> Target creature gets +1/+3 and gains flying until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P090b** — for `top-manipulation` the engine would bring:
**Inkling Mascot** {W}{B} — Creature — Inkling Cat 2/2
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature gains flying until end of turn. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P090c** — for `tribe-giant|wizard` the engine would bring:
**Hexhaven Battalion** {4}{W}{W} — Sorcery
> Create three 2/2 colorless Wizard Soldier creature tokens named Cadet. Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P090d** — for `tribe-giant|wizard` the engine would bring:
**Sunscape Master** {2}{W}{W} — Creature — Human Wizard 2/2
> {G}{G}, {T}: Creatures you control get +2/+2 until end of turn.
> {U}{U}, {T}: Return target creature to its owner's hand.

---

### C091
**Spelleater Wolverine** {2}{R} — Creature — Wolverine 3/2
> This creature has double strike as long as there are three or more instant and/or sorcery cards in your graveyard.

The engine says it looks for: `graveyard`, `spells`, `mill`, `discard`

**P091a** — for `spells` the engine would bring:
**Boiling Earth** {1}{R} — Sorcery
> Boiling Earth deals 1 damage to each creature your opponents control.
> Awaken 4—{6}{R} (If you cast this spell for {6}{R}, also put four +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

**P091b** — for `spells` the engine would bring:
**Illuminate** {X}{R} — Sorcery
> Kicker {2}{R} and/or {3}{U} (You may pay an additional {2}{R} and/or {3}{U} as you cast this spell.)
> Illuminate deals X damage to target creature. If this spell was kicked with its {2}{R} kicker, it deals X damage to that creature's controller. If this spell was kicked with its {3}{U} kicker, you draw X cards.

**P091c** — for `graveyard` the engine would bring:
**Hangar Scrounger** {2}{R} — Creature — Dwarf Pilot 2/1
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Whenever this creature becomes tapped, you may discard a card. If you do, draw a card.

**P091d** — for `graveyard` the engine would bring:
**Chandra, Spark Hunter** {3}{R} — Legendary Planeswalker — Chandra
> At the beginning of combat on your turn, choose up to one target Vehicle you control. Until end of turn, it becomes an artifact creature and gains haste.
> +2: You may sacrifice an artifact or discard a card. If you do, draw a card.
> 0: Create a 3/2 colorless Vehicle artifact token with crew 1.
> −7: You get an emblem with "Whenever an artifact you control enters, this emblem deals 3 damage to any target."

**P091e** — for `mill` the engine would bring:
**Summons of Saruman** {X}{U}{R} — Sorcery
> Amass Orcs X. Mill X cards. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. (To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
> Flashback—{3}{U}{R}, Exile X cards from your graveyard.

**P091f** — for `mill` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

---

### C092
**Skeleton Crew** {3}{B} — Creature — Skeleton Pirate 3/3
> Each other creature you control that's a Skeleton or Pirate gets +1/+1.
> Whenever one or more creature cards leave your graveyard, create a 2/2 black Skeleton Pirate creature token. (This ability triggers only from the battlefield.)
> {5}{B}: Return this card from your graveyard to the battlefield tapped.

The engine says it looks for: `graveyard`, `tribe-skeleton|pirate`, `discard`, `mill`, `recursion`, `graveyard-exile`, `reanimation`, `has:creature+graveyard-ability`

**P092a** — for `graveyard-exile` the engine would bring:
**Sandman's Quicksand** {1}{B}{B} — Sorcery
> Mayhem {3}{B} (You may cast this card from your graveyard for {3}{B} if you discarded it this turn. Timing rules still apply.)
> All creatures get -2/-2 until end of turn. If this spell's mayhem cost was paid, creatures your opponents control get -2/-2 until end of turn instead.

**P092b** — for `graveyard-exile` the engine would bring:
**Sarcatog** {1}{B}{R} — Creature — Atog 1/2
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.
> Sacrifice an artifact: This creature gets +1/+1 until end of turn.

**P092c** — for `reanimation` the engine would bring:
**Call of the Death-Dweller** {2}{B} — Sorcery
> Return up to two target creature cards with total mana value 3 or less from your graveyard to the battlefield. Put a deathtouch counter on either of them. Then put a menace counter on either of them.

**P092d** — for `reanimation` the engine would bring:
**Nullpriest of Oblivion** {1}{B} — Creature — Vampire Cleric 2/1
> Kicker {3}{B} (You may pay an additional {3}{B} as you cast this spell.)
> Lifelink
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, if it was kicked, return target creature card from your graveyard to the battlefield.

**P092e** — for `recursion` the engine would bring:
**Writ of Return** {3}{B}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield tapped.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

**P092f** — for `recursion` the engine would bring:
**Helbrute** {3}{B}{R} — Artifact Creature — Astartes Dreadnought 5/4
> Haste
> Sarcophagus — You may cast this card from your graveyard by exiling another creature card from your graveyard in addition to paying its other costs.

---

### C093
**Memory Deluge** {2}{U}{U} — Instant
> Look at the top X cards of your library, where X is the amount of mana spent to cast this spell. Put two of them into your hand and the rest on the bottom of your library in a random order.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `mill`, `discard`

**P093a** — for `mill` the engine would bring:
**Fallaji Archaeologist** {1}{U} — Creature — Human Scout 0/3
> When this creature enters, mill three cards. You may put a noncreature, nonland card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P093b** — for `mill` the engine would bring:
**Diviner of Mist** {4}{U} — Creature — Dragon 4/5
> Flying
> Whenever this creature attacks, mill four cards. You may cast an instant or sorcery spell from your graveyard with mana value 4 or less without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

**P093c** — for `discard` the engine would bring:
**Unctus, Grand Metatect** {1}{U}{U} — Legendary Artifact Creature — Phyrexian Vedalken 2/4
> Other blue creatures you control have "Whenever this creature becomes tapped, draw a card, then discard a card."
> Other artifact creatures you control get +1/+1.
> {U/P}: Until end of turn, target creature you control becomes a blue artifact in addition to its other colors and types. Activate only as a sorcery. ({U/P} can be paid with either {U} or 2 life.)

**P093d** — for `discard` the engine would bring:
**Careful Consideration** {2}{U}{U} — Instant
> Target player draws four cards, then discards three cards. If you cast this spell during your main phase, instead that player draws four cards, then discards two cards.

---

### C094
**Rustler Rampage** {W} — Instant
> Spree (Choose one or more additional costs.)
> + {1} — Untap all creatures target player controls.
> + {1} — Target creature gains double strike until end of turn.

The engine says it looks for: `tap-ability`

**P094a** — for `tap-ability` the engine would bring:
**Salt Road Patrol** {3}{W} — Creature — Human Scout 2/5
> Outlast {1}{W} ({1}{W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)

**P094b** — for `tap-ability` the engine would bring:
**Tempered Veteran** {1}{W} — Creature — Human Knight 1/2
> {W}, {T}: Put a +1/+1 counter on target creature with a +1/+1 counter on it.
> {4}{W}{W}, {T}: Put a +1/+1 counter on target creature.

---

### C095
**Halimar Tidecaller** {2}{U} — Creature — Human Wizard Ally 2/3
> When this creature enters, you may return target card with awaken from your graveyard to your hand.
> Land creatures you control have flying.

The engine says it looks for: `land-creatures`, `saboteur`

**P095a** — for `land-creatures` the engine would bring:
**Scatter to the Winds** {1}{U}{U} — Instant
> Counter target spell.
> Awaken 3—{4}{U}{U} (If you cast this spell for {4}{U}{U}, also put three +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

**P095b** — for `land-creatures` the engine would bring:
**Avalanche Caller** {1}{U} — Snow Creature — Human Wizard 1/3
> {2}: Target snow land you control becomes a 4/4 Elemental creature with hexproof and haste until end of turn. It's still a land. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

**P095c** — for `saboteur` the engine would bring:
**Rogue's Gloves** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you may draw a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P095d** — for `saboteur` the engine would bring:
**Arcbound Slith** {2} — Artifact Creature — Slith 0/0
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

---

### C096
**Personify** {1}{W} — Instant
> Exile target creature you control, then return that card to the battlefield under its owner's control. Create a 1/1 colorless Shapeshifter creature token with changeling. (It's every creature type.)

The engine says it looks for: `etb`

**P096a** — for `etb` the engine would bring:
**Leonardo, Leader in Blue** {W} — Legendary Creature — Mutant Ninja Turtle 2/1
> Sneak {3}{W}{W} (You may cast this spell for {3}{W}{W} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
> When Leonardo enters, if his sneak cost was paid, creatures you control get +2/+0 until end of turn.
> {1}{W}: Leonardo gains first strike until end of turn.

**P096b** — for `etb` the engine would bring:
**Oltec Cloud Guard** {3}{W} — Creature — Human Soldier 3/2
> Flying
> When this creature enters, create a 1/1 colorless Gnome artifact creature token.

---

### C097
**Canopy Stalker** {3}{G} — Creature — Cat 4/2
> This creature must be blocked if able.
> When this creature dies, you gain 1 life for each creature that died this turn.

The engine says it looks for: `sac-outlet`

**P097a** — for `sac-outlet` the engine would bring:
**Eldritch Evolution** {1}{G}{G} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Search your library for a creature card with mana value X or less, where X is 2 plus the sacrificed creature's mana value. Put that card onto the battlefield, then shuffle. Exile Eldritch Evolution.

**P097b** — for `sac-outlet` the engine would bring:
**Portcullis Vine** {G} — Creature — Plant Wall 0/3
> Defender (This creature can't attack.)
> {2}, {T}, Sacrifice a creature with defender: Draw a card.

---

### C098
**Haldan, Avid Arcanist** {2}{U} — Legendary Creature — Human Wizard 1/4
> Partner with Pako, Arcane Retriever (When this creature enters, target player may put Pako into their hand from their library, then shuffle.)
> You may play lands and cast noncreature spells from among cards you exiled that have fetch counters on them, and you may spend mana as though it were mana of any color to cast those spells.

The engine says it looks for: `card:Pako,_Arcane_Retriever`, `noncreature`

**P098a** — for `noncreature` the engine would bring:
**Izzet Cluestone** {3} — Artifact
> {T}: Add {U} or {R}.
> {U}{R}, {T}, Sacrifice this artifact: Draw a card.

**P098b** — for `noncreature` the engine would bring:
**Deep Freeze** {2}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has base power and toughness 0/4, has defender, loses all other abilities, and is a blue Wall in addition to its other colors and types.

**P098c** — for `card:Pako,_Arcane_Retriever` the engine would bring:
**Pako, Arcane Retriever** {3}{R}{G} — Legendary Creature — Elemental Dog 3/3
> Partner with Haldan, Avid Arcanist
> Haste
> Whenever Pako attacks, exile the top card of each player's library and put a fetch counter on each of them. Put a +1/+1 counter on Pako for each noncreature card exiled this way.

---

### C099
**Roalesk, Apex Hybrid** {2}{G}{G}{U} — Legendary Creature — Human Mutant 4/5
> Flying, trample
> When Roalesk enters, put two +1/+1 counters on another target creature you control.
> When Roalesk dies, proliferate, then proliferate again. (Choose any number of permanents and/or players, then give each another counter of each kind already there. Then do it again.)

The engine says it looks for: `counters`, `sac-outlet`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`, `fixing`

**P099a** — for `fixing` the engine would bring:
**Coldsteel Heart** {2} — Snow Artifact
> This artifact enters tapped.
> As this artifact enters, choose a color.
> {T}: Add one mana of the chosen color.

**P099b** — for `fixing` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

**P099c** — for `sac-outlet` the engine would bring:
**Deranged Outcast** {1}{G} — Creature — Human Rogue 2/1
> {1}{G}, Sacrifice a Human: Put two +1/+1 counters on target creature.

**P099d** — for `sac-outlet` the engine would bring:
**Skull Skaab** {U}{B} — Creature — Zombie 2/2
> Exploit (When this creature enters, you may sacrifice a creature.)
> Whenever a creature you control exploits a nontoken creature, create a 2/2 black Zombie creature token.

**P099e** — for `counters` the engine would bring:
**Corpseberry Cultivator** {1}{B/G}{B/G} — Creature — Squirrel Warlock 2/3
> At the beginning of combat on your turn, you may forage. (Exile three cards from your graveyard or sacrifice a Food.)
> Whenever you forage, put a +1/+1 counter on this creature.

**P099f** — for `counters` the engine would bring:
**Nessian Asp** {4}{G} — Creature — Snake 4/5
> Reach
> {6}{G}: Monstrosity 4. (If this creature isn't monstrous, put four +1/+1 counters on it and it becomes monstrous.)

---

### C100
**Hornet Nest** {2}{G} — Creature — Insect 0/2
> Defender (This creature can't attack.)
> Whenever this creature is dealt damage, create that many 1/1 green Insect creature tokens with flying and deathtouch. (Any amount of damage a creature with deathtouch deals to a creature is enough to destroy it.)

The engine says it looks for: `self-damage`

**P100a** — for `self-damage` the engine would bring:
**Blasting Station** {3} — Artifact
> {T}, Sacrifice a creature: This artifact deals 1 damage to any target.
> Whenever a creature enters, you may untap this artifact.

**P100b** — for `self-damage` the engine would bring:
**Savage Swipe** {G} — Sorcery
> Target creature you control gets +2/+2 until end of turn if its power is 2. Then it fights target creature you don't control. (Each deals damage equal to its power to the other.)

---

### C101
**Hraesvelgr of the First Brood** {4}{U} — Legendary Creature — Elder Dragon 5/5
> Flying, vigilance, ward {2}
> Shiva's Aid — When Hraesvelgr enters and whenever you cast a noncreature spell, target creature gets +1/+0 until end of turn and can't be blocked this turn.

The engine says it looks for: `noncreature`, `saboteur`

**P101a** — for `noncreature` the engine would bring:
**Dismissive Denial** {2}{U}{U} — Instant
> Counter target spell.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P101b** — for `noncreature` the engine would bring:
**The Mightstone and Weakstone** {5} — Legendary Artifact — Powerstone
> When The Mightstone and Weakstone enters, choose one —
> • Draw two cards.
> • Target creature gets -5/-5 until end of turn.
> {T}: Add {C}{C}. This mana can't be spent to cast nonartifact spells.
> (Melds with Urza, Lord Protector.)

**P101c** — for `saboteur` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P101d** — for `saboteur` the engine would bring:
**Windrider Patrol** {3}{U}{U} — Creature — Merfolk Wizard 4/3
> Flying
> Whenever this creature deals combat damage to a player, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C102
**Sami, Wildcat Captain** {4}{R}{W} — Legendary Creature — Human Artificer Rogue 4/4
> Double strike, vigilance
> Spells you cast have affinity for artifacts. (They cost {1} less to cast for each artifact you control.)

The engine says it looks for: `artifacts`, `buff`

**P102a** — for `buff` the engine would bring:
**Defiant Strike** {W} — Instant
> Target creature gets +1/+0 until end of turn.
> Draw a card.

**P102b** — for `buff` the engine would bring:
**Golem Artisan** {5} — Artifact Creature — Golem 3/3
> {2}: Target artifact creature gets +1/+1 until end of turn.
> {2}: Target artifact creature gains your choice of flying, trample, or haste until end of turn.

**P102c** — for `artifacts` the engine would bring:
**Sunstar Expansionist** {1}{W} — Creature — Human Knight 2/3
> When this creature enters, if an opponent controls more lands than you, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
> Landfall — Whenever a land you control enters, this creature gets +1/+0 until end of turn.

**P102d** — for `artifacts` the engine would bring:
**Captain's Hook** {3} — Artifact — Equipment
> Equipped creature gets +2/+0, has menace, and is a Pirate in addition to its other creature types.
> Whenever this Equipment becomes unattached from a permanent, destroy that permanent.
> Equip {1}

---

### C103
**Soul Enervation** {3}{B} — Enchantment
> Flash
> When this enchantment enters, target creature gets -4/-4 until end of turn.
> Whenever one or more creature cards leave your graveyard, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `reanimation`, `mill`, `recursion`, `graveyard-exile`, `has:creature+graveyard-ability`

**P103a** — for `reanimation` the engine would bring:
**Footsteps of the Goryo** {2}{B} — Sorcery — Arcane
> Return target creature card from your graveyard to the battlefield. Sacrifice that creature at the beginning of the next end step.

**P103b** — for `reanimation` the engine would bring:
**Back on Track** {4}{B} — Sorcery
> Return target creature or Vehicle card from your graveyard to the battlefield. Create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater."

**P103c** — for `has:creature+graveyard-ability` the engine would bring:
**Carrionette** {1}{B} — Creature — Skeleton 1/1
> {2}{B}{B}: Exile this card and target creature unless that creature's controller pays {2}. Activate only if this card is in your graveyard.

**P103d** — for `has:creature+graveyard-ability` the engine would bring:
**Gutterbones** {B} — Creature — Skeleton Warrior 2/1
> This creature enters tapped.
> {1}{B}: Return this card from your graveyard to your hand. Activate only during your turn and only if an opponent lost life this turn.

**P103e** — for `graveyard-exile` the engine would bring:
**Strangling Soot** {2}{B} — Instant
> Destroy target creature with toughness 3 or less.
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P103f** — for `graveyard-exile` the engine would bring:
**Dread Rider** {5}{B} — Creature — Spirit Knight 3/7
> {1}{B}, {T}, Exile a creature card from your graveyard: Target opponent loses 3 life.

---

### C104
**Ajani Resolute** {1}{W} — Legendary Planeswalker — Ajani
> Whenever you gain life, put a loyalty counter on Ajani.
> 0: You gain 1 life.
> −4: Create a 2/2 white Cat Soldier creature token named Ajani's Pridemate with "Whenever you gain life, put a +1/+1 counter on this token."
> −10: You get an emblem with "Creatures you control get +2/+2."

The engine says it looks for: `lifegain`

**P104a** — for `lifegain` the engine would bring:
**Lita, Little Orphan Amphibian** {1}{W} — Legendary Creature — Mutant Ninja Turtle 2/1
> Alliance — Whenever another creature you control enters, choose one that hasn't been chosen this turn.
> • Put a +1/+1 counter on Lita.
> • Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> • Scry 1.

**P104b** — for `lifegain` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

---

### C105
**Roiling Dragonstorm** {1}{U} — Enchantment
> When this enchantment enters, draw two cards, then discard a card.
> When a Dragon you control enters, return this enchantment to its owner's hand.

The engine says it looks for: `tribe-dragon`, `graveyard-ability`

**P105a** — for `tribe-dragon` the engine would bring:
**Scion of Ugin** {6} — Creature — Dragon Spirit 4/4
> Flying

**P105b** — for `tribe-dragon` the engine would bring:
**Turtleshell Changeling** {3}{U} — Creature — Shapeshifter 1/4
> Changeling (This card is every creature type.)
> {1}{U}: Switch this creature's power and toughness until end of turn.

**P105c** — for `graveyard-ability` the engine would bring:
**Mischievous Catgeist // Catlike Curiosity** {1}{U} — Creature — Cat Spirit // Enchantment — Aura 1/1
> Whenever this creature deals combat damage to a player, draw a card.
> Disturb {2}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature has "Whenever this creature deals combat damage to a player, draw a card."
> If Catlike Curiosity would be put into a graveyard from anywhere, exile it instead.

**P105d** — for `graveyard-ability` the engine would bring:
**Dragon Wings** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying.
> Cycling {1}{U} ({1}{U}, Discard this card: Draw a card.)
> When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

---

### C106
**Saskia the Unyielding** {B}{R}{G}{W} — Legendary Creature — Human Soldier 3/4
> Vigilance, haste
> As Saskia enters, choose a player.
> Whenever a creature you control deals combat damage to a player, it deals that much damage to the chosen player.

The engine says it looks for: `evasion`, `fixing`

**P106a** — for `fixing` the engine would bring:
**Boros Locket** {3} — Artifact
> {T}: Add {R} or {W}.
> {R/W}{R/W}{R/W}{R/W}, {T}, Sacrifice this artifact: Draw two cards.

**P106b** — for `fixing` the engine would bring:
**Heaped Harvest** {2}{G} — Artifact — Food
> When this artifact enters and when you sacrifice it, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> {2}, {T}, Sacrifice this artifact: You gain 3 life.

**P106c** — for `evasion` the engine would bring:
**Somberwald Dryad** {1}{G} — Creature — Dryad 2/2
> Forestwalk (This creature can't be blocked as long as defending player controls a Forest.)

**P106d** — for `evasion` the engine would bring:
**Yidaro, Wandering Monster** {5}{R}{R} — Legendary Creature — Dinosaur Turtle 8/8
> Trample, haste
> Cycling {1}{R}
> When you cycle this card, shuffle it into your library from your graveyard. If you've cycled a card named Yidaro, Wandering Monster four or more times this game, put it onto the battlefield from your graveyard instead. (Do this before you draw.)

---

### C107
**Blood Ogre** {2}{R} — Creature — Ogre Warrior 2/2
> Bloodthirst 1 (If an opponent was dealt damage this turn, this creature enters with a +1/+1 counter on it.)
> First strike (This creature deals combat damage before creatures without first strike.)

The engine says it looks for: `drain`, `attackers`

**P107a** — for `drain` the engine would bring:
**Pyroclastic Hellion** {4}{R} — Creature — Hellion 4/5
> When this creature enters, you may return a land you control to its owner's hand. When you do, this creature deals 2 damage to each opponent.

**P107b** — for `drain` the engine would bring:
**Guttersnipe** {2}{R} — Creature — Goblin Shaman 2/2
> Whenever you cast an instant or sorcery spell, this creature deals 2 damage to each opponent.

**P107c** — for `attackers` the engine would bring:
**Summon: Esper Valigarmanda** {3}{R} — Enchantment Creature — Saga Drake 3/3
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I — Exile an instant or sorcery card from each graveyard.
> II, III, IV — Add {R} for each lore counter on this Saga. You may cast an instant or sorcery card exiled with this Saga, and mana of any type can be spent to cast that spell.
> Flying, haste

**P107d** — for `attackers` the engine would bring:
**Highland Berserker** {1}{R} — Creature — Human Berserker Ally 2/1
> Whenever this creature or another Ally you control enters, you may have Ally creatures you control gain first strike until end of turn.

---

### C108
**Negate** {1}{U} — Instant
> Counter target noncreature spell.

The engine says it looks for: nothing

---

### C109
**Reaping Willow** {1}{W/B}{W/B}{W/B} — Creature — Treefolk Cleric 3/6
> Lifelink
> This creature enters with two -1/-1 counters on it.
> {1}{W/B}, Remove two counters from this creature: Return target creature card with mana value 3 or less from your graveyard to the battlefield. Activate only as a sorcery.

The engine says it looks for: `graveyard`, `discard`, `mill`, `has:creature+mv<=3`

**P109a** — for `mill` the engine would bring:
**Flayed One** {2}{B} — Artifact Creature — Necron 4/1
> Lifelink
> Flesh Flayer — When this creature enters, mill three cards.

**P109b** — for `mill` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P109c** — for `discard` the engine would bring:
**Scorpion, Seething Striker** {3}{B} — Legendary Creature — Scorpion Human Villain 3/3
> Deathtouch
> At the beginning of your end step, if a creature died this turn, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P109d** — for `discard` the engine would bring:
**Necromancer's Familiar** {3}{B} — Creature — Bird Spirit 3/1
> Flying
> Hellbent — This creature has lifelink as long as you have no cards in hand.
> {B}, Discard a card: This creature gains indestructible until end of turn. Tap it.

**P109e** — for `graveyard` the engine would bring:
**House Guildmage** {U}{B} — Creature — Human Wizard 2/2
> {1}{U}, {T}: Target creature doesn't untap during its controller's next untap step.
> {2}{B}, {T}: Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P109f** — for `graveyard` the engine would bring:
**Meadowboon** {2}{W}{W} — Creature — Elemental 3/3
> When this creature leaves the battlefield, put a +1/+1 counter on each creature target player controls.
> Evoke {3}{W} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

---

### C110
**Loan Shark** {3}{U} — Creature — Shark Rogue 3/4
> When this creature enters, if you've cast two or more spells this turn, draw a card.
> Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `second-spell`, `plot`

**P110a** — for `second-spell` the engine would bring:
**Prosperity** {X}{U} — Sorcery
> Each player draws X cards.

**P110b** — for `second-spell` the engine would bring:
**Quandrix Charm** {G}{U} — Instant
> Choose one —
> • Counter target spell unless its controller pays {2}.
> • Destroy target enchantment.
> • Target creature has base power and toughness 5/5 until end of turn.

**P110c** — for `plot` the engine would bring:
**Plan the Heist** {2}{U}{U} — Sorcery
> Surveil 3 if you have no cards in hand. Then draw three cards. (To surveil 3, look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P110d** — for `plot` the engine would bring:
**Lilah, Undefeated Slickshot** {1}{U}{R} — Legendary Creature — Human Rogue 3/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever you cast a multicolored instant or sorcery spell from your hand, exile that spell instead of putting it into your graveyard as it resolves. If you do, it becomes plotted. (You may cast it as a sorcery on a later turn without paying its mana cost.)

---

### C111
**Morbius the Living Vampire** {2}{U}{B} — Legendary Creature — Vampire Scientist Villain 3/1
> Flying, vigilance, lifelink
> {U}{B}, Exile this card from your graveyard: Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

The engine says it looks for: `discard`, `mill`

**P111a** — for `discard` the engine would bring:
**Bog Witch** {2}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Add {B}{B}{B}.

**P111b** — for `discard` the engine would bring:
**Strix Lookout** {1}{U} — Creature — Bird 1/2
> Flying, vigilance (Attacking doesn't cause this creature to tap.)
> {1}{U}, {T}: Draw a card, then discard a card.

**P111c** — for `mill` the engine would bring:
**Stitcher's Supplier** {B} — Creature — Zombie 1/1
> When this creature enters or dies, mill three cards. (Put the top three cards of your library into your graveyard.)

**P111d** — for `mill` the engine would bring:
**Grolnok, the Omnivore** {2}{G}{U} — Legendary Creature — Frog 3/3
> Whenever a Frog you control attacks, mill three cards.
> Whenever a permanent card is put into your graveyard from your library, exile it with a croak counter on it.
> You may play lands and cast spells from among cards you own in exile with croak counters on them.

---

### C112
**Archfiend of Spite** {5}{B}{B} — Creature — Demon 6/6
> Flying
> Whenever a source an opponent controls deals damage to this creature, that source's controller loses that much life unless they sacrifice that many permanents of their choice.
> Madness {3}{B}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

The engine says it looks for: `discard`

**P112a** — for `discard` the engine would bring:
**Blood for the Blood God!** {8}{B}{B}{R} — Instant
> This spell costs {1} less to cast for each creature that died this turn.
> Discard your hand, then draw eight cards. Blood for the Blood God! deals 8 damage to each opponent. Exile Blood for the Blood God!

**P112b** — for `discard` the engine would bring:
**Kardur's Vicious Return** {2}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You may sacrifice a creature. When you do, this Saga deals 3 damage to any target.
> II — Each player discards a card.
> III — Return target creature card from your graveyard to the battlefield. Put a +1/+1 counter on it. It gains haste until your next turn.

---

### C113
**Curious Forager** {2}{G} — Creature — Squirrel Druid 3/2
> When this creature enters, you may forage. When you do, return target permanent card from your graveyard to your hand. (To forage, exile three cards from your graveyard or sacrifice a Food.)

The engine says it looks for: `graveyard`, `mill`, `food`

**P113a** — for `food` the engine would bring:
**Pippin, Warden of Isengard** {B}{G} — Legendary Creature — Halfling Advisor 2/2
> Partner with Merry, Warden of Isengard (When this creature enters, target player may put Merry into their hand from their library, then shuffle.)
> {1}, {T}: Create a Food token.
> {T}, Sacrifice four Foods: Other creatures you control get +3/+3 and gain haste until end of turn. Activate only as a sorcery.

**P113b** — for `food` the engine would bring:
**Tough Cookie** {1}{G} — Artifact Creature — Food Golem 2/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{G}: Until end of turn, target noncreature artifact you control becomes a 4/4 artifact creature.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P113c** — for `mill` the engine would bring:
**Shigeki, Jukai Visionary** {1}{G} — Legendary Enchantment Creature — Snake Druid 1/3
> {1}{G}, {T}, Return Shigeki to its owner's hand: Reveal the top four cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest into your graveyard.
> Channel — {X}{X}{G}{G}, Discard this card: Return X target nonlegendary cards from your graveyard to your hand.

**P113d** — for `mill` the engine would bring:
**Grapple with the Past** {1}{G} — Instant
> Mill three cards, then you may return a creature or land card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

**P113e** — for `graveyard` the engine would bring:
**Zask, Skittering Swarmlord** {3}{G}{G} — Legendary Creature — Insect 5/5
> You may play lands and cast Insect spells from your graveyard.
> Whenever another Insect you control dies, put it on the bottom of its owner's library, then mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B/G}: Target Insect gets +1/+0 and gains deathtouch until end of turn. ({B/G} can be paid with either {B} or {G}.)

**P113f** — for `graveyard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

---

### C114
**Discerning Taste** {2}{B} — Sorcery
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain life equal to the greatest power among creature cards put into your graveyard this way.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P114a** — for `graveyard` the engine would bring:
**Key to the City** {2} — Artifact
> {T}, Discard a card: Up to one target creature can't be blocked this turn.
> Whenever this artifact becomes untapped, you may pay {2}. If you do, draw a card.

**P114b** — for `graveyard` the engine would bring:
**Racers' Scoreboard** {4} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this artifact enters, draw two cards, then discard a card.
> Max speed — Spells you cast cost {1} less to cast.

**P114c** — for `graveyard-ability` the engine would bring:
**Vengeful Pharaoh** {2}{B}{B}{B} — Creature — Zombie 5/4
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Whenever combat damage is dealt to you or a planeswalker you control, if this card is in your graveyard, destroy target attacking creature, then put this card on top of your library.

**P114d** — for `graveyard-ability` the engine would bring:
**Haunted Dead** {3}{B} — Creature — Zombie 2/2
> When this creature enters, create a 1/1 white Spirit creature token with flying.
> {1}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

---

### C115
**Gilded Goose** {G} — Creature — Bird 0/2
> Flying
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {1}{G}, {T}: Create a Food token.
> {T}, Sacrifice a Food: Add one mana of any color.

The engine says it looks for: `food`

**P115a** — for `food` the engine would bring:
**Gingerbread Hunter // Puny Snack** {4}{G} // {2}{B} — Creature — Giant // Instant — Adventure 5/5
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.") // Target creature gets -2/-2 until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P115b** — for `food` the engine would bring:
**Butterbur, Bree Innkeeper** {2}{G}{W} — Legendary Creature — Human Peasant 3/3
> At the beginning of your end step, if you don't control a Food, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C116
**Anoint with Affliction** {1}{B} — Instant
> Exile target creature if it has mana value 3 or less.
> Corrupted — Exile that creature instead if its controller has three or more poison counters.

The engine says it looks for: `poison`, `proliferate`

**P116a** — for `poison` the engine would bring:
**Contagious Nim** {2}{B} — Creature — Phyrexian Zombie 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P116b** — for `poison` the engine would bring:
**Plague Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {T}: Add {C}.

**P116c** — for `proliferate` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P116d** — for `proliferate` the engine would bring:
**Grim Affliction** {2}{B} — Instant
> Put a -1/-1 counter on target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C117
**Kraul Harpooner** {1}{G} — Creature — Insect Warrior 3/2
> Reach
> Undergrowth — When this creature enters, choose up to one target creature you don't control with flying. This creature gets +X/+0 until end of turn, where X is the number of creature cards in your graveyard, then you may have this creature fight that creature.

The engine says it looks for: `mill`, `graveyard`, `discard`, `sac-outlet`

**P117a** — for `discard` the engine would bring:
**Thranduil, the Elvenking** {2}{B}{G}{U} — Legendary Creature — Elf Noble 5/6
> Thranduil has all activated abilities of all Elf cards in your graveyard.
> Whenever another legendary Elf you control enters, draw two cards, then discard a card.

**P117b** — for `discard` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

**P117c** — for `sac-outlet` the engine would bring:
**Bayou Groff** {1}{G} — Creature — Plant Dog 5/4
> As an additional cost to cast this spell, sacrifice a creature or pay {3}.

**P117d** — for `sac-outlet` the engine would bring:
**Felothar the Steadfast** {1}{W}{B}{G} — Legendary Creature — Human Warrior 0/5
> Each creature you control assigns combat damage equal to its toughness rather than its power.
> Creatures you control can attack as though they didn't have defender.
> {3}, {T}, Sacrifice another creature: Draw cards equal to the sacrificed creature's toughness, then discard cards equal to its power.

**P117e** — for `graveyard` the engine would bring:
**Troyan, Gutsy Explorer** {1}{G}{U} — Legendary Creature — Vedalken Scout 1/3
> {T}: Add {G}{U}. Spend this mana only to cast spells with mana value 5 or greater or spells with {X} in their mana costs.
> {U}, {T}: Draw a card, then discard a card.

**P117f** — for `graveyard` the engine would bring:
**Aftermath Analyst** {1}{G} — Creature — Elf Detective 1/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{G}, Sacrifice this creature: Return all land cards from your graveyard to the battlefield tapped.

---

### C118
**Cycle of Renewal** {2}{G} — Instant — Lesson
> Sacrifice a land. Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

The engine says it looks for: nothing

---

### C119
**Loxodon Lifechanter** {5}{W} — Creature — Elephant Cleric 4/6
> When this creature enters, you may have your life total become the total toughness of creatures you control.
> {5}{W}: This creature gets +X/+X until end of turn, where X is your life total.

The engine says it looks for: `high-toughness`

**P119a** — for `high-toughness` the engine would bring:
**Leonin Den-Guard** {1}{W} — Creature — Cat Soldier 1/3
> As long as this creature is equipped, it gets +1/+1 and has vigilance.

**P119b** — for `high-toughness` the engine would bring:
**The Archimandrite** {2}{U}{R}{W} — Legendary Creature — Human Advisor 0/5
> At the beginning of your upkeep, you gain X life, where X is the number of cards in your hand minus 4.
> Whenever you gain life, each Advisor, Artificer, and Monk you control gains vigilance and gets +X/+0 until end of turn, where X is the amount of life you gained.
> Tap three untapped Advisors, Artificers, and/or Monks you control: Draw a card.

---

### C120
**Elegy Acolyte** {2}{B}{B} — Creature — Human Cleric 4/4
> Lifelink
> Whenever one or more creatures you control deal combat damage to a player, you draw a card and lose 1 life.
> Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, create a 2/2 colorless Robot artifact creature token.

The engine says it looks for: `sac-outlet`, `has:card+sac-outlet|artifact-tokens|sacrifice-fodder`, `has:card+sac-outlet|blink|kill|artifact-tokens`, `evasion`, `attackers`

**P120a** — for `sac-outlet` the engine would bring:
**Crypt Lurker** {3}{B} — Creature — Horror 3/4
> When this creature enters, you may sacrifice a creature or discard a creature card. If you do, draw a card.

**P120b** — for `sac-outlet` the engine would bring:
**Body Dropper** {B}{R} — Creature — Devil Warrior 2/2
> Whenever you sacrifice another creature, put a +1/+1 counter on this creature.
> {B}{R}, Sacrifice another creature: This creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

**P120c** — for `has:card+sac-outlet|blink|kill|artifact-tokens` the engine would bring:
**Marionette Apprentice** {1}{B} — Creature — Human Artificer 1/2
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)
> Whenever another creature or artifact you control is put into a graveyard from the battlefield, each opponent loses 1 life.

**P120d** — for `has:card+sac-outlet|blink|kill|artifact-tokens` the engine would bring:
**Battle of Wolf 359** {3}{B}{B} — Sorcery
> All nonartifact creatures get -X/-X until end of turn, where X is the number of artifact creatures you control.

**P120e** — for `has:card+sac-outlet|artifact-tokens|sacrifice-fodder` the engine would bring:
**Hour of Victory** {2}{B} — Enchantment
> Start your engines!
> When this enchantment enters, create a 2/2 black Zombie creature token.
> Max speed — {1}{B}, Sacrifice this enchantment: Search your library for a card, put it into your hand, then shuffle. Activate only as a sorcery.

**P120f** — for `has:card+sac-outlet|artifact-tokens|sacrifice-fodder` the engine would bring:
**Merciless Resolve** {2}{B} — Instant
> As an additional cost to cast this spell, sacrifice a creature or land.
> Draw two cards.
