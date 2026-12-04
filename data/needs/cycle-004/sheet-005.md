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

## Magma Vein
{2}{R} — Enchantment — uncommon
{R}, Sacrifice a land: This enchantment deals 1 damage to each creature without flying.

## Emerald Medallion
{2} — Artifact — rare
Green spells you cast cost {1} less to cast.

## Galactic Wayfarer
{2}{G} — Creature — Human Scout — 3/3 — common
When this creature enters, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Boggart Cursecrafter
{B}{R} — Creature — Goblin Warlock — 2/3 — uncommon
Deathtouch
Whenever another Goblin you control dies, this creature deals 1 damage to each opponent.

## Ozai's Cruelty
{2}{B} — Sorcery — Lesson — uncommon
Ozai's Cruelty deals 2 damage to target player. That player discards two cards.

## Spearbreaker Behemoth
{5}{G}{G} — Creature — Beast — 5/5 — rare
Indestructible
{1}: Target creature with power 5 or greater gains indestructible until end of turn.

## Unified Strike
{W} — Instant — common
Exile target attacking creature if its power is less than or equal to the number of Soldiers on the battlefield.

## Arctic Aven
{2}{U} — Creature — Bird Wizard — 2/1 — uncommon
Flying
This creature gets +1/+1 as long as you control a Plains.
{W}: This creature gains lifelink until end of turn. (Damage dealt by this creature also causes you to gain that much life.)

## Conundrum Sphinx
{2}{U}{U} — Creature — Sphinx — 4/4 — rare
Flying
Whenever this creature attacks, each player chooses a card name. Then each player reveals the top card of their library. If the card a player revealed has the name they chose, that player puts it into their hand. If it doesn't, that player puts it on the bottom of their library.

## Desperate Ravings
{1}{R} — Instant — uncommon
Draw two cards, then discard a card at random.
Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Sylvan Reclamation
{3}{G}{W} — Instant — uncommon
Exile up to two target artifacts and/or enchantments.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Endless Horizons
{3}{W} — Enchantment — rare
When this enchantment enters, search your library for any number of Plains cards, exile them, then shuffle.
At the beginning of your upkeep, you may put a card you own exiled with this enchantment into your hand.

## Liliana's Mastery
{3}{B}{B} — Enchantment — rare
Zombies you control get +1/+1.
When this enchantment enters, create two 2/2 black Zombie creature tokens.

