# Pairing audit cycle-024b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-024b/A1.txt.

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

### C021
**Obsessive Astronomer** {1}{R} — Creature — Human Wizard 2/2
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, discard up to two cards, then draw that many cards.

The engine says it looks for: `day-night`, `graveyard-ability`, `has:creature+daybound`

**P021a** — for `graveyard-ability` the engine would bring:
**Grim Repriser** {B}{R} — Creature — Zombie Bard 2/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> {B}{R}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if an opponent has been dealt noncombat damage this turn. (If a creature with a finality counter on it would die, exile it instead.)

**P021b** — for `graveyard-ability` the engine would bring:
**Tome Blast** {1}{R} — Sorcery
> Tome Blast deals 2 damage to any target.
> Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P021c** — for `has:creature+daybound` the engine would bring:
**Weary Prisoner // Wrathful Jailbreaker** {3}{R} — Creature — Human Werewolf // Creature — Werewolf 2/6
> Defender
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // This creature attacks each combat if able.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P021d** — for `has:creature+daybound` the engine would bring:
**Fearful Villager // Fearsome Werewolf** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P021e** — for `day-night` the engine would bring:
**Reckless Stormseeker // Storm-Charged Slasher** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 2/3
> At the beginning of combat on your turn, target creature you control gets +1/+0 and gains haste until end of turn.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // At the beginning of combat on your turn, target creature you control gets +2/+0 and gains trample and haste until end of turn.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P021f** — for `day-night` the engine would bring:
**Harvesttide Infiltrator // Harvesttide Assailant** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 3/2
> Trample
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Trample
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C022
**Quasiduplicate** {1}{U}{U} — Sorcery
> Create a token that's a copy of target creature you control.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

The engine says it looks for: `etb`, `discard`, `mill`

