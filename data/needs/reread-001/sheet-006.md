# Needs reading sheet

Read docs/needs-brief.md first. One answer line per card, in this order:

    Card Name | need: tag, tag | want: tag, tag | n: 1, 3, 5 or 7 | test: what the other card must be or do | yes: Card; Card | no: Card; Card | why: a short clause

## Tags the engine can match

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
- `graveyard-ability`: Does something from your own graveyard: cast from there (flashback, escape, disturb), returns by itself (unearth, embalm), or has an ability that work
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
- `counter-giver`: Counters put on this card ("whenever one or more +1/+1 counters are put on this creature"). A creature that only grows itself does not help; `counters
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
- `extra-draw`: Extra card draw: cards that count the cards drawn in a turn ('your second card each turn', 'for each card you've drawn this turn', 'whenever you draw 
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
- `discounted-highcost`: A card with mana value 4 or more that has a way to cost less: delve, affinity, convoke, improvise, emerge, evoke, madness, suspend, "this spell costs 
- `freeze`: Keeps an opposing permanent tapped past this turn: stun counters, "doesn't untap during its controller's next untap step" (computed). A freeze that do
- `land-creatures`: Lands that become creatures, for cards that reward "land creatures you control".
- `mutate`: Has mutate or rewards mutating (computed from the keyword). Mutate cards want each other and a non-Human creature to mutate onto (`has:creature+not:hu
- `targeted-ability`: Permanents with an activated or triggered ability that targets, for "becomes the target of an ability you control" (Loki, God of Mischief).
- `taps-own`: Ways to tap your own creatures, for "whenever this creature becomes tapped" and untap-symbol costs.
- `pays-life`: Cards that cost you life, for "whenever you lose life" and low-life payoffs (Death's Shadow).
- `self-damage`: Ways to damage your own creatures, for enrage and "whenever this creature is dealt damage".
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death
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
- `noncreature`: Noncreature spells of any kind: instants, sorceries, Auras, Equipment, artifacts (prowess, "whenever you cast a noncreature spell"). A card that says 
- `evasion`: A creature that gets past blockers, by any means: flying, menace, trample, shadow, fear, intimidate, skulk, horsemanship, or "can't be blocked". The p
- `fixing`: Mana fixing: lands and mana sources that make two or more colors. Asked for by gold cards with three or more colored mana symbols (hybrid symbols not 
- `tribe-<type>`, `card:Exact_Name`, `has:type+mv<=N`, `devotion-W/U/B/R/G`; anything else after a question mark: `?plain words`

# Cards

## Stitched Assistant
{2}{U} — Creature — Zombie — 3/2 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, scry 1, then draw a card. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

## Yoshimaru, Beloved Companion
{2}{W} — Legendary Creature — Dog — 2/2 — uncommon
If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on it instead.
{6}: Put a +1/+1 counter on target legendary creature.

## Foot Ninjas
{4}{W/B}{W/B} — Creature — Human Ninja — 5/5 — common
Sneak {3}{W/B} (You may cast this spell for {3}{W/B} if you also return an unblocked attacker you control to hand during the declare blockers step. It enters tapped and attacking.)
When this creature enters, you gain 3 life.

## Priest of the Crossing
{3}{W} — Creature — Zombie Bird Cleric — 3/3 — rare
Flying
At the beginning of each end step, put X +1/+1 counters on each creature you control, where X is the number of creatures that died under your control this turn.

## Tomik, Orzhov Lawmage
{1}{W} — Legendary Creature — Human Advisor — 2/1 — uncommon
Flying
Planeswalkers you control have "No more than one creature can attack this planeswalker each combat."
{T}: Target creature with a +1/+1 counter on it gains flying until end of turn.

## Makeshift Mauler
{3}{U} — Creature — Zombie Horror — 4/5 — common
As an additional cost to cast this spell, exile a creature card from your graveyard.

## Ooze Garden
{1}{G} — Enchantment — rare
{1}{G}, Sacrifice a non-Ooze creature: Create an X/X green Ooze creature token, where X is the sacrificed creature's power. Activate only as a sorcery.

## Bone Devourer
{3}{B} — Creature — Dragon — 2/2 — rare
Flash
Flying
This creature enters with a number of +1/+1 counters on it equal to the number of creatures that died this turn.
When this creature dies, you draw X cards and you lose X life, where X is the number of +1/+1 counters on it.

## Nev, the Practical Dean
{2}{G} — Legendary Creature — Merfolk Wizard — 2/2 — rare
Creatures you control with counters on them have trample.
Whenever you cast your first spell with {X} in its mana cost each turn, put X +1/+1 counters on Nev.

## Scholar of Combustion
{3}{R} — Creature — Human Wizard — 3/2 — common
When this creature enters, exile up to one target instant or sorcery card from your graveyard. You may cast that card until the end of your next turn. (You still pay its costs. Timing rules still apply.)

## Slip On the Ring
{1}{W} — Instant — common
Exile target creature you own, then return it to the battlefield under your control. The Ring tempts you.

## Towashi Guide-Bot
{4} — Artifact Creature — Construct — 2/1 — uncommon
When this creature enters, put a +1/+1 counter on target creature you control.
{4}, {T}: Draw a card. This ability costs {1} less to activate for each modified creature you control. (Equipment, Auras you control, and counters are modifications.)

## Toph, Hardheaded Teacher
{2}{R}{G} — Legendary Creature — Human Warrior Ally — 3/4 — rare
When Toph enters, you may discard a card. If you do, return target instant or sorcery card from your graveyard to your hand.
Whenever you cast a spell, earthbend 1. If that spell is a Lesson, put an additional +1/+1 counter on that land. (Target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)

## Melek, Reforged Researcher
{3}{U}{R} — Legendary Creature — Weird Detective — */* — mythic
Melek's power and toughness are each equal to twice the number of instant and sorcery cards in your graveyard.
The first instant or sorcery spell you cast each turn costs {3} less to cast.

## Personify
{1}{W} — Instant — uncommon
Exile target creature you control, then return that card to the battlefield under its owner's control. Create a 1/1 colorless Shapeshifter creature token with changeling. (It's every creature type.)

## Pigment Wrangler // Striking Palette
{4}{R} // {R} — Creature — Orc Sorcerer // Sorcery — 4/4 — uncommon
Flying
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Nivix Cyclops
{1}{U}{R} — Creature — Cyclops — 1/4 — common
Defender
Whenever you cast an instant or sorcery spell, this creature gets +3/+0 until end of turn and can attack this turn as though it didn't have defender.

## Baral's Expertise
{3}{U}{U} — Sorcery — rare
Return up to three target artifacts and/or creatures to their owners' hands.
You may cast a spell with mana value 4 or less from your hand without paying its mana cost.

## Necrosynthesis
{1}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "Whenever another creature dies, put a +1/+1 counter on this creature."
When enchanted creature dies, look at the top X cards of your library, where X is its power. Put one of those cards into your hand and the rest on the bottom of your library in a random order.

## Wizard's Staff
{1}{U} — Artifact — Equipment — rare
Equipped creature has prowess. (Whenever its controller casts a noncreature spell, that creature gets +1/+1 until end of turn.)
If a triggered ability of equipped creature triggers, that ability triggers an additional time.
Equip Wizard {1}
Equip {3}

## Tzaangor Shaman
{2}{U}{R} — Creature — Mutant Shaman — 3/3 — rare
Flying
Sorcerous Elixir — Whenever this creature deals combat damage to a player, copy the next instant or sorcery spell you cast this turn when you cast it. You may choose new targets for the copy.

## Aetherworks Marvel
{4} — Legendary Artifact — mythic
Whenever a permanent you control is put into a graveyard, you get {E} (an energy counter).
{T}, Pay six {E}: Look at the top six cards of your library. You may cast a spell from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

## Powerful Broker
{2}{G} — Creature — Human Villain — 3/3 — common
{T}: For each kind of counter on target permanent or player, give that permanent or player another counter of that kind. Activate only as a sorcery.

## Umbral Collar Zealot
{1}{B} — Creature — Human Cleric — 3/2 — uncommon
Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Twisted Spider-Clone
{3}{G} — Creature — Spider Human — 4/4 — common
When this creature enters, put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

## Captain Ripley Vance
{2}{R} — Legendary Creature — Human Pirate — 3/2 — uncommon
Whenever you cast your third spell each turn, put a +1/+1 counter on Captain Ripley Vance, then it deals damage equal to its power to any target.

## Garruk Relentless // Garruk, the Veil-Cursed
{3}{G} — Legendary Planeswalker — Garruk // Legendary Planeswalker — Garruk — mythic
When Garruk has two or fewer loyalty counters on him, transform him.
0: Garruk deals 3 damage to target creature. That creature deals damage equal to its power to him.
0: Create a 2/2 green Wolf creature token. // +1: Create a 1/1 black Wolf creature token with deathtouch.
−1: Sacrifice a creature. If you do, search your library for a creature card, reveal it, put it into your hand, then shuffle.
−3: Creatures you control gain trample and get +X/+X until end of turn, where X is the number of creature cards in your graveyard.

## Surveillance Monitor
{3}{U} — Creature — Vedalken Detective — 3/3 — uncommon
When this creature enters, you may collect evidence 4. (Exile cards with total mana value 4 or greater from your graveyard.)
Whenever you collect evidence, create a 1/1 colorless Thopter artifact creature token with flying.

## Extraordinary Journey
{X}{X}{U}{U} — Enchantment — rare
When this enchantment enters, exile up to X target creatures. For each of those cards, its owner may play it for as long as it remains exiled.
Whenever one or more nontoken creatures enter, if one or more of them entered from exile or was cast from exile, you draw a card. This ability triggers only once each turn.

## Jeskai Sage
{1}{U} — Creature — Human Monk — 1/1 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature dies, draw a card.

## Phlox, Unorthodox Doctor
{2}{G}{W} — Legendary Creature — Denobulan Doctor — 3/4 — uncommon
Trample
Whenever a creature you control with a counter on it deals combat damage to a player, draw a card.

## Aang, Swift Savior // Aang and La, Ocean's Fury
{1}{W}{U} — Legendary Creature — Human Avatar Ally // Legendary Creature — Avatar Spirit Ally — 2/3 — rare
Flash
Flying
When Aang enters, airbend up to one other target creature or spell. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
Waterbend {8}: Transform Aang. // Reach, trample
Whenever Aang and La attack, put a +1/+1 counter on each tapped creature you control.

## Tempestra, Dame of Games
{1}{R} — Legendary Creature — Elemental Illusion — 1/3 — rare
{2}{R}, {T}, Sacrifice an artifact: Create a token that's a copy of another target creature you control, except it isn't legendary. It gains haste. Sacrifice it at the beginning of the next end step.

## Fleshbag Marauder
{2}{B} — Creature — Zombie Warrior — 3/1 — common
When this creature enters, each player sacrifices a creature of their choice.

## The Dawning Archaic
{10} — Legendary Creature — Avatar — 7/7 — mythic
This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
Reach
Whenever The Dawning Archaic attacks, you may cast target instant or sorcery card from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Slaughter-Priest of Mogis
{B}{R} — Creature — Minotaur Shaman — 2/2 — uncommon
Whenever you sacrifice a permanent, this creature gets +2/+0 until end of turn.
{2}, Sacrifice another creature or an enchantment: This creature gains first strike until end of turn.

## Obsessive Skinner
{1}{G} — Creature — Human Rogue — 1/1 — uncommon
When this creature enters, put a +1/+1 counter on target creature.
Delirium — At the beginning of each opponent's upkeep, if there are four or more card types among cards in your graveyard, put a +1/+1 counter on target creature.

## Skyclave Shadowcat
{3}{B} — Creature — Cat Horror — 3/3 — uncommon
{1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature.
Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

## Aegis Automaton
{2} — Artifact Creature — Construct — 0/3 — common
{4}{W}: Return another target creature you control to its owner's hand.

## Skeletal Scrying
{X}{B} — Instant — uncommon
As an additional cost to cast this spell, exile X cards from your graveyard.
You draw X cards and you lose X life.

## Mocking Sprite
{2}{U} — Creature — Faerie Rogue — 2/1 — common
Flying
Instant and sorcery spells you cast cost {1} less to cast.

## Hidden Stockpile
{W}{B} — Enchantment — uncommon
Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
{1}, Sacrifice a creature: Scry 1.

## Lonis, Genetics Expert
{1}{G/U}{G/U} — Legendary Creature — Snake Elf Detective — 1/2 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Whenever one or more +1/+1 counters are put on Lonis, investigate that many times.
Whenever you sacrifice a Clue, put a +1/+1 counter on another target creature you control.

## Make Disappear
{1}{U} — Instant — common
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell and you may choose a new target for the copy.)
Counter target spell unless its controller pays {2}.

## Relm's Sketching
{2}{U}{U} — Sorcery — uncommon
Create a token that's a copy of target artifact, creature, or land.

## Urdnan, Dromoka Warrior
{1}{W} — Legendary Creature — Human Warrior — 1/1 — uncommon
When Urdnan enters, put a +1/+1 counter on target creature.
Whenever you attack, target attacking creature with a +1/+1 counter on it gains first strike until end of turn. If that creature has two or more +1/+1 counters on it, it gains double strike until end of turn instead.

## Imperial Cosmographer
{2}{U} — Creature — Kree Scientist — 2/3 — uncommon
Vigilance
Whenever another creature you control leaves the battlefield without dying, put two +1/+1 counters on this creature.

## Demonmail Hauberk
{4} — Artifact — Equipment — uncommon
Equipped creature gets +4/+2.
Equip—Sacrifice a creature.

## The Jolly Balloon Man
{1}{R}{W} — Legendary Creature — Human Clown — 1/4 — rare
Haste
{1}, {T}: Create a token that's a copy of another target creature you control, except it's a 1/1 red Balloon creature in addition to its other colors and types and it has flying and haste. Sacrifice it at the beginning of the next end step. Activate only as a sorcery.

## The Warring Triad
{3} — Legendary Artifact Creature — God — 5/5 — rare
Flying, trample, haste
As long as there are fewer than eight cards in your graveyard, The Warring Triad isn't a creature.
{T}, Mill a card: Target player adds one mana of any color. (Activate only as an instant.)

## Dimension X Pizzasaur
{3}{B} — Artifact Creature — Food Alien Mutant — 2/1 — rare
When this creature enters, put two +1/+1 counters on target creature. When you do, destroy up to one target creature with mana value less than or equal to the number of counters among permanents you control.
{2}, {T}, Sacrifice this creature: You gain 3 life and each opponent loses 3 life.

## Dire Fleet Warmonger
{1}{B}{R} — Creature — Orc Pirate — 3/3 — uncommon
At the beginning of combat on your turn, you may sacrifice another creature. If you do, this creature gets +2/+2 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Lazav, Familiar Stranger
{1}{U}{B} — Legendary Creature — Shapeshifter — 1/4 — uncommon
Whenever you commit a crime, put a +1/+1 counter on Lazav. Then you may exile a card from a graveyard. If a creature card was exiled this way, you may have Lazav become a copy of that card until end of turn. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Flickerwisp
{1}{W}{W} — Creature — Elemental — 3/1 — uncommon
Flying
When this creature enters, exile another target permanent. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Liliana, Heretical Healer // Liliana, Defiant Necromancer
{1}{B}{B} — Legendary Creature — Human Cleric // Legendary Planeswalker — Liliana — 2/3 — mythic
Lifelink
Whenever another nontoken creature you control dies, exile Liliana, Heretical Healer, then return her to the battlefield transformed under her owner's control. If you do, create a 2/2 black Zombie creature token. // +2: Each player discards a card.
−X: Return target nonlegendary creature card with mana value X from your graveyard to the battlefield.
−8: You get an emblem with "Whenever a creature dies, return it to the battlefield under your control at the beginning of the next end step."

## Festival Crasher
{1}{R} — Creature — Devil — 1/3 — common
Whenever you cast an instant or sorcery spell, this creature gets +2/+0 until end of turn.

## Lux Artillery
{4} — Artifact — rare
Whenever you cast an artifact creature spell, it gains sunburst. (It enters with a +1/+1 counter on it for each color of mana spent to cast it.)
At the beginning of your end step, if there are thirty or more counters among artifacts and creatures you control, this artifact deals 10 damage to each opponent.

## Lorehold Apprentice
{R}{W} — Creature — Human Cleric — 2/2 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, until end of turn, Spirit creatures you control gain "{T}: This creature deals 1 damage to each opponent."

## Invasion of New Capenna // Holy Frazzle-Cannon
{W}{B} — Battle — Siege // Artifact — Equipment — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, you may sacrifice an artifact or creature. When you do, exile target artifact or creature an opponent controls. // Whenever equipped creature attacks, put a +1/+1 counter on that creature and each other creature you control that shares a creature type with it.
Equip {1}

## Gleancrawler
{3}{B/G}{B/G}{B/G} — Creature — Insect Horror — 6/6 — rare
({B/G} can be paid with either {B} or {G}.)
Trample
At the beginning of your end step, return to your hand all creature cards in your graveyard that were put there from the battlefield this turn.

## Chocobo Knights
{3}{W} — Creature — Human Knight — 3/3 — rare
Whenever you attack, creatures you control with counters on them gain double strike until end of turn.

## Qarsi High Priest
{B} — Creature — Human Cleric — 0/2 — uncommon
{1}{B}, {T}, Sacrifice another creature: Manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Mirror of Life Trapping
{4} — Artifact — rare
Whenever a creature enters, if it was cast, exile it, then return all other permanent cards exiled with this artifact to the battlefield under their owners' control.

## Emancipation Angel
{1}{W}{W} — Creature — Angel — 3/3 — uncommon
Flying
When this creature enters, return a permanent you control to its owner's hand.

## Longshot, Rebel Bowman
{3}{R} — Legendary Creature — Human Rebel Ally — 3/3 — uncommon
Reach (This creature can block creatures with flying.)
Noncreature spells you cast cost {1} less to cast.
Whenever you cast a noncreature spell, Longshot deals 2 damage to each opponent.

## Impostor Syndrome
{4}{U}{U} — Enchantment — mythic
Whenever a nontoken creature you control deals combat damage to a player, create a token that's a copy of it, except it isn't legendary.

## Mirari
{5} — Legendary Artifact — rare
Whenever you cast an instant or sorcery spell, you may pay {3}. If you do, copy that spell. You may choose new targets for the copy.

## Collateral Damage
{R} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Collateral Damage deals 3 damage to any target.

## Martyr's Bond
{4}{W}{W} — Enchantment — rare
Whenever this enchantment or another nonland permanent you control is put into a graveyard from the battlefield, each opponent sacrifices a permanent of their choice that shares a card type with it.

## Origin of Thor
{2}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — You may discard a card. If you do, draw two cards.
II — Whenever you cast a spell this turn, put a +1/+1 counter on target creature you control.
III — Target creature you control deals damage equal to its power to each opponent.

## Inspiring Call
{2}{G} — Instant — uncommon
Draw a card for each creature you control with a +1/+1 counter on it. Those creatures gain indestructible until end of turn. (Damage and effects that say "destroy" don't destroy them.)

## Shiko and Narset, Unified
{1}{U}{R}{W} — Legendary Creature — Human Spirit Dragon — 4/4 — mythic
Flying, vigilance
Flurry — Whenever you cast your second spell each turn, copy that spell if it targets a permanent or player, and you may choose new targets for the copy. If you don't copy a spell this way, draw a card.

## Geistwave
{1}{U} — Instant — common
Return target nonland permanent to its owner's hand. If you controlled that permanent, draw a card.

## Sunken Hope
{3}{U}{U} — Enchantment — rare
At the beginning of each player's upkeep, that player returns a creature they control to its owner's hand.

## Penumbra Umbra
{1}{G} — Enchantment — Aura — rare
Enchant creature you control
When Penumbra Umbra is put into a graveyard from the battlefield, create a token that's a copy of enchanted creature, except the token is black.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Thrummingbird
{1}{U} — Creature — Phyrexian Bird Horror — 1/1 — uncommon
Flying
Whenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Winged Hive Tyrant
{3}{U}{R} — Creature — Tyranid — 4/4 — rare
Flying, haste
The Will of the Hive Mind — Other creatures you control with counters on them have flying and haste.

## Fugitive Codebreaker
{1}{R} — Creature — Goblin Rogue — 2/1 — rare
Prowess, haste
Disguise {5}{R}. This cost is reduced by {1} for each instant and sorcery card in your graveyard. (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, discard your hand, then draw three cards.

## Signature Slam
{2}{G} — Instant — uncommon
Put a +1/+1 counter on target creature you control, then each modified creature you control deals damage equal to its power to target creature you don't control. (Equipment, Auras you control, and counters are modifications.)

## Storm King's Thunder
{X}{R}{R}{R} — Instant — mythic
When you next cast an instant or sorcery spell this turn, copy that spell X times. You may choose new targets for the copies.

## Bloodline Recollector // Ancestral Craving
{1}{B} // {B} — Creature — Vampire Warlock // Instant — 2/2 — mythic
At the beginning of each end step, if three or more creatures died this turn, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Target player draws three cards and loses 3 life.

## Momentary Blink
{1}{W} — Instant — common
Exile target creature you control, then return it to the battlefield under its owner's control.
Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Scion of Vitu-Ghazi
{3}{W}{W} — Creature — Elemental — 4/4 — rare
When this creature enters, if you cast it from your hand, create a 1/1 white Bird creature token with flying, then populate. (Create a token that's a copy of a creature token you control.)

## Toph, the Blind Bandit
{2}{G} — Legendary Creature — Human Warrior Ally — */3 — uncommon
When Toph enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
Toph's power is equal to the number of +1/+1 counters on lands you control.

## Fruit of Tizerus
{B} — Sorcery — common
Target player loses 2 life.
Escape—{3}{B}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Omni-Changeling
{3}{U}{U} — Creature — Shapeshifter — 0/0 — uncommon
Changeling (This card is every creature type.)
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
You may have this creature enter as a copy of any creature on the battlefield, except it has changeling.

## Demonic Gifts
{1}{B} — Instant — common
Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield under its owner's control."

## Leonin Battlemage
{3}{W} — Creature — Cat Wizard — 2/3 — uncommon
{T}: Target creature gets +1/+1 until end of turn.
Whenever you cast a spell, you may untap this creature.

## Jeskai Barricade
{1}{W} — Creature — Wall — 0/4 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Defender
When this creature enters, you may return another target creature you control to its owner's hand.

## Bloodthirsty Adversary
{1}{R} — Creature — Vampire — 2/2 — mythic
Haste
When this creature enters, you may pay {2}{R} any number of times. When you pay this cost one or more times, put that many +1/+1 counters on this creature, then exile up to that many target instant and/or sorcery cards with mana value 3 or less from your graveyard and copy them. You may cast any number of the copies without paying their mana costs.

## Greater Gargadon
{9}{R} — Creature — Beast — 9/7 — rare
Suspend 10—{R}
Sacrifice an artifact, creature, or land: Remove a time counter from this card. Activate only if this card is suspended.

## Gandalf the Grey
{3}{U}{R} — Legendary Creature — Avatar Wizard — 3/4 — rare
Whenever you cast an instant or sorcery spell, choose one that hasn't been chosen —
• You may tap or untap target permanent.
• Gandalf deals 3 damage to each opponent.
• Copy target instant or sorcery spell you control. You may choose new targets for the copy.
• Put Gandalf on top of its owner's library.

## Boggart Cursecrafter
{B}{R} — Creature — Goblin Warlock — 2/3 — uncommon
Deathtouch
Whenever another Goblin you control dies, this creature deals 1 damage to each opponent.

## Meren of Clan Nel Toth
{2}{B}{G} — Legendary Creature — Human Shaman — 3/4 — mythic
Whenever another creature you control dies, you get an experience counter.
At the beginning of your end step, choose target creature card in your graveyard. If that card's mana value is less than or equal to the number of experience counters you have, return it to the battlefield. Otherwise, put it into your hand.

## Dross Harvester
{1}{B}{B} — Creature — Horror — 4/4 — rare
Protection from white
At the beginning of your end step, you lose 4 life.
Whenever a creature dies, you gain 2 life.

## Vorinclex, Monstrous Raider
{4}{G}{G} — Legendary Creature — Phyrexian Praetor — 6/6 — mythic
Trample, haste
If you would put one or more counters on a permanent or player, put twice that many of each of those kinds of counters on that permanent or player instead.
If an opponent would put one or more counters on a permanent or player, they put half that many of each of those kinds of counters on that permanent or player instead, rounded down.

## Ral, Izzet Viceroy
{3}{U}{R} — Legendary Planeswalker — Ral — mythic
+1: Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.
−3: Ral deals damage to target creature equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
−8: You get an emblem with "Whenever you cast an instant or sorcery spell, this emblem deals 4 damage to any target and you draw two cards."

## Vedalken Mastermind
{U}{U} — Creature — Vedalken Wizard — 1/2 — uncommon
{U}, {T}: Return target permanent you control to its owner's hand.

## Lecturing Scornmage
{B} — Creature — Human Warlock — 1/1 — uncommon
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, put a +1/+1 counter on this creature.

## Possessed Aven
{2}{U}{U} — Creature — Bird Soldier Horror — 3/3 — rare
Flying
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1, is black, and has "{2}{B}, {T}: Destroy target blue creature."

## Jetfire, Ingenious Scientist // Jetfire, Air Guardian
{4}{U} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 3/4 — mythic
More Than Meets the Eye {3}{U} (You may cast this card converted for {3}{U}.)
Flying
Remove one or more +1/+1 counters from among artifacts you control: Target player adds that much {C}. This mana can't be spent to cast nonartifact spells. Convert Jetfire. // Living metal (During your turn, this Vehicle is also a creature.)
Flying
{U}{U}{U}: Convert Jetfire, then adapt 3. (If it has no +1/+1 counters on it, put three +1/+1 counters on it.)

## Rictus Robber
{3}{B} — Creature — Zombie Rogue — 4/3 — uncommon
When this creature enters, if a creature died this turn, create a 2/2 blue and black Zombie Rogue creature token.
Plot {2}{B} (You may pay {2}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Gossip's Talent
{1}{U} — Enchantment — Class — uncommon
(Gain the next level as a sorcery to add its ability.)
Whenever a creature you control enters, surveil 1.
{1}{U}: Level 2
Whenever you attack, target attacking creature with power 3 or less can't be blocked this turn.
{3}{U}: Level 3
Whenever a creature you control deals combat damage to a player, you may exile it, then return it to the battlefield under its owner's control.

## Vayne's Treachery
{1}{B} — Instant — common
Kicker—Sacrifice an artifact or creature. (You may sacrifice an artifact or creature in addition to any other costs as you cast this spell.)
Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets -6/-6 until end of turn instead.

## Elite Scaleguard
{4}{W} — Creature — Human Soldier — 2/3 — uncommon
When this creature enters, bolster 2. (Choose a creature with the least toughness among creatures you control and put two +1/+1 counters on it.)
Whenever a creature you control with a +1/+1 counter on it attacks, tap target creature defending player controls.

## Doubling Season
{4}{G} — Enchantment — mythic
If an effect would create one or more tokens under your control, it creates twice that many of those tokens instead.
If an effect would put one or more counters on a permanent you control, it puts twice that many of those counters on that permanent instead.

## Bilbo, Thief in the Night
{1}{U} — Legendary Creature — Halfling Rogue — 2/2 — mythic
Spells you cast from anywhere other than your hand cost {1} less to cast.
Whenever Bilbo attacks, you may cast an artifact, instant, or sorcery spell from your graveyard. If an instant or sorcery spell cast this way would be put into your graveyard, exile it instead.

## Yuna, Grand Summoner
{1}{G}{W}{U} — Legendary Creature — Human Cleric — 1/5 — mythic
Grand Summon — {T}: Add one mana of any color. When you next cast a creature spell this turn, that creature enters with two additional +1/+1 counters on it.
Whenever another permanent you control is put into a graveyard from the battlefield, if it had one or more counters on it, you may put that number of +1/+1 counters on target creature.

## Ms. Bumbleflower
{1}{G}{W}{U} — Legendary Creature — Rabbit Citizen — 1/5 — mythic
Vigilance
Whenever you cast a spell, target opponent draws a card. Put a +1/+1 counter on target creature. It gains flying until end of turn. If this is the second time this ability has resolved this turn, you draw two cards.

## Soulflayer
{4}{B}{B} — Creature — Demon — 4/4 — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
If a creature card with flying was exiled with this creature's delve ability, this creature has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, reach, trample, and vigilance.

## Spitting Image
{4}{G/U}{G/U} — Sorcery — rare
Create a token that's a copy of target creature.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Silkguard
{X}{G} — Instant — rare
Put a +1/+1 counter on each of up to X target creatures you control.
Auras, Equipment, and modified creatures you control gain hexproof until end of turn. (Equipment, Auras you control, and counters are modifications.)

## Mizzix's Mastery
{3}{R} — Sorcery — rare
Exile target card that's an instant or sorcery from your graveyard. For each card exiled this way, copy it, and you may cast the copy without paying its mana cost. Exile Mizzix's Mastery.
Overload {5}{R}{R}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Kami of Whispered Hopes
{2}{G} — Creature — Spirit — 1/1 — uncommon
If one or more +1/+1 counters would be put on a permanent you control, that many plus one +1/+1 counters are put on that permanent instead.
{T}: Add X mana of any one color, where X is this creature's power.

## Ozolith, the Shattered Spire
{1}{G} — Legendary Artifact — rare
If one or more +1/+1 counters would be put on an artifact or creature you control, that many plus one +1/+1 counters are put on it instead.
{1}{G}, {T}: Put a +1/+1 counter on target artifact or creature you control. Activate only as a sorcery.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Perrie, the Pulverizer
{1}{G}{W}{U} — Legendary Creature — Rhino Soldier — 3/3 — mythic
When Perrie enters, put a shield counter on target creature. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
Whenever Perrie attacks, target creature you control gains trample and gets +X/+X until end of turn, where X is the number of different kinds of counters among permanents you control.

## Killer Instinct
{4}{R}{G} — Enchantment — rare
At the beginning of your upkeep, reveal the top card of your library. If it's a creature card, put it onto the battlefield. That creature gains haste until end of turn. Sacrifice it at the beginning of the next end step.

## Weaponize the Monsters
{R} — Enchantment — uncommon
{2}, Sacrifice a creature: This enchantment deals 2 damage to any target.

## SP//dr, Piloted by Peni
{3}{W}{U} — Legendary Artifact Creature — Spider Hero — 4/4 — uncommon
Vigilance
When SP//dr enters, put a +1/+1 counter on target creature.
Whenever a modified creature you control deals combat damage to a player, draw a card. (Equipment, Auras you control, and counters are modifications.)

## Storm of Forms
{3}{U} — Instant — rare
When you cast this spell, copy it for each kind of counter among permanents you control. You may choose new targets for the copies.
Return target nonland permanent to its owner's hand.

## Surtland Flinger
{3}{R}{R} — Creature — Giant Berserker — 4/6 — rare
Whenever this creature attacks, you may sacrifice another creature. When you do, this creature deals damage equal to the sacrificed creature's power to any target. If the sacrificed creature was a Giant, this creature deals twice that much damage instead.

## Fake Your Own Death
{1}{B} — Instant — common
Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield tapped under its owner's control and you create a Treasure token." (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Spark Harvest
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature or pay {3}{B}.
Destroy target creature or planeswalker.

## Traxos, Academy Guardian
{3}{U} — Legendary Artifact Creature — Dragon Construct — 1/5 — uncommon
This spell costs {2} less to cast if you've cast a noncreature spell this turn.
Flying, vigilance
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)

## Ephemerate
{W} — Instant — common
Exile target creature you control, then return it to the battlefield under its owner's control.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Season of Loss
{3}{B}{B} — Sorcery — mythic
Choose up to five {P} worth of modes. You may choose the same mode more than once.
{P} — Each player sacrifices a creature of their choice.
{P}{P} — Draw a card for each creature that died under your control this turn.
{P}{P}{P} — Each opponent loses X life, where X is the number of creature cards in your graveyard.

## Invasion of Karsus // Refraction Elemental
{2}{R}{R} — Battle — Siege // Creature — Elemental — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, it deals 3 damage to each creature and each planeswalker. // Ward—Pay 2 life.
Whenever you cast a spell, this creature deals 2 damage to each opponent.

## Seifer Almasy
{3}{R} — Legendary Creature — Human Knight — 3/4 — rare
Whenever a creature you control attacks alone, it gains double strike until end of turn.
Fire Cross — Whenever Seifer Almasy deals combat damage to a player, you may cast target instant or sorcery card with mana value 3 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Tiller of Flesh
{3}{W} — Creature — Phyrexian Knight — 2/4 — uncommon
Whenever you cast a spell that targets one or more permanents, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Endless Evil
{2}{U} — Enchantment — Aura — rare
Enchant creature you control
At the beginning of your upkeep, create a token that's a copy of enchanted creature, except the token is 1/1.
When enchanted creature dies, if that creature was a Horror, return this card to its owner's hand.

## Lulu, Stern Guardian
{2}{U} — Legendary Creature — Human Wizard — 2/3 — rare
Whenever an opponent attacks you, choose target creature attacking you. Put a stun counter on that creature.
{3}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Witch-Maw Nephilim
{G}{W}{U}{B} — Creature — Nephilim — 1/1 — rare
Whenever you cast a spell, you may put two +1/+1 counters on this creature.
Whenever this creature attacks, it gains trample until end of turn if its power is 10 or greater.

## Jace's Sanctum
{3}{U} — Enchantment — rare
Instant and sorcery spells you cast cost {1} less to cast.
Whenever you cast an instant or sorcery spell, scry 1.

## Spoils of Blood
{B} — Instant — rare
Create an X/X black Horror creature token, where X is the number of creatures that died this turn.

## Cabaretti Confluence
{3}{R}{G}{W} — Sorcery — rare
Choose three. You may choose the same mode more than once.
• Create a token that's a copy of target creature you control. It gains haste. Sacrifice it at the beginning of the next end step.
• Exile target artifact or enchantment.
• Creatures target player controls get +1/+1 and gain first strike until end of turn.

## Lotus-Eye Mystics
{3}{W} — Creature — Human Monk — 3/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, return target enchantment card from your graveyard to your hand.

## Long Road Home
{1}{W} — Instant — uncommon
Exile target creature. At the beginning of the next end step, return that card to the battlefield under its owner's control with a +1/+1 counter on it.

## Dragonologist
{2}{U} — Creature — Human Wizard — 1/3 — rare
When this creature enters, look at the top six cards of your library. You may reveal an instant, sorcery, or Dragon card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Untapped Dragons you control have hexproof.

## Miles O'Brien, Transporter Ops
{2}{W} — Legendary Creature — Human Artificer — 3/3 — rare
When Miles O'Brien enters, return up to one other target creature or artifact you control to its owner's hand.
At the beginning of each end step, if a permanent was returned to your hand from the battlefield this turn, draw a card.

## Ovika, Enigma Goliath
{5}{U}{R} — Legendary Creature — Phyrexian Nightmare — 6/6 — rare
Flying
Ward—{3}, Pay 3 life.
Whenever you cast a noncreature spell, create X 1/1 red Phyrexian Goblin creature tokens, where X is the mana value of that spell. They gain haste until end of turn.

## Drake Familiar
{1}{U} — Creature — Drake — 2/1 — common
Flying
When this creature enters, sacrifice it unless you return an enchantment to its owner's hand.

## Hotshot Investigators
{5}{U} — Creature — Vedalken Detective — 4/4 — common
When this creature enters, return up to one other target creature to its owner's hand. If you controlled it, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Planar Guide
{W} — Creature — Human Cleric — 1/1 — rare
{3}{W}, Exile this creature: Exile all creatures. At the beginning of the next end step, return those cards to the battlefield under their owners' control.

## Temporal Tribulation
{2}{U} — Instant — rare
Exile two target permanents you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.
Flashback {5}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Skittering Precursor
{2}{R} — Creature — Eldrazi Drone — 3/3 — uncommon
Devoid (This card has no color.)
Menace
Whenever you sacrifice a nontoken permanent, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

## Jiang Yanggu, Wildcrafter
{2}{G} — Legendary Planeswalker — Yanggu — uncommon
Each creature you control with a +1/+1 counter on it has "{T}: Add one mana of any color."
−1: Put a +1/+1 counter on target creature.

## Species Gorger
{3}{G}{U} — Creature — Frog Beast — 6/6 — uncommon
At the beginning of your upkeep, return a creature you control to its owner's hand.

## Fiery Inscription
{2}{R} — Enchantment — uncommon
When this enchantment enters, the Ring tempts you.
Whenever you cast an instant or sorcery spell, this enchantment deals 2 damage to each opponent.

## Terror Tide
{2}{B}{B} — Sorcery — rare
Fathomless descent — All creatures get -X/-X until end of turn, where X is the number of permanent cards in your graveyard.

## Prismari Pianist
{1}{R}{R} — Creature — Djinn Bard — 2/1 — rare
Whenever you cast an instant or sorcery spell, create a 1/1 blue and red Elemental creature token. If that spell's mana value is 5 or greater, create three of those tokens instead.

## Falkenrath Noble
{3}{B} — Creature — Vampire Noble — 2/2 — uncommon
Flying
Whenever this creature or another creature dies, target player loses 1 life and you gain 1 life.

## Death Bomb
{3}{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Destroy target nonblack creature. It can't be regenerated. Its controller loses 2 life.

## Silumgar Sorcerer
{1}{U}{U} — Creature — Human Wizard Sorcerer — 2/1 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Flying
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, counter target creature spell.

## Lock and Load
{2}{U} — Sorcery — rare
Draw a card, then draw a card for each other instant and sorcery spell you've cast this turn.
Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Cetacean Ops
{3}{U} — Creature — Whale Officer — 3/3 — common
Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Grateful Apparition
{1}{W} — Creature — Spirit — 1/1 — uncommon
Flying
Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Jeskai Elder
{1}{U} — Creature — Human Monk — 1/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.

## Surrakar Spellblade
{1}{U}{U} — Creature — Surrakar — 2/1 — rare
Whenever you cast an instant or sorcery spell, you may put a charge counter on this creature.
Whenever this creature deals combat damage to a player, you may draw X cards, where X is the number of charge counters on it.

## Lion Umbra
{G}{G} — Enchantment — Aura — uncommon
Enchant modified creature (Equipment, Auras its controller controls, and counters are modifications.)
Enchanted creature gets +3/+3 and has reach and vigilance.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Chandra, Acolyte of Flame
{1}{R}{R} — Legendary Planeswalker — Chandra — rare
0: Put a loyalty counter on each red planeswalker you control.
0: Create two 1/1 red Elemental creature tokens. They gain haste. Sacrifice them at the beginning of the next end step.
−2: You may cast target instant or sorcery card with mana value 3 or less from your graveyard. If that spell would be put into your graveyard, exile it instead.

## Host of the Hereafter
{2}{B}{G} — Creature — Zombie Warlock — 2/2 — uncommon
This creature enters with two +1/+1 counters on it.
Whenever this creature or another creature you control dies, if it had counters on it, put its counters on up to one target creature you control.

## Phantom Steed
{3}{U} — Creature — Horse Illusion — 4/3 — rare
Flash
When this creature enters, exile another target creature you control until this creature leaves the battlefield.
Whenever this creature attacks, create a tapped and attacking token that's a copy of the exiled card, except it's an Illusion in addition to its other types. Sacrifice that token at end of combat.

## Inspiration from Beyond
{2}{U} — Sorcery — uncommon
Mill three cards, then return an instant or sorcery card from your graveyard to your hand.
Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Mathise, Surge Channeler
{2}{U} — Legendary Creature — Human Elf Shaman Sorcerer — 1/1 — rare
Whenever you cast an instant or sorcery spell with mana value 3 or greater, roll a d20.
1-9 | Each player draws a card.
10-19 | You draw a card.
20 | Copy that spell. You may choose new targets for the copy.

## Join the Maestros
{4}{B} — Sorcery — common
Casualty 2 (As you cast this spell, you may sacrifice a creature with power 2 or greater. When you do, copy this spell.)
Create a 4/3 black Ogre Warrior creature token.

## Eldritch Pact
{6}{B} — Sorcery — rare
Target player draws X cards and loses X life, where X is the number of cards in their graveyard.

## Infernal Plunge
{R} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Add {R}{R}{R}.

## Severed Strands
{1}{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
You gain life equal to the sacrificed creature's toughness. Destroy target creature an opponent controls.

## Firemind's Foresight
{5}{U}{R} — Instant — rare
Search your library for an instant card with mana value 3, reveal it, and put it into your hand. Then repeat this process for instant cards with mana values 2 and 1. Then shuffle.

## Intermediate Chirography
{1}{B} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
When this Class enters, create a 2/1 white and black Inkling creature token with flying.
{1}{B}: Level 2
Whenever you lose life for the first time each turn, put a +1/+1 counter on target creature you control.
{2}{B}: Level 3
At the beginning of each end step, if a modified creature died under your control this turn, create a 2/1 white and black Inkling creature token with flying. (Equipment, Auras you control, and counters are modifications.)

## Prince of Thralls
{4}{U}{B}{B}{R} — Creature — Demon — 7/7 — mythic
Whenever a permanent an opponent controls is put into a graveyard, put that card onto the battlefield under your control unless that opponent pays 3 life.

## Rionya, Fire Dancer
{3}{R}{R} — Legendary Creature — Human Wizard — 3/4 — rare
At the beginning of combat on your turn, create X tokens that are copies of another target creature you control, where X is one plus the number of instant and sorcery spells you've cast this turn. They gain haste. Exile them at the beginning of the next end step.

## Automated Warfare System
{2}{B} — Artifact Creature — Construct — 2/2 — common
Flying
Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, draw a card.

## Go Ninja Go
{R}{W} — Sorcery — uncommon
Choose one or both —
• Exile target creature you control, then return it to the battlefield under its owner's control.
• Go Ninja Go deals damage equal to the greatest power among creatures you control to target creature an opponent controls.

## Swarm Shambler
{G} — Creature — Fungus Beast — 0/0 — rare
This creature enters with a +1/+1 counter on it.
Whenever a creature you control with a +1/+1 counter on it becomes the target of a spell an opponent controls, create a 1/1 green Insect creature token.
{1}, {T}: Put a +1/+1 counter on this creature.

## Pompous Battlemage // Improvised Act
{R} // {R} — Creature — Goblin Sorcerer // Sorcery — 1/1 — rare
Prowess
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // You may discard a card. If you do, draw a card.

## Ambush Krotiq
{5}{G} — Creature — Insect — 5/5 — common
Trample
When this creature enters, return another creature you control to its owner's hand.

## Resize
{1}{G} — Instant — uncommon
Target creature gets +3/+3 until end of turn.
Recover {1}{G} (When a creature is put into your graveyard from the battlefield, you may pay {1}{G}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

## Rakshasa's Disdain
{2}{U} — Instant — common
Counter target spell unless its controller pays {1} for each card in your graveyard.

## Trickster's Talisman
{U} — Artifact — Equipment — uncommon
Invoke Duplicity — Equipped creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, you may sacrifice Trickster's Talisman. If you do, create a token that's a copy of this creature."
Equip {2}

## Soul Diviner
{U}{B} — Creature — Zombie Wizard — 2/3 — rare
{T}, Remove a counter from an artifact, creature, land, or planeswalker you control: Draw a card.

## Sméagol, Helpful Guide
{1}{B}{G} — Legendary Creature — Halfling Horror — 4/2 — rare
At the beginning of your end step, if a creature died under your control this turn, the Ring tempts you.
Whenever the Ring tempts you, target opponent reveals cards from the top of their library until they reveal a land card. Put that card onto the battlefield tapped under your control and the rest into their graveyard.

## Paradox Engine
{5} — Legendary Artifact — mythic
Whenever you cast a spell, untap all nonland permanents you control.

## Caesar, Legion's Emperor
{1}{R}{W}{B} — Legendary Creature — Human Soldier — 4/4 — mythic
Whenever you attack, you may sacrifice another creature. When you do, choose two —
• Create two 1/1 red and white Soldier creature tokens with haste that are tapped and attacking.
• You draw a card and you lose 1 life.
• Caesar deals damage equal to the number of creature tokens you control to target opponent.

## Guardian of the Forgotten
{3}{W} — Creature — Elephant Warrior — 4/4 — uncommon
Vigilance
Whenever a modified creature you control dies, manifest the top card of your library. (Equipment, Auras you control, and counters are modifications. To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Cornered by Black Mages
{1}{B}{B} — Sorcery — common
Target opponent sacrifices a creature of their choice.
Create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."

## Zephyr Sentinel
{1}{U} — Creature — Human Soldier — 2/1 — uncommon
Flash
Flying
When this creature enters, return up to one other target creature you control to its owner's hand. If it was a Soldier, put a +1/+1 counter on this creature.

## Deepfathom Echo
{2}{G}{U} — Creature — Merfolk Spirit — 4/4 — rare
At the beginning of combat on your turn, this creature explores. Then you may have it become a copy of another creature you control until end of turn. (To have this creature explore, reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Phenomenon Investigators
{2}{U}{B} — Creature — Human Detective — 3/4 — rare
As this creature enters, choose Believe or Doubt.
• Believe — Whenever a nontoken creature you control dies, create a 2/2 black Horror enchantment creature token.
• Doubt — At the beginning of your end step, you may return a nonland permanent you own to your hand. If you do, draw a card.

## Burning Prophet
{1}{R} — Creature — Human Wizard — 1/3 — common
Whenever you cast a noncreature spell, this creature gets +1/+0 until end of turn, then scry 1.

## Inga Rune-Eyes
{3}{U} — Legendary Creature — Human Wizard — 3/3 — uncommon
When Inga Rune-Eyes enters, scry 3.
When Inga Rune-Eyes dies, draw three cards if three or more creatures died this turn.

## Mirkwood Bats
{3}{B} — Creature — Bat — 2/3 — common
Flying
Whenever you create or sacrifice a token, each opponent loses 1 life.

## Valeria Richards, Precocious
{3}{U} — Legendary Creature — Human Scientist Hero — 3/3 — rare
Noncreature spells you cast cost {1} less to cast.
Whenever you cast your first noncreature spell each turn, draw a card.

## Mizzix of the Izmagnus
{2}{U}{R} — Legendary Creature — Goblin Wizard — 2/2 — rare
Whenever you cast an instant or sorcery spell with mana value greater than the number of experience counters you have, you get an experience counter.
Instant and sorcery spells you cast cost {1} less to cast for each experience counter you have.

## Infinite Reflection
{5}{U} — Enchantment — Aura — rare
Enchant creature
When this Aura enters attached to a creature, each other nontoken creature you control becomes a copy of that creature.
Nontoken creatures you control enter as a copy of enchanted creature.

## Stampeding Wildebeests
{2}{G}{G} — Creature — Antelope Beast — 5/4 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
At the beginning of your upkeep, return a green creature you control to its owner's hand.

## Glamdring
{2} — Legendary Artifact — Equipment — mythic
Equipped creature has first strike and gets +1/+0 for each instant and sorcery card in your graveyard.
Whenever equipped creature deals combat damage to a player, you may cast an instant or sorcery spell from your hand with mana value less than or equal to that damage without paying its mana cost.
Equip {3}

## Sin, Unending Cataclysm
{5}{G}{U} — Legendary Creature — Leviathan Avatar — 5/5 — rare
Flying, trample
As Sin enters, remove all counters from any number of artifacts, creatures, and enchantments. Sin enters with X +1/+1 counters on it, where X is twice the number of counters removed this way.
When Sin dies, put its counters on target creature you control, then shuffle this card into its owner's library.

## Electrostatic Infantry
{1}{R} — Creature — Dwarf Wizard — 1/2 — uncommon
Trample
Whenever you cast an instant or sorcery spell, put a +1/+1 counter on this creature.

## Zaffai, Thunder Conductor
{2}{U}{R} — Legendary Creature — Human Shaman — 1/4 — mythic
Magecraft — Whenever you cast or copy an instant or sorcery spell, scry 1. If that spell's mana value is 5 or greater, create a 4/4 blue and red Elemental creature token. If that spell's mana value is 10 or greater, Zaffai deals 10 damage to an opponent chosen at random.

## Saruman, the White Hand
{1}{U}{B}{R} — Legendary Creature — Avatar Wizard — 2/5 — mythic
Whenever you cast a noncreature spell, amass Orcs X, where X is that spell's mana value. (Put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
Goblins and Orcs you control have ward {2}.
