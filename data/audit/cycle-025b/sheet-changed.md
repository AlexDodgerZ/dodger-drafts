# Pairing audit cycle-025b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-025b/A1.txt.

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

### C002
**Meatsqueak, Hoard Lord** {2}{G} — Legendary Creature — Squirrel 2/3
> Whenever another creature dies, create a Food token. This ability triggers only once each turn. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> For every seven Foods you control, Squirrels you control get +3/+3.

The engine says it looks for: `tokens`, `tribe-squirrel`, `sac-outlet`, `food`, `kill`

**P002a** — for `sac-outlet` the engine would bring:
**Gorger Wurm** {3}{R}{G} — Creature — Wurm 5/5
> Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)

**P002b** — for `sac-outlet` the engine would bring:
**Skullmulcher** {4}{G} — Creature — Elemental 3/3
> Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
> When this creature enters, draw a card for each creature it devoured.

**P002c** — for `food` the engine would bring:
**Ice Cream Kitty** {1}{B/G} — Artifact Creature — Food Cat Mutant 1/3
> {2}, Sacrifice another creature or token: Draw a card. Activate only as a sorcery.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P002d** — for `food` the engine would bring:
**Bakersbane Duo** {1}{G} — Creature — Squirrel Raccoon 2/2
> When this creature enters, create a Food token.
> Whenever you expend 4, this creature gets +1/+1 until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

**P002e** — for `tribe-squirrel` the engine would bring:
**Chatterstorm** {1}{G} — Sorcery
> Create a 1/1 green Squirrel creature token.
> Storm (When you cast this spell, copy it for each spell cast before it this turn.)

**P002f** — for `tribe-squirrel` the engine would bring:
**Webweaver Changeling** {3}{G}{G} — Creature — Shapeshifter 3/5
> Changeling (This card is every creature type.)
> Reach
> When this creature enters, if there are three or more creature cards in your graveyard, you gain 5 life.

---