**P022a** — for `discard` the engine would bring:
**Urza, Powerstone Prodigy** {2}{U} — Legendary Creature — Human Artificer 1/3
> Vigilance
> {1}, {T}: Draw a card, then discard a card.
> Whenever you discard one or more artifact cards, create a tapped Powerstone token. This ability triggers only once each turn. (The token is an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

**P022b** — for `discard` the engine would bring:
**Cloistered Telepath** {1}{U} — Creature — Talosian Advisor 2/1
> Flash
> When this creature enters, draw a card, then discard a card.

**P022c** — for `mill` the engine would bring:
**Sokka's Haiku** {3}{U}{U} — Instant — Lesson
> Counter target spell.
> Draw a card, then mill three cards.
> Untap target land.

**P022d** — for `mill` the engine would bring:
**Tawnos, Solemn Survivor** {1}{U} — Legendary Creature — Human Artificer 1/3
> {2}, {T}: Create a token that's a copy of up to one target artifact token you control. Mill two cards.
> {1}{W}{U}{B}, {T}, Sacrifice two artifact tokens, Exile an artifact or creature card from your graveyard: Create a token that's a copy of the exiled card, except it's an artifact in addition to its other types. Activate only as a sorcery.

**P022e** — for `etb` the engine would bring:
**Vodalian Mindsinger** {1}{U}{U} — Creature — Merfolk Wizard 2/2
> Kicker {1}{R} and/or {1}{G}
> This creature enters with two +1/+1 counters on it for each time it was kicked.
> When this creature enters, gain control of target creature with power less than this creature's power for as long as you control this creature.

**P022f** — for `etb` the engine would bring:
**Cascade Seer** {3}{U} — Creature — Merfolk Wizard 3/3
> When this creature enters, scry X, where X is the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

---

### C023
**Fireglass Mentor** {B}{R} — Creature — Lizard Warlock 2/1
> At the beginning of your second main phase, if an opponent lost life this turn, exile the top two cards of your library. Choose one of them. Until end of turn, you may play that card.

The engine says it looks for: `drain`, `speed`

**P023a** — for `drain` the engine would bring:
**Maximum Carnage** {4}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Until your next turn, each creature attacks each combat if able and attacks a player other than you if able.
> II — Add {R}{R}{R}.
> III — This Saga deals 5 damage to each opponent.

**P023b** — for `drain` the engine would bring:
**Blazing Hellhound** {2}{B}{R} — Creature — Elemental Dog 4/3
> {1}, Sacrifice another creature: This creature deals 1 damage to any target.

**P023c** — for `speed` the engine would bring:
**Mutant Surveyor** {2}{B} — Creature — Mutant Scout 2/3
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {2}: This creature gets +1/+1 until end of turn.
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

**P023d** — for `speed` the engine would bring:
**Walking Sarcophagus** {2} — Artifact Creature — Zombie Cat 2/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — This creature gets +1/+2.

---

### C024
**Ecstatic Awakener // Awoken Demon** {B} — Creature — Human Wizard // Creature — Demon 1/1
> {2}{B}, Sacrifice another creature: Draw a card, then transform this creature. Activate only once each turn. // 

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P024a** — for `death-trigger` the engine would bring:
**Aven Heartstabber** {U}{B} — Creature — Bird Assassin 1/1
> Flying
> As long as there are five or more mana values among cards in your graveyard, this creature gets +2/+2 and has deathtouch.
> When this creature dies, mill two cards, then draw a card.

**P024b** — for `death-trigger` the engine would bring:
**Paramecia Coloniex** {1}{B} — Creature — Zombie Worm 2/2
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> When this creature dies, you may exile it. When you do, put target creature card from your graveyard on top of your library.

**P024c** — for `death-payoff` the engine would bring:
**Vengeful Bloodwitch** {1}{B} — Creature — Vampire Warlock 1/1
> Whenever this creature or another creature you control dies, target opponent loses 1 life and you gain 1 life.

**P024d** — for `death-payoff` the engine would bring:
**Swarm of Bloodflies** {4}{B} — Creature — Insect 0/0
> Flying
> This creature enters with two +1/+1 counters on it.
> Whenever another creature dies, put a +1/+1 counter on this creature.

**P024e** — for `tokens` the engine would bring:
**Defiled Crypt // Cadaver Lab** {3}{B} // {B} — Enchantment — Room // Enchantment — Room
> Whenever one or more cards leave your graveyard, create a 2/2 black Horror enchantment creature token. This ability triggers only once each turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, return target creature card from your graveyard to your hand.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P024f** — for `tokens` the engine would bring:
**Maalfeld Twins** {5}{B} — Creature — Zombie 4/4
> When this creature dies, create two 2/2 black Zombie creature tokens.

---

### C025
**Sanctuary Raptor** {3} — Artifact Creature — Bird 2/1
> Flying
> Whenever this creature attacks, if you control three or more tokens, this creature gets +2/+0 and gains first strike until end of turn.

The engine says it looks for: `tokens`

**P025a** — for `tokens` the engine would bring:
**Person of Interest** {3}{R} — Creature — Human Rogue 2/2
> When this creature enters, suspect it. Create a 2/2 white and blue Detective creature token. (A suspected creature has menace and can't block.)

**P025b** — for `tokens` the engine would bring:
**Heroic Reinforcements** {2}{R}{W} — Sorcery
> Create two 1/1 white Soldier creature tokens. Until end of turn, creatures you control get +1/+1 and gain haste. (They can attack and {T} this turn.)

---

### C026
**Viral Spawning** {2}{G} — Sorcery
> Create a 3/3 green Phyrexian Beast creature token with toxic 1. (Players dealt combat damage by it also get a poison counter.)
> Corrupted — As long as an opponent has three or more poison counters and this card is in your graveyard, it has flashback {2}{G}. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `poison`, `discard`, `mill`, `proliferate`

**P026a** — for `poison` the engine would bring:
**Viridian Betrayers** {1}{G}{G} — Creature — Phyrexian Elf Warrior 3/1
> This creature has infect as long as an opponent is poisoned. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P026b** — for `poison` the engine would bring:
**Dune Mover** {2} — Artifact Creature — Phyrexian Golem 2/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P026c** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P026d** — for `discard` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P026e** — for `proliferate` the engine would bring:
**Urban Daggertooth** {2}{G}{G} — Creature — Dinosaur 4/3
> Vigilance
> Enrage — Whenever this creature is dealt damage, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P026f** — for `proliferate` the engine would bring:
**Tam, the Possibility** {1}{G}{U} — Legendary Creature — Gorgon Wizard 2/4
> Planeswalker spells you cast cost {1} less to cast.
> {W}{U}{B}{R}{G}, {T}: Proliferate X times, where X is the number of planeswalker types among planeswalkers you control. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C027
**Improvised Club** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Improvised Club deals 4 damage to any target.

The engine says it looks for: `tokens`, `death-trigger`, `has:card+treasure|food|clues`, `death-payoff`, `artifact-tokens`

**P027a** — for `artifact-tokens` the engine would bring:
**The Brothers' War** {3}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create two tapped Powerstone tokens.
> II — Choose two target players. Until your next turn, each creature they control attacks the other chosen player each combat if able.
> III — This Saga deals X damage to any target and X damage to any other target, where X is the number of artifacts you control.

**P027b** — for `artifact-tokens` the engine would bring:
**Redrock Sentinel** {3} — Artifact Creature — Golem 2/4
> Defender
> {2}, {T}, Sacrifice a land: Draw a card and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P027c** — for `death-payoff` the engine would bring:
**Blood Aspirant** {1}{R} — Creature — Satyr Berserker 1/1
> Whenever you sacrifice a permanent, put a +1/+1 counter on this creature.
> {1}{R}, {T}, Sacrifice a creature or enchantment: This creature deals 1 damage to target creature. That creature can't block this turn.

**P027d** — for `death-payoff` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P027e** — for `has:card+treasure|food|clues` the engine would bring:
**Starfleet Security** {R} — Creature — Human Officer 1/1
> Haste
> When this creature dies during your turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P027f** — for `has:card+treasure|food|clues` the engine would bring:
**Swarming of Moria** {2}{R} — Sorcery
> Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Amass Orcs 2. (Put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

---

### C028
**Murasa Rootgrazer** {G}{W} — Creature — Beast 2/3
> Vigilance
> {T}: You may put a basic land card from your hand onto the battlefield.
> {T}: Return target basic land you control to its owner's hand.

The engine says it looks for: nothing

---

### C029
**Keeper of Secrets** {5}{R} — Creature — Demon 6/4
> First strike, haste
> Symphony of Pain — Whenever you cast a spell from anywhere other than your hand, this creature deals damage equal to that spell's mana value to target opponent.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`, `cast-from-graveyard`

**P029a** — for `cast-from-graveyard` the engine would bring:
**Direct Current** {1}{R}{R} — Sorcery
> Direct Current deals 2 damage to any target.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P029b** — for `cast-from-graveyard` the engine would bring:
**Sacred Fire** {R}{W} — Instant
> Sacred Fire deals 2 damage to any target and you gain 2 life.
> Flashback {4}{R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P029c** — for `graveyard-ability` the engine would bring:
**Decaying Time Loop** {3}{R} — Instant
> Discard all the cards in your hand, then draw that many cards.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P029d** — for `graveyard-ability` the engine would bring:
**Buried Treasure** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {5}, Exile this card from your graveyard: Discover 5. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

**P029e** — for `cast-from-exile` the engine would bring:
**Magmatic Channeler** {1}{R} — Creature — Human Wizard 1/3
> As long as there are four or more instant and/or sorcery cards in your graveyard, this creature gets +3/+1.
> {T}, Discard a card: Exile the top two cards of your library, then choose one of them. You may play that card this turn.

**P029f** — for `cast-from-exile` the engine would bring:
**Stromkirk Occultist** {2}{R} — Creature — Vampire Horror 3/2
> Trample
> Whenever this creature deals combat damage to a player, exile the top card of your library. Until end of turn, you may play that card.
> Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

---

### C030
**Ondu Knotmaster // Throw a Line** {2}{W}{B} // {W}{B} — Creature — Kor Rogue // Sorcery — Adventure 2/2
> Lifelink
> Whenever another modified creature you control dies, put two +1/+1 counters on this creature. // Distribute two +1/+1 counters among one or two target creatures. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `counters`, `has:card+counter-giver|equipment|auras`, `sac-outlet`

**P030a** — for `counters` the engine would bring:
**Guul Draz Mucklord** {2}{B} — Creature — Crocodile 2/3
> When this creature dies, put a +1/+1 counter on target creature you control.

**P030b** — for `counters` the engine would bring:
**Arcbound Slith** {2} — Artifact Creature — Slith 0/0
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P030c** — for `sac-outlet` the engine would bring:
**Lord Skitter's Butcher** {2}{B} — Creature — Rat Peasant 2/3
> When this creature enters, choose one —
> • Create a 1/1 black Rat creature token with "This token can't block."
> • You may sacrifice another creature. If you do, scry 2, then draw a card.
> • Creatures you control gain menace until end of turn.

**P030d** — for `sac-outlet` the engine would bring:
**Minister of Pain** {2}{B} — Creature — Human Shaman 2/3
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, creatures your opponents control get -1/-1 until end of turn.

**P030e** — for `has:card+counter-giver|equipment|auras` the engine would bring:
**Guiding Hydra** {X}{W} — Creature — Hydra Horror 1/0
> This creature enters with X +1/+1 counters on it.
> At the beginning of combat on your turn, you may remove a +1/+1 counter from this creature. If you do, put a +1/+1 counter on each other creature you control.

**P030f** — for `has:card+counter-giver|equipment|auras` the engine would bring:
**Steadfast Sentry** {2}{W} — Creature — Human Soldier 3/2
> Vigilance (Attacking doesn't cause this creature to tap.)
> When this creature dies, put a +1/+1 counter on target creature you control.

---

### C031
**Undercover Operative** {2}{U}{U} — Creature — Shapeshifter Rogue 0/0
> You may have this creature enter as a copy of any creature on the battlefield, except it enters with a shield counter on it if you control that creature. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)

The engine says it looks for: `etb`

**P031a** — for `etb` the engine would bring:
**Armored Skaab** {2}{U} — Creature — Zombie Warrior 1/4
> When this creature enters, mill four cards.

**P031b** — for `etb` the engine would bring:
**Duggan, Private Detective** {2}{G}{U} — Legendary Creature — Human Detective */*
> Duggan's power and toughness are each equal to the number of cards in your hand.
> Whenever Duggan enters or attacks, investigate.
> The Most Important Punch in History — {1}{G}, {T}: Duggan deals damage equal to twice its power to another target creature. Activate only once.

---

### C032
**Patrolling Peacemaker** {2}{W} — Artifact Creature — Robot Soldier 0/0
> This creature enters with two +1/+1 counters on it.
> Whenever an opponent commits a crime, proliferate. (They commit a crime if they target an opponent, anything an opponent controls, and/or cards in an opponent's graveyard. To proliferate, you choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`

**P032a** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Relic Amulet** {2} — Artifact
> Whenever you cast an instant, sorcery, or Wizard spell, put a charge counter on this artifact.
> {2}, {T}, Remove all charge counters from this artifact: It deals that much damage to target creature.

**P032b** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**White Sun's Twilight** {X}{W}{W} — Sorcery
> You gain X life. Create X 1/1 colorless Phyrexian Mite artifact creature tokens with toxic 1 and "This token can't block." If X is 5 or more, destroy all other creatures. (Players dealt combat damage by a creature with toxic 1 also get a poison counter.)

**P032c** — for `counters` the engine would bring:
**Render Speechless** {2}{W}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
> Put two +1/+1 counters on up to one target creature.

**P032d** — for `counters` the engine would bring:
**Lathiel, the Bounteous Dawn** {2}{G}{W} — Legendary Creature — Unicorn 2/2
> Lifelink
> At the beginning of each end step, if you gained life this turn, distribute up to that many +1/+1 counters among any number of other target creatures.

---

### C033
**Chandra, the Firebrand** {3}{R} — Legendary Planeswalker — Chandra
> +1: Chandra deals 1 damage to any target.
> −2: When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
> −6: Chandra deals 6 damage to each of up to six targets.

The engine says it looks for: `spells`

**P033a** — for `spells` the engine would bring:
**Sear** {1}{R} — Instant
> Sear deals 4 damage to target creature or planeswalker.

**P033b** — for `spells` the engine would bring:
**Scorching Missile** {3}{R} — Sorcery
> Scorching Missile deals 4 damage to target player or planeswalker.
> Flashback {9}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C034
**Hystrodon** {4}{G} — Creature — Beast 3/4
> Trample
> Whenever this creature deals combat damage to a player, you may draw a card.
> Morph {1}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

The engine says it looks for: `evasion-granting`

**P034a** — for `evasion-granting` the engine would bring:
**Psychic Paper** {2} — Artifact — Equipment
> As this Equipment becomes attached to a creature, choose a creature card name and a creature type.
> Equipped creature has ward {1}, it can't be blocked, and its name and creature type are the last chosen name and creature type.
> Equip {2}

**P034b** — for `evasion-granting` the engine would bring:
**Medic's Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying and "Whenever this creature attacks, you gain 1 life."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C035
**The Third Doctor** {2}{G}{U} — Legendary Creature — Time Lord Doctor 2/2
> Trample
> The Third Doctor gets +1/+1 for each noncreature token you control.
> When The Third Doctor enters, create your choice of a Clue token, a Food token, or a Treasure token.

The engine says it looks for: `artifacts`, `tokens`, `food`

**P035a** — for `artifacts` the engine would bring:
**Tippy-Toe, Terrific Partner** {3}{G} — Legendary Creature — Squirrel Hero 2/4
> If you would create one or more tokens, instead create those tokens plus an additional Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> At the beginning of your end step, if you gained life this turn, draw a card.

**P035b** — for `artifacts` the engine would bring:
**Mage Tower Referee** {2} — Artifact Creature — Construct 2/1
> Whenever you cast a multicolored spell, put a +1/+1 counter on this creature.

**P035c** — for `tokens` the engine would bring:
**Soul Separator** {3} — Artifact
> {5}, {T}, Sacrifice this artifact: Exile target creature card from your graveyard. Create a token that's a copy of that card, except it's 1/1, it's a Spirit in addition to its other types, and it has flying. Create a black Zombie creature token with power equal to that card's power and toughness equal to that card's toughness.

**P035d** — for `tokens` the engine would bring:
**Garruk, Cursed Huntsman** {4}{B}{G} — Legendary Planeswalker — Garruk
> 0: Create two 2/2 black and green Wolf creature tokens with "When this token dies, put a loyalty counter on each Garruk you control."
> −3: Destroy target creature. Draw a card.
> −6: You get an emblem with "Creatures you control get +3/+3 and have trample."

**P035e** — for `food` the engine would bring:
**Return from the Wilds** {2}{G} — Sorcery
> Choose two —
> • Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> • Create a 1/1 white Human creature token.
> • Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P035f** — for `food` the engine would bring:
**Treebeard, Gracious Host** {2}{G}{W} — Legendary Creature — Treefolk 0/5
> Trample, ward {2}
> When Treebeard enters, create two Food tokens.
> Whenever you gain life, put that many +1/+1 counters on target Halfling or Treefolk.

---

### C036
**Price of Fame** {3}{B} — Instant
> This spell costs {2} less to cast if it targets a legendary creature.
> Destroy target creature.
> Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

The engine says it looks for: `graveyard-ability`

**P036a** — for `graveyard-ability` the engine would bring:
**Venom, Evil Unleashed** {4}{B} — Legendary Creature — Symbiote Villain 4/5
> Deathtouch
> {2}{B}, Exile this card from your graveyard: Put two +1/+1 counters on target creature. It gains deathtouch until end of turn. Activate only as a sorcery.

**P036b** — for `graveyard-ability` the engine would bring:
**Adorned Crocodile** {4}{B} — Creature — Crocodile 5/3
> When this creature dies, create a 2/2 black Zombie Druid creature token.
> Renew — {B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

---

### C037
**Ghostform** {1}{U} — Sorcery
> Up to two target creatures can't be blocked this turn.

The engine says it looks for: `saboteur`

**P037a** — for `saboteur` the engine would bring:
**Memory Vampire** {4}{U}{B} — Creature — Vampire Detective 4/4
> Flying
> Whenever this creature deals combat damage to a player, any number of target players each mill that many cards. Then you may collect evidence 9. When you do, you may cast target nonland card from defending player's graveyard without paying its mana cost.

**P037b** — for `saboteur` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C038
**Fire Nation Attacks** {4}{R} — Instant
> Create two 2/2 red Soldier creature tokens with firebending 1. (Whenever a creature with firebending 1 attacks, add {R}. This mana lasts until end of combat.)
> Flashback {8}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`, `has:instant|flash|repeatable-ability`

**P038a** — for `has:instant|flash|repeatable-ability` the engine would bring:
**Seething Song** {2}{R} — Instant
> Add {R}{R}{R}{R}{R}.

**P038b** — for `has:instant|flash|repeatable-ability` the engine would bring:
**Zealot of the God-Pharaoh** {3}{R} — Creature — Minotaur Archer 4/3
> {4}{R}: This creature deals 2 damage to target opponent or planeswalker.

**P038c** — for `mill` the engine would bring:
**Corpse Appraiser** {U}{B}{R} — Creature — Vampire Rogue 3/3
> When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

**P038d** — for `mill` the engine would bring:
**Wondrous Crucible** {7} — Artifact
> Permanents you control have ward {2}.
> At the beginning of your end step, mill two cards, then exile a nonland card at random from your graveyard. Copy it. You may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

**P038e** — for `discard` the engine would bring:
**Kris Mage** {R} — Creature — Human Spellshaper 1/1
> {R}, {T}, Discard a card: This creature deals 1 damage to any target.

**P038f** — for `discard` the engine would bring:
**Bomat Courier** {1} — Artifact Creature — Construct 1/1
> Haste
> Whenever this creature attacks, exile the top card of your library face down. (You can't look at it.)
> {R}, Discard your hand, Sacrifice this creature: Put all cards exiled with this creature into their owners' hands.

---

### C039
**The Trickster-God's Heist** {2}{U}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You may exchange control of two target creatures.
> II — You may exchange control of two target nonbasic, noncreature permanents that share a card type.
> III — Target player loses 3 life and you gain 3 life.

The engine says it looks for: `tokens`

**P039a** — for `tokens` the engine would bring:
**Kasmina, Enigmatic Mentor** {3}{U} — Legendary Planeswalker — Kasmina
> Spells your opponents cast that target a creature or planeswalker you control cost {2} more to cast.
> −2: Create a 2/2 blue Wizard creature token. Draw a card, then discard a card.

**P039b** — for `tokens` the engine would bring:
**Pink Horror** {3}{U}{R} — Creature — Demon Horror 4/4
> Coruscating Flames — Whenever you cast an instant or sorcery spell, this creature deals 2 damage to any target.
> Split — When this creature dies, create two 2/2 blue and red Demon Horror creature tokens named Blue Horror with "Whenever you cast an instant or sorcery spell, this token deals 1 damage to any target."

---

### C040
**Eternal of Harsh Truths** {2}{U} — Creature — Zombie Cleric 1/3
> Afflict 2 (Whenever this creature becomes blocked, defending player loses 2 life.)
> Whenever this creature attacks and isn't blocked, draw a card.

The engine says it looks for: `evasion-granting`

**P040a** — for `evasion-granting` the engine would bring:
**Launch** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying.
> When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

**P040b** — for `evasion-granting` the engine would bring:
**Nephalia Moondrakes** {5}{U}{U} — Creature — Drake 5/5
> Flying
> When this creature enters, target creature gains flying until end of turn.
> {4}{U}{U}, Exile this card from your graveyard: Creatures you control gain flying until end of turn.

---

### C041
**Deathreap Ritual** {2}{B}{G} — Enchantment
> Morbid — At the beginning of each end step, if a creature died this turn, you may draw a card.

The engine says it looks for: `sac-outlet`, `kill`

**P041a** — for `kill` the engine would bring:
**Hela's Arcanum** {3}{B}{B} — Instant — Arcane
> Choose up to five {P} worth of modes. You may choose the same mode more than once.
> {P} — Target creature gets +1/+0 and gains deathtouch until end of turn.
> {P}{P} — Until end of turn, target creature gains "When this creature dies, return it to the battlefield tapped under its owner's control."
> {P}{P}{P} — Destroy each non-Zombie creature with power 3 or less.

**P041b** — for `kill` the engine would bring:
**Skulduggery** {B} — Instant
> Until end of turn, target creature you control gets +1/+1 and target creature an opponent controls gets -1/-1.

**P041c** — for `sac-outlet` the engine would bring:
**Dockside Chef** {B} — Enchantment Creature — Human Citizen 1/2
> {1}{B}, Sacrifice an artifact or creature: Draw a card.

**P041d** — for `sac-outlet` the engine would bring:
**Harvester Troll** {3}{G} — Creature — Troll 2/3
> When this creature enters, you may sacrifice a creature or land. If you do, put two +1/+1 counters on this creature.

---

### C042
**Trostani Discordant** {3}{G}{W} — Legendary Creature — Dryad 1/4
> Other creatures you control get +1/+1.
> When Trostani enters, create two 1/1 white Soldier creature tokens with lifelink.
> At the beginning of your end step, each player gains control of all creatures they own.

The engine says it looks for: `tokens`

**P042a** — for `tokens` the engine would bring:
**Retrofitter Foundry** {1} — Artifact
> {3}: Untap this artifact.
> {2}, {T}: Create a 1/1 colorless Servo artifact creature token.
> {1}, {T}, Sacrifice a Servo: Create a 1/1 colorless Thopter artifact creature token with flying.
> {T}, Sacrifice a Thopter: Create a 4/4 colorless Construct artifact creature token.

**P042b** — for `tokens` the engine would bring:
**Last Stand** {W}{U}{B}{R}{G} — Sorcery
> Target opponent loses 2 life for each Swamp you control. Last Stand deals damage to target creature equal to the number of Mountains you control. Create a 1/1 green Saproling creature token for each Forest you control. You gain 2 life for each Plains you control. Draw a card for each Island you control, then discard that many cards.

---

### C043
**Recover** {2}{B} — Sorcery
> Return target creature card from your graveyard to your hand.
> Draw a card.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P043a** — for `graveyard` the engine would bring:
**Broodheart Engine** {B}{G} — Artifact
> At the beginning of your upkeep, surveil 1.
> {2}{B}{G}, {T}, Sacrifice this artifact: Return target creature or Vehicle card from your graveyard to the battlefield. Activate only as a sorcery.

**P043b** — for `graveyard` the engine would bring:
**Stir the Sands** {4}{B}{B} — Sorcery
> Create three 2/2 black Zombie creature tokens.
> Cycling {3}{B} ({3}{B}, Discard this card: Draw a card.)
> When you cycle this card, create a 2/2 black Zombie creature token.

**P043c** — for `discard` the engine would bring:
**Liliana, Waker of the Dead** {2}{B}{B} — Legendary Planeswalker — Liliana
> +1: Each player discards a card. Each opponent who can't loses 3 life.
> −3: Target creature gets -X/-X until end of turn, where X is the number of cards in your graveyard.
> −7: You get an emblem with "At the beginning of combat on your turn, put target creature card from a graveyard onto the battlefield under your control. It gains haste."

**P043d** — for `discard` the engine would bring:
**Obsessive Stitcher** {1}{U}{B} — Creature — Human Wizard 0/3
> {T}: Draw a card, then discard a card.
> {2}{U}{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

**P043e** — for `mill` the engine would bring:
**Ceti Eel** {3}{B} — Creature — Worm 2/2
> When this creature enters, mill two cards, then put a +1/+1 counter on this creature for each artifact and/or creature card in your graveyard. (To mill two cards, put the top two cards of your library into your graveyard.)

**P043f** — for `mill` the engine would bring:
**Carrion Grub** {3}{B} — Creature — Insect 0/5
> This creature gets +X/+0, where X is the greatest power among creature cards in your graveyard.
> When this creature enters, mill four cards. (Put the top four cards of your library into your graveyard.)

---

### C044
**Ruthless Winnower** {3}{B}{B} — Creature — Elf Rogue 4/4
> At the beginning of each player's upkeep, that player sacrifices a non-Elf creature of their choice.

The engine says it looks for: `tribe-elf`

**P044a** — for `tribe-elf` the engine would bring:
**Stoic Grove-Guide** {4}{B/G} — Creature — Elf Druid 5/4
> {1}{B/G}, Exile this card from your graveyard: Create a 2/2 black and green Elf creature token. Activate only as a sorcery.

**P044b** — for `tribe-elf` the engine would bring:
**Three Tree Mascot** {2} — Artifact Creature — Shapeshifter 2/1
> Changeling (This card is every creature type.)
> {1}: Add one mana of any color. Activate only once each turn.

---

### C045
**Altar of the Wretched // Wretched Bonemass** {2}{B} — Artifact // Creature — Skeleton Horror
> When this artifact enters, you may sacrifice a nontoken creature. If you do, draw X cards, then mill X cards, where X is that creature's power.
> Craft with one or more creatures {2}{B}{B}
> {2}{B}: Return this card from your graveyard to your hand. // Wretched Bonemass's power and toughness are each equal to the total power of the exiled cards used to craft it.
> This creature has flying as long as an exiled card used to craft it has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, protection, reach, trample, and vigilance.

The engine says it looks for: `discard`, `mill`, `graveyard-ability`, `death-payoff`

**P045a** — for `discard` the engine would bring:
**Hazoret's Monument** {3} — Legendary Artifact
> Red creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, you may discard a card. If you do, draw a card.

**P045b** — for `discard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

**P045c** — for `death-payoff` the engine would bring:
**Moldervine Reclamation** {3}{B}{G} — Enchantment
> Whenever a creature you control dies, you gain 1 life and draw a card.

**P045d** — for `death-payoff` the engine would bring:
**Voracious Vermin** {2}{B} — Creature — Rat 2/1
> When this creature enters, create a 1/1 black Rat creature token with "This token can't block."
> Whenever another creature you control dies, put a +1/+1 counter on this creature.

**P045e** — for `mill` the engine would bring:
**Deathcap Marionette** {1}{B} — Creature — Fungus 1/1
> Deathtouch
> When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P045f** — for `mill` the engine would bring:
**Ripples of Undeath** {1}{B} — Enchantment
> At the beginning of your first main phase, mill three cards. Then you may pay {1} and 3 life. If you do, put a card from among those cards into your hand.

---

### C046
**Nita, Forum Conciliator** {1}{W}{B} — Legendary Creature — Human Advisor 2/3
> Whenever you cast a spell you don't own, put a +1/+1 counter on each creature you control.
> {2}, Sacrifice another creature: Exile target instant or sorcery card from an opponent's graveyard. You may cast it this turn, and mana of any type can be spent to cast that spell. If that spell would be put into a graveyard, exile it instead. Activate only as a sorcery.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P046a** — for `death-payoff` the engine would bring:
**Ghoulish Procession** {1}{B} — Enchantment
> Whenever one or more nontoken creatures die, create a 2/2 black Zombie creature token with decayed. This ability triggers only once each turn. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

**P046b** — for `death-payoff` the engine would bring:
**Zhao, Ruthless Admiral** {2}{B/R}{B/R} — Legendary Creature — Human Soldier 3/4
> Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
> Whenever you sacrifice another permanent, creatures you control get +1/+0 until end of turn.

**P046c** — for `sacrifice-fodder` the engine would bring:
**Stoic Grove-Guide** {4}{B/G} — Creature — Elf Druid 5/4
> {1}{B/G}, Exile this card from your graveyard: Create a 2/2 black and green Elf creature token. Activate only as a sorcery.

**P046d** — for `sacrifice-fodder` the engine would bring:
**Back on Track** {4}{B} — Sorcery
> Return target creature or Vehicle card from your graveyard to the battlefield. Create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater."

**P046e** — for `death-trigger` the engine would bring:
**Martyr for the Cause** {1}{W} — Creature — Human Soldier 2/2
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P046f** — for `death-trigger` the engine would bring:
**Kami of Lunacy** {4}{B}{B} — Creature — Spirit 4/1
> Flying
> Soulshift 5 (When this creature dies, you may return target Spirit card with mana value 5 or less from your graveyard to your hand.)

---

### C047
**Vampire Warlord** {4}{B} — Creature — Vampire Warrior 4/2
> Sacrifice another creature: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P047a** — for `death-payoff` the engine would bring:
**Carmen, Cruel Skymarcher** {3}{W}{B} — Legendary Creature — Vampire Soldier 2/2
> Flying
> Whenever a player sacrifices a permanent, put a +1/+1 counter on Carmen and you gain 1 life.
> Whenever Carmen attacks, return up to one target permanent card with mana value less than or equal to Carmen's power from your graveyard to the battlefield.

**P047b** — for `death-payoff` the engine would bring:
**Tresserhorn's Lord, Returned** {2}{U}{B}{R} — Legendary Creature — Zombie Noble 10/4
> Trample, indestructible
> When Tresserhorn's Lord enters, sacrifice him unless you sacrifice three creatures, pay 3 life, and have target opponent draw three cards.
> Whenever you sacrifice a creature, draw a card.

**P047c** — for `death-trigger` the engine would bring:
**Callous Inspector** {B} — Creature — Human Soldier 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature dies, it deals 1 damage to you. Create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P047d** — for `death-trigger` the engine would bring:
**Screeching Buzzard** {3}{B} — Creature — Bird 2/2
> Flying
> When this creature dies, each opponent discards a card.

**P047e** — for `sacrifice-fodder` the engine would bring:
**Sickleslicer** {3} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +2/+2.
> Equip {4}

**P047f** — for `sacrifice-fodder` the engine would bring:
**Spawnbed Protector** {7} — Creature — Eldrazi 6/8
> At the beginning of your end step, return up to one target Eldrazi creature card from your graveyard to your hand. Create two 1/1 colorless Eldrazi Scion creature tokens with "Sacrifice this token: Add {C}."

---

### C048
**Shoal Kraken** {4}{U} — Creature — Kraken 3/5
> Constellation — Whenever an enchantment you control enters, you may draw a card. If you do, discard a card.

The engine says it looks for: `enchantments`

**P048a** — for `enchantments` the engine would bring:
**Zephid's Embrace** {2}{U}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying and shroud. (It can't be the target of spells or abilities.)

**P048b** — for `enchantments` the engine would bring:
**Cradle of Safety** {1}{U} — Enchantment — Aura
> Flash
> Enchant creature you control
> When this Aura enters, enchanted creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)
> Enchanted creature gets +1/+1.

---

### C049
**Kessig Naturalist // Lord of the Ulvenwald** {R}{G} — Creature — Human Werewolf // Creature — Werewolf 2/2
> Whenever this creature attacks, add {R} or {G}. Until end of turn, you don't lose this mana as steps and phases end.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Other Wolves and Werewolves you control get +1/+1.
> Whenever this creature attacks, add {R} or {G}. Until end of turn, you don't lose this mana as steps and phases end.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `tribe-wolf|werewolf`, `day-night`, `flash`

**P049a** — for `tribe-wolf|werewolf` the engine would bring:
**Gangly Stompling** {2}{R/G} — Creature — Shapeshifter 4/2
> Changeling (This card is every creature type.)
> Trample

**P049b** — for `tribe-wolf|werewolf` the engine would bring:
**Arlinn's Wolf** {2}{G} — Creature — Wolf 3/2
> This creature can't be blocked by creatures with power 2 or less.

**P049c** — for `flash` the engine would bring:
**Dragon's Fire** {1}{R} — Instant
> As an additional cost to cast this spell, you may reveal a Dragon card from your hand or choose a Dragon you control.
> Dragon's Fire deals 3 damage to target creature or planeswalker. If you revealed a Dragon card or chose a Dragon as you cast this spell, Dragon's Fire deals damage equal to the power of that card or creature instead.

**P049d** — for `flash` the engine would bring:
**Prey's Vengeance** {G} — Instant
> Target creature gets +2/+2 until end of turn.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P049e** — for `day-night` the engine would bring:
**Fangblade Brigand // Fangblade Eviscerator** {3}{R} — Creature — Human Werewolf // Creature — Werewolf 3/4
> {1}{R}: This creature gets +1/+0 and gains first strike until end of turn.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {1}{R}: This creature gets +1/+0 and gains first strike until end of turn.
> {4}{R}: Creatures you control get +2/+0 until end of turn.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P049f** — for `day-night` the engine would bring:
**Into the Night** {3}{R} — Sorcery
> It becomes night. Discard any number of cards, then draw that many cards plus one.

---

### C050
**Resplendent Mentor** {4}{W} — Creature — Kithkin Cleric 2/2
> White creatures you control have "{T}: You gain 1 life."

The engine says it looks for: `lifegain`, `has:creature+white`

**P050a** — for `has:creature+white` the engine would bring:
**Momo, Rambunctious Rascal** {2}{W} — Legendary Creature — Lemur Bat Ally 1/1
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> When Momo enters, he deals 4 damage to target tapped creature an opponent controls.

**P050b** — for `has:creature+white` the engine would bring:
**Esquire of the King** {W} — Creature — Human Soldier 1/1
> {4}{W}, {T}: Creatures you control get +1/+1 until end of turn. This ability costs {2} less to activate if you control a legendary creature.

**P050c** — for `lifegain` the engine would bring:
**Cleric Class** {W} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> If you would gain life, you gain that much life plus 1 instead.
> {3}{W}: Level 2
> Whenever you gain life, put a +1/+1 counter on target creature you control.
> {4}{W}: Level 3
> When this Class becomes level 3, return target creature card from your graveyard to the battlefield. You gain life equal to that creature's toughness.

**P050d** — for `lifegain` the engine would bring:
**Bilbo, Birthday Celebrant** {W}{B}{G} — Legendary Creature — Halfling Rogue 2/3
> If you would gain life, you gain that much life plus 1 instead.
> {2}{W}{B}{G}, {T}, Exile Bilbo: Search your library for any number of creature cards, put them onto the battlefield, then shuffle. Activate only if you have 111 or more life.

---

### C051
**Sidequest: Hunt the Mark // Yiazmat, Ultimate Mark** {3}{B}{B} — Enchantment // Legendary Creature — Dragon
> When this enchantment enters, destroy up to one target creature.
> At the beginning of your end step, if a creature died under an opponent's control this turn, create a Treasure token. Then if you control three or more Treasures, transform this enchantment. // {1}{B}, Sacrifice another creature or artifact: Yiazmat gains indestructible until end of turn. Tap it.

The engine says it looks for: `treasure`, `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`, `artifact-tokens`

**P051a** — for `treasure` the engine would bring:
**Gold Pan** {2} — Artifact — Equipment
> When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P051b** — for `treasure` the engine would bring:
**Gilded Pinions** {2} — Artifact — Equipment
> When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equipped creature has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P051c** — for `death-payoff` the engine would bring:
**Voracious Vermin** {2}{B} — Creature — Rat 2/1
> When this creature enters, create a 1/1 black Rat creature token with "This token can't block."
> Whenever another creature you control dies, put a +1/+1 counter on this creature.

**P051d** — for `death-payoff` the engine would bring:
**Fumulus, the Infestation** {3}{B} — Legendary Creature — Vampire Insect 2/2
> Flying, deathtouch
> Whenever a player sacrifices a nontoken creature, create a 1/1 black Insect creature token with flying.
> Whenever an Insect, Leech, Slug, or Worm you control attacks, defending player loses 1 life and you gain 1 life.

**P051e** — for `artifact-tokens` the engine would bring:
**Giant's Skewer** {1}{B} — Artifact — Equipment
> Equipped creature gets +2/+1.
> Whenever equipped creature deals combat damage to a creature, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P051f** — for `artifact-tokens` the engine would bring:
**Wickersmith's Tools** {3} — Artifact
> Whenever one or more -1/-1 counters are put on a creature, put a charge counter on this artifact.
> {T}: Add one mana of any color.
> {5}, {T}, Sacrifice this artifact: Create X tapped 2/2 colorless Scarecrow artifact creature tokens, where X is the number of charge counters on this artifact.

---

### C052
**Gleam of Battle** {4}{R}{W} — Enchantment
> Whenever a creature you control attacks, put a +1/+1 counter on it.

The engine says it looks for: `attackers`

**P052a** — for `attackers` the engine would bring:
**Sunspear Shikari** {1}{W} — Creature — Cat Soldier 2/2
> As long as this creature is equipped, it has first strike and lifelink. (It deals combat damage before creatures without first strike. Damage dealt by it also causes you to gain that much life.)

**P052b** — for `attackers` the engine would bring:
**Kolodin, Triumph Caster** {R}{W} — Legendary Creature — Human Pilot 2/3
> Mounts and Vehicles you control have haste.
> Whenever a Mount you control enters, it becomes saddled until end of turn.
> Whenever a Vehicle you control enters, it becomes an artifact creature until end of turn.

---

### C053
**Yuan-Ti Fang-Blade** {2}{B} — Creature — Snake Rogue 2/2
> Deathtouch
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `evasion-granting`, `venture`

**P053a** — for `venture` the engine would bring:
**Fates' Reversal** {1}{B} — Sorcery
> Return up to one target creature card from your graveyard to your hand. Venture into the dungeon. (Enter the first room or advance to the next room.)

**P053b** — for `venture` the engine would bring:
**Barrowin of Clan Undurr** {2}{W}{B} — Legendary Creature — Dwarf Cleric 3/3
> When Barrowin enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Whenever Barrowin attacks, return up to one creature card with mana value 3 or less from your graveyard to the battlefield if you've completed a dungeon.

**P053c** — for `evasion-granting` the engine would bring:
**Grixis Battlemage** {2}{B} — Creature — Human Wizard 2/2
> {U}, {T}: Draw a card, then discard a card.
> {R}, {T}: Target creature can't block this turn.

**P053d** — for `evasion-granting` the engine would bring:
**Agility Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {3}, {T}: Up to X target creatures you control each gain haste until end of turn and can't be blocked this turn except by creatures with haste, where X is the number of Bobbleheads you control as you activate this ability.

---

### C054
**Lingering Tormentor** {3}{B} — Creature — Spirit 2/2
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

The engine says it looks for: `sac-outlet`, `counter-giver`

**P054a** — for `counter-giver` the engine would bring:
**Vat Emergence** {4}{B} — Sorcery
> Put target creature card from a graveyard onto the battlefield under your control. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P054b** — for `counter-giver` the engine would bring:
**Render Speechless** {2}{W}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
> Put two +1/+1 counters on up to one target creature.

**P054c** — for `sac-outlet` the engine would bring:
**Unburied Earthcarver** {1}{B} — Creature — Human Warrior 2/2
> {2}, Sacrifice another creature: Put a +1/+1 counter on this creature.

**P054d** — for `sac-outlet` the engine would bring:
**Dai Li Censor** {1}{B} — Creature — Human Soldier Advisor 2/1
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

---

### C055
**Lullmage's Familiar** {1}{G}{U} — Creature — Beast 2/4
> {T}: Add {G} or {U}.
> Whenever you cast a kicked spell, you gain 2 life.

The engine says it looks for: `kicker`

**P055a** — for `kicker` the engine would bring:
**Blink of an Eye** {1}{U} — Instant
> Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
> Return target nonland permanent to its owner's hand. If this spell was kicked, draw a card.

**P055b** — for `kicker` the engine would bring:
**Ana Battlemage** {2}{G} — Creature — Human Wizard 2/2
> Kicker {2}{U} and/or {1}{B} (You may pay an additional {2}{U} and/or {1}{B} as you cast this spell.)
> When this creature enters, if it was kicked with its {2}{U} kicker, target player discards three cards.
> When this creature enters, if it was kicked with its {1}{B} kicker, tap target untapped creature and that creature deals damage equal to its power to its controller.

---

### C056
**Setzer, Wandering Gambler** {1}{B}{R} — Legendary Creature — Human Rogue Pilot 2/2
> When Setzer enters, create The Blackjack, a legendary 3/3 colorless Vehicle artifact token with flying and crew 2.
> Whenever a Vehicle you control deals combat damage to a player, flip a coin.
> Whenever you win a coin flip, create two tapped Treasure tokens.

The engine says it looks for: `vehicles`, `coin-flip`

**P056a** — for `coin-flip` the engine would bring:
**Okaun, Eye of Chaos** {4}{R} — Legendary Creature — Cyclops Berserker 3/3
> Partner with Zndrsplt, Eye of Wisdom (When this creature enters, target player may put Zndrsplt into their hand from their library, then shuffle.)
> At the beginning of combat on your turn, flip a coin until you lose a flip.
> Whenever a player wins a coin flip, double Okaun's power and toughness until end of turn.

**P056b** — for `coin-flip` the engine would bring:
**Molten Birth** {1}{R}{R} — Sorcery
> Create two 1/1 red Elemental creature tokens, then flip a coin. If you win the flip, return Molten Birth to its owner's hand.

**P056c** — for `vehicles` the engine would bring:
**Ovalchase Dragster** {4} — Artifact — Vehicle 6/1
> Trample, haste
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P056d** — for `vehicles` the engine would bring:
**Captain America's Motorcycle** {1}{R} — Artifact — Vehicle 3/1
> Flash
> When this Vehicle enters, target creature or Vehicle gets +2/+0 until end of turn.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C057
**Topography Tracker** {2}{G} — Creature — Merfolk Scout 2/2
> When this creature enters, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")
> If a creature you control would explore, instead it explores, then it explores again.

The engine says it looks for: `explore`

**P057a** — for `explore` the engine would bring:
**Deepfathom Echo** {2}{G}{U} — Creature — Merfolk Spirit 4/4
> At the beginning of combat on your turn, this creature explores. Then you may have it become a copy of another creature you control until end of turn. (To have this creature explore, reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P057b** — for `explore` the engine would bring:
**Nicanzil, Current Conductor** {G}{U} — Legendary Creature — Merfolk Scout 2/3
> Whenever a creature you control explores a land card, you may put a land card from your hand onto the battlefield tapped.
> Whenever a creature you control explores a nonland card, put a +1/+1 counter on Nicanzil.

---

### C058
**Giott, King of the Dwarves** {R}{W} — Legendary Creature — Dwarf Noble 1/1
> Double strike
> Whenever Giott or another Dwarf you control enters and whenever an Equipment you control enters, you may discard a card. If you do, draw a card.

The engine says it looks for: `equipment`, `tribe-dwarf`, `graveyard-ability`, `buff`

**P058a** — for `tribe-dwarf` the engine would bring:
**Gloom Stalker** {2}{W} — Creature — Dwarf Ranger 2/3
> As long as you've completed a dungeon, this creature has double strike.

**P058b** — for `tribe-dwarf` the engine would bring:
**Goldmaw Champion** {2}{W} — Creature — Dwarf Warrior 2/3
> Boast — {1}{W}: Tap target creature. (Activate only if this creature attacked this turn and only once each turn.)

**P058c** — for `buff` the engine would bring:
**Kor Halberd** {W} — Artifact — Equipment
> Equipped creature gets +1/+1 and has vigilance.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P058d** — for `buff` the engine would bring:
**Goblin Surprise** {2}{R} — Instant
> Choose one —
> • Creatures you control get +2/+0 until end of turn.
> • Create two 1/1 red Goblin creature tokens.

**P058e** — for `equipment` the engine would bring:
**Shield of the Righteous** {W}{U} — Artifact — Equipment
> Equipped creature gets +0/+2 and has vigilance.
> Whenever equipped creature blocks a creature, that creature doesn't untap during its controller's next untap step.
> Equip {2}

**P058f** — for `equipment` the engine would bring:
**Spy Kit** {2} — Artifact — Equipment
> Equipped creature gets +1/+1 and has all names of nonlegendary creature cards in addition to its name.
> Equip {2}

---

### C059
**Night Market Lookout** {B} — Creature — Human Rogue 1/1
> Whenever this creature becomes tapped, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `vehicles`, `taps-own`

**P059a** — for `taps-own` the engine would bring:
**Endless Obedience** {4}{B}{B} — Sorcery
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Put target creature card from a graveyard onto the battlefield under your control.

**P059b** — for `taps-own` the engine would bring:
**Vote Out** {3}{B} — Sorcery
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Destroy target creature.

**P059c** — for `vehicles` the engine would bring:
**Mobile Homestead** {2} — Artifact — Vehicle 3/3
> This Vehicle has haste as long as you control a Mount.
> Whenever this Vehicle attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P059d** — for `vehicles` the engine would bring:
**Fleetwheel Cruiser** {4} — Artifact — Vehicle 5/3
> Trample, haste
> When this Vehicle enters, it becomes an artifact creature until end of turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C060
**The Mimeoplasm** {2}{B}{G}{U} — Legendary Creature — Ooze 0/0
> As The Mimeoplasm enters, you may exile two creature cards from graveyards. If you do, it enters as a copy of one of those cards with a number of additional +1/+1 counters on it equal to the power of the other card.

The engine says it looks for: `graveyard`, `mill`, `discard`, `fixing`

**P060a** — for `graveyard` the engine would bring:
**Keeneye Aven** {3}{U} — Creature — Bird Soldier 2/3
> Flying
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P060b** — for `graveyard` the engine would bring:
**Waterwind Scout** {2}{U} — Creature — Merfolk Scout 2/2
> Flying
> When this creature enters, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

**P060c** — for `discard` the engine would bring:
**Wild Mongrel** {1}{G} — Creature — Dog 2/2
> Discard a card: This creature gets +1/+1 and becomes the color of your choice until end of turn.

**P060d** — for `discard` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P060e** — for `mill` the engine would bring:
**Taigam, Sidisi's Hand** {3}{U}{B} — Legendary Creature — Human Wizard 3/4
> Skip your draw step.
> At the beginning of your upkeep, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> {B}, {T}, Exile X cards from your graveyard: Target creature gets -X/-X until end of turn.

**P060f** — for `mill` the engine would bring:
**Ravenous Gigamole** {3}{B} — Creature — Mole Horror 2/3
> When this creature enters, mill three cards. You may put a creature card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

---

### C061
**Fire Nation Turret** {2}{R} — Artifact
> At the beginning of combat on your turn, up to one target creature gets +2/+0 and gains firebending 2 until end of turn.
> {R}: Put a charge counter on this artifact.
> Remove fifty charge counters from this artifact: It deals 50 damage to any target.

The engine says it looks for: `has:instant|flash|repeatable-ability`, `proliferate`

**P061a** — for `proliferate` the engine would bring:
**Volt Charge** {2}{R} — Instant
> Volt Charge deals 3 damage to any target. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P061b** — for `proliferate` the engine would bring:
**Glistening Sphere** {3} — Artifact
> This artifact enters tapped.
> When this artifact enters, proliferate.
> {T}: Add one mana of any color.
> Corrupted — {T}: Add three mana of any one color. Activate only if an opponent has three or more poison counters.

**P061c** — for `has:instant|flash|repeatable-ability` the engine would bring:
**Stuffed Bear** {2} — Artifact
> {2}: This artifact becomes a 4/4 green Bear artifact creature until end of turn.

**P061d** — for `has:instant|flash|repeatable-ability` the engine would bring:
**Gut Shot** {R/P} — Instant
> ({R/P} can be paid with either {R} or 2 life.)
> Gut Shot deals 1 damage to any target.

---

### C062
**Path to the World Tree** {1}{G} — Enchantment
> When this enchantment enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}{W}{U}{B}{R}{G}, Sacrifice this enchantment: You gain 2 life and draw two cards. Target opponent loses 2 life. This enchantment deals 2 damage to up to one target creature. You create a 2/2 green Bear creature token.

The engine says it looks for: `five-color`

**P062a** — for `five-color` the engine would bring:
**Manalith** {3} — Artifact
> {T}: Add one mana of any color.

**P062b** — for `five-color` the engine would bring:
**Draconic Disciple** {1}{R}{G} — Creature — Human Shaman 2/2
> {T}: Add one mana of any color.
> {7}, {T}, Sacrifice this creature: Create a 5/5 red Dragon creature token with flying.

---

### C063
**Walker of Secret Ways** {2}{U} — Creature — Human Ninja 1/2
> Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, look at that player's hand.
> {1}{U}: Return target Ninja you control to its owner's hand. Activate only during your turn.

The engine says it looks for: `tribe-ninja`, `evasion-granting`, `evasion`, `fliers`, `has:creature+etb`

**P063a** — for `evasion` the engine would bring:
**Traxos, Scourge Eternal** {4} — Legendary Artifact Creature — Dragon Construct 5/4
> Trample
> Traxos doesn't untap during your untap step.
> Whenever you cast an artifact or creature spell, untap Traxos.

**P063b** — for `evasion` the engine would bring:
**Uninvited Geist // Unimpeded Trespasser** {2}{U} — Creature — Spirit // Creature — Spirit 2/2
> Skulk (This creature can't be blocked by creatures with greater power.)
> When this creature deals combat damage to a player, transform it. // This creature can't be blocked.

**P063c** — for `fliers` the engine would bring:
**Lyev Skyknight** {1}{W}{U} — Creature — Human Knight 3/1
> Flying
> When this creature enters, detain target nonland permanent an opponent controls. (Until your next turn, that permanent can't attack or block and its activated abilities can't be activated.)

**P063d** — for `fliers` the engine would bring:
**Celestial Regulator** {1}{W}{U} — Creature — Angel Advisor 2/3
> Flying
> When this creature enters, choose target creature you don't control and tap it. If you control a creature with a counter on it, the chosen creature doesn't untap during its controller's next untap step.

**P063e** — for `has:creature+etb` the engine would bring:
**Hunted Phantasm** {1}{U}{U} — Creature — Spirit 4/6
> This creature can't be blocked.
> When this creature enters, target opponent creates five 1/1 red Goblin creature tokens.

**P063f** — for `has:creature+etb` the engine would bring:
**Inga Rune-Eyes** {3}{U} — Legendary Creature — Human Wizard 3/3
> When Inga Rune-Eyes enters, scry 3.
> When Inga Rune-Eyes dies, draw three cards if three or more creatures died this turn.

---

### C064
**Laquatus's Champion** {4}{B}{B} — Creature — Nightmare Horror 6/3
> When this creature enters, target player loses 6 life.
> When this creature leaves the battlefield, that player gains 6 life.
> {B}: Regenerate this creature.

The engine says it looks for: `sac-outlet`

**P064a** — for `sac-outlet` the engine would bring:
**Powerstone Fracture** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Destroy target creature or planeswalker.

**P064b** — for `sac-outlet` the engine would bring:
**Junkyard Genius** {1}{B}{R} — Creature — Human Artificer 2/2
> When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
> {1}{B}{R}, Sacrifice another creature or artifact: Until end of turn, other creatures you control get +1/+0 and gain menace and haste.

---

### C065
**Kenrith, the Returned King** {4}{W} — Legendary Creature — Human Noble 5/5
> {R}: All creatures gain trample and haste until end of turn.
> {1}{G}: Put a +1/+1 counter on target creature.
> {2}{W}: Target player gains 5 life.
> {3}{U}: Target player draws a card.
> {4}{B}: Put target creature card from a graveyard onto the battlefield under its owner's control.

The engine says it looks for: `five-color`

**P065a** — for `five-color` the engine would bring:
**Life Insurance** {3}{W}{B} — Enchantment
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
> Whenever a nontoken creature dies, you lose 1 life and create a Treasure token.

**P065b** — for `five-color` the engine would bring:
**Opaline Unicorn** {3} — Artifact Creature — Unicorn 1/2
> {T}: Add one mana of any color.

---

### C066
**Weaver of Harmony** {1}{G} — Enchantment Creature — Snake Druid 2/2
> Other enchantment creatures you control get +1/+1.
> {G}, {T}: Copy target activated or triggered ability you control from an enchantment source. You may choose new targets for the copy. (Mana abilities can't be targeted.)

The engine says it looks for: `enchantments`, `has:enchantment+creature`

**P066a** — for `has:enchantment+creature` the engine would bring:
**Nyxborn Colossus** {3}{G}{G}{G} — Enchantment Creature — Giant 6/7
> 

**P066b** — for `has:enchantment+creature` the engine would bring:
**Jukai Naturalist** {G}{W} — Enchantment Creature — Human Monk 2/2
> Lifelink
> Enchantment spells you cast cost {1} less to cast.

**P066c** — for `enchantments` the engine would bring:
**Shield of the Oversoul** {2}{G/W} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is green, it gets +1/+1 and has indestructible. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)
> As long as enchanted creature is white, it gets +1/+1 and has flying.

**P066d** — for `enchantments` the engine would bring:
**Sultai Ascendancy** {B}{G}{U} — Enchantment
> At the beginning of your upkeep, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

---

### C067
**Earth Rumble Wrestlers** {3}{R/G} — Creature — Human Warrior Performer 3/4
> Reach
> This creature gets +1/+0 and has trample as long as you control a land creature or a land entered the battlefield under your control this turn.

The engine says it looks for: `landfall`

**P067a** — for `landfall` the engine would bring:
**Arboreal Grazer** {G} — Creature — Sloth Beast 0/3
> Reach
> When this creature enters, you may put a land card from your hand onto the battlefield tapped.

**P067b** — for `landfall` the engine would bring:
**Elvish Pioneer** {G} — Creature — Elf Druid 1/1
> When this creature enters, you may put a basic land card from your hand onto the battlefield tapped.

---

### C068
**Indoctrination Attendant** {3}{W} — Creature — Phyrexian Cleric 3/4
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, you may return another permanent you control to its owner's hand. If you do, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

The engine says it looks for: `has:permanent+etb`, `poison`, `proliferate`, `evasion-granting`

**P068a** — for `poison` the engine would bring:
**Lost Leonin** {1}{W} — Creature — Phyrexian Cat Soldier 2/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P068b** — for `poison` the engine would bring:
**Slaughter Singer** {G}{W} — Creature — Phyrexian Cleric 2/2
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
> Whenever another creature you control with toxic attacks, it gets +1/+1 until end of turn.

**P068c** — for `evasion-granting` the engine would bring:
**Raven Wings** {2} — Artifact — Equipment
> Equipped creature gets +1/+0, has flying, and is a Bird in addition to its other types.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P068d** — for `evasion-granting` the engine would bring:
**Heavenly Qilin** {2}{W} — Creature — Kirin 2/2
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> Whenever this creature attacks, another target creature you control gains flying until end of turn.

**P068e** — for `proliferate` the engine would bring:
**Glistening Sphere** {3} — Artifact
> This artifact enters tapped.
> When this artifact enters, proliferate.
> {T}: Add one mana of any color.
> Corrupted — {T}: Add three mana of any one color. Activate only if an opponent has three or more poison counters.

**P068f** — for `proliferate` the engine would bring:
**Proud Pack-Rhino** {2}{W} — Creature — Rhino 3/3
> When this creature enters, choose one —
> • Put a shield counter on target permanent. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
> • Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C069
**Combat Thresher** {7} — Artifact Creature — Construct 3/3
> Prototype {2}{W} — 1/1 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
> Double strike
> When this creature enters, draw a card.

The engine says it looks for: `buff`, `blink`, `reanimation`

**P069a** — for `reanimation` the engine would bring:
**Leonardo's Technique** {3}{W} — Sorcery
> Sneak {1}{W} (You may cast this spell for {1}{W} if you also return an unblocked attacker you control to hand during the declare blockers step.)
> Return one or two target creature cards each with mana value 3 or less from your graveyard to the battlefield.

**P069b** — for `reanimation` the engine would bring:
**Teneb, the Harvester** {3}{W}{B}{G} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Teneb deals combat damage to a player, you may pay {2}{B}. If you do, put target creature card from a graveyard onto the battlefield under your control.

**P069c** — for `blink` the engine would bring:
**Karai's Technique** {1}{W}{B} — Sorcery
> Sneak {W}{B} (You may cast this spell for {W}{B} if you also return an unblocked attacker you control to hand during the declare blockers step.)
> Choose one or both —
> • Target creature gets +3/+3 until end of turn.
> • Target creature gets -3/-3 until end of turn.

**P069d** — for `blink` the engine would bring:
**Go Ninja Go** {R}{W} — Sorcery
> Choose one or both —
> • Exile target creature you control, then return it to the battlefield under its owner's control.
> • Go Ninja Go deals damage equal to the greatest power among creatures you control to target creature an opponent controls.

**P069e** — for `buff` the engine would bring:
**Warrior's Stand** {1}{W} — Instant
> Cast this spell only during the declare attackers step and only if you've been attacked this step.
> Creatures you control get +2/+2 until end of turn.

**P069f** — for `buff` the engine would bring:
**Warren Elder** {1}{W} — Creature — Rabbit Cleric 2/2
> {3}{W}: Creatures you control get +1/+1 until end of turn.

---

### C070
**Heartfire Hero** {R} — Creature — Mouse Soldier 1/1
> Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, put a +1/+1 counter on it.
> When this creature dies, it deals damage equal to its power to each opponent.

The engine says it looks for: `has:card+heroic|valiant-abilities`, `sac-outlet`, `valiant-abilities`

**P070a** — for `valiant-abilities` the engine would bring:
**Cranial Ram** {B}{R} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +X/+1, where X is the number of artifacts you control.
> Equip {2}

**P070b** — for `valiant-abilities` the engine would bring:
**Coral Sword** {R} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control. That creature gains first strike until end of turn.
> Equipped creature gets +1/+0.
> Equip {1}

**P070c** — for `has:card+heroic|valiant-abilities` the engine would bring:
**Antagonize** {1}{R} — Instant
> Target creature gets +4/+3 until end of turn.

**P070d** — for `has:card+heroic|valiant-abilities` the engine would bring:
**Crimson Mage** {1}{R} — Creature — Human Shaman 2/1
> {R}: Target creature you control gains haste until end of turn. (It can attack and {T} this turn.)

**P070e** — for `sac-outlet` the engine would bring:
**Ahn-Crop Invader** {2}{R} — Creature — Zombie Minotaur Warrior 2/2
> During your turn, this creature has first strike.
> {1}, Sacrifice another creature: This creature gets +2/+0 until end of turn.

**P070f** — for `sac-outlet` the engine would bring:
**Blazing Hellhound** {2}{B}{R} — Creature — Elemental Dog 4/3
> {1}, Sacrifice another creature: This creature deals 1 damage to any target.
