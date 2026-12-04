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

## Heavy Mattock
{3} — Artifact — Equipment — common
Equipped creature gets +1/+1.
As long as equipped creature is a Human, it gets an additional +1/+1.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Nightmares and Daydreams
{2}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III — Until your next turn, whenever you cast an instant or sorcery spell, target player mills cards equal to that spell's mana value.
IV — Draw a card. If a graveyard has twenty or more cards in it, draw three cards instead.

## Blighted Steppe
(no cost) — Land — uncommon
{T}: Add {C}.
{3}{W}, {T}, Sacrifice this land: You gain 2 life for each creature you control.

## Price of Progress
{1}{R} — Instant — uncommon
Price of Progress deals damage to each player equal to twice the number of nonbasic lands that player controls.

## Era of Innovation
{1}{U} — Enchantment — uncommon
Whenever an artifact or Artificer you control enters, you may pay {1}. If you do, you get {E}{E} (two energy counters).
Pay six {E}, Sacrifice this enchantment: Draw three cards.

## Pyknite
{2}{G} — Creature — Ouphe — 1/1 — common
When this creature enters, draw a card at the beginning of the next turn's upkeep.

## Dawn of Hope
{1}{W} — Enchantment — rare
Whenever you gain life, you may pay {2}. If you do, draw a card.
{3}{W}: Create a 1/1 white Soldier creature token with lifelink.

## Lieutenant Nyota Uhura
{2}{U} — Legendary Creature — Human Officer — 2/3 — rare
Strange new worlds — {4}, {T}: Target opponent exiles the top X cards of their library, where X is the number of differently named lands you control. You may cast an instant or sorcery spell from among them without paying its mana cost. Then that player puts the rest on the bottom of their library in a random order.

## Rope
{G} — Artifact — Clue Equipment — uncommon
Equipped creature gets +1/+2, has reach, and can't be blocked by more than one creature.
{2}, Sacrifice this Equipment: Draw a card.
Equip {3}

