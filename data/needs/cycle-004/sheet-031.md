# Needs reading sheet

Read docs/needs-brief.md first. One answer line per card, in this order:

    Card Name | need: tag, tag | want: tag, tag | why: a short clause

## Tags the engine can match

- `tokens`: Tokens.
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
- `scry`: Scry/surveil sources (computed). Need: payoffs that trigger on scry or surveil.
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
- `mana-sink`: A permanent with a reusable ability costing five or more mana, or X: something to spend spare mana on late.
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
- `sacrifice`: Fodder to sacrifice or creatures dying.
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
- `tribe-<type>`, `card:Exact_Name`, `has:type+mv<=N`, `devotion-W/U/B/R/G`; anything else after a question mark: `?plain words`

# Cards

## Sarkhan, Dragon Ascendant
{1}{R} — Legendary Creature — Human Druid — 2/2 — rare
When Sarkhan enters, you may behold a Dragon. If you do, create a Treasure token. (To behold a Dragon, choose a Dragon you control or reveal a Dragon card from your hand.)
Whenever a Dragon you control enters, put a +1/+1 counter on Sarkhan. Until end of turn, Sarkhan becomes a Dragon in addition to his other types and gains flying.

## Hightide Hermit
{4}{U} — Creature — Crab — 4/4 — common
Defender
When this creature enters, you get {E}{E}{E}{E} (four energy counters).
Pay {E}{E}: This creature can attack this turn as though it didn't have defender.

## Ascending Aven
{2}{U}{U} — Creature — Bird Soldier — 3/2 — common
Flying
This creature can block only creatures with flying.
Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Engulf the Shore
{3}{U} — Instant — rare
Return to their owners' hands all creatures with toughness less than or equal to the number of Islands you control.

## Slayer's Plate
{3} — Artifact — Equipment — rare
Equipped creature gets +4/+2.
Whenever equipped creature dies, if it was a Human, create a 1/1 white Spirit creature token with flying.
Equip {3}

## Ambush Wolf
{2}{G} — Creature — Wolf — 4/2 — common
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, exile up to one target card from a graveyard.

## Telemin Performance
{3}{U}{U} — Sorcery — rare
Target opponent reveals cards from the top of their library until they reveal a creature card. That player puts all noncreature cards revealed this way into their graveyard, then you put the creature card onto the battlefield under your control.

## Thundercloud Shaman
{3}{R}{R} — Creature — Giant Shaman — 4/4 — uncommon
When this creature enters, it deals damage equal to the number of Giants you control to each non-Giant creature.

## Arlinn's Wolf
{2}{G} — Creature — Wolf — 3/2 — common
This creature can't be blocked by creatures with power 2 or less.