### C006
**Kheru Lich Lord** {3}{B}{G}{U} — Creature — Zombie Wizard 4/4
> At the beginning of your upkeep, you may pay {2}{B}. If you do, return a creature card at random from your graveyard to the battlefield. It gains flying, trample, and haste. Exile that card at the beginning of your next end step. If it would leave the battlefield, exile it instead of putting it anywhere else.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`, `fixing`

**P006a** — for `graveyard` the engine would bring:
**Umbral Collar Zealot** {1}{B} — Creature — Human Cleric 3/2
> Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P006b** — for `graveyard` the engine would bring:
**Serum-Core Chimera** {2}{U}{R} — Creature — Phyrexian Chimera 2/4
> Flying
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> Remove three oil counters from this creature: Draw a card. Then you may discard a nonland card. When you discard a card this way, this creature deals 3 damage to target creature or planeswalker. Activate only as a sorcery.

**P006c** — for `has:creature+mv>=5` the engine would bring:
**Foot Ninjas** {4}{W/B}{W/B} — Creature — Human Ninja 5/5
> Sneak {3}{W/B} (You may cast this spell for {3}{W/B} if you also return an unblocked attacker you control to hand during the declare blockers step. It enters tapped and attacking.)
> When this creature enters, you gain 3 life.

**P006d** — for `has:creature+mv>=5` the engine would bring:
**Sakashima's Protege** {4}{U}{U} — Creature — Shapeshifter 3/1
> Flash
> Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
> You may have this creature enter as a copy of any permanent that entered this turn.

**P006e** — for `fixing` the engine would bring:
**Valley Rannet** {4}{R}{G} — Creature — Beast 6/3
> Mountaincycling {2}, forestcycling {2} ({2}, Discard this card: Search your library for a Mountain or Forest card, reveal it, put it into your hand, then shuffle.)

**P006f** — for `fixing` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

---

### C012
**Marneus Calgar** {2}{W}{U}{B} — Legendary Creature — Astartes Warrior 3/5
> Double strike
> Master Tactician — Whenever one or more tokens you control enter, draw a card.
> Chapter Master — {6}: Create two 2/2 white Astartes Warrior creature tokens with vigilance.

The engine says it looks for: `tokens`, `fixing`, `buff`, `artifact-tokens`

**P012a** — for `fixing` the engine would bring:
**Namazu Trader** {3}{B} — Creature — Fish Citizen 3/4
> When this creature enters, you lose 1 life and create a Treasure token.
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P012b** — for `fixing` the engine would bring:
**Mimic** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {2}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 3/3 until end of turn.

**P012c** — for `artifact-tokens` the engine would bring:
**Bill the Pony** {3}{W} — Legendary Creature — Horse 1/4
> When Bill the Pony enters, create two Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Sacrifice a Food: Until end of turn, target creature you control assigns combat damage equal to its toughness rather than its power.

**P012d** — for `artifact-tokens` the engine would bring:
**Fake Your Own Death** {1}{B} — Instant
> Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield tapped under its owner's control and you create a Treasure token." (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P012e** — for `buff` the engine would bring:
**Presumed Dead** {1}{B} — Instant
> Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield under its owner's control and suspect it." (A suspected creature has menace and can't block.)

**P012f** — for `buff` the engine would bring:
**Squee's Embrace** {R}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> When enchanted creature dies, return that card to its owner's hand.

---

### C020
**Verdant Sun's Avatar** {5}{G}{G} — Creature — Dinosaur Avatar 5/5
> Whenever this creature or another creature you control enters, you gain life equal to that creature's toughness.

The engine says it looks for: `high-toughness`, `tokens`

**P020a** — for `high-toughness` the engine would bring:
**Spire Golem** {6} — Artifact Creature — Golem 2/4
> Affinity for Islands (This spell costs {1} less to cast for each Island you control.)
> Flying

**P020b** — for `high-toughness` the engine would bring:
**Sylvok Replica** {3} — Artifact Creature — Shaman 1/3
> {G}, Sacrifice this creature: Destroy target artifact or enchantment.

**P020c** — for `tokens` the engine would bring:
**Thallid Germinator** {2}{G} — Creature — Fungus 2/2
> At the beginning of your upkeep, put a spore counter on this creature.
> Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
> Sacrifice a Saproling: Target creature gets +1/+1 until end of turn.

**P020d** — for `tokens` the engine would bring:
**Coursers' Accord** {4}{G}{W} — Sorcery
> Create a 3/3 green Centaur creature token, then populate. (Create a token that's a copy of a creature token you control.)

---

### C028
**Legolas, Counter of Kills** {2}{G}{U} — Legendary Creature — Elf Archer 2/3
> Reach
> Whenever you scry, if Legolas is tapped, you may untap it. Do this only once each turn.
> Whenever a creature an opponent controls dies, put a +1/+1 counter on Legolas.

The engine says it looks for: `scry`, `kill`

**P028a** — for `scry` the engine would bring:
**Inga Rune-Eyes** {3}{U} — Legendary Creature — Human Wizard 3/3
> When Inga Rune-Eyes enters, scry 3.
> When Inga Rune-Eyes dies, draw three cards if three or more creatures died this turn.

**P028b** — for `scry` the engine would bring:
**Eyes Everywhere** {2}{U} — Enchantment
> At the beginning of your upkeep, scry 1.
> {5}{U}: Exchange control of this enchantment and target nonland permanent. Activate only as a sorcery.

**P028c** — for `kill` the engine would bring:
**Go Nuts!** {G} — Sorcery
> Teamwork 3 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 3 or more.)
> Choose one. If this spell was cast using teamwork, choose both instead.
> • Put a +1/+1 counter on target creature.
> • Target creature you control fights target creature an opponent controls.

**P028d** — for `kill` the engine would bring:
**Quarrel** {1}{G} — Instant
> Target creature you control deals damage equal to its power to target creature an opponent controls.

---

### C033
**Wicked Wolf** {2}{G}{G} — Creature — Wolf 3/3
> When this creature enters, it fights up to one target creature you don't control.
> Sacrifice a Food: Put a +1/+1 counter on this creature. It gains indestructible until end of turn. Tap it.

The engine says it looks for: `food`

**P033a** — for `food` the engine would bring:
**Nutrient Block** {1} — Artifact — Food
> Indestructible (Effects that say "destroy" don't destroy this artifact.)
> {2}, {T}, Sacrifice this artifact: You gain 3 life.
> When this artifact is put into a graveyard from the battlefield, draw a card.

**P033b** — for `food` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

---

### C040
**Portcullis Vine** {G} — Creature — Plant Wall 0/3
> Defender (This creature can't attack.)
> {2}, {T}, Sacrifice a creature with defender: Draw a card.

The engine says it looks for: `has:creature+defender`, `death-trigger`, `tokens`, `defender`, `sacrifice-fodder`, `death-payoff`

**P040a** — for `sacrifice-fodder` the engine would bring:
**Duskshell Crawler** {1}{G} — Creature — Insect 0/3
> When this creature enters, put a +1/+1 counter on target creature.
> Each creature you control with a +1/+1 counter on it has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

**P040b** — for `sacrifice-fodder` the engine would bring:
**Rith, the Awakener** {3}{R}{G}{W} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Rith deals combat damage to a player, you may pay {2}{G}. If you do, choose a color, then create a 1/1 green Saproling creature token for each permanent of that color.

**P040c** — for `has:creature+defender` the engine would bring:
**The Guardian of Forever** {3} — Legendary Artifact Creature — Construct 0/6
> Defender
> {4}, Sacrifice another nontoken creature: Return that card to the battlefield under its owner's control at the beginning of the next end step.

**P040d** — for `has:creature+defender` the engine would bring:
**Drowsing Tyrannodon** {1}{G} — Creature — Dinosaur 3/3
> Defender (This creature can't attack.)
> As long as you control a creature with power 4 or greater, this creature can attack as though it didn't have defender.

**P040e** — for `death-payoff` the engine would bring:
**Sek'Kuar, Deathkeeper** {2}{B}{R}{G} — Legendary Creature — Orc Shaman 4/3
> Whenever another nontoken creature you control dies, create a 3/1 black and red Graveborn creature token with haste.

**P040f** — for `death-payoff` the engine would bring:
**Cauldron of Essence** {1}{B}{G} — Artifact
> Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.
> {1}{B}{G}, {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

---

### C050
**Heroes in a Half Shell** {W}{U}{B}{R}{G} — Legendary Creature — Mutant Ninja Turtle 5/5
> Vigilance, menace, trample, haste
> Whenever one or more Mutants, Ninjas, and/or Turtles you control deal combat damage to a player, put a +1/+1 counter on each of those creatures and draw a card.

The engine says it looks for: `tribe-mutant|ninja|turtle`, `five-color`, `fixing`

**P050a** — for `five-color` the engine would bring:
**Vraska, Soul of Stone** {U}{R}{W} — Legendary Creature — Gorgon Wizard 3/3
> Artifact creatures you control have vigilance.
> Whenever you cast a noncreature spell, create a 1/1 colorless Sculpture Treasure artifact creature token with "{T}, Sacrifice this token: Add one mana of any color."

**P050b** — for `five-color` the engine would bring:
**The Golden Throne** {4} — Legendary Artifact
> Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
> A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

**P050c** — for `fixing` the engine would bring:
**Gemhide Sliver** {1}{G} — Creature — Sliver 1/1
> All Slivers have "{T}: Add one mana of any color."

**P050d** — for `fixing` the engine would bring:
**Noggle Robber** {1}{R/G}{R/G} — Creature — Noggle Rogue 3/3
> When this creature enters or dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P050e** — for `tribe-mutant|ninja|turtle` the engine would bring:
**Simic Initiate** {G} — Creature — Human Mutant 0/0
> Graft 1 (This creature enters with a +1/+1 counter on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)

**P050f** — for `tribe-mutant|ninja|turtle` the engine would bring:
**Mona Lisa, Science Geek** {2}{G} — Legendary Creature — Lizard Mutant 1/3
> Reach
> {T}: Add X mana of any one color, where X is Mona Lisa's power.

---

### C054
**Attuned Hunter** {2}{G} — Creature — Human Ranger 3/3
> Trample
> Whenever one or more cards leave your graveyard during your turn, put a +1/+1 counter on this creature.

The engine says it looks for: `graveyard`, `mill`, `recursion`, `graveyard-exile`, `reanimation`, `cast-from-graveyard`

**P054a** — for `cast-from-graveyard` the engine would bring:
**Chainweb Aracnir** {G} — Creature — Spider 1/2
> Reach
> When this creature enters, it deals damage equal to its power to target creature with flying an opponent controls.
> Escape—{3}{G}{G}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with three +1/+1 counters on it.

**P054b** — for `cast-from-graveyard` the engine would bring:
**Chatter of the Squirrel** {G} — Sorcery
> Create a 1/1 green Squirrel creature token.
> Flashback {1}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P054c** — for `recursion` the engine would bring:
**Aether Helix** {3}{G}{U} — Sorcery
> Return target permanent to its owner's hand. Return target permanent card from your graveyard to your hand.

**P054d** — for `recursion` the engine would bring:
**Skullwinder** {2}{G} — Creature — Snake 1/3
> Deathtouch
> When this creature enters, return target card from your graveyard to your hand, then choose an opponent. That player returns a card from their graveyard to their hand.

**P054e** — for `graveyard` the engine would bring:
**Vastlands Scavenger // Bind to Life** {1}{G}{G} // {4}{G} — Creature — Bear Druid // Instant 4/4
> Deathtouch
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill seven cards. Then put a creature card from among them onto the battlefield.

**P054f** — for `graveyard` the engine would bring:
**Coastal Bulwark** {2} — Artifact Creature — Wall 1/3
> Defender
> This creature gets +2/+0 as long as you control an Island.
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

---

### C066
**Unbreakable Bond** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield with a lifelink counter on it.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P066a** — for `mill` the engine would bring:
**Enter the God-Eternals** {2}{U}{U}{B} — Sorcery
> Enter the God-Eternals deals 4 damage to target creature and you gain life equal to the damage dealt this way. Target player mills four cards. Amass Zombies 4. (Put four +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P066b** — for `mill` the engine would bring:
**Duskmantle Guildmage** {U}{B} — Creature — Human Wizard 2/2
> {1}{U}{B}: Whenever a card is put into an opponent's graveyard from anywhere this turn, that player loses 1 life.
> {2}{U}{B}: Target player mills two cards.

**P066c** — for `graveyard` the engine would bring:
**Mephitic Vapors** {2}{B} — Sorcery
> All creatures get -1/-1 until end of turn.
> Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P066d** — for `graveyard` the engine would bring:
**Bog Witch** {2}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Add {B}{B}{B}.

**P066e** — for `discard` the engine would bring:
**Heir of Falkenrath // Heir to the Night** {1}{B} — Creature — Vampire // Creature — Vampire Berserker 2/1
> Discard a card: Transform this creature. Activate only once each turn. // Flying

**P066f** — for `discard` the engine would bring:
**Alien Symbiosis** {1}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1, has menace, and is a Symbiote in addition to its other types.
> You may cast this card from your graveyard by discarding a card in addition to paying its other costs.

---

### C073
**Iraxxa, Empress of Mars** {2}{R}{R} — Legendary Creature — Alien Warrior 5/4
> Trample
> Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
> Paradox — Whenever you cast a spell from anywhere other than your hand, create a 2/2 red Alien Warrior creature token.

The engine says it looks for: `has:card+cast-from-exile|cast-from-graveyard`, `attackers`

**P073a** — for `attackers` the engine would bring:
**Null Group Biological Assets** {2}{R} — Creature — Mutant Mercenary 3/1
> During your turn, this creature has first strike.
> Whenever this creature attacks, you may discard a card. If you do, draw a card.

**P073b** — for `attackers` the engine would bring:
**Wojek Halberdiers** {R}{W} — Creature — Human Soldier 3/2
> Battalion — Whenever this creature and at least two other creatures attack, this creature gains first strike until end of turn.

**P073c** — for `has:card+cast-from-exile|cast-from-graveyard` the engine would bring:
**Etali's Favor** {2}{R} — Enchantment — Aura
> Enchant creature you control
> When this Aura enters, discover 3. (Exile cards from the top of your library until you exile a nonland card with mana value 3 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)
> Enchanted creature gets +1/+1 and has trample.

**P073d** — for `has:card+cast-from-exile|cast-from-graveyard` the engine would bring:
**Terminal Agony** {2}{B}{R} — Sorcery
> Destroy target creature.
> Madness {B}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

---

### C082
**Kirol, History Buff // Pack a Punch** {R}{W} // {1}{R}{W} — Legendary Creature — Vampire Cleric // Sorcery 2/3
> Whenever one or more cards leave your graveyard, Kirol becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill a card. Put two +1/+1 counters on target creature. It gains trample until end of turn.

The engine says it looks for: `graveyard`, `recursion`, `graveyard-exile`, `reanimation`, `cast-from-graveyard`

**P082a** — for `graveyard-exile` the engine would bring:
**Steadfast Sentinel** {3}{W} — Creature — Human Cleric 2/3
> Vigilance
> Eternalize {4}{W}{W} ({4}{W}{W}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Cleric with no mana cost. Eternalize only as a sorcery.)

**P082b** — for `graveyard-exile` the engine would bring:
**Desperate Ravings** {1}{R} — Instant
> Draw two cards, then discard a card at random.
> Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P082c** — for `graveyard` the engine would bring:
**Fatehold Chronologist // Peer Review** {1}{W/U} // {2}{W/U} — Creature — Bird Wizard // Sorcery 1/2
> Flying
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

**P082d** — for `graveyard` the engine would bring:
**Mog, Moogle Warrior** {1}{R}{W} — Legendary Creature — Moogle Warrior 1/2
> Lifelink
> Dance — At the beginning of your end step, each player may discard a card. Each player who discarded a card this way draws a card. If a creature card was discarded this way, you create a 1/2 white Moogle creature token with lifelink. Then if a noncreature card was discarded this way, put a +1/+1 counter on each Moogle you control.

**P082e** — for `cast-from-graveyard` the engine would bring:
**Satyr's Cunning** {R} — Sorcery
> Create a 1/1 red Satyr creature token with "This token can't block."
> Escape—{2}{R}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P082f** — for `cast-from-graveyard` the engine would bring:
**Predictive Preparations** {1}{W} — Sorcery
> Put a +1/+1 counter on each of one or two target creatures.
> Flashback {3}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C109
**Advanced Reconstruction** {3}{R} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> At the beginning of your first main phase, mill a card, then exile a card from your graveyard at random. You may play the exiled card this turn.
> {1}{R}: Level 2
> Whenever one or more cards leave your graveyard, this Class deals 2 damage to each opponent.
> {1}{R}: Level 3
> Spells you cast from anywhere other than your hand cost {2} less to cast.

The engine says it looks for: `graveyard`, `has:card+cast-from-exile|cast-from-graveyard`, `recursion`, `graveyard-exile`, `reanimation`

**P109a** — for `reanimation` the engine would bring:
**Scarecrone** {3} — Artifact Creature — Scarecrow 1/2
> {1}, Sacrifice a Scarecrow: Draw a card.
> {4}, {T}: Return target artifact creature card from your graveyard to the battlefield.

**P109b** — for `reanimation` the engine would bring:
**Lorehold Charm** {R}{W} — Instant
> Choose one —
> • Each opponent sacrifices a nontoken artifact of their choice.
> • Return target artifact or creature card with mana value 2 or less from your graveyard to the battlefield.
> • Creatures you control get +1/+1 and gain trample until end of turn.

**P109c** — for `graveyard-exile` the engine would bring:
**Magmatic Sinkhole** {5}{R} — Instant
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> Magmatic Sinkhole deals 5 damage to target creature or planeswalker.

**P109d** — for `graveyard-exile` the engine would bring:
**Sonic Assault** {1}{U}{R} — Instant
> Tap target creature. Sonic Assault deals 2 damage to that creature's controller.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P109e** — for `has:card+cast-from-exile|cast-from-graveyard` the engine would bring:
**Wrenn's Resolve** {1}{R} — Sorcery
> Exile the top two cards of your library. Until the end of your next turn, you may play those cards.

**P109f** — for `has:card+cast-from-exile|cast-from-graveyard` the engine would bring:
**Sizzling Changeling** {2}{R} — Creature — Shapeshifter 3/2
> Changeling (This card is every creature type.)
> When this creature dies, exile the top card of your library. Until the end of your next turn, you may play that card.

---

### C157
**Lightless Evangel** {1}{B} — Creature — Vampire Cleric 2/2
> Whenever you sacrifice another creature or artifact, put a +1/+1 counter on this creature.

The engine says it looks for: `tokens`, `sac-outlet`, `treasure`, `food`, `artifact-tokens`

**P157a** — for `food` the engine would bring:
**Cirith Ungol Patrol** {4}{B} — Creature — Orc Soldier 4/5
> {1}, {T}, Sacrifice another creature: Draw a card, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P157b** — for `food` the engine would bring:
**Gingerbrute** {1} — Artifact Creature — Food Golem 1/1
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> {1}: This creature can't be blocked this turn except by creatures with haste.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P157c** — for `artifact-tokens` the engine would bring:
**Thopter Foundry** {W/B}{U} — Artifact
> {1}, Sacrifice a nontoken artifact: Create a 1/1 blue Thopter artifact creature token with flying. You gain 1 life.

**P157d** — for `artifact-tokens` the engine would bring:
**Lazav, Wearer of Faces** {U}{B} — Legendary Creature — Shapeshifter Detective 2/3
> Whenever Lazav attacks, exile target card from a graveyard, then investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Clue, you may have Lazav become a copy of a creature card exiled with it until end of turn.

**P157e** — for `sac-outlet` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P157f** — for `sac-outlet` the engine would bring:
**Warren Soultrader** {2}{B} — Creature — Zombie Goblin Wizard 3/3
> Pay 1 life, Sacrifice another creature: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