## Hard Cover
{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +0/+2 and has "{T}: Draw a card, then discard a card."

## Dragon Fodder
{1}{R} — Sorcery — common
Create two 1/1 red Goblin creature tokens.

## Stampeding Elk Herd
{3}{G}{G} — Creature — Elk — 5/5 — common
Formidable — Whenever this creature attacks, if creatures you control have total power 8 or greater, creatures you control gain trample until end of turn.

## Frontline Sage
{2}{U} — Creature — Human Wizard — 0/1 — common
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
{U}, {T}: Draw a card, then discard a card.

## Mind Drain
{2}{B} — Sorcery — common
Target opponent discards two cards, mills a card, and loses 1 life. You gain 1 life. (To mill a card, a player puts the top card of their library into their graveyard.)

## Nihilith
{4}{B}{B} — Creature — Horror — 4/4 — rare
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Suspend 7—{1}{B} (Rather than cast this card from your hand, you may pay {1}{B} and exile it with seven time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
Whenever a card is put into an opponent's graveyard from anywhere, if this card is suspended, you may remove a time counter from this card.

## Enraging Licid
{1}{R} — Creature — Licid — 1/1 — uncommon
{R}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {R} to end this effect.
Enchanted creature has haste.

## Giantfall
{1}{R} — Instant — uncommon
Choose one —
• Target creature you control deals damage equal to its power to target creature an opponent controls.
• Destroy target artifact.

## Liliana, the Last Hope
{1}{B}{B} — Legendary Planeswalker — Liliana — mythic
+1: Up to one target creature gets -2/-1 until your next turn.
−2: Mill two cards, then you may return a creature card from your graveyard to your hand.
−7: You get an emblem with "At the beginning of your end step, create X 2/2 black Zombie creature tokens, where X is two plus the number of Zombies you control."

## Cloudshift
{W} — Instant — common
Exile target creature you control, then return that card to the battlefield under your control.

## Mutational Advantage
{1}{G}{U} — Instant — rare
Permanents you control with counters on them gain hexproof and indestructible until end of turn. Prevent all damage that would be dealt to those permanents this turn. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Battle of Wolf 359
{3}{B}{B} — Sorcery — rare
All nonartifact creatures get -X/-X until end of turn, where X is the number of artifact creatures you control.

## Sword Coast Serpent // Capsizing Wave
{5}{U}{U} // {1}{U} — Creature — Serpent Dragon // Instant — Adventure — 6/6 — common
This creature can't be blocked as long as you've cast a noncreature spell this turn. // Return target creature to its owner's hand. (Then exile this card. You may cast the creature later from exile.)

## Imperious Perfect
{2}{G} — Creature — Elf Warrior — 2/2 — uncommon
Other Elves you control get +1/+1.
{G}, {T}: Create a 1/1 green Elf Warrior creature token.

## Ghirapur Gearcrafter
{2}{R} — Creature — Human Artificer — 2/1 — common
When this creature enters, create a 1/1 colorless Thopter artifact creature token with flying. (A creature with flying can't be blocked except by creatures with flying or reach.)

## Tempest Caller
{2}{U}{U} — Creature — Merfolk Wizard — 2/3 — uncommon
When this creature enters, tap all creatures target opponent controls.

## Demonic Covenant
{4}{B}{B} — Kindred Enchantment — Demon — rare
Whenever one or more Demons you control attack a player, you draw a card and lose 1 life.
At the beginning of your end step, create a 5/5 black Demon creature token with flying, then mill two cards. If two cards that share all their card types were milled this way, sacrifice this enchantment.

## The Unbeatable Squirrel Girl
{1}{G}{G}{G} — Legendary Creature — Squirrel Human Hero — 4/4 — rare
Do You Like Squirrels? — Whenever The Unbeatable Squirrel Girl enters or attacks, create a 1/1 green Squirrel creature token.
I LOVE Squirrels! — {1}{G}{G}{G}: Create X 1/1 green Squirrel creature tokens, where X is the number of Squirrels you control.

## Uthros Scanship
{3}{U} — Artifact — Spacecraft — 4/4 — uncommon
When this Spacecraft enters, draw two cards, then discard a card.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
8+ | Flying

## Industrial Advancement
{3}{R} — Enchantment — rare
At the beginning of your end step, you may sacrifice a creature. If you do, look at the top X cards of your library, where X is that creature's mana value. You may put a creature card from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Meteor Swarm
{X}{R}{R}{R} — Sorcery — rare
Meteor Swarm deals 8 damage divided as you choose among X target creatures and/or planeswalkers.

## Dungrove Elder
{2}{G} — Creature — Treefolk — */* — rare
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
Dungrove Elder's power and toughness are each equal to the number of Forests you control.

## Hidden Volcano
(no cost) — Land — Cave — common
This land enters tapped.
{T}: Add {R}.
{4}{R}, {T}, Sacrifice this land: Discover 4. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Consume Spirit
{X}{1}{B} — Sorcery — uncommon
Spend only black mana on X.
Consume Spirit deals X damage to any target and you gain X life.

## Time Sieve
{U}{B} — Artifact — rare
{T}, Sacrifice five artifacts: Take an extra turn after this one.

## Archangel Avacyn // Avacyn, the Purifier
{3}{W}{W} — Legendary Creature — Angel // Legendary Creature — Angel — 4/4 — mythic
Flash
Flying, vigilance
When Archangel Avacyn enters, creatures you control gain indestructible until end of turn.
When a non-Angel creature you control dies, transform Archangel Avacyn at the beginning of the next upkeep. // Flying
When this creature transforms into Avacyn, the Purifier, it deals 3 damage to each other creature and each opponent.

## Bone Dragon
{3}{B}{B} — Creature — Dragon Skeleton — 5/4 — mythic
Flying
{3}{B}{B}, Exile seven other cards from your graveyard: Return this card from your graveyard to the battlefield tapped.

## Daily Bugle Newspaper
{2} — Artifact — uncommon
{2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Starlight Invoker
{1}{W} — Creature — Human Cleric Mutant — 1/3 — uncommon
{7}{W}: You gain 5 life.

## Lich-Knights' Conquest
{4}{B} — Sorcery — rare
Sacrifice any number of artifacts, enchantments, and/or tokens. Return that many creature cards from your graveyard to the battlefield.

## Tegwyll's Scouring
{4}{B}{B} — Sorcery — rare
You may cast this spell as though it had flash by tapping three untapped creatures you control with flying in addition to paying its other costs.
Destroy all creatures. Create three 1/1 black Faerie Rogue creature tokens with flying.

## Sinister Sabotage
{1}{U}{U} — Instant — common
Counter target spell.
Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Dense Foliage
{2}{G} — Enchantment — rare
Creatures can't be the targets of spells.

## Rafiq of the Many
{1}{G}{W}{U} — Legendary Creature — Human Knight — 3/3 — rare
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
Whenever a creature you control attacks alone, it gains double strike until end of turn.

## Capricious Hellraiser
{3}{R}{R}{R} — Creature — Phyrexian Dragon — 4/4 — mythic
This spell costs {3} less to cast if you have nine or more cards in your graveyard.
Flying
When this creature enters, exile three cards at random from your graveyard. Choose a noncreature, nonland card from among them and copy it. You may cast the copy without paying its mana cost.

## Leering Onlooker
{1}{B} — Creature — Vampire — 1/3 — uncommon
Flying
{2}{B}{B}, Exile this card from your graveyard: Create two tapped 1/1 black Bat creature tokens with flying.

## Stop Cold
{3}{U} — Enchantment — Aura — common
Flash
Enchant artifact or creature
When this Aura enters, tap enchanted permanent.
Enchanted permanent loses all abilities and doesn't untap during its controller's untap step.

## Firemind's Foresight
{5}{U}{R} — Instant — rare
Search your library for an instant card with mana value 3, reveal it, and put it into your hand. Then repeat this process for instant cards with mana values 2 and 1. Then shuffle.

## Get a Leg Up
{G} — Instant — uncommon
Until end of turn, target creature gets +1/+1 for each creature you control and gains reach.

## Leonin Squire
{1}{W} — Creature — Cat Soldier — 2/2 — common
When this creature enters, return target artifact card with mana value 1 or less from your graveyard to your hand.

## Kiki-Jiki, Mirror Breaker
{2}{R}{R}{R} — Legendary Creature — Goblin Shaman — 2/2 — mythic
Haste
{T}: Create a token that's a copy of target nonlegendary creature you control, except it has haste. Sacrifice it at the beginning of the next end step.

## Angel of Jubilation
{1}{W}{W}{W} — Creature — Angel — 3/3 — rare
Flying
Other nonblack creatures you control get +1/+1.
Players can't pay life or sacrifice creatures to cast spells or activate abilities.

## Maze Sentinel
{5}{W} — Creature — Elemental — 3/6 — common
Vigilance
Multicolored creatures you control have vigilance.

## Immortus, Master of Eternity
{2}{U}{U} — Legendary Creature — Human Hero Villain — 2/2 — mythic
{T}: Add {U} for each card you've drawn this turn. Spend this mana only to cast noncreature spells.
Power-up — {5}{U}{U}: Each player shuffles their hand and graveyard into their library, then draws seven cards. Put a +1/+1 counter on Immortus. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Abandon Attachments
{1}{U/R} — Instant — Lesson — common
You may discard a card. If you do, draw two cards.

## Thistledown Duo
{2}{W/U} — Creature — Kithkin Soldier Wizard — 2/2 — common
Whenever you cast a white spell, this creature gets +1/+1 until end of turn.
Whenever you cast a blue spell, this creature gains flying until end of turn.

## Esper Stormblade
{W/B}{U} — Artifact Creature — Vedalken Wizard — 2/1 — common
As long as you control another multicolored permanent, this creature gets +1/+1 and has flying.

## Elvish Hydromancer
{2}{G} — Creature — Elf Wizard — 3/2 — uncommon
Kicker {3}{U} (You may pay an additional {3}{U} as you cast this spell.)
When this creature enters, if it was kicked, create a token that's a copy of target creature you control.

## Thalakos Mistfolk
{2}{U} — Creature — Thalakos Illusion — 2/1 — common
Shadow (This creature can block or be blocked by only creatures with shadow.)
{U}: Put this creature on top of its owner's library.

## Bloodthirsty Ogre
{2}{B} — Creature — Ogre Warrior Shaman — 3/1 — uncommon
{T}: Put a devotion counter on this creature.
{T}: Target creature gets -X/-X until end of turn, where X is the number of devotion counters on this creature. Activate only if you control a Demon.

## Ruthless Knave
{2}{B} — Creature — Orc Pirate — 3/2 — uncommon
{2}{B}, Sacrifice a creature: Create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
Sacrifice three Treasures: Draw a card.

## Zurgo Stormrender
{R}{W}{B} — Legendary Creature — Orc Warrior — 3/3 — mythic
Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
Whenever a creature token you control leaves the battlefield, draw a card if it was attacking. Otherwise, each opponent loses 1 life.

## Ill-Timed Explosion
{2}{U}{R} — Sorcery — rare
Draw two cards. Then you may discard two cards. When you do, Ill-Timed Explosion deals X damage to each creature, where X is the greatest mana value among cards discarded this way.

## Overclocked Electromancer
{2}{R} — Creature — Lizard Wizard — 2/2 — rare
At the beginning of combat on your turn, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on this creature.
Whenever this creature attacks, double its power until end of turn.
Whenever this creature deals combat damage to a creature, if that creature was dealt excess damage this turn, you get X {E}, where X is that excess damage.

## Hellkite Overlord
{4}{B}{R}{R}{G} — Creature — Dragon — 8/8 — mythic
Flying, trample, haste
{R}: This creature gets +1/+0 until end of turn.
{B}{G}: Regenerate this creature.

## Practiced Scrollsmith
{R}{R/W}{W} — Creature — Dwarf Cleric — 3/2 — uncommon
First strike
When this creature enters, exile target noncreature, nonland card from your graveyard. Until the end of your next turn, you may cast that card.

## Farsight Mask
{5} — Artifact — uncommon
Whenever a source an opponent controls deals damage to you, if this artifact is untapped, you may draw a card.

## Brambleback Brute
{2}{R} — Creature — Giant Warrior — 4/5 — common
This creature enters with two -1/-1 counters on it.
{1}{R}, Remove a counter from this creature: Target creature can't block this turn. Activate only as a sorcery.

## Lightbringer
{2}{W} — Creature — Kor Rebel — 2/2 — common
{T}, Sacrifice this creature: Exile target black creature.

## Darting Merfolk
{1}{U} — Creature — Merfolk — 1/1 — common
{U}: Return this creature to its owner's hand.

## Falkenrath Perforator
{1}{R} — Creature — Vampire — 2/1 — common
Whenever this creature attacks, it deals 1 damage to defending player.

## Smaug, Wicked Worm
{3}{B}{R} — Legendary Creature — Dragon — 5/5 — rare
Flying
When Smaug enters, create X tapped Treasure tokens, where X is the number of artifacts your opponents control.
Whenever you cast a spell, if mana from a Treasure was spent to cast it, you draw a card and lose 1 life.

## Plagiarize
{3}{U} — Instant — rare
Until end of turn, if target player would draw a card, instead that player skips that draw and you draw a card.

## Experiment Twelve
{3}{G} — Creature — Elf Lizard Warrior — 4/4 — rare
Trample
Whenever this creature or another creature you control is turned face up, put +1/+1 counters on that creature equal to its power.
Disguise {4}{G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Heartwood Crafter // Soul Tether
{G} // {2}{R/G} — Creature — Elf Artificer // Sorcery — 1/1 — uncommon
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
{T}: Add {C}. This mana can't be spent to cast spells from your hand. // Create a Heartwood token. (It's a red and green artifact with "{T}: Add {R} or {G}.")

## Basalt Ravager
{3}{R} — Creature — Giant Wizard — 4/2 — uncommon
When this creature enters, it deals X damage to any target, where X is the greatest number of creatures you control that have a creature type in common.

## Breaker of Creation
{6}{C}{C} — Creature — Eldrazi — 8/4 — uncommon
When you cast this spell, you gain 1 life for each colorless permanent you control.
Hexproof from each color
Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)

## Gift of Tusks
{U} — Instant — uncommon
Until end of turn, target creature loses all abilities and becomes a green Elephant with base power and toughness 3/3.

## Claws Out
{3}{W}{W} — Instant — uncommon
Affinity for Cats (This spell costs {1} less to cast for each Cat you control.)
Creatures you control get +2/+2 until end of turn.

## Liliana's Talent
{B}{B} — Enchantment — Aura — rare
Enchant planeswalker
Enchanted planeswalker has "[−8]: Put all creature cards from all graveyards onto the battlefield under your control."
Whenever a creature deals damage to enchanted planeswalker, destroy that creature.

## General Marhault Elsdragon
{2}{R}{G} — Legendary Creature — Elf Warrior — 4/4 — uncommon
Whenever a creature you control becomes blocked, it gets +3/+3 until end of turn for each creature blocking it.

## Sarkhan, Dragonsoul
{4}{R}{R} — Legendary Planeswalker — Sarkhan — mythic
+2: Sarkhan deals 1 damage to each opponent and each creature your opponents control.
−3: Sarkhan deals 4 damage to target player or planeswalker.
−9: Search your library for any number of Dragon creature cards, put them onto the battlefield, then shuffle.

## Manhole Missile
{1}{R} — Instant — common
Manhole Missile deals 3 damage to target creature. You may put a card from your hand on the bottom of your library. If you do, draw a card.

## Call to the Netherworld
{B} — Sorcery — common
Return target black creature card from your graveyard to your hand.
Madness {0} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Deadpool, Trading Card
{2}{B}{R} — Legendary Creature — Mutant Mercenary Hero — 5/3 — mythic
As Deadpool enters, you may exchange his text box and another creature's.
At the beginning of your upkeep, you lose 3 life.
{3}, Sacrifice this creature: Each other player draws a card.

## Owlbear
{3}{G}{G} — Creature — Bird Bear — 4/4 — common
Trample
Keen Senses — When this creature enters, draw a card.

## Planetary Annihilation
{3}{R}{R} — Sorcery — rare
Each player chooses six lands they control, then sacrifices the rest. Planetary Annihilation deals 6 damage to each creature.

## City on Fire
{5}{R}{R}{R} — Enchantment — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
If a source you control would deal damage to a permanent or player, it deals triple that damage instead.

## Giant Tortoise
{1}{U} — Creature — Turtle — 1/1 — common
This creature gets +0/+3 as long as it's untapped.

## Voja, Jaws of the Conclave
{2}{R}{G}{W} — Legendary Creature — Wolf — 5/5 — mythic
Vigilance, trample, ward {3}
Whenever Voja attacks, put X +1/+1 counters on each creature you control, where X is the number of Elves you control. Draw a card for each Wolf you control.

## Interface Ace
{1}{W} — Artifact Creature — Robot Pilot — 0/4 — common
This creature saddles Mounts and crews Vehicles using its toughness rather than its power.
Whenever this creature becomes tapped during your turn, untap it. This ability triggers only once each turn.

## Staff of the Mind Magus
{3} — Artifact — uncommon
Whenever you cast a blue spell or an Island you control enters, you gain 1 life.

## Armored Guardian
{3}{W}{U} — Creature — Cat Soldier — 2/5 — rare
{1}{W}{W}: Target creature you control gains protection from the color of your choice until end of turn.
{1}{U}{U}: This creature gains shroud until end of turn. (It can't be the target of spells or abilities.)

## Trinisphere
{3} — Artifact — mythic
As long as this artifact is untapped, each spell that would cost less than three mana to cast costs three mana to cast. (Additional mana in the cost may be paid with any color of mana or colorless mana. For example, a spell that would cost {1}{B} to cast costs {2}{B} to cast instead.)

## Ebony Charm
{B} — Instant — common
Choose one —
• Target opponent loses 1 life and you gain 1 life.
• Exile up to three target cards from a single graveyard.
• Target creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

## Dawn of the Dead
{2}{B}{B}{B} — Enchantment — rare
At the beginning of your upkeep, you lose 1 life.
At the beginning of your upkeep, you may return target creature card from your graveyard to the battlefield. That creature gains haste until end of turn. Exile it at the beginning of the next end step.

## Blowfly Infestation
{2}{B} — Enchantment — uncommon
Whenever a creature dies, if it had a -1/-1 counter on it, put a -1/-1 counter on target creature.

## Primal Whisperer
{4}{G} — Creature — Elf Soldier — 2/2 — rare
This creature gets +2/+2 for each face-down creature on the battlefield.
Morph {3}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Disruption Protocol
{U}{U} — Instant — common
As an additional cost to cast this spell, tap an untapped artifact you control or pay {1}.
Counter target spell.

## Scrounging Bandar
{1}{G} — Creature — Cat Monkey — 0/0 — common
This creature enters with two +1/+1 counters on it.
At the beginning of your upkeep, you may move any number of +1/+1 counters from this creature onto another target creature.

## Flick a Coin
{2}{R} — Instant — common
Flick a Coin deals 1 damage to any target. You create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Draw a card.

## Visions
{W} — Sorcery — uncommon
Look at the top five cards of target player's library. You may then have that player shuffle that library.

## Tazri, Beacon of Unity
{4}{W} — Legendary Creature — Human Warrior — 4/6 — mythic
This spell costs {1} less to cast for each creature in your party.
{2/U}{2/B}{2/R}{2/G}: Look at the top six cards of your library. You may reveal up to two Cleric, Rogue, Warrior, Wizard, and/or Ally cards from among them and put them into your hand. Put the rest on the bottom of your library in a random order.

## Necratog
{1}{B}{B} — Creature — Atog — 1/2 — uncommon
Exile the top creature card of your graveyard: this creature gets +2/+2 until end of turn.

## Poisonbelly Ogre
{4}{B} — Creature — Ogre Warrior — 3/3 — common
Whenever another creature enters, its controller loses 1 life.

## Triad of Fates
{2}{W}{B} — Legendary Creature — Human Wizard — 3/3 — rare
{1}, {T}: Put a fate counter on another target creature.
{W}, {T}: Exile target creature that has a fate counter on it, then return it to the battlefield under its owner's control.
{B}, {T}: Exile target creature that has a fate counter on it. Its controller draws two cards.

## Wingblade Disciple
{2}{U} — Creature — Human Monk — 2/2 — uncommon
Flying
Flurry — Whenever you cast your second spell each turn, create a 1/1 white Bird creature token with flying.

## Ulvenwald Oddity // Ulvenwald Behemoth
{2}{G}{G} — Creature — Beast // Creature — Beast Horror — 4/4 — rare
Trample, haste
{5}{G}{G}: Transform this creature. // Trample, haste
Other creatures you control get +1/+1 and have trample and haste.

## Parallax Inhibitor
{2} — Artifact — rare
{1}, {T}, Sacrifice this artifact: Put a fade counter on each permanent with fading you control.

## Ego Drain
{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card. If you don't control a Faerie, exile a card from your hand.

## Dragon-Scarred Bear
{2}{G} — Creature — Bear — 3/2 — common
Formidable — {1}{G}: Regenerate this creature. Activate only if creatures you control have total power 8 or greater.

## Mirrorworks
{5} — Artifact — rare
Whenever another nontoken artifact you control enters, you may pay {2}. If you do, create a token that's a copy of that artifact.

## Stangg
{4}{R}{G} — Legendary Creature — Human Warrior — 3/4 — uncommon
When Stangg enters, create Stangg Twin, a legendary 3/4 red and green Human Warrior creature token. Exile that token when Stangg leaves the battlefield. Sacrifice Stangg when that token leaves the battlefield.

## Starfield Mystic
{1}{W} — Creature — Human Cleric — 2/2 — rare
Enchantment spells you cast cost {1} less to cast.
Whenever an enchantment you control is put into a graveyard from the battlefield, put a +1/+1 counter on this creature.

## Undercover Skrull
{1}{G} — Creature — Skrull Shapeshifter Villain — 1/1 — common
As long as there are two or more creature cards in your graveyard, this creature gets +2/+2 and is all creature types.
{T}: Add one mana of any color.

## Lyzolda, the Blood Witch
{1}{B}{R} — Legendary Creature — Human Cleric — 3/1 — rare
{2}, Sacrifice a creature: Lyzolda deals 2 damage to any target if the sacrificed creature was red. Draw a card if the sacrificed creature was black.

## Piety
{2}{W} — Instant — common
Blocking creatures get +0/+3 until end of turn.

## Hidden Gibbons
{G} — Enchantment — rare
When an opponent casts an instant spell, if this permanent is an enchantment, it becomes a 4/4 Ape creature.

## Rites of Spring
{1}{G} — Sorcery — common
Discard any number of cards. Search your library for up to that many basic land cards, reveal them, put them into your hand, then shuffle.

## Telekinetic Bonds
{2}{U}{U}{U} — Enchantment — rare
Whenever a player discards a card, you may pay {1}{U}. If you do, you may tap or untap target permanent.

## Drana and Linvala
{1}{W}{W}{B} — Legendary Creature — Vampire Angel — 3/4 — rare
Flying, vigilance
Activated abilities of creatures your opponents control can't be activated.
Drana and Linvala has all activated abilities of all creatures your opponents control. You may spend mana as though it were mana of any color to activate those abilities.

## Primeval Titan
{4}{G}{G} — Creature — Giant — 6/6 — mythic
Trample
Whenever this creature enters or attacks, you may search your library for up to two land cards, put them onto the battlefield tapped, then shuffle.

## Enduring Tenacity
{2}{B}{B} — Enchantment Creature — Snake Glimmer — 4/3 — rare
Whenever you gain life, target opponent loses that much life.
When Enduring Tenacity dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

## Crossway Troublemakers
{5}{B} — Creature — Vampire — 5/5 — rare
Attacking Vampires you control have deathtouch and lifelink. (Any amount of damage they deal to a creature is enough to destroy it. Damage dealt by those creatures also causes their controller to gain that much life.)
Whenever a Vampire you control dies, you may pay 2 life. If you do, draw a card.

## Lord Jyscal Guado
{1}{W} — Legendary Creature — Spirit Cleric — 2/1 — rare
Flying
At the beginning of each end step, if you put a counter on a creature this turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Moment of Defiance
{2}{B} — Instant — common
Target creature gets +2/+1 and gains lifelink until end of turn.
Draw a card.

## Pangosaur
{2}{G}{G} — Creature — Dinosaur — 6/6 — rare
Whenever a player plays a land, return this creature to its owner's hand.

## Sol'Kanar the Tainted
{2}{U}{B}{R} — Legendary Creature — Elemental Demon — 5/5 — mythic
At the beginning of your end step, choose one that hasn't been chosen —
• Draw a card.
• Each opponent loses 2 life and you gain 2 life.
• Sol'Kanar deals 3 damage to up to one other target creature or planeswalker.
• Exile Sol'Kanar, then return it to the battlefield under an opponent's control.

## Additive Evolution
{3}{G}{G} — Enchantment — uncommon
When this enchantment enters, create a 0/0 green and blue Fractal creature token. Put three +1/+1 counters on it.
At the beginning of combat on your turn, put a +1/+1 counter on target creature you control. It gains vigilance until end of turn.

## Akoum Warrior // Akoum Teeth
{5}{R} — Creature — Minotaur Warrior // Land — 4/5 — uncommon
Trample // This land enters tapped.
{T}: Add {R}.

## Moon-Eating Dog
{3}{U} — Creature — Dog — 3/3 — uncommon
As long as you control a Yanling planeswalker, this creature has flying. (It can't be blocked except by creatures with flying or reach.)

## Hashep Oasis
(no cost) — Land — Desert — uncommon
{T}: Add {C}.
{T}, Pay 1 life: Add {G}.
{1}{G}{G}, {T}, Sacrifice a Desert: Target creature gets +3/+3 until end of turn. Activate only as a sorcery.

## Hallowed Spiritkeeper
{1}{W}{W} — Creature — Avatar — 3/2 — rare
Vigilance
When this creature dies, create X 1/1 white Spirit creature tokens with flying, where X is the number of creature cards in your graveyard.

## Rumbling Slum
{1}{R}{G}{G} — Creature — Elemental — 5/5 — rare
At the beginning of your upkeep, this creature deals 1 damage to each player.

## Undying Flames
{4}{R}{R} — Sorcery — rare
Exile cards from the top of your library until you exile a nonland card. Undying Flames deals damage to any target equal to that card's mana value.
Epic (For the rest of the game, you can't cast spells. At the beginning of each of your upkeeps, copy this spell except for its epic ability. You may choose a new target for the copy.)

## Ral, Caller of Storms
{4}{U}{R} — Legendary Planeswalker — Ral — mythic
+1: Draw a card.
−2: Ral deals 3 damage divided as you choose among one, two, or three targets.
−7: Draw seven cards. Ral deals 7 damage to each creature your opponents control.

## Ertai, Wizard Adept
{2}{U} — Legendary Creature — Human Wizard — 1/1 — rare
{2}{U}{U}, {T}: Counter target spell.

## Tenured Concocter
{4}{G} — Creature — Troll Druid — 4/5 — common
Vigilance
Whenever this creature becomes the target of a spell or ability an opponent controls, you may draw a card.
Infusion — This creature gets +2/+0 as long as you gained life this turn.

## Volition Reins
{3}{U}{U}{U} — Enchantment — Aura — uncommon
Enchant permanent
When this Aura enters, if enchanted permanent is tapped, untap it.
You control enchanted permanent.

## Lone Revenant
{3}{U}{U} — Creature — Spirit — 4/4 — rare
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
Whenever this creature deals combat damage to a player, if you control no other creatures, look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

## Star Compass
{2} — Artifact — common
This artifact enters tapped.
{T}: Add one mana of any color that a basic land you control could produce.

## Fungal Fortitude
{1}{B} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +2/+0.
When enchanted creature dies, return it to the battlefield tapped under its owner's control.

## Tribute to Hunger
{2}{B} — Instant — uncommon
Target opponent sacrifices a creature of their choice. You gain life equal to that creature's toughness.

## Circling Vultures
{B} — Creature — Bird — 3/2 — uncommon
Flying
You may discard this card any time you could cast an instant.
At the beginning of your upkeep, sacrifice this creature unless you exile the top creature card of your graveyard.

## Rimefeather Owl
{5}{U}{U} — Snow Creature — Bird — */* — rare
Flying
Rimefeather Owl's power and toughness are each equal to the number of snow permanents on the battlefield.
{1}{S}: Put an ice counter on target permanent.
Permanents with ice counters on them are snow.

## Monomania
{3}{B}{B} — Sorcery — rare
Target player chooses a card in their hand and discards the rest.

## Pir, Imaginative Rascal
{2}{G} — Legendary Creature — Human — 1/1 — rare
Partner with Toothy, Imaginary Friend (When this creature enters, target player may put Toothy into their hand from their library, then shuffle.)
If one or more counters would be put on a permanent your team controls, that many plus one of each of those kinds of counters are put on that permanent instead.

## Daybreak Ranger // Nightfall Predator
{2}{G} — Creature — Human Archer Ranger Werewolf // Creature — Werewolf — 2/2 — rare
{T}: This creature deals 2 damage to target creature with flying.
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // {R}, {T}: This creature fights target creature. (Each deals damage equal to its power to the other.)
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Urban Daggertooth
{2}{G}{G} — Creature — Dinosaur — 4/3 — common
Vigilance
Enrage — Whenever this creature is dealt damage, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Snapping Gnarlid
{1}{G} — Creature — Beast — 2/2 — common
Landfall — Whenever a land you control enters, this creature gets +1/+1 until end of turn.

## Pest Control
{W}{B} — Sorcery — mythic
Destroy all nonland permanents with mana value 1 or less.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Flicker
{1}{W} — Sorcery — rare
Exile target nontoken permanent, then return it to the battlefield under its owner's control.

## Green Slime
{2}{G} — Creature — Ooze — 2/2 — rare
Flash
When this creature enters, counter target activated or triggered ability from an artifact or enchantment source. If a permanent's ability is countered this way, destroy that permanent.
Foretell {G} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Relentless Drednok
{B} — Artifact Creature — Robot — 1/1 — common
Lifelink
{2}{B}, Exile this card from your graveyard: You draw a card and lose 1 life.

## Eviscerator's Insight
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Draw two cards.
Flashback {4}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

## Nemesis of Mortals
{4}{G}{G} — Creature — Snake — 5/5 — uncommon
This spell costs {1} less to cast for each creature card in your graveyard.
{7}{G}{G}: Monstrosity 5. This ability costs {1} less to activate for each creature card in your graveyard. (If this creature isn't monstrous, put five +1/+1 counters on it and it becomes monstrous.)

## Tymaret, the Murder King
{B}{R} — Legendary Creature — Zombie Warrior — 2/2 — rare
{1}{R}, Sacrifice another creature: Tymaret deals 2 damage to target player or planeswalker.
{1}{B}, Sacrifice a creature: Return this card from your graveyard to your hand.

## Kor, Cause of Vengeance
{1}{R}{W}{B} — Legendary Creature — Klingon Warrior Officer — 4/4 — mythic
Whenever you attack, you may sacrifice another creature. If you do, draw a card, then Klingons and Warriors you control get +2/+2 until end of turn.

## Mistfire Adept
{3}{U} — Creature — Human Monk — 3/3 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever you cast a noncreature spell, target creature gains flying until end of turn.

## Timbermaw Larva
{3}{G} — Creature — Beast — 2/2 — common
Whenever this creature attacks, it gets +1/+1 until end of turn for each Forest you control.

## Starfighter Pilot
{1}{W} — Creature — Human Pilot — 2/2 — common
Whenever this creature becomes tapped, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Chomping Kavu
{3}{G} — Creature — Kavu — 3/3 — common
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
This creature can't be blocked by creatures with power 2 or less.

## Chillbringer
{4}{U} — Creature — Elemental — 3/3 — common
Flying
When this creature enters, tap target creature an opponent controls. It doesn't untap during its controller's next untap step.

## Dragon Shadow
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+0 and has fear. (It can't be blocked except by artifact creatures and/or black creatures.)
When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

## Flame Blitz
{R} — Enchantment — uncommon
At the beginning of your end step, this enchantment deals 5 damage to each planeswalker.
Cycling {2} ({2}, Discard this card: Draw a card.)

## "Zekes, Acid Rock Fan"
{1}{B}{G}{U} — Legendary Creature — Squid Sorcerer — ?/? — mythic
Each sea monster spell you cast has emerge. The emerge cost is equal to its mana cost. (You may cast those spells by sacrificing a creature and paying the emerge cost reduced by the sacrificed creature's mana value. Krakens, Leviathans, Octopuses, Serpents, and Whales are sea monsters.)
Whenever a creature you control enters, if it was cast for its emerge cost, draw two cards, then discard a card.

## Krovod Haunch
{W} — Artifact — Food Equipment — uncommon
Equipped creature gets +2/+0.
{2}, {T}, Sacrifice this Equipment: You gain 3 life.
When this Equipment is put into a graveyard from the battlefield, you may pay {1}{W}. If you do, create two 1/1 white Dog creature tokens.
Equip {2}

## Iron-Heart Chimera
{4} — Artifact Creature — Chimera — 2/2 — uncommon
Vigilance
Sacrifice this creature: Put a +2/+2 counter on target Chimera creature. It gains vigilance. (This effect lasts indefinitely.)

## Toolcraft Exemplar
{W} — Creature — Dwarf Artificer — 1/1 — rare
At the beginning of combat on your turn, if you control an artifact, this creature gets +2/+1 until end of turn. If you control three or more artifacts, it also gains first strike until end of turn.

## Chimeric Egg
{3} — Artifact — uncommon
Whenever an opponent casts a nonartifact spell, put a charge counter on this artifact.
Remove three charge counters from this artifact: This artifact becomes a 6/6 Construct artifact creature with trample until end of turn.

## Glass of the Guildpact
{2} — Artifact — rare
Multicolored creatures you control get +1/+1.

## Celestial Crusader
{2}{W}{W} — Creature — Spirit — 2/2 — uncommon
Flash
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Flying
Other white creatures get +1/+1.

## Belligerent Guest
{2}{R} — Creature — Vampire — 3/2 — common
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Whenever this creature deals combat damage to a player, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Absorb Vis
{6}{B} — Sorcery — common
Target player loses 4 life and you gain 4 life.
Basic landcycling {1}{B} ({1}{B}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Reality Spasm
{X}{U}{U} — Instant — uncommon
Choose one —
• Tap X target permanents.
• Untap X target permanents.

## Hellspur Posse Boss
{2}{R}{R} — Creature — Lizard Rogue — 2/4 — rare
Other outlaws you control have haste. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)
When this creature enters, create two 1/1 red Mercenary creature tokens with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

## Stir Up Trouble
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice an artifact or creature or pay {4}.
Destroy target creature.

## Numot, the Devastator
{3}{U}{R}{W} — Legendary Creature — Dragon — 6/6 — rare
Flying
Whenever Numot deals combat damage to a player, you may pay {2}{R}. If you do, destroy up to two target lands.

## Chorus of the Conclave
{4}{G}{G}{W}{W} — Legendary Creature — Dryad — 3/8 — rare
Forestwalk (This creature can't be blocked as long as defending player controls a Forest.)
As an additional cost to cast creature spells, you may pay any amount of mana. If you do, that creature enters with that many additional +1/+1 counters on it.

## Blockade Runner
{3}{U} — Creature — Merfolk — 2/2 — common
{U}: This creature can't be blocked this turn.

## Deathforge Shaman
{4}{R} — Creature — Ogre Shaman — 4/3 — uncommon
Multikicker {R} (You may pay an additional {R} any number of times as you cast this spell.)
When this creature enters, it deals damage to target player or planeswalker equal to twice the number of times it was kicked.

## Lightning, Army of One
{1}{R}{W} — Legendary Creature — Human Soldier — 3/2 — mythic
First strike, trample, lifelink
Stagger — Whenever Lightning deals combat damage to a player, until your next turn, if a source would deal damage to that player or a permanent that player controls, it deals double that damage instead.

## Smelt-Ward Minotaur
{2}{R} — Creature — Minotaur Warrior — 2/3 — uncommon
Whenever you cast an instant or sorcery spell, target creature an opponent controls can't block this turn.

## Puncturing Light
{1}{W} — Instant — common
Destroy target attacking or blocking creature with power 3 or less.

## Vanguard of Brimaz
{W}{W} — Creature — Cat Soldier — 2/2 — uncommon
Vigilance
Heroic — Whenever you cast a spell that targets this creature, create a 1/1 white Cat Soldier creature token with vigilance.

## Endemic Plague
{3}{B} — Sorcery — rare
As an additional cost to cast this spell, sacrifice a creature.
Destroy all creatures that share a creature type with the sacrificed creature. They can't be regenerated.

## Biotransference
{2}{B}{B} — Enchantment — rare
Creatures you control are artifacts in addition to their other types. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.
Whenever you cast an artifact spell, you lose 1 life and create a 2/2 black Necron Warrior artifact creature token.

## Fierce Witchstalker
{2}{G}{G} — Creature — Wolf — 4/4 — common
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Make Your Own Luck
{3}{G}{U} — Sorcery — uncommon
Look at the top three cards of your library. You may exile a nonland card from among them. If you do, it becomes plotted. Put the rest into your hand. (You may cast it as a sorcery on a later turn without paying its mana cost.)

## Hematite Golem
{4} — Artifact Creature — Golem — 1/4 — common
{1}{R}: This creature gets +2/+0 until end of turn.

## Avatar Kyoshi, Earthbender
{5}{G}{G}{G} — Legendary Creature — Human Avatar — 6/6 — mythic
During your turn, Avatar Kyoshi has hexproof.
At the beginning of combat on your turn, earthbend 8, then untap that land. (Target land you control becomes a 0/0 creature with haste that's still a land. Put eight +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Blessed Wind
{7}{W}{W} — Sorcery — rare
Target player's life total becomes 20.

## Jor Kadeen, the Prevailer
{3}{R}{W} — Legendary Creature — Human Warrior — 5/4 — rare
First strike
Metalcraft — Creatures you control get +3/+0 as long as you control three or more artifacts.

## Inti, Seneschal of the Sun
{1}{R} — Legendary Creature — Human Knight — 2/2 — rare
Whenever you attack, you may discard a card. When you do, put a +1/+1 counter on target attacking creature. It gains trample until end of turn.
Whenever you discard one or more cards, exile the top card of your library. You may play that card until your next end step.

## Greenhouse Propagator
{2}{G} — Creature — Cat Druid — 2/3 — common
Whenever another creature you control enters, you gain 1 life.
{T}: Add {G}.

## Bearer of Memory
{2}{G} — Enchantment Creature — Human Monk — 3/2 — common
{5}{G}: Put a +1/+1 counter on target enchantment creature. It gains trample until end of turn.

## Spectacular Skywhale
{2}{U}{R} — Creature — Elemental Whale — 1/4 — uncommon
Flying
Opus — Whenever you cast an instant or sorcery spell, this creature gets +3/+0 until end of turn. If five or more mana was spent to cast that spell, put three +1/+1 counters on this creature instead.

## Tyrant Guard
{X}{2}{G} — Creature — Tyranid — 3/3 — rare
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
Shieldwall — Sacrifice this creature: Creatures you control with counters on them gain hexproof and indestructible until end of turn.

## Eumidian Terrabotanist
{1}{G} — Creature — Insect Druid — 2/3 — uncommon
Landfall — Whenever a land you control enters, you gain 1 life.

## Entrapment Maneuver
{3}{W} — Instant — rare
Target player sacrifices an attacking creature of their choice. You create X 1/1 white Soldier creature tokens, where X is that creature's toughness.

## Sphinx of Forgotten Lore
{2}{U}{U} — Creature — Sphinx — 3/3 — mythic
Flash (You may cast this spell any time you could cast an instant.)
Flying
Whenever this creature attacks, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to that card's mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Surgical Precision
{1}{W} — Sorcery — common
Choose one —
• Destroy target creature with toughness 4 or greater. You gain 1 life.
• You draw a card and gain 2 life.

## Keldon Berserker
{3}{R} — Creature — Human Soldier Berserker — 2/3 — common
Whenever this creature attacks, if you control no untapped lands, it gets +3/+0 until end of turn.

## Shoot the Sheriff
{1}{B} — Instant — uncommon
Destroy target non-outlaw creature. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws. Everyone else is fair game.)

## Grim Haruspex
{2}{B} — Creature — Human Wizard — 3/2 — rare
Morph {B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
Whenever another nontoken creature you control dies, draw a card.

## Rattleblaze Scarecrow
{6} — Artifact Creature — Scarecrow — 5/3 — common
This creature has persist as long as you control a black creature. (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)
This creature has haste as long as you control a red creature.

## Of One Mind
{2}{U} — Sorcery — common
This spell costs {2} less to cast if you control a Human creature and a non-Human creature.
Draw two cards.

## Forlorn Pseudamma
{3}{B} — Creature — Zombie — 2/1 — uncommon
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Inspired — Whenever this creature becomes untapped, you may pay {2}{B}. If you do, create a 2/2 black Zombie enchantment creature token.

## Trygon Prime
{2}{G}{U} — Creature — Tyranid — 4/4 — uncommon
Subterranean Assault — Whenever this creature attacks, put a +1/+1 counter on it and a +1/+1 counter on up to one other target attacking creature. That creature can't be blocked this turn.

## Priest of Urabrask
{2}{R} — Creature — Phyrexian Human Cleric — 2/1 — uncommon
When this creature enters, add {R}{R}{R}.

## Wound Reflection
{5}{B} — Enchantment — rare
At the beginning of each end step, each opponent loses life equal to the life they lost this turn. (Damage causes loss of life.)

## Dromoka Dunecaster
{W} — Creature — Human Wizard — 0/2 — common
{1}{W}, {T}: Tap target creature without flying.

## The Spear of Leonidas
{2}{R} — Legendary Artifact — Equipment — rare
Whenever equipped creature attacks, choose one —
• Bull Rush — It gains double strike until end of turn.
• Summon — Create Phobos, a legendary 3/2 red Horse creature token.
• Revelation — Discard two cards, then draw two cards.
Equip {2}

## Relm's Sketching
{2}{U}{U} — Sorcery — uncommon
Create a token that's a copy of target artifact, creature, or land.

## Zoraline, Cosmos Caller
{1}{W}{B} — Legendary Creature — Bat Cleric — 3/3 — rare
Flying, vigilance
Whenever a Bat you control attacks, you gain 1 life.
Whenever Zoraline enters or attacks, you may pay {W}{B} and 2 life. When you do, return target nonland permanent card with mana value 3 or less from your graveyard to the battlefield with a finality counter on it.

## Pattern Matcher
{4} — Artifact Creature — Golem — 3/3 — uncommon
When this creature enters, you may search your library for a card with the same name as another creature you control, reveal it, put it into your hand, then shuffle.

## Rabble Rousing
{4}{W} — Enchantment — rare
Hideaway 5 (When this enchantment enters, look at the top five cards of your library, exile one face down, then put the rest on the bottom in a random order.)
Whenever you attack with one or more creatures, create that many 1/1 green and white Citizen creature tokens. Then if you control ten or more creatures, you may play the exiled card without paying its mana cost.

## Monica Rambeau // Photon, Living Light
{2}{W} — Legendary Creature — Human Hero // Legendary Creature — Elemental Hero — 3/3 — mythic
Flying, prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{2}{R}{W}{W}: Transform Monica Rambeau. Activate only as a sorcery. // Flying, hexproof, prowess
Whenever you cast a noncreature spell, put a +1/+1 counter on each other creature you control.

## Ali Baba
{R} — Creature — Human Rogue — 1/1 — uncommon
{R}: Tap target Wall.

## Wayfaring Temple
{1}{G}{W} — Creature — Elemental — */* — rare
Wayfaring Temple's power and toughness are each equal to the number of creatures you control.
Whenever this creature deals combat damage to a player, populate. (Create a token that's a copy of a creature token you control.)

## Regeneration
{1}{G} — Enchantment — Aura — uncommon
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
{G}: Regenerate enchanted creature. (The next time that creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Perch Protection
{4}{W}{W} — Instant — rare
Gift an extra turn (You may promise an opponent a gift as you cast this spell. If you do, they take an extra turn after this one.)
Create four 2/2 blue Bird creature tokens with flying. If the gift was promised, all permanents you control phase out, and until your next turn, your life total can't change and you gain protection from everything.
Exile Perch Protection.

## Dredger's Insight
{1}{G} — Enchantment — uncommon
Whenever one or more artifact and/or creature cards leave your graveyard, you gain 1 life.
When this enchantment enters, mill four cards. You may put an artifact, creature, or land card from among the milled cards into your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

## Thundering Wurm
{2}{G} — Creature — Wurm — 4/4 — rare
When this creature enters, sacrifice it unless you discard a land card.

## High Stride
{G} — Instant — common
Target creature gets +1/+3 and gains reach until end of turn. Untap it.

## Taurean Mauler
{2}{R} — Creature — Shapeshifter — 2/2 — rare
Changeling (This card is every creature type.)
Whenever an opponent casts a spell, you may put a +1/+1 counter on this creature.

## Brood Monitor
{4}{G}{G} — Creature — Eldrazi Drone — 3/3 — uncommon
Devoid (This card has no color.)
When this creature enters, create three 1/1 colorless Eldrazi Scion creature tokens. They have "Sacrifice this token: Add {C}."

## Harried Dronesmith
{3}{R} — Creature — Human Artificer — 2/3 — uncommon
At the beginning of combat on your turn, create a 1/1 colorless Thopter artifact creature token with flying. It gains haste until end of turn. Sacrifice it at the beginning of your next end step.

## Professor Hulk
{4}{U}{U} — Legendary Creature — Gamma Scientist Hero — 6/6 — rare
Trample
Whenever Professor Hulk deals combat damage to a player, draw that many cards.

## Horn of Greed
{3} — Artifact — rare
Whenever a player plays a land, that player draws a card.

## Agatha's Soul Cauldron
{2} — Legendary Artifact — mythic
You may spend mana as though it were mana of any color to activate abilities of creatures you control.
Creatures you control with +1/+1 counters on them have all activated abilities of all creature cards exiled with Agatha's Soul Cauldron.
{T}: Exile target card from a graveyard. When a creature card is exiled this way, put a +1/+1 counter on target creature you control.

## Freewind Equenaut
{2}{W} — Creature — Human Archer — 2/2 — common
Flying
As long as this creature is enchanted, it has "{T}: This creature deals 2 damage to target attacking or blocking creature."

## Militia Bugler
{2}{W} — Creature — Human Soldier — 2/3 — common
Vigilance (Attacking doesn't cause this creature to tap.)
When this creature enters, look at the top four cards of your library. You may reveal a creature card with power 2 or less from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Dwarven Recruiter
{2}{R} — Creature — Dwarf — 2/2 — uncommon
When this creature enters, search your library for any number of Dwarf cards, reveal them, then shuffle and put those cards on top in any order.

## Hydro-Man, Fluid Felon
{U}{U} — Legendary Creature — Elemental Villain — 2/2 — rare
Whenever you cast a blue spell, if Hydro-Man is a creature, he gets +1/+1 until end of turn.
At the beginning of your end step, untap Hydro-Man. Until your next turn, he becomes a land and gains "{T}: Add {U}." (He's not a creature during that time.)

## Laccolith Titan
{5}{R}{R} — Creature — Beast — 6/6 — rare
Whenever this creature becomes blocked, you may have it deal damage equal to its power to target creature. If you do, this creature assigns no combat damage this turn.

## Cement Shoes
{1} — Artifact — Equipment — uncommon
Equipped creature gets +3/+3 and has "At the beginning of your end step, tap this creature."
Equipped creature doesn't untap during its controller's untap step.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Air Nomad Student
{3}{W} — Creature — Human Monk — 2/2 — uncommon
Flying
At the beginning of your end step, if this creature didn't attack this turn, put a +1/+1 counter on it.

## Mindeye Drake
{4}{U} — Creature — Drake — 2/5 — uncommon
Flying
When this creature dies, target player mills five cards.

## Poppet Stitcher // Poppet Factory
{2}{U} — Creature — Human Wizard // Artifact — 2/3 — mythic
Whenever you cast an instant or sorcery spell, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)
At the beginning of your upkeep, if you control three or more creature tokens, you may transform this creature. // Creature tokens you control lose all abilities and have base power and toughness 3/3.
At the beginning of your upkeep, you may transform this artifact.

## Sugar Coat
{2}{U} — Enchantment — Aura — uncommon
Flash
Enchant creature or Food
Enchanted permanent is a colorless Food artifact with "{2}, {T}, Sacrifice this artifact: You gain 3 life" and loses all other card types and abilities.

## Sparkmage's Gambit
{1}{R} — Sorcery — common
Sparkmage's Gambit deals 1 damage to each of up to two target creatures. Those creatures can't block this turn.

## Soaring Lightbringer
{4}{W} — Enchantment Creature — Bird Glimmer — 4/5 — rare
Flying
Other enchantment creatures you control have flying.
Whenever you attack a player, create a 1/1 white Glimmer enchantment creature token that's tapped and attacking that player.

## Year of Hell
{1}{U}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II, III — Each player draws a card. This Saga deals 2 damage to each player.

## The Theorist, Jace Beleren
{2}{U}{U} — Legendary Planeswalker — Jace — mythic
At the beginning of each opponent's draw step, you draw a card.
+1: Create a 1/1 blue Illusion creature token.
−2: For each opponent, return up to one target artifact or creature that player controls to its owner's hand.
−6: Draw three cards. Then put X +1/+1 counters on each creature you control, where X is the number of cards in your hand.

## Rakdos, the Muscle
{2}{B}{B}{R} — Legendary Creature — Demon Mercenary — 6/5 — mythic
Flying, trample
Whenever you sacrifice another creature, exile cards equal to its mana value from the top of target player's library. Until your next end step, you may play those cards, and mana of any type can be spent to cast those spells.
Sacrifice another creature: Rakdos gains indestructible until end of turn. Tap it. Activate only once each turn.

## Quicksilver Dagger
{1}{U}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "{T}: This creature deals 1 damage to target player or planeswalker. You draw a card."

## Sylvan Safekeeper
{G} — Creature — Human Wizard — 1/1 — rare
Sacrifice a land: Target creature you control gains shroud until end of turn. (It can't be the target of spells or abilities.)

## Planet Killer
{8} — Artifact Creature — Construct — 9/9 — rare
Flying, indestructible
This creature attacks each combat if able.
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it for each land that player controls.

## Sunglasses of Urza
{3} — Artifact — rare
You may spend white mana as though it were red mana.

## Village Elder
{G} — Creature — Human Druid — 1/1 — common
{G}, {T}, Sacrifice a Forest: Regenerate target creature.

## Lhurgoyf
{2}{G}{G} — Creature — Lhurgoyf — */1+* — rare
Lhurgoyf's power is equal to the number of creature cards in all graveyards and its toughness is equal to that number plus 1.

## Alibou, Ancient Witness
{3}{R}{W} — Legendary Artifact Creature — Golem — 4/5 — mythic
Other artifact creatures you control have haste.
Whenever one or more artifact creatures you control attack, Alibou deals X damage to any target and you scry X, where X is the number of tapped artifacts you control.

## Chandra, Legacy of Fire
{4}{R} — Legendary Planeswalker — Chandra — rare
At the beginning of your end step, Chandra deals X damage to each opponent, where X is the number of planeswalkers you control.
+1: Add {R} for each planeswalker you control.
0: Remove a loyalty counter from each of any number of permanents you control. Exile that many cards from the top of your library. You may play them this turn.

## Massive Might
{G} — Instant — common
Target creature gets +2/+2 and gains trample until end of turn.

## Moonlit Scavengers
{5}{U} — Creature — Merfolk Rogue — 4/5 — common
When this creature enters, if you control an artifact or enchantment, return target creature an opponent controls to its owner's hand.

## Jennifer Walters // The Sensational She-Hulk
{1}{W} — Legendary Creature — Human Advisor Hero // Legendary Creature — Gamma Hero — 2/3 — mythic
Your opponents can't cast spells during your turn.
{3}{G}{W}{W}: Transform Jennifer Walters. Activate only as a sorcery. // Reach, trample
Your opponents can't cast spells during your turn.
Whenever a creature you control is dealt damage, you may have The Sensational She-Hulk deal that much damage to any target. Do this only once each turn.

## Sage of Lat-Nam
{1}{U} — Creature — Human Artificer — 1/2 — uncommon
{T}, Sacrifice an artifact: Draw a card.

## Overencumbered
{1}{W} — Enchantment — Aura — rare
Enchant opponent
When this Aura enters, enchanted opponent creates a Clue token, a Food token, and a Junk token.
At the beginning of combat on enchanted opponent's turn, that player may pay {1} for each artifact they control. If they don't, creatures can't attack this combat.

## Costume Closet
{1}{W} — Artifact — uncommon
This artifact enters with two +1/+1 counters on it.
{T}: Move a +1/+1 counter from this artifact onto target creature you control. Activate only as a sorcery.
Whenever a modified creature you control leaves the battlefield, put a +1/+1 counter on this artifact. (Equipment, Auras you control, and counters are modifications.)

## Easy Prey
{1}{B} — Instant — uncommon
Destroy target creature with mana value 2 or less.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Mul Daya Channelers
{1}{G}{G} — Creature — Elf Druid Shaman — 2/2 — rare
Play with the top card of your library revealed.
As long as the top card of your library is a creature card, this creature gets +3/+3.
As long as the top card of your library is a land card, this creature has "{T}: Add two mana of any one color."

## Cut Propulsion
{2}{R} — Instant — uncommon
Target creature deals damage to itself equal to its power. If that creature has flying, it deals twice that much damage to itself instead.

## Megantic Sliver
{5}{G} — Creature — Sliver — 3/3 — rare
Sliver creatures you control get +3/+3.

## Crystal, Inhuman Princess
{1}{R}{G} — Legendary Creature — Inhuman Noble Hero — 2/3 — rare
Flying
Whenever you cast a noncreature spell, Crystal deals X damage to each opponent, where X is the number of colors that spell is.
{T}: Add {R}, {G}, {W}, or {U}.

## Dracosaur Auxiliary
{4}{R}{R} — Creature — Dinosaur Dragon Mount — 4/4 — uncommon
Flying, haste
Whenever this creature attacks while saddled, it deals 2 damage to any target.
Saddle 3 (Tap any number of other creatures you control with total power 3 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Rattleclaw Mystic
{1}{G} — Creature — Human Shaman — 2/1 — rare
{T}: Add {G}, {U}, or {R}.
Morph {2} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, add {G}{U}{R}.

## Sworn Companions
{2}{W} — Sorcery — common
Create two 1/1 white Soldier creature tokens with lifelink.

## Veinwitch Coven
{2}{B} — Creature — Vampire Warlock — 3/3 — rare
Menace
Whenever you gain life, you may pay {B}. If you do, return target creature card from your graveyard to your hand.

## Cursecatcher
{U} — Creature — Merfolk Wizard — 1/1 — uncommon
Sacrifice this creature: Counter target instant or sorcery spell unless its controller pays {1}.

## Swallow Whole
{W} — Sorcery — uncommon
As an additional cost to cast this spell, tap an untapped creature you control.
Exile target tapped creature. Put a +1/+1 counter on the creature tapped to pay this spell's additional cost.

## Topiary Stomper
{1}{G}{G} — Creature — Plant Dinosaur — 4/4 — rare
Vigilance (Attacking doesn't cause this creature to tap.)
When this creature enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
This creature can't attack or block unless you control seven or more lands.

## Soratami Cloud Chariot
{5} — Artifact — uncommon
{2}: Target creature you control gains flying until end of turn.
{2}: Prevent all combat damage that would be dealt to and dealt by target creature you control this turn.

## Archangel of Thune
{3}{W}{W} — Creature — Angel — 3/4 — mythic
Flying
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
Whenever you gain life, put a +1/+1 counter on each creature you control.

## Graveborn Muse
{2}{B}{B} — Creature — Zombie Spirit — 3/3 — rare
At the beginning of your upkeep, you draw X cards and lose X life, where X is the number of Zombies you control.

## Gravepurge
{2}{B} — Instant — common
Put any number of target creature cards from your graveyard on top of your library.
Draw a card.

## Tangleroot
{3} — Artifact — rare
Whenever a player casts a creature spell, that player adds {G}.

## Kazuul's Fury // Kazuul's Cliffs
{2}{R} — Instant // Land — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Kazuul's Fury deals damage equal to the sacrificed creature's power to any target. // This land enters tapped.
{T}: Add {R}.

## Lost Days
{4}{U} — Instant — Lesson — common
The owner of target creature or enchantment puts it into their library second from the top or on the bottom. You create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Kyodai, Soul of Kamigawa
{3}{W} — Legendary Creature — Dragon Spirit — 3/3 — rare
Flash
Flying
When Kyodai enters, another target permanent gains indestructible for as long as you control Kyodai.
{W}{U}{B}{R}{G}: Kyodai gets +5/+5 until end of turn.

## Keeper of the Light
{W}{W} — Creature — Human Wizard — 1/2 — uncommon
{W}, {T}: Choose target opponent who has more life than you do as you activate this ability. You gain 3 life.

## Zara, Renegade Recruiter
{3}{U}{R} — Legendary Creature — Human Pirate — 4/3 — rare
Flying
Whenever Zara attacks, look at defending player's hand. You may put a creature card from it onto the battlefield under your control tapped and attacking that player or a planeswalker they control. Return that creature to its owner's hand at the beginning of the next end step.

## Guardian Scalelord
{4}{W} — Creature — Dragon — 3/4 — rare
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following abilities until end of turn.)
Flying
Whenever this creature attacks, return target nonland permanent card with mana value X or less from your graveyard to the battlefield, where X is this creature's power.

## Beaming Defiance
{1}{W} — Instant — common
Target creature you control gets +2/+2 and gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Reap
{1}{G} — Instant — uncommon
Return up to X target cards from your graveyard to your hand, where X is the number of black permanents target opponent controls as you cast this spell.

## Spirit-Sister's Call
{3}{W}{B} — Enchantment — mythic
At the beginning of your end step, choose target permanent card in your graveyard. You may sacrifice a permanent that shares a card type with the chosen card. If you do, return the chosen card from your graveyard to the battlefield and it gains "If this permanent would leave the battlefield, exile it instead of putting it anywhere else."

## Mana Bloom
{X}{G} — Enchantment — rare
This enchantment enters with X charge counters on it.
Remove a charge counter from this enchantment: Add one mana of any color. Activate only once each turn.
At the beginning of your upkeep, if this enchantment has no charge counters on it, return it to its owner's hand.

## Terashi's Verdict
{1}{W} — Instant — Arcane — uncommon
Destroy target attacking creature with power 3 or less.

## Getaway Barrel
{3}{R} — Artifact — rare
When this artifact is put into a graveyard from the battlefield, reveal the top thirteen cards of your library. Put a random creature card from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Warmonger
{3}{R} — Creature — Minotaur Monger — 3/3 — uncommon
{2}: This creature deals 1 damage to each creature without flying and each player. Any player may activate this ability.

## Prey's Vengeance
{G} — Instant — common
Target creature gets +2/+2 until end of turn.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Sweet-Gum Recluse
{4}{G}{G} — Creature — Spider — 0/3 — rare
Flash
Cascade
Reach
When this creature enters, put three +1/+1 counters on each of any number of target creatures that entered this turn.

## Hookblade
{1}{W} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +1/+0.
During your turn, equipped creature has flying.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Archive Dragon
{4}{U}{U} — Creature — Dragon Wizard — 4/6 — uncommon
Flying
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
When this creature enters, scry 2.

## Sol Talisman
(no cost) — Artifact — rare
Suspend 3—{1} (Rather than cast this card from your hand, pay {1} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)
{T}: Add {C}{C}.

## Cavern Lampad
{3}{B} — Enchantment Creature — Nymph — 2/2 — common
Bestow {5}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Enchanted creature gets +2/+2 and has intimidate.

## War Dance
{G} — Enchantment — uncommon
At the beginning of your upkeep, you may put a verse counter on this enchantment.
Sacrifice this enchantment: Target creature gets +X/+X until end of turn, where X is the number of verse counters on this enchantment.

## Arcbound Javelineer
{W} — Artifact Creature — Soldier — 0/1 — uncommon
{T}, Remove X +1/+1 counters from this creature: It deals X damage to target attacking or blocking creature.
Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

## Guerrilla Tactics
{1}{R} — Instant — uncommon
Guerrilla Tactics deals 2 damage to any target.
When a spell or ability an opponent controls causes you to discard this card, it deals 4 damage to any target.

## Three Wishes
{1}{U}{U} — Instant — rare
Exile the top three cards of your library face down. You may look at those cards for as long as they remain exiled. Until your next turn, you may play those cards. At the beginning of your next upkeep, put any of those cards you didn't play into your graveyard.

## Fire Prophecy
{1}{R} — Instant — common
Fire Prophecy deals 3 damage to target creature. You may put a card from your hand on the bottom of your library. If you do, draw a card.