## Spock, Logical Choice
{3}{U}{U} — Legendary Creature — Vulcan Human Scientist — 3/5 — mythic
Vigilance (Attacking doesn't cause this creature to tap.)
{T}: Draw a card.

## Capricopian
{X}{G} — Creature — Goat Hydra — 0/0 — rare
This creature enters with X +1/+1 counters on it.
{2}: Put a +1/+1 counter on this creature, then you may reselect which player this creature is attacking. Only the player this creature is attacking may activate this ability and only during the declare attackers step. (It can't attack its controller.)

## Leyline of Punishment
{2}{R}{R} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
Players can't gain life.
Damage can't be prevented.

## Ao, the Dawn Sky
{3}{W}{W} — Legendary Creature — Dragon Spirit — 5/4 — mythic
Flying, vigilance
When Ao dies, choose one —
• Look at the top seven cards of your library. Put any number of nonland permanent cards with total mana value 4 or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.
• Put two +1/+1 counters on each permanent you control that's a creature or Vehicle.

## Jaded Sell-Sword
{3}{R} — Creature — Dragon Warrior — 4/3 — common
When this creature enters, if mana from a Treasure was spent to cast it, it gains first strike and haste until end of turn.

## Exhibition Tidecaller
{U} — Creature — Djinn Wizard — 0/2 — rare
Opus — Whenever you cast an instant or sorcery spell, target player mills three cards. If five or more mana was spent to cast that spell, that player mills ten cards instead.

## Enduring Curiosity
{2}{U}{U} — Enchantment Creature — Cat Glimmer — 4/3 — rare
Flash
Whenever a creature you control deals combat damage to a player, draw a card.
When Enduring Curiosity dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

## Magnify
{G} — Instant — common
All creatures get +1/+1 until end of turn.

## The Reality Chip
{1}{U} — Legendary Artifact Creature — Equipment Jellyfish — 0/4 — rare
You may look at the top card of your library any time.
As long as The Reality Chip is attached to a creature, you may play lands and cast spells from the top of your library.
Reconfigure {2}{U} ({2}{U}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Tranquil Landscape
(no cost) — Land — common
{T}: Add {C}.
{T}, Sacrifice this land: Search your library for a basic Forest, Plains, or Island card, put it onto the battlefield tapped, then shuffle.
Cycling {G}{W}{U} ({G}{W}{U}, Discard this card: Draw a card.)

## Insolence
{2}{R} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature becomes tapped, this Aura deals 2 damage to that creature's controller.

## War Horn
{3} — Artifact — uncommon
Attacking creatures you control get +1/+0.

## Karametra, God of Harvests
{3}{G}{W} — Legendary Enchantment Creature — God — 6/7 — mythic
Indestructible
As long as your devotion to green and white is less than seven, Karametra isn't a creature.
Whenever you cast a creature spell, you may search your library for a Forest or Plains card, put it onto the battlefield tapped, then shuffle.

## Greenwheel Liberator
{1}{G} — Creature — Elf Warrior — 2/1 — rare
Revolt — This creature enters with two +1/+1 counters on it if a permanent left the battlefield under your control this turn.

## Curious Herd
{3}{G} — Instant — rare
Choose target opponent. You create X 3/3 green Beast creature tokens, where X is the number of artifacts that player controls.

## Quilled Wolf
{1}{G} — Creature — Wolf — 2/2 — common
{5}{G}: This creature gets +4/+4 until end of turn.

## Refute
{1}{U}{U} — Instant — common
Counter target spell. Draw a card, then discard a card.

## The Howling Abomination
{3}{R}{G} — Legendary Creature — Human Beast Warrior — 5/5 — rare
Haste
The Howling Abomination has trample as long as you've cast three or more spells this turn.
Whenever The Howling Abomination becomes the target of a spell, it gets +2/+2 until end of turn and deals 2 damage to each opponent.

## Will of the All-Hunter
{1}{W} — Instant — uncommon
Target creature gets +2/+2 until end of turn. If it's blocking, instead put two +1/+1 counters on it.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Elvish Spirit Guide
{2}{G} — Creature — Elf Spirit — 2/2 — uncommon
Exile this card from your hand: Add {G}.

## Annihilating Glare
{B} — Sorcery — common
As an additional cost to cast this spell, pay {4} or sacrifice an artifact or creature.
Destroy target creature or planeswalker.

## Dreamdrinker Vampire
{1}{B} — Creature — Vampire — 2/1 — common
Lifelink
{1}{B}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
Whenever one or more +1/+1 counters are put on this creature, it gains menace until end of turn.

## Flailing Ogre
{2}{R} — Creature — Ogre — 3/3 — uncommon
{1}: This creature gets +1/+1 until end of turn. Any player may activate this ability.
{1}: This creature gets -1/-1 until end of turn. Any player may activate this ability.

## Summit Intimidator
{3}{R} — Creature — Yeti — 4/3 — common
Reach
When this creature enters, target creature can't block this turn.

## Tenth District Legionnaire
{R}{W} — Creature — Human Soldier — 2/2 — common
Haste
Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature, then scry 1.

## Incisor Glider
{1}{W} — Artifact Creature — Phyrexian Construct — 1/3 — common
Flying
Corrupted — Whenever this creature attacks, if an opponent has three or more poison counters, creatures you control get +1/+1 until end of turn.

## Virulent Wound
{B} — Instant — common
Put a -1/-1 counter on target creature. When that creature dies this turn, its controller gets a poison counter.

## Angelic Cub
{1}{W} — Creature — Cat Angel — 1/1 — uncommon
Whenever this creature becomes the target of a spell or ability for the first time each turn, put a +1/+1 counter on it.
As long as this creature has three or more +1/+1 counters on it, it has flying.

## Demon of Loathing
{5}{B}{B} — Creature — Demon — 7/7 — rare
Flying, trample
Whenever this creature deals combat damage to a player, that player sacrifices a creature of their choice.

## Mortal Combat
{2}{B}{B} — Enchantment — rare
At the beginning of your upkeep, if twenty or more creature cards are in your graveyard, you win the game.

## Cast into Darkness
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -2/-0 and can't block.

## Ghirapur Orrery
{4} — Artifact — rare
Each player may play an additional land on each of their turns.
At the beginning of each player's upkeep, if that player has no cards in hand, that player draws three cards.

## Death-Hood Cobra
{1}{G} — Creature — Phyrexian Snake — 2/2 — common
{1}{G}: This creature gains reach until end of turn.
{1}{G}: This creature gains deathtouch until end of turn.

## Brightflame
{X}{R}{R}{W}{W} — Sorcery — rare
Radiance — Brightflame deals X damage to target creature and each other creature that shares a color with it. You gain life equal to the damage dealt this way.

## Sludge Strider
{1}{W}{U}{B} — Artifact Creature — Insect — 3/3 — uncommon
Whenever another artifact you control enters or leaves the battlefield, you may pay {1}. If you do, target player loses 1 life and you gain 1 life.

## Back from the Brink
{4}{U}{U} — Enchantment — rare
Exile a creature card from your graveyard and pay its mana cost: Create a token that's a copy of that card. Activate only as a sorcery.

## Liliana's Indignation
{X}{B} — Sorcery — uncommon
Mill X cards. Target player loses 2 life for each creature card put into your graveyard this way.

## Silverquill Command
{2}{W}{B} — Sorcery — rare
Choose two —
• Target creature gets +3/+3 and gains flying until end of turn.
• Return target creature card with mana value 2 or less from your graveyard to the battlefield.
• Target player draws a card and loses 1 life.
• Target opponent sacrifices a creature of their choice.

## Springmane Cervin
{2}{G} — Creature — Elk — 3/2 — common
When this creature enters, you gain 2 life.

## Hero of the Winds
{3}{W} — Creature — Human Soldier — 1/4 — uncommon
Flying
Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

## Keen Duelist
{1}{B} — Creature — Human Wizard — 2/2 — rare
At the beginning of your upkeep, you and target opponent each reveal the top card of your library. You each lose life equal to the mana value of the card revealed by the other player. You each put the card you revealed into your hand.

## The Needs of the Many
{1}{W} — Instant — rare
As an additional cost to cast this spell, sacrifice a creature.
Creatures you control gain hexproof and indestructible until end of turn. You gain hexproof until end of turn. Prevent all damage that would be dealt to you this turn. Exile The Needs of the Many.

## Flamekin Spitfire
{1}{R} — Creature — Elemental Shaman — 1/1 — uncommon
{3}{R}: This creature deals 1 damage to any target.

## Tresserhorn Skyknight
{5}{B}{B} — Creature — Zombie Knight — 5/3 — uncommon
Flying
Prevent all damage that would be dealt to this creature by creatures with first strike.

## Flitwing, Lyev Detective
{2}{U} — Legendary Creature — Faerie Detective — 1/1 — rare
Flying
If you would create one or more tokens, you may create that many Clue tokens instead. (They're artifacts with "{2}, Sacrifice this token: Draw a card.")

## Banners Raised
{R} — Instant — common
Creatures you control get +1/+0 until end of turn.

## Sauron, the Dark Lord
{3}{U}{B}{R} — Legendary Creature — Avatar Horror — 7/6 — mythic
Ward—Sacrifice a legendary artifact or legendary creature.
Whenever an opponent casts a spell, amass Orcs 1.
Whenever an Army you control deals combat damage to a player, the Ring tempts you.
Whenever the Ring tempts you, you may discard your hand. If you do, draw four cards.

## Coercive Recruiter
{4}{R} — Creature — Orc Pirate — 4/3 — rare
Whenever this creature or another Pirate you control enters, gain control of target creature until end of turn. Untap that creature. Until end of turn, it gains haste and becomes a Pirate in addition to its other types.

## Nashi, Moon's Legacy
{B}{G}{U} — Legendary Creature — Rat Shaman — 3/4 — rare
Menace, ward {1}
Whenever Nashi attacks, exile up to one target legendary or Rat card from your graveyard and copy it. You may cast the copy. (You still pay its costs. A copy of a permanent spell becomes a token.)

## Cabal Stronghold
(no cost) — Land — rare
{T}: Add {C}.
{3}, {T}: Add {B} for each basic Swamp you control.

## Give No Ground
{3}{W} — Instant — uncommon
Target creature gets +2/+6 until end of turn and can block any number of creatures this turn.

## Time and Tide
{U}{U} — Instant — uncommon
Simultaneously, all phased-out creatures phase in and all creatures with phasing phase out.

## Bartz and Boko
{3}{G}{G} — Legendary Creature — Human Bird — 4/3 — rare
Affinity for Birds (This spell costs {1} less to cast for each Bird you control.)
When Bartz and Boko enters, each other Bird you control deals damage equal to its power to target creature an opponent controls.

## Assault // Battery
{R} // {3}{G} — Sorcery // Sorcery — uncommon
Assault deals 2 damage to any target. // Create a 3/3 green Elephant creature token.

## Rogues' Gallery
{2}{B} — Sorcery — uncommon
For each color, return up to one target creature card of that color from your graveyard to your hand.

## Pearl Shard
{3} — Artifact — uncommon
{3}, {T} or {W}, {T}: Prevent the next 2 damage that would be dealt to any target this turn.

## Saprazzan Outrigger
{3}{U} — Creature — Merfolk — 5/5 — common
When this creature attacks or blocks, put it on top of its owner's library at end of combat.

## Adrenaline Jockey
{2}{R} — Creature — Minotaur Pilot — 3/3 — uncommon
Whenever a player casts a spell, if it's not their turn, this creature deals 4 damage to them.
Whenever you activate an exhaust ability, put a +1/+1 counter on this creature.

## Strength of Lunacy
{1}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+1 and has protection from white.
Madness {B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Ritual Guardian
{2}{W} — Creature — Human Soldier — 3/2 — common
Coven — At the beginning of combat on your turn, if you control three or more creatures with different powers, this creature gains lifelink until end of turn.

## Gaea's Protector
{3}{G} — Creature — Elemental Warrior — 4/2 — common
This creature must be blocked if able.

## Wash Away
{U} — Instant — uncommon
Cleave {1}{U}{U} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Counter target spell [that wasn't cast from its owner's hand].

## Venom's Hunger
{4}{B} — Sorcery — common
This spell costs {2} less to cast if you control a Villain.
Destroy target creature. You gain 2 life.

## Aurora Phoenix
{4}{R}{R} — Creature — Phoenix — 5/3 — rare
Flying
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Whenever you cast a spell with cascade, return this card from your graveyard to your hand.

## Great Teacher's Decree
{3}{W} — Sorcery — uncommon
Creatures you control get +2/+1 until end of turn.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Lavabrink Floodgates
{3}{R} — Artifact — rare
{T}: Add {R}{R}.
At the beginning of each player's upkeep, that player may put a doom counter on this artifact or remove a doom counter from it. Then if it has three or more doom counters on it, sacrifice this artifact. When you do, it deals 6 damage to each creature.

## Soul-Strike Technique
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has vigilance.
When enchanted creature dies, manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Tinybones, Bauble Burglar
{1}{B} — Legendary Creature — Skeleton Rogue — 1/3 — rare
Whenever an opponent discards a card, exile it from their graveyard with a stash counter on it.
During your turn, you may play cards you don't own with stash counters on them from exile, and mana of any type can be spent to cast those spells.
{3}{B}, {T}: Each opponent discards a card. Activate only as a sorcery.

## Lion Sash
{1}{W} — Artifact Creature — Equipment Cat — 1/1 — rare
{W}: Exile target card from a graveyard. If it was a permanent card, put a +1/+1 counter on this permanent.
Equipped creature gets +1/+1 for each +1/+1 counter on this Equipment.
Reconfigure {2} ({2}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Carnifex Demon
{4}{B}{B} — Creature — Phyrexian Demon — 6/6 — rare
Flying
This creature enters with two -1/-1 counters on it.
{B}, Remove a -1/-1 counter from this creature: Put a -1/-1 counter on each other creature.

## Lamentation
{5}{B} — Creature — Elemental Incarnation — 5/4 — rare
When this creature enters, destroy target creature an opponent controls. You gain 3 life.
Encore {6}{B}{B} ({6}{B}{B}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Dawn Evangel
{2}{W} — Enchantment Creature — Human Cleric — 2/3 — uncommon
Whenever a creature dies, if an Aura you controlled was attached to it, return target creature card with mana value 2 or less from your graveyard to your hand.

## Third Path Iconoclast
{U}{R} — Creature — Human Monk — 2/1 — uncommon
Whenever you cast a noncreature spell, create a 1/1 colorless Soldier artifact creature token.

## Stronghold Confessor
{B} — Creature — Human Cleric — 1/1 — common
Kicker {3} (You may pay an additional {3} as you cast this spell.)
Menace (This creature can't be blocked except by two or more creatures.)
If this creature was kicked, it enters with two +1/+1 counters on it.

## Lavastep Raider
{R} — Creature — Goblin Warrior — 1/2 — common
{2}{R}: This creature gets +2/+0 until end of turn.

## Sigarda's Summons
{4}{W}{W} — Enchantment — rare
Creatures you control with +1/+1 counters on them have base power and toughness 4/4, have flying, and are Angels in addition to their other types.

## Chandra, the Firebrand
{3}{R} — Legendary Planeswalker — Chandra — mythic
+1: Chandra deals 1 damage to any target.
−2: When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
−6: Chandra deals 6 damage to each of up to six targets.

## Quill-Slinger Boggart
{3}{B} — Creature — Goblin Warrior — 3/2 — common
Whenever a player casts a Kithkin spell, you may have target player lose 1 life.

## Plated Sliver
{W} — Creature — Sliver — 1/1 — common
All Sliver creatures get +0/+1.

## Dictate of Karametra
{3}{G}{G} — Enchantment — rare
Flash
Whenever a player taps a land for mana, that player adds one mana of any type that land produced.

## Wriggling Grub
{1}{B} — Creature — Worm — 1/1 — uncommon
When this creature dies, create two 1/1 black and green Worm creature tokens.

## Mole Man, Moloid Master
{2}{G} — Legendary Creature — Human Villain — 1/1 — rare
You may play lands from your graveyard.
Landfall — Whenever a land you control enters, create a 1/1 green Minion creature token named Moloid with "Whenever this token attacks, you may mill a card."

## Loxodon Mender
{5}{W} — Creature — Elephant Cleric — 3/3 — common
{W}, {T}: Regenerate target artifact.

## Veteran Adventurer
{5}{G} — Creature — Human — 5/5 — uncommon
Veteran Adventurer is also a Cleric, Rogue, Warrior, and Wizard.
This spell costs {1} less to cast for each creature in your party.
Vigilance

## Blademane Baku
{1}{R} — Creature — Spirit — 1/1 — common
Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
{1}, Remove X ki counters from this creature: For each counter removed, this creature gets +2/+0 until end of turn.

## Thran Forge
{3} — Artifact — uncommon
{2}: Until end of turn, target nonartifact creature gets +1/+0 and becomes an artifact in addition to its other types.

## Incursion Specialist
{1}{U} — Creature — Human Wizard — 1/3 — uncommon
Whenever you cast your second spell each turn, this creature gets +2/+0 until end of turn and can't be blocked this turn.

## Sporogenic Infection
{1}{B} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, target player sacrifices a creature of their choice other than enchanted creature.
When enchanted creature is dealt damage, destroy it.

## Snowslope Hunter
{2}{R} — Creature — Goblin Ranger — 2/3 — uncommon
Sacrifice another creature or artifact: Exile the top card of your library. You may play it until the end of your next turn. Activate only during your turn and only once each turn.

## Oltec Cloud Guard
{3}{W} — Creature — Human Soldier — 3/2 — common
Flying
When this creature enters, create a 1/1 colorless Gnome artifact creature token.

## Ranger-Captain of Eos
{1}{W}{W} — Creature — Human Soldier Ranger — 3/3 — mythic
When this creature enters, you may search your library for a creature card with mana value 1 or less, reveal it, put it into your hand, then shuffle.
Sacrifice this creature: Your opponents can't cast noncreature spells this turn.

## Northampton Farm
(no cost) — Land — rare
{T}: Add {C}.
{1}, {T}: Exile target creature you own.
{2}, {T}, Sacrifice this land: Return a creature card exiled with this land to the battlefield under your control. Return each other card exiled with this land to its owner's hand.

## Aphetto Grifter
{2}{U} — Creature — Human Wizard — 1/1 — uncommon
Tap two untapped Wizards you control: Tap target permanent.

## Ashiok, Wicked Manipulator
{3}{B}{B} — Legendary Planeswalker — Ashiok — mythic
If you would pay life while your library has at least that many cards in it, exile that many cards from the top of your library instead.
+1: Look at the top two cards of your library. Exile one of them and put the other into your hand.
−2: Create two 1/1 black Nightmare creature tokens with "At the beginning of combat on your turn, if a card was put into exile this turn, put a +1/+1 counter on this token."
−7: Target player exiles the top X cards of their library, where X is the total mana value of cards you own in exile.

## Battering Wurm
{6}{G} — Creature — Wurm — 4/3 — uncommon
Bloodthirst 1 (If an opponent was dealt damage this turn, this creature enters with a +1/+1 counter on it.)
Creatures with power less than this creature's power can't block it.

## Mischief and Mayhem
{4}{G} — Sorcery — uncommon
Up to two target creatures each get +4/+4 until end of turn.

## Delver's Torch
{1}{W} — Artifact — Equipment — common
Equipped creature gets +1/+1.
Whenever equipped creature attacks, venture into the dungeon. (Enter the first room or advance to the next room.)
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Altar of the Brood
{1} — Artifact — rare
Whenever another permanent you control enters, each opponent mills a card.

## Ivy, Gleeful Spellthief
{G}{U} — Legendary Creature — Faerie Rogue — 2/1 — rare
Flying
Whenever a player casts a spell that targets only a single creature other than Ivy, you may copy that spell. The copy targets Ivy. (A copy of an Aura spell becomes a token.)

## Draconic Destiny
{1}{R}{R} — Enchantment — Aura — mythic
Enchant creature
Enchanted creature gets +1/+1 and has flying, haste, and "{1}: This creature gets +1/+0 until end of turn." It's a Dragon in addition to its other types.
When enchanted creature dies, return this card to its owner's hand.

## Reverent Silence
{3}{G} — Sorcery — common
If you control a Forest, rather than pay this spell's mana cost, you may have each other player gain 6 life.
Destroy all enchantments.

## Charmed Sleep
{1}{U}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Rakdos Firewheeler
{B}{B}{R}{R} — Creature — Human Rogue — 4/3 — uncommon
When this creature enters, it deals 2 damage to target opponent and 2 damage to up to one target creature or planeswalker.

## Sygg's Command
{1}{W}{U} — Kindred Sorcery — Merfolk — rare
Choose two —
• Create a token that's a copy of target Merfolk you control.
• Creatures target player controls gain lifelink until end of turn.
• Target player draws a card.
• Tap target creature. Put a stun counter on it.

## Aphotic Wisps
{B} — Instant — common
Target creature becomes black and gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)
Draw a card.

## Ronin, Shadow Stalker
{2}{B} — Legendary Creature — Human Rogue Hero — 3/3 — uncommon
Pay 2 life: Add two mana of any one color. Spend this mana only to cast Equipment spells or activate equip abilities. Activate only once each turn.
{T}, Sacrifice an Equipment attached to Ronin: Target creature gets -4/-4 until end of turn. Activate only as a sorcery.

## Icatian Priest
{W} — Creature — Human Cleric — 1/1 — uncommon
{1}{W}{W}: Target creature gets +1/+1 until end of turn.

## Rain of Thorns
{4}{G}{G} — Sorcery — uncommon
Choose one or more —
• Destroy target artifact.
• Destroy target enchantment.
• Destroy target land.

## Dirty Wererat
{3}{B} — Creature — Human Rat Minion — 2/3 — common
{B}, Discard a card: Regenerate this creature.
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +2/+2 and can't block.

## Putrid Warrior
{W}{B} — Creature — Zombie Soldier Warrior — 2/2 — common
Whenever this creature deals damage, choose one —
• Each player loses 1 life.
• Each player gains 1 life.

## Caught in the Brights
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
When a Vehicle you control attacks, exile enchanted creature.

## Marwyn, the Clearcutter
{R} — Legendary Creature — Elf Warrior — 2/1 — uncommon
{2}, {T}, Sacrifice an artifact or land: Draw a card.

## Mirkwood Pathmaker
{2}{G} — Creature — Elf Ranger — */* — uncommon
Mirkwood Pathmaker's power and toughness are each equal to the number of lands you control.

## Raking Canopy
{1}{G}{G} — Enchantment — uncommon
Whenever a creature with flying attacks you, this enchantment deals 4 damage to it.

## Candlelight Vigil
{3}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+2 and has vigilance.

## Moonlight Hunt
{1}{G} — Instant — uncommon
Choose target creature you don't control. Each creature you control that's a Wolf or a Werewolf deals damage equal to its power to that creature.

## Glóin the Mighty // Easy Pickings
{3}{R} // {2}{R} — Legendary Creature — Dwarf Warrior // Sorcery — Adventure — 4/3 — uncommon
At the beginning of your first main phase, add {R}{R}. // Easy Pickings deals 1 damage to each creature your opponents control. (Then exile this card. You may cast the creature later from exile.)

## Astral Wingspan
{4}{U} — Enchantment — Aura — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Enchant creature
When this Aura enters, draw a card.
Enchanted creature gets +2/+2 and has flying.

## Urborg Stalker
{3}{B} — Creature — Horror — 2/4 — rare
At the beginning of each player's upkeep, if that player controls a nonblack, nonland permanent, this creature deals 1 damage to that player.

## Worlds Within Worlds
{5}{G}{U} — Sorcery — rare
Exile all creatures. Each player may put any number of creature cards from their hand onto the battlefield. Then put all cards exiled this way into their owners' hands. Exile Worlds Within Worlds.

## Gliding Licid
{2}{U} — Creature — Licid — 2/2 — uncommon
{U}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {U} to end this effect.
Enchanted creature has flying.

## Liar's Pendulum
{1} — Artifact — rare
{2}, {T}: Choose a card name. Target opponent guesses whether a card with that name is in your hand. You may reveal your hand. If you do and your opponent guessed wrong, draw a card.

## Rites of Flourishing
{2}{G} — Enchantment — rare
At the beginning of each player's draw step, that player draws an additional card.
Each player may play an additional land on each of their turns.

## Taoist Mystic
{2}{G} — Creature — Human Mystic — 2/2 — rare
This creature can't be blocked by creatures with horsemanship.

## Slithermuse
{2}{U}{U} — Creature — Elemental — 3/3 — rare
When this creature leaves the battlefield, choose an opponent. If that player has more cards in hand than you, draw cards equal to the difference.
Evoke {3}{U} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Ore-Rich Stalactite // Cosmium Catalyst
{1}{R} — Artifact // Artifact — rare
{T}: Add {R}. Spend this mana only to cast an instant or sorcery spell.
Craft with four or more red instant and/or sorcery cards {3}{R}{R} ({3}{R}{R}, Exile this artifact, Exile the four or more from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // {1}{R}, {T}: Choose an exiled card used to craft this artifact at random. You may cast that card without paying its mana cost.

## Opaline Unicorn
{3} — Artifact Creature — Unicorn — 1/2 — common
{T}: Add one mana of any color.

## Avatar of Fury
{6}{R}{R} — Creature — Avatar — 6/6 — rare
If an opponent controls seven or more lands, this spell costs {6} less to cast.
Flying
{R}: This creature gets +1/+0 until end of turn.

## Gild
{3}{B} — Sorcery — rare
Exile target creature. Create a Gold token. (It's an artifact with "Sacrifice this token: Add one mana of any color.")

## Bog Hoodlums
{5}{B} — Creature — Goblin Warrior — 4/1 — common
This creature can't block.
When this creature enters, clash with an opponent. If you win, put a +1/+1 counter on this creature. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Horrid Shadowspinner
{1}{U}{B} — Creature — Horror — 2/3 — uncommon
Lifelink
Whenever this creature attacks, you may draw cards equal to its power. If you do, discard that many cards.

## Avenge
{4}{W}{W} — Sorcery — rare
This spell costs {2} less to cast if a player attacked you during their last turn.
Destroy all creatures. You gain 1 life for each creature destroyed this way.

## Pact of the Serpent
{1}{B}{B} — Sorcery — rare
Choose a creature type. Target player draws X cards and loses X life, where X is the number of creatures they control of the chosen type.

## Nyx Herald
{2}{G} — Enchantment Creature — Centaur Shaman — 2/3 — uncommon
At the beginning of combat on your turn, target enchanted creature or enchantment creature you control gets +1/+1 and gains trample until end of turn.

## Dire Undercurrents
{3}{U/B}{U/B} — Enchantment — rare
Whenever a blue creature you control enters, you may have target player draw a card.
Whenever a black creature you control enters, you may have target player discard a card.

## Forum Filibuster
{3}{W}{W} — Enchantment — rare
At the beginning of your upkeep, create a 2/1 white and black Inkling creature token with flying. When you do, return up to one target Aura or Equipment card from your graveyard to the battlefield attached to that token.

## Wreath of Geists
{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +X/+X, where X is the number of creature cards in your graveyard.

## Battle Strain
{1}{R} — Enchantment — uncommon
Whenever a creature blocks, this enchantment deals 1 damage to that creature's controller.

## Darksteel Reactor
{4} — Artifact — rare
Indestructible (Effects that say "destroy" don't destroy this artifact.)
At the beginning of your upkeep, you may put a charge counter on this artifact.
When this artifact has twenty or more charge counters on it, you win the game.

## Three Dog, Galaxy News DJ
{1}{R}{W} — Legendary Creature — Human Bard — 1/5 — rare
Whenever you attack, you may pay {2} and sacrifice an Aura attached to Three Dog. When you sacrifice an Aura this way, for each other attacking creature you control, create a token that's a copy of that Aura attached to that creature.

## Sothera, the Supervoid
{2}{B}{B} — Legendary Enchantment — mythic
Whenever a creature you control dies, each opponent chooses a creature they control and exiles it.
At the beginning of your end step, if a player controls no creatures, sacrifice Sothera, then put a creature card exiled with it onto the battlefield under your control with two additional +1/+1 counters on it.

## Flay
{3}{B} — Sorcery — common
Target player discards a card at random. Then that player discards another card at random unless they pay {1}.

## Sanctum Guardian
{1}{W}{W} — Creature — Human Cleric — 1/4 — uncommon
Sacrifice this creature: The next time a source of your choice would deal damage to any target this turn, prevent that damage.

## Hawkeye, Master Marksman
{1}{R} — Legendary Creature — Human Archer Hero — 2/2 — rare
Reach, first strike
Trick Arrows — Whenever Hawkeye becomes tapped, you may pay {1} up to three times. When you do, choose up to that many —
• Net — Target creature can't block this turn.
• Explosive — Hawkeye deals 2 damage to target player.
• Boomerang — Discard a card, then draw a card.

## Bishop of the Bloodstained
{3}{B}{B} — Creature — Vampire Cleric — 3/3 — uncommon
When this creature enters, target opponent loses 1 life for each Vampire you control.

## Jedit Ojanen of Efrava
{3}{G}{G}{G} — Legendary Creature — Cat Warrior — 5/5 — rare
Forestwalk (This creature can't be blocked as long as defending player controls a Forest.)
Whenever Jedit Ojanen attacks or blocks, create a 2/2 green Cat Warrior creature token with forestwalk.

## Dwarven Warriors
{2}{R} — Creature — Dwarf Warrior — 1/1 — common
{T}: Target creature with power 2 or less can't be blocked this turn.

## Confound
{1}{U} — Instant — common
Counter target spell that targets a creature.
Draw a card.

## Servant of Volrath
{2}{B} — Creature — Minion — 3/3 — common
When this creature leaves the battlefield, sacrifice a creature.

## Day of Judgment
{2}{W}{W} — Sorcery — rare
Destroy all creatures.

## Fathom Feeder
{U}{B} — Creature — Eldrazi Drone — 1/1 — rare
Devoid (This card has no color.)
Deathtouch
Ingest (Whenever this creature deals combat damage to a player, that player exiles the top card of their library.)
{3}{U}{B}: Draw a card. Each opponent exiles the top card of their library.

## Mardu Strike Leader
{2}{B} — Creature — Human Warrior — 3/2 — rare
Whenever this creature attacks, create a 2/1 black Warrior creature token.
Dash {3}{B} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Gather the Pack
{1}{G} — Sorcery — uncommon
Reveal the top five cards of your library. You may put a creature card from among them into your hand. Put the rest into your graveyard.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, put up to two creature cards from among the revealed cards into your hand instead of one.

## Gingerbrute
{1} — Artifact Creature — Food Golem — 1/1 — common
Haste (This creature can attack and {T} as soon as it comes under your control.)
{1}: This creature can't be blocked this turn except by creatures with haste.
{2}, {T}, Sacrifice this creature: You gain 3 life.

## Sorcerer Class
{U}{R} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
When this Class enters, draw two cards, then discard two cards.
{U}{R}: Level 2
Creatures you control have "{T}: Add {U} or {R}. Spend this mana only to cast an instant or sorcery spell or to gain a Class level."
{3}{U}{R}: Level 3
Whenever you cast an instant or sorcery spell, that spell deals damage to each opponent equal to the number of instant and sorcery spells you've cast this turn.

## Corpsejack Menace
{2}{B}{G} — Creature — Fungus — 4/4 — rare
If one or more +1/+1 counters would be put on a creature you control, twice that many +1/+1 counters are put on it instead.

## Plague Reaver
{2}{B} — Creature — Beast — 6/5 — rare
At the beginning of your end step, sacrifice each other creature you control.
Discard two cards, Sacrifice this creature: Choose target opponent. Return this creature to the battlefield under that player's control at the beginning of their next upkeep.

## Goblin-town Flunkies
{1}{R} — Creature — Goblin Soldier — 1/1 — common
Haste
When this creature enters, amass Goblins 1. (Put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

## Skyscribing
{X}{U}{U} — Sorcery — uncommon
Each player draws X cards.
Forecast — {2}{U}, Reveal this card from your hand: Each player draws a card. (Activate only during your upkeep and only once each turn.)

## Nyxborn Rollicker
{R} — Enchantment Creature — Satyr — 1/1 — common
Bestow {1}{R} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Enchanted creature gets +1/+1.

## Undercity Shade
{4}{B} — Creature — Shade — 1/1 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
{B}: This creature gets +1/+1 until end of turn.

## Stunt Double
{3}{U} — Creature — Shapeshifter — 0/0 — rare
Flash
You may have this creature enter as a copy of any creature on the battlefield.

## Wandering Stream
{2}{G} — Sorcery — common
Domain — You gain 2 life for each basic land type among lands you control.

## Deepcavern Imp
{2}{B} — Creature — Imp Rebel — 2/2 — common
Flying, haste
Echo—Discard a card. (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

## The Notary Hobbits
{3}{G}{G} — Legendary Creature — Halfling Advisor — 1/1 — rare
When The Notary Hobbits enter, if they're not a token, create two tokens that are copies of them, except the tokens aren't legendary.
{T}: Add {C} for each Halfling you control.

## Resupply
{5}{W} — Instant — common
You gain 6 life.
Draw a card.

## Riverguard's Reflexes
{1}{W} — Instant — common
Target creature gets +2/+2 and gains first strike until end of turn. Untap it.

## Skull Collector
{1}{B}{B} — Creature — Ogre Warrior — 3/3 — uncommon
At the beginning of your upkeep, return a black creature you control to its owner's hand.
{1}{B}: Regenerate this creature.

## Stromkirk Occultist
{2}{R} — Creature — Vampire Horror — 3/2 — uncommon
Trample
Whenever this creature deals combat damage to a player, exile the top card of your library. Until end of turn, you may play that card.
Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Fortune, Loyal Steed
{2}{W} — Legendary Creature — Beast Mount — 2/4 — rare
When Fortune enters, scry 2.
Whenever Fortune attacks while saddled, at end of combat, exile it and up to one creature that saddled it this turn, then return those cards to the battlefield under their owner's control.
Saddle 1

## Ana Battlemage
{2}{G} — Creature — Human Wizard — 2/2 — uncommon
Kicker {2}{U} and/or {1}{B} (You may pay an additional {2}{U} and/or {1}{B} as you cast this spell.)
When this creature enters, if it was kicked with its {2}{U} kicker, target player discards three cards.
When this creature enters, if it was kicked with its {1}{B} kicker, tap target untapped creature and that creature deals damage equal to its power to its controller.

## Dauntless Escort
{1}{G}{W} — Creature — Rhino Soldier — 3/3 — rare
Sacrifice this creature: Creatures you control gain indestructible until end of turn.

## Gilt-Leaf Winnower
{3}{B}{B} — Creature — Elf Warrior — 4/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, you may destroy target non-Elf creature whose power and toughness aren't equal.

## Scalestorm Summoner
{2}{R} — Creature — Human Warlock — 3/3 — uncommon
Whenever this creature attacks, create a 3/1 red Dinosaur creature token if you control a creature with power 4 or greater.

## Unfortunate Accident
{B} — Instant — uncommon
Spree (Choose one or more additional costs.)
+ {2}{B} — Destroy target creature.
+ {1} — Create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

## Faithless Salvaging
{1}{R} — Instant — common
Discard a card, then draw a card.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Mirran Bardiche
{4}{W} — Artifact — Equipment — common
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
Equipped creature gets +2/+1 and has vigilance.
Equip {3}{W} ({3}{W}: Attach to target creature you control. Equip only as a sorcery.)

## Lost in a Labyrinth
{U} — Instant — common
Target creature gets -3/-0 until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Manalith
{3} — Artifact — common
{T}: Add one mana of any color.

## Enter the Enigma
{U} — Sorcery — common
Target creature can't be blocked this turn.
Draw a card.

## Nighthaze
{B} — Sorcery — common
Target creature gains swampwalk until end of turn. (It can't be blocked as long as defending player controls a Swamp.)
Draw a card.

## Mortipede
{3}{B} — Creature — Insect — 4/1 — common
{2}{G}: All creatures able to block this creature this turn do so.

## Soul of Zendikar
{4}{G}{G} — Creature — Avatar — 6/6 — mythic
Reach
{3}{G}{G}: Create a 3/3 green Beast creature token.
{3}{G}{G}, Exile this card from your graveyard: Create a 3/3 green Beast creature token.

## Goblin Assault
{2}{R} — Enchantment — uncommon
At the beginning of your upkeep, create a 1/1 red Goblin creature token with haste.
Goblin creatures attack each combat if able.

## Conclave Tribunal
{3}{W} — Enchantment — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.

## Daybreak Coronet
{W}{W} — Enchantment — Aura — rare
Enchant creature with another Aura attached to it
Enchanted creature gets +3/+3 and has first strike, vigilance, and lifelink. (Damage dealt by the creature also causes its controller to gain that much life.)

## Boggart Forager
{R} — Creature — Goblin Rogue — 1/1 — common
{R}, Sacrifice this creature: Target player shuffles their library.

## Blade of the Bloodchief
{1} — Artifact — Equipment — rare
Whenever a creature dies, put a +1/+1 counter on equipped creature. If equipped creature is a Vampire, put two +1/+1 counters on it instead.
Equip {1}

## Cliffhaven Kitesail
{1} — Artifact — Equipment — common
When this Equipment enters, attach it to target creature you control.
Equipped creature has flying.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Decanter of Endless Water
{3} — Artifact — common
You have no maximum hand size.
{T}: Add one mana of any color.

## Abominable Treefolk
{2}{G}{U} — Snow Creature — Treefolk — */* — uncommon
Trample
Abominable Treefolk's power and toughness are each equal to the number of snow permanents you control.
When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Unlucky Cabbage Merchant
{1}{G} — Creature — Human Citizen — 2/2 — uncommon
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Whenever you sacrifice a Food, you may search your library for a basic land card and put it onto the battlefield tapped. If you search your library this way, put this creature on the bottom of its owner's library, then shuffle.

## Chakram Retriever
{4}{U} — Creature — Elemental Dog — 2/4 — uncommon
Partner with Chakram Slinger (When this creature enters, target player may put Chakram Slinger into their hand from their library, then shuffle.)
Whenever you cast a spell during your turn, untap target creature.

## First Volley
{1}{R} — Instant — Arcane — common
First Volley deals 1 damage to target creature and 1 damage to that creature's controller.

## Foggy Swamp Hunters
{3}{B} — Creature — Human Ranger Ally — 3/4 — common
As long as you've drawn two or more cards this turn, this creature has lifelink and menace. (It can't be blocked except by two or more creatures.)

## Furnace Whelp
{2}{R}{R} — Creature — Dragon — 2/2 — uncommon
Flying
{R}: This creature gets +1/+0 until end of turn.

## Procrastinate
{X}{U} — Sorcery — common
Tap target creature. Put twice X stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Moldering Gym // Weight Room
{2}{G} // {5}{G} — Enchantment — Room // Enchantment — Room — common
When you unlock this door, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, manifest dread, then put three +1/+1 counters on that creature.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Greatsword of Tyr
{1}{W} — Artifact — Equipment — common
Whenever equipped creature attacks, put a +1/+1 counter on it and tap up to one target creature defending player controls.
Equip {W} ({W}: Attach to target creature you control. Equip only as a sorcery.)

## Elaborate Firecannon
{2} — Artifact — uncommon
This artifact doesn't untap during your untap step.
{4}, {T}: This artifact deals 2 damage to any target.
At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

## Haktos the Unscarred
{R}{R}{W}{W} — Legendary Creature — Human Warrior — 6/1 — rare
Haktos attacks each combat if able.
As Haktos enters, choose 2, 3, or 4 at random.
Haktos has protection from each mana value other than the chosen number.

## Psychic Paper
{2} — Artifact — Equipment — uncommon
As this Equipment becomes attached to a creature, choose a creature card name and a creature type.
Equipped creature has ward {1}, it can't be blocked, and its name and creature type are the last chosen name and creature type.
Equip {2}

## Ravenous Robots
{1}{R} — Artifact Creature — Robot — 2/1 — rare
Whenever you cast an artifact spell, create a 1/1 colorless Robot artifact creature token.
{R}, {T}: Creature tokens you control gain haste until end of turn.

## Ominous Parcel
{1} — Artifact — common
{2}, {T}, Sacrifice this artifact: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
{5}, {T}, Sacrifice this artifact: It deals 4 damage to target creature.

## Damocles Base, Sword of Kang
{4}{B} — Legendary Artifact — Vehicle — 5/5 — rare
Flying, deathtouch
Whenever Damocles Base deals combat damage to a player, that player faces a villainous choice — They sacrifice a nontoken creature of their choice, or they lose 2 life and you draw two cards.
Crew 3

## Reito Sentinel
{3} — Artifact Creature — Construct — 3/3 — uncommon
Defender
When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
{3}: Put target card from a graveyard on the bottom of its owner's library.

## Niv-Mizzet, Ghost Counsel
{2}{W}{W}{B}{B} — Legendary Creature — Spirit Dragon — 4/4 — rare
Flying
Whenever you gain life, you may pay that much life. If you do, draw that many cards.
{T}: Each opponent loses 1 life and you gain 1 life.

## Diregraf Ghoul
{B} — Creature — Zombie — 2/2 — uncommon
This creature enters tapped.

## The Bears of Littjara
{1}{G}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a 2/2 blue Shapeshifter creature token with changeling.
II — Any number of target Shapeshifter creatures you control have base power and toughness 4/4.
III — Choose up to one target creature or planeswalker. Each creature with power 4 or greater you control deals damage equal to its power to that permanent.

## Conversion Chamber
{3} — Artifact — uncommon
{2}, {T}: Exile target artifact card from a graveyard. Put a charge counter on this artifact.
{2}, {T}, Remove a charge counter from this artifact: Create a 3/3 colorless Phyrexian Golem artifact creature token.

## Hive of the Eye Tyrant
(no cost) — Land — rare
If you control two or more other lands, this land enters tapped.
{T}: Add {B}.
{3}{B}: Until end of turn, this land becomes a 3/3 black Beholder creature with menace and "Whenever this creature attacks, exile target card from defending player's graveyard." It's still a land.

## Armory Mice
{1}{W} — Creature — Mouse — 3/1 — common
Celebration — This creature gets +0/+2 as long as two or more nonland permanents entered the battlefield under your control this turn.

## Danitha, Benalia's Hope
{4}{W} — Legendary Creature — Human Knight — 4/4 — rare
First strike, vigilance, lifelink
When Danitha enters, you may put an Aura or Equipment card from your hand or graveyard onto the battlefield attached to Danitha.

## Averna, the Chaos Bloom
{G}{U}{R} — Legendary Creature — Elemental Shaman — 4/2 — rare
As you cascade, you may put a land card from among the exiled cards onto the battlefield tapped. (Do this after the last card is exiled but before deciding whether to cast a nonland card.)

## Keen Sense
{G} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature deals damage to an opponent, you may draw a card.

## Erosion
{U}{U}{U} — Enchantment — Aura — common
Enchant land
At the beginning of the upkeep of enchanted land's controller, destroy that land unless that player pays {1} or 1 life.

## Obelisk of Urd
{6} — Artifact — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
As this artifact enters, choose a creature type.
Creatures you control of the chosen type get +2/+2.

## Furtive Courier
{2}{U} — Creature — Merfolk Advisor — 3/2 — uncommon
This creature can't be blocked as long as you've sacrificed an artifact this turn.
Whenever this creature attacks, draw a card, then discard a card.

## Admiral Brass, Unsinkable
{2}{U}{B}{R} — Legendary Creature — Human Pirate — 3/3 — mythic
When Admiral Brass enters, mill four cards.
At the beginning of combat on your turn, you may return target Pirate creature card from your graveyard to the battlefield with a finality counter on it. It has base power and toughness 4/4. It gains haste until end of turn. (If a creature with a finality counter on it would die, exile it instead.)

## Sylvan Awakening
{2}{G} — Sorcery — rare
Until your next turn, all lands you control become 2/2 Elemental creatures with reach, indestructible, and haste. They're still lands.

## Quarrel
{1}{G} — Instant — common
Target creature you control deals damage equal to its power to target creature an opponent controls.

## Worldpurge
{4}{W/U}{W/U}{W/U}{W/U} — Sorcery — rare
Return all permanents to their owners' hands. Each player chooses up to seven cards in their hand, then shuffles the rest into their library. Each player loses all unspent mana.

## Sheoldred's Edict
{1}{B} — Instant — uncommon
Choose one —
• Each opponent sacrifices a nontoken creature of their choice.
• Each opponent sacrifices a creature token of their choice.
• Each opponent sacrifices a planeswalker of their choice.

## Cogwork Wrestler
{U} — Artifact Creature — Gnome — 1/2 — common
Flash
When this creature enters, target creature an opponent controls gets -2/-0 until end of turn.

## Paladin Danse, Steel Maverick
{2}{W} — Legendary Artifact Creature — Synth Knight — 3/3 — uncommon
Vigilance, lifelink
Exile Paladin Danse: Each creature you control that's an artifact or Human gains indestructible until end of turn.

## Wail of War
{2}{B} — Instant — uncommon
Choose one —
• Creatures target opponent controls get -1/-1 until end of turn.
• Return up to two target creature cards from your graveyard to your hand.

## Chill of Foreboding
{2}{U} — Sorcery — uncommon
Each player mills five cards.
Flashback {7}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Thrummingbird
{1}{U} — Creature — Phyrexian Bird Horror — 1/1 — uncommon
Flying
Whenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Opal Champion
{2}{W} — Enchantment — common
When an opponent casts a creature spell, if this permanent is an enchantment, it becomes a 3/3 Knight creature with first strike.

## Greater Forgeling
{3}{R}{R} — Creature — Elemental — 3/4 — common
{1}{R}: This creature gets +3/-3 until end of turn.

## Shelkin Brownie
{1}{G} — Creature — Ouphe — 1/1 — common
{T}: Target creature loses all "bands with other" abilities until end of turn.

## Pest Mascot
{1}{B}{G} — Creature — Pest Ape — 2/3 — common
Trample
Whenever you gain life, put a +1/+1 counter on this creature.

## Regent's Authority
{W} — Instant — common
Target creature gets +2/+2 until end of turn. If it's an enchantment creature or legendary creature, instead put a +1/+1 counter on it and it gets +1/+1 until end of turn.

## Spectral Sliver
{2}{B} — Creature — Sliver Spirit — 2/2 — uncommon
All Sliver creatures have "{2}: This creature gets +1/+1 until end of turn."

## Ulamog's Dreadsire
{10} — Creature — Eldrazi — 10/10 — rare
Vigilance
Ward—Sacrifice a permanent with mana value 1 or greater.
{T}: Create a 10/10 colorless Eldrazi creature token.

## Merfolk Thaumaturgist
{2}{U} — Creature — Merfolk Wizard — 1/2 — common
{T}: Switch target creature's power and toughness until end of turn.

## Naga Oracle
{3}{U} — Creature — Snake Cleric — 2/4 — common
When this creature enters, surveil 3. (Look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Ichor Explosion
{5}{B}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
All creatures get -X/-X until end of turn, where X is the sacrificed creature's power.

## Mindstorm Crown
{3} — Artifact — uncommon
At the beginning of your upkeep, draw a card if you had no cards in hand at the beginning of this turn. If you had a card in hand, this artifact deals 1 damage to you.

## Tin Street Hooligan
{1}{R} — Creature — Goblin Rogue — 2/1 — common
When this creature enters, if {G} was spent to cast it, destroy target artifact.

## Colossal Majesty
{2}{G} — Enchantment — uncommon
At the beginning of your upkeep, if you control a creature with power 4 or greater, draw a card.

## Maze Skullbomb
{1} — Artifact — common
{1}, Sacrifice this artifact: Draw a card.
{2}{G}, Sacrifice this artifact: Target creature you control gets +3/+3 and gains trample until end of turn. Draw a card. Activate only as a sorcery.

## Archdemon of Unx
{5}{B}{B} — Creature — Demon — 6/6 — rare
Flying, trample
At the beginning of your upkeep, sacrifice a non-Zombie creature, then create a 2/2 black Zombie creature token.

## Pyrrhic Blast
{3}{R} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Pyrrhic Blast deals damage equal to the sacrificed creature's power to any target. Draw a card.

## Garrison Sergeant
{3}{R}{W} — Creature — Lizard Soldier — 3/3 — common
This creature has double strike as long as you control a Gate.

## Whirlpool Warrior
{2}{U} — Creature — Merfolk Warrior — 2/2 — rare
When this creature enters, shuffle the cards from your hand into your library, then draw that many cards.
{R}, Sacrifice this creature: Each player shuffles the cards from their hand into their library, then draws that many cards.

## Desperate Gambit
{R} — Instant — uncommon
Choose a source you control and flip a coin. If you win the flip, the next time that source would deal damage this turn, it deals double that damage instead. If you lose the flip, the next time it would deal damage this turn, prevent that damage.

## Pledge of Unity
{1}{G}{W} — Instant — uncommon
Put a +1/+1 counter on each creature you control. You gain 1 life for each creature you control.

## Flailing Soldier
{R} — Creature — Human Soldier — 2/2 — common
{1}: This creature gets +1/+1 until end of turn. Any player may activate this ability.
{1}: This creature gets -1/-1 until end of turn. Any player may activate this ability.

## Kookus
{3}{R}{R} — Creature — Djinn — 3/5 — rare
Trample
At the beginning of your upkeep, if you don't control a creature named Keeper of Kookus, this creature deals 3 damage to you and attacks this turn if able.
{R}: This creature gets +1/+0 until end of turn.

## Call for Unity
{3}{W}{W} — Enchantment — rare
Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put a unity counter on this enchantment.
Creatures you control get +1/+1 for each unity counter on this enchantment.

## Graceful Reprieve
{1}{W} — Instant — common
When target creature dies this turn, return that card to the battlefield under its owner's control.

## Domri's Nodorog
{3}{R}{G} — Creature — Beast — 5/2 — rare
Trample
When this creature enters, you may search your library and/or graveyard for a card named Domri, City Smasher, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Avatar Enthusiasts
{2}{W} — Creature — Human Peasant Ally — 2/2 — common
Whenever another Ally you control enters, put a +1/+1 counter on this creature.

## Endless Wurm
{3}{G}{G} — Creature — Wurm — 9/9 — rare
Trample
At the beginning of your upkeep, sacrifice this creature unless you sacrifice an enchantment.

## Wisecrack
{2}{R} — Instant — uncommon
Target creature deals damage equal to its power to itself. If that creature is attacking, Wisecrack deals 2 damage to that creature's controller.

## Berserkers of Blood Ridge
{4}{R} — Creature — Human Berserker — 4/4 — common
This creature attacks each combat if able.

## Sarkhan the Masterless
{3}{R}{R} — Legendary Planeswalker — Sarkhan — rare
Whenever a creature attacks you or a planeswalker you control, each Dragon you control deals 1 damage to that creature.
+1: Until end of turn, each planeswalker you control becomes a 4/4 red Dragon creature and gains flying.
−3: Create a 4/4 red Dragon creature token with flying.

## Knight-Captain of Eos
{4}{W} — Creature — Human Knight — 2/2 — rare
When this creature enters, create two 1/1 white Soldier creature tokens.
{W}, Sacrifice a Soldier: Prevent all combat damage that would be dealt this turn.

## Assault Strobe
{R} — Sorcery — common
Target creature gains double strike until end of turn. (It deals both first-strike and regular combat damage.)

## Whiplash Wordsmith // Vicious Verse
{3}{B/R} // {B/R} — Creature — Vampire Sorcerer // Sorcery — 3/3 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
As long as an opponent was dealt noncombat damage this turn, this creature has flying and haste. // Vicious Verse deals 1 damage to target opponent.

## Demon's Due
{3}{B} — Instant — common
Scry 2, then draw two cards. You lose 2 life.

## Massacre Wurm
{3}{B}{B}{B} — Creature — Phyrexian Wurm — 6/5 — mythic
When this creature enters, creatures your opponents control get -2/-2 until end of turn.
Whenever a creature an opponent controls dies, that player loses 2 life.

## Dr. Joseph M'Benga
{2}{G}{G} — Legendary Creature — Human Doctor — 3/3 — mythic
Other creatures you control with counters on them have hexproof.
If you would put one or more counters on a creature you control, put twice that many of each of those kinds of counters on that creature instead.

## Spectral Prison
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature doesn't untap during its controller's untap step.
When enchanted creature becomes the target of a spell, sacrifice this Aura.

## Deep Analysis
{3}{U} — Sorcery — common
Target player draws two cards.
Flashback—{1}{U}, Pay 3 life. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Szarekh, the Silent King
{1}{B}{B}{B} — Legendary Artifact Creature — Necron — 3/4 — mythic
Flying
My Will Be Done — Whenever Szarekh attacks, mill three cards. You may put an artifact creature card or Vehicle card from among the cards milled this way into your hand.

## Gorging Vulture
{2}{B} — Creature — Bird — 2/2 — common
Flying
When this creature enters, mill four cards. You gain 1 life for each creature card milled this way. (To mill four cards, put the top four cards of your library into your graveyard.)

## Strength in Numbers
{1}{G} — Instant — common
Until end of turn, target creature gains trample and gets +X/+X, where X is the number of attacking creatures.

## Tireless Provisioner
{2}{G} — Creature — Elf Scout — 3/2 — uncommon
Landfall — Whenever a land you control enters, create a Food token or a Treasure token. (Food is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life." Treasure is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Living Lectern
{1}{U} — Artifact Creature — Construct — 0/4 — common
{1}, Sacrifice this creature: Draw a card. Create a Sorcerer Role token attached to up to one other target creature you control. Activate only as a sorcery. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has "Whenever this creature attacks, scry 1.")

## Harrow
{2}{G} — Instant — common
As an additional cost to cast this spell, sacrifice a land.
Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

## Final Punishment
{3}{B}{B} — Sorcery — rare
Target player loses life equal to the damage already dealt to that player this turn.

## Sokka, Swordmaster
{2}{W} — Legendary Creature — Human Warrior Ally — 3/3 — mythic
Vigilance
Equipment spells you cast cost {1} less to cast for each Ally you control.
At the beginning of combat on your turn, attach up to one target Equipment you control to Sokka.

## Khorvath Brightflame
{5}{R} — Legendary Creature — Dragon — 3/4 — rare
Partner with Sylvia Brightspear (When this creature enters, target player may put Sylvia into their hand from their library, then shuffle.)
Flying, haste
Knights your team controls have flying and haste.

## Warehouse Tabby
{B} — Creature — Cat — 1/1 — common
Whenever an enchantment you control is put into a graveyard from the battlefield, create a 1/1 black Rat creature token with "This token can't block."
{1}{B}: This creature gains deathtouch until end of turn.

## Secure Detention
{3}{W} — Enchantment — Aura — uncommon
Enchant artifact or creature
When this Aura enters, create a 1/1 white Soldier creature token.
Enchanted permanent can't attack or block, and its activated abilities can't be activated.

## Fogwalker
{1}{U} — Creature — Spirit — 1/3 — common
Skulk (This creature can't be blocked by creatures with greater power.)
When this creature enters, target creature an opponent controls doesn't untap during its controller's next untap step.

## Spatial Anomaly
(no cost) — Land — uncommon
{T}: Add {C}.
{4}{R}, {T}, Sacrifice this land: It deals 2 damage to target creature. Create a tapped Planet land token named New Planet with "{T}: Add one mana of any color."

## Reign of the Pit
{4}{B}{B} — Sorcery — rare
Each player sacrifices a creature of their choice. Create an X/X black Demon creature token with flying, where X is the total power of the creatures sacrificed this way.

## Coretapper
{2} — Artifact Creature — Myr — 1/1 — uncommon
{T}: Put a charge counter on target artifact.
Sacrifice this creature: Put two charge counters on target artifact.

## Southern Paladin
{2}{W}{W} — Creature — Human Knight — 3/3 — rare
{W}{W}, {T}: Destroy target red permanent.

## Cliffside Rescuer
{1}{W} — Creature — Kor Soldier — 2/2 — uncommon
Vigilance
{T}, Sacrifice this creature: Target permanent you control gains protection from each of your opponents until end of turn. (It can't be blocked, targeted, dealt damage, enchanted, or equipped by anything controlled by those players.)

## Lich's Mirror
{5} — Artifact — mythic
If you would lose the game, instead shuffle your hand, your graveyard, and all permanents you own into your library, then draw seven cards and your life total becomes 20.

## Forsake the Worldly
{2}{W} — Instant — common
Exile target artifact or enchantment.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Sinking Feeling
{2}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature doesn't untap during its controller's untap step.
Enchanted creature has "{1}, Put a -1/-1 counter on this creature: Untap this creature."

## Elfhame Sanctuary
{1}{G} — Enchantment — uncommon
At the beginning of your upkeep, you may search your library for a basic land card, reveal that card, put it into your hand, then shuffle. If you do, you skip your draw step this turn.

## Kin-Tree Nurturer
{2}{B} — Creature — Human Druid — 2/1 — common
Lifelink
When this creature enters, it endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

## Hierophant Bio-Titan
{10}{G}{G} — Creature — Tyranid — 12/12 — rare
Frenzied Metabolism — As an additional cost to cast this spell, you may remove any number of +1/+1 counters from among creatures you control. This spell costs {2} less to cast for each counter removed this way.
Reach, vigilance, ward {2}
Titanic — This creature can't be blocked by creatures with power 2 or less.

## Filigree Crawler
{4} — Artifact Creature — Insect — 2/2 — common
When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.

## The Celestial Toymaker
{W}{U}{B} — Legendary Creature — Rogue Artificer — 2/4 — rare
Whenever The Celestial Toymaker attacks, look at the top three cards of your library. Exile any number of them in a face-down pile and the rest in a face-up pile. Defending player chooses one of those piles. Put that pile into your hand.
At the beginning of each end step, each opponent loses 2 life for each spell or ability that caused one or more players to guess or to group cards or permanents into a pile this turn.