## Kitchen
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {G} or {U}.
{4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Wishclaw Talisman
{1}{B} — Artifact — rare
This artifact enters with three wish counters on it.
{1}, {T}, Remove a wish counter from this artifact: Search your library for a card, put it into your hand, then shuffle. An opponent gains control of this artifact. Activate only during your turn.

## Cyan, Vengeful Samurai
{6}{W} — Legendary Creature — Human Samurai — 3/3 — rare
This spell costs {1} less to cast for each creature card in your graveyard.
Double strike
Whenever one or more creature cards leave your graveyard, put a +1/+1 counter on Cyan.

## Alms Collector
{3}{W} — Creature — Cat Cleric — 3/4 — rare
Flash
If an opponent would draw two or more cards, instead you and that player each draw a card.

## Ember Gale
{3}{R} — Sorcery — common
Creatures target player controls can't block this turn. Ember Gale deals 1 damage to each white and/or blue creature that player controls.

## Retromancer
{2}{R}{R} — Creature — Lizard Shaman — 3/3 — common
Whenever this creature becomes the target of a spell or ability, this creature deals 3 damage to that spell or ability's controller.

## Goblin Kites
{1}{R} — Enchantment — uncommon
{R}: Target creature you control with toughness 2 or less gains flying until end of turn. Flip a coin at the beginning of the next end step. If you lose the flip, sacrifice that creature.

## Mizzix, Replica Rider
{4}{R} — Legendary Creature — Goblin Wizard — 4/5 — rare
Flying
Whenever you cast a spell from anywhere other than your hand, you may pay {1}{U/R}. If you do, copy that spell and you may choose new targets for the copy. If the copy is a permanent spell, it gains haste and "At the beginning of your end step, sacrifice this permanent." (A copy of a permanent spell becomes a token.)

## Alabaster Dragon
{4}{W}{W} — Creature — Dragon — 4/4 — rare
Flying
When this creature dies, shuffle it into its owner's library.

## Final Frontier
{2}{G} — Sorcery — common
Search your library for a basic land card or Planet card, put it onto the battlefield tapped, then shuffle.
Beam me up {1}{G} (You may cast this card from your graveyard for {1}{G} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Banishing Betrayal
{1}{U} — Instant — common
Return target nonland permanent to its owner's hand. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Swarm Intelligence
{6}{U} — Enchantment — rare
Whenever you cast an instant or sorcery spell, you may copy that spell. You may choose new targets for the copy.

## Riot Spikes
{B/R} — Enchantment — Aura — common
({B/R} can be paid with either {B} or {R}.)
Enchant creature
Enchanted creature gets +2/-1.

## Heron-Blessed Geist
{4}{W} — Creature — Spirit — 3/3 — common
Flying
{3}{W}, Exile this card from your graveyard: Create two 1/1 white Spirit creature tokens with flying. Activate only if you control an enchantment and only as a sorcery.

## Furnace Strider
{4}{R} — Creature — Phyrexian Beast — 4/5 — common
This creature enters with two oil counters on it.
Remove an oil counter from this creature: Target creature you control gains haste until end of turn.

## Cormela, Glamour Thief
{1}{U}{B}{R} — Legendary Creature — Vampire Rogue — 2/4 — uncommon
Haste
{1}, {T}: Add {U}{B}{R}. Spend this mana only to cast instant and/or sorcery spells.
When Cormela dies, return up to one target instant or sorcery card from your graveyard to your hand.

## Ensnare
{3}{U} — Instant — uncommon
You may return two Islands you control to their owner's hand rather than pay this spell's mana cost.
Tap all creatures.

## Beckett Mariner, Impetuous Ensign
{1}{R} — Legendary Creature — Human Officer — 2/1 — uncommon
First strike
Reckless Behavior — Whenever Beckett Mariner becomes tapped, put a promotion counter on her. Then if there are three or more promotion counters on her, remove those counters and she deals 2 damage to each opponent.

## Ruthless Ripper
{B} — Creature — Human Assassin — 1/1 — common
Deathtouch
Morph—Reveal a black card in your hand. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, target player loses 2 life.

## Ghoulcaller's Harvest
{B}{G} — Sorcery — rare
Create X 2/2 black Zombie creature tokens with decayed, where X is half the number of creature cards in your graveyard, rounded up. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)
Flashback {3}{B}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Rushed Rebirth
{B}{G} — Instant — rare
Choose target creature. When that creature dies this turn, search your library for a creature card with lesser mana value, put it onto the battlefield tapped, then shuffle.

## Journey for the Elixir
{2}{G} — Sorcery — rare
Search your library and graveyard for a basic land card and a card named Jiang Yanggu, reveal them, put them into your hand, then shuffle.

## Sima Yi, Wei Field Marshal
{5}{B} — Legendary Creature — Human Soldier — */4 — rare
Sima Yi's power is equal to the number of Swamps you control.

## Teferi's Honor Guard
{2}{W} — Creature — Human Knight — 2/2 — uncommon
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
{U}{U}: This creature phases out. (While it's phased out, it's treated as though it doesn't exist. It phases in before you untap during your next untap step.)

## Disinformation Campaign
{1}{U}{B} — Enchantment — uncommon
When this enchantment enters, you draw a card and each opponent discards a card.
Whenever you surveil, return this enchantment to its owner's hand.

## Press the Enemy
{2}{U}{U} — Instant — rare
Return target spell or nonland permanent an opponent controls to its owner's hand. You may cast an instant or sorcery spell with equal or lesser mana value from your hand without paying its mana cost.

## Sewers of Estark
{2}{B}{B} — Instant — rare
Choose target creature. If it's attacking, it can't be blocked this turn. If it's blocking, prevent all combat damage that would be dealt this combat by it and each creature it's blocking.

## Zombify
{3}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield.

## Treetop Ambusher
{1}{G} — Creature — Elf Berserker — 2/1 — common
Dash {1}{G} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)
Whenever this creature attacks, target creature you control gets +1/+1 until end of turn.

## Gleam of Resistance
{4}{W} — Instant — common
Creatures you control get +1/+2 until end of turn. Untap those creatures.
Basic landcycling {1}{W} ({1}{W}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Nyxborn Triton
{2}{U} — Enchantment Creature — Merfolk — 2/3 — common
Bestow {4}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Enchanted creature gets +2/+3.

## Grim Hireling
{3}{B} — Creature — Tiefling Rogue — 3/2 — rare
Whenever one or more creatures you control deal combat damage to a player, create two Treasure tokens.
{B}, Sacrifice X Treasures: Target creature gets -X/-X until end of turn. Activate only as a sorcery.

## Jewel Thief
{2}{G} — Creature — Cat Rogue — 3/3 — common
Vigilance, trample
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Altar of the Wretched // Wretched Bonemass
{2}{B} — Artifact // Creature — Skeleton Horror — rare
When this artifact enters, you may sacrifice a nontoken creature. If you do, draw X cards, then mill X cards, where X is that creature's power.
Craft with one or more creatures {2}{B}{B}
{2}{B}: Return this card from your graveyard to your hand. // Wretched Bonemass's power and toughness are each equal to the total power of the exiled cards used to craft it.
This creature has flying as long as an exiled card used to craft it has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, protection, reach, trample, and vigilance.

## Stonewright
{R} — Creature — Human Shaman — 1/1 — uncommon
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as Stonewright is paired with another creature, each of those creatures has "{R}: This creature gets +1/+0 until end of turn."

## Indebted Samurai
{3}{W} — Creature — Human Samurai — 2/3 — uncommon
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
Whenever a Samurai you control dies, you may put a +1/+1 counter on this creature.

## Pia Nalaar, Consul of Revival
{R}{W} — Legendary Creature — Human Artificer — 2/3 — rare
Thopters you control have haste.
Whenever you play a land from exile or cast a spell from exile, create a 1/1 colorless Thopter artifact creature token with flying.

## Furnace Scamp
{R} — Creature — Phyrexian Beast — 1/1 — common
Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, this creature deals 3 damage to that player.

## Thran Golem
{5} — Artifact Creature — Golem — 3/3 — uncommon
As long as this creature is enchanted, it gets +2/+2 and has flying, first strike, and trample.

## Fungal Sprouting
{3}{G} — Sorcery — uncommon
Create X 1/1 green Saproling creature tokens, where X is the greatest power among creatures you control.

## Lifelace
{G} — Instant — rare
Target spell or permanent becomes green. (Mana symbols on that permanent remain unchanged.)

## Blessing of the Nephilim
{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 for each of its colors.

## Professor Dellian Fel
{2}{B}{G} — Legendary Planeswalker — Dellian — mythic
+2: You gain 3 life.
0: You draw a card and lose 1 life.
−3: Destroy target creature.
−6: You get an emblem with "Whenever you gain life, target opponent loses that much life."

## Aurelia, the Warleader
{2}{R}{R}{W}{W} — Legendary Creature — Angel — 3/4 — mythic
Flying, vigilance, haste
Whenever Aurelia attacks for the first time each turn, untap all creatures you control. After this phase, there is an additional combat phase.

## Sentinel of the Nameless City
{2}{G} — Creature — Merfolk Warrior Scout — 3/4 — rare
Vigilance
Whenever this creature enters or attacks, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

## Vulshok Splitter
{3}{R} — Artifact — Equipment — common
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
Equipped creature gets +2/+0.
Equip {2}{R} ({2}{R}: Attach to target creature you control. Equip only as a sorcery.)

## Chief Miles O'Brien
{2}{U} — Legendary Creature — Human Artificer — 2/4 — rare
Seek out — Whenever you draw your second card each turn, double the number of each kind of counter on target artifact or creature you control.

## Agent Phil Coulson
{1}{W} — Legendary Creature — Human Spy Hero — 2/2 — rare
Vigilance
{T}: Put a +1/+1 counter on each other Hero you control.

## Marsh Gas
{B} — Instant — common
All creatures get -2/-0 until end of turn.

## Bothersome Noisemaker
{1}{R} — Creature — Goblin Bard — 2/2 — uncommon
Whenever you cast a noncreature spell, amass Goblins 1. (Put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

## Subterranean Hangar
(no cost) — Land — uncommon
This land enters tapped.
{T}: Put a storage counter on this land.
{T}, Remove any number of storage counters from this land: Add {B} for each storage counter removed this way.

## Ardent Soldier
{1}{W} — Creature — Human Soldier — 1/2 — common
Kicker {2} (You may pay an additional {2} as you cast this spell.)
Vigilance
If this creature was kicked, it enters with a +1/+1 counter on it.

## Cloudheath Drake
{4}{U} — Artifact Creature — Drake — 3/3 — common
Flying
{1}{W}: This creature gains vigilance until end of turn.

## Ride the Avalanche
{G}{U} — Instant — rare
The next spell you cast this turn can be cast as though it had flash. When you next cast a spell this turn, put X +1/+1 counters on up to one target creature, where X is the mana value of that spell.

## Elderleaf Mentor
{3}{G} — Creature — Elf Warrior — 3/2 — common
When this creature enters, create a 1/1 green Elf Warrior creature token.

## Norn's Wellspring
{1}{W} — Artifact — rare
Whenever a creature you control dies, scry 1 and put an oil counter on this artifact.
{1}, {T}, Remove two oil counters from this artifact: Draw a card.

## Fodder Tosser
{3} — Artifact — common
{T}, Discard a card: This artifact deals 2 damage to target player or planeswalker.

## Path to Redemption
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
{5}, Sacrifice this Aura: Exile enchanted creature. Create a 1/1 white Ally creature token. Activate only during your turn.

## Hydra Trainer
{1}{G} — Creature — Human Warrior — 1/1 — uncommon
You may exert this creature as it attacks. When you do, target creature gets +X/+X until end of turn, where X is the number of counters on permanents you control. (An exerted creature won't untap during your next untap step.)
{2}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)

## Gollum's Bite
{B} — Instant — uncommon
Target creature gets -2/-2 until end of turn.
{3}{B}, Exile this card from your graveyard: The Ring tempts you. Activate only as a sorcery.

## Wild Roads
(no cost) — Land — uncommon
This land enters tapped unless you control a Mount or Vehicle.
{T}: Add {G}.
{1}{G}, {T}, Sacrifice this land: Create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater." Activate only as a sorcery.

## Archetype of Endurance
{6}{G}{G} — Enchantment Creature — Boar — 6/5 — uncommon
Creatures you control have hexproof.
Creatures your opponents control lose hexproof and can't have or gain hexproof.

## Memory Leak
{2}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland card from that player's graveyard or hand and exile it.
Cycling {1} ({1}, Discard this card: Draw a card.)

## Monastery Messenger
{2/U}{2/R}{2/W} — Creature — Bird Scout — 2/3 — common
Flying, vigilance
When this creature enters, put up to one target noncreature, nonland card from your graveyard on top of your library.

## Mightstone's Animation
{3}{U} — Enchantment — Aura — common
Enchant artifact
When this Aura enters, draw a card.
Enchanted artifact is a creature with base power and toughness 4/4 in addition to its other types.

## Brazen Freebooter
{3}{R} — Creature — Human Pirate — 3/3 — common
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Lightning Bolt
{R} — Instant — uncommon
Lightning Bolt deals 3 damage to any target.

## Vanquisher's Axe
{1} — Artifact — Equipment — common
Equipped creature gets +2/+0.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Hundred-Handed One
{2}{W}{W} — Creature — Giant — 3/5 — rare
Vigilance
{3}{W}{W}{W}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)
As long as this creature is monstrous, it has reach and can block an additional ninety-nine creatures each combat.

## Bloodhaze Wolverine
{1}{R} — Creature — Wolverine — 2/1 — common
Whenever you draw your second card each turn, this creature gets +1/+1 and gains first strike until end of turn.

## Fell the Pheasant
{1}{G} — Instant — common
Fell the Pheasant deals 5 damage to target creature with flying. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Portal of Sanctuary
{2}{U} — Artifact — uncommon
{1}, {T}: Return target creature you control and each Aura attached to it to their owners' hands. Activate only during your turn.

## Ohabi Caleria
{1}{G}{W} — Legendary Creature — Elf Archer — 1/3 — rare
Reach
Untap all Archers you control during each other player's untap step.
Whenever an Archer you control deals damage to a creature, you may pay {2}. If you do, draw a card.

## The Moment
{2} — Legendary Artifact — rare
At the beginning of your upkeep, put a time counter on The Moment.
{2}, {T}: Untap target creature you control. It phases out until The Moment leaves the battlefield.
{3}, {T}: Destroy each nonland permanent with mana value less than or equal to the number of time counters on The Moment. Then sacrifice The Moment. Activate only as a sorcery.

## Gingerbread Hunter // Puny Snack
{4}{G} // {2}{B} — Creature — Giant // Instant — Adventure — 5/5 — uncommon
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.") // Target creature gets -2/-2 until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Altar of Dementia
{2} — Artifact — rare
Sacrifice a creature: Target player mills cards equal to the sacrificed creature's power.

## Contraband Kingpin
{U}{B} — Creature — Aetherborn Rogue — 1/4 — uncommon
Lifelink
Whenever an artifact you control enters, scry 1.

## Scatter Arc
{3}{U} — Instant — common
Counter target noncreature spell.
Draw a card.

## Kozilek's Sentinel
{1}{R} — Creature — Eldrazi Drone — 1/4 — common
Devoid (This card has no color.)
Whenever you cast a colorless spell, this creature gets +1/+0 until end of turn.

## Skyclave Geopede
{2}{R} — Creature — Insect — 3/1 — uncommon
Trample
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Blood for the Blood God!
{8}{B}{B}{R} — Instant — rare
This spell costs {1} less to cast for each creature that died this turn.
Discard your hand, then draw eight cards. Blood for the Blood God! deals 8 damage to each opponent. Exile Blood for the Blood God!

## Incubation // Incongruity
{G/U} // {1}{G}{U} — Sorcery // Instant — uncommon
Look at the top five cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. // Exile target creature. That creature's controller creates a 3/3 green Frog Lizard creature token.

## Hedron Archive
{4} — Artifact — uncommon
{T}: Add {C}{C}.
{2}, {T}, Sacrifice this artifact: Draw two cards.

## The Flame of Keld
{1}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Discard your hand.
II — Draw two cards.
III — If a red source you control would deal damage to a permanent or player this turn, it deals that much damage plus 2 to that permanent or player instead.

## Improbable Alliance
{U}{R} — Enchantment — uncommon
Whenever you draw your second card each turn, create a 1/1 blue Faerie creature token with flying.
{4}{U}{R}: Draw a card, then discard a card.

## Teysa, Orzhov Scion
{1}{W}{B} — Legendary Creature — Human Advisor — 2/3 — rare
Sacrifice three white creatures: Exile target creature.
Whenever another black creature you control dies, create a 1/1 white Spirit creature token with flying.

## Daring Archaeologist
{3}{W} — Creature — Human Artificer — 3/3 — rare
When this creature enters, you may return target artifact card from your graveyard to your hand.
Whenever you cast a historic spell, put a +1/+1 counter on this creature. (Artifacts, legendaries, and Sagas are historic.)

## Ichor Synthesizer
{1}{U} — Creature — Phyrexian Wizard — 1/3 — common
Whenever you cast a noncreature spell, put an oil counter on this creature.
As long as this creature has four or more oil counters on it, it gets +2/+0 and can't be blocked.

## Phantasmagorian
{5}{B}{B} — Creature — Horror — 6/6 — uncommon
When you cast this spell, any player may discard three cards. If a player does, counter Phantasmagorian.
Discard three cards: Return this card from your graveyard to your hand.

## Decimator Web
{4} — Artifact — rare
{4}, {T}: Target opponent loses 2 life, gets a poison counter, then mills six cards.

## Lightning Crafter
{3}{R} — Creature — Goblin Shaman — 3/3 — rare
Champion a Goblin or Shaman (When this enters, sacrifice it unless you exile another Goblin or Shaman you control. When this leaves the battlefield, that card returns to the battlefield.)
{T}: This creature deals 3 damage to any target.

## Always Watching
{1}{W}{W} — Enchantment — rare
Nontoken creatures you control get +1/+1 and have vigilance.

## Honor
{W} — Sorcery — uncommon
Put a +1/+1 counter on target creature.
Draw a card.

## Eviscerate
{3}{B} — Sorcery — common
Destroy target creature.

## Dromosaur
{2}{R} — Creature — Dinosaur — 2/3 — common
Whenever this creature blocks or becomes blocked, it gets +2/-2 until end of turn.

## Worn Powerstone
{3} — Artifact — uncommon
This artifact enters tapped.
{T}: Add {C}{C}.

## Font of Vigor
{1}{W} — Enchantment — common
{2}{W}, Sacrifice this enchantment: You gain 7 life.

## Brash Taunter
{4}{R} — Creature — Goblin — 1/1 — rare
Indestructible
Whenever this creature is dealt damage, it deals that much damage to target opponent.
{2}{R}, {T}: This creature fights another target creature.

## Screeching Griffin
{3}{W} — Creature — Griffin — 2/2 — common
Flying
{R}: Target creature can't block this creature this turn.

## Devoted Paladin
{4}{W} — Creature — Orc Knight — 4/4 — common
Beacon of Hope — When this creature enters, creatures you control get +1/+1 and gain vigilance until end of turn.

## Nature's Chosen
{G} — Enchantment — Aura — uncommon
Enchant creature you control
{0}: Untap enchanted creature. Activate only during your turn and only once each turn.
Tap enchanted creature: Untap target artifact, creature, or land. Activate only if enchanted creature is white and untapped and only once each turn.

## Call the Coppercoats
{2}{W} — Instant — rare
Strive — This spell costs {1}{W} more to cast for each target beyond the first.
Choose any number of target opponents. Create X 1/1 white Human Soldier creature tokens, where X is the number of creatures those opponents control.

## Kitnap
{2}{U}{U} — Enchantment — Aura — rare
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, when it enters, they draw a card.)
Enchant creature
When this Aura enters, tap enchanted creature. If the gift wasn't promised, put three stun counters on it.
You control enchanted creature.

## Judge of Currents
{1}{W} — Creature — Merfolk Wizard — 1/1 — common
Whenever a Merfolk you control becomes tapped, you may gain 1 life.

## Pigment Wrangler // Striking Palette
{4}{R} // {R} — Creature — Orc Sorcerer // Sorcery — 4/4 — uncommon
Flying
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Soul Net
{1} — Artifact — uncommon
Whenever a creature dies, you may pay {1}. If you do, you gain 1 life.

## Spiraling Duelist
{2}{R}{R} — Creature — Human Berserker — 3/1 — uncommon
Metalcraft — This creature has double strike as long as you control three or more artifacts.

## Hansk, Slayer Zealot
{2}{R}{G} — Legendary Creature — Human Archer — 4/4 — mythic
At the beginning of your upkeep, target opponent creates three Walker tokens. (They're 2/2 black Zombie creatures.)
{T}: Hansk, Slayer Zealot deals 2 damage to target creature.
Whenever a Zombie an opponent controls dies, draw a card.

## Gitaxian Raptor
{2}{U} — Creature — Phyrexian Bird — 1/4 — common
Flying
This creature enters with three oil counters on it.
Remove an oil counter from this creature: This creature gets +1/-1 until end of turn.

## Boiling Earth
{1}{R} — Sorcery — common
Boiling Earth deals 1 damage to each creature your opponents control.
Awaken 4—{6}{R} (If you cast this spell for {6}{R}, also put four +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Desperate Farmer // Depraved Harvester
{2}{B} — Creature — Human Peasant // Creature — Human Knight — 2/2 — common
Lifelink
When another creature you control dies, transform this creature. // Lifelink

## Malakir Bloodwitch
{3}{B}{B} — Creature — Vampire Shaman — 4/4 — rare
Flying, protection from white
When this creature enters, each opponent loses life equal to the number of Vampires you control. You gain life equal to the life lost this way.

## Blanchwood Prowler
{1}{G} — Creature — Elemental — 1/1 — common
When this creature enters, mill three cards. You may put a land card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

## Curse of Vengeance
{B} — Enchantment — Aura Curse — rare
Enchant player
Whenever enchanted player casts a spell, put a spite counter on this Aura.
When enchanted player loses the game, you gain X life and draw X cards, where X is the number of spite counters on this Aura.

## Ghost-Lit Drifter
{2}{U} — Creature — Spirit — 2/2 — uncommon
Flying
{2}{U}: Another target creature gains flying until end of turn.
Channel — {X}{U}, Discard this card: X target creatures gain flying until end of turn.

## Stonehoof Chieftain
{7}{G} — Creature — Centaur Warrior — 8/8 — rare
Trample, indestructible
Whenever another creature you control attacks, it gains trample and indestructible until end of turn.

## Silver Seraph
{5}{W}{W}{W} — Creature — Angel — 6/6 — rare
Flying
Threshold — Other creatures you control get +2/+2 as long as there are seven or more cards in your graveyard.

## Soulcatcher
{1}{W} — Creature — Bird Soldier — 1/1 — uncommon
Flying
Whenever a creature with flying dies, put a +1/+1 counter on this creature.

## Young Necromancer
{4}{B} — Creature — Human Warlock — 2/3 — uncommon
When this creature enters, you may exile two cards from your graveyard. When you do, return target creature card from your graveyard to the battlefield.

## Izzet Guildmage
{U/R}{U/R} — Creature — Human Wizard — 2/2 — uncommon
({U/R} can be paid with either {U} or {R}.)
{2}{U}: Copy target instant spell you control with mana value 2 or less. You may choose new targets for the copy.
{2}{R}: Copy target sorcery spell you control with mana value 2 or less. You may choose new targets for the copy.

## Enlistment Officer
{3}{W} — Creature — Human Soldier — 2/3 — uncommon
First strike
When this creature enters, reveal the top four cards of your library. Put all Soldier cards revealed this way into your hand and the rest on the bottom of your library in any order.

## Arctic Foxes
{1}{W} — Creature — Fox — 1/1 — common
This creature can't be blocked by creatures with power 2 or greater as long as defending player controls a snow land.

## Kruin Outlaw // Terror of Kruin Pass
{1}{R}{R} — Creature — Human Rogue Werewolf // Creature — Werewolf — 2/2 — rare
First strike
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Double strike
Werewolves you control have menace. (A creature with menace can't be blocked except by two or more creatures.)
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Niko, Light of Hope
{2}{W}{U} — Legendary Creature — Human Wizard — 3/4 — mythic
When Niko enters, create two Shard tokens. (They're enchantments with "{2}, Sacrifice this token: Scry 1, then draw a card.")
{2}, {T}: Exile target nonlegendary creature you control. Shards you control become copies of it until the next end step. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Sword Dancer
{1}{W} — Creature — Human Rebel — 1/2 — uncommon
{W}{W}: Target attacking creature gets -1/-0 until end of turn.

## Inspiring Refrain
{4}{U}{U} — Sorcery — rare
Draw two cards. Exile Inspiring Refrain with three time counters on it.
Suspend 3—{2}{U} (Rather than cast this card from your hand, you may pay {2}{U} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Reaper King
{2/W}{2/U}{2/B}{2/R}{2/G} — Legendary Artifact Creature — Scarecrow — 6/6 — rare
({2/W} can be paid with any two mana or with {W}. This card's mana value is 10.)
Other Scarecrow creatures you control get +1/+1.
Whenever another Scarecrow you control enters, destroy target permanent.

## Senate Courier
{2}{U} — Creature — Bird — 1/4 — common
Flying
{1}{W}: This creature gains vigilance until end of turn.

## Virulent Sliver
{G} — Creature — Sliver — 1/1 — common
All Sliver creatures have poisonous 1. (Whenever a Sliver deals combat damage to a player, that player gets a poison counter. A player with ten or more poison counters loses the game.)

## Hoshi Sato, Exolinguist
{4}{U} — Legendary Creature — Human Scientist — 3/3 — uncommon
Federation — When Hoshi Sato enters, look at the top X cards of your library, where X is the number of creature types among non-Borg creatures you control. Put one of them into your hand and the rest on the bottom of your library in a random order.

## Stuck in Summoner's Sanctum
{2}{U} — Enchantment — Aura — common
Flash
Enchant artifact or creature
When this Aura enters, tap enchanted permanent.
Enchanted permanent doesn't untap during its controller's untap step and its activated abilities can't be activated.

## Skyskipper Duo
{4}{U} — Creature — Bird Frog — 3/3 — common
Flying
When this creature enters, exile up to one other target creature you control. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Archivist
{2}{U}{U} — Creature — Human Wizard — 1/1 — rare
{T}: Draw a card.

## Shell Skulkin
{4} — Artifact Creature — Scarecrow — 3/2 — common
{3}: Target blue creature gains shroud until end of turn. (It can't be the target of spells or abilities.)

## Sage of Epityr
{U} — Creature — Human Wizard — 1/1 — common
When this creature enters, look at the top four cards of your library, then put them back in any order.

## Pithing Needle
{1} — Artifact — rare
As this artifact enters, choose a card name.
Activated abilities of sources with the chosen name can't be activated unless they're mana abilities.

## Mortus Strider
{1}{U}{B} — Creature — Skeleton — 1/1 — common
When this creature dies, return it to its owner's hand.

## Captain of the Watch
{4}{W}{W} — Creature — Human Soldier — 3/3 — rare
Vigilance (Attacking doesn't cause this creature to tap.)
Other Soldier creatures you control get +1/+1 and have vigilance.
When this creature enters, create three 1/1 white Soldier creature tokens.

## Nettling Imp
{2}{B} — Creature — Imp — 1/1 — uncommon
{T}: Choose target non-Wall creature the active player has controlled continuously since the beginning of the turn. That creature attacks this turn if able. Destroy it at the beginning of the next end step if it didn't attack this turn. Activate only during an opponent's turn, before attackers are declared.

## Hill Giant Herdgorger
{4}{G}{G} — Creature — Giant — 7/6 — common
When this creature enters, you gain 3 life.

## Discordant Piper
{1}{B} — Creature — Zombie Satyr — 2/1 — common
When this creature dies, create a 0/1 white Goat creature token.

## Exit Specialist
{1}{U} — Creature — Human Detective — 2/1 — uncommon
This creature can't be blocked by creatures with power 3 or greater.
Disguise {1}{U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, return another target creature to its owner's hand.

## Viral Spawning
{2}{G} — Sorcery — uncommon
Create a 3/3 green Phyrexian Beast creature token with toxic 1. (Players dealt combat damage by it also get a poison counter.)
Corrupted — As long as an opponent has three or more poison counters and this card is in your graveyard, it has flashback {2}{G}. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Keranos, God of Storms
{3}{U}{R} — Legendary Enchantment Creature — God — 6/5 — mythic
Indestructible
As long as your devotion to blue and red is less than seven, Keranos isn't a creature.
Reveal the first card you draw on each of your turns. Whenever you reveal a land card this way, draw a card. Whenever you reveal a nonland card this way, Keranos deals 3 damage to any target.

## Ruin Processor
{7} — Creature — Eldrazi Processor — 7/8 — common
When you cast this spell, you may put a card an opponent owns from exile into that player's graveyard. If you do, you gain 5 life.

## Director Nick Fury
{U}{R}{W} — Legendary Creature — Human Spy Hero — 2/4 — mythic
Hero spells you cast cost {1} less to cast.
Whenever you attack, look at the top four cards of your library. You may reveal a Hero card from among them and put that card into your hand. Put the rest on the bottom of your library in a random order.

## Vastwood Hydra
{X}{G}{G} — Creature — Hydra — 0/0 — rare
This creature enters with X +1/+1 counters on it.
When this creature dies, you may distribute a number of +1/+1 counters equal to the number of +1/+1 counters on this creature among any number of creatures you control.

## Dragon Tyrant
{8}{R}{R} — Creature — Dragon — 6/6 — rare
Flying, trample
Double strike (This creature deals both first-strike and regular combat damage.)
At the beginning of your upkeep, sacrifice this creature unless you pay {R}{R}{R}{R}.
{R}: This creature gets +1/+0 until end of turn.

## Counterintelligence
{2}{U}{U} — Sorcery — uncommon
Return one or two target creatures to their owners' hands.

## For the Ancestors
{2}{G} — Instant — rare
Choose a creature type. Look at the top six cards of your library. You may reveal any number of cards of the chosen type from among them and put the revealed cards into your hand. Put the rest on the bottom of your library in a random order.
Flashback {3}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Plague Spitter
{2}{B} — Creature — Phyrexian Horror — 2/2 — uncommon
At the beginning of your upkeep, this creature deals 1 damage to each creature and each player.
When this creature dies, it deals 1 damage to each creature and each player.

## Hero's Demise
{1}{B} — Instant — rare
Destroy target legendary creature.

## Thopter Shop
{3} — Artifact — rare
Whenever one or more artifact creatures you control die, draw a card. This ability triggers only once each turn.
{2}{W}, {T}: Create a 1/1 colorless Thopter artifact creature token with flying.

## Shortcut to Mushrooms
{1}{G} — Enchantment — uncommon
When this enchantment enters, the Ring tempts you.
At the beginning of your end step, if a permanent you controlled left the battlefield this turn, put a +1/+1 counter on target creature you control.

## Boneshard Slasher
{1}{B} — Creature — Horror — 1/1 — uncommon
Flying
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +2/+2 and has "When this creature becomes the target of a spell or ability, sacrifice it."

## Wasteland
(no cost) — Land — rare
{T}: Add {C}.
{T}, Sacrifice this land: Destroy target nonbasic land.

## Festival
{W} — Instant — common
Cast this spell only during an opponent's upkeep.
Creatures can't attack this turn.

## Greater Harvester
{2}{B}{B}{B} — Creature — Horror — 5/6 — rare
At the beginning of your upkeep, sacrifice a permanent.
Whenever this creature deals combat damage to a player, that player sacrifices two permanents of their choice.

## Ritual of Rejuvenation
{2}{W} — Instant — common
You gain 4 life.
Draw a card.

## Doubtless One
{3}{W} — Creature — Cleric Avatar — */* — uncommon
Doubtless One's power and toughness are each equal to the number of Clerics on the battlefield.
Whenever this creature deals damage, you gain that much life.

## Belligerent Whiptail
{3}{R} — Creature — Wurm — 4/2 — common
Landfall — Whenever a land you control enters, this creature gains first strike until end of turn.

## Chimeric Mass
{X} — Artifact — rare
This artifact enters with X charge counters on it.
{1}: Until end of turn, this artifact becomes a Construct artifact creature with "This creature's power and toughness are each equal to the number of charge counters on it."

## Horobi's Whisper
{1}{B}{B} — Instant — Arcane — uncommon
If you control a Swamp, destroy target nonblack creature.
Splice onto Arcane—Exile four cards from your graveyard. (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Tarkir Duneshaper // Burnished Dunestomper
{W} — Creature — Dog Warrior // Creature — Phyrexian Dog Warrior — 1/2 — common
{4}{G/P}: Transform this creature. Activate only as a sorcery. ({G/P} can be paid with either {G} or 2 life.) // Trample

## Runesword
{6} — Artifact — common
{3}, {T}: Target attacking creature gets +2/+0 until end of turn. When that creature leaves the battlefield this turn, sacrifice this artifact. If the creature deals damage to a creature this turn, the creature dealt damage can't be regenerated this turn. If a creature dealt damage by the targeted creature would die this turn, exile that creature instead.

## Monoskelion
{2} — Artifact Creature — Construct — 1/1 — uncommon
This creature enters with a +1/+1 counter on it.
{1}, Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

## Springjack Pasture
(no cost) — Land — rare
{T}: Add {C}.
{4}, {T}: Create a 0/1 white Goat creature token.
{T}, Sacrifice X Goats: Add X mana of any one color. You gain X life.

## Hankyu
{1} — Artifact — Equipment — uncommon
Equipped creature has "{T}: Put an aim counter on Hankyu" and "{T}, Remove all aim counters from Hankyu: This creature deals damage to any target equal to the number of aim counters removed this way."
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Voidmage Husher
{3}{U} — Creature — Human Wizard — 2/2 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, counter target activated ability. (Mana abilities can't be targeted.)
Whenever you cast a spell, you may return this creature to its owner's hand.

## Disruptor Wanderglyph
{4} — Artifact Creature — Golem — 3/4 — common
Whenever this creature attacks, exile target card from an opponent's graveyard.

## Tenza, Godo's Maul
{3} — Legendary Artifact — Equipment — uncommon
Equipped creature gets +1/+1. As long as it's legendary, it gets an additional +2/+2. As long as it's red, it has trample.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Lagonna-Band Elder
{2}{W} — Creature — Centaur Advisor — 3/2 — common
When this creature enters, if you control an enchantment, you gain 3 life.

## Launch
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has flying.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Sudden Spoiling
{1}{B}{B} — Instant — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Until end of turn, creatures target player controls lose all abilities and have base power and toughness 0/2.

## Blighted Agent
{1}{U} — Creature — Phyrexian Human Rogue — 1/1 — common
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
This creature can't be blocked.

## City of Brass
(no cost) — Land — rare
Whenever this land becomes tapped, it deals 1 damage to you.
{T}: Add one mana of any color.

## Wojek Halberdiers
{R}{W} — Creature — Human Soldier — 3/2 — common
Battalion — Whenever this creature and at least two other creatures attack, this creature gains first strike until end of turn.

## Retrieval Agent
{3}{U} — Creature — Human Soldier — 2/5 — common
{2}: This creature gets +1/-1 until end of turn.

## Whirlwind of Thought
{1}{U}{R}{W} — Enchantment — rare
Whenever you cast a noncreature spell, draw a card.

## Sharpened Pitchfork
{2} — Artifact — Equipment — uncommon
Equipped creature has first strike.
As long as equipped creature is a Human, it gets +1/+1.
Equip {1}

## Coils of the Medusa
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/-1.
Sacrifice this Aura: Destroy all non-Wall creatures blocking enchanted creature.

## Return the Favor
{R}{R} — Instant — uncommon
Spree (Choose one or more additional costs.)
+ {1} — Copy target instant spell, sorcery spell, activated ability, or triggered ability. You may choose new targets for the copy.
+ {1} — Change the target of target spell or ability with a single target.

## Crusading Knight
{2}{W}{W} — Creature — Human Knight — 2/2 — rare
Protection from black
This creature gets +1/+1 for each Swamp your opponents control.

## Kazuul, Tyrant of the Cliffs
{3}{R}{R} — Legendary Creature — Ogre Warrior — 5/4 — rare
Whenever a creature an opponent controls attacks, if you're the defending player, create a 3/3 red Ogre creature token unless that creature's controller pays {3}.

## Horizon Canopy
(no cost) — Land — rare
{T}, Pay 1 life: Add {G} or {W}.
{1}, {T}, Sacrifice this land: Draw a card.

## Windrider Patrol
{3}{U}{U} — Creature — Merfolk Wizard — 4/3 — uncommon
Flying
Whenever this creature deals combat damage to a player, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Hindering Touch
{3}{U} — Instant — common
Counter target spell unless its controller pays {2}.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Ranger's Path
{3}{G} — Sorcery — common
Search your library for up to two Forest cards, put them onto the battlefield tapped, then shuffle.

## There and Back Again
{3}{R}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Up to one target creature can't block for as long as you control this Saga. The Ring tempts you.
II — Search your library for a Mountain card, put it onto the battlefield, then shuffle.
III — Create Smaug, a legendary 6/6 red Dragon creature token with flying, haste, and "When Smaug dies, create fourteen Treasure tokens."

## Volrath's Dungeon
{2}{B}{B} — Enchantment — rare
Pay 5 life: Destroy this enchantment. Any player may activate this ability but only during their turn.
Discard a card: Target player puts a card from their hand on top of their library. Activate only as a sorcery.

## Vodalian Hypnotist
{1}{U} — Creature — Merfolk Wizard — 1/1 — uncommon
{2}{B}, {T}: Target player discards a card. Activate only as a sorcery.

## Gaius van Baelsar
{2}{B}{B} — Legendary Creature — Human Soldier — 3/2 — uncommon
When Gaius van Baelsar enters, choose one —
• Each player sacrifices a creature token of their choice.
• Each player sacrifices a nontoken creature of their choice.
• Each player sacrifices an enchantment of their choice.

## Crypt Sliver
{1}{B} — Creature — Sliver — 1/1 — common
All Slivers have "{T}: Regenerate target Sliver."

## Whalebone Glider
{2} — Artifact — uncommon
{2}, {T}: Target creature with power 3 or less gains flying until end of turn.

## Far Wanderings
{2}{G} — Sorcery — common
Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
Threshold — If there are seven or more cards in your graveyard, instead search your library for up to three basic land cards, put them onto the battlefield tapped, then shuffle.

## Savage Gorger
{1}{B}{B} — Creature — Vampire — 1/1 — common
Flying
At the beginning of your end step, if an opponent lost life this turn, put a +1/+1 counter on this creature. (Damage causes loss of life.)

## Open the Gates
{G} — Sorcery — common
Search your library for a basic land card or Gate card, reveal it, put it into your hand, then shuffle.

## Lithophage
{3}{R}{R} — Creature — Insect — 7/7 — rare
At the beginning of your upkeep, sacrifice this creature unless you sacrifice a Mountain.

## Brightspear Zealot
{2}{W} — Creature — Human Soldier — 2/4 — common
Vigilance
This creature gets +2/+0 as long as you've cast two or more spells this turn.

## Synthetic Destiny
{4}{U}{U} — Instant — rare
Exile all creatures you control. At the beginning of the next end step, reveal cards from the top of your library until you reveal that many creature cards, put all creature cards revealed this way onto the battlefield, then shuffle the rest of the revealed cards into your library.

## Salvation Colossus
{6}{W}{W} — Artifact Creature — Construct — 9/9 — rare
Flying, vigilance, trample
Whenever you attack, other creatures you control get +2/+2 and gain indestructible until end of turn.
Unearth—Pay eight {E}. (Pay eight energy counters: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Echoes of the Kin Tree
{1}{W} — Enchantment — uncommon
{2}{W}: Bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

## Scholar of the Lost Trove
{5}{U}{U} — Creature — Sphinx — 5/5 — rare
Flying
When this creature enters, you may cast target instant, sorcery, or artifact card from your graveyard without paying its mana cost. If an instant or sorcery spell cast this way would be put into your graveyard, exile it instead.

## Sun-Blessed Peak
(no cost) — Land — common
This land enters tapped.
{T}: Add {R} or {W}.
{4}, {T}, Sacrifice this land: Draw a card.

## Roadside Reliquary
(no cost) — Land — uncommon
{T}: Add {C}.
{2}, {T}, Sacrifice this land: Draw a card if you control an artifact. Draw a card if you control an enchantment.

## Flash Thompson, Spider-Fan
{1}{W} — Legendary Creature — Human Citizen — 2/2 — uncommon
Flash
When Flash Thompson enters, choose one or both —
• Heckle — Tap target creature.
• Hero Worship — Untap target creature.

## Teferi's Curse
{1}{U} — Enchantment — Aura — common
Enchant artifact or creature
Enchanted permanent has phasing. (It phases in or out before its controller untaps during each of their untap steps. While it's phased out, it's treated as though it doesn't exist.)

## Pristine Angel
{4}{W}{W} — Creature — Angel — 4/4 — mythic
Flying
As long as this creature is untapped, it has protection from artifacts and from each color.
Whenever you cast a spell, you may untap this creature.

## Fathom Mage
{2}{G}{U} — Creature — Human Wizard — 1/1 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Whenever a +1/+1 counter is put on this creature, you may draw a card.

## Borne Upon a Wind
{1}{U} — Instant — rare
You may cast spells this turn as though they had flash.
Draw a card.

## Vastwood Zendikon
{4}{G} — Enchantment — Aura — common
Enchant land
Enchanted land is a 6/4 green Elemental creature. It's still a land.
When enchanted land dies, return that card to its owner's hand.

## Extirpate
{B} — Instant — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Choose target card in a graveyard other than a basic land card. Search its owner's graveyard, hand, and library for all cards with the same name as that card and exile them. Then that player shuffles.

## Animation Module
{1} — Artifact — rare
Whenever one or more +1/+1 counters are put on a permanent you control, you may pay {1}. If you do, create a 1/1 colorless Servo artifact creature token.
{3}, {T}: Choose a counter on target permanent or player. Give that permanent or player another counter of that kind.

## Rite of Harmony
{G}{W} — Instant — rare
Whenever a creature or enchantment you control enters this turn, draw a card.
Flashback {2}{G}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Cloud's Limit Break
{1}{W} — Instant — rare
Tiered (Choose one additional cost.)
• Cross-Slash — {0} — Destroy target tapped creature.
• Blade Beam — {1} — Destroy any number of target tapped creatures with different controllers.
• Omnislash — {3}{W} — Destroy all tapped creatures.

## Asinine Antics
{2}{U}{U} — Sorcery — mythic
You may cast this spell as though it had flash if you pay {2} more to cast it.
For each creature your opponents control, create a Cursed Role token attached to that creature. (If you control another Role on it, put that one into the graveyard. Enchanted creature is 1/1.)

## Spell Contortion
{2}{U} — Instant — uncommon
Multikicker {1}{U} (You may pay an additional {1}{U} any number of times as you cast this spell.)
Counter target spell unless its controller pays {2}. Draw a card for each time Spell Contortion was kicked.

## Second City
(no cost) — Land — Town — rare
{T}: Add {C}.
{T}: Add one mana of any color. Spend this mana only to cast your second spell in a turn. When that mana is spent, create a Deep Dish Pizza token. (It's a Food artifact with "{3}, {T}, Sacrifice this token: You gain 3 life and draw a card.")

## Grave Titan
{4}{B}{B} — Creature — Giant — 6/6 — mythic
Deathtouch
Whenever this creature enters or attacks, create two 2/2 black Zombie creature tokens.

## Root Manipulation
{3}{B}{G} — Sorcery — uncommon
Until end of turn, creatures you control get +2/+2 and gain menace and "Whenever this creature attacks, you gain 1 life." (A creature with menace can't be blocked except by two or more creatures.)

## Surge Mare
{U}{U} — Creature — Horse Fish — 0/5 — uncommon
This creature can't be blocked by green creatures.
Whenever this creature deals damage to an opponent, you may draw a card. If you do, discard a card.
{1}{U}: This creature gets +2/-2 until end of turn.

## Fiery Confluence
{2}{R}{R} — Sorcery — rare
Choose three. You may choose the same mode more than once.
• Fiery Confluence deals 1 damage to each creature.
• Fiery Confluence deals 2 damage to each opponent.
• Destroy target artifact.

## Final Flare
{2}{R} — Instant — common
As an additional cost to cast this spell, sacrifice a creature or enchantment.
Final Flare deals 5 damage to target creature.

## Big Apple, 3 a.m.
(no cost) — Land — rare
This land enters tapped. As it enters, choose a color.
{T}: Add one mana of the chosen color.
{5}, {T}: Create a 1/1 black Rat creature token for each opponent you have.

## Masked Admirers
{2}{G}{G} — Creature — Elf Shaman — 3/2 — rare
When this creature enters, draw a card.
Whenever you cast a creature spell, you may pay {G}{G}. If you do, return this card from your graveyard to your hand.

## Soothsaying
{U} — Enchantment — uncommon
{3}{U}{U}: Shuffle your library.
{X}: Look at the top X cards of your library, then put them back in any order.

## Unified Will
{1}{U} — Instant — uncommon
Counter target spell if you control more creatures than that spell's controller.

## Homing Lightning
{2}{R}{R} — Instant — uncommon
Homing Lightning deals 4 damage to target creature and each other creature with the same name as that creature.

## Hammerhead, Maggia Boss
{1}{B} — Legendary Creature — Human Rogue Villain — 2/1 — uncommon
Sacrifice another creature or artifact: Put a +1/+1 counter on Hammerhead.

## Sporeback Troll
{3}{G} — Creature — Troll Mutant — 0/0 — common
Graft 2 (This creature enters with two +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{1}{G}: Regenerate target creature with a +1/+1 counter on it.

## Simoon
{R}{G} — Instant — uncommon
Simoon deals 1 damage to each creature target opponent controls.

## Thraben Sentry // Thraben Militia
{3}{W} — Creature — Human Soldier // Creature — Human Soldier — 2/2 — common
Vigilance
Whenever another creature you control dies, you may transform this creature. // Trample

## Lyev Skyknight
{1}{W}{U} — Creature — Human Knight — 3/1 — common
Flying
When this creature enters, detain target nonland permanent an opponent controls. (Until your next turn, that permanent can't attack or block and its activated abilities can't be activated.)

## Duskana, the Rage Mother
{2}{R}{G}{W} — Legendary Creature — Bear — 5/5 — mythic
When Duskana enters, draw a card for each creature you control with base power and toughness 2/2.
Whenever a creature you control with base power and toughness 2/2 attacks, it gets +3/+3 until end of turn.

## Willie Lumpkin, Postman
{W}{U} — Legendary Creature — Human Citizen — 1/3 — rare
Willie Lumpkin can't be blocked.
Whenever Willie Lumpkin deals combat damage to an opponent, you draw a card and that player may draw a card. If they do, that player can't attack you or permanents you control during their next turn.

## Sarek, Federation Ambassador
{1}{G}{W}{U} — Legendary Creature — Vulcan Advisor — 0/5 — rare
Federation — At the beginning of combat on your turn, draw a card for every five creature types among non-Borg creatures you control. If you draw three or more cards this way, put two +1/+1 counters on each creature you control.

## Enthralling Hold
{3}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
You can't choose an untapped creature as this spell's target as you cast it.
You control enchanted creature.

## Graceful Cat
{2}{W} — Creature — Cat — 2/2 — common
Whenever this creature attacks, it gets +1/+1 until end of turn.

## Roving Keep
{7} — Artifact Creature — Wall — 5/7 — common
Defender
{7}: This creature gets +2/+0 and gains trample until end of turn. It can attack this turn as though it didn't have defender.

## Magma Giant
{5}{R}{R} — Creature — Giant — 5/5 — rare
When this creature enters, it deals 2 damage to each creature and each player.

## Peer Through Depths
{1}{U} — Instant — Arcane — common
Look at the top five cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Sanguine Syphoner
{1}{B} — Creature — Vampire Warlock — 1/3 — common
Whenever this creature attacks, each opponent loses 1 life and you gain 1 life.

## Necromantic Selection
{4}{B}{B}{B} — Sorcery — rare
Destroy all creatures, then return a creature card put into a graveyard this way to the battlefield under your control. It's a black Zombie in addition to its other colors and types. Exile Necromantic Selection.

## Marchesa, Dealer of Death
{U}{B}{R} — Legendary Creature — Human Rogue — 3/4 — rare
Whenever you commit a crime, you may pay {1}. If you do, look at the top two cards of your library. Put one of them into your hand and the other into your graveyard. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Kasmina, Enigma Sage
{1}{G}{U} — Legendary Planeswalker — Kasmina — mythic
Each other planeswalker you control has the loyalty abilities of Kasmina.
+2: Scry 1.
−X: Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it.
−8: Search your library for an instant or sorcery card that shares a color with this planeswalker, exile that card, then shuffle. You may cast that card without paying its mana cost.

## Silver Shroud Costume
{2} — Artifact — Equipment — rare
Flash
When this Equipment enters, attach it to target creature you control. That creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
Equipped creature can't be blocked.
Equip {3}

## Voltaic Visionary // Volt-Charged Berserker
{1}{R} — Creature — Human Wizard // Creature — Human Berserker — 3/1 — uncommon
{T}: This creature deals 2 damage to you. Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.
When you play a card exiled with this creature, transform this creature. // This creature can't block.

## K'rrik, Son of Yawgmoth
{4}{B/P}{B/P}{B/P} — Legendary Creature — Phyrexian Horror Minion — 2/2 — rare
({B/P} can be paid with either {B} or 2 life.)
Lifelink
For each {B} in a cost, you may pay 2 life rather than pay that mana.
Whenever you cast a black spell, put a +1/+1 counter on K'rrik.

## Daybreak Charger
{1}{W} — Creature — Unicorn — 3/1 — common
When this creature enters, target creature gets +2/+0 until end of turn.

## Gnarled Sage
{3}{G}{G} — Creature — Treefolk Druid — 4/4 — common
Reach (This creature can block creatures with flying.)
As long as you've drawn two or more cards this turn, this creature gets +0/+2 and has vigilance. (Attacking doesn't cause it to tap.)

## Coral Sword
{R} — Artifact — Equipment — uncommon
Flash
When this Equipment enters, attach it to target creature you control. That creature gains first strike until end of turn.
Equipped creature gets +1/+0.
Equip {1}

## The Promise of Kahless
{4}{B} — Sorcery — rare
You may sacrifice a Klingon or Warrior. If you do, return all other Klingon and Warrior creature cards from your graveyard to the battlefield.

## Aurora Shifter
{1}{U} — Creature — Shapeshifter — 1/3 — rare
Whenever this creature deals combat damage to a player, you get that many {E}.
At the beginning of combat on your turn, you may pay {E}{E}. When you do, this creature becomes a copy of another target creature you control, except it has this ability and "Whenever this creature deals combat damage to a player, you get that many {E}."

## Arcane Artisan
{2}{U} — Creature — Human Wizard — 0/3 — mythic
{2}{U}, {T}: Target player draws a card, then exiles a card from their hand. If a creature card is exiled this way, that player creates a token that's a copy of that card.
When this creature leaves the battlefield, exile all tokens created with it at the beginning of the next end step.

## Nightmare Unmaking
{3}{B}{B} — Sorcery — rare
Choose one —
• Exile each creature with power greater than the number of cards in your hand.
• Exile each creature with power less than the number of cards in your hand.

## Servant of the Conduit
{1}{G} — Creature — Elf Druid — 2/2 — uncommon
When this creature enters, you get {E}{E} (two energy counters).
{T}, Pay {E}: Add one mana of any color.

## Mindclaw Shaman
{4}{R} — Creature — Lizard Shaman — 2/2 — uncommon
When this creature enters, target opponent reveals their hand. You may cast an instant or sorcery spell from among those cards without paying its mana cost.

## Pyromania
{2}{R} — Enchantment — uncommon
{1}{R}, Discard a card at random: This enchantment deals 1 damage to any target.
{1}{R}, Sacrifice this enchantment: It deals 1 damage to any target.

## Sword of Body and Mind
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from green and from blue.
Whenever equipped creature deals combat damage to a player, you create a 2/2 green Wolf creature token and that player mills ten cards.
Equip {2}

## Soul Read
{3}{U} — Instant — common
Choose one —
• Counter target spell unless its controller pays {4}.
• Draw two cards.

## Chthonian Nightmare
{1}{B} — Enchantment — rare
When this enchantment enters, you get {E}{E}{E} (three energy counters).
Pay X {E}, Sacrifice a creature, Return this enchantment to its owner's hand: Return target creature card with mana value X from your graveyard to the battlefield. Activate only as a sorcery.

## Rampaging Brontodon
{5}{G}{G} — Creature — Dinosaur — 7/7 — rare
Trample
Whenever this creature attacks, it gets +1/+1 until end of turn for each land you control.

## Sazh Katzroy
{3}{G} — Legendary Creature — Human Pilot — 3/3 — rare
When Sazh Katzroy enters, you may search your library for a Bird or basic land card, reveal it, put it into your hand, then shuffle.
Whenever Sazh Katzroy attacks, put a +1/+1 counter on target creature, then double the number of +1/+1 counters on that creature.

## Stubborn Burrowfiend
{1}{G} — Creature — Badger Beast Mount — 2/2 — uncommon
Whenever this creature becomes saddled for the first time each turn, mill two cards, then this creature gets +X/+X until end of turn, where X is the number of creature cards in your graveyard.
Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Rambunctious Mutt
{3}{W}{W} — Creature — Dog — 3/4 — common
When this creature enters, destroy target artifact or enchantment an opponent controls.

## Razor Barrier
{1}{W} — Instant — common
Target permanent you control gains protection from artifacts or from the color of your choice until end of turn.

## Kitsune's Technique
{4}{U}{U} — Instant — rare
Sneak {1}{U} (You may cast this spell for {1}{U} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Target opponent mills half their library, rounded up.

## Goliath Hatchery
{4}{G}{G} — Enchantment — rare
When this enchantment enters, create two 3/3 green Phyrexian Beast creature tokens with toxic 1. (Players dealt combat damage by them also get a poison counter.)
Corrupted — At the beginning of your upkeep, if an opponent has three or more poison counters, choose a creature you control, then draw cards equal to its total toxic value.

## Llanowar Loamspeaker
{1}{G} — Creature — Elf Druid — 1/3 — rare
{T}: Add one mana of any color.
{T}: Target land you control becomes a 3/3 Elemental creature with haste until end of turn. It's still a land. Activate only as a sorcery.

## Captain America, Wings of Freedom
{2}{W} — Legendary Creature — Human Soldier Hero — 3/1 — rare
Flying, first strike, ward {1}
Whenever Captain America attacks, each other Hero you control gets +X/+X until end of turn, where X is Captain America's toughness.

## Merrow Skyswimmer
{3}{W/U}{W/U} — Creature — Merfolk Soldier — 2/2 — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Flying, vigilance
When this creature enters, create a 1/1 white and blue Merfolk creature token.

## Eldrazi Aggressor
{2}{R} — Creature — Eldrazi Drone — 2/3 — common
Devoid (This card has no color.)
This creature has haste as long as you control another colorless creature.

## Fear of Missing Out
{1}{R} — Enchantment Creature — Nightmare — 2/3 — rare
When this creature enters, discard a card, then draw a card.
Delirium — Whenever this creature attacks for the first time each turn, if there are four or more card types among cards in your graveyard, untap target creature. After this phase, there is an additional combat phase.

## Hunted Troll
{2}{G}{G} — Creature — Troll Warrior — 8/4 — rare
When this creature enters, target opponent creates four 1/1 blue Faerie creature tokens with flying.
{G}: Regenerate this creature.

## Fall of the Titans
{X}{X}{R} — Instant — rare
Surge {X}{R} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
Fall of the Titans deals X damage to each of up to two targets.

## Life of Toshiro Umezawa // Memory of Toshiro
{1}{B} — Enchantment — Saga // Enchantment Creature — Human Samurai — uncommon
(As this Saga enters and after your draw step, add a lore counter.)
I, II — Choose one —
• Target creature gets +2/+2 until end of turn.
• Target creature gets -1/-1 until end of turn.
• You gain 2 life.
III — Exile this Saga, then return it to the battlefield transformed under your control. // {T}, Pay 1 life: Add {B}. Spend this mana only to cast an instant or sorcery spell.

## Romulan Bird-of-Prey
{1}{U} — Artifact — Spacecraft — 4/4 — rare
Cloaking Device — As long as this Spacecraft isn't a creature, it has hexproof.
Whenever you cast a noncreature spell, if this Spacecraft isn't a creature, put two charge counters on it.
Station
8+ | Flying

## Ajani's Last Stand
{2}{W}{W} — Enchantment — rare
Whenever a creature or planeswalker you control dies, you may sacrifice this enchantment. If you do, create a 4/4 white Avatar creature token with flying.
When a spell or ability an opponent controls causes you to discard this card, if you control a Plains, create a 4/4 white Avatar creature token with flying.

## Unstable Footing
{R} — Instant — uncommon
Kicker {3}{R} (You may pay an additional {3}{R} as you cast this spell.)
Damage can't be prevented this turn. If this spell was kicked, it deals 5 damage to target player or planeswalker.

## Harmony of Nature
{2}{G} — Sorcery — uncommon
Tap any number of untapped creatures you control. You gain 4 life for each creature tapped this way.

## Burning Curiosity
{2}{R} — Sorcery — common
As an additional cost to cast this spell, you may blight 1. (You may put a -1/-1 counter on a creature you control.)
Exile the top two cards of your library. If this spell's additional cost was paid, exile the top three cards instead. Until the end of your next turn, you may play those cards.

## Demolisher Spawn
{5}{G}{G} — Enchantment Creature — Horror — 7/7 — rare
Trample, haste
Delirium — Whenever this creature attacks, if there are four or more card types among cards in your graveyard, other attacking creatures get +4/+4 until end of turn.

## Youthful Valkyrie
{1}{W} — Creature — Angel — 1/3 — uncommon
Flying
Whenever another Angel you control enters, put a +1/+1 counter on this creature.

## Tannuk, Memorial Ensign
{1}{R}{G} — Legendary Creature — Kavu Pilot — 2/4 — uncommon
Landfall — Whenever a land you control enters, Tannuk deals 1 damage to each opponent. If this is the second time this ability has resolved this turn, draw a card.

## Basilica Skullbomb
{1} — Artifact — common
{1}, Sacrifice this artifact: Draw a card.
{2}{W}, Sacrifice this artifact: Target creature you control gets +2/+2 and gains flying until end of turn. Draw a card. Activate only as a sorcery.

## Haytham Kenway
{2}{W}{U} — Legendary Creature — Human Knight — 3/3 — rare
Protection from Assassins
Other Knights you control get +2/+2 and have protection from Assassins.
When Haytham Kenway enters, for each opponent, exile up to one target creature that player controls until Haytham Kenway leaves the battlefield.

## Auratog
{1}{W} — Creature — Atog — 1/2 — special
Sacrifice an enchantment: This creature gets +2/+2 until end of turn.
